"use client";

import { Icon } from "@iconify/react";

const promptCards = [
  {
    id: 1,
    title: "Refactor Component",
    description:
      "Modularize large React components for scaling.",
  },
  {
    id: 2,
    title: "Optimize API",
    description:
      "Improve performance and reduce response time.",
  },
  {
    id: 3,
    title: "Fix UI Bugs",
    description:
      "Identify and resolve responsive layout issues.",
  },
  {
    id: 4,
    title: "Generate Docs",
    description:
      "Create technical documentation automatically.",
  },
];

const PromptCard = ({ title, description }) => {
  return (
    <button
      className="
        group relative w-full overflow-hidden
        rounded-2xl border border-zinc-800
        bg-zinc-900/80 p-5 text-left
        transition-all duration-300

        hover:-translate-y-1
        hover:border-violet-500
        hover:bg-zinc-900
        hover:shadow-[0_0_35px_rgba(168,85,247,0.18)]
      "
    >
      <div
        className="
          pointer-events-none absolute inset-0
          rounded-2xl border border-transparent
          opacity-0 transition-all duration-300
          group-hover:border-violet-500
          group-hover:opacity-100
        "
      />

      <div
        className="
          absolute inset-0 opacity-0
          transition-all duration-500
          group-hover:opacity-100

          bg-linear-to-br
          from-violet-500/5
          via-transparent
          to-violet-400/5
        "
      />

      <div className="relative z-10">
        <div
          className="
            mb-4 flex h-11 w-11 items-center
            justify-center rounded-xl
            bg-zinc-800 transition-all duration-300

            group-hover:bg-violet-500/10
            group-hover:scale-110
          "
        >
          <Icon
            icon="solar:widget-2-linear"
            width="20"
            className="
              text-zinc-400 transition-all duration-300
              group-hover:text-violet-400
            "
          />
        </div>

        <h3
          className="
            text-base font-semibold text-zinc-100
            transition-all duration-300
            group-hover:text-white
          "
        >
          {title}
        </h3>
        <p
          className="
            mt-3 text-sm leading-relaxed text-zinc-500
            transition-all duration-300
            group-hover:text-zinc-300
          "
        >
          {description}
        </p>
      </div>
    </button>
  );
};

const Card = () => {
  return (
    <section className="mt-10 w-full px-4 sm:px-6 lg:px-8">      
      <div className="mx-auto w-full max-w-6xl">
        <div
          className="
            grid gap-5
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {promptCards.map((card) => (
            <PromptCard
              key={card.id}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Card;