"use client";

import React from "react";
import { Button } from "./button";
import { Badge } from "./badge";
import { MotionDiv, fadeUp, scaleIn, stagger, floating } from "@/app/components/motion";

/* Images */
import vitejs from "@/public/images/vitejs.svg";
import angular from "@/public/images/angular.svg";
import vuejs from "@/public/images/vuejs.svg";
import tailwind from "@/public/images/arrow-forward.png";
import nodejs from "@/public/images/nodejs.svg";
import html5 from "@/public/images/html5.svg";
import css3 from "@/public/images/css3.svg";
import js from "@/public/images/js.svg";

function AboutUsSection() {
  return (
    <section className="relative w-full py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* ================= LEFT CONTENT ================= */}
          <MotionDiv
            className="flex flex-col gap-8 max-w-xl"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <MotionDiv variants={fadeUp}>
              <Badge className="inline-flex w-fit items-center gap-2 px-4 py-1.5 bg-[#a9929beb] rounded-full">
                <span className="w-2.5 h-2.5 bg-[#ea1265] rounded-full" />
                <span className="text-white font-medium">About</span>
              </Badge>
            </MotionDiv>

            <MotionDiv variants={fadeUp}>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
                pretium rutrum tristique. Donec ut rhoncus purus. Cras viverra
                risus auctor tellus facilisis rhoncus. Nunc aliquet maximus massa
                at hendrerit.
              </p>
            </MotionDiv>

            <MotionDiv variants={fadeUp}>
              <Button
                className="w-fit px-6 py-2 rounded-full border border-[#c50d54] text-white"
              >
                Book a Call
              </Button>
            </MotionDiv>
          </MotionDiv>

          {/* ================= RIGHT VISUAL ================= */}
          <MotionDiv
            className="relative hidden lg:flex justify-center items-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* OUTER CIRCLE */}
            <div className="relative w-[460px] h-[460px]">
              <div className="absolute inset-0 rounded-full border border-[#87878766]" />
              <div className="absolute inset-[40px] rounded-full border border-[#87878766]" />
              <div className="absolute inset-[120px] rounded-full border border-[#87878766]" />

              {/* CENTER ICONS */}
              <MotionDiv
                className="absolute inset-[180px] flex items-center justify-center gap-2"
                variants={stagger}
              >
                <MotionDiv variants={floating}>
                  <img src={html5.src} className="w-8 h-8" alt="HTML" />
                </MotionDiv>
                <MotionDiv variants={floating} transition={{ delay: 0.1 }}>
                  <img src={css3.src} className="w-8 h-8" alt="CSS" />
                </MotionDiv>
                <MotionDiv variants={floating} transition={{ delay: 0.2 }}>
                  <img src={js.src} className="w-8 h-8" alt="JS" />
                </MotionDiv>
              </MotionDiv>

              {/* FLOATING TECH ICONS */}
              <IconBubble top="18%" left="8%" src={vuejs.src} />
              <IconBubble top="10%" right="20%" src={angular.src} />
              <IconBubble bottom="20%" left="15%" src={nodejs.src} />
              <IconBubble bottom="12%" right="25%" src={vitejs.src} />
              <IconBubble top="45%" right="5%" src={tailwind.src} small />
            </div>
          </MotionDiv>

        </div>
      </div>
    </section>
  );
}

export default AboutUsSection;

/* ---------------------------------- */
/* Helper component with floating animation */
/* ---------------------------------- */
function IconBubble({
  src,
  top,
  left,
  right,
  bottom,
  small,
}: {
  src: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  small?: boolean;
}) {
  return (
    <MotionDiv
      className={`absolute flex items-center justify-center rounded-full
        border border-[#4e4046]
        bg-[linear-gradient(180deg,rgba(37,18,25,1)_6%,rgba(23,18,20,1)_84%)]
        ${small ? "w-12 h-12" : "w-16 h-16"}`}
      style={{ top, left, right, bottom }}
      variants={floating}
      animate="animate"
      whileHover={{ scale: 1.15 }}
    >
      <img
        src={src}
        className={small ? "w-6 h-6" : "w-8 h-8"}
        alt=""
      />
    </MotionDiv>
  );
}
