import { useEffect, useState } from "react";
import { toast } from "sonner";

export function TemplateSelector({ selectedTemplate, onTemplateChange }) {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTemplates();
  }, []);

  async function fetchTemplates() {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/certificates/templates`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!response.ok) throw new Error("Failed to fetch templates");

      const data = await response.json();
      setTemplates(data.data.templates || []);
    } catch (error) {
      toast.error("Failed to load templates");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div className="text-sm text-on-surface-variant">Loading templates...</div>;
  }

  return (
    <div className="editorial-card p-8">
      <p className="text-xs uppercase tracking-[0.16em] text-on-surface-variant mb-6">
        Certificate Template
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onTemplateChange(template.id)}
            className={`rounded-lg border-2 p-4 text-center transition-all ${
              selectedTemplate === template.id
                ? "border-primary bg-primary-container"
                : "border-outline bg-surface-low hover:border-primary"
            }`}
          >
            <div className="inline-block h-8 w-8 rounded mb-2" style={{ backgroundColor: `rgb(${template.colors.primary.r}, ${template.colors.primary.g}, ${template.colors.primary.b})` }} />
            <p className="font-semibold text-sm">{template.name}</p>
            <p className="text-xs text-on-surface-variant mt-1">{template.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
