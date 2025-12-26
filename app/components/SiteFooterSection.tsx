"use client";

import React from "react";
import { Button } from "./button";
import { ArrowRightIcon } from "lucide-react";
import { MotionDiv, fadeUp, stagger } from "@/app/components/motion";

function SiteFooterSection() {
  const footerLinks = [
    { text: "©2025 All rights reserved" },
    { text: "Privacy Policy" },
    { text: "Terms of Use" },
  ];

  return (
    <MotionDiv
      className="w-full bg-[#ffffff1a] rounded-2xl sm:rounded-[30px] overflow-hidden backdrop-blur-[2px] backdrop-brightness-[110%] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] px-5 sm:px-10 lg:px-[50px] py-10 sm:py-14"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="flex flex-col items-center gap-8 sm:gap-10">
        {/* Heading */}
        <MotionDiv variants={fadeUp}>
          <h2 className="max-w-4xl text-center font-semibold text-white text-3xl sm:text-4xl lg:text-[55px] leading-tight lg:leading-[71.7px] tracking-normal font-['Inter',Helvetica]">
            <span className="text-white">Turning </span>
            <span className="text-[#ea1265]">Ideas</span>
            <span className="text-white"> into Seamless Solutions.</span>
          </h2>
        </MotionDiv>

        {/* Description */}
        <MotionDiv variants={fadeUp}>
          <p className="max-w-3xl text-center text-[#ffffffcc] text-sm sm:text-base leading-relaxed font-body-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec
            sollicitudin urna. Suspendisse potenti. Vestibulum vitae consequat
            velit. Phasellus laoreet odio neque, ut sodales ex interdum eu.
          </p>
        </MotionDiv>

        {/* CTA Button */}
        <MotionDiv variants={fadeUp}>
          <Button className="h-11 sm:h-12 px-6 sm:px-8 gap-4 rounded-full [background:radial-gradient(50%_50%_at_50%_50%,rgba(241,177,202,1)_0%,rgba(245,196,215,1)_60%,rgba(249,215,229,1)_100%)] hover:[background:radial-gradient(50%_50%_at_50%_50%,rgba(241,177,202,0.95)_0%,rgba(245,196,215,0.95)_60%,rgba(249,215,229,0.95)_100%)] font-['Inter',Helvetica] font-semibold text-[#121212cc] text-sm sm:text-[17px]">
            <ArrowRightIcon className="h-5 w-5 sm:h-[23.55px] sm:w-[23.55px]" />
            Let&apos;s Talk
          </Button>
        </MotionDiv>

        {/* Footer Bottom Row */}
        <MotionDiv
          variants={fadeUp}
          className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0 mt-10 sm:mt-[72px] text-[#ffffff66] text-xs sm:text-sm font-body-text"
        >
          {footerLinks.map((link, index) => (
            <div key={index} className="whitespace-nowrap">
              {link.text}
            </div>
          ))}
        </MotionDiv>
      </div>
    </MotionDiv>
  );
}

export default SiteFooterSection;
