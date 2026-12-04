import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 border-t border-gray-800 w-full">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 text-sm md:text-base">
          {/* About Section */}
          <div>
            <h2 className="text-lg font-semibold mb-4">About Us</h2>
            <p className="text-gray-400">
              We provide top-notch IT courses to help you master the latest
              technologies and skills.
            </p>
          </div>

          {/* Popular Courses Section */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Popular Courses</h2>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-green-400 hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  Full Stack Development
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-green-400 hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  Data Science & AI
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-green-400 hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  Cloud Computing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-green-400 hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  Cybersecurity
                </a>
              </li>
            </ul>
          </div>

          {/* Student Resources Section */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Student Resources</h2>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-green-400 hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-green-400 hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-green-400 hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-green-400 hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  Career Support
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Stay Updated</h2>
            <p className="text-gray-400 mb-3">
              Subscribe for course updates and career tips.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-3 py-2 rounded-l bg-gray-800 border border-gray-700 text-white focus:outline-none w-full"
              />
              <button className="w-fit px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-r">
                Subscribe
              </button>
            </div>
          </div>

          {/* Social Media Section */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Connect with Us</h2>
            <p>
              Call Us:
              <a
                href="#"
                className="hover:text-green-400 hover:scale-105 hover:shadow-lg transition-all duration-300"
              >
                {" "}
                &nbsp; 0000 000 00XX
              </a>
            </p>
            {/* <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-blue-500 text-2xl">
                <FaFacebookF />
              </a>
              
              <a href="#" className="text-white hover:text-pink-400 text-2xl">
                <FaInstagram />
              </a>
              <a href="#" className="text-white hover:text-red-500 text-2xl">
                <FaYoutube />
              </a>
              <a href="#" className="text-white hover:text-blue-600 text-2xl">
                <FaLinkedinIn />
              </a>
            </div> */}
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="text-center text-sm mt-8 border-t border-gray-800 pt-4">
          <span>© 2025 Your Company. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
