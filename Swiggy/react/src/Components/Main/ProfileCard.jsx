import React, { useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowRight } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";
import Slider from "react-slick";

// Slider settings
const settings = {
  dots: true,
  infinite: true,
  speed: 1000,
  autoplay: true,
  autoplaySpeed: 2000,
  cssEase: "linear",
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 3 },
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 2 },
    },
    {
      breakpoint: 480,
      settings: { slidesToShow: 1 },
    },
  ],
};

// User data
const card = [
  {
    img: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/management-member-01.webp",
    name: "Amit Sharma",
    designation: "Co-Founder & CTO",
    bio: "Amit is the tech brain behind Swiggy, building innovative systems and infrastructure.",
  },
  {
    img: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/management-member-02.webp",
    name: "Rohit Kapoor",
    designation: "Founder & CEO",
    bio: "Rohit drives Swiggy's vision with strategic leadership and entrepreneurial passion.",
  },
  {
    img: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/management-member-04.webp",
    name: "Vikram Singh",
    designation: "Chief Operating Officer",
    bio: "Vikram ensures seamless operations and exceptional customer service across all markets.",
  },
  {
    img: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/management-member-05.webp",
    name: "Priya Mehta",
    designation: "Head of Product",
    bio: "Priya leads the product vision, creating delightful user experiences and features.",
  },
  {
    img: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/management-member-06.webp",
    name: "Siddharth Rao",
    designation: "Chief Financial Officer",
    bio: "Siddharth manages financial strategy, growth, and fiscal health of the company.",
  },
  {
    img: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/management-member-07.webp",
    name: "Anjali Desai",
    designation: "VP of Sales",
    bio: "Anjali drives sales, partnerships, and key business development initiatives.",
  },
  {
    img: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/management-member-08.webp",
    name: "Rahul Nair",
    designation: "Head of HR",
    bio: "Rahul cultivates Swiggy's talent and culture with strong HR practices.",
  },
  {
    img: "https://www.swiggy.com/corporate/wp-content/uploads/2024/10/management-member-10.webp",
    name: "Meera Iyer",
    designation: "Customer Success Manager",
    bio: "Meera ensures customers have a delightful and successful Swiggy experience.",
  },
];

const Modal = ({ user, onClose }) => {
  if (!user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative max-w-2xl p-6 bg-white rounded-lg shadow-lg ">
        <button
          className="absolute text-gray-500 top-3 right-3 hover:text-gray-700"
          onClick={onClose}
        >
          <AiOutlineClose size={24} />
        </button>
        <div className="flex gap-4">
          <img
            src={user.img}
            alt={`Photo of ${user.name}`}
            className="object-cover w-32 h-24 rounded-lg"
          />
          <div>
            <h2 className="text-lg font-bold">{user.name}</h2>
            <p className="text-gray-600">{user.designation}</p>
            <p className="mt-2 text-sm text-gray-500">{user.bio}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileCard = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="w-full px-4 py-8 mx-auto md:max-w-7xl">
      <Slider {...settings}>
        {card.map((item, index) => (
          <div key={index} className="px-2">
            <div className="flex flex-col items-center p-4 text-center transition bg-white rounded-lg shadow-md hover:shadow-lg">
              <img
                src={item.img}
                alt={`Photo of ${item.name}`}
                className="object-cover w-48 h-48 mb-4 rounded-lg"
              />
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="mb-3 text-sm text-gray-500">{item.designation}</p>
              <button
                onClick={() => setSelectedUser(item)}
                className="p-2 text-orange-500 transition bg-gray-200 rounded-full hover:bg-gray-300"
              >
                <FaArrowRight />
              </button>
            </div>
          </div>
        ))}
      </Slider>

      <Modal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
};

export default ProfileCard;
