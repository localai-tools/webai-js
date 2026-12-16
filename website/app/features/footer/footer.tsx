import Logo from "../header/components/logo";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10">
      <div className="site-frame mx-auto flex max-w-[1256px] flex-col items-center gap-5 px-5 py-9 text-sm text-zinc-400 md:flex-row md:px-8">
        <div className="text-white"><Logo /></div>
        <p>Created by <span className="text-zinc-200">Peleg Zhang</span></p>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:ml-auto">
          <a className="hover:text-white" href="/sdk-downloads/LICENSE.txt">0BSD license</a>
          <a className="hover:text-white" href="/sdk-workers/THIRD_PARTY_NOTICES.md">Third-party notices</a>
          <a className="hover:text-white" href="https://localai.tools/models" rel="noreferrer">LocalAI Tools models</a>
        </nav>
      </div>
    </footer>
  );
}
