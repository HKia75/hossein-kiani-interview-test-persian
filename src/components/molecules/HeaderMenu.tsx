"use client";
import CtNavLink from "../atoms/CtNavLink";

import { usePathname } from "next/navigation";
interface MenuItem {
    name: string;
    href: string;
}

const menu: Array<MenuItem> = [
    {
        name: "خانه",
        href: "#",
    },
    {
        name: "طراحی سایت",
        href: "#",
    },
    {
        name: "کمپین‌های بازاریابی و تبلیغاتی",
        href: "/",
    },
    {
        name: "اتوماسیون و بازاریابی",
        href: "#",
    },
    {
        name: "تولید محتوا",
        href: "#",
    },
    {
        name: "سئو",
        href: "#",
    },
    {
        name: "تماس با ما",
        href: "#",
    },
];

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
