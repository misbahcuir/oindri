"use client";

import SplitText from "@/components/reactbits/SplitText";

/** Section heading: React Bits SplitText, words rise in once when scrolled into view. */
export default function Heading({
  text,
  className = "",
  as = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <SplitText
      text={text}
      tag={as}
      splitType="words"
      effect="rise"
      mask
      delay={25}
      duration={0.5}
      trigger="view"
      textAlign="left"
      className={className}
    />
  );
}
