import siteConfig from "@/site.config";

export default function CompanyBlock() {
  return (
    <div className="legal-company">
      <p>
        <strong>{siteConfig.name}</strong>
      </p>
      <p>
        Registration number:{" "}
        {siteConfig.registrationNumber || "registration in progress — will be published here once completed"}
      </p>
      <p>Registered office: {siteConfig.registeredOffice || "to be published once registration is completed"}</p>
      <p>
        Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
      </p>
    </div>
  );
}
