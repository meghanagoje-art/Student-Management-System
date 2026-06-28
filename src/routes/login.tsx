import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/auth-context";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login · Student Management System" },
      { name: "description", content: "Sign in to manage your student records." },
    ],
  }),
  component: Login,
});

function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }
    login(email.trim());
    router.navigate({ to: "/dashboard" });
  };

  return (
    <div className="flex flex-col items-center justify-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background">
        <GraduationCap className="h-7 w-7" />
      </div>
      <p className="text-center text-sm text-muted-foreground">Sign in to manage your student records.</p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-sm"
      >
        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="At least 4 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button
            type="submit"
            className="w-full gap-2 rounded-full bg-primary py-6 text-base text-primary-foreground hover:bg-primary/90"
          >
            <ArrowRight className="h-4 w-4" />
            Sign in
          </Button>
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          This is a demo login — any non-empty email and password (4+ chars) will let you in.
        </p>
      </form>

      <p className="mt-8 text-sm text-muted-foreground">
        New here?{" "}
        <Link to="/" className="font-medium text-primary underline underline-offset-4 hover:text-primary/80">
          Learn more about the app
        </Link>
      </p>
    </div>
  );
}
