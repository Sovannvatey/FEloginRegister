import { Skeleton } from "./ui/skeleton";

export default function LoadingCard() {
  return (
    <div className="gap-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
{/* "Array.from({length: 15})"creates an array with 15 empty slots then ".map((_, index))" iterates over each slot to render the skeleton card */}
      {Array.from({ length: 15 }).map((_, index) => (
        <div key={index} 
        className="flex flex-col space-y-3">
          <Skeleton className="w-full aspect-5/3 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
