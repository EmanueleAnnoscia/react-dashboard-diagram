import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import FruitLineChart from './components/FruitLineChart'
import FruitPieChart from './components/FruitPieChart'

function App() {
  return(
    <>
      <FruitLineChart />
      <FruitPieChart />

    </>
  )
}

export default App
