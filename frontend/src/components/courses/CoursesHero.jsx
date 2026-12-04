import React, { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import {
  BookOpen,
  ShieldCheck,
  BarChart,
  GraduationCap,
} from "lucide-react";

const categories = [
  { name: "Development", icon: <BookOpen size={20} /> },
  { name: "Data Science", icon: <BarChart size={20} /> },
  { name: "Cyber Security", icon: <ShieldCheck size={20} /> },
  { name: "Health & Safety", icon: <GraduationCap size={20} /> },
];

const statsData = [
  { value: 50, suffix: "+", label: "Courses" },
  { value: 10000, suffix: "+", label: "Students" },
  { value: 4.8, suffix: "★", label: "Rating" },
  { value: 95, suffix: "%", label: "Completion" },
];

const CoursesHero = ({ handleSelectChange }) => {
  const [counts, setCounts] = useState(statsData.map(() => 0));

  /* ------------------ Animated Counter ------------------ */
  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCounts(
        statsData.map((stat) => {
          const current = stat.value * progress;
          if (stat.value >= 10000) return Math.floor(current / 1000) + "K";
          if (stat.value % 1 !== 0) return current.toFixed(1);
          return Math.floor(current);
        })
      );

      if (progress === 1) clearInterval(interval);
    }, 16);

    return () => clearInterval(interval);
  }, []);

  /* ------------------ Mouse Spotlight ------------------ */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const background = useMotionTemplate`
    radial-gradient(
      circle at ${mouseX}px ${mouseY}px,
      rgba(34,197,94,0.15),
      transparent 40%
    )
  `;

  return (
    <section
      onMouseMove={(e) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }}
      className="relative overflow-hidden bg-gray-950 text-white"
    >
      {/* Spotlight */}
      <motion.div
        className="absolute inset-0"
        style={{ background }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT SIDE */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl lg:text-5xl font-extrabold leading-tight"
          >
            Future-Ready Skills for
            <span className="block text-green-400 mt-3">
              Real Careers
            </span>
          </motion.h1>

          <p className="mt-6 text-gray-400 text-lg max-w-xl">
            StudyNex empowers learners with hands-on training,
            real-world projects, and placement-focused programs.
          </p>

          {/* CTA */}
          <div className="mt-10 flex gap-5">
            <button
              onClick={() => handleSelectChange("All Courses")}
              className="px-8 py-3 bg-green-600 rounded-xl font-semibold hover:scale-105 transition-all"
            >
              Start Learning
            </button>

            <button className="px-8 py-3 border border-green-500 rounded-xl hover:bg-green-600 hover:text-white transition">
              View Programs
            </button>
          </div>

          {/* Category Cards */}
          <div className="mt-14 grid grid-cols-2 gap-4">
            {categories.map((cat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelectChange(cat.name)}
                className="cursor-pointer bg-white/5 border border-white/10 p-4 rounded-xl flex items-center gap-3 hover:border-green-400 transition-all"
              >
                <div className="text-green-400">
                  {cat.icon}
                </div>
                <span className="text-sm">{cat.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE - Enterprise Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="bg-white text-gray-900 rounded-2xl shadow-2xl p-10">

            <h3 className="text-2xl font-bold">
              Why Choose StudyNex?
            </h3>

            <p className="text-gray-600 mt-2 text-sm">
              Structured career-oriented programs designed by industry experts.
            </p>

            <div className="mt-8 space-y-6">
              {[
                "Industry-Aligned Curriculum",
                "Hands-On Project Experience",
                "Career & Placement Support",
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-600 rounded-md font-semibold text-sm">
                    0{i + 1}
                  </div>
                  <p className="text-sm text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="border-t mt-10 pt-8 grid grid-cols-2 gap-6">
              {statsData.map((stat, index) => (
                <div key={index}>
                  <h4 className="text-2xl font-bold">
                    {counts[index]}
                    {stat.suffix}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CoursesHero;