import type { LessonBlock } from "../models"
import Callout from "./Callout"
import CodeBlock from "./CodeBlock"
import DemoFrame from "./DemoFrame"
import InlineText from "./InlineText"

type LessonContentProps = {
  blocks: LessonBlock[]
}

/**
 * Render one block of lesson content.
 *
 * @param block - The block to render.
 * @returns The block's element.
 */
function renderBlock(block: LessonBlock) {
  switch (block.type) {
    case "heading":
      return <h2 className="pt-6 text-2xl font-semibold text-neutral-50">{block.text}</h2>
    case "text":
      return (
        <p className="leading-relaxed text-neutral-300">
          <InlineText text={block.text} />
        </p>
      )
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul"
      return (
        <ListTag
          className={`space-y-2 pl-6 leading-relaxed text-neutral-300 marker:text-neutral-500 ${
            block.ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {block.items.map((item) => (
            <li key={item}>
              <InlineText text={item} />
            </li>
          ))}
        </ListTag>
      )
    }
    case "code":
      return <CodeBlock code={block.code} language={block.language} title={block.title} />
    case "callout":
      return <Callout tone={block.tone} title={block.title} text={block.text} />
    case "table":
      return (
        <div className="overflow-x-auto rounded-lg border border-neutral-700">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead className="bg-neutral-800 text-neutral-100">
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col" className="px-4 py-2.5 font-semibold">
                    <InlineText text={header} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-t border-neutral-800 align-top">
                  {row.map((cell, index) => (
                    <td
                      // Columns never reorder: the index is a stable key.
                      key={index}
                      className={`px-4 py-2.5 ${index === 0 ? "font-medium text-neutral-100" : "text-neutral-300"}`}
                    >
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case "demo":
      return <DemoFrame demo={block.demo} title={block.title} description={block.description} />
  }
}

/** Render a lesson's blocks top to bottom. */
export default function LessonContent({ blocks }: LessonContentProps) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => (
        // Blocks are static content that never reorders, so the index is a stable key.
        <div key={index}>{renderBlock(block)}</div>
      ))}
    </div>
  )
}
