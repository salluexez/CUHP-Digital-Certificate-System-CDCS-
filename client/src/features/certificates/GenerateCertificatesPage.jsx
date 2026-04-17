import { useEffect, useState } from "react";
import { toast } from "sonner";
import { fetchEvents } from "../../api/eventApi";
import { fetchCertificates, generateCertificates } from "../../api/certificateApi";
import { CuratedTable } from "../../components/data-display/CuratedTable";
import { SectionHeader } from "../../components/data-display/SectionHeader";
import { PrimaryButton, SecondaryButton } from "../../components/ui/Buttons";
import { SelectInput, TextInput } from "../../components/ui/Inputs";
import { TemplateSelector } from "../../components/certificates/TemplateSelector";

const blankRecipient = {
  recipientName: "",
  recipientEmail: "",
  recipientDepartment: "",
  recipientRollNo: "",
};

function downloadCsvTemplate() {
  const template =
    "recipientName,recipientEmail,recipientDepartment,recipientRollNo\nJane Doe,jane@example.com,Computer Science,CUHP001";
  const blob = new Blob([template], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "cdcs-recipients-template.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export function GenerateCertificatesPage() {
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const [recipients, setRecipients] = useState([blankRecipient]);
  const [generated, setGenerated] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchEvents()
      .then((items) => {
        setEvents(items);
        if (items[0]?._id) {
          setSelectedEventId(items[0]._id);
        }
      })
      .catch(() => toast.error("Failed to load events."));

    fetchCertificates()
      .then((response) => setGenerated(response.certificates))
      .catch(() => null);
  }, []);

  function updateRecipient(index, field, value) {
    setRecipients((current) =>
      current.map((recipient, currentIndex) =>
        currentIndex === index ? { ...recipient, [field]: value } : recipient,
      ),
    );
  }

  function addRecipientRow() {
    setRecipients((current) => [...current, blankRecipient]);
  }

  function removeRecipientRow(index) {
    setRecipients((current) => current.filter((_, currentIndex) => currentIndex !== index));
  }

  async function handleCsvUpload(event) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const text = await file.text();
    const [headerLine, ...lines] = text.split(/\r?\n/).filter(Boolean);
    const headers = headerLine.split(",").map((value) => value.trim());
    const parsed = lines.map((line) => {
      const values = line.split(",").map((value) => value.trim());
      return headers.reduce((accumulator, header, index) => {
        accumulator[header] = values[index] || "";
        return accumulator;
      }, {});
    });
    setRecipients(parsed);
    toast.success(`Loaded ${parsed.length} recipients from CSV.`);
  }

  async function handleGenerate() {
    try {
      setIsSubmitting(true);
      const certificates = await generateCertificates({
        eventId: selectedEventId,
        recipients,
        templateType: selectedTemplate,
      });
      setGenerated(certificates);
      toast.success(`Generated ${certificates.length} certificate(s).`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Generation failed.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Certificate Generation"
        title="Compose issuance batches with manual and CSV input."
        description="Select an event, prepare recipients, then generate downloadable PDF certificates with verification-backed QR codes."
        actions={
          <SecondaryButton type="button" onClick={downloadCsvTemplate}>
            Download CSV Format
          </SecondaryButton>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
        <div className="space-y-6">
          <div className="editorial-card p-8">
            <div className="grid gap-4 md:grid-cols-[1fr_auto]">
              <SelectInput
                label="Select Event"
                value={selectedEventId}
                onChange={(event) => setSelectedEventId(event.target.value)}
              >
                {events.map((event) => (
                  <option key={event._id} value={event._id}>
                    {event.title}
                  </option>
                ))}
              </SelectInput>
              <label className="block space-y-2">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-on-surface-variant">
                  CSV Upload
                </span>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleCsvUpload}
                  className="editorial-input py-[0.83rem]"
                />
              </label>
            </div>
          </div>

          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onTemplateChange={setSelectedTemplate}
          />

          <div className="editorial-card p-8">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.16em] text-on-surface-variant">
                Recipients
              </p>
              <button type="button" className="text-sm text-primary" onClick={addRecipientRow}>
                Add row
              </button>
            </div>
            <div className="mt-6 space-y-4">
              {recipients.map((recipient, index) => (
                <div key={`${recipient.recipientEmail}-${index}`} className="rounded-3xl bg-surface-low p-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <TextInput
                      label="Recipient Name"
                      value={recipient.recipientName}
                      onChange={(event) =>
                        updateRecipient(index, "recipientName", event.target.value)
                      }
                    />
                    <TextInput
                      label="Email"
                      value={recipient.recipientEmail}
                      onChange={(event) =>
                        updateRecipient(index, "recipientEmail", event.target.value)
                      }
                    />
                    <TextInput
                      label="Department"
                      value={recipient.recipientDepartment}
                      onChange={(event) =>
                        updateRecipient(index, "recipientDepartment", event.target.value)
                      }
                    />
                    <TextInput
                      label="Roll No / Registration No"
                      value={recipient.recipientRollNo}
                      onChange={(event) =>
                        updateRecipient(index, "recipientRollNo", event.target.value)
                      }
                    />
                  </div>
                  {recipients.length > 1 ? (
                    <button
                      type="button"
                      className="mt-4 text-sm text-error"
                      onClick={() => removeRecipientRow(index)}
                    >
                      Remove row
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
            <PrimaryButton className="mt-6" disabled={isSubmitting} onClick={handleGenerate}>
              {isSubmitting ? "Generating..." : "Generate Certificates"}
            </PrimaryButton>
          </div>
        </div>

        <div>
          <CuratedTable
            columns={[
              { label: "Recipient", className: "col-span-4" },
              { label: "Event", className: "col-span-4" },
              { label: "Certificate ID", className: "col-span-2" },
              { label: "PDF", className: "col-span-2 text-right" },
            ]}
            rows={generated}
            emptyText="Generated certificates will appear here."
            renderRow={(certificate) => (
              <div key={certificate._id} className="editorial-table-row grid grid-cols-12 gap-3 px-4 py-4">
                <div className="col-span-4">
                  <p className="font-semibold">{certificate.recipientName}</p>
                  <p className="text-sm text-on-surface-variant">{certificate.recipientDepartment}</p>
                </div>
                <div className="col-span-4 text-sm text-on-surface-variant">
                  {certificate.eventTitle}
                </div>
                <div className="col-span-2 text-xs uppercase tracking-[0.14em] text-primary">
                  {certificate.certificateId}
                </div>
                <div className="col-span-2 text-right">
                  <a
                    className="text-sm text-primary"
                    href={certificate.pdfUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Open
                  </a>
                </div>
              </div>
            )}
          />
        </div>
      </section>
    </div>
  );
}
