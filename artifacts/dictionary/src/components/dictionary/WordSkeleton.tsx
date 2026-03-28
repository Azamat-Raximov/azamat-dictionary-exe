import { Skeleton } from "@/components/ui/skeleton";

export function WordSkeleton() {
  return (
    <div className="w-full max-w-4xl mx-auto pb-24">
      <div className="bg-card rounded-3xl p-6 sm:p-10 shadow-lg border border-border/50 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <Skeleton className="h-14 w-64" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
        <div className="flex gap-4 mb-8">
          <Skeleton className="h-6 w-20 rounded-md" />
          <Skeleton className="h-6 w-32 rounded-lg" />
        </div>
        <Skeleton className="h-4 w-32 mb-4" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-32 rounded-full" />
          <Skeleton className="h-8 w-28 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-card rounded-2xl p-6 shadow-sm border border-border/50">
            <Skeleton className="h-8 w-40 mb-6" />
            <Skeleton className="h-16 w-full rounded-xl mb-4" />
            <Skeleton className="h-24 w-full rounded-xl" />
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-card rounded-2xl p-6 shadow-sm border border-border/50">
            <Skeleton className="h-6 w-32 mb-4" />
            <Skeleton className="h-20 w-full rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
