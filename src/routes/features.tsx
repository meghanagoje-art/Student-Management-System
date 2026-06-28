import { createFileRoute } from "@tanstack/react-router";
import { Plus, Eye, Pencil, Trash2, ShieldCheck, EyeOff, Layers, GitPullRequest } from "lucide-react";
import { FeatureCard } from "@/components/feature-card";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features · Student Management System" },
      { name: "description", content: "Everything the Student Management System app does, at a glance." },
    ],
  }),
  component: Features,
});

function Features() {
  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Features</p>
        <h1 className="mt-4 font-heading text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          Everything the app does,{" "}
          <em className="text-primary">at a glance.</em>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          A clean inventory of what’s implemented in this Student Management System — every item maps to a
          real, working part of the dashboard.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={Plus}
            title="Add students"
            description="Controlled inputs for Roll Number, Name and Marks with instant validation feedback."
          />
          <FeatureCard
            icon={Eye}
            title="Live records table"
            description="Every addition appears immediately in a clean table with Pass/Fail badges."
          />
          <FeatureCard
            icon={Pencil}
            title="Edit on the fly"
            description="Click Edit on any row to open a pre-filled dialog and update the record."
          />
          <FeatureCard
            icon={Trash2}
            title="Delete safely"
            description="Remove any record with a single click and a toast confirmation."
          />
          <FeatureCard
            icon={ShieldCheck}
            title="Smart validation"
            description="Empty checks, 0–100 range, numeric guard, and duplicate roll detection."
          />
          <FeatureCard
            icon={EyeOff}
            title="Conditional UI"
            description="Empty state, error messages and Pass/Fail badges all render conditionally."
          />
          <FeatureCard
            icon={Layers}
            title="Component-based"
            description="Form, list, dialog, navbar and theory section are isolated, reusable units."
          />
          <FeatureCard
            icon={GitPullRequest}
            title="Lifted state"
            description="Student list lives in the parent and flows down through props — textbook React."
          />
        </div>
      </div>
    </div>
  );
}
