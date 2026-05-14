"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import CtButton from "../atoms/CtButton";
import { Suspense } from "react";
import { slidesData } from "@/data/slides";
import { motion, Variants } from "framer-motion";

function SliderOrganism() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const slideVariants: Variants = {
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.5, ease: "easeOut" },
        },
    };

    return (
        <motion.section
            className="px relative mb-15 w-full px-4 md:px-24"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            <motion.div
                className="absolute top-0 right-0 -z-10 h-60 w-full bg-linear-to-t from-[#7A3DE2] to-[#43217C]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ originX: 1 }}
            />

            <motion.h4
                className="typography-18 -bold md:typography-20-bold py-4 text-center text-white md:py-6"
                variants={slideVariants}
            >
                موانع رایج در دریافت خدمات تولید محتوا برای کسب‌وکارها
            </motion.h4>

            <Suspense
                fallback={
                    <div className="mx-auto mt-8 flex w-full min-w-20 justify-center gap-5 px-4! md:mt-0">
                        <div className="bg-grey-100/50 animate-shimmer h-56.5 w-full animate-pulse rounded-lg md:w-70.5" />
                        <div className="bg-grey-100/50 animate-shimmer hidden h-56.5 w-70.5 animate-pulse rounded-lg md:block" />
                        <div className="bg-grey-100/50 animate-shimmer hidden h-56.5 w-70.5 animate-pulse rounded-lg md:block" />
                        <div className="bg-grey-100/50 animate-shimmer hidden h-56.5 w-70.5 animate-pulse rounded-lg md:block" />
                    </div>
                }
            >
                <Swiper
                    modules={[Navigation, Autoplay]}
                    spaceBetween={24}
                    slidesPerView={1}
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        768: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                        1024: {
                            slidesPerView: 4,
                            spaceBetween: 24,
                        },
                    }}
                    dir="rtl"
                    navigation={{
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev",
                    }}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    loop={true}
                    loopPreventsSliding={false}
                    className="mt-8 w-full px-4! md:mt-0"
                >
                    {slidesData.map((slide) => (
                        <SwiperSlide
                            key={slide.id}
                            className="max-w-[230px] md:max-w-full"
                        >
                            <div
                                className={`border-grey-100 flex min-h-[198px] flex-col items-center justify-center gap-2 rounded-lg border bg-white px-4 pt-2 text-center md:min-h-56.5 md:pt-6`}
                            >
                                <div>
                                    <Image
                                        width={40}
                                        height={40}
                                        alt={`silde-icon-${slide.id}`}
                                        src={`/image/Slider Icons/${slide.icon}`}
                                    />
                                </div>
                                <h4 className="typography-12-bold">
                                    {slide.title}
                                </h4>
                                <p className="typography-12-medium">
                                    {slide.content}
                                </p>
                            </div>
                        </SwiperSlide>
                    ))}
                    <CtButton
                        iconVariant="only"
                        variant="secondaryWhite"
                        className="swiper-button-prev hidden! md:flex!"
                        aria-label="اسلاید قبلی"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M15.2001 10.49L13.2301 8.51999L10.0201 5.30999C9.34005 4.63999 8.18005 5.11999 8.18005 6.07999V12.31V17.92C8.18005 18.88 9.34005 19.36 10.0201 18.68L15.2001 13.5C16.0301 12.68 16.0301 11.32 15.2001 10.49Z"
                                fill="#515151"
                            />
                        </svg>
                    </CtButton>
                    <CtButton
                        iconVariant="only"
                        variant="secondaryWhite"
                        className="swiper-button-next hidden! md:flex!"
                        aria-label="اسلاید بعدی"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M13.98 5.31999L10.77 8.52999L8.8 10.49C7.97 11.32 7.97 12.67 8.8 13.5L13.98 18.68C14.66 19.36 15.82 18.87 15.82 17.92V12.31V6.07999C15.82 5.11999 14.66 4.63999 13.98 5.31999Z"
                                fill="#515151"
                            />
                        </svg>
                    </CtButton>
                </Swiper>
            </Suspense>
        </motion.section>
    );
}

export default SliderOrganism;
