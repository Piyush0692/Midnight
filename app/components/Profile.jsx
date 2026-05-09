"use client";

import { Icon } from "@iconify/react";

const Profile = () => {
  return (
    <button
      className="
        group relative flex h-14 w-14 items-center
        justify-center overflow-hidden rounded-full
        border border-zinc-700 bg-zinc-200
        transition-all duration-300
        hover:scale-105
        hover:border-violet-500
        hover:shadow-[0_0_25px_rgba(168,85,247,0.25)]
      "
    >
      {/* Glow Ring */}
      <div
        className="
          absolute inset-0 rounded-full
          border border-transparent
          transition-all duration-300
          group-hover:border-violet-500
        "
      />

      {/* User Icon */}
      <Icon
        icon="solar:user-bold"
        width="24"
        className="
          text-zinc-700 transition-all duration-300
          group-hover:text-violet-500
        "
      />
    </button>
  );
};

export default Profile;