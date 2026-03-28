import { Router, type IRouter } from "express";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const DB_PATH = path.resolve(__dirname, "..", "waio_dictionary.db");

let db: ReturnType<typeof Database>;

function getDb() {
  if (!db) {
    db = new Database(DB_PATH, { readonly: true });
    db.pragma("journal_mode = WAL");
  }
  return db;
}

function parsePronunciation(wordClassBody: string | null): string {
  if (!wordClassBody) return "";
  const match = wordClassBody.match(/\/[^/]+\//);
  return match ? match[0] : "";
}

const router: IRouter = Router();

router.get("/search", (req, res) => {
  const q = String(req.query.q || "").trim();
  const limit = Math.min(Number(req.query.limit) || 20, 50);

  if (!q) {
    res.json({ results: [], total: 0, query: "" });
    return;
  }

  const database = getDb();

  const results = database
    .prepare(
      `
    SELECT 
      we.id,
      we.word,
      we.word_classword_class as wordClass,
      we.word_class_body as wordClassBody,
      we.star,
      GROUP_CONCAT(wu.word, '|||') as uzbekMeanings
    FROM word_entity we
    LEFT JOIN words_uz wu ON wu.word_id = we.id
    WHERE LOWER(we.word) LIKE LOWER(?) OR LOWER(we.word) = LOWER(?)
    GROUP BY we.id
    ORDER BY 
      CASE WHEN LOWER(we.word) = LOWER(?) THEN 0 ELSE 1 END,
      LENGTH(we.word),
      we.word
    LIMIT ?
  `
    )
    .all(`${q}%`, q, q, limit) as Array<{
    id: number;
    word: string;
    wordClass: string;
    wordClassBody: string;
    star: string;
    uzbekMeanings: string | null;
  }>;

  const total = (
    database
      .prepare(
        `SELECT COUNT(*) as cnt FROM word_entity WHERE LOWER(word) LIKE LOWER(?)`
      )
      .get(`${q}%`) as { cnt: number }
  ).cnt;

  res.json({
    results: results.map((r) => ({
      id: r.id,
      word: r.word,
      wordClass: r.wordClass || "",
      pronunciation: parsePronunciation(r.wordClassBody),
      star: r.star || "0",
      uzbekMeanings: r.uzbekMeanings ? r.uzbekMeanings.split("|||") : [],
    })),
    total,
    query: q,
  });
});

router.get("/random", (_req, res) => {
  const database = getDb();

  const word = database
    .prepare(
      `
    SELECT 
      we.*,
      GROUP_CONCAT(wu.word, '|||') as uzbekMeanings
    FROM word_entity we
    LEFT JOIN words_uz wu ON wu.word_id = we.id
    WHERE we.star >= 2
    GROUP BY we.id
    ORDER BY RANDOM()
    LIMIT 1
  `
    )
    .get() as any;

  if (!word) {
    res.status(404).json({ error: "No words found" });
    return;
  }

  const thesaurus = database
    .prepare(`SELECT body FROM thesaurus WHERE word_id = ?`)
    .all(word.id) as Array<{ body: string }>;

  const collocations = database
    .prepare(`SELECT body FROM collocation WHERE word_id = ?`)
    .all(word.id) as Array<{ body: string }>;

  const phrases = database
    .prepare(
      `
    SELECT p.p_id as id, p.p_word as phrase, p.p_star as star,
      GROUP_CONCAT(pt.word, '|||') as uzbekMeanings
    FROM phrases p
    LEFT JOIN phrases_translate pt ON pt.phrase_id = p.p_id
    WHERE p.p_word_id = ?
    GROUP BY p.p_id
    LIMIT 10
  `
    )
    .all(word.id) as Array<{
    id: number;
    phrase: string;
    star: string;
    uzbekMeanings: string | null;
  }>;

  res.json(buildWordDetail(word, thesaurus, collocations, phrases));
});

router.get("/word/:id", (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid word ID" });
    return;
  }

  const database = getDb();

  const word = database
    .prepare(
      `
    SELECT 
      we.*,
      GROUP_CONCAT(wu.word, '|||') as uzbekMeanings
    FROM word_entity we
    LEFT JOIN words_uz wu ON wu.word_id = we.id
    WHERE we.id = ?
    GROUP BY we.id
  `
    )
    .get(id) as any;

  if (!word) {
    res.status(404).json({ error: "Word not found" });
    return;
  }

  const thesaurus = database
    .prepare(`SELECT body FROM thesaurus WHERE word_id = ?`)
    .all(id) as Array<{ body: string }>;

  const collocations = database
    .prepare(`SELECT body FROM collocation WHERE word_id = ?`)
    .all(id) as Array<{ body: string }>;

  const phrases = database
    .prepare(
      `
    SELECT p.p_id as id, p.p_word as phrase, p.p_star as star,
      GROUP_CONCAT(pt.word, '|||') as uzbekMeanings
    FROM phrases p
    LEFT JOIN phrases_translate pt ON pt.phrase_id = p.p_id
    WHERE p.p_word_id = ?
    GROUP BY p.p_id
    LIMIT 10
  `
    )
    .all(id) as Array<{
    id: number;
    phrase: string;
    star: string;
    uzbekMeanings: string | null;
  }>;

  res.json(buildWordDetail(word, thesaurus, collocations, phrases));
});

