import React from 'react'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import Navbar from './Components/Main/Navbar'
import About from './Pages/About'
import Search from './Pages/Search'
import SwiggyFooter from './Components/Main/SwiggyFooter'
import PhoneSection from './Components/Main/PhoneSection'

import Hero from './Components/Main/Hero'
const Layout =  () =>{
  return (
   <>
   <Navbar/>
   <Hero/>
   <PhoneSection/>
   <SwiggyFooter/>
    <div>
      <Outlet/>
    </div>
  
   </>
  )
}
const router = createBrowserRouter([
  {
    path:'/',
    element:<Layout/>, 
  },
  {
    path: '/about-page', 
    element: <About />,
  },{
    path:'/search',
    element: <Search/>
  }
  
])
const App = () => {
  return (
    <div>
 <RouterProvider router={router}/>
    </div>
  )
}

export default App