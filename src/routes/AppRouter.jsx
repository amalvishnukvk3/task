

import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Table from '../pages/Table'

function AppRouter() {
  return (
    <div>

    <Routes>
        <Route path='/'   element={<Home/>} />
          <Route path='table'   element={<Table/>} />
        
        </Routes>  
    </div>
  )
}

export default AppRouter
