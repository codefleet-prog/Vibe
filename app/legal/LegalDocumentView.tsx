import React from "react";
import Link from "next/link";
import { LegalRichText } from "./LegalRichText";
import type { LegalDocument, LegalBlock } from "./types";

const URL_OR_EMAIL = /(https?:\/\/[^\s]+|[^\s@]+@[^\s@]+\.[^\s@]+)/g;
const isUrl = (text: string) => /^https?:\/\//i.test(text);
const isEmail = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

function isBlankRow(row: string[]) {
  return row.every((cell) => !cell.trim());
}

/** Table cells are plain strings; turn any URL or email address inside one into a link. */
function formatCellContent(cellText: string) {
  const trimmed = cellText.trim();
  if (!trimmed) return null;
  if (!trimmed.includes("@") && !trimmed.includes("http")) return trimmed;

  return trimmed.split(URL_OR_EMAIL).map((part, i) => {
    if (isUrl(part)) {
      return (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="link break-all">
          {part}
        </a>
      );
    }
    if (isEmail(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className="link break-all">
          {part}
        </a>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export function LegalDocumentView({ document }: { document: LegalDocument }) {
  return (
    <article>
      <dl className="grid gap-x-8 gap-y-5 border-b border-line py-8 sm:grid-cols-2">
        {document.meta.map((item) => (
          <div key={item.key}>
            <dt className="label">{item.key}</dt>
            <dd className="mt-2 text-[0.9375rem] leading-snug text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="pt-4">
        {document.blocks.map((block: LegalBlock, index: number) => {
          const key = `${block.type}-${index}`;

          if (block.type === "related") {
            return (
              <p key={key} className="mt-6 text-[0.9375rem] text-mute">
                Related document:{" "}
                <Link href={block.href} className="link">
                  {block.label}
                </Link>
              </p>
            );
          }

          if (block.type === "h2") {
            return (
              <h2 key={key} className="display mt-16 border-t border-line pt-10 text-balance text-[2.5rem] sm:text-[3rem]">
                {block.text}
              </h2>
            );
          }

          if (block.type === "h3") {
            return (
              <h3 key={key} className="mt-9 text-lg font-semibold leading-snug text-ink">
                {block.text}
              </h3>
            );
          }

          if (block.type === "paragraph") {
            return (
              <p key={key} className="mt-4 leading-relaxed">
                <LegalRichText spans={block.spans} />
              </p>
            );
          }

          if (block.type === "callout") {
            return (
              <div key={key} className="mt-6 border-l-2 border-lime bg-surface px-5 py-4 leading-relaxed text-ink">
                <LegalRichText spans={block.spans} />
              </div>
            );
          }

          if (block.type === "list") {
            const List = block.ordered ? "ol" : "ul";
            return (
              <List key={key} className="mt-4 space-y-2.5 leading-relaxed">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-item-${itemIdx}`} className="flex gap-4">
                    <span aria-hidden className="w-5 shrink-0 text-right font-semibold tabular-nums text-faint">
                      {block.ordered ? `${itemIdx + 1}.` : "–"}
                    </span>
                    <div className="min-w-0 flex-1">
                      <LegalRichText spans={item} />
                    </div>
                  </li>
                ))}
              </List>
            );
          }

          if (block.type === "table") {
            const validRows = block.rows.filter((row) => !isBlankRow(row));
            if (validRows.length === 0) return null;

            const hasHeaderRow = block.rows[0] && block.rows[0].some((c) => c.trim().length > 0);

            if (hasHeaderRow) {
              const [headerRow, ...bodyRows] = validRows;
              return (
                <div key={key} className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface">
                  <table className="w-full border-collapse text-left text-[0.9375rem]">
                    <thead>
                      <tr className="border-b border-line-strong">
                        {headerRow.map((cell, cIdx) => (
                          <th key={`th-${cIdx}`} className="label px-4 py-4 leading-snug">
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bodyRows.map((row, rIdx) => (
                        <tr key={`tr-${rIdx}`} className="border-b border-line last:border-b-0">
                          {row.map((cell, cIdx) => (
                            <td key={`td-${rIdx}-${cIdx}`} className="px-4 py-3.5 align-top leading-snug">
                              {formatCellContent(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }

            // Key-value table
            return (
              <dl key={key} className="mt-6 rounded-2xl border border-line bg-surface px-5">
                {validRows.map((row, rIdx) => {
                  const [left, ...rest] = row;
                  const right = rest.map((c) => c.trim()).filter(Boolean).join(" · ");
                  if (!left && !right) return null;
                  return (
                    <div
                      key={`kv-${rIdx}`}
                      className="grid gap-x-6 gap-y-1 border-b border-line py-4 text-[0.9375rem] leading-snug last:border-b-0 sm:grid-cols-[2fr_3fr]"
                    >
                      <dt className="text-mute">{left}</dt>
                      <dd className="text-ink">{formatCellContent(right)}</dd>
                    </div>
                  );
                })}
              </dl>
            );
          }

          if (block.type === "rule") {
            return <hr key={key} className="mt-12 border-line" />;
          }

          return null;
        })}
      </div>
    </article>
  );
}
