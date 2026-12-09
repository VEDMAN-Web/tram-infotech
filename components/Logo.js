import Link from "next/link";
import siteConfig from "@/site.config";

export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#e0412b" />
      <path d="M9 11h22" stroke="#f5f2ec" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 11v18" stroke="#f5f2ec" strokeWidth="3" strokeLinecap="round" />
      <circle cx="20" cy="30" r="3.2" fill="#15181c" stroke="#f5f2ec" strokeWidth="2" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${siteConfig.name} home`}>
      <LogoMark />
      <span>
        {siteConfig.shortName}
        <small>{siteConfig.name}</small>
      </span>
    </Link>
  );
}
