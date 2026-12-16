import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="WebAI.js home" className="inline-flex items-center gap-2 text-[22px] font-semibold tracking-[-0.055em]">
      <Image src="/webai.svg" alt="" width={32} height={32} unoptimized />
      <span>WebAI<span className="text-[#ff707a]">.js</span></span>
    </Link>
  );
}
