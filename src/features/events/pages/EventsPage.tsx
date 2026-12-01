import { EventStats } from "../components/EventStats"
import { EventTable } from "../components/EventTable"

export default function EventsPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <EventStats />
      <EventTable />
    </div>
  )
}
