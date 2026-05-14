"use client";
import React from "react";
import { type UseFormRegisterReturn } from "react-hook-form";

interface CheckboxOption {
    id: string;
    label: string;
    value: string;
}

interface CtCheckboxGroupProps {
    label: string;
    options: CheckboxOption[];
    error?: string;
    registration?: UseFormRegisterReturn;
}

const CtCheckboxGroup: React.FC<CtCheckboxGroupProps> = ({
    label,
    options,
    error,
    registration,
}) => {
    return (
        <div>
            <label className="typography-14-demi text-black-900 mb-1 block">
                {label}
            </label>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
                {options.map((option) => (
                    <div
                        key={option.id}
                        className="border-grey-200 flex items-center rounded-2xl border bg-[#FCFCFC] px-4 py-2"
                    >
                        <input
                            type="checkbox"
                            id={option.id}
                            value={option.value}
                            {...registration}
                            className="border-grey-200 h-6 w-6 rounded border bg-[#ECECEC]"
                        />
                        <label
                            htmlFor={option.id}
                            className="typography-12-bold text-black-500 mr-2"
                        >
                            {option.label}
                        </label>
                    </div>
                ))}
            </div>
            {error && (
                <span className="typography-12-medium mt-1 block text-red-500">
                    {error}
                </span>
            )}
        </div>
    );
};

export default CtCheckboxGroup;
