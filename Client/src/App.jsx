import React from 'react'
import { Routes, Route } from 'react-router-dom'
import ApplyJobs from './Pages/ApplyJobs'
import Home from './Pages/Home'
import Applications from './Pages/Applications'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/apply-job/:id' element={<ApplyJobs />} />
        <Route path='/applications' element={<Applications />} />
      </Routes>
    </div>
  )
}

export default App
