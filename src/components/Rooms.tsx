import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Wifi, Coffee, Car, Tv, Bath, Users } from 'lucide-react';

const Rooms = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Cards animation with stagger
      gsap.fromTo(cardsRef.current?.children || [],
        { y: 60, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rooms = [
    {
      id: 1,
      name: "Deluxe Single Room",
      image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      price: "$99",
      description: "Perfect for solo travelers, featuring modern amenities and a comfortable workspace.",
      amenities: [Wifi, Coffee, Tv, Bath],
      capacity: 1,
      area: "25 sqm"
    },
    {
      id: 2,
      name: "Standard Double Room",
      image: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      price: "$149",
      description: "Spacious room with queen bed, ideal for couples seeking comfort and style.",
      amenities: [Wifi, Coffee, Tv, Bath, Car],
      capacity: 2,
      area: "35 sqm"
    },
    {
      id: 3,
      name: "Family Suite",
      image: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      price: "$249",
      description: "Generous suite with separate living area, perfect for families or extended stays.",
      amenities: [Wifi, Coffee, Tv, Bath, Car, Users],
      capacity: 4,
      area: "55 sqm"
    }
  ];

  return (
    <section id="rooms" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our
            <span className="text-teal-600"> Rooms</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully designed rooms, each offering unique comfort and modern amenities
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Room Image */}
              <div className="relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-teal-600 font-semibold">{room.price}/night</span>
                </div>
              </div>

              {/* Room Details */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors duration-300">
                  {room.name}
                </h3>
                
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {room.capacity} guests
                  </span>
                  <span>{room.area}</span>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {room.description}
                </p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {room.amenities.map((Amenity, index) => (
                    <div
                      key={index}
                      className="p-2 bg-gray-100 rounded-lg hover:bg-teal-100 transition-colors duration-300"
                    >
                      <Amenity className="h-5 w-5 text-gray-600 hover:text-teal-600 transition-colors duration-300" />
                    </div>
                  ))}
                </div>

                {/* Book Button */}
                <button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;