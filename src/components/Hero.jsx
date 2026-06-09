// import doctor from "../assets/doctor.png";
// import { FaPlay, FaPhoneAlt, FaVolumeUp } from "react-icons/fa";
// function Hero() {
//   return (
//     <section id="hero" className="max-w-7xl mx-auto px-6 py-8">
//       <div className="relative">
//         <div className="grid md:grid-cols-2 gap-6">
//           {/* Left Side */}
//           <div className="bg-gradient-to-b from-pink-100 to-purple-200 rounded-3xl p-10 flex flex-col justify-center">
//             <p className="text-sm text-gray-500 mb-4">Best Medical Service</p>

//             <h1 className="text-5xl font-bold leading-tight text-gray-900">
//               Get Premium <br />
//               medical care <br />
//               for your best <br />
//               health
//             </h1>

//             <p className="text-gray-600 mt-6">
//               Doctors are ready to help you anytime and provide quality
//               healthcare services.
//             </p>

//             <button className="mt-8 bg-purple-600 text-white px-6 py-3 rounded-full w-fit hover:bg-purple-700 transition">
//               Make Appointment
//             </button>

//             {/* Avatars */}
//             <div className="flex items-center gap-2 mt-10">
//               <img
//                 src="https://i.pravatar.cc/40?img=1"
//                 alt=""
//                 className="w-10 h-10 rounded-full border-2 border-white"
//               />
//               <img
//                 src="https://i.pravatar.cc/40?img=2"
//                 alt=""
//                 className="w-10 h-10 rounded-full border-2 border-white"
//               />
//               <img
//                 src="https://i.pravatar.cc/40?img=3"
//                 alt=""
//                 className="w-10 h-10 rounded-full border-2 border-white"
//               />
//               <span className="ml-2 text-sm text-gray-600">
//                 Happy Customers
//               </span>
//             </div>
//           </div>

//           {/* Right Side */}
//           <div className="relative bg-[#ece9ff] rounded-3xl flex justify-center items-end overflow-hidden min-h-[600px]">
//             {/* Doctor Image */}
//             <img
//               src={doctor}
//               alt="Doctor"
//               className="h-[560px] object-contain z-10"
//             />

//             {/* Call Buttons */}
//             <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
//               <button className="w-12 h-12 rounded-full bg-white text-gray-500 shadow-lg flex items-center justify-center hover:scale-105 transition">
//                 <FaPlay size={14} />
//               </button>

//               <button className="w-14 h-14 rounded-full bg-rose-400 text-white shadow-lg flex items-center justify-center hover:scale-105 transition">
//                 <FaPhoneAlt size={18} />
//               </button>

//               <button className="w-12 h-12 rounded-full bg-white text-gray-500 shadow-lg flex items-center justify-center hover:scale-105 transition">
//                 <FaVolumeUp size={14} />
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Medicine Card */}
//         <div className="absolute top-[430px] left-[44%] bg-white px-5 py-3 rounded-2xl shadow-lg flex items-center gap-3 z-30">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
//             💊
//           </div>

//           <div>
//             <p className="text-xs text-gray-400">Category</p>
//             <p className="font-semibold text-sm">Medicine</p>
//           </div>
//         </div>

//         {/* Calling Card */}
//         <div className="absolute bottom-10 left-[41%] bg-white px-5 py-3 rounded-2xl shadow-lg flex items-center gap-3 z-30 min-w-[180px]">
//           <img
//             src="https://i.pravatar.cc/40?img=12"
//             alt=""
//             className="w-8 h-8 rounded-full"
//           />

//           <div className="flex-1">
//             <p className="font-medium text-sm">Calling</p>
//           </div>

//           <span className="text-gray-400">✕</span>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;

// import doctor from "../assets/doctor.png";
// import { FaPlay, FaPhoneAlt, FaVolumeUp } from "react-icons/fa";

