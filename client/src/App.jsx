import React from 'react'
import Menubar from './Components/Menubar/Menubar.jsx'
import ManageUsers from './pages/ManageUsers/ManageUsers.jsx'
import ManageItems from './pages/ManageItems/ManageItems.jsx'
import ManageCategory from './pages/ManageCategory/ManageCategory.jsx'
import Dashboard from './pages/Dashboard/Dashboard.jsx'
import Explore from './pages/Explore/Explore.jsx'
import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Login from './pages/Login/Login.jsx'
import { useLocation } from 'react-router-dom'





function App() {
 const location= useLocation();
  return (
    <div>
      {location.pathname !== '/login' && <Menubar />}
       <Toaster position="top-right" reverseOrder={false} />

      {/*<Toaster/>*/}
      <Routes>
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/explore' element={<Explore />} />
        <Route path='/items' element={<ManageItems />} />
        <Route path='/category' element={<ManageCategory />} />
        <Route path='/User' element={<ManageUsers />} />
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<Dashboard />} />
        
          
      </Routes>
    </div>
  )
}

export default App
