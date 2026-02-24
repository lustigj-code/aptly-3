import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

function PageSkeleton() {
  return (
    <div className="flex flex-col gap-8 p-6 max-w-7xl mx-auto w-full pt-12">
      <Skeleton className="h-10 w-3/4 max-w-md" />
      <Skeleton className="h-6 w-1/2 max-w-sm" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        <Skeleton className="h-64 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    </div>
  )
}

export { Skeleton, PageSkeleton }
