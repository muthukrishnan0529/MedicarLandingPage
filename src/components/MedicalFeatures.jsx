// function MedicalFeatures() {
//   const features = [
//     "Personalized Health Assistance",
//     "Patient Education",
//     "Appointment History System",
//     "24/7 Health Advisory",
//     "Emergency Contact Finder",
//     "Health Tracking",
//   ];

//   return (
//     <section id="additional" className="max-w-7xl mx-auto px-6 py-20">
//       <div className="grid lg:grid-cols-2 gap-6 items-stretch">
//         {/* Left Side */}
//         <div className="relative h-[420px] rounded-[32px] overflow-hidden bg-white shadow-sm">
//           <img
//             src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=1200&q=80"
//             alt="Map"
//             className="w-full h-full object-cover"
//           />

//           {/* Floating Appointment Card */}
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl p-4 w-[320px] z-20">
//             {" "}
//             <div className="flex items-center justify-between mb-4">
//               <div className="flex items-center gap-3">
//                 <img
//                   src="https://i.pravatar.cc/60?img=12"
//                   alt="Doctor"
//                   className="w-12 h-12 rounded-full"
//                 />

//                 <div>
//                   <h4 className="font-semibold text-sm">Dr. Miles</h4>

//                   <p className="text-xs text-gray-400">Medical Specialist</p>
//                 </div>
//               </div>

//               <span className="text-purple-500 text-lg">❤</span>
//             </div>
//             <button className="w-full bg-purple-500 text-white py-3 rounded-xl hover:bg-purple-600 transition">
//               Make Appointment
//             </button>
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="bg-white rounded-[32px] p-8 h-[420px] flex flex-col justify-center shadow-sm">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//             🟣
//           </div>

//           <h2 className="text-3xl md:text-4xl font-bold mb-4">
//             Additional Medical Features
//           </h2>

//           <p className="text-gray-500 mb-8 leading-relaxed">
//             Our platform includes powerful healthcare tools designed to improve
//             patient experience and streamline medical services.
//           </p>

//           <div className="grid grid-cols-2 gap-y-4 gap-x-6">
//             {features.map((item, index) => (
//               <div key={index} className="flex items-center gap-2">
//                 <span className="text-purple-500 font-bold">✓</span>

//                 <span className="text-sm text-gray-700">{item}</span>
//               </div>
//             ))}
//           </div>

//           <button className="mt-8 bg-purple-500 text-white px-6 py-3 rounded-full flex items-center gap-3 w-fit hover:bg-purple-600 transition">
//             See More
//             <span className="bg-white text-purple-500 w-8 h-8 rounded-full flex items-center justify-center">
//               →
//             </span>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default MedicalFeatures;

// function MedicalFeatures() {
//   const features = [
//     "Personalized Health Assistance",
//     "Patient Education",
//     "Appointment History System",
//     "24/7 Health Advisory",
//     "Emergency Contact Finder",
//     "Health Tracking",
//   ];

//   return (
//     <section
//       id="additional"
//       className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20"
//     >
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
//         {/* Left Side */}
//         <div className="relative h-[320px] sm:h-[380px] lg:h-[420px] rounded-[32px] overflow-hidden bg-white shadow-sm">
//           <img
//             src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=1200&q=80"
//             alt="Map"
//             className="w-full h-full object-cover"
//           />

//           {/* Floating Appointment Card */}
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl p-3 sm:p-4 w-[260px] sm:w-[300px] md:w-[320px] z-20">
//             <div className="flex items-center justify-between mb-3 sm:mb-4">
//               <div className="flex items-center gap-2 sm:gap-3">
//                 <img
//                   src="https://i.pravatar.cc/60?img=12"
//                   alt="Doctor"
//                   className="w-10 h-10 sm:w-12 sm:h-12 rounded-full"
//                 />
//                 <div>
//                   <h4 className="font-semibold text-sm">Dr. Miles</h4>
//                   <p className="text-xs text-gray-400">Medical Specialist</p>
//                 </div>
//               </div>
//               <span className="text-purple-500 text-lg">❤</span>
//             </div>
//             <button className="w-full bg-purple-500 text-white py-2 sm:py-3 rounded-xl hover:bg-purple-600 transition text-sm">
//               Make Appointment
//             </button>
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="bg-white rounded-[32px] p-6 sm:p-8 flex flex-col justify-center shadow-sm">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//             🟣
//           </div>

//           <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
//             Additional Medical Features
//           </h2>

//           <p className="text-gray-500 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
//             Our platform includes powerful healthcare tools designed to improve
//             patient experience and streamline medical services.
//           </p>

//           <div className="grid grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-4 sm:gap-x-6">
//             {features.map((item, index) => (
//               <div key={index} className="flex items-center gap-2">
//                 <span className="text-purple-500 font-bold">✓</span>
//                 <span className="text-xs sm:text-sm text-gray-700">{item}</span>
//               </div>
//             ))}
//           </div>

//           <button className="mt-6 sm:mt-8 bg-purple-500 text-white px-5 sm:px-6 py-3 rounded-full flex items-center gap-3 w-fit hover:bg-purple-600 transition text-sm sm:text-base">
//             See More
//             <span className="bg-white text-purple-500 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center">
//               →
//             </span>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default MedicalFeatures;

function MedicalFeatures() {
  const features = [
    "Personalized Health Assistance",
    "Patient Education",
    "Appointment History System",
    "24/7 Health Advisory",
    "Emergency Contact Finder",
    "Health Tracking",
  ];

  return (
    <section
      id="additional"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left Side */}
        <div className="relative h-[320px] sm:h-[380px] lg:h-[420px] rounded-[32px] overflow-hidden bg-white shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=1200&q=80"
            alt="Map"
            className="w-full h-full object-cover"
          />

          {/* Floating Appointment Card */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl p-3 sm:p-4 w-[260px] sm:w-[300px] md:w-[320px] z-20">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <img
                  src="https://i.pravatar.cc/60?img=12"
                  alt="Doctor"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-sm text-gray-800">
                    Dr. Miles
                  </h4>
                  <p className="text-xs text-gray-400">Medical Specialist</p>
                </div>
              </div>
              <span className="text-purple-500 text-lg">❤</span>
            </div>
            <button className="w-full bg-purple-500 text-white py-2 sm:py-3 rounded-xl hover:bg-purple-600 transition text-sm">
              Make Appointment
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-white rounded-[32px] p-6 sm:p-8 flex flex-col justify-center shadow-sm">
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
            🟣
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-gray-800">
            Additional Medical Features
          </h2>

          <p className="text-gray-500 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
            Our platform includes powerful healthcare tools designed to improve
            patient experience and streamline medical services.
          </p>

          <div className="grid grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-4 sm:gap-x-6">
            {features.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-purple-500 font-bold">✓</span>
                <span className="text-xs sm:text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <button className="mt-6 sm:mt-8 bg-purple-500 text-white px-5 sm:px-6 py-3 rounded-full flex items-center gap-3 w-fit hover:bg-purple-600 transition text-sm sm:text-base">
            See More
            <span className="bg-white text-purple-500 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default MedicalFeatures;
