"use client";

import React from "react";
import Image from "next/image";
import { Fade } from "react-awesome-reveal";
import heroPortfolio from "assets/images/hero/portfolioHero.png";

export default function HeroPortfolio() {
  return (
    <section className="hero sm:items-center lg:items-start sm:flex-row">
      <div className="w-full sm:w-1/2 flex flex-col px-5 mb-5 sm:mb-0 sm:px-12 sm:mt-6 lg:mt-6 xl:mt-20">
        <Fade direction="up" triggerOnce>
          <h1 className="text-6xl text-theme-blue dark:text-white font-bold leading-tight mb-5">
            Portfolio
          </h1>
        </Fade>
        <Fade direction="up" triggerOnce delay={400}>
          <p className="font-light text-xl text-gray-400 dark:text-gray-300 leading-relaxed">
            Live client work from our Jaipur studio: PlugOne for{" "}
            <a
              href="/services/ev-charging-app-development"
              className="text-theme-purple font-semibold hover:underline"
            >
              EV charging CMS &amp; app
            </a>
            , Connect Dairy and Arkis One for{" "}
            <a
              href="/services/crm-erp-development"
              className="text-theme-purple font-semibold hover:underline"
            >
              custom CRM development
            </a>
            , and more across our{" "}
            <a
              href="/services"
              className="text-theme-purple font-semibold hover:underline"
            >
              software and app development services in Jaipur
            </a>
            .
          </p>
        </Fade>
      </div>
      <div className="w-full sm:w-1/2 sm:pr-12">
        <Fade direction="up" triggerOnce>
          <div className="relative w-full aspect-[4/3]">
            <Image
              src={heroPortfolio}
              alt="Portfolio hero"
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-contain"
              priority
            />
          </div>
        </Fade>
      </div>
    </section>
  );
}
