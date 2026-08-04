import React from 'react'
import {LineChart, Line, XAxis,YAxis,Tooltip,CartesianGrid,ResponsiveContainer,} from 'recharts'

function LineChartDemo() {
    let Data = [
    {month: "Jan" , sales: 1200000},
    {month: "Feb" , sales: 1300000},
    {month: "March" , sales: 1400000},
    {month: "April" , sales: 600000},
    {month: "May" , sales: 150000}
    ]
  return (
    <>

    {/* <h1>Pie chart</h1> */}
      <ResponsiveContainer w  idth="100%" height={350}>
        <LineChart data={Data}>
          <CartesianGrid/>
          <XAxis dataKey ="month"/>
          <YAxis/>
          <Tooltip/>
          <Line type="linear" dataKey="sales" strokes='#ffa500'strokeWidth={3}/>
        </LineChart>

      </ResponsiveContainer>
    </>
  )
}  

export default LineChartDemo
