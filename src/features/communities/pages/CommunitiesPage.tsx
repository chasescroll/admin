import { CommunityStats } from "../components/CommunityStats"
import { CommunityTable } from "../components/CommunityTable"

export default function CommunitiesPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <CommunityStats />
      <CommunityTable />
    </div>
  )
}
