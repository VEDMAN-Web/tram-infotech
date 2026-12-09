import CompanyBlock from "@/components/CompanyBlock";
import siteConfig from "@/site.config";

export const metadata = {
  title: "Terms of use",
  description: `Terms for using the ${siteConfig.name} website.`,
  alternates: { canonical: "/terms-of-use" },
};

export default function TermsOfUse() {
  return (
    <section className="legal">
      <div className="container legal-inner">
        <span className="eyebrow">Legal</span>
        <h1>Terms of use</h1>
        <p className="updated">Last updated: 10 December 2026</p>

        <p>
          These terms apply to your use of this website. By using the site you accept them. If you do not agree,
          please do not use the site.
        </p>

        <h2>1. About us</h2>
        <CompanyBlock />

        <h2>2. Purpose of the website</h2>
        <p>
          This website gives general information about our company and services. It is not an offer. Any work we do
          for you is covered by a separate written agreement, which takes priority over these terms.
        </p>

        <h2>3. Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>use the site in a way that breaks the law or harms others;</li>
          <li>try to get unauthorised access to the site, its servers or data;</li>
          <li>send malware, spam or automated traffic that disrupts the site;</li>
          <li>copy or reuse content from the site for commercial purposes without our written permission.</li>
        </ul>

        <h2>4. Intellectual property</h2>
        <p>
          The text, design, illustrations, logo and code on this site belong to {siteConfig.name} or are used with
          permission. They are protected by copyright and other laws.
        </p>

        <h2>5. Accuracy of information</h2>
        <p>
          We work to keep the information on this site correct and current, but it is provided &quot;as is&quot;. We
          may change or remove content at any time without notice.
        </p>

        <h2>6. Links to other websites</h2>
        <p>We are not responsible for the content or privacy practices of websites we link to.</p>

        <h2>7. Limitation of liability</h2>
        <p>
          As far as the law allows, we are not liable for any loss arising from your use of this website or from
          relying on its content. Nothing in these terms limits liability that cannot be limited by law.
        </p>

        <h2>8. Privacy</h2>
        <p>
          How we handle personal data is explained in our <a href="/privacy-policy">privacy policy</a>.
        </p>

        <h2>9. Governing law</h2>
        <p>These terms are governed by the laws of the Republic of Latvia. Mandatory consumer protection rules of your country of residence still apply.</p>

        <h2>10. Contact</h2>
        <p>
          Questions about these terms? Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </div>
    </section>
  );
}
