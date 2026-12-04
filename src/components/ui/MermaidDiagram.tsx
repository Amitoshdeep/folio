"use client";

import { useEffect, useId, useState } from "react";

type MermaidDiagramProps = {
  chart: string;
};

let mermaidPromise: Promise<
  typeof import("mermaid")["default"]
> | null = null;

function loadMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import("mermaid")
      .then(({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "neutral",
          suppressErrorRendering: true,
          htmlLabels: false,
          maxTextSize: 10000,
          maxEdges: 200,
          fontFamily: "inherit",
        });

        return mermaid;
      })
      .catch((error) => {
        mermaidPromise = null;
        throw error;
      });
  }

  return mermaidPromise;
}

let renderCount = 0;

export default function MermaidDiagram({
  chart,
}: MermaidDiagramProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const [result, setResult] = useState<{
    chart: string;
    svg?: string;
    error?: string;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;

    const timeout = window.setTimeout(async () => {
      try {
        const mermaid = await loadMermaid();

        if (cancelled) return;

        const renderId = `mermaid-${id}-${++renderCount}`;

        const { svg } = await mermaid.render(
          renderId,
          chart
        );

        if (!cancelled) {
          setResult({ chart, svg });
        }
      } catch {
        if (!cancelled) {
          setResult({
            chart,
            error: "Unable to render Mermaid diagram.",
          });
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [chart, id]);

  const isLoading = result?.chart !== chart;

  if (isLoading) {
    return (
      <div
        role="status"
        className="not-prose my-6 flex min-h-32
          items-center justify-center rounded-lg
          border border-border p-4"
      >
        <span className="animate-pulse font-mono
          text-xs text-muted"
        >
          Rendering diagram...
        </span>
      </div>
    );
  }

  if (result?.error) {
    return (
      <div className="not-prose my-6 space-y-3
        rounded-lg border border-red-200 p-4"
      >
        <p role="alert" className="text-sm text-red-600">
          {result.error}
        </p>

        <pre className="overflow-x-auto whitespace-pre-wrap
          font-mono text-xs text-muted"
        >
          {chart}
        </pre>
      </div>
    );
  }

  return (
    <figure
      className="not-prose my-6 overflow-x-auto
        rounded-lg border border-border p-4 sm:p-6"
    >
      <div
        className="flex justify-center
          [&>svg]:h-auto [&>svg]:max-w-full"
        dangerouslySetInnerHTML={{
          __html: result?.svg ?? "",
        }}
      />
    </figure>
  );
}