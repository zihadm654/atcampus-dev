import { cn } from "@/lib/utils";

export const Container = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "@container border-t bg-muted/50 [--color-border:var(--color-border-illustration)]",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-2 lg:px-6">
        <div className="border-x px-2 lg:px-2">
          <div className="relative border-x py-16 lg:py-24" data-slot="content">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
