import { Pencil, Trash2, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Student } from "./student-form";

interface StudentTableProps {
  students: Student[];
  onDelete: (id: string) => void;
  onEdit: (student: Student) => void;
}

function StatusBadge({ marks }: { marks: number }) {
  if (marks >= 40) {
    return (
      <Badge className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400">
        Pass
      </Badge>
    );
  }
  return (
    <Badge className="rounded-full bg-red-100 px-3 py-1 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400">
      Fail
    </Badge>
  );
}

export function StudentTable({ students, onDelete, onEdit }: StudentTableProps) {
  if (students.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border py-16">
        <Inbox className="h-10 w-10 text-muted-foreground/50" />
        <p className="font-heading text-lg font-semibold text-foreground">No students yet</p>
        <p className="text-sm text-muted-foreground">Add your first student using the form on the left.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Roll No.
            </TableHead>
            <TableHead className="font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Name
            </TableHead>
            <TableHead className="font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Marks
            </TableHead>
            <TableHead className="font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Status
            </TableHead>
            <TableHead className="w-[80px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow key={student.id} className="group">
              <TableCell className="font-medium text-foreground">{student.rollNumber}</TableCell>
              <TableCell className="text-foreground">{student.name}</TableCell>
              <TableCell className="font-medium text-foreground">{student.marks}</TableCell>
              <TableCell>
                <StatusBadge marks={student.marks} />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => onEdit(student)}>
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Edit</span>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => onDelete(student.id)}>
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
