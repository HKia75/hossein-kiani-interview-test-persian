import Link from "next/link";
import React from "react";

interface CtNavLinkProps {
    href: string;
    children: React.ReactNode;
    isActive?: boolean;
}

function CtNavLink({ href, children, isActive = false }: CtNavLinkProps) {
    return (
        <Link
            href={href}
            className={`rounded-md px-3 py-2 ${
                isActive
                    ? "text-black-900 typography-14-bold"
                    : "text-black-200 hover:text-black-500 typography-14-medium"
            }`}
            aria-current={isActive ? "page" : undefined}
        >
            {children}
        </Link>
    );
}

export default CtNavLink;
