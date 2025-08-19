import React from 'react'
import { NavLink } from 'react-router-dom'
import MapComponent from '../Components/Main/MapComponent'
import SwiggyFooter from '../Components/Main/SwiggyFooter'
import AnimatedCounter from '../Components/Main/AnimatedCounter'
import ProfileCard from '../Components/Main/ProfileCard'
import RestaurantCarousel from '../Components/Main/RestaurantCarousel'
const About = () => {
  return (
    <div>
      <nav className='flex items-center justify-between gap-10 p-10'>
        <div>
          <img src="https://www.swiggy.com/corporate/wp-content/uploads/2024/10/swiggy-logo.webp" alt="" className='w-44' />
        </div>
        <div className='flex gap-6'>
          <NavLink to='/' className='text-lg font-semibold text-orange-600 hover:text-orange-500 hover:underline'>About Swiggy</NavLink>
          <NavLink to='/' className='text-lg font-semibold text-black hover:text-orange-500 hover:underline'>Our Businesses
          </NavLink>
          <NavLink to='/' className='text-lg font-semibold text-black hover:text-orange-500 hover:underline'>Delivering For Everyone</NavLink>
          <NavLink to='/' className='text-lg font-semibold text-black hover:text-orange-500 hover:underline'>
            Newsroom</NavLink>
          <NavLink to='/' className='text-lg font-semibold text-black hover:text-orange-500 hover:underline'>
            Investor Relations</NavLink>
          <NavLink to='/' className='text-lg font-semibold text-black hover:text-orange-500 hover:underline'>Sustainability</NavLink>
          <NavLink to='/' className='text-lg font-semibold text-black hover:text-orange-500 hover:underline'>Contact Us</NavLink>
        </div>
      </nav>

      <main>
        <section>
          <div className='flex flex-col items-center justify-center'>
            <h2 className='mt-3 text-6xl font-bold text-center uppercase '>About Us</h2>
            <p className='mt-6 text-xl font-semibold text-center text-gray-600 '>
              Swiggy is a new-age consumer-first organization offering an easy-to-use convenience platform, accessible through <br /> a unified app.</p>

           <MapComponent/>   
          </div>
        </section>

        <section className='flex flex-col items-center justify-center gap-8 mt-20 mb-20'>
          <h2 className='text-4xl font-bold text-gray-500'> - IPO Delivered - November 2024 -</h2>
        <video className="w-full max-w-4xl shadow-xl rounded-3xl" controls autoPlay loop>
        <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
        </section>
      </main>
            <section>
              <AnimatedCounter/>
              </section>
            <section className='py-10 mb-2'>
              <ProfileCard/>
              </section>  
              <section>
                <RestaurantCarousel/>
              </section>
          <footer>
            <SwiggyFooter/>
            </footer>    
    </div>
  )
}

export default About