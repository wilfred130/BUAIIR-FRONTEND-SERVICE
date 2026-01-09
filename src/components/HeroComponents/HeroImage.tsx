import buaiir_travel from "@/assets/buaiir_travel.jpg";
import buaiir_spec from "@/assets/buaiir_spec.png";
import buaiir_iot from "@/assets/buaiir_iot.png";
import { DRONE_IMAGE_URL } from "@/data/HeroImage";
import spectroscopy from "@/assets/spectro.png";

const gridImages = [
  { src: buaiir_spec, alt: "Spectral analysis" },
  { src: spectroscopy, alt: "Spectal spectroscopy" },
  { src: DRONE_IMAGE_URL, alt: "Drone precision farming" },
  { src: buaiir_iot, alt: "AI neural network" },
  { src: DRONE_IMAGE_URL, alt: "Healthy seedling growth" },
];

export function HeroImage() {
  return (
    <div className="relative w-full lg:flex-1 flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
      {/* Decorative elements */}
      <div className="hidden sm:block absolute -top-10 -right-10 w-48 md:w-72 h-48 md:h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="hidden sm:block absolute bottom-6 right-16 w-28 md:w-36 h-28 md:h-36 bg-primary/10 rounded-full blur-2xl animate-float [animation-delay:2s]" />

      {/* Image Grid */}
      <div
        className="
          relative z-10 w-full
          max-w-sm sm:max-w-md md:max-w-md
          lg:max-w-lg xl:max-w-xl
          px-4 sm:px-0

          lg:scale-[0.88]
          xl:scale-100

          lg:max-h-[75vh]
          xl:max-h-none
        "
      >
        <div
          className="
            grid grid-cols-3
            gap-2
            sm:gap-3
            lg:gap-1.5
            xl:gap-4
          "
        >
          {/* Main large image */}
          <div className="col-span-2 row-span-3 relative group animate-fade-in opacity-0 [animation-delay:200ms]">
            <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/40 via-primary/20 to-transparent rounded-lg sm:rounded-xl blur-sm xl:blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative rounded-lg sm:rounded-xl overflow-hidden shadow-xl border border-primary/20 h-full">
              <img
                src={buaiir_travel}
                alt={gridImages[0].alt}
                className="
                  w-full h-full object-cover
                  transition-transform duration-500

                  group-hover:scale-102
                  xl:group-hover:scale-110

                  min-h-[140px]
                  md:min-h-[200px]
                  lg:min-h-[220px]
                  xl:min-h-[360px]
                "
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hero/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right column */}
          {[1, 2, 3].map((i, idx) => (
            <div
              key={i}
              className={`relative group animate-slide-in-right opacity-0 [animation-delay:${
                300 + idx * 100
              }ms]`}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-md sm:rounded-lg blur-sm xl:blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative rounded-md sm:rounded-lg overflow-hidden shadow-lg border border-primary/10 aspect-square">
                <img
                  src={gridImages[i].src}
                  alt={gridImages[i].alt}
                  className="
                    w-full h-full object-cover
                    transition-transform duration-500

                    group-hover:scale-102
                    xl:group-hover:scale-110
                  "
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hero/40 to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// import heroScientist from "@/assets/hero-scientist.jpg";
// import heroPhoneScan from "@/assets/hero-phone-scan.jpg";
// import heroDrone from "@/assets/hero-drone.jpg";
// import heroAiNetwork from "@/assets/hero-ai-network.jpg";
// import heroSeedling from "@/assets/hero-seedling.jpg";

// const gridImages = [
//   { src: heroScientist, alt: "AI-powered laboratory analysis" },
//   { src: heroPhoneScan, alt: "Mobile crop scanning" },
//   { src: heroDrone, alt: "Drone precision farming" },
//   { src: heroAiNetwork, alt: "AI neural network" },
//   { src: heroSeedling, alt: "Healthy seedling growth" },
// ];

// export function HeroImage() {
//   return (
//     <div className="relative w-full lg:flex-1 flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
//       {/* Decorative elements */}
//       <div className="hidden sm:block absolute -top-10 -right-10 w-48 md:w-72 h-48 md:h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
//       <div className="hidden sm:block absolute bottom-10 right-20 w-32 md:w-40 h-32 md:h-40 bg-primary/10 rounded-full blur-2xl animate-float [animation-delay:2s]" />

//       {/* Image Grid */}
//       <div
//         className="
//           relative z-10 w-full
//           max-w-sm sm:max-w-md md:max-w-md
//           lg:max-w-lg xl:max-w-xl
//           px-4 sm:px-0
//           lg:scale-[0.94]
//           xl:scale-100
//         "
//       >
//         <div
//           className="
//             grid grid-cols-3
//             gap-2
//             sm:gap-3
//             lg:gap-2
//             xl:gap-4
//           "
//         >
//           {/* Main large image */}
//           <div className="col-span-2 row-span-3 relative group animate-fade-in opacity-0 [animation-delay:200ms]">
//             <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/40 via-primary/20 to-transparent rounded-lg sm:rounded-xl blur-sm xl:blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <div className="relative rounded-lg sm:rounded-xl overflow-hidden shadow-xl border border-primary/20 h-full">
//               <img
//                 src={gridImages[0].src}
//                 alt={gridImages[0].alt}
//                 className="
//                   w-full h-full object-cover
//                   transition-transform duration-500
//                   group-hover:scale-105
//                   xl:group-hover:scale-110
//                   min-h-[140px]
//                   md:min-h-[200px]
//                   lg:min-h-[260px]
//                   xl:min-h-[360px]
//                 "
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-hero/60 via-transparent to-transparent" />
//             </div>
//           </div>

//           {/* Right column images */}
//           {[1, 2, 3].map((i, idx) => (
//             <div
//               key={i}
//               className={`relative group animate-slide-in-right opacity-0 [animation-delay:${
//                 300 + idx * 100
//               }ms]`}
//             >
//               <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-md sm:rounded-lg blur-sm xl:blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//               <div className="relative rounded-md sm:rounded-lg overflow-hidden shadow-lg border border-primary/10 aspect-square">
//                 <img
//                   src={gridImages[i].src}
//                   alt={gridImages[i].alt}
//                   className="
//                     w-full h-full object-cover
//                     transition-transform duration-500
//                     group-hover:scale-105
//                     xl:group-hover:scale-110
//                   "
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-hero/40 to-transparent" />
//               </div>
//             </div>
//           ))}

//           {/* Bottom row */}
//           {[4, 3, 2].map((i, idx) => (
//             <div
//               key={`bottom-${i}`}
//               className={`relative group animate-fade-up opacity-0 [animation-delay:${
//                 600 + idx * 100
//               }ms]`}
//             >
//               <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-md sm:rounded-lg blur-sm xl:blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//               <div className="relative rounded-md sm:rounded-lg overflow-hidden shadow-lg border border-primary/10 aspect-square">
//                 <img
//                   src={gridImages[i].src}
//                   alt={gridImages[i].alt}
//                   className="
//                     w-full h-full object-cover
//                     transition-transform duration-500
//                     group-hover:scale-105
//                     xl:group-hover:scale-110
//                   "
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-hero/40 to-transparent" />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// import heroScientist from "@/assets/hero-scientist.jpg";
// import heroPhoneScan from "@/assets/hero-phone-scan.jpg";
// import heroDrone from "@/assets/hero-drone.jpg";
// import heroAiNetwork from "@/assets/hero-ai-network.jpg";
// import heroSeedling from "@/assets/hero-seedling.jpg";

// const gridImages = [
//   { src: heroScientist, alt: "AI-powered laboratory analysis" },
//   { src: heroPhoneScan, alt: "Mobile crop scanning" },
//   { src: heroDrone, alt: "Drone precision farming" },
//   { src: heroAiNetwork, alt: "AI neural network" },
//   { src: heroSeedling, alt: "Healthy seedling growth" },
// ];

// export function HeroImage() {
//   return (
//     <div className="relative w-full lg:flex-1 flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
//       {/* Decorative elements - hidden on mobile for performance */}
//       <div className="hidden sm:block absolute -top-10 -right-10 w-48 md:w-72 h-48 md:h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
//       <div className="hidden sm:block absolute bottom-10 right-20 w-32 md:w-40 h-32 md:h-40 bg-primary/10 rounded-full blur-2xl animate-float [animation-delay:2s]" />

//       {/* Image Grid */}
//       <div className="relative z-10 w-full max-w-sm sm:max-w-md md:max-w-md lg:max-w-lg xl:max-w-xl px-4 sm:px-0">
//         <div className="grid grid-cols-3 gap-2 sm:gap-3">
//           {/* Main large image - spans 2 cols and 3 rows */}
//           <div className="col-span-2 row-span-3 relative group animate-fade-in opacity-0 [animation-delay:200ms]">
//             <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/40 via-primary/20 to-transparent rounded-lg sm:rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <div className="relative rounded-lg sm:rounded-xl overflow-hidden shadow-xl border border-primary/20 h-full">
//               <img
//                 src={gridImages[0].src}
//                 alt={gridImages[0].alt}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 min-h-[140px] md:min-h-[200px] lg:min-h-[360px]"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-hero/60 via-transparent to-transparent" />
//             </div>
//           </div>

//           {/* Right column - three stacked images */}
//           <div className="relative group animate-slide-in-right opacity-0 [animation-delay:300ms]">
//             <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-md sm:rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <div className="relative rounded-md sm:rounded-lg overflow-hidden shadow-lg border border-primary/10 aspect-square">
//               <img
//                 src={gridImages[1].src}
//                 alt={gridImages[1].alt}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-hero/40 to-transparent" />
//             </div>
//           </div>

//           <div className="relative group animate-slide-in-right opacity-0 [animation-delay:400ms]">
//             <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-md sm:rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <div className="relative rounded-md sm:rounded-lg overflow-hidden shadow-lg border border-primary/10 aspect-square">
//               <img
//                 src={gridImages[2].src}
//                 alt={gridImages[2].alt}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-hero/40 to-transparent" />
//             </div>
//           </div>

//           <div className="relative group animate-slide-in-right opacity-0 [animation-delay:500ms]">
//             <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-md sm:rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <div className="relative rounded-md sm:rounded-lg overflow-hidden shadow-lg border border-primary/10 aspect-square">
//               <img
//                 src={gridImages[3].src}
//                 alt={gridImages[3].alt}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-hero/40 to-transparent" />
//             </div>
//           </div>

//           {/* Bottom row - three images across */}
//           <div className="relative group animate-fade-up opacity-0 [animation-delay:600ms]">
//             <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-md sm:rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <div className="relative rounded-md sm:rounded-lg overflow-hidden shadow-lg border border-primary/10 aspect-square">
//               <img
//                 src={gridImages[4].src}
//                 alt={gridImages[4].alt}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-hero/40 to-transparent" />
//             </div>
//           </div>

//           <div className="relative group animate-fade-up opacity-0 [animation-delay:700ms]">
//             <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-md sm:rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <div className="relative rounded-md sm:rounded-lg overflow-hidden shadow-lg border border-primary/10 aspect-square">
//               <img
//                 src={gridImages[3].src}
//                 alt={gridImages[3].alt}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-hero/40 to-transparent" />
//             </div>
//           </div>

//           <div className="relative group animate-fade-up opacity-0 [animation-delay:800ms]">
//             <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-md sm:rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <div className="relative rounded-md sm:rounded-lg overflow-hidden shadow-lg border border-primary/10 aspect-square">
//               <img
//                 src={gridImages[2].src}
//                 alt={gridImages[2].alt}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-hero/40 to-transparent" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
