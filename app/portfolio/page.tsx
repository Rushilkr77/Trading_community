"use client"

import { useQuery } from "@tanstack/react-query"
import { getPortfolio } from "@/lib/api"

export default function PortfolioPage() {
  const { data } = useQuery({ queryKey: ["portfolio"], queryFn: getPortfolio })
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Portfolio</h1>
      <div className="border rounded-md overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-2">Symbol</th>
              <th className="text-right p-2">Qty</th>
              <th className="text-right p-2">Avg Price</th>
              <th className="text-right p-2">Value</th>
              <th className="text-right p-2">P&L</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((h) => (
              <tr key={h.symbol} className="border-t">
                <td className="p-2">{h.symbol}</td>
                <td className="p-2 text-right">{h.qty}</td>
                <td className="p-2 text-right">${h.avgPrice.toFixed(2)}</td>
                <td className="p-2 text-right">${h.value.toFixed(2)}</td>
                <td className={h.pnl >= 0 ? "p-2 text-right text-green-600" : "p-2 text-right text-red-600"}>
                  {h.pnl >= 0 ? "+" : ""}${h.pnl.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
