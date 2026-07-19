import { cn } from "@/lib/utils";

export function StampBadge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-chili px-3 py-1 text-xs font-bold tracking-wide text-chili-foreground uppercase",
        className
      )}
    >
      {children}
    </span>
  );
}
