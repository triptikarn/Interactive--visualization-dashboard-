import React from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'

function PieChartDemo() {
     let Data = [
    {month: "Jan" , sales: 1200000},
    {month: "Feb" , sales: 1300000},
    {month: "March" , sales: 1400000},
    {month: "April" , sales: 600000},
    {month: "May" , sales: 150000}
    ]
    const colors = ["#0b3c5d","#e2ad00","#062e","#0088fe","#256e"]
  return (
    <>
      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
            <Pie data={Data} dataKey="sales" nameKey="month" outerRadius={100} label>
                {Data.map((entry,index)=>(
                    <Cell
                    key={index}
                    fill={colors[index%colors.length]}
                    />
                ))}
            </Pie>
        </PieChart>
      </ResponsiveContainer>
    </>
  )
}

export default PieChartDemo
