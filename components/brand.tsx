import Link from "next/link";
import { cn } from "@/lib/utils";

/** Orange ring + wordmark. `size="sm"` is the footer variant. */
export function Brand({ href, size = "md" }: { href?: string; size?: "md" | "sm" }) {
  const mark = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "box-border shrink-0 rounded-full border-brand",
          size === "md" ? "size-[22px] border-[5px]" : "size-[18px] border-4",
        )}
      />
      <span className={cn("font-extrabold", size === "md" ? "text-2xl" : "text-xl")}>WeGrow</span>
    </>
  );
  const cls = cn("flex w-fit items-center text-ink no-underline", size === "md" ? "gap-2.5" : "gap-2");
  return href ? (
    <Link href={href} className={cls}>
      {mark}
    </Link>
  ) : (
    <span className={cls}>{mark}</span>
  );
}
