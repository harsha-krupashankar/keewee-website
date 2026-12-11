import Headline from "@/components/sanity/Headline";
import type { Headline as HeadlineValue } from "@/sanity/lib/types";

const SIZE = {
  medium: "text-[clamp(36px,4.4vw,56px)] leading-[1.02] tracking-[-0.03em]",
  large: "text-[clamp(40px,5.2vw,70px)] leading-[0.98] tracking-[-0.04em]",
  huge: "text-[clamp(44px,6.6vw,92px)] leading-[0.95] tracking-[-0.045em]",
};

/** The left-aligned `<h2>` sections of `/fractional-cmo` and `/about` open with. */
export default function SectionHeading({
  value,
  size = "medium",
  className = "",
}: {
  value?: HeadlineValue | null;
  size?: keyof typeof SIZE;
  className?: string;
}) {
  if (!value?.length) return null;
  return (
    <h2 className={`font-display font-extrabold text-pretty ${SIZE[size]} ${className}`}>
      <Headline value={value} />
    </h2>
  );
}
