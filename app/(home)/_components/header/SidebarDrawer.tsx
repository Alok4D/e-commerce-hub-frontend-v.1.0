"use client";

import React, { useState } from "react";
import Link from "next/link";
import { sidebarSections } from "./headerData";

interface SidebarDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function SidebarDrawer({ open, onClose }: SidebarDrawerProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  return (
    <div
      className={`fixed inset-0 z-50 transition-visibility duration-500 ${
        open ? "pointer-events-auto visible" : "pointer-events-none invisible"
      }`}
      aria-hidden={!open}
    >
      {/* Transparent click-outside backdrop */}
      <div
        className={`fixed inset-0 transition-opacity duration-500 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <aside
        className={`relative z-10 flex h-full w-[290px] max-w-[85vw] flex-col bg-white shadow-[0_0_35px_rgba(0,0,0,0.12)] transition-transform duration-500 ease-out sm:w-[300px] ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-7 pb-4 pt-5">
          <Link
            href="/"
            onClick={onClose}
            className="inline-flex items-baseline text-[32px] font-extrabold leading-none tracking-[-0.04em] text-[#333e48]"
          >
            electro
            <span className="ml-0.5 inline-block h-2 w-2 rounded-full bg-[#FED700]" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Menu"
            className="cursor-pointer p-1 text-[#7c7c7c] transition-colors hover:text-[#333e48]"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 pb-6 pt-2">
          <div className="space-y-1">
            {sidebarSections.map((section) => {
              const isExpanded = expandedSection === section.title;
              return (
                <div key={section.title}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSection(isExpanded ? null : section.title)
                    }
                    className="flex w-full cursor-pointer items-center justify-between py-2 text-left text-[13.5px] font-normal text-[#333e48] transition-colors hover:text-[#0062bd]"
                  >
                    <span>{section.title}</span>
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`text-[#7c7c7c] transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <ul className="overflow-hidden pl-3">
                      {section.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            onClick={onClose}
                            className="block py-1 text-[13px] text-[#4f5962] transition-colors hover:text-[#0062bd]"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}
