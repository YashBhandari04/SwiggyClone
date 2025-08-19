import React from "react";

const categories = [
  { name: "Food", image: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/food.webp", position: "top-60 left-1/4" },
  { name: "Instamart", image: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/instamart-1-282x300.webp", position: "top-4 right-1/2" },
  { name: "Dineout", image: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/dineout-282x300.webp", position: "top-32 right-1/4" },
  { name: "Genie", image: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/genie-1-283x300.webp", position: "bottom-1 left-1/3" },
  { name: "Minis", image: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/minis-1-283x300.webp", position: "bottom-1  right-1/3" },
];

const MapComponent = () => {
  return (
    <div className="relative w-full h-screen mt-10 bg-gray-100">
   
      <div className="absolute inset-0 bg-[url('https://images5.alphacoders.com/317/thumb-1920-317068.jpg')] bg-cover opacity-40"></div>

    
      <div className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
        <img src="https://www.swiggy.com/corporate/wp-content/uploads/2024/10/swiggy-sign-198x300.webp" alt="Logo" className="mt-20 w-36" />
      </div>

      
      {categories.map((category, index) => (
        <div
          key={index}
          className={`absolute ${category.position} flex flex-col items-center`}
        >
          <img src={category.image} alt={category.name} className="h-60 w-60" />
         
        </div>
      ))}
    </div>
  );
};

export default MapComponent;
