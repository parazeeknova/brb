export function BrandIcon({ className = "size-8" }: { className?: string }) {
  return (
    <img
      alt=""
      className={`shrink-0 ${className}`}
      height={32}
      src="/favicon.svg"
      width={32}
    />
  );
}
