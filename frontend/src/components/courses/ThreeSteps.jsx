import React from "react";

const ThreeSteps = () => {
  const steps = [
    {
      number: "01",
      title: "CHOOSE YOUR COURSE",
      description:
        "Explore industry-ready courses across Development, Data Science, Security, and Health & Safety.",
      linkText: "Browse Courses",
    },
    {
      number: "02",
      title: "ENROLL & LEARN",
      description:
        "Get access to expert-led training, practical modules, and real-world projects.",
      linkText: "Start Learning",
    },
    {
      number: "03",
      title: "GET CERTIFIED & GROW",
      description:
        "Earn recognised certifications and unlock better career opportunities.",
      linkText: "View Certifications",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 uppercase tracking-wide">
            How StudyNex Works
          </h2>
          <div className="w-24 h-1 bg-green-600 mx-auto mt-4"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Start your learning journey in three simple and structured steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white p-10 rounded-md shadow-md hover:shadow-xl transition duration-300"
            >
              {/* Step Number */}
              <div className="absolute -top-6 left-8 bg-green-600 text-white text-lg font-bold px-5 py-2 rounded-sm shadow-md">
                {step.number}
              </div>

              <div className="pt-6">
                <h5 className="text-xl font-bold text-gray-900 uppercase mb-4">
                  {step.title}
                </h5>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {step.description}
                </p>

                <button className="text-green-600 font-semibold uppercase text-sm hover:underline">
                  {step.linkText} →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ThreeSteps;