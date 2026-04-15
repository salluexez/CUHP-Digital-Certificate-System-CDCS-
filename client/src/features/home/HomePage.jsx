import { Link } from "react-router-dom";
import { PageShell } from "../../components/layout/PageShell";
import { PrimaryButton, SecondaryButton } from "../../components/ui/Buttons";

export function HomePage() {
  return (
    <PageShell
      eyebrow="CUHP Digital Certificate System"
      title="Institutional verification with a curated academic interface."
      description="Generate event certificates from a single administrative workspace and let the public verify any credential by certificate ID or QR code."
      actions={
        <div className="flex flex-col gap-3">
          <Link to="/admin/login">
            <PrimaryButton className="w-full">Admin Login</PrimaryButton>
          </Link>
          <Link to="/verify">
            <SecondaryButton className="w-full">Verify Certificate</SecondaryButton>
          </Link>
        </div>
      }
    >
      <section className="grid gap-6 md:grid-cols-2">
        <div className="editorial-card p-8">
          <p className="text-xs uppercase tracking-[0.16em] text-on-surface-variant">
            Admin Workflow
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
            Events, batches, and signed records.
          </h2>
          <p className="mt-4 text-sm leading-6 text-on-surface-variant">
            Create events, upload recipients manually or through CSV, generate QR-backed certificates, and keep every issuance traceable from a single office console.
          </p>
        </div>
        <div className="rounded-[2rem] bg-atmospheric p-8 text-white">
          <p className="text-xs uppercase tracking-[0.16em] text-white/70">
            Public Verification
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
            Fast trust for every certificate.
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/80">
            Each certificate contains a unique certificate ID and QR code that resolves to a public verification page with issued status and downloadable proof.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
