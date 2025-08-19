import React, { useState } from 'react';
import { FaSearch } from "react-icons/fa";
import { NavLink } from 'react-router-dom';
import { BiSolidOffer } from "react-icons/bi";
import { IoHelpBuoyOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";
import { FaCartShopping } from "react-icons/fa6";
import SwiggyFooter from '../Components/Main/SwiggyFooter';
import { data } from '../assets/Data.js';
import AnimatedCounter from '../Components/Main/AnimatedCounter.jsx';


const foodItems = [
  { img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Chole%20Bhature.png" },
  { img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Pav%20Bhaji.png" },
  { img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Poori.png" },
  { img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Shake.png" },
  { img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Dosa.png" },
  { img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Idli.png" },
  { img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Samosa.png" },
  { img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Pancake.png" },
];

const Search = () => {
  const [searchInput, setSearchInput] = useState('');
  const [store] = useState(data);
  
  const filter = store.filter((curValue) => 
    curValue.name.toLowerCase().includes(searchInput.toLowerCase())
  );
  
  return (
    <>
     <div>
        <nav className='p-8 shadow-xl '>
          <div className='flex items-center justify-around gap-4'>
            <div>
              <svg className="VXJlj" viewBox="0 0 61 61" height="49" width="49">
                <g clipPath="url(#a)">
                  <path fill="#FF5200" d="M.32 30.5c0-12.966 0-19.446 3.498-23.868a16.086 16.086 0 0 1 2.634-2.634C10.868.5 17.354.5 30.32.5s19.446 0 23.868 3.498c.978.774 1.86 1.656 2.634 2.634C60.32 11.048 60.32 17.534 60.32 30.5s0 19.446-3.498 23.868a16.086 16.086 0 0 1-2.634 2.634C49.772 60.5 43.286 60.5 30.32 60.5s-19.446 0-23.868-3.498a16.086 16.086 0 0 1-2.634-2.634C.32 49.952.32 43.466.32 30.5Z"></path>
                  <path fill="#fff" fillRule="evenodd" d="M32.317 24.065v-6.216a.735.735 0 0 0-.732-.732.735.735 0 0 0-.732.732v7.302c0 .414.336.744.744.744h.714c10.374 0 11.454.54 10.806 2.73-.03.108-.066.21-.102.324-.006.024-.012.048-.018.066-2.724 8.214-10.092 18.492-12.27 21.432a.764.764 0 0 1-1.23 0c-1.314-1.776-4.53-6.24-7.464-11.304-.198-.462-.294-1.542 2.964-1.542h3.984c.222 0 .402.18.402.402v3.216c0 .384.282.738.666.768a.73.73 0 0 0 .582-.216.701.701 0 0 0 .216-.516v-4.362a.76.76 0 0 0-.756-.756h-8.052c-1.404 0-2.256-1.2-2.814-2.292-1.752-3.672-3.006-7.296-3.006-10.152 0-7.314 5.832-13.896 13.884-13.896 7.17 0 12.6 5.214 13.704 11.52.006.054.048.294.054.342.288 3.096-7.788 2.742-11.184 2.76a.357.357 0 0 1-.36-.36v.006Z" clipRule="evenodd"></path>
                </g>
                <defs>
                  <clipPath id="a">
                    <path fill="#fff" d="M.32.5h60v60h-60z"></path>
                  </clipPath>
                </defs>
              </svg>
            </div>

            <div className='flex gap-10'>
              <NavLink className='flex items-center gap-2 text-lg font-medium hover:text-orange-500' to="/about-page">
                <svg className="ppAwf" viewBox="0 0 20 20" height="20" width="20" fill="none">
                  <rect x="2.46094" y="7.98145" width="15.0784" height="10.7765" rx="1.52523" stroke="#02060C" strokeOpacity="0.75" fill="none" strokeWidth="1.8" strokeLinejoin="round"></rect>
                  <path d="M6.17822 4.91866C6.17822 3.90782 6.99767 3.08838 8.0085 3.08838H11.9916C13.0024 3.08838 13.8219 3.90782 13.8219 4.91866V5.22965C13.8219 5.61625 13.5085 5.92965 13.1219 5.92965H6.87822C6.49162 5.92965 6.17822 5.61625 6.17822 5.22965V4.91866Z" fill="#02060C" fillOpacity="0.75"></path>
                </svg> Swiggy Corporate
              </NavLink>

              <NavLink className='flex items-center justify-center gap-2 text-lg font-medium hover:text-orange-500'>
                <FaSearch className="" />Search
              </NavLink>
              <NavLink className='flex items-center justify-center gap-2 text-lg font-medium hover:text-orange-500'>
                <BiSolidOffer />Offers
              </NavLink>

              <NavLink className='flex items-center justify-center gap-2 text-lg font-medium hover:text-orange-500'>
                <IoHelpBuoyOutline />Help
              </NavLink>

              <NavLink className='flex items-center justify-center gap-2 text-lg font-medium hover:text-orange-500'>
                <CiUser className='font-bold' />Sign In
              </NavLink>

              <NavLink className='flex items-center justify-center gap-2 text-lg font-medium hover:text-orange-500'>
                <FaCartShopping /> Cart
              </NavLink>
            </div>
          </div>
        </nav>
      </div>
      <main className='max-w-5xl p-2 m-auto mt-10'>
        <section>
          <div className='flex flex-col'>
            <div className="flex items-center max-w-4xl p-3 border border-black rounded-sm shadow-2xl ">
              <input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                type="text"
                placeholder="Search for restaurant, item or more"
                className="w-full text-gray-700 outline-none cursor-pointer"
              />
              <FaSearch className="text-gray-500" />
            </div>
            <div>
              {searchInput && filter.length > 0 && filter.map((cur, index) => (
                <div key={index} className="flex items-center justify-between max-w-4xl gap-10 p-2 mt-6 border border-black rounded-sm shadow-md">
                  <p className='text-xl font-semibold'>Food : {cur.name}</p>
                  <p className='text-xl font-semibold'>Brand : {cur.brand}</p>
                  <img src={cur.image} alt={cur.name} className='w-24 h-24 rounded-xl' />
                </div>
              ))}
              {searchInput && filter.length === 0 && (
                <p className='mt-4 text-red-500'>No results found.</p>
              )}
            </div>
          </div>
        </section>

        <section className='mt-12'>
          <h2 className='text-xl font-bold'>Popular Cuisines</h2>
          <div className='flex gap-2'>
            {foodItems.map((item, index) => (
              <div key={index} className="flex items-center w-28">
                <img src={item.img} alt="Cuisine" className="object-cover w-32 mb-6 h-30" />
              </div>
            ))}
          </div>
        
        </section>
        
       

      </main>
      
      
      <footer>
        <SwiggyFooter />
      </footer>
    </>
  );
}

export default Search;
