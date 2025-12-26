"use client";

import Image from "next/image";
import React from "react";
import { Card, CardContent } from "./card";
import { MotionDiv, fadeUp, stagger, floating } from "@/app/components/motion";

/* Images */
import creditScore from "@/public/images/vector-7-2.svg";
import vector71 from "@/public/images/vector-7-2.svg";
import vector7 from "@/public/images/vector-6.svg";
import elbow1 from "@/public/images/elbow-2.png";
import elbow2 from "@/public/images/elbow-2.png";
import handshake from "@/public/images/computer.png";
import rocketLaunch from "@/public/images/rocket-launch.png";

const workflowCards = [
  {
    title: "Subscribe &\nGet Started",
    icon: creditScore,
    vectorSrc: vector7,
  },
  {
    title: "Start and Collaborate",
    icon: handshake,
    vectorSrc: vector71,
  },
  {
    title: "Delivery and Approval",
    icon: rocketLaunch,
    vectorSrc: vector7,
  },
];

export default function WorkflowProcessSection() {
  return (
    <MotionDiv
      className="relative w-full py-16 px-4 md:px-10"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Grid layout */}
      <div className="relative mx-auto max-w-7xl grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center">
        {workflowCards.map((card, index) => (
          <MotionDiv key={index} variants={fadeUp}>
            <div className="relative w-full max-w-[380px]">
              <Card
                className="
                  relative overflow-hidden rounded-2xl
                  bg-[#ffffff1a]
                  border border-white/10
                  shadow-[1px_1px_8px_-1px_#ea126526]
                  backdrop-blur-md
                  h-[230px]
                  flex flex-col justify-center
                "
              >
                <CardContent className="relative flex flex-col items-center justify-between h-full py-6 px-4">
                  {/* Floating Glow */}
                  <MotionDiv
                    variants={floating}
                    className="absolute top-4 w-[140px] h-[20px] rounded-full bg-white/40 blur-3xl"
                  />

                  {/* Icon */}
                  <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-[#1e1418] border border-white/10">
                    <Image src={card.icon} alt="" width={36} height={36} />
                  </div>

                  {/* Title */}
                  <h3
                    className="
                      text-center whitespace-pre-line
                      text-lg md:text-xl
                      font-semibold
                      bg-gradient-to-b from-white to-white/60
                      bg-clip-text text-transparent
                    "
                  >
                    {card.title}
                  </h3>

                  {/* Decorative vector */}
                  <Image
                    src={card.vectorSrc}
                    alt=""
                    width={360}
                    height={200}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-90"
                  />
                </CardContent>
              </Card>
            </div>
          </MotionDiv>
        ))}
      </div>

      {/* CONNECTORS – desktop only */}
      <div className="hidden lg:block pointer-events-none">
        <MotionDiv
          variants={floating}
          className="absolute top-[260px] left-[22%] w-[220px]"
        >
          <Image src={elbow1} alt="connector" />
        </MotionDiv>
        <MotionDiv
          variants={floating}
          className="absolute top-[150px] left-[52%] w-[220px]"
        >
          <Image src={elbow2} alt="connector" />
        </MotionDiv>
      </div>
    </MotionDiv>
  );
}
