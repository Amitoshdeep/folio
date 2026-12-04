"use client";

import { useRef, useState, useDeferredValue } from "react";
import {
  Bold,
  Italic,
  Heading,
  List,
  ListOrdered,
  Code,
  Link,
  Image,
  Quote,
  Minus,
} from "lucide-react";

import MarkdownRenderer from "@/components/ui/MarkdownRenderer";
import { calculateReadingTime } from "@/lib/blog-utils";
import MermaidEditor from "./MermaidEditor";

type EditorMode = "write" | "split" | "preview";

type MarkdownEditorProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

const modes: EditorMode[] = ["write", "split", "preview"];

const toolbar = [
  { icon: Bold, label: "Bold", before: "**", after: "**" },
  { icon: Italic, label: "Italic", before: "*", after: "*" },
  { icon: Heading, label: "Heading", before: "\n## ", after: "\n" },
  { icon: List, label: "Bullet list", before: "\n- ", after: "\n" },
  { icon: ListOrdered, label: "Ordered list", before: "\n1. ", after: "\n" },
  { icon: Quote, label: "Quote", before: "\n> ", after: "\n" },
  { icon: Code, label: "Code block", before: "\n```\n", after: "\n```\n" },
  { icon: Link, label: "Link", before: "[", after: "](url)" },
  { icon: Image, label: "Image", before: "![", after: "](url)" },
  { icon: Minus, label: "Divider", before: "\n---\n", after: "" },
];

export default function MarkdownEditor({
  value,
  onChange,
  error,
}: MarkdownEditorProps) {
  const [mode, setMode] = useState<EditorMode>("write");

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const deferredContent = useDeferredValue(value);

  const wordCount = value.trim()
    ? value.trim().split(/\s+/).length
    : 0;

  const readingTime = wordCount
    ? calculateReadingTime(value)
    : 0;

  function insertMarkdown(before: string, after: string) {
    const textarea = textareaRef.current;

    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const selectedText = value.slice(start, end);

    const updatedContent =
      value.slice(0, start) +
      before +
      selectedText +
      after +
      value.slice(end);

    if (updatedContent.length > 100_000) return;

    onChange(updatedContent);

    requestAnimationFrame(() => {
      textarea.focus();

      textarea.setSelectionRange(
        start + before.length,
        end + before.length
      );
    });
  }

  function insertDiagram(chart: string) {
    const textarea = textareaRef.current;

    const start = textarea?.selectionStart ?? value.length;
    const end = textarea?.selectionEnd ?? value.length;

    const diagram = [
      "",
      "",
      "```mermaid",
      chart,
      "```",
      "",
      "",
    ].join("\n");

    const nextValue =
      value.slice(0, start) +
      diagram +
      value.slice(end);

    if (nextValue.length > 100_000) {
      window.alert("The article exceeds the content limit.");
      return;
    }

    onChange(nextValue);

    requestAnimationFrame(() => {
      textarea?.focus();

      const cursor = start + diagram.length;

      textarea?.setSelectionRange(cursor, cursor);
    });
  }

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="blog-content"
          className="text-sm font-medium"
        >
          Content
        </label>

        <div className="flex rounded-md border border-border p-0.5">
          {modes.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
              className={`rounded px-3 py-1 font-mono text-xs capitalize
                transition-colors ${
                  mode === item
                    ? "bg-foreground text-background"
                    : "text-muted hover:text-foreground"
                }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Editor container */}
      <div
        className={`overflow-hidden rounded-lg border ${
          error ? "border-red-500" : "border-border"
        }`}
      >
        {/* Formatting toolbar */}
        {mode !== "preview" && (
          <div className="flex flex-wrap items-center gap-1 border-b border-border p-2">
            {toolbar.map(
              ({ icon: Icon, label, before, after }) => (
                <button
                  key={label}
                  type="button"
                  title={label}
                  aria-label={label}
                  onMouseDown={(event) =>
                    event.preventDefault()
                  }
                  onClick={() =>
                    insertMarkdown(before, after)
                  }
                  className="rounded p-2 text-muted transition-colors
                    hover:bg-neutral-100 hover:text-foreground"
                >
                  <Icon size={15} />
                </button>
              )
            )}

            {/* Toolbar separator */}
            <div
              aria-hidden="true"
              className="mx-1 h-5 w-px bg-border"
            />

            {/* Mermaid diagram editor */}
            <MermaidEditor onInsert={insertDiagram} />
          </div>
        )}

        {/* Editor and preview */}
        <div
          className={`grid ${
            mode === "split"
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1"
          }`}
        >
          {/* Writing area */}
          <textarea
            ref={textareaRef}
            id="blog-content"
            name="content"
            value={value}
            onChange={(event) =>
              onChange(event.target.value)
            }
            placeholder="Start writing in Markdown..."
            spellCheck={false}
            maxLength={100_000}
            aria-invalid={Boolean(error)}
            aria-describedby={
              error ? "blog-content-error" : undefined
            }
            className={`min-h-105 w-full resize-y bg-transparent
              p-4 font-mono text-sm leading-relaxed outline-none
              ${mode === "preview" ? "hidden" : "block"}`}
          />

          {/* Markdown preview */}
          {mode !== "write" && (
            <div
              className={`min-h-105 min-w-0 overflow-x-auto p-4 ${
                mode === "split"
                  ? "border-t border-border md:border-l md:border-t-0"
                  : ""
              }`}
            >
              {deferredContent.trim() ? (
                <MarkdownRenderer
                  content={deferredContent}
                />
              ) : (
                <p className="text-sm text-muted">
                  Your preview will appear here.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="flex flex-wrap items-center justify-between gap-2
            border-t border-border px-4 py-2 font-mono text-xs text-muted"
        >
          <span>Markdown & Mermaid supported</span>

          <div className="flex items-center gap-4">
            <span>{wordCount} words</span>
            <span>{readingTime} min read</span>
          </div>
        </div>
      </div>

      {error && (
        <p
          id="blog-content-error"
          className="text-xs text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}