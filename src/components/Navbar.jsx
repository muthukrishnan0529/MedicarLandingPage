// import { FaRegHospital } from "react-icons/fa";
// import { FaMoon } from "react-icons/fa";

// function Navbar() {
//   const scrollToSection = (id) => {
//     const section = document.getElementById(id);

//     if (section) {
//       section.scrollIntoView({
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
//       {/* Logo */}
//       <div className="flex items-center gap-2">
//         <div className="bg-purple-500 text-white p-2 rounded-full">
//           <FaRegHospital size={14} />
//         </div>

//         <h1 className="font-bold text-lg">Medicare</h1>
//       </div>

//       {/* Menu */}
//       <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
//         <li
//           className="cursor-pointer hover:text-purple-600"
//           onClick={() => scrollToSection("hero")}
//         >
//           Home
//         </li>

//         <li
//           className="cursor-pointer hover:text-purple-600"
//           onClick={() => scrollToSection("features")}
//         >
//           Features
//         </li>

//         <li
//           className="cursor-pointer hover:text-purple-600"
//           onClick={() => scrollToSection("trustedcompanies")}
//         >
//           Trusted Companies
//         </li>

//         <li
//           className="cursor-pointer hover:text-purple-600"
//           onClick={() => scrollToSection("consultant")}
//         >
//           Consultant
//         </li>
//       </ul>

//       {/* Right Buttons */}
//       <div className="flex items-center gap-3">
//         <button
//           onClick={() => scrollToSection("additional")}
//           className="text-sm font-medium hover:text-purple-600"
//         >
//           Additional
//         </button>

//         <button
//           onClick={() => scrollToSection("contact")}
//           className="bg-black text-white px-4 py-2 rounded-full text-sm hover:opacity-90"
//         >
//           Get Started
//         </button>

//         <button className="bg-black text-white p-2 rounded-full">
//           <FaMoon size={12} />
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

import { useState } from "react";
import { FaRegHospital } from "react-icons/fa";
import { FaMoon } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <nav className="w-full relative bg-transparent dark:bg-[#0f0f11] text-black dark:text-white transition-all duration-300">
      {/* Main Bar */}
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-4 sm:py-5">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-purple-500 text-white p-2 rounded-full">
            <FaRegHospital size={14} />
          </div>
          {/* <h1 className="font-bold text-lg">Medicare</h1> */}
          <h1 className="font-bold text-lg text-black dark:text-white">
            Medicare
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          <li
            className="cursor-pointer hover:text-purple-600"
            onClick={() => scrollToSection("hero")}
          >
            Home
          </li>
          <li
            className="cursor-pointer hover:text-purple-600"
            onClick={() => scrollToSection("features")}
          >
            Features
          </li>
          <li
            className="cursor-pointer hover:text-purple-600"
            onClick={() => scrollToSection("trustedcompanies")}
          >
            Trusted Companies
          </li>
          <li
            className="cursor-pointer hover:text-purple-600"
            onClick={() => scrollToSection("consultant")}
          >
            Consultant
          </li>
        </ul>

        {/* Desktop Right Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => scrollToSection("additional")}
            className="text-sm font-medium hover:text-purple-600"
          >
            Additional
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="bg-black text-white px-4 py-2 rounded-full text-sm hover:opacity-90"
          >
            Get Started
          </button>
          {/* <button className="bg-black text-white p-2 rounded-full">
            <FaMoon size={12} />
          </button> */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-black dark:bg-white text-white dark:text-black p-2 rounded-full transition"
          >
            <FaMoon size={12} />
          </button>
        </div>

        {/* Mobile Right: Moon + Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          {/* <button className="bg-black text-white p-2 rounded-full">
            <FaMoon size={12} />
          </button> */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-black dark:bg-white text-white dark:text-black p-2 rounded-full transition"
          >
            <FaMoon size={12} />
          </button>
          <button
            className="bg-black text-white p-2 rounded-full"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <HiX size={16} /> : <HiMenu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-[#18181b] shadow-lg z-50 border-t border-gray-100 dark:border-gray-700">
          <ul className="flex flex-col text-sm font-medium px-6 py-4 gap-4">
            <li
              className="cursor-pointer hover:text-purple-600 py-1"
              onClick={() => scrollToSection("hero")}
            >
              Home
            </li>
            <li
              className="cursor-pointer hover:text-purple-600 py-1"
              onClick={() => scrollToSection("features")}
            >
              Features
            </li>
            <li
              className="cursor-pointer hover:text-purple-600 py-1"
              onClick={() => scrollToSection("trustedcompanies")}
            >
              Trusted Companies
            </li>
            <li
              className="cursor-pointer hover:text-purple-600 py-1"
              onClick={() => scrollToSection("consultant")}
            >
              Consultant
            </li>
            <li
              className="cursor-pointer hover:text-purple-600 py-1"
              onClick={() => scrollToSection("additional")}
            >
              Additional
            </li>
            <li className="pt-1">
              <button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-black text-white px-4 py-2 rounded-full text-sm hover:opacity-90"
              >
                Get Started
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
