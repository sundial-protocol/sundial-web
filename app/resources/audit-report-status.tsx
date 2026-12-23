export function ReportLoading() {
  return (
    <div
      role="status"
      className="flex aspect-[595/842] w-full items-start justify-center border bg-muted pt-32 text-muted-foreground"
    >
      Loading the report…
    </div>
  );
}

export function ReportError({ file }: { file: string }) {
  return (
    <div role="alert" className="w-full border bg-muted px-6 py-16 text-center">
      <p className="text-lg font-semibold">
        The report could not be shown here.
      </p>
      <p className="mt-2 text-muted-foreground">
        You can still{" "}
        <a href={file} className="font-medium text-foreground underline">
          open the PDF
        </a>{" "}
        in your browser.
      </p>
    </div>
  );
}
