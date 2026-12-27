import Image from 'next/image';

export function UserSolutionPreview() {
  return (
    <Image
      src="/user-solution.svg"
      alt="System design architecture diagram showing a client, API gateway, cache, database, and AI feedback loop"
      width={720}
      height={420}
      priority
      className=" h-auto w-full max-w-xl object-cover mt-8"
    />
  );
}

export function AiSolutionPreview() {
  return (
    <Image
      src="/ai-solution.svg"
      alt="System design architecture diagram showing a client, API gateway, cache, database, and AI feedback loop"
      width={720}
      height={420}
      priority
      className=" h-auto w-full max-w-xl"
    />
  );
}

export function RoadmapPreview() {
  return (
    <Image
      src="/roadmap.svg"
      alt="System design roadmap"
      width={720}
      height={420}
      priority
      className=" h-auto w-full max-w-xl"
    />
  );
}

export function TreePreview() {
  return (
    <>
      <Image
        src="/tree.svg"
        alt="Tree"
        width={720}
        height={420}
        priority
        className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-full max-w-xl -translate-x-1/2 -translate-y-1/2 select-none"
      />

      <span className="text-muted-foreground text-balance text-xs max-w-2xs text-center absolute bottom-10">
        By creating an account you accepting our terms and polices.
      </span>
    </>
  );
}
