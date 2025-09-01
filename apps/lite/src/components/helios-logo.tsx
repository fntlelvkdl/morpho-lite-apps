export function HeliosLogo({ className = "", size = 24 }: { className?: string; size?: number }) {
  return <img src="/helios-logo-sm.png" alt="Helios Finance" width={size} height={size} className={className} />;
}

export function HeliosWordmark({ className = "" }: { className?: string }) {
  return <img src="/helios-logo.png" alt="Helios Finance" className={`h-8 ${className}`} />;
}
