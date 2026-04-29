import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

export default function App() {
  // Mock Data engineered to match their G2P/P2G orchestration domain
  const failureData = [
    { reason: "Invalid Signature", count: 120 },
    { reason: "Timeout (BFF)", count: 85 },
    { reason: "Insufficient Funds", count: 40 },
    { reason: "Network Error", count: 25 },
  ]

  const chartConfig = {
    count: {
      label: "Failures",
      color: "hsl(var(--chart-1))",
    },
  }

  const batchData = [
    { id: "BCH-8821", type: "G2P Bulk", status: "Completed", amount: "₹4,500,000", date: "2026-04-27" },
    { id: "BCH-8822", type: "P2G Tax", status: "Partially Authorized", amount: "₹120,000", date: "2026-04-27" },
    { id: "BCH-8823", type: "Voucher", status: "Rejected", amount: "₹50,000", date: "2026-04-26" },
    { id: "BCH-8824", type: "G2P Bulk", status: "Completed", amount: "₹8,900,000", date: "2026-04-26" },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Payment Hub EE Operations</h1>
          <p className="text-slate-500 mt-2">Native React/ShadCN MVP replacing legacy Angular architecture.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Chart Section */}
          <Card className="md:col-span-1 shadow-sm">
            <CardHeader>
              <CardTitle>Failure Rates</CardTitle>
              <CardDescription>Top rejection reasons (Last 7 Days)</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <BarChart data={failureData}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="reason" tickLine={false} tickMargin={10} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="var(--color-count)" radius={4} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Table Section */}
          <Card className="md:col-span-2 shadow-sm">
            <CardHeader>
              <CardTitle>Recent Orchestration Batches</CardTitle>
              <CardDescription>Live view of G2P and P2G processing queues.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Batch ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {batchData.map((batch) => (
                    <TableRow key={batch.id}>
                      <TableCell className="font-medium">{batch.id}</TableCell>
                      <TableCell>{batch.type}</TableCell>
                      <TableCell>{batch.amount}</TableCell>
                      <TableCell>{batch.date}</TableCell>
                      <TableCell className="text-right">
                        <Badge 
                          variant={batch.status === "Completed" ? "default" : batch.status === "Rejected" ? "destructive" : "secondary"}
                        >
                          {batch.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}