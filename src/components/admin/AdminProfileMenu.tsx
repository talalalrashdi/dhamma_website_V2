"use client";

import {
  ChevronDown,
  CircleUserRound,
  LogOut,
  Settings2,
} from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";

import { Link } from "@/i18n/navigation";
import { type ManagedAdminUser } from "@/lib/cms-types";

type AdminProfileMenuProps = {
  isLoggingOut?: boolean;
  onLogout: () => void;
  user: ManagedAdminUser;
};

export function AdminProfileMenu({
  isLoggingOut = false,
  onLogout,
  user,
}: AdminProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const toggleMenu = (event: ReactMouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsOpen((current) => !current);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        className="flex items-center gap-3 rounded-full border border-black/6 bg-white px-3 py-2.5 transition hover:border-[#17181b]"
        onClick={toggleMenu}
        type="button"
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#eef1f5] text-[#17181b]">
          <CircleUserRound size={18} />
        </span>
        <div className="text-start leading-tight">
          <p className="text-sm font-black text-[#17181b]">{user.name}</p>
          <p className="mt-1 text-xs text-[#8a8f98]">{user.email}</p>
        </div>
        <ChevronDown
          className={`text-[#8a8f98] transition ${isOpen ? "rotate-180" : ""}`}
          size={15}
        />
      </button>

      {isOpen ? (
        <div className="absolute end-0 top-[calc(100%+0.85rem)] z-30 min-w-[16rem] rounded-[1.4rem] border border-black/6 bg-white p-2 shadow-[0_24px_50px_rgba(15,23,42,0.12)]">
          <Link
            className="flex items-center gap-3 rounded-[1rem] px-3 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4 hover:text-[#17181b]"
            href={`/admin/users?email=${encodeURIComponent(user.email)}`}
            onClick={() => setIsOpen(false)}
          >
            <Settings2 size={16} />
            تعديل الملف الشخصي
          </Link>
          <button
            className="flex w-full items-center gap-3 rounded-[1rem] px-3 py-3 text-sm font-semibold text-[#8f5752] transition hover:bg-[#C27068]/8"
            disabled={isLoggingOut}
            onClick={() => {
              setIsOpen(false);
              onLogout();
            }}
            type="button"
          >
            <LogOut size={16} />
            {isLoggingOut ? "جارٍ الخروج..." : "تسجيل الخروج"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
