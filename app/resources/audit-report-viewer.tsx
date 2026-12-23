"use client";

import { useEffect, useRef, useState } from "react";
import { pdfjs, Document, Page } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import { ReportError, ReportLoading } from "./audit-report-status";

pdfjs.GlobalWorkerOptions.workerSrc = "/resources/pdf.worker.min.mjs";

const MAX_PAGE_WIDTH = 860;

/** Draws a page only while it is near the screen, and holds its space
 * otherwise, so 32 canvases aren't all kept in memory. */
function LazyPage({
  pageNumber,
  width,
}: {
  pageNumber: number;
  width: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: "1200px 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={`page-${pageNumber}`}
      className="aspect-[595/842] w-full scroll-mt-28 overflow-hidden border bg-white shadow-sm"
    >
      {near && (
        <Page
          pageNumber={pageNumber}
          width={width}
          devicePixelRatio={Math.min(window.devicePixelRatio, 2)}
          loading=""
        />
      )}
    </div>
  );
}

export default function AuditReportViewer({ file }: { file: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.min(entry.contentRect.width, MAX_PAGE_WIDTH)),
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      <Document
        file={file}
        loading={<ReportLoading />}
        error={<ReportError file={file} />}
        onLoadSuccess={({ numPages }) => setPageCount(numPages)}
        externalLinkTarget="_blank"
        externalLinkRel="noopener noreferrer"
        className="space-y-6"
      >
        {width > 0 &&
          Array.from({ length: pageCount }, (_, i) => (
            <LazyPage key={i} pageNumber={i + 1} width={width} />
          ))}
      </Document>
    </div>
  );
}
