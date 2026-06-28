import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  marks: number;
}

interface StudentFormProps {
  onAdd: (student: Student) => void;
  existingRollNumbers: string[];
}

export function StudentForm({ onAdd, existingRollNumbers }: StudentFormProps) {
  const [rollNumber, setRollNumber] = useState("");
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!rollNumber.trim()) {
      newErrors.rollNumber = "Roll number is required";
    } else if (existingRollNumbers.includes(rollNumber.trim())) {
      newErrors.rollNumber = "This roll number already exists";
    }

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!marks.trim()) {
      newErrors.marks = "Marks are required";
    } else {
      const marksNum = Number(marks);
      if (isNaN(marksNum)) {
        newErrors.marks = "Marks must be a number";
      } else if (marksNum < 0 || marksNum > 100) {
        newErrors.marks = "Marks must be between 0 and 100";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newStudent: Student = {
      id: crypto.randomUUID(),
      rollNumber: rollNumber.trim(),
      name: name.trim(),
      marks: Number(marks),
    };

    onAdd(newStudent);
    setRollNumber("");
    setName("");
    setMarks("");
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="space-y-2">
        <Label htmlFor="rollNumber" className="text-sm font-semibold text-foreground">
          Roll Number
        </Label>
        <Input
          id="rollNumber"
          placeholder="e.g. 24CS101"
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
          className={errors.rollNumber ? "border-destructive focus-visible:ring-destructive" : ""}
        />
        {errors.rollNumber && <p className="text-xs text-destructive">{errors.rollNumber}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="name" className="text-sm font-semibold text-foreground">
          Name
        </Label>
        <Input
          id="name"
          placeholder="e.g. Aarav Sharma"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={errors.name ? "border-destructive focus-visible:ring-destructive" : ""}
        />
        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="marks" className="text-sm font-semibold text-foreground">
          Marks (0 – 100)
        </Label>
        <Input
          id="marks"
          type="number"
          placeholder="e.g. 87"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          className={errors.marks ? "border-destructive focus-visible:ring-destructive" : ""}
        />
        {errors.marks && <p className="text-xs text-destructive">{errors.marks}</p>}
      </div>

      <Button
        type="submit"
        className="mt-2 w-full gap-2 rounded-full bg-primary py-6 text-primary-foreground hover:bg-primary/90"
      >
        <Plus className="h-4 w-4" />
        Add Student
      </Button>
    </form>
  );
}
