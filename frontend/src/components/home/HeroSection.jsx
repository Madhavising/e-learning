import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { IoChatbubbleOutline } from "react-icons/io5";

const features = [
  {
    img: "unlimited-exams.svg",
    title: "Code-First Notes",
    desc: "Learn by writing real code.",
  },
  {
    img: "same-day-results.svg",
    title: "Learning Paths",
    desc: "Step-by-step developer tracks.",
  },
  {
    img: "top-rated-instructor.svg",
    title: "Real Projects",
    desc: "Build industry-ready projects.",
  },
  {
    img: "nationwide-location.svg",
    title: "Interview Prep",
    desc: "Practice coding & core concepts.",
  },
];

const HeroSection = ({ handleSelectChange }) => {
  return (
     <section className="relative bg-gradient-to-br from-gray-900 to-black text-white py-10 sm:py-12 px-4 sm:px-6 lg:px-16 xl:px-24 overflow-hidden">
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-center">

  {/* Left Section */}
    <div className="w-full space-y-6 sm:space-y-8 animate-fade-in">
    {/* Trust Indicators */}
    <div className="flex items-center gap-4 p-3 rounded-lg backdrop-blur-sm w-fit">
      <div className="flex -space-x-3">
        {["user-1.png", "user-2.png", "user-3.png"].map((img, idx) => (
          <img
            key={idx}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white/20 shadow-lg transition-transform hover:scale-110"
            src={`/assets/${img}`}
            alt={`Team member ${idx}`}
          />
        ))}
      </div>
      <p className="text-sm sm:text-base font-medium text-gray-300">
        Trusted by 400+ Enterprise Clients
      </p>
    </div>

    {/* Main Heading */}
    <div className="space-y-4">
      <h1 className="text-2xl sm:text-2xl md:text-3xl xl:text-4xl font-bold leading-tight tracking-tight">
        A Coding-First EdTech Platform for
        <span className="block text-green-400 mt-2">Modern Developers</span>
      </h1>
      <p className="text-base sm:text-lg text-gray-400 max-w-xl">
        Code-first learning with practical notes, projects, and clear paths
        for developers at every level. Built for learners who grow by
        writing code.
      </p>
    </div>

    {/* Feature Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {features.map((feature, index) => (
        <div
          key={index}
          className="relative group w-full h-24 bg-gray-800 rounded-lg shadow-md overflow-hidden cursor-pointer transition-all duration-300 hover:bg-green-500"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 transition-opacity group-hover:opacity-0">
            <img
              className="w-10 h-10"
              src={`https://get-licensed.co.uk/images/${feature.img}`}
              alt={feature.title}
            />
            <h3 className="mt-2 font-medium text-lg">{feature.title}</h3>
          </div>
          <div className="absolute inset-0 flex items-center justify-center p-6 bg-green-500 text-black opacity-0 group-hover:opacity-100 transition-opacity">
            <p className="text-center font-bold text-lg">{feature.desc}</p>
          </div>
        </div>
      ))}
    </div>

    {/* CTA Buttons */}
    <div className="flex flex-col sm:flex-row gap-4 pt-4">
      <button 
      onClick={handleSelectChange}
      className="group flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-base font-semibold transition-all duration-300 transform hover:translate-x-1">
        Start Learning
        <FaArrowRight className="transition-transform group-hover:translate-x-1" />
      </button>
      <button className="flex items-center justify-center gap-2 bg-transparent border border-gray-600 hover:border-green-500 text-white px-6 py-3 rounded-lg text-base font-semibold transition-all duration-300">
        <IoChatbubbleOutline className="text-green-400" />
        Explore Dev Paths
      </button>
    </div>
  </div>

  {/* Right Section */}
 <div className="w-full flex justify-center mt-2 lg:mt-0">
    <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
      {/* Left Side - Two Stacked Images */}
      <div className="flex flex-col gap-4">
        <img
          src="/assets/home1.jpeg"
          alt="User 1"
          className="w-full object-cover rounded-lg shadow-lg aspect-[4/3]"
        />
        <img
          src="/assets/home2.jpeg"
          alt="User 2"
          className="w-full object-cover rounded-lg shadow-lg aspect-[4/3]"
        />
      </div>
      {/* Right Side - Single Image */}
      <div className="flex items-center">
        <img
          src="/assets/home3.jpeg"
          alt="User 3"
          className="w-full object-cover rounded-lg shadow-lg aspect-[8/10]"
        />
      </div>
    </div>
  </div>
  </div>
</section>

  );
};

export default HeroSection;
