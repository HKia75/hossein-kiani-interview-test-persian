"use client";
import { menu } from "@/data/menuNavigation";
import CtNavLink from "../atoms/CtNavLink";

import { usePathname } from "next/navigation";

function HeaderMenu() {
    const pathname = usePathname();
    return (
        <nav className="hidden gap-2 md:visible md:flex">
            {menu.map((item, index) => (
                <CtNavLink
                    key={index}
                    href={item.href}
                    isActive={item.href == pathname}
                >
                    {item.name}
                </CtNavLink>
            ))}
        </nav>
    );
}

export default HeaderMenu;
