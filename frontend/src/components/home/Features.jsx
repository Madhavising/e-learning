import React from "react";
import { Code2, Trophy, Target, Briefcase, Zap, Users } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Code-First Learning",
    desc: "Practice real-world coding with hands-on examples and practical notes.",
    gradient: "bg-gradient-to-br from-blue-400 to-blue-600",
  },
  {
    icon: Target,
    title: "Structured Learning Paths",
    desc: "Follow clear paths for Frontend, Backend, Full Stack, and DSA.",
    gradient: "bg-gradient-to-br from-green-400 to-green-600",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    desc: "Understand your code better with quick feedback and best practices.",
    gradient: "bg-gradient-to-br from-purple-400 to-purple-600",
  },
  {
    icon: Trophy,
    title: "Interview Preparation",
    desc: "Strengthen problem-solving skills and prepare for real interviews.",
    gradient: "bg-gradient-to-br from-yellow-400 to-yellow-500",
  },
  {
    icon: Briefcase,
    title: "Real Projects",
    desc: "Build industry-style projects with proper structure and guidance.",
    gradient: "bg-gradient-to-br from-pink-400 to-pink-600",
  },
  {
    icon: Users,
    title: "Developer Community",
    desc: "Learn, grow, and build with a community of modern developers.",
    gradient: "bg-gradient-to-br from-teal-400 to-teal-600",
  },
];

const Features = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="mb-12 sm:mb-16 text-center">
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Why Choose StudyNex?
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            A coding-first platform built for modern developers to learn, build, and excel.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 bg-gray-800/80 backdrop-blur-md rounded-2xl 
                shadow-lg hover:shadow-2xl transition-all duration-300 
                hover:-translate-y-2 flex flex-col gap-4"
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center 
                  rounded-xl ${feature.gradient} shadow-md`}
                >
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>

                <h3 className="text-lg sm:text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;