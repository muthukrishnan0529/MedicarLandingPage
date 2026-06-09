// import mobileApp from "../assets/features/mobile-app-ui.png";
// import chatUI from "../assets/features/chat-ui.png";
// import dashboardChart from "../assets/features/dashboard-chart.jpg";
// import prescription from "../assets/features/prescription.jpg";

// function Features() {
//   return (
//     <section id="features" className="max-w-7xl mx-auto px-6 py-20">
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <p className="text-purple-500 text-sm font-medium">Features</p>

//         <h2 className="text-5xl font-bold leading-tight mt-2">
//           Discover Our Benefits &
//           <br />
//           Features
//         </h2>
//       </div>

//       {/* Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
//         {/* Card 1 */}
//         <div className="md:col-span-3 bg-white rounded-3xl p-6 min-h-[500px]">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//             🟣
//           </div>

//           <h3 className="font-bold text-2xl mb-3">
//             Mobile Health Apps Tools for patients to track symptoms, medications
//           </h3>

//           <p className="text-gray-500 text-sm mb-6">
//             Track your health records, medications and appointments.
//           </p>

//           <img
//             src={mobileApp}
//             alt=""
//             className="w-full h-[280px] object-cover rounded-2xl mt-4"
//           />
//         </div>

//         {/* Card 2 */}
//         <div className="md:col-span-3 bg-white rounded-3xl p-6 min-h-[500px]">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//             🟣
//           </div>

//           <h3 className="font-bold text-2xl mb-3">
//             Secure Messaging Systems HIPAA-compliant platforms
//           </h3>

//           <p className="text-gray-500 text-sm mb-6">
//             Secure communication between doctors and patients.
//           </p>

//           <img
//             src={chatUI}
//             alt=""
//             className="w-full h-[280px] object-cover rounded-2xl mt-4"
//           />
//         </div>

//         {/* Card 3 Wide */}
//         <div className="md:col-span-6 bg-white rounded-3xl p-6 min-h-[320px]">
//           <div className="grid md:grid-cols-2 gap-8 items-center">
//             <div>
//               <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//                 🟣
//               </div>

//               <h3 className="font-bold text-3xl mb-3">
//                 Personal Health Dashboard & Appointment Booking System
//               </h3>

//               <p className="text-gray-500">
//                 Book appointments and manage health records.
//               </p>
//             </div>

//             <img
//               src={dashboardChart}
//               alt=""
//               className="w-full h-[220px] object-cover rounded-2xl"
//             />
//           </div>
//         </div>

//         {/* Card 4 */}
//         <div className="md:col-span-2 bg-white rounded-3xl p-6 min-h-[260px]">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//             🟣
//           </div>

//           <h3 className="font-semibold text-lg mb-4">
//             Online Prescription Services Facilitate easy ordering
//           </h3>

//           <img
//             src={prescription}
//             alt=""
//             className="w-full h-[140px] object-cover rounded-xl mt-4"
//           />
//         </div>

//         {/* Card 5 */}
//         <div className="md:col-span-2 bg-white rounded-3xl p-6 min-h-[260px]">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//             🟣
//           </div>

//           <h3 className="font-semibold text-lg mb-4">
//             Online global service we provide from any locality
//           </h3>

//           <div className="bg-gray-50 rounded-xl p-4 mt-6">🌍 USA</div>
//         </div>

//         {/* CTA Card */}
//         <div className="md:col-span-2 bg-gradient-to-br from-pink-200 to-purple-200 rounded-3xl p-8 min-h-[260px] flex flex-col justify-between">
//           <h3 className="font-bold text-2xl mb-8">
//             Explore our more amazing services
//           </h3>

//           <button className="bg-purple-500 text-white px-6 py-3 rounded-full flex items-center gap-3 w-fit">
//             Explore More
//             <span className="bg-white text-purple-500 w-8 h-8 rounded-full flex items-center justify-center">
//               →
//             </span>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Features;

