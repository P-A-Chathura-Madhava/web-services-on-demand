"use client";

import { ArrowRightIcon } from "lucide-react";
import { Button } from "./button";
import { motion } from "framer-motion";
import {
  fadeUp,
  fadeIn,
  stagger,
  scaleIn,
} from "@/app/components/motion";

function HeroBannerSection() {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full flex flex-col items-center px-4 pt-24 pb-16 text-center"
    >
      {/* Heading */}
      <motion.h1
        variants={fadeUp}
        className="
          max-w-[920px]
          font-semibold
          text-white
          tracking-tight
          leading-tight
          text-[36px]
          sm:text-[44px]
          md:text-[56px]
          lg:text-[72px]
          xl:text-[80px]
          mb-4
        "
      >
        <span>Your Remote </span>
        <motion.span
          className="text-[#ea1265] inline-block"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          Dev
        </motion.span>
        <span>
          {" "}
          Team,
          <br className="hidden sm:block" /> On Demand
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        variants={fadeUp}
        className="
          max-w-[660px]
          text-[#cfcfcf]
          text-base
          sm:text-lg
          md:text-xl
          lg:text-[25px]
          leading-relaxed
          mb-10
        "
      >
        Launch your product faster with top-tier <br className="hidden sm:block" />
        developers, ready when you are.
      </motion.p>

      {/* CTA Button */}
      <motion.div
        variants={scaleIn}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
      >
        <Button
          className="
            group
            flex items-center gap-3
            h-12 sm:h-14
            px-6 sm:px-8
            rounded-full
            bg-[radial-gradient(50%_50%_at_50%_50%,rgba(241,177,202,1)_0%,rgba(245,196,215,1)_60%,rgba(249,215,229,1)_100%)]
            hover:bg-[radial-gradient(50%_50%_at_50%_50%,rgba(241,177,202,0.9)_0%,rgba(245,196,215,0.9)_60%,rgba(249,215,229,0.9)_100%)]
            border-0
            shadow-none
            transition-all
          "
        >
          <motion.span
            className="flex items-center gap-3"
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ArrowRightIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="font-semibold text-[#121212cc] text-sm sm:text-base">
              Let&apos;s Talk
            </span>
          </motion.span>
        </Button>
      </motion.div>
    </motion.section>
  );
}

export default HeroBannerSection;
