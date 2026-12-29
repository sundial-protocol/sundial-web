"use client";

import dynamic from "next/dynamic";
import { ReportLoading } from "./audit-report-status";

// react-pdf needs browser APIs, so it only loads on the client.
const AuditReportViewer = dynamic(() => import("./audit-report-viewer"), {
  ssr: false,
  loading: ReportLoading,
});

export default function AuditReport({ file }: { file: string }) {
  return <AuditReportViewer file={file} />;
}
