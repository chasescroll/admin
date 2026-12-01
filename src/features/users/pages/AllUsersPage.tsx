import { UserTable } from "../components/UserTable"

export default function AllUsersPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <UserTable />
    </div>
  )
}
