"use client";

import { Icon } from "@iconify/react";

const HeroSection = () => {
  return (
    <section
      className="
        flex w-full flex-col items-center
        justify-center px-4 py-10
        text-center text-white
        sm:px-6
        lg:px-8
      "
    >
      <div className="mb-5 flex items-center justify-center sm:mb-6">
        <Icon
          icon="solar:stars-line-duotone"
          className="
            text-violet-300
            w-10 h-10
            sm:h-12 sm:w-12
            lg:h-14 lg:w-14
          "
        />
      </div>

      <h1
        className="
          max-w-4xl font-bold tracking-tight
          text-zinc-100

          text-3xl
          sm:text-xl
          md:text-3xl
          lg:text-6xl
        "
      >
        Midnight Tech AI
      </h1>
      <p
        className="
          mt-5 max-w-3xl leading-relaxed
          text-zinc-400

          text-sm
          sm:text-base
          md:text-lg

          px-2 sm:px-0
        "
      >
        Engineered for high-performance cognition.
        Analyze data, review complex systems,
        and accelerate your engineering workflow
        with precision.
      </p>
    </section>
  );
};

export default HeroSection;