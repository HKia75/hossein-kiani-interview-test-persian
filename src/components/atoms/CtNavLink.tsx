import Link from "next/link";
import React from "react";

interface CtNavLinkProps {
    href: string;
    children: React.ReactNode;
    isActive?: boolean;
    onClick?: () => void;
}

function CtNavLink({
    href,
    children,
    isActive = false,
    onClick,
}: CtNavLinkProps) {
    return (
        <Link
            href={href}
            className={`rounded-md px-3 py-2 ${
                isActive
                    ? "text-black-900 typography-14-bold"
                    : "text-black-200 hover:text-black-500 typography-14-medium"
            }`}
            aria-current={isActive ? "page" : undefined}
            onClick={onClick} // Add this line
        >
            {children}
        </Link>
    );
}

export default CtNavLink;
