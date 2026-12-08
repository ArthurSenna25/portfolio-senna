export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`m-0 font-mono text-[12px] tracking-[.16em] text-muted uppercase ${className}`}>{children}</p>
  );
}
