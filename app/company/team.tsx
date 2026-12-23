import Image from "next/image";
import SunbeamBackground, {
  sunbeamGradient,
} from "@/components/ui/sunbeam/sunbeam-bg";
import People from "./people";
import { ProfileLink, TeamMember } from "./team-member";

// Appold leads its own section, so entries that only link across are left out.
const core = People.Core.filter((member) => !member.teamLink);
const [appold, ...appoldMembers] = People.Appold.filter(
  (member) => !member.teamLink,
);

export default function Team() {
  return (
    <SunbeamBackground
      beams={[
        {
          styles: {
            top: "-120px",
            height: "1500px",
            background: sunbeamGradient("to top left"),
            clipPath: "polygon(190% 100%, 0% 0%, 0% 35%)",
          },
        },
      ]}
    >
      <section
        id="core-team"
        aria-labelledby="core-team-heading"
        className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-16 md:px-8 md:py-24"
      >
        <h2
          id="core-team-heading"
          className="text-4xl font-bold tracking-tight md:text-5xl"
        >
          Core Team
        </h2>
        <ul className="mt-10 grid gap-x-16 gap-y-8 sm:gap-y-14 md:mt-14 lg:grid-cols-2">
          {core.map((member) => (
            <TeamMember key={member.name} {...member} />
          ))}
        </ul>
      </section>

      <section
        id="appold-team"
        aria-labelledby="appold-team-heading"
        className="scroll-mt-24 bg-secondary"
      >
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2">
            <div className="flex items-start gap-5 sm:gap-6">
              <Image
                src={appold.image}
                alt="Appold logo"
                width={112}
                height={112}
                className="h-20 w-20 shrink-0 dark:invert sm:h-28 sm:w-28"
              />
              <div>
                <h2
                  id="appold-team-heading"
                  className="text-4xl font-bold tracking-tight md:text-5xl"
                >
                  {appold.name}
                </h2>
                <p className="mt-2 text-lg font-medium md:text-xl">
                  {appold.role}
                </p>
              </div>
            </div>
            <div>
              <p className="mb-2 leading-relaxed text-foreground/80 md:text-lg md:leading-relaxed">
                {appold.bio}
              </p>
              <ProfileLink name={appold.name} link={appold.link} />
            </div>
          </div>
          <ul className="mt-12 grid gap-x-16 gap-y-8 border-t border-foreground/15 pt-12 sm:gap-y-14 md:mt-14 md:pt-14 lg:grid-cols-2">
            {appoldMembers.map((member) => (
              <TeamMember key={member.name} {...member} />
            ))}
          </ul>
        </div>
      </section>
    </SunbeamBackground>
  );
}
