import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const restaurants = [
  {
    name: "Brew Estate Ludhiana",
    cuisine: "Continental • North Indian",
    price: "₹1500 for two",
    distance: "4.4 km",
    rating: 4.7,
    location: "Sarabha Nagar, Ludhiana",
    discount: "Flat 30% off on pre-booking",
    bankOffer: "Up to 10% off with bank offers",
    img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2025/4/2/4eebe52c-e64f-4edd-9284-42f50fa6adb2_image25d5f521371ae4f07b2bdd530ed9de503.JPG",
  },
  {
    name: "Gola Sizzlers",
    cuisine: "Chinese • North Indian",
    price: "₹2000 for two",
    distance: "2.1 km",
    rating: 4.8,
    location: "Paragon Waterfront Mall, Jamalpur Colony",
    discount: "Flat 30% off on pre-booking",
    bankOffer: "Up to 10% off with bank offers",
    img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/v1703067767/7ddcb3aede00d517181c82dad45117d7.jpg",
  },
  {
    name: "Under The Mango Tree",
    cuisine: "Chinese • North Indian",
    price: "₹1800 for two",
    distance: "2.6 km",
    rating: 4.2,
    location: "Civil Lines, Ludhiana",
    discount: "Flat 20% off on pre-booking",
    bankOffer: "Up to 10% off with bank offers",
    img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2025/2/4/63abc93e-e528-4c73-93fb-01ebd04d54c2_BR101211zon55932a85f82e4b5f9c2d1ae87f6af068.JPG",
  },
  {
    name: "Shangz",
    cuisine: "Chinese • Thai",
    price: "₹2200 for two",
    distance: "3.0 km",
    rating: 4.5,
    location: "Brs Nagar, Ludhiana",
    discount: "Flat 35% off on pre-booking",
    bankOffer: "Up to 10% off with bank offers",
    img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/v1695019666/b7bd3de8f997a2cbd60a297c45e0c8d3.jpg",
  },
];

const RestaurantCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 4,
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

  return (
    <div className="w-full p-6 mx-auto max-w-7xl">
      <h2 className="mb-4 text-2xl font-bold text-center">
        Discover the Best Restaurants on Dineout
      </h2>
      <Slider {...settings}>
        {restaurants.map((restaurant, index) => (
          <div key={index} className="p-2">
            <div className="overflow-hidden bg-white rounded-lg shadow-lg">
              <img
                src={restaurant.img}
                alt={restaurant.name}
                className="object-cover w-full h-40 md:h-48"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold">{restaurant.name}</h3>
                <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                <p className="text-sm text-gray-800">
                  {restaurant.price} • {restaurant.distance}
                </p>
                <p className="text-sm text-gray-500">{restaurant.location}</p>
                <div className="flex items-center mt-2 space-x-2">
                  <span className="px-2 py-1 text-xs text-white bg-green-500 rounded-full">
                    {restaurant.rating}
                  </span>
                  <span className="text-xs text-gray-500">Table booking</span>
                </div>
                <div className="px-2 py-1 mt-2 text-sm text-white bg-green-800 rounded-lg">
                  {restaurant.discount}
                </div>
                <div className="px-2 py-1 mt-1 text-sm text-green-700 bg-green-100 rounded-lg">
                  {restaurant.bankOffer}
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default RestaurantCarousel;
