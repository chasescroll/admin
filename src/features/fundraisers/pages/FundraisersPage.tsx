import { FundraiserStats } from "../components/FundraiserStats"
import { FundraiserList } from "../components/FundraiserList"

export default function FundraisersPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <FundraiserStats />
      <FundraiserList />
    </div>
  )
}
