import fs from "node:fs/promises";
import path from "node:path";

// Built once into a static file.
export const dynamic = "force-static";

// Serves the PDF worker from the pdfjs-dist copy that react-pdf itself uses, so
// the two versions always match. The app can't import it directly: pdfjs-dist is
// react-pdf's dependency, and pnpm only links it next to react-pdf.
export async function GET() {
  const reactPdf = await fs.realpath(
    path.join(process.cwd(), "node_modules/react-pdf"),
  );
  const worker = await fs.readFile(
    path.join(reactPdf, "../pdfjs-dist/build/pdf.worker.min.mjs"),
    "utf8",
  );
  return new Response(worker, {
    headers: { "Content-Type": "text/javascript; charset=utf-8" },
  });
}
