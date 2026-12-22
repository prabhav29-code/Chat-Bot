import ChatWidget from "../components/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-20 sm:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-200">
            <span className="h-2 w-2 rounded-full bg-cyan-300" />
            AI support assistant
          </span>

          <h1 className="mt-8 text-5xl font-bold tracking-tight sm:text-7xl">
            How can we help
            <span className="block text-cyan-300">you today?</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Have a question? Open the chat in the bottom-right corner and
            talk to our AI assistant.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-400">
            <span className="rounded-lg border border-white/10 px-4 py-2">
              Ask a question
            </span>
            <span className="rounded-lg border border-white/10 px-4 py-2">
              Get help instantly
            </span>
          </div>
        </div>
      </section>

      <ChatWidget />
    </main>
  );
}
