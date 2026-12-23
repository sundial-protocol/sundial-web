import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import ContentsNav, { type ContentsEntry } from "../contents-nav";
import AuditReport from "../audit-report";

const REPORT_FILE = "/hacken-audit-report.pdf";

export const metadata: Metadata = {
  title: "Hacken Audit Report | Sundial Protocol",
  description:
    "Hacken's code review and security analysis of Sundial's BTC Locker library.",
};

// Page numbers in the PDF, which has no outline of its own.
const contents: ContentsEntry[] = [
  { id: "page-2", text: "Document overview" },
  { id: "page-3", text: "Audit summary" },
  { id: "page-6", text: "System overview" },
  { id: "page-8", text: "Findings (medium)" },
  { id: "page-14", text: "Findings (low)" },
  { id: "page-22", text: "Findings (info)" },
  { id: "page-29", text: "Disclaimers" },
  { id: "page-30", text: "Severity definitions" },
  { id: "page-31", text: "Scope" },
];

export default function AuditReportPage() {
  return (
    <div className="container px-4 pb-24 pt-10 md:px-8">
      <header className="mb-12 max-w-3xl">
        <Link
          href="/resources"
          className="mb-6 inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground lg:hidden"
        >
          <ArrowLeft className="mr-1 h-4 w-4" aria-hidden />
          Back to Resources
        </Link>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Hacken audit report
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Hacken&apos;s code review and security analysis of BTC Locker,
          Sundial&apos;s Bitcoin locking library. Report dated 17 April 2026.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={REPORT_FILE}
            download
            className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-bold text-black transition-colors hover:bg-primary/80"
          >
            <Download className="mr-2 h-4 w-4" aria-hidden />
            Download PDF
          </a>
          <a
            href={REPORT_FILE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-full border border-foreground/25 px-6 font-medium transition-colors hover:bg-foreground/5"
          >
            Open in a new tab
            <ExternalLink className="ml-2 h-4 w-4" aria-hidden />
          </a>
        </div>
      </header>

      <div className="flex flex-col lg:grid lg:grid-cols-[240px_minmax(0,860px)] lg:gap-14">
        <ContentsNav entries={contents} />
        <AuditReport file={REPORT_FILE} />
      </div>
    </div>
  );
}
