import React from "react";
import HeroSection from "../components/home/HeroSection";
import HowToGetLice from "../components/home/HowToGetLice";
import ImageSlider from "../components/home/ImageSlider";
import Testimonial from "../components/home/Testimonial";
import CoursesSection from "../components/courses/CoursesSection";
import Features from "../components/home/Features";
import CourseCatalog from "../components/courses/CourseCatalog";
import { useRef } from "react";

const Home = () => {

    const scrollRef = useRef(null);
  
    const handleSelectChange = () => {
      scrollRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };

  return (
    <div className="bg-black">
      <div className=" ">
        <HeroSection  handleSelectChange={handleSelectChange}/>
      </div>

     {/* <div className=" max-w-7xl mx-auto px-2 py-16"> 
      <CourseCatalog />
      </div>  */}

      <div className="container mx-auto ">
        <section
         ref={scrollRef}
          className="scroll-mt-24 py-8 px-24">
            <CourseCatalog />
        </section>
        
        <section className="">
          <Features />
        </section>
        {/* <section className="">
          <HowToGetLice />
        </section> */}

        <section className=" ">
          <ImageSlider />
        </section>

        <section className="">
          <Testimonial />
        </section>
      </div>
    </div>
  );
};

export default Home;
