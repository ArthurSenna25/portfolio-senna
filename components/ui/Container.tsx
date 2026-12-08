export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-[clamp(20px,4vw,64px)] ${className}`}>{children}</div>;
}
