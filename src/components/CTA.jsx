// function CTA() {
//   return (
//     <section className="max-w-7xl mx-auto px-6 py-10">
//       <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#6d5dfc] to-[#7b6dff] py-16 px-8 text-center">

//         {/* Left Sphere */}
//         <div className="absolute -bottom-12 -left-8 w-32 h-32 rounded-full bg-purple-300 opacity-40"></div>

//         {/* Center Sphere */}
//         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-purple-200 opacity-40"></div>

//         {/* Content */}
//         <div className="relative z-10">

//           <h2 className="text-white text-3xl md:text-5xl font-semibold leading-relaxed">
//             Bring your customer services
//             <br />
//             the next level of excellence.
//           </h2>

//           <button className="mt-8 bg-white text-purple-600 px-6 py-3 rounded-full flex items-center gap-3 mx-auto font-medium shadow-lg">
//             Make Appointment

//             <span className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
//               →
//             </span>
//           </button>

//         </div>

//       </div>
//     </section>
//   );
// }

// export default CTA;

function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#6d5dfc] to-[#7b6dff] py-10 sm:py-14 md:py-16 px-6 sm:px-10 md:px-8 text-center">
        {/* Left Sphere */}
        <div className="absolute -bottom-12 -left-8 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-purple-300 opacity-40"></div>

        {/* Center Sphere */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-purple-200 opacity-40"></div>

        {/* Content */}
        <div className="relative z-10">
          <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-semibold leading-relaxed">
            Bring your customer services
            <br className="hidden sm:block" /> the next level of excellence.
          </h2>

          <button className="mt-6 sm:mt-8 bg-white text-purple-600 px-5 sm:px-6 py-3 rounded-full flex items-center gap-3 mx-auto font-medium shadow-lg text-sm sm:text-base">
            Make Appointment
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-purple-100 flex items-center justify-center">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default CTA;
