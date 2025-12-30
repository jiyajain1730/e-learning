import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Master from './Layout/User/Master'
import Home from './User/Home'
import About from './User/About'
import Courses from './User/Courses'
import Trainers from './User/Trainers'
import Events from './User/Events'

import Dropdown from './User/Dropdown'
import Contact from './User/Contact'
import AdminMaster from './Layout/User/Admin/AdminMaster'
import Dashboard from './Admin/Dashboard'
import AddCourse from './Admin/AddCourse'
import ManageCourse from './Admin/ManageCourse'
import UpdateCourse from './Admin/UpdateCourse'
import Register from './Authentication/Register'
import AdminLogin from './Authentication/AdminLogin'
import Login from './Authentication/Login'
import Pricing from './User/Pricing'
import { ToastContainer } from 'react-toastify'
import ManageQueries from './Admin/ManageQueries'
import Booking from './User/Booking'
import ViewBooking from './Admin/ViewBooking'
import TrackBooking from './User/TrackBooking'





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes >
        <Route path='/' element = {<Master/>}>
        <Route path='/' element = {<Home/>} />
        <Route path='/about' element = {<About/>} />
        <Route path='/courses' element = {<Courses/>} />
        <Route path='/trainers' element = {<Trainers/>} />
        <Route path='/events' element = {<Events/>} />
        <Route path='/pricing' element={<Pricing/>} />
        <Route path='/dropdown' element = {<Dropdown/>} />
        <Route path='/contact' element = {<Contact/>} />
        <Route path='/register' element = {<Register/>} />
        <Route path='/adminlogin' element = {<AdminLogin/>} />
        <Route path='/login' element = {<Login/>} />
        <Route path='/booking/:id' element ={<Booking/>} />
        <Route path='/track-booking' element ={<TrackBooking/>} />
        </Route>
        <Route path='/admin' element = {<AdminMaster/>} >
        <Route path='/admin' element = {<Dashboard/>} />
        <Route path='/admin/add-course' element = {<AddCourse/>} />
        <Route path='/admin/manage-course' element = {<ManageCourse/>} />
        <Route path='/admin/manage-queries' element={<ManageQueries/>} />
        <Route path='/admin/update-course/:id' element = {<UpdateCourse/>} />
        <Route path='/admin/view-booking' element = {<ViewBooking/>} /> 
        </Route>
      </Routes>
      </BrowserRouter>

      <ToastContainer />
    </>
  )
}
export default App


