import React from 'react'
import { BarChart,Bar,XAxis,CartesianGrid,Tooltip,ResponsiveContainer,YAxis } from 'recharts'
function BarChartdemo() {
     let Data = [
    {month: "Jan" , sales: 1200000},
    {month: "Feb" , sales: 1300000},
    {month: "March" , sales: 1400000},
    {month: "April" , sales: 600000},
    {month: "May" , sales: 150000}
    ]
  return (
    <>
     <h1>Bar Chart</h1> 
     <ResponsiveContainer width="100%" height={350}>
        <BarChart data={Data}>
            <CartesianGrid/>
            <XAxis dataKey="month"/>
            <YAxis/>
            <Tooltip/>
            <Bar dataKey="sales" fill='#26ff'/>
        </BarChart>
     </ResponsiveContainer>
    </>
  )
}

export default BarChartdemo

