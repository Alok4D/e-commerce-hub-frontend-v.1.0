"use client";

import React, { useState } from "react";
import Link from "next/link";
import { departmentCategories, departmentTopLinks } from "./heroData";

export default function DepartmentsSidebar() {
  const [departmentsOpen, setDepartmentsOpen] = useState(true);
  const [hoveredDept, setHoveredDept] = useState<string | null>(null);

  const activeMegaMenu = departmentCategories.find(
    (d) => d.label === hoveredDept
  );

  return (
    <aside
      className="relative z-30 hidden w-[270px] shrink-0 xl:flex xl:flex-col"
      onMouseLeave={() => setHoveredDept(null)}
    >
      <div className="flex h-full flex-col bg-white">
        {/* Yellow Header */}
        <div className="flex h-[44px] shrink-0 items-center justify-between bg-[#FED700] px-5">
          <button
            type="button"
            onClick={() => setDepartmentsOpen((prev) => !prev)}
            className="cursor-pointer text-[14px] font-bold text-[#333e48]"
          >
            Departments
          </button>
          <Link
            href="/shop"
            className="text-[13px] font-bold text-[#333e48] hover:underline"
          >
            View All
          </Link>
        </div>

        {/* Department Links */}
        {departmentsOpen && (
          <ul className="flex flex-1 flex-col justify-between divide-y divide-[#ebebeb] border-x border-b border-[#ebebeb] bg-white">
            {departmentTopLinks.map((item) => (
              <li key={item.label} className="flex-1">
                <Link
                  href={item.href}
                  onMouseEnter={() => setHoveredDept(null)}
                  className="flex h-full items-center px-5 py-1.5 text-[13.5px] font-bold text-[#333e48] transition-colors hover:bg-[#f9f9f9]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {departmentCategories.map((item) => (
              <li
                key={item.label}
                className="flex-1"
                onMouseEnter={() => setHoveredDept(item.label)}
              >
                <Link
                  href={item.href}
                  className={`flex h-full items-center justify-between px-5 py-1.5 text-[13.5px] text-[#333e48] transition-colors hover:bg-[#f9f9f9] ${
                    hoveredDept === item.label ? "bg-[#f9f9f9] font-semibold" : ""
                  }`}
                >
                  <span className="truncate pr-2">{item.label}</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-[#9b9b9b]"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Mega Menu Flyout */}
      {departmentsOpen && activeMegaMenu && (
        <div
          key={activeMegaMenu.label}
          className="animate-electro-fade-in-up absolute left-full top-[44px] z-40 min-h-[472px] w-[560px] overflow-hidden border-t-2 border-[#FED700] bg-white px-8 pb-8 pt-6 shadow-[0_8px_25px_rgba(0,0,0,0.12)]"
          style={{ animationDuration: "220ms" }}
        >
          {activeMegaMenu.bgImage && (
            <img
              src={activeMegaMenu.bgImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 max-h-[340px] w-auto object-contain"
            />
          )}
          <div className="relative z-10 grid grid-cols-2 gap-8">
            {activeMegaMenu.columns.map((colGroups, colIdx) => (
              <div key={colIdx} className="space-y-5">
                {colGroups.map((group, groupIdx) => (
                  <div key={groupIdx}>
                    {group.title && (
                      <h4 className="mb-2.5 text-[14px] font-bold text-[#333e48]">
                        {group.title}
                      </h4>
                    )}
                    <ul className="space-y-1.5">
                      {group.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            className={`block text-[13.5px] text-[#4f5962] transition-colors hover:text-[#333e48] hover:underline ${
                              link.dividerTop ? "mt-2 border-t border-[#ebebeb] pt-2" : ""
                            } ${
                              link.dividerBottom ? "mb-2 border-b border-[#ebebeb] pb-2.5" : ""
                            }`}
                          >
                            <div className={link.subtext ? "font-semibold text-[#333e48]" : ""}>
                              {link.label}
                            </div>
                            {link.subtext && (
                              <div className="text-[11px] text-[#8c8c8c]">
                                {link.subtext}
                              </div>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
