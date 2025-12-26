"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";
import { MotionDiv, fadeUp, stagger } from "@/app/components/motion";

const faqItems = [
  {
    id: "item-1",
    question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
  {
    id: "item-2",
    question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
  {
    id: "item-3",
    question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
  {
    id: "item-4",
    question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
  {
    id: "item-5",
    question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec sollicitudin urna. Suspendisse potenti.",
  },
];

function FrequentlyAskedQuestionsSection() {
  return (
    <MotionDiv
      className="relative w-full px-4 py-12 sm:py-16 lg:py-24"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Heading */}
      <MotionDiv variants={fadeUp} className="max-w-4xl mx-auto text-center">
        <h2 className="font-semibold text-white text-3xl sm:text-4xl lg:text-[50px] leading-tight tracking-normal">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </h2>

        <p className="mt-6 sm:mt-8 text-[#ffffffcc] text-sm sm:text-base leading-relaxed font-body-text max-w-xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec
          sollicitudin urna. Suspendisse potenti. Vestibulum vitae consequat
        </p>
      </MotionDiv>

      {/* Accordion */}
      <MotionDiv className="max-w-3xl mx-auto w-full mt-12 sm:mt-16 lg:mt-[100px]" variants={fadeUp}>
        <Accordion type="single" collapsible className="flex flex-col gap-4 sm:gap-6">
          {faqItems.map((item) => (
            <MotionDiv key={item.id} variants={fadeUp}>
              <AccordionItem
                value={item.id}
                className="
                  bg-[#ffffff1a]
                  rounded-2xl
                  overflow-hidden
                  border border-[#1118270d]
                  backdrop-blur-[2px]
                  backdrop-brightness-[110%]
                  shadow-[inset_0px_0px_8px_2px_#ea12650d,inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]
                "
              >
                <AccordionTrigger
                  className="
                    flex w-full items-center gap-4
                    px-4 sm:px-6
                    py-4 sm:py-5
                    hover:no-underline
                    [&[data-state=open]>svg]:rotate-180
                  "
                >
                  <span className="flex-1 text-left font-medium text-[#ffffffcc] text-base sm:text-lg leading-snug">
                    {item.question}
                  </span>
                </AccordionTrigger>

                <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                  <p className="text-sm sm:text-base text-[#ffffffcc] leading-relaxed">
                    {item.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            </MotionDiv>
          ))}
        </Accordion>
      </MotionDiv>
    </MotionDiv>
  );
}

export default FrequentlyAskedQuestionsSection;
