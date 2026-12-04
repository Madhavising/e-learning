import React, { useRef } from "react";
import CoursesSection from "../components/courses/CoursesSection";
import ThreeSteps from "../components/courses/ThreeSteps";
import PopularLinks from "../components/courses/PopularLinks";
import HiringTraining from "../components/courses/HiringTraining";
import CoursesHero from "../components/courses/CoursesHero";
import CourseCatalog from "../components/courses/CourseCatalog";

const Courses = () => {
  const scrollRef = useRef(null);

  const handleSelectChange = (e) => {
    // When an option is selected, scroll the div into view
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div>
      <div>
        <CoursesHero handleSelectChange={handleSelectChange} />
      </div>
      <div>
        <CourseCatalog scrollRef={scrollRef} />
      </div>
      {/* <div>
        <CoursesSection scrollRef={scrollRef}/>
      </div> */}
      <div>
        <ThreeSteps />
      </div>
      <div>
        <PopularLinks />
      </div>
      <div>
        <HiringTraining handleSelectChange={handleSelectChange} />
      </div>
    </div>
  );
};

export default Courses;
