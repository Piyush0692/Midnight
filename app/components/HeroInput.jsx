"use client";

import { Icon } from "@iconify/react";

const HeroInput = () => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8">
      
      {/* Container */}
      <div
        className="
          mx-auto w-full max-w-5xl
          overflow-hidden rounded-3xl
          border border-zinc-800
          bg-zinc-950 shadow-2xl
        "
      >
        {/* Textarea */}
        <textarea
          placeholder="Message Midnight Tech AI..."
          className="
            min-h-45 w-full resize-none
            bg-transparent px-4 py-4
            text-sm text-zinc-200 outline-none
            placeholder:text-zinc-600

            sm:min-h-55
            sm:px-5 sm:py-5

            md:min-h-65
            md:px-6

            lg:text-base
          "
        />

        {/* Bottom Actions */}
        <div
          className="
            flex items-center justify-between
            border-t border-zinc-800
            px-3 py-3

            sm:px-2
          "
        >
          {/* Left Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {[
              "solar:paperclip-linear",
              "solar:gallery-linear",
              "solar:microphone-3-linear",
            ].map((icon, index) => (
              <button
                key={index}
                className="
                  rounded-lg p-2 text-zinc-500
                  transition-all duration-200
                  hover:bg-zinc-900
                  hover:text-zinc-300
                "
              >
                <Icon
                  icon={icon}
                  className="
                    h-4.5 w-4.5
                    sm:h-5 sm:w-5
                  "
                />
              </button>
            ))}
          </div>

          {/* Send Button */}
          <button
            className="
              flex h-9 w-9 items-center justify-center
              rounded-full bg-zinc-700
              transition-all duration-300

              hover:scale-105
              hover:bg-violet-500
              hover:shadow-[0_0_20px_rgba(168,85,247,0.35)]
            "
          >
            <Icon
              icon="solar:arrow-up-linear"
              className="h-4 w-4 text-white"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroInput;