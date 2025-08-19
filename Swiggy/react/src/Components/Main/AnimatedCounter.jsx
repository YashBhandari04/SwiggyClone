import React, { useState, useEffect, useRef } from 'react';

const AnimatedCounter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  
  // Counter values
  const [orders, setOrders] = useState(0);
  const [restaurants, setRestaurants] = useState(0);
  const [deliveryPartners, setDeliveryPartners] = useState(0);
  const [cities, setCities] = useState(0);

  // Target values
  const targetOrders = 3; 
  const targetRestaurants = 220;
  const targetDeliveryPartners = 520;
  const targetCities = 680;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // Animation duration in ms
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuad = (t) => t * (2 - t);

      const easedProgress = easeOutQuad(progress);

      setOrders(Math.floor(easedProgress * targetOrders));
      setRestaurants(Math.floor(easedProgress * targetRestaurants));
      setDeliveryPartners(Math.floor(easedProgress * targetDeliveryPartners));
      setCities(Math.floor(easedProgress * targetCities));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible]);

  return (
    <div ref={ref} className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-2 lg:grid-cols-4">
          
          <div className="p-6 rounded-lg ">
            <p className="text-4xl font-bold text-green-600">
              {orders.toLocaleString()}Billions
            </p>
            <p className="mt-2 text-lg font-medium text-gray-600">orders delivered</p>
          </div>
          
          <div className="p-6 border-l border-gray-400 rounded-lg ">
            <p className="text-4xl font-bold text-green-600 ">
              {restaurants.toLocaleString()}k+
            </p>
            <p className="mt-2 text-lg font-medium text-gray-600">restaurant partners</p>
          </div>
          
          <div className="p-6 border-l border-gray-400 rounded-lg ">
            <p className="text-4xl font-bold text-green-600">
              {deliveryPartners.toLocaleString()}k+
            </p>
            <p className="mt-2 text-lg font-medium text-gray-600">delivery partners</p>
          </div>
          
          <div className="p-6 border-l border-gray-400 ">
            <p className="text-4xl font-bold text-green-600">
              {cities.toLocaleString()}+
            </p>
            <p className="mt-2 text-lg font-medium text-gray-600">cities in India</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedCounter;