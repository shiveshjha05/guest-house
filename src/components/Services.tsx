import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Utensils, 
  Car, 
  Wifi, 
  Dumbbell, 
  Waves, 
  Headphones, 
  ShoppingBag, 
  MapPin,
  Clock,
  Shield
} from 'lucide-react';

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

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

      // Services animation with stagger
      gsap.fromTo(servicesRef.current?.children || [],
        { y: 40, opacity: 0, rotateY: 15 },
        {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: servicesRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      icon: Utensils,
      title: "Restaurant & Bar",
      description: "Enjoy gourmet meals and craft cocktails at our on-site restaurant.",
      color: "bg-orange-100 text-orange-600"
    },
    {
      icon: Car,
      title: "Valet Parking",
      description: "Complimentary valet parking service for all our guests.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Wifi,
      title: "High-Speed WiFi",
      description: "Free high-speed internet throughout the property.",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Dumbbell,
      title: "Fitness Center",
      description: "State-of-the-art gym equipment available 24/7.",
      color: "bg-red-100 text-red-600"
    },
    {
      icon: Waves,
      title: "Swimming Pool",
      description: "Relax in our heated outdoor swimming pool and spa.",
      color: "bg-cyan-100 text-cyan-600"
    },
    {
      icon: Headphones,
      title: "Concierge Service",
      description: "24/7 concierge to assist with all your needs.",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: ShoppingBag,
      title: "Shopping Assistance",
      description: "Personal shopping and local recommendations.",
      color: "bg-pink-100 text-pink-600"
    },
    {
      icon: MapPin,
      title: "Local Tours",
      description: "Guided tours and local experience arrangements.",
      color: "bg-indigo-100 text-indigo-600"
    },
    {
      icon: Clock,
      title: "24/7 Reception",
      description: "Round-the-clock front desk service for your convenience.",
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      icon: Shield,
      title: "Security",
      description: "Advanced security systems for your safety and peace of mind.",
      color: "bg-gray-100 text-gray-600"
    }
  ];

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our
            <span className="text-teal-600"> Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience exceptional hospitality with our comprehensive range of premium services
          </p>
        </div>

        <div ref={servicesRef} className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-3 hover:rotate-1 cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="h-8 w-8" />
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3 text-center group-hover:text-teal-600 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-600 text-sm text-center leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-teal-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Need Something Special?</h3>
            <p className="text-xl mb-6 opacity-90">
              Our concierge team is here to make your stay unforgettable. Just ask!
            </p>
            <button className="bg-white text-teal-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Contact Concierge
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;