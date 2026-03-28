const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
const http = require("http");
const fs = require("fs");

let mainWindow = null;
let server = null;
let db = null;

function getResourcePath(...segments) {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, ...segments);
  }
  return path.join(__dirname, "..", ...segments);
}

function getFrontendPath() {
  return path.join(__dirname, "..", "frontend");
}

function getWasmPath() {
  if (app.isPackaged) {
    return path.join(
      process.resourcesPath,
      "app.asar.unpacked",
      "node_modules",
      "sql.js",
      "dist",
      "sql-wasm.wasm"
    );
  }
  return path.join(__dirname, "..", "node_modules", "sql.js", "dist", "sql-wasm.wasm");
}

async function initDb() {
  const initSqlJs = require("sql.js");
  const wasmPath = getWasmPath();
  const SQL = await initSqlJs({ locateFile: () => wasmPath });
  const dbPath = getResourcePath("waio_dictionary.db");
  const fileBuffer = fs.readFileSync(dbPath);
  db = new SQL.Database(fileBuffer);
  return db;
}

function queryAll(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

function queryOne(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const row = stmt.step() ? stmt.getAsObject() : null;
  stmt.free();
  return row;
}

function parsePronunciation(wordClassBody) {
  if (!wordClassBody) return "";
  const match = wordClassBody.match(/\/[^/]+\//);
  return match ? match[0] : "";
}

function mapResult(r) {
  return {
    id: r.id,
    word: r.word,
    wordClass: r.wordClass || "",
    pronunciation: parsePronunciation(r.wordClassBody),
    star: r.star || "0",
    uzbekMeanings: r.uzbekMeanings ? r.uzbekMeanings.split("|||") : [],
  };
}

function buildWordDetail(word, thesaurus, collocations, phrases) {
  return {
    id: word.id,
    word: word.word,
    wordClass: word.word_classword_class || "",
    wordClassBody: word.word_class_body || "",
    pronunciation: parsePronunciation(word.word_class_body),
    star: word.star || "0",
    uzbekMeanings: word.uzbekMeanings ? word.uzbekMeanings.split("|||") : [],
    example: word.example || null,
    examples: word.examples || null,
    moreExamples: word.more_examples || null,
    synonyms: word.synonyms || null,
    antonyms: word.anthonims || null,
    thesaurus: thesaurus.map((t) => t.body),
    collocations: collocations.map((c) => c.body),
    phrases: phrases.map((p) => ({
      id: p.id,
      phrase: p.phrase,
      star: p.star || "0",
      uzbekMeanings: p.uzbekMeanings ? p.uzbekMeanings.split("|||") : [],
    })),
  };
}

function startServer() {
  return new Promise((resolve, reject) => {
    const express = require("express");
    const cors = require("cors");

    const expressApp = express();
    expressApp.use(cors());
    expressApp.use(express.json());

    expressApp.get("/api/dictionary/search", (req, res) => {
      const q = String(req.query.q || "").trim();
      const limit = Math.min(Number(req.query.limit) || 20, 50);
      if (!q) return res.json({ results: [], total: 0, query: "" });

      const results = queryAll(
        `SELECT we.id, we.word, we.word_classword_class as wordClass,
          we.word_class_body as wordClassBody, we.star,
          GROUP_CONCAT(wu.word, '|||') as uzbekMeanings
        FROM word_entity we
        LEFT JOIN words_uz wu ON wu.word_id = we.id
        WHERE LOWER(we.word) LIKE LOWER(?) OR LOWER(we.word) = LOWER(?)
        GROUP BY we.id
        ORDER BY CASE WHEN LOWER(we.word) = LOWER(?) THEN 0 ELSE 1 END, LENGTH(we.word), we.word
        LIMIT ?`,
        [`${q}%`, q, q, limit]
      );

      const totalRow = queryOne(
        `SELECT COUNT(*) as cnt FROM word_entity WHERE LOWER(word) LIKE LOWER(?)`,
        [`${q}%`]
      );

      res.json({ results: results.map(mapResult), total: totalRow ? totalRow.cnt : 0, query: q });
    });

    expressApp.get("/api/dictionary/search-uz", (req, res) => {
      const q = String(req.query.q || "").trim();
      const limit = Math.min(Number(req.query.limit) || 20, 50);
      if (!q) return res.json({ results: [], total: 0, query: "" });

      const results = queryAll(
        `SELECT we.id, we.word, we.word_classword_class as wordClass,
          we.word_class_body as wordClassBody, we.star,
          GROUP_CONCAT(wu.word, '|||') as uzbekMeanings
        FROM word_entity we
        INNER JOIN words_uz wu ON wu.word_id = we.id
        WHERE LOWER(wu.word) LIKE LOWER(?)
        GROUP BY we.id
        ORDER BY CASE WHEN LOWER(wu.word) = LOWER(?) THEN 0 ELSE 1 END, LENGTH(we.word), we.word
        LIMIT ?`,
        [`%${q}%`, q, limit]
      );

      res.json({ results: results.map(mapResult), total: results.length, query: q });
    });

    expressApp.get("/api/dictionary/random", (_req, res) => {
      const word = queryOne(
        `SELECT we.*, GROUP_CONCAT(wu.word, '|||') as uzbekMeanings
        FROM word_entity we
        LEFT JOIN words_uz wu ON wu.word_id = we.id
        WHERE we.star >= 2
        GROUP BY we.id ORDER BY RANDOM() LIMIT 1`
      );
      if (!word) return res.status(404).json({ error: "No words found" });

      const thesaurus = queryAll(`SELECT body FROM thesaurus WHERE word_id = ?`, [word.id]);
      const collocations = queryAll(`SELECT body FROM collocation WHERE word_id = ?`, [word.id]);
      const phrases = queryAll(
        `SELECT p.p_id as id, p.p_word as phrase, p.p_star as star,
          GROUP_CONCAT(pt.word, '|||') as uzbekMeanings
        FROM phrases p LEFT JOIN phrases_translate pt ON pt.phrase_id = p.p_id
        WHERE p.p_word_id = ? GROUP BY p.p_id LIMIT 10`,
        [word.id]
      );
      res.json(buildWordDetail(word, thesaurus, collocations, phrases));
    });

    expressApp.get("/api/dictionary/word/:id", (req, res) => {
      const id = Number(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "Invalid word ID" });

      const word = queryOne(
        `SELECT we.*, GROUP_CONCAT(wu.word, '|||') as uzbekMeanings
        FROM word_entity we LEFT JOIN words_uz wu ON wu.word_id = we.id
        WHERE we.id = ? GROUP BY we.id`,
        [id]
      );
      if (!word) return res.status(404).json({ error: "Word not found" });

      const thesaurus = queryAll(`SELECT body FROM thesaurus WHERE word_id = ?`, [id]);
      const collocations = queryAll(`SELECT body FROM collocation WHERE word_id = ?`, [id]);
      const phrases = queryAll(
        `SELECT p.p_id as id, p.p_word as phrase, p.p_star as star,
          GROUP_CONCAT(pt.word, '|||') as uzbekMeanings
        FROM phrases p LEFT JOIN phrases_translate pt ON pt.phrase_id = p.p_id
        WHERE p.p_word_id = ? GROUP BY p.p_id LIMIT 10`,
        [id]
      );
      res.json(buildWordDetail(word, thesaurus, collocations, phrases));
    });

    expressApp.get("/api/dictionary/batch", (req, res) => {
      const raw = String(req.query.words || "").trim();
      if (!raw) return res.json({ results: [] });
      const words = raw.split(",").map((w) => w.trim().toLowerCase()).filter(Boolean).slice(0, 200);
      const placeholders = words.map(() => "?").join(",");
      const results = queryAll(
        `SELECT we.id, we.word, we.word_classword_class as wordClass,
          we.word_class_body as wordClassBody, we.star,
          GROUP_CONCAT(wu.word, '|||') as uzbekMeanings
        FROM word_entity we LEFT JOIN words_uz wu ON wu.word_id = we.id
        WHERE LOWER(we.word) IN (${placeholders})
        GROUP BY we.id ORDER BY we.word`,
        words
      );
      res.json({ results: results.map(mapResult) });
    });

    expressApp.get("/api/health", (_req, res) => res.json({ status: "ok" }));

    expressApp.use(express.static(getFrontendPath()));
    expressApp.get("*", (_req, res) => {
      res.sendFile(path.join(getFrontendPath(), "index.html"));
    });

    server = http.createServer(expressApp);
    server.listen(0, "127.0.0.1", () => {
      const port = server.address().port;
      resolve(port);
    });
    server.on("error", reject);
  });
}

function createWindow(port) {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: "Azamat Dictionary",
    icon: path.join(__dirname, "..", "build-resources", "icon.ico"),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
    backgroundColor: "#ffffff",
  });

  mainWindow.loadURL(`http://127.0.0.1:${port}/`);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  mainWindow.removeMenu();
}

app.whenReady().then(async () => {
  try {
    await initDb();
    const port = await startServer();
    createWindow(port);
  } catch (err) {
    console.error("Failed to start:", err);
    app.quit();
  }
});

app.on("window-all-closed", () => {
  if (server) server.close();
  if (db) db.close();
  app.quit();
});

app.on("activate", () => {
  if (mainWindow === null) {
    const port = server && server.address() ? server.address().port : null;
    if (port) createWindow(port);
  }
});
