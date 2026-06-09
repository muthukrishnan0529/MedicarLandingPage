// import {
//   FaGoogle,
//   FaAmazon,
//   FaSpotify,
//   FaSlack,
//   FaMicrosoft,
// } from "react-icons/fa";

// function Companies() {
//   const companies = [
//     { icon: <FaGoogle />, name: "Google" },
//     { icon: <FaMicrosoft />, name: "Microsoft" },
//     { icon: <FaAmazon />, name: "Amazon" },
//     { icon: <FaSpotify />, name: "Spotify" },
//     { icon: <FaSlack />, name: "Slack" },
//     { icon: <FaGoogle />, name: "Google" },
//     { icon: <FaMicrosoft />, name: "Microsoft" },
//     { icon: <FaAmazon />, name: "Amazon" },
//     { icon: <FaSpotify />, name: "Spotify" },
//     { icon: <FaSlack />, name: "Slack" },
//   ];

//   return (
//     <section id="trustedcompanies" className="max-w-6xl mx-auto px-6 py-20">
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold leading-tight">
//           Trusted by 100+ Global top company
//           <br />
//           connect with us
//         </h2>

//         <p className="text-gray-400 text-sm mt-4">
//           Service trusted by leading companies worldwide.
//         </p>
//       </div>

//       {/* Logo Grid */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         {companies.map((company, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-2xl py-4 px-6 flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition"
//           >
//             <span className="text-gray-500 text-lg">
//               {company.icon}
//             </span>

//             <span className="text-gray-500 font-medium text-sm">
//               {company.name}
//             </span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Companies;

// import {
//   FaGoogle,
//   FaAmazon,
//   FaSpotify,
//   FaSlack,
//   FaMicrosoft,
// } from "react-icons/fa";

// function Companies() {
//   const companies = [
//     { icon: <FaGoogle />, name: "Google" },
//     { icon: <FaMicrosoft />, name: "Microsoft" },
//     { icon: <FaAmazon />, name: "Amazon" },
//     { icon: <FaSpotify />, name: "Spotify" },
//     { icon: <FaSlack />, name: "Slack" },
//     { icon: <FaGoogle />, name: "Google" },
//     { icon: <FaMicrosoft />, name: "Microsoft" },
//     { icon: <FaAmazon />, name: "Amazon" },
//     { icon: <FaSpotify />, name: "Spotify" },
//     { icon: <FaSlack />, name: "Slack" },
//   ];

//   return (
//     <section
//       id="trustedcompanies"
//       className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20"
//     >
//       {/* Heading */}
//       <div className="text-center mb-8 sm:mb-12">
//         <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
//           Trusted by 100+ Global top company
//           <br className="hidden sm:block" /> connect with us
//         </h2>
//         <p className="text-gray-400 text-sm mt-3 sm:mt-4">
//           Service trusted by leading companies worldwide.
//         </p>
//       </div>

//       {/* Logo Grid */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
//         {companies.map((company, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-2xl py-3 sm:py-4 px-4 sm:px-6 flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition"
//           >
//             <span className="text-gray-500 text-base sm:text-lg">
//               {company.icon}
//             </span>
//             <span className="text-gray-500 font-medium text-xs sm:text-sm">
//               {company.name}
//             </span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Companies;

import {
  FaGoogle,
  FaAmazon,
  FaSpotify,
  FaSlack,
  FaMicrosoft,
} from "react-icons/fa";

function Companies() {
  const companies = [
    { icon: <FaGoogle />, name: "Google" },
    { icon: <FaMicrosoft />, name: "Microsoft" },
    { icon: <FaAmazon />, name: "Amazon" },
    { icon: <FaSpotify />, name: "Spotify" },
    { icon: <FaSlack />, name: "Slack" },
    { icon: <FaGoogle />, name: "Google" },
    { icon: <FaMicrosoft />, name: "Microsoft" },
    { icon: <FaAmazon />, name: "Amazon" },
    { icon: <FaSpotify />, name: "Spotify" },
    { icon: <FaSlack />, name: "Slack" },
  ];

  return (
    <section
      id="trustedcompanies"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20"
    >
      {/* Heading */}
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight text-gray-900 dark:text-white">
          Trusted by 100+ Global top company
          <br className="hidden sm:block" /> connect with us
        </h2>
        <p className="text-gray-400 text-sm mt-3 sm:mt-4">
          Service trusted by leading companies worldwide.
        </p>
      </div>

      {/* Logo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
        {companies.map((company, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl py-3 sm:py-4 px-4 sm:px-6 flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition"
          >
            <span className="text-gray-500 text-base sm:text-lg">
              {company.icon}
            </span>
            <span className="text-gray-500 font-medium text-xs sm:text-sm">
              {company.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Companies;
