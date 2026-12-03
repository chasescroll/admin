import { useState } from "react"
import type { BusinessFilterType } from "@/types"
import { BusinessStats } from "../components/BusinessStats"
import { BusinessTable } from "../components/BusinessTable"

export default function BusinessesPage() {
  const [activeFilter, setActiveFilter] = useState<BusinessFilterType>("service")

  return (
    <div className="flex w-full flex-col gap-6">
      <BusinessStats
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
      />
      <BusinessTable
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
    </div>
  )
}
