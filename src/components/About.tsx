import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, Shield, Clock, Award } from "lucide-react";

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Content animation
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2,
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Features animation
      gsap.fromTo(
        featuresRef.current?.children || [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          delay: 0.4,
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: Heart,
      title: "Comfort First",
      description: "Every detail designed for your comfort and relaxation",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "24/7 security and contactless check-in for peace of mind",
    },
    {
      icon: Clock,
      title: "Always Available",
      description: "Round-the-clock concierge service for all your needs",
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized for excellence in hospitality and service",
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            About Our
            <span className="text-teal-600"> Guest House</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div ref={contentRef}>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              A Home Away From Home
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Embark on a tranquil journey at our Kingsukh Guest House,
              enveloped by the scenic allure of Biharinath Hill, Baranti Hill,
              Susunia Hill, Joychandi Hill, Garhpanchkot, Baranti Dam, Maithon
              Dam, and the captivating Panchat Dam. Revel in the embrace of
              comfort, relish delightful meals, and unwind in our verdant garden
              oasis. Your ideal retreat beckons, promising a harmonious blend of
              nature's beauty and heartfelt hospitality. Explore the hidden gems
              of Purulia, creating memories that linger long after your stay.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              With over a decade of experience in hospitality, we understand
              what makes a stay memorable. From our thoughtfully designed rooms
              to our personalized service, every element is crafted to ensure
              your comfort and satisfaction.
            </p>

            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600">10+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600">1000+</div>
                <div className="text-gray-600">Happy Guests</div>
              </div>
              
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="About us"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="text-2xl font-bold text-teal-600">Since 2013</div>
              <div className="text-gray-600">
                Serving guests with excellence
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div
          ref={featuresRef}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20"
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-8 w-8 text-teal-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
