import { Link } from "@tanstack/react-router";
import logoImg from "@/assets/imgs/breep-sofbiz-logo-final-YNqyGGNOK8hQ0D3M.avif";
import { cn } from "@/lib/utils";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Breep Sofbiz home">
      <img
        src={logoImg}
        alt="Breep Sofbiz"
        className={cn("h-10 w-auto", light && "brightness-0 invert")}
      />
    </Link>
  );
}
