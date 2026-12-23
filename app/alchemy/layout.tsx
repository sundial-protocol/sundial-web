// The gradient behind these pages moves constantly, so hold it still for
// visitors who ask for reduced motion.
export default function AlchemyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="motion-reduce:[&_*]:!animate-none">{children}</div>;
}
