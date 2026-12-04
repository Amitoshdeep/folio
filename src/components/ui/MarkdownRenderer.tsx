import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github-dark.css";

import MermaidDiagram from "./MermaidDiagram";

type MarkdownRendererProps = {
  content: string;
};

const markdownComponents: Components = {
  pre({ node, children, ...props }) {
    const codeNode = node?.children[0];

    if (
      codeNode?.type === "element" &&
      codeNode.tagName === "code"
    ) {
      const classNames = codeNode.properties.className;

      const isMermaid =
        Array.isArray(classNames) &&
        classNames.includes("language-mermaid");

      if (isMermaid) {
        const chart = codeNode.children
          .map((child) =>
            child.type === "text" ? child.value : ""
          )
          .join("")
          .trim();

        return <MermaidDiagram chart={chart} />;
      }
    }

    return <pre {...props}>{children}</pre>;
  },
};

export default function MarkdownRenderer({
  content,
}: MarkdownRendererProps) {
  return (
    <div
      className="
        prose prose-neutral max-w-none
        prose-headings:font-semibold
        prose-headings:tracking-tight
        prose-p:text-muted
        prose-p:leading-relaxed
        prose-a:text-foreground
        prose-a:underline-offset-4
        prose-pre:bg-[#0d1117]
        prose-pre:rounded-md
        prose-img:rounded-md
        prose-code:before:content-none
        prose-code:after:content-none
        prose-blockquote:border-neutral-300
        prose-blockquote:text-muted
        prose-hr:border-border
        overflow-x-auto
      "
    >
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          [rehypeHighlight, { plainText: ["mermaid"] }],
        ]}
        components={markdownComponents}
      >
        {content}
      </Markdown>
    </div>
  );
}