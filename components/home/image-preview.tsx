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
    <Image
      src="/tree.svg"
      alt="System design roadmap"
      width={720}
      height={420}
      priority
      className=" h-auto w-full max-w-xl"
    />
  );
}
