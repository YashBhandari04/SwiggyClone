import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import RestaurantCarousel from './RestaurantCarousel';
const settings = {
  dots: true,
  infinite: true,
  speed: 1500,
  autoplay: true,
  autoplaySpeed: 3000,
  slidesToShow: 7,
  slidesToScroll: 1,
  cssEase: "linear",
  responsive: [
    {
      breakpoint: 1024, 
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768, 
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const foodItems = [ {
  img:"	https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Burger.png",
},
{
  img:"	https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Burger.png",
},
{
  img:"	https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Burger.png",
},
{
  img:"	https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Burger.png",
},
{
  img:"	https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Burger.png",
},
{
  img:"	https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Burger.png",
},
{
  img:"	https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/PC_Mweb/Burger.png",
},
]

const Hero = () => {

  

  


  return (
  
    <div>
      <div className='p-4 mx-auto mt-4 mb-8 rounded-md shadow-md t-10 max-w-7xl'>
             <Slider {...settings}>
                {foodItems.map((item, index)=>(
                        <>
                        <div className='flex items-center justify-center h-64 mx-2 ' key={index}>
                            <img src={item.img} alt="" />
                            
                        </div>

                        <div className='flex items-center justify-center h-64 mx-2 ' key={index}>
                            <img src={item.img} alt="" />
                            
                        </div>
                        </>

                        
                    )
)}
             </Slider>
        </div>

        <section>
          <RestaurantCarousel/>
        </section>
    </div>
  )
}

export default Hero