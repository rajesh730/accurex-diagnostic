import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";
import { site } from "@/content/site";

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3 rounded-sm">
      <Image src={logo} alt="" sizes="56px" className="h-8 w-auto" />
      <span className="text-lg leading-none font-semibold text-copper-ink">{site.name}</span>
    </Link>
  );
}
