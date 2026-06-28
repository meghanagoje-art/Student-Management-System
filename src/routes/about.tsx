import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · Student Management System" },
      { name: "description", content: "Learn how the Student Management System was built and what concepts it covers." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">About</p>
        <h1 className="mt-4 font-heading text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          Built for the classroom.
        </h1>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            The Student Management System is a small, classroom-sized React app built to demonstrate the
            core building blocks of modern React: a component tree, JSX, props, the{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-sm font-medium text-foreground">useState</code>{" "}
            hook, event handling, controlled form inputs, conditional rendering, and basic validation.
          </p>
          <p>
            There is no backend by design. Every record lives inside React state in the browser, which keeps
            the focus on what the assignment is actually asking for: writing clean components and reasoning
            about state.
          </p>
          <p>
            The “Theory Questions” tab inside the dashboard contains three honest reflections on the
            difficulties I faced while building this app — managing immutable state, handling validation
            gracefully, and deciding where to split components.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="font-heading text-4xl font-medium text-foreground">8+</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">React Concepts</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="font-heading text-4xl font-medium text-foreground">9</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Components</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="font-heading text-4xl font-medium text-foreground">~500</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Lines of Intent</p>
          </div>
        </div>
      </div>
    </div>
  );
}
