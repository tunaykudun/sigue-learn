import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <main className="relative min-h-screen w-full bg-[#F4F1EA] flex items-center justify-center">
      <a
        href="/"
        className="absolute top-8 left-8 flex items-baseline gap-1.5"
      >
        <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          className="text-lg text-[#1A1A1A] tracking-tight leading-none">
          Sigue
        </span>
        <span className="font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-[#E2725B] leading-none">
          Learn
        </span>
      </a>

      <SignUp />
    </main>
  );
}
