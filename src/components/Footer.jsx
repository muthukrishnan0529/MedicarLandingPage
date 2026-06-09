// import {
//   FaFacebookF,
//   FaTwitter,
//   FaInstagram,
//   FaLinkedinIn,
// } from "react-icons/fa";

// function Footer() {
//   return (
//     <footer
//       id="contact"
//       className="max-w-7xl mx-auto mt-12 bg-[#0f0f11]  text-white overflow-hidden"
//     >
//       <div className="px-10 py-12">
//         {/* Top Section */}
//         <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-800 pb-8">
//           <h2 className="text-4xl font-semibold">Let's Connect with us</h2>

//           <div className="flex gap-4 mt-6 md:mt-0">
//             <button className="bg-purple-500 px-6 py-3 rounded-full">
//               Email Us
//             </button>

//             <button className="border border-gray-700 px-6 py-3 rounded-full">
//               Contact Us
//             </button>
//           </div>
//         </div>

//         {/* Main Footer */}
//         <div className="grid lg:grid-cols-5 gap-10 py-10">
//           {/* Left */}
//           <div className="lg:col-span-2">
//             <div className="flex items-center gap-2 mb-6">
//               <div className="w-8 h-8 rounded-full bg-purple-500"></div>

//               <h3 className="text-xl font-semibold">Medicare</h3>
//             </div>

//             <p className="text-gray-400 mb-6">
//               Subscribe our newsletter for updates
//             </p>

//             <div className="flex bg-[#18181b] rounded-full overflow-hidden max-w-sm">
//               <input
//                 type="email"
//                 placeholder="Your email address"
//                 className="bg-transparent px-4 py-3 flex-1 outline-none"
//               />

//               <button className="bg-purple-500 px-6">Subscribe</button>
//             </div>

//             <div className="flex gap-3 mt-8">
//               <button className="bg-white text-black px-4 py-2 rounded-xl text-sm">
//                 App Store
//               </button>

//               <button className="bg-white text-black px-4 py-2 rounded-xl text-sm">
//                 Google Play
//               </button>
//             </div>
//           </div>

//           {/* Column 1 */}
//           <div>
//             <h4 className="font-semibold mb-4">Company</h4>

//             <ul className="space-y-3 text-gray-400">
//               <li>About</li>
//               <li>Careers</li>
//               <li>Services</li>
//               <li>Contact</li>
//             </ul>
//           </div>

//           {/* Column 2 */}
//           <div>
//             <h4 className="font-semibold mb-4">Features</h4>

//             <ul className="space-y-3 text-gray-400">
//               <li>Healthcare</li>
//               <li>Doctors</li>
//               <li>Appointments</li>
//               <li>Support</li>
//             </ul>
//           </div>

//           {/* Column 3 */}
//           <div>
//             <h4 className="font-semibold mb-4">Resources</h4>

//             <ul className="space-y-3 text-gray-400">
//               <li>Blog</li>
//               <li>Privacy</li>
//               <li>Terms</li>
//               <li>Help Center</li>
//             </ul>
//           </div>
//         </div>

//         {/* Bottom */}
//         <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
//           <p className="text-gray-500 text-sm">
//             © 2026 Medicare. All rights reserved.
//           </p>

//           <div className="flex gap-3 mt-4 md:mt-0">
//             <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center">
//               <FaFacebookF />
//             </div>

//             <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center">
//               <FaTwitter />
//             </div>

//             <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center">
//               <FaInstagram />
//             </div>

//             <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center">
//               <FaLinkedinIn />
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

// export default Footer;

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      id="contact"
      className="max-w-7xl mx-auto mt-8 sm:mt-12 bg-[#0f0f11] text-white overflow-hidden "
    >
      <div className="px-6 sm:px-8 md:px-10 py-10 sm:py-12">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-800 pb-6 sm:pb-8 gap-4 sm:gap-6 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
            Let's Connect with us
          </h2>
          <div className="flex gap-3 sm:gap-4">
            <button className="bg-purple-500 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base">
              Email Us
            </button>
            <button className="border border-gray-700 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base">
              Contact Us
            </button>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 py-8 sm:py-10">
          {/* Left — full width on mobile */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <div className="w-8 h-8 rounded-full bg-purple-500"></div>
              <h3 className="text-lg sm:text-xl font-semibold">Medicare</h3>
            </div>

            <p className="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">
              Subscribe our newsletter for updates
            </p>

            <div className="flex bg-[#18181b] rounded-full overflow-hidden max-w-sm">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-transparent px-4 py-2 sm:py-3 flex-1 outline-none text-sm"
              />
              <button className="bg-purple-500 px-4 sm:px-6 text-sm">
                Subscribe
              </button>
            </div>

            <div className="flex gap-3 mt-6 sm:mt-8">
              <button className="bg-white text-black px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm">
                App Store
              </button>
              <button className="bg-white text-black px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm">
                Google Play
              </button>
            </div>
          </div>

          {/* Column 1 */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
              Company
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm">
              <li className="cursor-pointer hover:text-white transition">
                About
              </li>
              <li className="cursor-pointer hover:text-white transition">
                Careers
              </li>
              <li className="cursor-pointer hover:text-white transition">
                Services
              </li>
              <li className="cursor-pointer hover:text-white transition">
                Contact
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
              Features
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm">
              <li className="cursor-pointer hover:text-white transition">
                Healthcare
              </li>
              <li className="cursor-pointer hover:text-white transition">
                Doctors
              </li>
              <li className="cursor-pointer hover:text-white transition">
                Appointments
              </li>
              <li className="cursor-pointer hover:text-white transition">
                Support
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
              Resources
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm">
              <li className="cursor-pointer hover:text-white transition">
                Blog
              </li>
              <li className="cursor-pointer hover:text-white transition">
                Privacy
              </li>
              <li className="cursor-pointer hover:text-white transition">
                Terms
              </li>
              <li className="cursor-pointer hover:text-white transition">
                Help Center
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-5 sm:pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs sm:text-sm">
            © 2026 Medicare. All rights reserved.
          </p>
          <div className="flex gap-3">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
              (Icon, i) => (
                <div
                  key={i}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-700 flex items-center justify-center cursor-pointer hover:border-purple-500 hover:text-purple-400 transition text-sm"
                >
                  <Icon />
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
