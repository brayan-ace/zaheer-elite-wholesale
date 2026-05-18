import logo from "../assets/logo.png";

export function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="Zaheer Electronics logo"
      className={className + " w-auto object-contain drop-shadow-[0_2px_20px_rgba(96,165,250,0.35)]"}
    />
  );
}
