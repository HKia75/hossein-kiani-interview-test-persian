"use client";
import React, { type InputHTMLAttributes, type ReactNode } from "react";
import { type UseFormRegisterReturn } from "react-hook-form";
import CtButton from "./CtButton";

interface CtInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    registration?: UseFormRegisterReturn;
    containerClassName?: string;
    rightIcon?: ReactNode;
    onRightIconClick?: () => void;
}

const CtInput: React.FC<CtInputProps> = ({
    label,
    error,
    registration,
    className = "",
    containerClassName = "",
    id,
    rightIcon,
    onRightIconClick,
    ...props
}) => {
    const inputId = id || registration?.name || props.name;

    return (
        <div className={`flex flex-col ${containerClassName}`}>
            {label && (
                <label
                    htmlFor={inputId}
                    className="typography-14-demi text-black-900 mb-1 block"
                >
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    id={inputId}
                    {...registration}
                    {...props}
                    className={`typography-12-medium bg-white-2 w-full rounded-2xl border p-2 focus:outline-none ${
                        error ? "border-red-500" : "border-grey-200"
                    } ${rightIcon ? "pr-10" : ""} ${className}`}
                />
                {rightIcon && (
                    <CtButton
                        type="button"
                        variant="transparent"
                        iconVariant="only"
                        onClick={onRightIconClick}
                        className="absolute top-1/2 right-0 -translate-y-1/2"
                        tabIndex={-1}
                    >
                        {rightIcon}
                    </CtButton>
                )}
            </div>
            {error && (
                <span className="typography-12-medium mt-1 text-red-500">
                    {error}
                </span>
            )}
        </div>
    );
};

export default CtInput;
