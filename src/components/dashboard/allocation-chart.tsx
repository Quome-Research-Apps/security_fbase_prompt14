"use client"

import * as React from "react"
import { Label, Pie, PieChart, Sector } from "recharts"
import { PieSectorDataItem } from "recharts/types/polar/Pie"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { allocationData } from "@/lib/data"

const chartConfig = {
    value: {
      label: "Value",
    },
    stocks: {
      label: "Stocks",
      color: "hsl(var(--chart-1))",
    },
    etfs: {
      label: "ETFs",
      color: "hsl(var(--chart-2))",
    },
    bonds: {
      label: "Bonds",
      color: "hsl(var(--chart-3))",
    },
    cash: {
      label: "Cash",
      color: "hsl(var(--chart-5))",
    },
  }
  
export default function AllocationChart() {
  const id = "pie-interactive"
  const totalValue = React.useMemo(() => {
    return allocationData.reduce((acc, curr) => acc + curr.value, 0)
  }, [])

  return (
    <div className="h-[300px] w-full">
      <ChartContainer
        id={id}
        config={chartConfig}
        className="mx-auto aspect-square h-full"
      >
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Pie
            data={allocationData}
            dataKey="value"
            nameKey="name"
            innerRadius="60%"
            strokeWidth={5}
            activeIndex={0}
            activeShape={({ outerRadius = 0, ...props }: PieSectorDataItem) => (
              <g>
                <Sector {...props} outerRadius={outerRadius + 10} />
                <Sector
                  {...props}
                  outerRadius={outerRadius + 25}
                  innerRadius={outerRadius + 15}
                />
              </g>
            )}
          >
            <Label
              content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-3xl font-bold"
                      >
                        {totalValue.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                            maximumFractionDigits: 0,
                        })}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) + 24}
                        className="fill-muted-foreground"
                      >
                        Total Value
                      </tspan>
                    </text>
                  )
                }
              }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>
    </div>
  )
}
