import React from "react";
import HeroSection from "../components/home/HeroSection";
import HowToGetLice from "../components/home/HowToGetLice";
import ImageSlider from "../components/home/ImageSlider";
import Testimonial from "../components/home/Testimonial";
import CoursesSection from "../components/courses/CoursesSection";
import Features from "../components/home/Features";
import CourseCatalog from "../components/courses/CourseCatalog";

const Home = () => {
  return (
    <div className="bg-black">
      <div className=" ">
        <HeroSection />
      </div>

      <CourseCatalog />

      <div className="container mx-auto ">
        {/* <section className="py-8">
          <CoursesSection />
        </section> */}
        <section className="">
          <Features />
        </section>
        {/* <section className="">
          <HowToGetLice />
        </section> */}

        <section className="">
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