// function Hero() {
//   return (
//     <section id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
//       {/* ===== DESKTOP (md+) — old absolute overlap style ===== */}
//       <div className="hidden md:block relative">
//         <div className="grid md:grid-cols-2 gap-6">
//           {/* Left Side */}
//           <div className="bg-gradient-to-b from-pink-100 to-purple-200 rounded-3xl p-8 md:p-10 flex flex-col justify-center">
//             <p className="text-sm text-gray-500 mb-4">Best Medical Service</p>
//             <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
//               Get Premium <br />
//               medical care <br />
//               for your best <br />
//               health
//             </h1>
//             <p className="text-gray-600 mt-6 text-base">
//               Doctors are ready to help you anytime and provide quality
//               healthcare services.
//             </p>
//             <button className="mt-8 bg-purple-600 text-white px-6 py-3 rounded-full w-fit hover:bg-purple-700 transition">
//               Make Appointment
//             </button>
//             <div className="flex items-center gap-2 mt-10">
//               <img
//                 src="https://i.pravatar.cc/40?img=1"
//                 alt=""
//                 className="w-10 h-10 rounded-full border-2 border-white"
//               />
//               <img
//                 src="https://i.pravatar.cc/40?img=2"
//                 alt=""
//                 className="w-10 h-10 rounded-full border-2 border-white"
//               />
//               <img
//                 src="https://i.pravatar.cc/40?img=3"
//                 alt=""
//                 className="w-10 h-10 rounded-full border-2 border-white"
//               />
//               <span className="ml-2 text-sm text-gray-600">
//                 Happy Customers
//               </span>
//             </div>
//           </div>

//           {/* Right Side */}
//           <div className="relative bg-[#ece9ff] rounded-3xl flex justify-center items-end overflow-hidden min-h-[600px]">
//             <img
//               src={doctor}
//               alt="Doctor"
//               className="h-[560px] object-contain z-10"
//             />
//             <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
//               <button className="w-12 h-12 rounded-full bg-white text-gray-500 shadow-lg flex items-center justify-center hover:scale-105 transition">
//                 <FaPlay size={14} />
//               </button>
//               <button className="w-14 h-14 rounded-full bg-rose-400 text-white shadow-lg flex items-center justify-center hover:scale-105 transition">
//                 <FaPhoneAlt size={18} />
//               </button>
//               <button className="w-12 h-12 rounded-full bg-white text-gray-500 shadow-lg flex items-center justify-center hover:scale-105 transition">
//                 <FaVolumeUp size={14} />
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Desktop — original overlap cards */}
//         <div className="absolute top-[430px] left-[44%] bg-white px-5 py-3 rounded-2xl shadow-lg flex items-center gap-3 z-30">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
//             💊
//           </div>
//           <div>
//             <p className="text-xs text-gray-400">Category</p>
//             <p className="font-semibold text-sm">Medicine</p>
//           </div>
//         </div>
//         <div className="absolute bottom-10 left-[41%] bg-white px-5 py-3 rounded-2xl shadow-lg flex items-center gap-3 z-30 min-w-[180px]">
//           <img
//             src="https://i.pravatar.cc/40?img=12"
//             alt=""
//             className="w-8 h-8 rounded-full"
//           />
//           <div className="flex-1">
//             <p className="font-medium text-sm">Calling</p>
//           </div>
//           <span className="text-gray-400">✕</span>
//         </div>
//       </div>

//       {/* ===== TABLET & MOBILE (below md) — cards inside panels ===== */}
//       <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
//         {/* Left Side */}
//         <div className="relative bg-gradient-to-b from-pink-100 to-purple-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-center">
//           <p className="text-sm text-gray-500 mb-3">Best Medical Service</p>
//           <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-gray-900">
//             Get Premium <br />
//             medical care <br />
//             for your best <br />
//             health
//           </h1>
//           <p className="text-gray-600 mt-4 text-sm sm:text-base">
//             Doctors are ready to help you anytime and provide quality healthcare
//             services.
//           </p>
//           <button className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-full w-fit hover:bg-purple-700 transition text-sm sm:text-base">
//             Make Appointment
//           </button>
//           <div className="flex items-center gap-2 mt-6 mb-16">
//             <img
//               src="https://i.pravatar.cc/40?img=1"
//               alt=""
//               className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
//             />
//             <img
//               src="https://i.pravatar.cc/40?img=2"
//               alt=""
//               className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
//             />
//             <img
//               src="https://i.pravatar.cc/40?img=3"
//               alt=""
//               className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
//             />
//             <span className="ml-2 text-xs sm:text-sm text-gray-600">
//               Happy Customers
//             </span>
//           </div>

