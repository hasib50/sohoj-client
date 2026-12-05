"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Eye, EyeOff, Headphones, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Logo from "./Logo";
import { useT } from "./LangProvider";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.5-4.2 7-10.3 7-17.6z" /><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 010-9.4l-7.9-6.1a24 24 0 000 21.6l7.9-6.1z" /><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" /></svg>
);

const nextUrl = () => {
  if (typeof window === "undefined") return "/dashboard";
  const n = new URLSearchParams(window.location.search).get("next");
  return n && n.startsWith("/") && !n.startsWith("//") ? n : "/dashboard";
};

// Quick demo login buttons. Turn them on with NEXT_PUBLIC_DEMO_LOGIN=true (and off by removing it).
const DEMO_ON = process.env.NEXT_PUBLIC_DEMO_LOGIN === "true";
const DEMOS = [
  { label: "Demo user", email: "user@sohoj.demo", password: "User@12345" },
  { label: "Demo admin", email: "admin@sohoj.demo", password: "Admin@12345" },
];

export default function AuthForm({ mode }) {
  const signUp = mode === "sign-up";
  const tr = useT();
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  function validate() {
    const e = {};
    if (signUp && f.name.trim().length < 2) e.name = tr("Enter your full name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = tr("Enter a valid email address.");
    if (f.password.length < 8) e.password = tr("Password must be at least 8 characters.");
    setErr(e);
    return !Object.keys(e).length;
  }

  async function submit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    const callbackURL = nextUrl();
    const { error } = signUp
      ? await authClient.signUp.email({ name: f.name.trim(), email: f.email, password: f.password, callbackURL })
      : await authClient.signIn.email({ email: f.email, password: f.password, callbackURL });
    setBusy(false);
    if (error) return toast.error(error.message || tr("Could not continue. Please check your details."));
    toast.success(signUp ? tr("Account created. Welcome!") : tr("Welcome back!"));
    window.location.assign(callbackURL);
  }

  async function google() {
    setBusy(true);
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: nextUrl() });
    if (error) { setBusy(false); toast.error(error.message || tr("Google sign-in failed.")); }
  }

  // One click sign in with a demo account
  async function demo(d) {
    setBusy(true);
    const callbackURL = nextUrl();
    const { error } = await authClient.signIn.email({ email: d.email, password: d.password, callbackURL });
    if (error) { setBusy(false); return toast.error(tr("Demo account is not ready. Please try again later.")); }
    toast.success(tr("Welcome back!"));
    window.location.assign(callbackURL);
  }

  const field = (id, label, type, ph, auto) => (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <div className="relative">
        <input id={id} type={id === "password" && show ? "text" : type} value={f[id]} onChange={set(id)} placeholder={ph} autoComplete={auto}
          className="input" aria-invalid={!!err[id]} aria-describedby={err[id] ? `${id}-err` : undefined} />
        {id === "password" && (
          <button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-slate-500" aria-label={show ? tr("Hide password") : tr("Show password")}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
        )}
      </div>
      {err[id] && <p id={`${id}-err`} className="mt-1.5 text-sm text-red-600" role="alert">{err[id]}</p>}
    </div>
  );

  return (
    <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-[1fr_1.05fr]">
      <div className="flex items-center px-4 py-12 sm:px-8">
        <div className="mx-auto w-full max-w-md">
          <Logo className="mb-8" />
          <h1 className="text-3xl sm:text-4xl">{signUp ? tr("Create your account") : tr("Welcome back")}</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{signUp ? tr("Save your results and keep your reading settings.") : tr("Sign in to open your library and tools.")}</p>

          <button type="button" onClick={google} disabled={busy} className="btn-outline mt-8 w-full py-3"><GoogleIcon /> {tr("Continue with Google")}</button>
          <div className="my-6 flex items-center gap-3 text-sm text-slate-500"><span className="h-px flex-1 bg-slate-200 dark:bg-ink-700" />{tr("or use email")}<span className="h-px flex-1 bg-slate-200 dark:bg-ink-700" /></div>

          <form onSubmit={submit} noValidate className="space-y-4">
            {signUp && field("name", tr("Full name"), "text", tr("Your name"), "name")}
            {field("email", tr("Email"), "email", "you@example.com", "email")}
            {field("password", tr("Password"), "password", tr("At least 8 characters"), signUp ? "new-password" : "current-password")}
            <button type="submit" disabled={busy} className="btn-primary w-full py-3">{busy ? tr("Please wait...") : signUp ? tr("Create account") : tr("Sign in")}</button>
          </form>

          {!signUp && DEMO_ON && (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-4 dark:border-ink-700">
              <p className="text-sm font-semibold text-ink-900 dark:text-white">{tr("Quick demo login")}</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {DEMOS.map((d) => (
                  <button key={d.email} type="button" disabled={busy} onClick={() => demo(d)} className="btn-outline py-2.5">{tr(d.label)}</button>
                ))}
              </div>
            </div>
          )}

          <p className="mt-6 text-center text-sm">
            {signUp ? tr("Already have an account?") : tr("New to Sohoj?")}{" "}
            <Link href={signUp ? "/sign-in" : "/sign-up"} className="font-semibold text-brand-700 underline-offset-4 hover:underline dark:text-brand-300">{signUp ? tr("Sign in") : tr("Create an account")}</Link>
          </p>
        </div>
      </div>

      <aside className="hero-bg relative isolate hidden overflow-hidden text-white lg:flex lg:items-center lg:justify-center" aria-hidden="true">
        <div className="dotgrid absolute inset-0 -z-10 opacity-35" />
        <div className="absolute -left-20 top-10 -z-10 h-72 w-72 animate-drift rounded-full bg-aqua-500/25 blur-3xl" />
        <div className="absolute -right-16 bottom-0 -z-10 h-80 w-80 animate-drift rounded-full bg-brand-500/30 blur-3xl [animation-delay:-5s]" />
        <div className="max-w-md px-10">
          <p className="font-sans text-4xl font-extrabold leading-tight">কঠিন লেখা,<br /><span className="gradient-text">এখন সহজ।</span></p>
          <p className="mt-4 text-slate-300">{tr("Read it. Understand it. Do it.")}</p>
          <div className="mt-10 rotate-[-2deg] rounded-3xl border border-white/20 bg-ink-900/70 p-5 shadow-glow backdrop-blur-xl">
            <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-marker-400 text-ink-950"><Volume2 size={18} /></span><p className="text-sm font-semibold">সহজ বাংলা</p></div>
            <p className="mt-3 font-display text-xl font-semibold leading-9"><span className="rounded-md bg-marker-400 px-1 text-ink-950">বাকি টাকা</span> না দিলে সংযোগ কেটে দেওয়া হবে।</p>
          </div>
          <ul className="mt-8 space-y-3 text-slate-200">
            {["Save every result in your library", "Listen with word highlighting", "Keep your reading settings on every device"].map((x) => (
              <li key={x} className="flex items-center gap-3"><CheckCircle2 size={20} className="text-aqua-300" />{tr(x)}</li>
            ))}
          </ul>
          <p className="mt-8 inline-flex items-center gap-2 text-sm text-slate-400"><Headphones size={16} /> {tr("Free to use")}</p>
        </div>
      </aside>
    </div>
  );
}