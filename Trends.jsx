import React, { useEffect, useRef, useState } from 'react'
import Chart from 'chart.js/auto'
import { getTrends } from '../services/api.js'

export function Trends(){
  const ref = useRef(null)
  const [chart, setChart] = useState(null)

  useEffect(()=>{
    (async () => {
      const res = await getTrends()
      const ctx = ref.current.getContext('2d')
      if(chart) chart.destroy()
      const c = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: res.labels || [],
          datasets: [{ label: 'Quantity (tons)', data: res.data || [] }]
        },
        options: { plugins:{ legend:{ display:false }}, scales:{ y:{ beginAtZero:true }}},
      })
      setChart(c)
    })()
    // cleanup
    return () => chart && chart.destroy()
  }, [])

  return <canvas ref={ref} height="120"></canvas>
}