//           {/* Medicine card — inside left panel */}
//           <div className="absolute bottom-4 left-4 bg-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3">
//             <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
//               💊
//             </div>
//             <div>
//               <p className="text-xs text-gray-400">Category</p>
//               <p className="font-semibold text-sm">Medicine</p>
//             </div>
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="relative bg-[#ece9ff] rounded-3xl flex justify-center items-end overflow-hidden min-h-[340px] sm:min-h-[460px]">
//           <img
//             src={doctor}
//             alt="Doctor"
//             className="h-[300px] sm:h-[420px] object-contain z-10"
//           />

//           {/* Call buttons */}
//           <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
//             <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-gray-500 shadow-lg flex items-center justify-center hover:scale-105 transition">
//               <FaPlay size={12} />
//             </button>
//             <button className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-rose-400 text-white shadow-lg flex items-center justify-center hover:scale-105 transition">
//               <FaPhoneAlt size={16} />
//             </button>
//             <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-gray-500 shadow-lg flex items-center justify-center hover:scale-105 transition">
//               <FaVolumeUp size={12} />
//             </button>
//           </div>

//           {/* Calling card — inside right panel */}
//           <div className="absolute bottom-4 left-4 bg-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3 z-30 min-w-[160px]">
//             <img
//               src="https://i.pravatar.cc/40?img=12"
//               alt=""
//               className="w-8 h-8 rounded-full"
//             />
//             <div className="flex-1">
//               <p className="text-xs text-gray-400">Dr. Miles</p>
//               <p className="font-medium text-sm">Calling...</p>
//             </div>
//             <span className="text-gray-400 cursor-pointer">✕</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;

import doctor from "../assets/doctor.png";
import { FaPlay, FaPhoneAlt, FaVolumeUp } from "react-icons/fa";

