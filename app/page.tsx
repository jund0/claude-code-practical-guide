import Counter from "./counter";

const advantages = [
  "Understands your whole codebase, not just the open file",
  "Edits multiple files and runs commands directly in your terminal",
  "Plans, implements, and verifies changes end to end",
  "Integrates with git: commits, branches, and pull requests",
  "Extensible with MCP servers, hooks, skills, and custom agents",
  "Works in the terminal, IDEs, desktop app, and the web",
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-4">
      <h1 className="text-4xl font-semibold">Hello World</h1>
      <Counter />
      <section className="max-w-xl">
        <h2 className="mb-4 text-2xl font-medium">Advantages of Claude Code</h2>
        <ul className="list-disc space-y-2 pl-6">
          {advantages.map((advantage) => (
            <li key={advantage}>{advantage}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
