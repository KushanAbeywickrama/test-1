import { CircleCheck, CircleX, GitBranch, LoaderCircle, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { TestRunPanelContent, TestStatus } from "@/types/content";

const STATUS_STYLES: Record<TestStatus, { icon: LucideIcon; text: string; bar: string }> = {
  passed: { icon: CircleCheck, text: "text-success", bar: "bg-success" },
  failed: { icon: CircleX, text: "text-danger", bar: "bg-danger" },
  running: { icon: LoaderCircle, text: "text-accent", bar: "bg-accent" },
};

const STATUS_ORDER: TestStatus[] = ["passed", "failed", "running"];

export interface TestRunPanelProps {
  content: TestRunPanelContent;
}

/** A decorative, Tailwind-only mock of a live test run. */
export function TestRunPanel({ content }: TestRunPanelProps) {
  const { summary, summaryLabels } = content;
  const total = STATUS_ORDER.reduce((sum, status) => sum + summary[status], 0);
  const passedPercent = Math.round((summary.passed / total) * 100);

  return (
    <Card as="figure" padding="none" className="overflow-hidden shadow-xl">
      <figcaption className="sr-only">{content.caption}</figcaption>

      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-alt px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-3 rounded-full bg-danger" />
            <span className="size-3 rounded-full bg-warning" />
            <span className="size-3 rounded-full bg-success" />
          </div>
          <p className="truncate font-mono text-xs text-muted">{content.pipeline}</p>
          <p className="inline-flex items-center gap-1 font-mono text-xs text-muted">
            <GitBranch className="size-3.5" />
            {content.branch}
          </p>
        </div>

        <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
          {STATUS_ORDER.map((status) => (
            <div key={status} className="px-4 py-3">
              <p className="text-xs text-muted">{summaryLabels[status]}</p>
              <p className={cn("text-xl font-bold tabular-nums", STATUS_STYLES[status].text)}>
                {summary[status].toLocaleString("en-US")}
              </p>
            </div>
          ))}
        </div>

        <div className="px-4 pt-4">
          <div className="flex h-2 overflow-hidden rounded-full bg-surface-alt">
            <span className="w-11/12 bg-success" />
            <span className="w-1/24 bg-danger" />
            <span className="w-1/24 bg-accent motion-safe:animate-pulse" />
          </div>
          <p className="mt-2 text-xs text-muted">
            {content.progressLabel}: {passedPercent}%
          </p>
        </div>

        <ul className="divide-y divide-border px-4 py-2">
          {content.rows.map((row) => {
            const { icon: Icon, text } = STATUS_STYLES[row.status];
            return (
              <li key={row.name} className="flex items-center gap-3 py-2.5 text-sm">
                <Icon
                  className={cn(
                    "size-4 shrink-0",
                    text,
                    row.status === "running" && "motion-safe:animate-spin",
                  )}
                />
                <span className="min-w-0 flex-1 truncate font-medium">{row.name}</span>
                <span className="hidden text-xs text-muted sm:inline">{row.browser}</span>
                <span className="w-10 text-right font-mono text-xs text-muted tabular-nums">
                  {row.duration}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </Card>
  );
}
