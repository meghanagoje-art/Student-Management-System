import { Badge } from "@/components/ui/badge";
import type { Student } from "./student-form";

interface HeroPreviewProps {
  students: Student[];
}

export function HeroPreview({ students }: HeroPreviewProps) {
  const visibleStudents = students.slice(0, 3);

  return (
    <div className="relative rounded-3xl border border-border bg-card p-6 shadow-sm">
      <div className="absolute -inset-3 -z-10 rounded-3xl bg-primary/5" />
      <div className="mb-4 flex items-center justify-between">
        <p className="font-heading text-lg font-semibold text-foreground">Today's records</p>
        <Badge className="rounded-full bg-foreground px-3 py-1 text-background hover:bg-foreground">
          {students.length}
        </Badge>
      </div>
      <div className="flex flex-col gap-3">
        {visibleStudents.length === 0 ? (
          <p className="text-sm text-muted-foreground">No records yet. Sign in to add some.</p>
        ) : (
          visibleStudents.map((student) => (
            <div
              key={student.id}
              className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3"
            >
              <span className="text-sm font-medium text-foreground">{student.rollNumber}</span>
              <span className="text-sm text-foreground">{student.name}</span>
              <span className="text-sm font-medium text-foreground">{student.marks}</span>
              <Badge
                className={`rounded-full px-3 py-1 text-xs ${
                  student.marks >= 40
                    ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                    : "bg-red-100 text-red-700 hover:bg-red-100"
                }`}
              >
                {student.marks >= 40 ? "Pass" : "Fail"}
              </Badge>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