function buildWordDetail(
  word: any,
  thesaurus: Array<{ body: string }>,
  collocations: Array<{ body: string }>,
  phrases: Array<{
    id: number;
    phrase: string;
    star: string;
    uzbekMeanings: string | null;
  }>
) {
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

router.get("/search-uz", (req, res) => {
  const q = String(req.query.q || "").trim();
  const limit = Math.min(Number(req.query.limit) || 20, 50);

  if (!q) {
    res.json({ results: [], total: 0, query: "" });
    return;
  }

  const database = getDb();

  const results = database
    .prepare(
      `
    SELECT 
      we.id,
      we.word,
      we.word_classword_class as wordClass,
      we.word_class_body as wordClassBody,
      we.star,
      GROUP_CONCAT(wu.word, '|||') as uzbekMeanings
    FROM word_entity we
    INNER JOIN words_uz wu ON wu.word_id = we.id
    WHERE LOWER(wu.word) LIKE LOWER(?)
    GROUP BY we.id
    ORDER BY 
      CASE WHEN LOWER(wu.word) = LOWER(?) THEN 0 ELSE 1 END,
      LENGTH(we.word),
      we.word
    LIMIT ?
  `
    )
    .all(`%${q}%`, q, limit) as Array<{
    id: number;
    word: string;
    wordClass: string;
    wordClassBody: string;
    star: string;
    uzbekMeanings: string | null;
  }>;

  res.json({
    results: results.map((r) => ({
      id: r.id,
      word: r.word,
      wordClass: r.wordClass || "",
      pronunciation: parsePronunciation(r.wordClassBody),
      star: r.star || "0",
      uzbekMeanings: r.uzbekMeanings ? r.uzbekMeanings.split("|||") : [],
    })),
    total: results.length,
    query: q,
  });
});

router.get("/batch", (req, res) => {
  const raw = String(req.query.words || "").trim();
  if (!raw) {
    res.json({ results: [] });
    return;
  }

  const words = raw
    .split(",")
    .map((w) => w.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 200);

  const database = getDb();

  const placeholders = words.map(() => "?").join(",");
  const results = database
    .prepare(
      `
    SELECT
      we.id,
      we.word,
      we.word_classword_class as wordClass,
      we.word_class_body as wordClassBody,
      we.star,
      GROUP_CONCAT(wu.word, '|||') as uzbekMeanings
    FROM word_entity we
    LEFT JOIN words_uz wu ON wu.word_id = we.id
    WHERE LOWER(we.word) IN (${placeholders})
    GROUP BY we.id
    ORDER BY we.word
  `
    )
    .all(...words) as Array<{
    id: number;
    word: string;
    wordClass: string;
    wordClassBody: string;
    star: string;
    uzbekMeanings: string | null;
  }>;

  res.json({
    results: results.map((r) => ({
      id: r.id,
      word: r.word,
      wordClass: r.wordClass || "",
      pronunciation: parsePronunciation(r.wordClassBody),
      star: r.star || "0",
      uzbekMeanings: r.uzbekMeanings ? r.uzbekMeanings.split("|||") : [],
    })),
  });
});

export default router;
