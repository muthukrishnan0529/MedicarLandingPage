// const doctors = [
//   {
//     name: "Miles",
//     role: "Medical Specialist",
//     image: "https://i.pravatar.cc/100?img=11",
//   },
//   {
//     name: "Nguyen",
//     role: "Orthopaedist",
//     image: "https://i.pravatar.cc/100?img=12",
//   },
//   {
//     name: "Flores",
//     role: "Senior Consultant",
//     image: "https://i.pravatar.cc/100?img=13",
//   },
// ];

// function Doctors() {
//   return (
//     <section id="consultant" className="max-w-7xl mx-auto px-6 py-20">
//       {/* Heading */}
//       <div className="text-center mb-14">
//         <h2 className="text-4xl md:text-5xl font-bold leading-tight">
//           Collaborate with our best
//           <br />
//           consultant by online
//         </h2>
//       </div>

//       {/* Doctors Cards */}
//       <div className="grid md:grid-cols-3 gap-8">
//         {doctors.map((doctor, index) => (
//           <div
//             key={index}
//             className="relative bg-white rounded-[30px] p-8 border border-gray-100"
//           >
//             {/* Doctor Avatar */}
//             <div className="absolute -top-6 left-8">
//               <img
//                 src={doctor.image}
//                 alt={doctor.name}
//                 className="w-14 h-14 rounded-full border-4 border-white shadow"
//               />
//             </div>

//             {/* 3 dots */}
//             <div className="absolute top-6 right-6 text-gray-300">•••</div>

//             <div className="pt-8">
//               <h3 className="text-2xl font-semibold">{doctor.name}</h3>

//               <p className="text-gray-400 mt-2">{doctor.role}</p>

//               <p className="text-gray-400 text-sm mt-4">
//                 Offer professional healthcare services anytime.
//               </p>

//               <button className="mt-8 w-12 h-12 rounded-full bg-purple-500 text-white flex items-center justify-center">
//                 →
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Bottom Content */}
//       <div className="text-center mt-16 max-w-3xl mx-auto">
//         <h3 className="text-2xl font-semibold leading-relaxed">
//           Patients can consult with healthcare providers from the comfort of
//           their homes.
//         </h3>

//         <p className="text-gray-400 mt-4">
//           Eliminating travel time and costs while reducing waiting times.
//         </p>

//         <button className="mt-8 bg-purple-500 text-white px-6 py-3 rounded-full flex items-center gap-3 mx-auto">
//           Make Appointment
//           <span className="bg-white text-purple-500 w-8 h-8 rounded-full flex items-center justify-center">
//             →
//           </span>
//         </button>
//       </div>
//     </section>
//   );
// }

// export default Doctors;

// const doctors = [
//   {
//     name: "Miles",
//     role: "Medical Specialist",
//     image: "https://i.pravatar.cc/100?img=11",
//   },
//   {
//     name: "Nguyen",
//     role: "Orthopaedist",
//     image: "https://i.pravatar.cc/100?img=12",
//   },
//   {
//     name: "Flores",
//     role: "Senior Consultant",
//     image: "https://i.pravatar.cc/100?img=13",
//   },
// ];

// function Doctors() {
//   return (
//     <section
//       id="consultant"
//       className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20"
//     >
//       {/* Heading */}
//       <div className="text-center mb-10 sm:mb-14">
//         <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
//           Collaborate with our best
//           <br className="hidden sm:block" /> consultant by online
//         </h2>
//       </div>

//       {/* Doctors Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 sm:gap-8">
//         {doctors.map((doctor, index) => (
//           <div
//             key={index}
//             className="relative bg-white rounded-[30px] p-6 sm:p-8 border border-gray-100 mt-6 sm:mt-8"
//           >
//             {/* Doctor Avatar */}
//             <div className="absolute -top-6 left-6 sm:left-8">
//               <img
//                 src={doctor.image}
//                 alt={doctor.name}
//                 className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-white shadow"
//               />
//             </div>

//             {/* 3 dots */}
//             <div className="absolute top-4 sm:top-6 right-4 sm:right-6 text-gray-300">
//               •••
//             </div>

//             <div className="pt-6 sm:pt-8">
//               <h3 className="text-xl sm:text-2xl font-semibold">
//                 {doctor.name}
//               </h3>
//               <p className="text-gray-400 mt-2 text-sm sm:text-base">
//                 {doctor.role}
//               </p>
//               <p className="text-gray-400 text-sm mt-3 sm:mt-4">
//                 Offer professional healthcare services anytime.
//               </p>
//               <button className="mt-6 sm:mt-8 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-purple-500 text-white flex items-center justify-center">
//                 →
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Bottom Content */}
//       <div className="text-center mt-12 sm:mt-16 max-w-3xl mx-auto px-2">
//         <h3 className="text-xl sm:text-2xl font-semibold leading-relaxed">
//           Patients can consult with healthcare providers from the comfort of
//           their homes.
//         </h3>
//         <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base">
//           Eliminating travel time and costs while reducing waiting times.
//         </p>
//         <button className="mt-6 sm:mt-8 bg-purple-500 text-white px-6 py-3 rounded-full flex items-center gap-3 mx-auto text-sm sm:text-base">
//           Make Appointment
//           <span className="bg-white text-purple-500 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center">
//             →
//           </span>
//         </button>
//       </div>
//     </section>
//   );
// }

// export default Doctors;

const doctors = [
  {
    name: "Miles",
    role: "Medical Specialist",
    image: "https://i.pravatar.cc/100?img=11",
  },
  {
    name: "Nguyen",
    role: "Orthopaedist",
    image: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Flores",
    role: "Senior Consultant",
    image: "https://i.pravatar.cc/100?img=13",
  },
];

function Doctors() {
  return (
    <section
      id="consultant"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20"
    >
      {/* Heading */}
      <div className="text-center mb-10 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
          Collaborate with our best
          <br className="hidden sm:block" /> consultant by online
        </h2>
      </div>

      {/* Doctors Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 sm:gap-8">
        {doctors.map((doctor, index) => (
          <div
            key={index}
            className="relative bg-white rounded-[30px] p-6 sm:p-8 border border-gray-100 mt-6 sm:mt-8"
          >
            {/* Doctor Avatar */}
            <div className="absolute -top-6 left-6 sm:left-8">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-white shadow"
              />
            </div>

            {/* 3 dots */}
            <div className="absolute top-4 sm:top-6 right-4 sm:right-6 text-gray-300">
              •••
            </div>

            <div className="pt-6 sm:pt-8">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">
                {doctor.name}
              </h3>
              <p className="text-gray-400 mt-2 text-sm sm:text-base">
                {doctor.role}
              </p>
              <p className="text-gray-400 text-sm mt-3 sm:mt-4">
                Offer professional healthcare services anytime.
              </p>
              <button className="mt-6 sm:mt-8 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-purple-500 text-white flex items-center justify-center">
                →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Content */}
      <div className="text-center mt-12 sm:mt-16 max-w-3xl mx-auto px-2">
        <h3 className="text-xl sm:text-2xl font-semibold leading-relaxed text-gray-900 dark:text-white">
          Patients can consult with healthcare providers from the comfort of
          their homes.
        </h3>
        <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base">
          Eliminating travel time and costs while reducing waiting times.
        </p>
        <button className="mt-6 sm:mt-8 bg-purple-500 text-white px-6 py-3 rounded-full flex items-center gap-3 mx-auto text-sm sm:text-base">
          Make Appointment
          <span className="bg-white text-purple-500 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center">
            →
          </span>
        </button>
      </div>
    </section>
  );
}

export default Doctors;
