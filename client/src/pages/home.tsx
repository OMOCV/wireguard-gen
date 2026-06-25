import { Shield, Github, Globe, TerminalSquare } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
          <Shield className="h-4 w-4" />
          Cloudflare Deployed Entry Site
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              WireGuard Config Generator
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              This project has been migrated from Replit and is being prepared for
              production deployment. The current Cloudflare site is a stable landing
              page while the full generator workflow is finalized.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://github.com/OMOCV/wireguard-gen"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-emerald-300"
              >
                <Github className="h-5 w-5" />
                View GitHub Repo
              </a>
              <a
                href="https://wireguard.lmoo.de"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-100 transition hover:bg-slate-900"
              >
                <Globe className="h-5 w-5" />
                wireguard.lmoo.de
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/30">
            <div className="mb-4 flex items-center gap-2 text-emerald-300">
              <TerminalSquare className="h-5 w-5" />
              <span className="font-medium">Deployment status</span>
            </div>

            <div className="space-y-4 text-sm text-slate-300">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <div className="text-slate-400">Source</div>
                <div className="mt-1 break-all text-white">
                  github.com/OMOCV/wireguard-gen
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <div className="text-slate-400">Platform</div>
                <div className="mt-1 text-white">Cloudflare Pages</div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <div className="text-slate-400">Current phase</div>
                <div className="mt-1 text-white">Landing page online, app integration pending</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
