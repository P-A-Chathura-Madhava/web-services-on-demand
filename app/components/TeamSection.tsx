"use client";

import React from "react";
import { MotionDiv, fadeUp, stagger } from "@/app/components/motion";

function TeamSection() {
  return (
    <MotionDiv
      className="w-full flex flex-col items-center gap-6 md:gap-8 py-12 md:py-20 px-4"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <MotionDiv variants={fadeUp}>
        <h2
          className="
            max-w-5xl
            text-center
            font-semibold
            text-white
            text-2xl
            sm:text-3xl
            md:text-4xl
            lg:text-[50px]
            leading-tight
            tracking-normal
          "
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </h2>
      </MotionDiv>

      <MotionDiv variants={fadeUp}>
        <p
          className="
            max-w-xl
            text-center
            text-sm
            sm:text-base
            md:text-lg
            text-[#ffffffcc]
            leading-relaxed
          "
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec
          sollicitudin urna. Suspendisse potenti. Vestibulum vitae consequat
          velit. Phasellus laoreet odio neque, ut sodales ex interdum eu.
        </p>
      </MotionDiv>
    </MotionDiv>
  );
}

export default TeamSection;
