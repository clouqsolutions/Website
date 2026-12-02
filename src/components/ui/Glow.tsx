/**
 * Soft ambient colour behind dark sections: an olive glow and a smaller warm
 * leaf glow. Blurred and low-opacity so it adds warmth without reading as a
 * gradient effect.
 */
export function Glow({ variant = "hero" }: { variant?: "hero" | "page" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className={`absolute rounded-full bg-olive blur-[120px] ${
          variant === "hero"
            ? "-right-[10%] top-[8%] h-[40rem] w-[40rem] opacity-[0.22]"
            : "-right-[8%] -top-[30%] h-[30rem] w-[30rem] opacity-[0.14]"
        }`}
      />
      <div
        className={`absolute rounded-full bg-leaf blur-[110px] ${
          variant === "hero"
            ? "-left-[8%] bottom-[-12%] h-[26rem] w-[26rem] opacity-[0.2]"
            : "left-[20%] -bottom-[40%] h-[20rem] w-[20rem] opacity-[0.1]"
        }`}
      />
    </div>
  );
}
