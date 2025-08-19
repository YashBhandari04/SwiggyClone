import React,{useState} from 'react';
import { IoIosSunny } from "react-icons/io";
import { FaMoon } from "react-icons/fa";
import { LuArrowUpRight } from "react-icons/lu";
import { FaSearch } from "react-icons/fa";
import { NavLink, useNavigate } from 'react-router-dom';
import { useEffect, useRef } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { FaBars, FaTimes } from "react-icons/fa";
const GOOGLE_API_KEY = "AIzaSyAOop2hdzg_mIkJvbaJKyJdedU-Pcqo7Sg";

const Navbar = () => {
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const inputRef = useRef(null);
  const [lightMode,setLightMode] = useState(false);
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen(!open);
  }

  useEffect(() => {
    const loader = new Loader({
      apiKey: GOOGLE_API_KEY,
      libraries: ["places"],
    });

    loader.load().then(() => {
      if (typeof google === 'undefined') {
        console.error("Google Maps API failed to load.");
        return;
      }
      const mapInstance = new window.google.maps.Map(mapRef.current, {
        center: { lat: 28.6139, lng: 77.2090 }, // Default: New Delhi
        zoom: 12,
      });

      const autocompleteInstance = new window.google.maps.places.Autocomplete(inputRef.current);
      if (!autocompleteInstance) {
        console.error("Autocomplete instance could not be created.");
        return;
      }

      autocompleteInstance.addListener("place_changed", () => {
        const place = autocompleteInstance.getPlace();
        if (!place.geometry) {
          console.error("No geometry found for the selected place.");
          return;
        }

        const location = place.geometry.location;
        mapInstance.setCenter(location);
        new window.google.maps.Marker({
          position: location,
          map: mapInstance,
        });
      });
    });
  }, []);
  
  
  const toggleDarkMode = () => {
    setLightMode(!lightMode);
    console.log("Mode Changed");
  };

  return (
    <>
      <header className={` px-2 py-2  ${lightMode ?  "bg-black" : "bg-orange-600" }`}>
        <nav className='p-8'>
          <div className='items-center justify-between px-32 py-2 md:flex'>
            <div className="logo">
              <img src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png" alt="" className='md:w-36 sm:w-44 ' />
            </div>
            <div className="items-center justify-center hidden gap-12 font-bold text-white links md:flex">
              <NavLink to='/about-page' className=''>Swiggy Corporate</NavLink>
              <NavLink to='/' className=''>Partner with us</NavLink>
              <button className="flex items-center justify-center gap-2 px-6 py-3 border border-white rounded-xl hover:bg-white hover:text-orange-500">
                Get the App <LuArrowUpRight className='text-2xl' />
              </button>
              <button className="hidden px-10 py-3 text-white bg-black rounded-xl sm:hidden md:flex">
                Sign In
              </button>

              <button className='text-center text-white ' onClick={toggleDarkMode} > {lightMode ? <IoIosSunny className='mr-2 ' size={25} />: <FaMoon size={25} />
          }
            </button>

            <button
            className="text-2xl text-white md:hidden"
            onClick={toggleMenu}
          >
            {open ? <FaTimes className='text-white' /> : <FaBars />}
          </button>
              
            </div>
          </div>

          <div
        className={`md:hidden bg-black h-screen w-1/2 ${
          open ? "flex flex-col py-10 items-center" : "hidden"
        }`}
      >
        <NavLink to="/" className="mx-4 mb-2 text-xl font-semibold text-white ">
          Home
        </NavLink>
        <NavLink
          to="/about"
          className="mx-4 mb-2 text-xl font-semibold text-white"
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className="mx-4 text-xl font-semibold text-white"
        >
          
        </NavLink>
      </div>

          <div className='relative md:flex'>
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png" alt="" className='absolute md:top-0 top-5 left-[-50px] md:w-60 w-40' />
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png" alt="" className='absolute md:top-0 top-4 right-[-50px] md:w-60 w-40' />
          </div>

          <div className='py-14'>
            <h1 className='text-2xl font-bold leading-snug text-center text-white md:text-5xl'>Order food & groceries. Discover <br />
              best restaurants. Swiggy it!</h1>
          </div>
        </nav>

        <div className="flex flex-col items-center justify-center max-w-4xl gap-8 m-auto mt-1 mb-8 md:flex-row">
          <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-md w-96">
            <div className='flex items-center gap-20'>
              <input
                ref={inputRef}
                type="text"
                placeholder="Search for Location"
                className="w-full text-gray-700 outline-none cursor-pointer"
              />
              <FaSearch className="text-2xl text-gray-500" />
            </div>
            <div>
              <div ref={mapRef} className="hidden w-full rounded-lg shadow-lg h-96 md:w-3/4 lg:w-1/2 "></div>
            </div>
          </div>

          <div className="flex items-center w-full p-3 bg-white rounded-lg shadow-md md:w-96">
            <input
              onClick={() => navigate('/search')}
              type="text"
              placeholder="Search for restaurant, item or more"
              className="w-full text-gray-700 outline-none cursor-pointer"
            />
            <FaSearch className="text-gray-500" />
          </div>
        </div>

        <div className="p-2 py-10 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png" alt="" className="w-full h-auto" onClick={() => navigate('/search')} />
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png" alt="" className="w-full h-auto" onClick={() => navigate('/search')} />
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/30/1ba3942e-67ff-4100-8f2e-7bcd92a0cc94_Genie3BU.png" alt="" className="w-full h-auto" onClick={() => navigate('/search')} />
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;