"use client";

import { authClient } from "@/lib/auth-client";
import { Avatar } from "@heroui/react";

const ProfileInfo = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  if (!user) return null;

  return (
    <div className="mt-8 w-full w-full rounded-2xl border border-[#29483C] bg-[#29483C] dark:border-gray-700 dark:bg-gray-900 p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-white">My Profile</h2>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Avatar className="h-24 w-24 shrink-0 rounded-2xl border-4 border-white">
          <Avatar.Image src={user.image || ""} alt={user.name || "User"} />
          <Avatar.Fallback className="rounded-xl bg-white text-3xl font-semibold text-[#29483C]">
            {user.name?.charAt(0).toUpperCase() || "U"}
          </Avatar.Fallback>
        </Avatar>

        <div>
          <h2 className="text-xl font-bold text-white">{user.name}</h2>
          <p className="mt-1 text-sm text-white/70">{user.email}</p>
        </div>
      </div>

      <div className="mt-7 border-t border-white/20 pt-5">
        <h3 className="mb-4 text-sm font-semibold text-white">
          Account Information
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-white/10 p-4">
            <p className="text-xs text-white/60">Full Name</p>
            <p className="mt-1 font-medium text-white">
              {user.name || "Not provided"}
            </p>
          </div>

          <div className="rounded-xl bg-white/10 p-4">
            <p className="text-xs text-white/60">Email Address</p>
            <p className="mt-1 break-all font-medium text-white">
              {user.email}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfo;
