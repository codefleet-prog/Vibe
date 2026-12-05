import React from "react";
import Link from "next/link";
import type { LegalSpan } from "./types";

function renderFormattedString(text: string, keyPrefix: string): React.ReactNode[] {
  // Split on code backticks `...`
  const codeParts = text.split("`");
  return codeParts.flatMap((segment, cIdx) => {
    if (cIdx % 2 === 1) {
      return [
        <code
          key={`${keyPrefix}-c-${cIdx}`}
          className="break-all rounded-[5px] bg-raised px-1.5 py-0.5 font-sans text-[0.9em] text-ink"
        >
          {segment}
        </code>,
      ];
    }
    // Split on ** for bold
    const boldParts = segment.split("**");
    return boldParts.map((bPart, bIdx) => {
      if (bIdx % 2 === 1) {
        return (
          <strong key={`${keyPrefix}-b-${cIdx}-${bIdx}`} className="font-semibold text-ink">
            {bPart}
          </strong>
        );
      }
      return bPart;
    });
  });
}

export function LegalRichText({ spans }: { spans: LegalSpan[] }) {
  return (
    <>
      {spans.map((span, index) => {
        if (span.type === "link") {
          return (
            <Link key={`link-${index}`} href={span.href} className="link">
              {span.text}
            </Link>
          );
        }
        return (
          <React.Fragment key={`span-${index}`}>{renderFormattedString(span.text, `t-${index}`)}</React.Fragment>
        );
      })}
    </>
  );
}
