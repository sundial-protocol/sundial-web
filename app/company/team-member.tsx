"use client";

import { useId, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type TeamMemberType = {
  name: string;
  role: string;
  image: string;
  link: string;
  description?: string;
  bio?: string;
  needsInversion?: boolean;
  /** Set on entries that only point at the other team, not at a person */
  teamLink?: string;
};

export function ProfileLink({ name, link }: { name: string; link: string }) {
  const site = link.includes("linkedin.com") ? "LinkedIn" : "X";
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${site} profile: ${name} (opens in a new tab)`}
      className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-sm font-medium underline decoration-primary decoration-2 underline-offset-4 hover:text-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0"
    >
      {site} profile
      <ArrowUpRight aria-hidden className="h-4 w-4" />
    </a>
  );
}

/**
 * Bios are always open from `sm` up. On phones they start closed, so the whole
 * team fits in a short scroll, and open in place.
 */
export function TeamMember({
  name,
  role,
  image,
  link,
  description,
  bio,
}: TeamMemberType) {
  const [open, setOpen] = useState(false);
  const bioId = useId();

  return (
    <li className="flex gap-5 sm:gap-6">
      <Image
        src={image}
        alt={name}
        height={128}
        width={128}
        className="h-20 w-20 shrink-0 rounded-full object-cover sm:h-28 sm:w-28"
      />
      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-bold leading-tight sm:text-2xl sm:leading-tight">
          {name}
        </h3>
        <p className="mt-1 font-medium">{role}</p>
        {description && <p className="text-foreground/75">{description}</p>}
        {bio && (
          <p
            id={bioId}
            className={cn(
              "mt-3 leading-relaxed text-foreground/80 sm:block",
              !open && "hidden",
            )}
          >
            {bio}
          </p>
        )}
        <div className="mt-1 flex flex-wrap items-center gap-x-5 sm:mt-3">
          {bio && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls={bioId}
              onClick={() => setOpen(!open)}
              className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:hidden"
            >
              {open ? "Close bio" : "Read bio"}
              <ChevronDown
                aria-hidden
                className={cn(
                  "h-4 w-4 motion-safe:transition-transform",
                  open && "rotate-180",
                )}
              />
            </button>
          )}
          {link && <ProfileLink name={name} link={link} />}
        </div>
      </div>
    </li>
  );
}

export default TeamMember;
