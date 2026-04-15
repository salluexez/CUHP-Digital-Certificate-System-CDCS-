import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { createEvent, deleteEvent, fetchEvents, updateEvent } from "../../api/eventApi";
import { CuratedTable } from "../../components/data-display/CuratedTable";
import { SectionHeader } from "../../components/data-display/SectionHeader";
import { PrimaryButton, SecondaryButton } from "../../components/ui/Buttons";
import { SelectInput, TextArea, TextInput } from "../../components/ui/Inputs";

const initialValues = {
  title: "",
  description: "",
  organizer: "",
  venue: "",
  eventDate: "",
  status: "draft",
};

export function EventsPage() {
  const [events, setEvents] = useState([]);
  const [selected, setSelected] = useState(null);
  const { register, handleSubmit, reset } = useForm({ defaultValues: initialValues });

  async function loadEvents() {
    const response = await fetchEvents();
    setEvents(response);
  }

  useEffect(() => {
    loadEvents().catch(() => toast.error("Failed to load events."));
  }, []);

  async function onSubmit(values) {
    try {
      if (selected?._id) {
        await updateEvent(selected._id, values);
        toast.success("Event updated.");
      } else {
        await createEvent(values);
        toast.success("Event created.");
      }
      reset(initialValues);
      setSelected(null);
      loadEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save event.");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteEvent(id);
      toast.success("Event deleted.");
      if (selected?._id === id) {
        setSelected(null);
        reset(initialValues);
      }
      loadEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete event.");
    }
  }

  function beginEdit(event) {
    setSelected(event);
    reset({
      title: event.title,
      description: event.description,
      organizer: event.organizer,
      venue: event.venue,
      eventDate: event.eventDate.slice(0, 10),
      status: event.status,
    });
  }

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Events"
        title="Curate the source record for every certificate."
        description="Maintain clean event metadata before any certificate is issued. This record becomes the source of truth during generation."
      />

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="editorial-card p-8">
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <TextInput label="Event Title" {...register("title")} />
            <TextArea label="Description" {...register("description")} />
            <div className="grid gap-4 md:grid-cols-2">
              <TextInput label="Organizer" {...register("organizer")} />
              <TextInput label="Venue" {...register("venue")} />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <TextInput label="Event Date" type="date" {...register("eventDate")} />
              <SelectInput label="Status" {...register("status")}>
                <option value="draft">Draft</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </SelectInput>
            </div>
            <div className="flex gap-3">
              <PrimaryButton type="submit">
                {selected ? "Update Event" : "Create Event"}
              </PrimaryButton>
              <SecondaryButton
                type="button"
                onClick={() => {
                  setSelected(null);
                  reset(initialValues);
                }}
              >
                Reset
              </SecondaryButton>
            </div>
          </form>
        </div>

        <div>
          <CuratedTable
            columns={[
              { label: "Title", className: "col-span-4" },
              { label: "Date", className: "col-span-3" },
              { label: "Status", className: "col-span-2" },
              { label: "Actions", className: "col-span-3 text-right" },
            ]}
            rows={events}
            emptyText="No events added yet."
            renderRow={(event) => (
              <div key={event._id} className="editorial-table-row grid grid-cols-12 gap-3 px-4 py-4">
                <div className="col-span-4">
                  <p className="font-semibold">{event.title}</p>
                  <p className="text-sm text-on-surface-variant">{event.organizer}</p>
                </div>
                <div className="col-span-3 text-sm text-on-surface-variant">
                  {new Date(event.eventDate).toLocaleDateString("en-IN")}
                </div>
                <div className="col-span-2 text-sm capitalize text-primary">{event.status}</div>
                <div className="col-span-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => beginEdit(event)}
                    className="text-sm text-primary"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(event._id)}
                    className="text-sm text-error"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          />
        </div>
      </section>
    </div>
  );
}
