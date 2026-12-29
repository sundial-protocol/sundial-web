"use client";

import { MailIcon } from "lucide-react";

/** Scrolls to the mailing list form with this product's list already ticked. */
export function SubscribeButton({
  listId,
  children,
}: {
  listId: number;
  children: React.ReactNode;
}) {
  function handleSubscribe() {
    document
      .getElementById("mailing-list-form")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.dispatchEvent(
      new CustomEvent("preselectMailingList", { detail: { listId } }),
    );
  }

  return (
    <button
      type="button"
      onClick={handleSubscribe}
      className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-foreground/50 px-6 text-base font-medium text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <MailIcon className="h-4 w-4" aria-hidden="true" />
      {children}
    </button>
  );
}
