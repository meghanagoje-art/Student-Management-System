import { createFileRoute } from "@tanstack/react-router";
import { Github, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Student Management System" },
      { name: "description", content: "Get in touch about the Student Management System project." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Connect</p>
        <h1 className="mt-4 font-heading text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          Let's <em className="text-primary">talk.</em>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Got feedback on the assignment, a question about React, or want to share how you’d extend this
          app? Drop a note below.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Email</p>
                <p className="font-medium text-foreground">student@example.edu</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">Department of Computer Science</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Source</p>
                <p className="font-medium text-foreground">Built with React 19 · shadcn/ui</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
