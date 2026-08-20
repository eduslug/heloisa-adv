"use client";

import Link from "next/link";
import { useState } from "react";
import type { PropsWithChildren } from 'react';
import { IconType } from "react-icons";

type LawButtonProps = PropsWithChildren<{
  variant: 'outline' | 'solid';
  size: 'sm' | 'md' | 'lg';
  icon: IconType;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}>;

const menuItems = [
  { name: "Home", href: "/" },
  { name: "Sobre", href: "/sobre" },
  { name: "Serviços", href: "/servicos" },
  { name: "Informativos", href: "/informativos" },
  { name: "Contato", href: "/contato" },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("/");

  return (
    <div className="flex items-center gap-1 sm:gap-2 md:gap-3 lg:gap-4">
      {menuItems.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          onClick={() => setActiveTab(item.href)}
          style={{ color: 'white' }} // Força a cor branca via inline style
          className={`nav-link px-3 py-1.5 font-medium rounded-md transition-all shadow-md ${
            activeTab === item.href
              ? 'bg-white! text-[#630339]! hover:bg-gray-100'  // Força cores com !important
              : 'bg-white/10! text-white! hover:bg-white/20'    // Força cores com !important
          }`}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}