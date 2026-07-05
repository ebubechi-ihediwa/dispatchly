import Link from "next/link";

export default function Logo({ withWordmark = true }: { withWordmark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 shrink-0 group">
      <div className="w-10 h-10 bg-accent flex items-center justify-center skew-x-[-8deg] shrink-0">
        <span className="text-lg font-black text-white skew-x-[8deg] leading-none">D</span>
      </div>
      {withWordmark && (
        <span className="font-black text-lg tracking-tight text-white hidden sm:block">
          Dispatchly
        </span>
      )}
    </Link>
  );
}
