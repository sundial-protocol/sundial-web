import Image from "next/image";

/** The Alchemy logo for the current theme. CSS picks the version, so it is right
 * from the first paint. */
export default function AlchemyWordmark() {
  return (
    <>
      <Image
        src="/alchemy/v2-normal.png"
        alt="Alchemy"
        width={1050}
        height={350}
        priority
        className="h-auto w-full dark:hidden"
      />
      <Image
        src="/alchemy/v2-gold.png"
        alt="Alchemy"
        width={1050}
        height={350}
        priority
        className="hidden h-auto w-full dark:block"
      />
    </>
  );
}
