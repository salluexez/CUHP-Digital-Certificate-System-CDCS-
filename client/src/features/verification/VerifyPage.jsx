import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { verifyCertificate } from "../../api/verifyApi";
import { PageShell } from "../../components/layout/PageShell";
import { PrimaryButton } from "../../components/ui/Buttons";
import { TextInput } from "../../components/ui/Inputs";

export function VerifyPage() {
  const [searchParams] = useSearchParams();
  const [certificateId, setCertificateId] = useState(
    searchParams.get("certificateId") || "",
  );
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const initialId = searchParams.get("certificateId");
    if (initialId) {
      handleVerify(initialId);
    }
  }, []);

  async function handleVerify(explicitId) {
    const targetId = explicitId || certificateId;
    if (!targetId) {
      toast.error("Enter a certificate ID.");
      return;
    }

    try {
      setLoading(true);
      const response = await verifyCertificate(targetId);
      setResult(response);
    } catch (error) {
      toast.error(error.response?.data?.message || "Verification failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell
      eyebrow="Public Verification"
      title="Confirm the authenticity of a university certificate."
      description="Enter a certificate ID or open the verification link from the embedded QR code to inspect the issued record."
    >
      <div className="space-y-6">
        <div className="editorial-card max-w-2xl p-8">
          <div className="grid gap-4 md:grid-cols-[1fr_auto]">
            <TextInput
              label="Certificate ID"
              value={certificateId}
              onChange={(event) => setCertificateId(event.target.value)}
              placeholder="CDCS-20260415-0001"
            />
            <PrimaryButton className="mt-7" disabled={loading} onClick={() => handleVerify()}>
              {loading ? "Checking..." : "Verify"}
            </PrimaryButton>
          </div>
        </div>

        {result ? (
          <div className="editorial-card max-w-2xl p-8">
            <p
              className={`text-xs uppercase tracking-[0.18em] ${
                result.status === "valid" ? "text-primary" : "text-error"
              }`}
            >
              {result.status === "not_found" ? "Not Found" : result.status}
            </p>

            {result.certificate ? (
              <div className="mt-5 space-y-4">
                <div>
                  <h2 className="text-3xl font-semibold tracking-[-0.04em]">
                    {result.certificate.recipientName}
                  </h2>
                  <p className="mt-2 text-sm text-on-surface-variant">
                    {result.certificate.eventTitle}
                  </p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-surface-low p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-on-surface-variant">
                      Certificate ID
                    </p>
                    <p className="mt-3 font-semibold">{result.certificate.certificateId}</p>
                  </div>
                  <div className="rounded-2xl bg-surface-low p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-on-surface-variant">
                      Issued
                    </p>
                    <p className="mt-3 font-semibold">
                      {new Date(result.certificate.issueDate).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>
                {result.certificate.pdfUrl ? (
                  <a
                    href={result.certificate.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4"
                  >
                    Open certificate PDF
                  </a>
                ) : null}
              </div>
            ) : (
              <p className="mt-5 text-sm text-on-surface-variant">
                No certificate record matched this ID.
              </p>
            )}
          </div>
        ) : null}
      </div>
    </PageShell>
  );
}
