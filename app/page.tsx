// import Image from "next/image";
// import { Button } from "./components/button";

// /* Sections */
// import HeroBannerSection from "./components/HeroBannerSection";
// import AboutUsSection from "./components/AboutUsSection";
// import ServicesSection from "./components/ServicesSection";
// import TeamSection from "./components/TeamSection";
// import WorkflowProcessSection from "./components/WorkflowProcessSection";
// import PricingPlansSection from "./components/PricingPlansSection";
// import TestimonalsSection from "./components/TestimonalsSection";
// import FrequentlyAskedQuestionsSection from "./components/FrequentlyAskedQuestionsSection";
// import SiteFooterSection from "./components/SiteFooterSection";

// /* Images */
// import union from "@/public/images/union.svg";
// import vector4 from "@/public/images/bg-vector-4.png";
// import vector6 from "@/public/images/vector-6.svg";
// import vector1 from "@/public/images/vector-5.svg";
// import vector2 from "@/public/images/vector-6.svg";
// import vector3 from "@/public/images/bg-3.png";
// import bgVector4 from "@/public/images/bg-vector-4.png";
// import img1 from "@/public/images/image.svg";
// import vector5 from "@/public/images/vector-5.svg";

// export default function Home() {
//   const navItems = [
//     { label: "About", href: "#about" },
//     { label: "Our work", href: "#work" },
//     { label: "Pricing", href: "#pricing" },
//   ];

//   return (
//     <div className="relative bg-[#121212] overflow-hidden w-full">

//       {/* ================= BACKGROUND DECOR ================= */}
//       <div className="absolute inset-0 z-0 pointer-events-none hidden md:block">

//         <div className="absolute w-[80%] h-[18%] top-[20%] left-0">
//           <Image src={vector4} alt="" fill className="object-contain" />
//         </div>

//         <div className="absolute w-[90%] h-[18%] top-[52%] left-0">
//           <Image src={vector1} alt="" fill className="object-contain" />
//         </div>

//         <div className="absolute w-[70%] h-[18%] top-[22%] right-0">
//           <Image src={vector2} alt="" fill className="object-contain" />
//         </div>

//         <div className="absolute w-[70%] h-[18%] top-[63%] right-0">
//           <Image src={vector3} alt="" fill className="object-contain" />
//         </div>

//         <div className="absolute w-[80%] h-[18%] bottom-[5%] left-0">
//           <Image src={bgVector4} alt="" fill className="object-contain" />
//         </div>

//         <div className="absolute top-[420px] left-1/2 -translate-x-1/2 w-[1100px] h-[520px]">
//           <Image src={img1} alt="" fill className="object-contain" />
//         </div>

//         <div className="absolute top-[300px] left-1/2 -translate-x-1/2 w-[1300px] h-[800px]">
//           <Image src={vector5} alt="" fill className="object-contain" />
//         </div>

//         <div className="absolute top-[300px] left-1/2 -translate-x-1/2 w-[1440px] h-[900px]">
//           <Image src={vector6} alt="" fill className="object-contain" />
//         </div>
//       </div>

//       {/* ================= HEADER ================= */}
//       <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
//         <nav className="flex items-center justify-between w-full max-w-[1100px] h-[60px] bg-[#ffffff1a] rounded-full backdrop-blur-md px-4 md:px-8">

//           {/* Logo */}
//           <div className="flex items-center gap-3">
//             <Image src={union} alt="Logo" width={24} height={40} />
//           </div>

//           {/* Desktop Nav */}
//           <div className="hidden md:flex items-center gap-10">
//             {navItems.map((item, i) => (
//               <a
//                 key={i}
//                 href={item.href}
//                 className="text-[#debcc9] hover:text-white transition"
//               >
//                 {item.label}
//               </a>
//             ))}
//           </div>

//           {/* CTA */}
//           <Button
//             variant="outline"
//             className="h-[34px] rounded-full border border-[#c50d54] text-white text-sm"
//           >
//             Contact Us
//           </Button>
//         </nav>
//       </header>

//       {/* ================= MAIN CONTENT ================= */}
//       <main className="relative z-10 pt-24">
//         <HeroBannerSection />
//         <AboutUsSection />
//         <ServicesSection />
//         <TeamSection />
//         <WorkflowProcessSection />
//         <PricingPlansSection />
//         <TestimonalsSection />
//         <FrequentlyAskedQuestionsSection />
//         <SiteFooterSection />
//       </main>
//     </div>
//   );
// }

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "./components/button";

