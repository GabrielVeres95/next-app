"use client";

import { globalData } from "@/data/global";
import Container from "@/objects/Container";
import StickBtn from "@/objects/StickBtn";
import { useTransition } from "@/lib/transitionStore";
import { motion } from "framer-motion";

export default function Footer() {
  const { isTransitioning } = useTransition();

  const year = new Date().getFullYear();

  const variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        type: "tween",
        duration: 0.6,
        ease: "easeOut",
        delay: 0.2,
      },
    },
  };

  return (
    <Container className="cFooter" padding>
      <motion.div
        className="border-white-500 dark:border-black-800 border-t transition-all duration-250"
        variants={variants}
        initial="hidden"
        animate={isTransitioning ? "hidden" : "visible"}
      >
        <div className="flex items-center justify-between py-[1.8rem]">
          {/* Copyright */}
          <p className="font-suisse text-black-600 dark:text-white-500 text-[1.4rem] uppercase leading-1 tracking-[-0.025rem] transition-colors duration-250">
            © {year} {globalData.footer.copyright}
          </p>

          {/* Socials */}
          <div className="flex items-center gap-[2.8rem]">
            {globalData.header.socials.map((item) => {
              return (
                <StickBtn
                  className=""
                  key={item._key}
                  href={item.src}
                  target={item.target}
                  label={item.label}
                  variant="secondary"
                />
              );
            })}
          </div>
        </div>
      </motion.div>
    </Container>
  );
}
