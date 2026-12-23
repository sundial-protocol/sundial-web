"use client";

import { useEffect, useState } from "react";
import { Section } from "@/components/ui/section";

const LISTS = [
  { id: 1, label: "General Sundial Announcements" },
  { id: 3, label: "Alchemy Updates" },
  { id: 4, label: "Solstice Updates" },
  { id: 5, label: "Testnet Updates" },
];

export default function MailingListForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [selectedLists, setSelectedLists] = useState<number[]>([]);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const allSelected = selectedLists.length === LISTS.length;

  useEffect(() => {
    const handler = (e: Event) => {
      const listId = (e as CustomEvent<{ listId: number }>).detail.listId;
      setSelectedLists((prev) =>
        prev.includes(listId) ? prev : [...prev, listId],
      );
    };
    window.addEventListener("preselectMailingList", handler);
    return () => window.removeEventListener("preselectMailingList", handler);
  }, []);

  function toggleAll() {
    setSelectedLists(allSelected ? [] : LISTS.map((l) => l.id));
  }

  function toggleList(id: number) {
    setSelectedLists((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id],
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || selectedLists.length === 0) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, lists: selectedLists }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setMessage(
          data.alreadySubscribed
            ? "You're already subscribed to the selected lists."
            : "You're subscribed! We'll keep you posted.",
        );
        setEmail("");
        setName("");
        setSelectedLists([]);
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <Section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6">
      <div
        id="mailing-list-form"
        className="rounded-lg border border-foreground/20 bg-secondary px-5 py-8 md:px-10 md:py-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Stay Updated</h2>
            <p className="mt-2 text-base text-foreground/80">
              Subscribe to Sundial mailing lists
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  className="text-base font-medium"
                  htmlFor="ml-name"
                >
                  Name
                </label>
                <input
                  id="ml-name"
                  type="text"
                  placeholder="Satoshi Nakamoto"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 w-full rounded-md border border-foreground/50 bg-background px-3 text-base placeholder:text-foreground/60 focus-visible:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  className="text-base font-medium"
                  htmlFor="ml-email"
                >
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="ml-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 w-full rounded-md border border-foreground/50 bg-background px-3 text-base placeholder:text-foreground/60 focus-visible:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p id="ml-lists" className="text-base font-medium">
                  Lists <span aria-hidden="true">*</span>
                </p>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="min-h-11 rounded-md px-2 text-base font-medium underline decoration-primary decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {allSelected ? "Deselect all" : "Subscribe to all"}
                </button>
              </div>

              <div
                role="group"
                aria-labelledby="ml-lists"
                className="grid gap-3 sm:grid-cols-2"
              >
                {LISTS.map((list) => {
                  const checked = selectedLists.includes(list.id);
                  return (
                    <button
                      key={list.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleList(list.id)}
                      className={`flex min-h-12 items-center gap-3 rounded-md border bg-background px-4 py-3 text-left text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        checked
                          ? "border-foreground font-semibold shadow-[inset_0_0_0_1px_hsl(var(--foreground))]"
                          : "border-foreground/50 hover:border-foreground"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                          checked
                            ? "border-foreground bg-primary"
                            : "border-foreground/50"
                        }`}
                      >
                        {checked && (
                          <svg
                            className="h-3.5 w-3.5 text-black"
                            viewBox="0 0 10 10"
                            fill="none"
                          >
                            <path
                              d="M1.5 5l2.5 2.5 4.5-5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </span>
                      {list.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {message && (
              <p
                role={status === "error" ? "alert" : "status"}
                className={`rounded-md border-2 bg-background px-4 py-3 text-base font-medium ${
                  status === "success"
                    ? "border-green-700 text-green-800 dark:border-green-400 dark:text-green-300"
                    : "border-red-700 text-red-800 dark:border-red-400 dark:text-red-300"
                }`}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={
                status === "loading" || !email || selectedLists.length === 0
              }
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-base font-medium text-background transition-colors hover:bg-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-secondary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? "Subscribing…" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
}
