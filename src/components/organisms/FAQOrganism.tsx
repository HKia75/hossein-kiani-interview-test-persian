"use client";

import React from "react";
import { Accordion } from "../molecules/AccordionI";

interface FAQItem {
    id: string | number;
    question: string;
    answer: string;
}

interface FAQSectionProps {
    faqs: FAQItem[];
    defaultOpenIndex?: number;
}

const FAQOrganism: React.FC<FAQSectionProps> = ({
    faqs,
    defaultOpenIndex = -1,
}) => {
    return (
        <section className="px-4 py-8 md:px-30 md:py-25">
            <div className="flex w-full flex-col gap-6 md:flex-row">
                <div className="w-full text-center md:mb-12 md:max-w-89.25 md:text-right">
                    <h2 className="typography-18-bold md:typography-32-bold">
                        FAQ
                    </h2>
                    <h4 className="typography-16-bold md:typography-24-bold text-black-500">
                        سوالات متداولی که از ما می‌پرسید
                    </h4>
                    <p className="typography-16-medium text-black-500 hidden text-right md:block">
                        سوالات متداولی که ممکن است نیاز شما نیز باشند در اینجا
                        پاسخ داده شده اند:{" "}
                    </p>
                </div>

                <div className="">
                    {faqs.map((faq, index) => (
                        <Accordion
                            key={faq.id}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={index === defaultOpenIndex}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};
export default FAQOrganism;
