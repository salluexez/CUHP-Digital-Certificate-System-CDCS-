import { useEffect, useState } from "react";
import { fetchDashboardSummary } from "../../api/certificateApi";
import { fetchEvents } from "../../api/eventApi";
import { SectionHeader } from "../../components/data-display/SectionHeader";
import { StatCard } from "../../components/data-display/StatCard";

export function DashboardPage() {
  const [summary, setSummary] = useState({
    totalEvents: 0,
    totalCertificates: 0,
    recentCertificates: [],
  });
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchDashboardSummary().then(setSummary).catch(() => null);
    fetchEvents().then(setEvents).catch(() => null);
  }, []);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Overview"
        title="Editorial control over every issued certificate."
        description="Monitor event activity, recent generations, and public-facing records from one dashboard."
      />

      <section className="grid gap-5 md:grid-cols-3">
        <StatCard label="Total Events" value={summary.totalEvents} hint="All stored event records" />
        <StatCard label="Certificates" value={summary.totalCertificates} hint="Issued certificate count" />
        <StatCard label="Active Catalog" value={events.filter((event) => event.status === "active").length} hint="Currently active events" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="editorial-card p-8">
          <p className="text-xs uppercase tracking-[0.16em] text-on-surface-variant">
            Recent Certificates
          </p>
          <div className="mt-6 space-y-3">
            {summary.recentCertificates.length ? (
              summary.recentCertificates.map((certificate) => (
                <div
                  key={certificate._id}
                  className="rounded-2xl bg-surface-low px-5 py-4"
                >
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="font-semibold">{certificate.recipientName}</p>
                      <p className="text-sm text-on-surface-variant">
                        {certificate.eventTitle}
                      </p>
                    </div>
                    <p className="text-xs uppercase tracking-[0.14em] text-primary">
                      {certificate.certificateId}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-on-surface-variant">
                No certificates have been generated yet.
              </p>
            )}
          </div>
        </div>

        <div className="editorial-card p-8">
          <p className="text-xs uppercase tracking-[0.16em] text-on-surface-variant">
            Event Snapshot
          </p>
          <div className="mt-6 space-y-3">
            {events.slice(0, 5).map((event) => (
              <div key={event._id} className="rounded-2xl bg-surface-low px-5 py-4">
                <p className="font-semibold">{event.title}</p>
                <p className="mt-1 text-sm text-on-surface-variant">
                  {new Date(event.eventDate).toLocaleDateString("en-IN")} • {event.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