// import mobileApp from "../assets/features/mobile-app-ui.png";
// import chatUI from "../assets/features/chat-ui.png";
// import dashboardChart from "../assets/features/dashboard-chart.jpg";
// import prescription from "../assets/features/prescription.jpg";

// function Features() {
//   return (
//     <section
//       id="features"
//       className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20"
//     >
//       {/* Heading */}
//       <div className="text-center mb-8 sm:mb-12">
//         <p className="text-purple-500 text-sm font-medium">Features</p>
//         <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mt-2">
//           Discover Our Benefits &
//           <br className="hidden sm:block" /> Features
//         </h2>
//       </div>

//       {/* Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
//         {/* Card 1 */}
//         <div className="sm:col-span-1 lg:col-span-3 bg-white rounded-3xl p-5 sm:p-6">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//             🟣
//           </div>
//           <h3 className="font-bold text-xl sm:text-2xl mb-3">
//             Mobile Health Apps Tools for patients to track symptoms, medications
//           </h3>
//           <p className="text-gray-500 text-sm mb-4">
//             Track your health records, medications and appointments.
//           </p>
//           <img
//             src={mobileApp}
//             alt=""
//             className="w-full h-[200px] sm:h-[240px] md:h-[280px] object-cover rounded-2xl"
//           />
//         </div>

//         {/* Card 2 */}
//         <div className="sm:col-span-1 lg:col-span-3 bg-white rounded-3xl p-5 sm:p-6">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//             🟣
//           </div>
//           <h3 className="font-bold text-xl sm:text-2xl mb-3">
//             Secure Messaging Systems HIPAA-compliant platforms
//           </h3>
//           <p className="text-gray-500 text-sm mb-4">
//             Secure communication between doctors and patients.
//           </p>
//           <img
//             src={chatUI}
//             alt=""
//             className="w-full h-[200px] sm:h-[240px] md:h-[280px] object-cover rounded-2xl"
//           />
//         </div>

//         {/* Card 3 Wide */}
//         <div className="sm:col-span-2 lg:col-span-6 bg-white rounded-3xl p-5 sm:p-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
//             <div>
//               <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//                 🟣
//               </div>
//               <h3 className="font-bold text-2xl sm:text-3xl mb-3">
//                 Personal Health Dashboard & Appointment Booking System
//               </h3>
//               <p className="text-gray-500">
//                 Book appointments and manage health records.
//               </p>
//             </div>
//             <img
//               src={dashboardChart}
//               alt=""
//               className="w-full h-[180px] sm:h-[220px] object-cover rounded-2xl"
//             />
//           </div>
//         </div>

//         {/* Card 4 */}
//         <div className="sm:col-span-1 lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//             🟣
//           </div>
//           <h3 className="font-semibold text-base sm:text-lg mb-4">
//             Online Prescription Services Facilitate easy ordering
//           </h3>
//           <img
//             src={prescription}
//             alt=""
//             className="w-full h-[130px] sm:h-[140px] object-cover rounded-xl"
//           />
//         </div>

//         {/* Card 5 */}
//         <div className="sm:col-span-1 lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6">
//           <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
//             🟣
//           </div>
//           <h3 className="font-semibold text-base sm:text-lg mb-4">
//             Online global service we provide from any locality
//           </h3>
//           <div className="bg-gray-50 rounded-xl p-4 mt-4 sm:mt-6">🌍 USA</div>
//         </div>

//         {/* CTA Card */}
//         <div className="sm:col-span-2 lg:col-span-2 bg-gradient-to-br from-pink-200 to-purple-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[220px] sm:min-h-[260px]">
//           <h3 className="font-bold text-xl sm:text-2xl mb-6 sm:mb-8">
//             Explore our more amazing services
//           </h3>
//           <button className="bg-purple-500 text-white px-5 sm:px-6 py-3 rounded-full flex items-center gap-3 w-fit text-sm sm:text-base">
//             Explore More
//             <span className="bg-white text-purple-500 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center">
//               →
//             </span>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Features;

