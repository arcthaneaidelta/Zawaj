import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn("bg-white rounded-[var(--radius-card)] shadow-sm border border-black/5 p-6", className)}
      {...props}
    >
      {children}
    </div>
  );
}
