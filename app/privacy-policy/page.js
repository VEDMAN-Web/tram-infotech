import CompanyBlock from "@/components/CompanyBlock";
import siteConfig from "@/site.config";

export const metadata = {
  title: "Privacy policy",
  description: `How ${siteConfig.name} collects and uses personal data under the GDPR.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <section className="legal">
      <div className="container legal-inner">
        <span className="eyebrow">Legal</span>
        <h1>Privacy policy</h1>
        <p className="updated">Last updated: 10 December 2026</p>

        <p>
          This policy explains how we collect and use personal data when you visit this website or contact us. It is
          written in line with the EU General Data Protection Regulation (Regulation (EU) 2016/679, &quot;GDPR&quot;).
        </p>

        <h2>1. Who we are</h2>
        <p>The data controller for this website is:</p>
        <CompanyBlock />

        <h2>2. What data we collect</h2>
        <ul>
          <li>
            <strong>Data you send us:</strong> your name, email address, phone number, company and the content of
            your message when you email us.
          </li>
          <li>
            <strong>Technical data:</strong> IP address, browser type, device and pages visited, collected
            automatically by our hosting provider for security and to keep the site working.
          </li>
        </ul>
        <p>We do not ask for special categories of personal data. Please do not send them to us.</p>

        <h2>3. Why we use it and our legal basis</h2>
        <ul>
          <li>To reply to your enquiry and prepare an offer, as steps before a contract (Art. 6(1)(b) GDPR).</li>
          <li>To provide services we have agreed with you, as performance of a contract (Art. 6(1)(b)).</li>
          <li>To keep the website secure and working, based on our legitimate interest (Art. 6(1)(f)).</li>
          <li>To meet accounting and other legal duties, as a legal obligation (Art. 6(1)(c)).</li>
        </ul>

        <h2>4. Cookies</h2>
        <p>
          This website does not use advertising or analytics cookies. If we add any in the future, we will ask for
          your consent first and update this policy.
        </p>

        <h2>5. Who we share data with</h2>
        <p>
          We share data only with service providers who help us run the business, for example website hosting and
          email providers, and only as much as they need. Some providers may process data outside the European
          Economic Area; where they do, we rely on safeguards such as the European Commission&apos;s Standard
          Contractual Clauses. We never sell personal data.
        </p>

        <h2>6. How long we keep it</h2>
        <p>
          We keep enquiry emails for up to 24 months after our last contact, and contract and invoice records for as
          long as the law requires. After that we delete or anonymise the data.
        </p>

        <h2>7. Your rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>access the personal data we hold about you;</li>
          <li>have it corrected or deleted;</li>
          <li>restrict or object to how we use it;</li>
          <li>receive it in a portable format;</li>
          <li>withdraw consent at any time, where we rely on consent.</li>
        </ul>
        <p>
          To use any of these rights, email{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. You can also complain to a data protection
          authority: the Data State Inspectorate (Datu valsts inspekcija) in Latvia, or the authority in the EU country
          where you live.
        </p>

        <h2>8. Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The latest version is always on this page, with the date at the
          top.
        </p>
      </div>
    </section>
  );
}
