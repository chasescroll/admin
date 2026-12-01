import { BusinessStats } from "../components/BusinessStats"
import { BusinessTable } from "../components/BusinessTable"

export default function BusinessesPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <BusinessStats />
      <BusinessTable />
    </div>
  )
}
