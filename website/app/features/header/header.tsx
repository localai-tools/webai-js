import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Logo from "./components/logo";
import NavBar from "./components/nav";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[.08] bg-[#09090c]/90 backdrop-blur-xl">
      <div className="site-frame mx-auto flex h-16 max-w-[1256px] items-center gap-1 pl-5 pr-2 md:grid md:h-[76px] md:grid-cols-[1fr_auto_1fr] md:px-8">
        <div className="mr-auto flex"><Logo /></div>
        <NavBar />
        <a href="https://localai.tools" rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap justify-self-end max-[360px]:px-2 max-[360px]:text-xs rounded-lg border border-white/15 bg-white/[.035] px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-white/10 sm:px-3.5 sm:text-sm">
          <Image src="/localai-symbol.svg" width={20} height={20} alt="" unoptimized className="max-[360px]:hidden" />
          LocalAI Tools <ArrowUpRight size={15} aria-hidden="true" className="text-zinc-400" />
        </a>
      </div>
    </header>
  );
}
