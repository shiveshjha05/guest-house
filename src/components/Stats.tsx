import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Calendar, Star, Award } from 'lucide-react';

const Stats = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [counters, setCounters] = useState({
    guests: 0,
    bookings: 0,
    rating: 0,
    awards: 0
  });

  const finalNumbers = {
    guests: 2500,
    bookings: 1800,
    rating: 4.9,
    awards: 15
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Counter animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse",
          onEnter: () => {
            // Start counting animation
            gsap.to(counters, {
              guests: finalNumbers.guests,
              bookings: finalNumbers.bookings,
              rating: finalNumbers.rating,
              awards: finalNumbers.awards,
              duration: 2,
              ease: "power2.out",
              onUpdate: function() {
                setCounters({
                  guests: Math.floor(this.targets()[0].guests),
                  bookings: Math.floor(this.targets()[0].bookings),
                  rating: Math.floor(this.targets()[0].rating * 10) / 10,
                  awards: Math.floor(this.targets()[0].awards)
                });
              }
            });
          }
        }
      });

      // Stats cards animation
      gsap.fromTo(sectionRef.current?.querySelectorAll('.stat-card') || [],
        { y: 50, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    {
      icon: Users,
      number: counters.guests,
      label: "Happy Guests",
      suffix: "+",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Calendar,
      number: counters.bookings,
      label: "Successful Bookings",
      suffix: "+",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Star,
      number: counters.rating,
      label: "Average Rating",
      suffix: "",
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      icon: Award,
      number: counters.awards,
      label: "Awards Won",
      suffix: "+",
      color: "bg-purple-100 text-purple-600"
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-teal-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Success in
            <span className="text-teal-200"> Numbers</span>
          </h2>
          <p className="text-xl text-teal-100 max-w-3xl mx-auto">
            These numbers reflect our commitment to excellence and guest satisfaction
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <div className={`w-16 h-16 ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className="h-8 w-8" />
              </div>
              
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.number}{stat.suffix}
              </div>
              
              <div className="text-teal-100 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 max-w-4xl mx-auto">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-xl text-white mb-4 italic">
              "Exceptional service, beautiful rooms, and a truly memorable experience. 
              The attention to detail and warm hospitality made our stay perfect."
            </blockquote>
            <cite className="text-teal-200 font-medium">— Sarah Johnson, Recent Guest</cite>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;