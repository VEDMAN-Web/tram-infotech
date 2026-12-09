import Link from "next/link";
import Logo from "./Logo";
import siteConfig from "@/site.config";

export function RegistrationLine() {
  if (!siteConfig.registrationNumber) {
    return <>Company registration in progress</>;
  }
  return (
    <>
      Registration number: {siteConfig.registrationNumber}
      {siteConfig.registeredOffice ? ` · Registered office: ${siteConfig.registeredOffice}` : ""}
    </>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="footer-legal">
              {siteConfig.name}
              <br />
              <RegistrationLine />
            </p>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="/#services">Services</a></li>
              <li><a href="/#approach">How we work</a></li>
              <li><a href="/#focus">Focus</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact &amp; legal</h4>
            <ul>
              <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
              <li><Link href="/privacy-policy">Privacy policy</Link></li>
              <li><Link href="/terms-of-use">Terms of use</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {siteConfig.name}. All rights reserved.</span>
          <span>Keep moving forward.</span>
        </div>
      </div>
    </footer>
  );
}
