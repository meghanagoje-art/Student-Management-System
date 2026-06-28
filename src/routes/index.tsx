import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, List, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroPreview } from "@/components/hero-preview";
import { FeatureCard } from "@/components/feature-card";

const demoStudents = [
  { id: "1", rollNumber: "24CS101", name: "Aarav Sharma", marks: 87 },
  { id: "2", rollNumber: "24CS102", name: "Riya Mehta", marks: 32 },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Student Management System" },
      { name: "description", content: "A tiny, focused way to manage your student records." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              React · Assignment
            </p>
            <h1 className="font-heading text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              A tiny, focused way to manage your{" "}
              <em className="text-primary">student records.</em>
            </h1>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              Built to teach core React concepts — components, JSX, props, useState, event handling,
              controlled inputs, conditional rendering, and basic validation.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/login">
                <Button className="gap-2 rounded-full bg-primary px-6 py-6 text-base text-primary-foreground hover:bg-primary/90">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="outline" className="gap-2 rounded-full px-6 py-6 text-base">
                  See features
                </Button>
              </Link>
            </div>
          </div>
          <div className="hidden lg:block">
            <HeroPreview students={demoStudents} />
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={List}
            title="Just the essentials"
            description="Add, view, edit and delete student records. No setup, no servers."
          />
          <FeatureCard
            icon={Shield}
            title="Smart validation"
            description="Empty checks, numeric range, and a duplicate roll-number guard built in."
          />
          <FeatureCard
            icon={Sparkles}
            title="Crafted UI"
            description="Calm cream + emerald palette with shadcn components and Fraunces type."
          />
        </div>
      </section>
    </div>
  );
}