import mobileApp from "../assets/features/mobile-app-ui.png";
import chatUI from "../assets/features/chat-ui.png";
import dashboardChart from "../assets/features/dashboard-chart.jpg";
import prescription from "../assets/features/prescription.jpg";

function Features() {
  return (
    <section
      id="features"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20"
    >
      {/* Heading */}
      <div className="text-center mb-8 sm:mb-12">
        <p className="text-purple-500 text-sm font-medium">Features</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mt-2 text-gray-900 dark:text-white">
          Discover Our Benefits &
          <br className="hidden sm:block" /> Features
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
        {/* Card 1 */}
        <div className="sm:col-span-1 lg:col-span-3 bg-white rounded-3xl p-5 sm:p-6">
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
            🟣
          </div>
          <h3 className="font-bold text-xl sm:text-2xl mb-3 text-gray-800">
            Mobile Health Apps Tools for patients to track symptoms, medications
          </h3>
          <p className="text-gray-500 text-sm mb-4">
            Track your health records, medications and appointments.
          </p>
          <img
            src={mobileApp}
            alt=""
            className="w-full h-[200px] sm:h-[240px] md:h-[280px] object-cover rounded-2xl"
          />
        </div>

        {/* Card 2 */}
        <div className="sm:col-span-1 lg:col-span-3 bg-white rounded-3xl p-5 sm:p-6">
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
            🟣
          </div>
          <h3 className="font-bold text-xl sm:text-2xl mb-3 text-gray-800">
            Secure Messaging Systems HIPAA-compliant platforms
          </h3>
          <p className="text-gray-500 text-sm mb-4">
            Secure communication between doctors and patients.
          </p>
          <img
            src={chatUI}
            alt=""
            className="w-full h-[200px] sm:h-[240px] md:h-[280px] object-cover rounded-2xl"
          />
        </div>

        {/* Card 3 Wide */}
        <div className="sm:col-span-2 lg:col-span-6 bg-white rounded-3xl p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                🟣
              </div>
              <h3 className="font-bold text-2xl sm:text-3xl mb-3 text-gray-800">
                Personal Health Dashboard & Appointment Booking System
              </h3>
              <p className="text-gray-500">
                Book appointments and manage health records.
              </p>
            </div>
            <img
              src={dashboardChart}
              alt=""
              className="w-full h-[180px] sm:h-[220px] object-cover rounded-2xl"
            />
          </div>
        </div>

        {/* Card 4 */}
        <div className="sm:col-span-1 lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6">
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
            🟣
          </div>
          <h3 className="font-semibold text-base sm:text-lg mb-4 text-gray-800">
            Online Prescription Services Facilitate easy ordering
          </h3>
          <img
            src={prescription}
            alt=""
            className="w-full h-[130px] sm:h-[140px] object-cover rounded-xl"
          />
        </div>

        {/* Card 5 */}
        <div className="sm:col-span-1 lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6">
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-4">
            🟣
          </div>
          <h3 className="font-semibold text-base sm:text-lg mb-4 text-gray-800">
            Online global service we provide from any locality
          </h3>
          <div className="bg-gray-50 rounded-xl p-4 mt-4 sm:mt-6">🌍 USA</div>
        </div>

        {/* CTA Card */}
        <div className="sm:col-span-2 lg:col-span-2 bg-gradient-to-br from-pink-200 to-purple-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[220px] sm:min-h-[260px]">
          <h3 className="font-bold text-xl sm:text-2xl mb-6 sm:mb-8 text-gray-800">
            Explore our more amazing services
          </h3>
          <button className="bg-purple-500 text-white px-5 sm:px-6 py-3 rounded-full flex items-center gap-3 w-fit text-sm sm:text-base">
            Explore More
            <span className="bg-white text-purple-500 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Features;
