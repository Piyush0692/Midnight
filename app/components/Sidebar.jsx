"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";

const sidebarData = {
  projects: [
    {
      id: 1,
      title: "Market Research",
      icon: "solar:chart-square-linear",
    },
    {
      id: 2,
      title: "Code Review",
      icon: "solar:code-linear",
    },
    {
      id: 3,
      title: "UX Audit",
      icon: "solar:lightbulb-linear",
    },
    {
      id: 4,
      title: "API Design",
      icon: "solar:widget-2-linear",
    },
    {
      id: 5,
      title: "System Architecture",
      icon: "solar:layers-linear",
    },
  ],

  history: [
    {
      id: 1,
      title: "Client Meeting",
      icon: "solar:history-linear",
    },
    {
      id: 2,
      title: "Bug Fixes",
      icon: "solar:bug-linear",
    },
    {
      id: 3,
      title: "Documentation",
      icon: "solar:document-text-linear",
    },
    {
      id: 4,
      title: "Design Sprint",
      icon: "solar:palette-round-linear",
    },
    {
      id: 5,
      title: "Brainstorming",
      icon: "solar:chat-round-dots-linear",
    },
  ],

  footer: [
    {
      id: 1,
      title: "About Us",
      icon: "solar:info-circle-linear",
    },
    {
      id: 2,
      title: "Settings",
      icon: "solar:settings-linear",
    },
  ],
};

const menuItemStyles =
  "group flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-zinc-300 transition-all duration-200 hover:bg-zinc-900 hover:text-white";

const iconStyles =
  "text-zinc-500 transition duration-200 group-hover:text-violet-400";

const SidebarItem = ({ icon, title }) => {
  return (
    <button className={menuItemStyles}>
      <Icon
        icon={icon}
        width="20"
        className={iconStyles}
      />

      <span className="text-[15px] font-medium">
        {title}
      </span>
    </button>
  );
};

const SidebarSection = ({ title, items }) => {
  return (
    <section className="space-y-4">
      
      <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
        {title}
      </h3>

      <div className="space-y-1">
        {items.map((item) => (
          <SidebarItem
            key={item.id}
            icon={item.icon}
            title={item.title}
          />
        ))}
      </div>
    </section>
  );
};

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
   
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="
            fixed left-4 top-4 z-50
            flex h-11 w-11 items-center justify-center
            rounded-xl border border-zinc-800
            bg-zinc-900 text-zinc-300
            transition-all duration-300

            hover:border-violet-500
            hover:text-white
            hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]
          "
        >
          <Icon
            icon="solar:hamburger-menu-linear"
            width="22"
          />
        </button>
      )}

      <aside
        className={`
          relative flex h-screen w-70 flex-col 
          border-r border-zinc-800
          bg-black px-6 py-8 text-white
          transition-all duration-300 

          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full absolute"
          }
        `}
      >
        
        <button
          onClick={() => setIsOpen(false)}
          className="
            absolute right-4 top-4 z-50
            flex h-10 w-10 items-center justify-center
            rounded-xl border border-zinc-800
            bg-zinc-900 text-zinc-300
            transition-all duration-300

            hover:border-violet-500
            hover:text-white
            hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]
          "
        >
          <Icon
            icon="solar:sidebar-minimalistic-linear"
            width="20"
          />
        </button>
        <div className="flex items-start gap-3">       
          <Icon
            icon="solar:rocket-2-linear"
            width="30"
            className="mt-1 text-violet-400"
          />
          <div>
            <h1 className="text-[2rem] font-bold leading-none tracking-tight">
              Midnight Tech
            </h1>

            <p className="mt-1 text-sm text-zinc-400">
              High Performance AI
            </p>
          </div>
        </div>

        <button
          className="
            mt-10 flex items-center justify-center gap-2
            rounded-xl bg-zinc-200 py-3
            text-sm font-medium text-black
            transition-all duration-200
            hover:bg-white
          "
        >
          <Icon
            icon="solar:add-circle-linear"
            width="18"
          />

          New Chat
        </button>
        <div className="mt-12 flex flex-1 flex-col">
          <div className="space-y-12">
            <SidebarSection
              title="Project Alpha"
              items={sidebarData.projects}
            />
            <SidebarSection
              title="History"
              items={sidebarData.history}
            />
          </div>
          <div className="mt-auto pt-10">
            <div className="space-y-1">
              {sidebarData.footer.map((item) => (
                <SidebarItem
                  key={item.id}
                  icon={item.icon}
                  title={item.title}
                />
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;