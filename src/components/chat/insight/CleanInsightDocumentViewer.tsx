import React, { useMemo } from "react";
import { parseInsightMarkdown, InsightParsedBlock } from "./insightMarkdownParser";
import { InsightTextSpan } from "./InsightTextSpan";
import { renderKatexCached } from "../../mathRenderer/katexCache";

interface CleanInsightDocumentViewerProps {
  markdown: string;
  isCardPreview?: boolean;
}

/**
 * Clean, distraction-free document viewer mirroring ChatGPT and Google Gemini mobile layouts.
 * Renders structured typography, KaTeX formula boxes, clean comparison tables,
 * and blockquotes without mechanical accordions or nested visual clutter.
 */
export const CleanInsightDocumentViewer: React.FC<CleanInsightDocumentViewerProps> = ({
  markdown,
  isCardPreview = false,
}) => {
  const blocks = useMemo(() => parseInsightMarkdown(markdown), [markdown]);

  // If in chat card preview mode, show first 12 blocks to keep message compact
  const displayBlocks = isCardPreview ? blocks.slice(0, 14) : blocks;

  return (
    <article className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 p-4 sm:p-6 shadow-2xs text-left max-w-full font-sans text-slate-800 space-y-3 select-text">
      {displayBlocks.map((block: InsightParsedBlock) => {
        switch (block.type) {
          case "title":
            return (
              <h1
                key={block.id}
                className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight leading-snug pb-1 border-b border-slate-100"
              >
                <InsightTextSpan text={block.content} />
              </h1>
            );

          case "heading2":
            return (
              <h2
                key={block.id}
                className="text-sm sm:text-base font-bold text-slate-900 pt-3 flex items-center gap-1.5"
              >
                <InsightTextSpan text={block.content} />
              </h2>
            );

          case "heading3":
            return (
              <h3
                key={block.id}
                className="text-xs sm:text-[13px] font-bold text-slate-800 pt-1.5 text-[#796AEF]"
              >
                <InsightTextSpan text={block.content} />
              </h3>
            );

          case "blockquote":
            return (
              <blockquote
                key={block.id}
                className="border-l-3 border-[#796AEF] bg-indigo-50/40 rounded-r-xl px-3.5 py-2.5 my-2.5 text-slate-800 text-[13px] sm:text-[13.5px] leading-relaxed italic shadow-2xs"
              >
                <InsightTextSpan text={block.content} />
              </blockquote>
            );

          case "formula_block": {
            let formulaHtml = "";
            try {
              formulaHtml = renderKatexCached(block.content, true);
            } catch {
              formulaHtml = `<code class="font-mono text-sm">${block.content}</code>`;
            }
            return (
              <div
                key={block.id}
                className="my-3 py-2.5 px-4 bg-slate-50/80 border border-slate-200/90 rounded-xl text-center shadow-2xs overflow-x-auto font-mono text-sm sm:text-base text-slate-900"
                dangerouslySetInnerHTML={{ __html: formulaHtml }}
              />
            );
          }

          case "table": {
            const table = block.tableData;
            if (!table) return null;
            return (
              <div
                key={block.id}
                className="overflow-x-auto my-3 rounded-xl border border-slate-200/90 bg-white shadow-2xs"
              >
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50/90 border-b border-slate-200/80">
                      {table.headers.map((h, hIdx) => (
                        <th
                          key={hIdx}
                          className="px-3 py-2 font-bold text-slate-700 text-[11px] uppercase tracking-wider"
                        >
                          <InsightTextSpan text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={rIdx % 2 === 0 ? "bg-white" : "bg-slate-50/40"}
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="px-3 py-2.5 text-slate-700 align-top leading-relaxed text-[12px]"
                          >
                            <InsightTextSpan text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          case "list":
            return (
              <ul key={block.id} className="space-y-1.5 my-2 pl-1 text-[13px] sm:text-[13.5px] leading-relaxed">
                {block.listItems?.map((item, lIdx) => {
                  const isTrap = item.startsWith("❌");
                  const isCorrection = item.startsWith("✅");
                  return (
                    <li
                      key={lIdx}
                      className={`flex items-start gap-2 ${
                        isTrap
                          ? "text-rose-700 font-medium"
                          : isCorrection
                          ? "text-emerald-700 font-medium"
                          : "text-slate-700"
                      }`}
                    >
                      <span className="shrink-0 text-slate-400 mt-1 select-none text-[10px]">
                        {isTrap ? "" : isCorrection ? "" : "•"}
                      </span>
                      <div className="flex-1">
                        <InsightTextSpan text={item} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            );

          case "divider":
            return <hr key={block.id} className="my-4 border-slate-200/70" />;

          case "paragraph":
          default:
            return (
              <p
                key={block.id}
                className="text-[13px] sm:text-[13.5px] text-slate-700 leading-relaxed my-1.5"
              >
                <InsightTextSpan text={block.content} />
              </p>
            );
        }
      })}

      {isCardPreview && blocks.length > displayBlocks.length && (
        <div className="pt-2 text-center text-[11px] text-[#796AEF] font-bold">
          + {blocks.length - displayBlocks.length} more sections in full reader
        </div>
      )}
    </article>
  );
};

export default CleanInsightDocumentViewer;
