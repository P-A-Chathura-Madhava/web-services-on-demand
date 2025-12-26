"use client";

import React from "react";
import { Badge } from "./badge";
import { Card, CardContent } from "./card";
import { Button } from "./button";
import { MotionDiv, fadeUp, stagger, floating } from "@/app/components/motion";

const pricingPlans = [
  {
    name: "Launch",
    price: "$3,995",
    period: "/Month",
    features: [
      { text: "One request", highlight: "One request", suffix: " at a time", icon: "/group-4.png" },
      { text: "Unlimited revisions", icon: "/group-4-1.png" },
      { text: "2-3 day", highlight: "2-3 day", suffix: " turnaround", icon: "/group-4-2.png" },
      { text: "Priority support via task manager", icon: "/group-4-3.png" },
      { text: "Weekly meetings", icon: "/group-4-4.png" },
      { text: "Dedicated PM", icon: "/group-4-5.png" },
      { text: "Pause or cancel anytime", icon: "/group-4-6.png" },
    ],
    buttonVariant: "secondary" as const,
    buttonText: "Select plan",
  },
  {
    name: "Grow",
    price: "$6,995",
    period: "/Month",
    features: [
      { text: "Two requests", highlight: "Two requests", suffix: " at a time", icon: "/group-4-12.png" },
      { text: "Unlimited revisions", icon: "/group-4-13.png" },
      { text: "1-2 day", highlight: "1-2 day", suffix: " turnaround", icon: "/group-4-14.png" },
      { text: "Priority support via task manager", icon: "/group-4-15.png" },
      { text: "Weekly meetings", icon: "/group-4-16.png" },
      { text: "Dedicated PM", icon: "/group-4-17.png" },
      { text: "Pause or cancel anytime", icon: "/group-4-18.png" },
    ],
    buttonVariant: "default" as const,
    buttonText: "Select plan",
    recommended: true,
  },
  {
    name: "Scale",
    price: "Custom",
    period: "/Month",
    features: [
      { text: "Fixed scope", highlight: "Fixed scope", suffix: " of work", icon: "/group-4-7.png" },
      { text: "Delivered in milestones", icon: "/group-4-8.png" },
      { text: "More flexibility", icon: "/group-4-9.png" },
      { text: "More than engineering", icon: "/group-4-10.png" },
      { text: "For early-stage startups & SMEs", icon: "/group-4-11.png" },
    ],
    buttonVariant: "secondary" as const,
    buttonText: "Select plan",
  },
];

export default function PricingPlansSection() {
  const [billingPeriod, setBillingPeriod] = React.useState<"monthly" | "annually">("monthly");

  return (
    <MotionDiv
      className="w-full py-16 px-4 sm:px-6 lg:px-12"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* HEADER */}
      <MotionDiv
        className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto mb-14"
        variants={fadeUp}
      >
        <h2 className="text-white font-semibold text-2xl sm:text-3xl lg:text-[50px] leading-tight">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </h2>
        <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec
          sollicitudin urna. Suspendisse potenti. Vestibulum vitae consequat
          velit.
        </p>
      </MotionDiv>

      {/* TOGGLE */}
      <MotionDiv className="flex justify-center mb-14" variants={fadeUp}>
        <div className="relative h-10 w-[180px] rounded-full bg-white/10 backdrop-blur-md shadow-inner">
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={`absolute top-[5px] left-[5px] h-[30px] w-[85px] rounded-full transition ${
              billingPeriod === "monthly" ? "bg-white" : "bg-transparent"
            }`}
          />
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={`absolute left-6 top-1/2 -translate-y-1/2 text-xs font-medium ${
              billingPeriod === "monthly" ? "text-black" : "text-white/70"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod("annually")}
            className={`absolute right-6 top-1/2 -translate-y-1/2 text-xs font-medium ${
              billingPeriod === "annually" ? "text-black" : "text-white/70"
            }`}
          >
            Annually
          </button>
        </div>
      </MotionDiv>

      {/* PRICING GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {pricingPlans.map((plan) => (
          <MotionDiv
            key={plan.name}
            variants={fadeUp}
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer"
          >
            <Card className="relative flex flex-col bg-white/10 rounded-3xl backdrop-blur-md shadow-lg border border-white/10">
              {plan.recommended && (
                <MotionDiv variants={floating} className="absolute top-4 right-4">
                  <Badge className="bg-[#eaa3be78] text-white px-3 py-1 rounded-full text-sm">
                    ⭐ Recommended
                  </Badge>
                </MotionDiv>
              )}

              <CardContent className="flex flex-col p-6">
                {/* Title */}
                <h3 className="text-white text-xl font-medium mb-4">{plan.name}</h3>

                {/* Price */}
                <div className="flex items-end gap-2 mb-6">
                  <span className="text-4xl font-semibold text-white">{plan.price}</span>
                  <span className="text-white/60 text-sm">{plan.period}</span>
                </div>

                {/* CTA */}
                <Button
                  className={`w-full h-11 rounded-xl mb-8 ${
                    plan.buttonVariant === "default"
                      ? "bg-white text-[#840a39] hover:bg-white/90"
                      : "bg-[#693348] text-white hover:bg-[#693348]/90"
                  }`}
                >
                  {plan.buttonText}
                </Button>

                {/* Features */}
                <ul className="flex flex-col gap-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <img src={feature.icon} alt="" className="w-4 h-4 mt-1" />
                      <span className="text-sm text-white/80 leading-relaxed">
                        {feature.highlight ? (
                          <>
                            <span className="text-[#ea1265] font-medium">{feature.highlight}</span>
                            <span>{feature.suffix}</span>
                          </>
                        ) : (
                          feature.text
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </MotionDiv>
        ))}
      </div>
    </MotionDiv>
  );
}
