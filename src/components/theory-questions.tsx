import { Lightbulb } from "lucide-react";

const questions = [
  {
    q: "What was the biggest difficulty in managing immutable state for the student list, and how did you handle it?",
    a: "The hardest part was remembering that React state is immutable — you cannot push or splice an array directly. I kept writing students.push(newStudent) out of habit. I countered it by always creating a new array: [...students, newStudent] for adding, students.filter(s => s.id !== id) for deleting, and students.map() for edits. This forces you to think functionally and avoids silent bugs where the UI does not re-render.",
  },
  {
    q: "How did you handle form validation gracefully without making the UI feel clunky?",
    a: "Validation can easily become noisy if you show errors on every keystroke. I chose to validate only on submit, keeping an errors object in local state keyed by field name. This way the user gets clear feedback after they consciously hit the button, rather than being scolded while typing. I also added specific messages — empty checks, numeric range guards, and duplicate roll-number detection — so the user knows exactly what to fix.",
  },
  {
    q: "How did you decide where to split components, and did you ever over-split or under-split?",
    a: "I started with a single big component and quickly lost track of state. I then extracted StudentForm, StudentTable, and TheoryQuestions as separate units. The rule of thumb I used was: if a section has its own state or repeats across pages, make it a component. I almost over-split by turning every input into its own component, but that would have created prop-drilling hell. Keeping the form inputs together while lifting the student array to the dashboard parent struck the right balance.",
  },
];

export function TheoryQuestions() {
  return (
    <div className="flex flex-col gap-8">
      {questions.map((item, index) => (
        <div key={index} className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-start gap-3">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Lightbulb className="h-4 w-4" />
            </div>
            <div className="space-y-3">
              <h3 className="font-heading text-lg font-semibold leading-snug text-foreground">
                Q{index + 1}. {item.q}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
