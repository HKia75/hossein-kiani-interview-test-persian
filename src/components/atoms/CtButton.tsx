"use client";
import Link from "next/link";
import React, { ButtonHTMLAttributes, ReactNode } from "react";
import CtLoadingIcon from "./icons/CtLoadingIcon";

export type ButtonVariant =
    | "primary"
    | "secondaryGray"
    | "secondaryWhite"
    | "transparent";
export type IconVariant = "default" | "only" | "none";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    href?: string;
    variant?: ButtonVariant;
    iconVariant?: IconVariant;
    children?: ReactNode;
    loading?: boolean;
}

// Define variants
const variantClasses: Record<ButtonVariant, string> = {
    primary: `
    bg-service-purple text-white
    hover:bg-service-purple/70 active:bg-service-purple/70
  `,
    secondaryGray: `
    bg-black-500  text-white
    hover: bg-black-500/70  active:bg-black-500/70 
  `,
    secondaryWhite: ` 
    bg-white border border-grey-100
    hover: bg-white/70  active:bg-white/70  
  `,
    transparent: `
    bg-transparent  active:outline-none
  `,
};

const iconOnlyClasses = "p-2! flex items-center justify-center";

const CtButton: React.FC<ButtonProps> = ({
    href,
    variant = "primary",
    iconVariant = "none",
    children,
    className = "",
    loading,
    disabled = false,
    ...rest
}) => {
    let baseClasses =
        "rounded-lg focus:outline-none flex items-center justify-center gap-2.5 transition-colors duration-200 py-2 px-4 cursor-pointer";

    baseClasses += ` ${variantClasses[variant]}`;
    if (iconVariant === "only") {
        baseClasses += ` ${iconOnlyClasses}`;
    }

    if (className) {
        baseClasses += ` ${className}`;
    }

    if (href && !disabled) {
        return (
            <Link href={href} className={baseClasses}>
                {children}
            </Link>
        );
    }

    return (
        <button
            className={baseClasses}
            disabled={disabled || loading}
            {...rest}
        >
            {children}

            {loading && (
                <span className="inline-flex size-6 items-center justify-center text-white">
                    <CtLoadingIcon width={24} height={24} />
                </span>
            )}
        </button>
    );
};

export default CtButton;
