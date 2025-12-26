"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { Card, CardContent } from "./card";
import { MotionDiv, fadeUp, stagger } from "@/app/components/motion";

/* Images */
import bg from "@/public/images/bg.png";
import bg1 from "@/public/images/bg-1.png";
import bg2 from "@/public/images/bg-2.png";
import bg3 from "@/public/images/bg-3.png";
import bg4 from "@/public/images/bg-4.png";
import accountTree from "@/public/images/arrow-forward.png";
import computer from "@/public/images/computer.png";
import host from "@/public/images/host.png";
import exchange from "@/public/images/exchange.png";
import financeMode from "@/public/images/arrow-forward.png";

/* ---------------- TYPES ---------------- */
type ServiceCardProps = {
  title: string;
  description: string;
  bg: StaticImageData;
  icon: StaticImageData;
  size: "lg" | "sm";
};

/* ---------------- CARD COMPONENT ---------------- */
function ServiceCard({ title, description, bg, icon, size }: ServiceCardProps) {
  return (
    <MotionDiv
      className={`relative`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <Card
        className={`
          relative overflow-hidden rounded-2xl
          border border-[#df8bab4c]
          bg-[#ea126503]
          shadow-[inset_0px_0px_8px_#ea126533]
          backdrop-blur-sm
          transition-all
          ${size === "lg" ? "min-h-[320px] md:min-h-[340px]" : "min-h-[240px]"}
        `}
      >
        <CardContent className="relative h-full p-6 flex flex-col items-center text-center">
          {/* Background */}
          <Image
            src={bg}
            alt=""
            className="absolute top-0 left-1/2 -translate-x-1/2 opacity-90 pointer-events-none"
          />

          {/* Icon */}
          <div className="relative z-10 mt-6 mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#4e4046] bg-[#1b1216]">
            <Image src={icon} alt={title} className="h-8 w-8" />
          </div>

          {/* Title */}
          <h3 className="relative z-10 text-white text-lg md:text-xl font-medium mb-3">
            {title}
          </h3>

          {/* Description */}
          <p className="relative z-10 text-sm md:text-base text-[color:var(--body-text)] max-w-md">
            {description}
          </p>
        </CardContent>
      </Card>
    </MotionDiv>
  );
}

/* ---------------- MAIN SECTION ---------------- */
export default function ServicesSection() {
  const services: ServiceCardProps[] = [
    {
      title: "Your On-Demand Development Team",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas felis quam, ornare eget augue quis.",
      bg,
      icon: accountTree,
      size: "lg",
    },
    {
      title: "Pixel-Perfect Frontends",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas felis quam.",
      bg: bg1,
      icon: computer,
      size: "lg",
    },
    {
      title: "Robust Backends",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      bg: bg2,
      icon: host,
      size: "sm",
    },
    {
      title: "Seamless Integration",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      bg: bg3,
      icon: exchange,
      size: "sm",
    },
    {
      title: "Built for Growth",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      bg: bg4,
      icon: financeMode,
      size: "sm",
    },
  ];

  return (
    <section className="w-full py-12 md:py-20 px-4">
      <h2 className="mx-auto mb-10 max-w-3xl text-center text-white text-2xl md:text-3xl lg:text-4xl font-semibold">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </h2>

      <MotionDiv
        className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </MotionDiv>
    </section>
  );
}
