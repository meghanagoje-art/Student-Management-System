import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { StudentForm, type Student } from "@/components/student-form";
import { StudentTable } from "@/components/student-table";
import { TheoryQuestions } from "@/components/theory-questions";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard · Student Management System" },
      { name: "description", content: "Manage student records, add new entries, and review theory questions." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="font-heading text-3xl font-medium text-foreground">Sign in required</h1>
        <p className="mt-2 text-muted-foreground">Please sign in to manage your student records.</p>
        <Button
          className="mt-6 rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90"
          onClick={() => router.navigate({ to: "/login" })}
        >
          Go to login
        </Button>
      </div>
    );
  }

  return <DashboardContent user={user} />;
}

interface DashboardContentProps {
  user: { email: string; name: string };
}

function DashboardContent({ user }: DashboardContentProps) {
  const [students, setStudents] = useState<Student[]>([]);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editRoll, setEditRoll] = useState("");
  const [editName, setEditName] = useState("");
  const [editMarks, setEditMarks] = useState("");
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});

  const handleAdd = (student: Student) => {
    setStudents((prev) => [...prev, student]);
    toast.success(`${student.name} added successfully.`);
  };

  const handleDelete = (id: string) => {
    const student = students.find((s) => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (student) {
      toast.success(`${student.name} removed.`);
    }
  };

  const openEditDialog = (student: Student) => {
    setEditingStudent(student);
    setEditRoll(student.rollNumber);
    setEditName(student.name);
    setEditMarks(String(student.marks));
    setEditErrors({});
  };

  const validateEdit = () => {
    const newErrors: Record<string, string> = {};
    const trimmedRoll = editRoll.trim();

    if (!trimmedRoll) {
      newErrors.rollNumber = "Roll number is required";
    } else if (
      students.some((s) => s.rollNumber === trimmedRoll && s.id !== editingStudent?.id)
    ) {
      newErrors.rollNumber = "This roll number already exists";
    }

    if (!editName.trim()) {
      newErrors.name = "Name is required";
    }

    if (!editMarks.trim()) {
      newErrors.marks = "Marks are required";
    } else {
      const marksNum = Number(editMarks);
      if (isNaN(marksNum)) {
        newErrors.marks = "Marks must be a number";
      } else if (marksNum < 0 || marksNum > 100) {
        newErrors.marks = "Marks must be between 0 and 100";
      }
    }

    setEditErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEditSubmit = () => {
    if (!editingStudent || !validateEdit()) return;

    setStudents((prev) =>
      prev.map((s) =>
        s.id === editingStudent.id
          ? {
              ...s,
              rollNumber: editRoll.trim(),
              name: editName.trim(),
              marks: Number(editMarks),
            }
          : s,
      ),
    );
    toast.success(`${editName.trim()} updated successfully.`);
    setEditingStudent(null);
  };

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Signed in as {user.email}
        </p>
        <h1 className="mt-4 font-heading text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          Student Management <em className="text-primary">System.</em>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Enter student details, view records in a clean table, edit any row, and remove entries you no longer
          need.
        </p>

        <Tabs defaultValue="manage" className="mt-10">
          <TabsList className="rounded-full border border-border bg-card p-1">
            <TabsTrigger value="manage" className="rounded-full px-5 py-2 text-sm data-[state=active]:bg-foreground data-[state=active]:text-background">
              Manage Students
            </TabsTrigger>
            <TabsTrigger value="theory" className="rounded-full px-5 py-2 text-sm data-[state=active]:bg-foreground data-[state=active]:text-background">
              Theory Questions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="manage" className="mt-8">
            <div className="grid gap-8 lg:grid-cols-5">
              <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
                <h2 className="font-heading text-2xl font-medium text-foreground">Add a student</h2>
                <p className="mt-1 text-sm text-muted-foreground">Fill in the details below. All fields are required.</p>
                <div className="mt-6">
                  <StudentForm onAdd={handleAdd} existingRollNumbers={students.map((s) => s.rollNumber)} />
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-3">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="font-heading text-2xl font-medium text-foreground">Student records</h2>
                    <p className="text-sm text-muted-foreground">Records you have added so far.</p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background">
                    {students.length}
                  </div>
                </div>
                <StudentTable students={students} onDelete={handleDelete} onEdit={openEditDialog} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="theory" className="mt-8">
            <div className="max-w-3xl">
              <TheoryQuestions />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={!!editingStudent} onOpenChange={(open) => !open && setEditingStudent(null)}>
        <DialogContent className="bg-card sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl">Edit student</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="editRoll">Roll Number</Label>
              <Input
                id="editRoll"
                value={editRoll}
                onChange={(e) => setEditRoll(e.target.value)}
                className={editErrors.rollNumber ? "border-destructive focus-visible:ring-destructive" : ""}
              />
              {editErrors.rollNumber && <p className="text-xs text-destructive">{editErrors.rollNumber}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="editName">Name</Label>
              <Input
                id="editName"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className={editErrors.name ? "border-destructive focus-visible:ring-destructive" : ""}
              />
              {editErrors.name && <p className="text-xs text-destructive">{editErrors.name}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="editMarks">Marks (0 – 100)</Label>
              <Input
                id="editMarks"
                type="number"
                value={editMarks}
                onChange={(e) => setEditMarks(e.target.value)}
                className={editErrors.marks ? "border-destructive focus-visible:ring-destructive" : ""}
              />
              {editErrors.marks && <p className="text-xs text-destructive">{editErrors.marks}</p>}
            </div>
            <Button
              onClick={handleEditSubmit}
              className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Save changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
