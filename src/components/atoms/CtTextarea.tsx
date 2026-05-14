"use client";
import React, { type TextareaHTMLAttributes } from "react";
import { type UseFormRegisterReturn } from "react-hook-form";

interface CtTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string | React.ReactNode;
    error?: string;
    registration?: UseFormRegisterReturn;
    containerClassName?: string;
}

const CtTextarea: React.FC<CtTextareaProps> = ({
    label,
    error,
    registration,
    className = "",
    containerClassName = "",
    id,
    ...props
}) => {
    const textareaId = id || registration?.name || props.name;

    return (
        <div className={`flex flex-col ${containerClassName}`}>
            {label && (
                <label
                    htmlFor={textareaId}
                    className="typography-14-demi text-black-900 mb-1 block"
                >
                    {label}
                </label>
            )}
            <textarea
                id={textareaId}
                {...registration}
                {...props}
                className={`typography-12-medium bg-white-2 w-full rounded-2xl border p-2 focus:outline-none ${
                    error ? "border-red-500" : "border-grey-200"
                } ${className}`}
            />
            {error && (
                <span className="typography-12-medium text-red-500">
                    {error}
                </span>
            )}
        </div>
    );
};

export default CtTextarea;
