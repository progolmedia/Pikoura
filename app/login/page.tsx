"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "../lib/auth/authProvider";

function messageFor(code: string) {
  switch (code) {
    case "no-access":
      return "This account does not have access to the admin area.";
    case "auth/invalid-credential":
    case "auth/invalid-email":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Incorrect email or password.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a few minutes and try again.";
    case "auth/network-request-failed":
      return "Network error. Check your connection and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
}

function LoginForm() {
  const { user, profile, loading, signIn, resetPassword } = useAuth();
  const router = useRouter();
  const params = useSearchParams();

  const next = params.get("next");
  const destination = next && next.startsWith("/admin") ? next : "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  // already signed in -> go straight in
  useEffect(() => {
    if (!loading && user && profile) router.replace(destination);
  }, [loading, user, profile, destination, router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setInfo("");
    setBusy(true);
    try {
      await signIn(email.trim(), password);
      router.replace(destination);
    } catch (err) {
      const code =
        (err as { code?: string }).code ?? (err as Error).message ?? "";
      setError(messageFor(code));
      setBusy(false);
    }
  }

  async function onForgot() {
    setError("");
    setInfo("");
    if (!email.trim()) {
      setError("Enter your email above first, then press “Forgot password?”.");
      return;
    }
    try {
      await resetPassword(email.trim());
    } catch {
      // do not reveal whether the account exists
    }
    setInfo("If that email has an account, a reset link is on its way.");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-paper px-4 py-16">
      <div className="w-full max-w-md">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
          Editorial desk
        </p>
        <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight">
          Sign in <span className="text-primary italic">to publish.</span>
        </h1>
        <p className="mt-3 text-sm text-body">
          For editors and authors only. Use the account your administrator
          created for you.
        </p>

        <form
          onSubmit={onSubmit}
          className="mt-8 space-y-5 border border-line bg-surface p-6 sm:p-8"
        >
          <div>
            <label htmlFor="email" className="text-xs font-semibold tracking-wide uppercase">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border border-line bg-paper px-3 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-xs font-semibold tracking-wide uppercase">
                Password
              </label>
              <button
                type="button"
                onClick={onForgot}
                className="text-xs text-primary underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative mt-2">
              <input
                id="password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-line bg-paper px-3 py-3 pr-11 text-sm outline-none focus:border-primary"
              />
              <button
                type="button"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => setShow((s) => !s)}
                className="absolute inset-y-0 right-0 grid w-11 place-items-center text-subtle"
              >
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
              {error}
            </p>
          )}
          {info && (
            <p className="border-l-2 border-primary bg-sage px-3 py-2 text-sm text-sage-text">
              {info}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 bg-ink px-4 py-3 text-sm font-semibold tracking-wide text-cream uppercase disabled:opacity-60"
          >
            {busy && <Loader2 className="size-4 animate-spin" />}
            {busy ? "Signing in" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}