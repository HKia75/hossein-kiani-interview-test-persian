"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CtNavLink from "../atoms/CtNavLink";
import { menu } from "@/data/menuNavigation";

function HeaderMenuMobile() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex h-10 w-10 flex-col items-center justify-center space-y-1.5 focus:outline-none md:hidden"
                aria-label="Menu"
            >
                <span
                    className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
                        isMenuOpen ? "translate-y-2 rotate-45" : ""
                    }`}
                ></span>
                <span
                    className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
                        isMenuOpen ? "opacity-0" : ""
                    }`}
                ></span>
                <span
                    className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
                        isMenuOpen ? "-translate-y-2 -rotate-45" : ""
                    }`}
                ></span>
            </button>

            {/* Mobile Navigation */}
            <div
                className={`fixed top-0 right-0 z-50 h-full w-64 transform bg-white shadow-lg transition-transform duration-300 md:hidden ${
                    isMenuOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="flex flex-col gap-2 p-4 pt-20">
                    {menu.map((item, index) => (
                        <CtNavLink
                            key={index}
                            href={item.href}
                            isActive={item.href == pathname}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.name}
                        </CtNavLink>
                    ))}
                </div>
            </div>

            <div
                className={`bg-opacity-50 fixed inset-0 z-40 bg-black transition-all duration-300 md:hidden ${
                    isMenuOpen ? "visible opacity-100" : "invisible opacity-0"
                }`}
                onClick={() => setIsMenuOpen(false)}
            />
        </>
    );
}

export default HeaderMenuMobile;