import {
  MotionDiv,
  MotionSection,
  fadeUp,
  fadeIn,
  stagger,
  floating,
} from "./components/motion";

/* Sections */
import HeroBannerSection from "./components/HeroBannerSection";
import AboutUsSection from "./components/AboutUsSection";
import ServicesSection from "./components/ServicesSection";
import TeamSection from "./components/TeamSection";
import WorkflowProcessSection from "./components/WorkflowProcessSection";
import PricingPlansSection from "./components/PricingPlansSection";
import TestimonalsSection from "./components/TestimonalsSection";
import FrequentlyAskedQuestionsSection from "./components/FrequentlyAskedQuestionsSection";
import SiteFooterSection from "./components/SiteFooterSection";

/* Images */
import union from "@/public/images/union.svg";
import vector4 from "@/public/images/bg-vector-4.png";
import vector6 from "@/public/images/vector-6.svg";
import vector1 from "@/public/images/vector-5.svg";
import vector2 from "@/public/images/vector-6.svg";
import vector3 from "@/public/images/bg-3.png";
import bgVector4 from "@/public/images/bg-vector-4.png";
import img1 from "@/public/images/image.svg";
import vector5 from "@/public/images/vector-5.svg";

export default function Home() {
  const navItems = [
    { label: "About", href: "#about" },
    { label: "Our work", href: "#work" },
    { label: "Pricing", href: "#pricing" },
  ];

  return (
    <div className="relative bg-[#121212] overflow-hidden w-full">

      {/* ================= BACKGROUND (animated softly) ================= */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden md:block">
        {[vector4, vector1, vector2, vector3, bgVector4].map((img, i) => (
          <MotionDiv
            key={i}
            variants={floating}
            animate="animate"
            className="absolute inset-0"
          >
            <Image src={img} alt="" fill className="object-contain" />
          </MotionDiv>
        ))}

        <MotionDiv
          variants={floating}
          animate="animate"
          className="absolute top-[420px] left-1/2 -translate-x-1/2 w-[1100px] h-[520px]"
        >
          <Image src={img1} alt="" fill className="object-contain" />
        </MotionDiv>

        <MotionDiv
          variants={floating}
          animate="animate"
          className="absolute top-[300px] left-1/2 -translate-x-1/2 w-[1300px] h-[800px]"
        >
          <Image src={vector5} alt="" fill className="object-contain" />
        </MotionDiv>

        <MotionDiv
          variants={floating}
          animate="animate"
          className="absolute top-[300px] left-1/2 -translate-x-1/2 w-[1440px] h-[900px]"
        >
          <Image src={vector6} alt="" fill className="object-contain" />
        </MotionDiv>
      </div>

      {/* ================= HEADER ================= */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4"
      >
        <nav className="flex items-center justify-between w-full max-w-[1100px] h-[60px] bg-[#ffffff1a] rounded-full backdrop-blur-md px-4 md:px-8">
          <div className="flex items-center gap-3">
            <Image src={union} alt="Logo" width={24} height={40} />
          </div>

          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item, i) => (
              <motion.a
                key={i}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
                href={item.href}
                className="text-[#debcc9] hover:text-white"
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          <Button
            className="h-[34px] rounded-full border border-[#c50d54] text-white text-sm"
          >
            Contact Us
          </Button>
        </nav>
      </motion.header>

      {/* ================= PAGE CONTENT ================= */}
      <main className="relative z-10 pt-24 space-y-24">

        <MotionSection
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <HeroBannerSection />
        </MotionSection>

        <MotionSection variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <AboutUsSection />
        </MotionSection>

        <MotionSection variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <ServicesSection />
        </MotionSection>

        <MotionSection variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <TeamSection />
        </MotionSection>

        <MotionSection variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <WorkflowProcessSection />
        </MotionSection>

        <MotionSection variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <PricingPlansSection />
        </MotionSection>

        <MotionSection variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <TestimonalsSection />
        </MotionSection>

        <MotionSection variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <FrequentlyAskedQuestionsSection />
        </MotionSection>

        <MotionSection variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <SiteFooterSection />
        </MotionSection>

      </main>
    </div>
  );
}
