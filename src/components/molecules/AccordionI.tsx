"use client";

import React, { useState } from "react";
import CtButton from "../atoms/CtButton";
import CtAddCircleIcon from "../atoms/icons/CtAddCircleIcon";
import CtMinusCircleIcon from "../atoms/icons/CtMinusCircleIcon";

interface AccordionItemProps {
    question: string;
    answer: string;
    isOpen?: boolean;
}

export const Accordion: React.FC<AccordionItemProps> = ({
    question,
    answer,
    isOpen = false,
}) => {
    const [isExpanded, setIsExpanded] = useState(isOpen);

    const toggleAccordion = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <div
            className="border-grey-200 mb-4 rounded-lg border bg-[#FCFCFC] px-4 py-2 md:px-6 md:py-4.5"
            onClick={toggleAccordion}
        >
            <div className="flex items-center justify-between">
                <h3 className="typography-12-bold md:typography-16-bold text-black-900">
                    {question}
                </h3>
                <CtButton
                    onClick={toggleAccordion}
                    className="p-1!"
                    variant="transparent"
                    aria-label={isExpanded ? "بستن پاسخ" : "باز کردن پاسخ"}
                >
                    {isExpanded ? (
                        <CtMinusCircleIcon width={24} height={24} />
                    ) : (
                        <CtAddCircleIcon width={24} height={24} />
                    )}
                </CtButton>
            </div>

            <div
                className={`mt-4 overflow-hidden transition-all duration-300 ease-in-out ${
                    isExpanded
                        ? "mb-4 max-h-96 opacity-100"
                        : "max-h-0 opacity-0"
                }`}
            >
                <p className="typography-12-medium md:typography-14-medium">
                    {answer}
                </p>
            </div>
        </div>
    );
};
