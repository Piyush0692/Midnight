"use client";

import { Icon } from "@iconify/react";
import HeroInput from "./HeroInput";
import Card from "./Card";

const HeroSection = () => {
  return (
    <section className="flex min-h-screen w-full flex-col items-center bg-black px-6 py-16 text-white">     
      <div className="flex flex-col items-center text-center">  
        <Icon
          icon="solar:stars-line-duotone"
          width="52"
          className="text-violet-300"
        />
        <h1 className="mt-6 text-5xl font-bold tracking-tight text-zinc-100  ">
          Midnight Tech AI
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
          Engineered for high-performance cognition.
          Analyze data, review complex systems,
          and accelerate your engineering workflow
          with precision.
        </p>
      </div>

      <div className="mt-14 w-full max-w-5xl">
        <HeroInput />
      </div>

      <div className="w-full max-w-7xl">
        <Card />
      </div>
    </section>
  );
};

export default HeroSection;