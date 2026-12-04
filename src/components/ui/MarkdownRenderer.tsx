import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github-dark.css";

type MarkdownRendererProps = {
  content: string;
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
        rehypePlugins={[rehypeHighlight]}
      >
        {content}
      </Markdown>
    </div>
  );
}