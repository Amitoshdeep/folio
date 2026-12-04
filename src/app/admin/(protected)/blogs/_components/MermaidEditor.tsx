"use client";

import {
  useRef,
  useState,
  useDeferredValue,
} from "react";

import {
  Workflow,
  X,
  Plus,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

import MermaidDiagram from "@/components/ui/MermaidDiagram";

import {
  mermaidTemplates,
  mermaidCheatSheet,
} from "../_utils/mermaid-templates";

type MermaidEditorProps = {
  onInsert: (chart: string) => void;
};

export default function MermaidEditor({
  onInsert,
}: MermaidEditorProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [templateId, setTemplateId] = useState(
    mermaidTemplates[0].id
  );

  const [chart, setChart] = useState(
    mermaidTemplates[0].code
  );

  const [showHelp, setShowHelp] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const deferredChart = useDeferredValue(chart);

  function openEditor() {
    dialogRef.current?.showModal();
    setIsOpen(true);
  }

  function closeEditor() {
    dialogRef.current?.close();
    setIsOpen(false);
  }

  function selectTemplate(id: string) {
    const template = mermaidTemplates.find(
      (item) => item.id === id
    );

    if (!template) return;

    setTemplateId(template.id);
    setChart(template.code);
  }

  function handleInsert() {
    if (!chart.trim()) return;

    onInsert(chart.trim());
    closeEditor();
  }

  return (
    <>
      <button
        type="button"
        title="Insert diagram"
        aria-label="Insert Mermaid diagram"
        onMouseDown={(event) => event.preventDefault()}
        onClick={openEditor}
        className="cursor-pointer rounded p-2 text-muted
          hover:bg-neutral-100 hover:text-foreground"
      >
        <Workflow size={16} />
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setIsOpen(false)}
        aria-labelledby="mermaid-editor-title"
        className="fixed inset-0 m-auto
          max-h-[90dvh] w-[calc(100%-2rem)]
          max-w-5xl overflow-y-auto rounded-xl
          border border-border bg-background
          text-foreground shadow-xl
          backdrop:bg-black/40"
      >
        <div className="flex items-start justify-between
          border-b border-border p-5"
        >
          <div>
            <h2
              id="mermaid-editor-title"
              className="text-lg font-semibold"
            >
              Create diagram.
            </h2>

            <p className="mt-1 text-sm text-muted">
              Choose a template and customize your diagram.
            </p>
          </div>

          <button
            type="button"
            onClick={closeEditor}
            aria-label="Close diagram editor"
            className="rounded-md p-2 text-muted
              hover:bg-neutral-100"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5 p-5">
          <div className="grid grid-cols-2 gap-2
            sm:grid-cols-3 lg:grid-cols-6"
          >
            {mermaidTemplates.map((template) => (
              <button
                key={template.id}
                type="button"
                aria-pressed={templateId === template.id}
                onClick={() => selectTemplate(template.id)}
                className={`rounded-md border p-3
                  text-left transition-colors ${
                    templateId === template.id
                      ? "border-foreground bg-neutral-100"
                      : "border-border hover:bg-neutral-50"
                  }`}
              >
                <span className="block text-xs font-medium">
                  {template.name}
                </span>

                <span className="mt-1 block text-[10px]
                  leading-relaxed text-muted"
                >
                  {template.description}
                </span>
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="min-w-0 space-y-2">
              <label
                htmlFor="mermaid-source"
                className="font-mono text-xs text-muted"
              >
                Mermaid source
              </label>

              <textarea
                id="mermaid-source"
                value={chart}
                onChange={(event) =>
                  setChart(event.target.value)
                }
                spellCheck={false}
                maxLength={10000}
                className="min-h-80 w-full resize-y
                  rounded-md border border-border
                  bg-[#0d1117] p-4 font-mono text-xs
                  leading-relaxed text-neutral-200
                  outline-none focus:border-neutral-500"
              />
            </div>

            <div className="min-w-0 space-y-2">
              <span className="font-mono text-xs text-muted">
                Live preview
              </span>

              <div className="min-h-80 overflow-auto
                rounded-md border border-border p-3"
              >
                {isOpen && deferredChart.trim() ? (
                  <MermaidDiagram chart={deferredChart} />
                ) : (
                  <p className="p-4 text-sm text-muted">
                    Write some Mermaid syntax to begin.
                  </p>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={showHelp}
            onClick={() => setShowHelp(!showHelp)}
            className="inline-flex items-center gap-2
              text-xs text-muted hover:text-foreground"
          >
            <BookOpen size={14} />

            {showHelp
              ? "Hide syntax reference"
              : "Show syntax reference"}
          </button>

          {showHelp && (
            <div className="overflow-hidden rounded-md
              border border-border"
            >
              {mermaidCheatSheet.map((item) => (
                <div
                  key={item.syntax}
                  className="flex flex-wrap items-center
                    justify-between gap-2 border-b
                    border-border px-4 py-2.5 last:border-0"
                >
                  <code className="font-mono text-xs">
                    {item.syntax}
                  </code>

                  <span className="text-xs text-muted">
                    {item.description}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center
          justify-between gap-3 border-t border-border p-5"
        >
          <a
            href="https://mermaid.js.org/intro/syntax-reference.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1
              text-xs text-muted hover:text-foreground"
          >
            Mermaid documentation
            <ArrowUpRight size={12} />
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={closeEditor}
              className="rounded-md border border-border
                px-4 py-2 text-sm hover:bg-neutral-100"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={!chart.trim()}
              onClick={handleInsert}
              className="inline-flex items-center gap-2
                rounded-md bg-foreground px-4 py-2
                text-sm text-background
                hover:opacity-90 disabled:opacity-50"
            >
              <Plus size={16} />
              Insert diagram
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}