"use client";

import React from "react";
import { Card, CardContent } from "./card";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { MotionDiv, fadeUp, stagger } from "@/app/components/motion";

const testimonials = [
  {
    id: 1,
    name: "Elon Musk",
    title: "CEO, Tesla",
    image: "/image-1-5.png",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
  {
    id: 2,
    name: "Elon Musk",
    title: "CEO, Tesla",
    image: "/image-1-5.png",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
  {
    id: 3,
    name: "Elon Musk",
    title: "CEO, Tesla",
    image: "/image-1-5.png",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
  {
    id: 4,
    name: "Elon Musk",
    title: "CEO, Tesla",
    image: "/image-1-5.png",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
  {
    id: 5,
    name: "Elon Musk",
    title: "CEO, Tesla",
    image: "/image-1-5.png",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
  {
    id: 6,
    name: "Elon Musk",
    title: "CEO, Tesla",
    image: "/image-1-5.png",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
];

function TestimonalsSection() {
  return (
    <MotionDiv
      className="w-full py-12 sm:py-16 lg:py-24 px-4"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <MotionDiv
          className="text-center mb-10 sm:mb-14 lg:mb-[105px]"
          variants={fadeUp}
        >
          <h2 className="font-semibold text-white text-3xl sm:text-4xl lg:text-[50px] leading-tight">
            Lorem ipsum dolor sit amet
          </h2>
        </MotionDiv>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {testimonials.map((testimonial) => (
            <MotionDiv
              key={testimonial.id}
              variants={fadeUp}
              whileHover={{ scale: 1.03 }}
              className="cursor-pointer"
            >
              <Card className="flex flex-col bg-[#00000000] rounded-[20px] border border-[#840a3999] backdrop-blur-[2px] backdrop-brightness-[110%] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] transition-transform duration-300 hover:-translate-y-1">
                <CardContent className="p-5 sm:p-6 flex flex-col gap-5">
                  {/* Header */}
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12 sm:w-[53px] sm:h-[53px]">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} className="object-cover" />
                      <AvatarFallback>EM</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm sm:text-base text-[#ffffffcc] font-body-text">{testimonial.name}</span>
                      <span className="text-xs text-[#ffffff99]">{testimonial.title}</span>
                    </div>
                  </div>

                  {/* Text */}
                  <p className="text-sm sm:text-base text-[#ffffffcc] leading-relaxed font-body-text">
                    {testimonial.text}
                  </p>
                </CardContent>
              </Card>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionDiv>
  );
}

export default TestimonalsSection;
