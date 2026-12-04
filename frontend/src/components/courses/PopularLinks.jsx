import React from "react";
import { motion } from "framer-motion";
import { BookOpen, ShieldCheck, Brain, HeartPulse } from "lucide-react";

const sections = [
  {
    title: "Development",
    icon: <BookOpen size={28} />,
    items: [
      "Full Stack Development",
      "React & Frontend Engineering",
      "Backend with Node.js",
    ],
  },
  {
    title: "Data Science",
    icon: <Brain size={28} />,
    items: [
      "Machine Learning",
      "AI & Deep Learning",
      "Business Intelligence",
    ],
  },
  {
    title: "Security",
    icon: <ShieldCheck size={28} />,
    items: [
      "Door Supervisor",
      "CCTV Operator",
      "Cyber Security Professional",
    ],
  },
  {
    title: "Health & Safety",
    icon: <HeartPulse size={28} />,
    items: [
      "First Aid",
      "Fire Marshal Training",
      "Workplace Safety",
    ],
  },
];

const PopularLinks = () => {
  return (
    <section className="bg-gray-950 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">
            Explore Learning Paths
          </h2>
          <p className="text-gray-400 mt-4">
            Discover top categories and trending professional courses.
          </p>
        </div>

        {/* Interactive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {sections.map((section, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-green-500 hover:shadow-green-500/20 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <div className="text-green-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                {section.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-4 group-hover:text-green-400 transition">
                {section.title}
              </h3>

              {/* Items */}
              <ul className="space-y-2 text-gray-400">
                {section.items.map((item, i) => (
                  <li
                    key={i}
                    className="relative hover:text-white transition before:absolute before:left-0 before:-bottom-1 before:h-[2px] before:w-0 before:bg-green-500 before:transition-all hover:before:w-full"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-6 text-green-500 font-semibold opacity-0 group-hover:opacity-100 transition duration-300">
                View Courses →
              </div>
            </motion.div>
          ))}

        </div>

        {/* AI Assistant Section */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="mt-20 bg-gradient-to-r from-green-700 to-emerald-900 p-10 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold">
            Not Sure Where to Start?
          </h3>
          <p className="mt-4 text-green-200">
            Let our AI Learning Assistant recommend the best course for your career goals.
          </p>
          <button className="mt-6 bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-100 transition">
            Ask StudyNex AI
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default PopularLinks;