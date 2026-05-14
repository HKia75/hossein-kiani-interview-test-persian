"use client";
import Image from "next/image";
import CtButton from "../atoms/CtButton";
import { motion, Variants } from "framer-motion";

function HeroSectionOrganism() {
    const scrollToForm = (): void => {
        const element = document.getElementById(
            "CounselingRequestFormOrganism",
        );
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    const imageVariants: Variants = {
        hidden: { opacity: 0, scale: 0.8, rotateY: -30 },
        visible: {
            opacity: 1,
            scale: 1,
            rotateY: 0,
            transition: { duration: 0.7, ease: "easeOut" },
        },
    };

    const textVariants: Variants = {
        hidden: { opacity: 0, x: 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6, ease: "easeOut", delay: 0.2 },
        },
    };

    const buttonVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut", delay: 0.5 },
        },
        hover: {
            scale: 1.05,
            transition: { duration: 0.2 },
        },
        tap: { scale: 0.95 },
    };

    return (
        <section className="flex w-full flex-col items-center bg-white px-6 py-10 md:flex-row-reverse md:px-30 md:py-8">
            <motion.div
                className="w-full"
                variants={imageVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <Image
                    className="md:max-w-172.5"
                    alt="hero-image"
                    src={"/image/Heroimage.svg"}
                    width={690}
                    height={428}
                />
            </motion.div>

            <motion.div
                className="flex w-full flex-col items-center justify-center text-center md:items-start md:text-right"
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <motion.h1
                    className="typography-24-bold text-black-900"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    کمپین‌های بازاریابی و تبلیغاتی
                </motion.h1>

                <motion.p
                    className="typography-18-demi text-black-500 mt-4 max-w-121.5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    آیا به دنبال راهی مطمئن برای دیده شدن برندتان هستید؟ مشاوره
                    رایگان ما به شما کمک می‌کند تا مسیر موفقیت را پیدا کنید.
                    همین حالا قدم اول را بردارید!
                </motion.p>

                <motion.p
                    className="typography-16-bold text-grey-900 mt-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    جهت دریافت مشاوره رایگان با شماره‌ی زیر تماس بگیرید
                </motion.p>

                <motion.div
                    variants={buttonVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    whileTap="tap"
                >
                    <CtButton className="mt-8.75" onClick={scrollToForm}>
                        دریافت مشاوره
                    </CtButton>
                </motion.div>
            </motion.div>
        </section>
    );
}

export default HeroSectionOrganism;
