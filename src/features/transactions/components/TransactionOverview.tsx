import { useState } from "react"
import { Send } from "lucide-react"
import toast from "react-hot-toast"
import { BarComparisonChart, DonutSummaryChart } from "@/components/charts"
import { Button } from "@/components/ui/button"

export function TransactionOverview() {
  const [reportEmail, setReportEmail] = useState("")

  const handleSendReport = (e: React.FormEvent) => {
    e.preventDefault()
    if (!reportEmail.trim()) {
      toast.error("Please enter a recipient email address.")
      return
    }
    toast.success(`Transaction report queued for ${reportEmail.trim()}`)
    setReportEmail("")
  }

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {/* Main Bar Chart */}
      <div className="lg:col-span-2">
        <BarComparisonChart />
      </div>

      {/* Right column: Summary Donut + Send Report */}
      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <h3 className="text-sm font-semibold text-slate-900">
            Total Transactions
          </h3>
          <p className="text-xs text-slate-500">Completion status ratio</p>

          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="space-y-3.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                <div>
                  <p className="text-sm font-bold text-slate-900">68%</p>
                  <p className="text-xs text-slate-500">Completed</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-error" />
                <div>
                  <p className="text-sm font-bold text-slate-900">32%</p>
                  <p className="text-xs text-slate-500">Pending (237)</p>
                </div>
              </div>
            </div>

            <DonutSummaryChart
              centerLabel="Orders"
              segments={[
                { name: "Completed", value: 504, color: "#5465E0" },
                { name: "Pending", value: 237, color: "#F43F5E" },
              ]}
            />
          </div>
        </div>

        <form
          onSubmit={handleSendReport}
          className="flex flex-1 flex-col justify-center gap-3 rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs"
        >
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Schedule Report
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Send a transaction summary directly to your inbox.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="email"
              value={reportEmail}
              onChange={(e) => setReportEmail(e.target.value)}
              placeholder="finance@chasescroll.com"
              className="h-10 flex-1 rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-brand focus:bg-white focus:outline-none"
            />
            <Button
              type="submit"
              size="sm"
              className="h-10 gap-1.5 rounded-xl px-4 text-xs font-semibold"
            >
              <Send className="h-3.5 w-3.5" />
              Send
            </Button>
          </div>
        </form>
      </div>
    </section>
  )
}
