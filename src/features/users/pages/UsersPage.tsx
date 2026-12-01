import { UserStats } from "../components/UserStats"
import { UserGrowthChart } from "../components/UserGrowthChart"
import { UserTable } from "../components/UserTable"

export default function UsersPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <UserStats />
      <UserGrowthChart />
      <UserTable compact />
    </div>
  )
}