function Hero() {
  return (
    <section id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* ===== DESKTOP (md+) — old absolute overlap style ===== */}
      <div className="hidden md:block relative">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Side */}
          <div className="bg-gradient-to-b from-pink-100 to-purple-200 rounded-3xl p-8 md:p-10 flex flex-col justify-center">
            <p className="text-sm text-gray-600 mb-4">Best Medical Service</p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
              Get Premium <br />
              medical care <br />
              for your best <br />
              health
            </h1>
            <p className="text-gray-700 mt-6 text-base">
              Doctors are ready to help you anytime and provide quality
              healthcare services.
            </p>
            <button className="mt-8 bg-purple-600 text-white px-6 py-3 rounded-full w-fit hover:bg-purple-700 transition">
              Make Appointment
            </button>
            <div className="flex items-center gap-2 mt-10">
              <img
                src="https://i.pravatar.cc/40?img=1"
                alt=""
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <img
                src="https://i.pravatar.cc/40?img=2"
                alt=""
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <img
                src="https://i.pravatar.cc/40?img=3"
                alt=""
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <span className="ml-2 text-sm text-gray-700">
                Happy Customers
              </span>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative bg-[#ece9ff] rounded-3xl flex justify-center items-end overflow-hidden min-h-[600px]">
            <img
              src={doctor}
              alt="Doctor"
              className="h-[560px] object-contain z-10"
            />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
              <button className="w-12 h-12 rounded-full bg-white text-gray-500 shadow-lg flex items-center justify-center hover:scale-105 transition">
                <FaPlay size={14} />
              </button>
              <button className="w-14 h-14 rounded-full bg-rose-400 text-white shadow-lg flex items-center justify-center hover:scale-105 transition">
                <FaPhoneAlt size={18} />
              </button>
              <button className="w-12 h-12 rounded-full bg-white text-gray-500 shadow-lg flex items-center justify-center hover:scale-105 transition">
                <FaVolumeUp size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop — original overlap cards */}
        <div className="absolute top-[430px] left-[44%] bg-white px-5 py-3 rounded-2xl shadow-lg flex items-center gap-3 z-30">
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
            💊
          </div>
          <div>
            <p className="text-xs text-gray-400">Category</p>
            <p className="font-semibold text-sm text-gray-800">Medicine</p>
          </div>
        </div>
        <div className="absolute bottom-10 left-[41%] bg-white px-5 py-3 rounded-2xl shadow-lg flex items-center gap-3 z-30 min-w-[180px]">
          <img
            src="https://i.pravatar.cc/40?img=12"
            alt=""
            className="w-8 h-8 rounded-full"
          />
          <div className="flex-1">
            <p className="font-medium text-sm text-gray-800">Calling</p>
          </div>
          <span className="text-gray-400">✕</span>
        </div>
      </div>

      {/* ===== TABLET & MOBILE (below md) — cards inside panels ===== */}
      <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Left Side */}
        <div className="relative bg-gradient-to-b from-pink-100 to-purple-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-center">
          <p className="text-sm text-gray-600 mb-3">Best Medical Service</p>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-gray-900">
            Get Premium <br />
            medical care <br />
            for your best <br />
            health
          </h1>
          <p className="text-gray-700 mt-4 text-sm sm:text-base">
            Doctors are ready to help you anytime and provide quality healthcare
            services.
          </p>
          <button className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-full w-fit hover:bg-purple-700 transition text-sm sm:text-base">
            Make Appointment
          </button>
          <div className="flex items-center gap-2 mt-6 mb-16">
            <img
              src="https://i.pravatar.cc/40?img=1"
              alt=""
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
            />
            <img
              src="https://i.pravatar.cc/40?img=2"
              alt=""
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
            />
            <img
              src="https://i.pravatar.cc/40?img=3"
              alt=""
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
            />
            <span className="ml-2 text-xs sm:text-sm text-gray-700">
              Happy Customers
            </span>
          </div>

          {/* Medicine card — inside left panel */}
          <div className="absolute bottom-4 left-4 bg-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
              💊
            </div>
            <div>
              <p className="text-xs text-gray-400">Category</p>
              <p className="font-semibold text-sm text-gray-800">Medicine</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative bg-[#ece9ff] rounded-3xl flex justify-center items-end overflow-hidden min-h-[340px] sm:min-h-[460px]">
          <img
            src={doctor}
            alt="Doctor"
            className="h-[300px] sm:h-[420px] object-contain z-10"
          />

          {/* Call buttons */}
          <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
            <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-gray-500 shadow-lg flex items-center justify-center hover:scale-105 transition">
              <FaPlay size={12} />
            </button>
            <button className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-rose-400 text-white shadow-lg flex items-center justify-center hover:scale-105 transition">
              <FaPhoneAlt size={16} />
            </button>
            <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-gray-500 shadow-lg flex items-center justify-center hover:scale-105 transition">
              <FaVolumeUp size={12} />
            </button>
          </div>

          {/* Calling card — inside right panel */}
          <div className="absolute bottom-4 left-4 bg-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3 z-30 min-w-[160px]">
            <img
              src="https://i.pravatar.cc/40?img=12"
              alt=""
              className="w-8 h-8 rounded-full"
            />
            <div className="flex-1">
              <p className="text-xs text-gray-400">Dr. Miles</p>
              <p className="font-medium text-sm text-gray-800">Calling...</p>
            </div>
            <span className="text-gray-400 cursor-pointer">✕</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
