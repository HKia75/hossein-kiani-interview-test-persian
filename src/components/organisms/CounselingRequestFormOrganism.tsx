"use client";
import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import CtInput from "@/components/atoms/CtInput";
import CtTextarea from "@/components/atoms/CtTextarea";
import CtCheckboxGroup from "../molecules/CtCheckboxGroup";
import CtProfileCircleIcon from "../atoms/icons/CtProfileCircleIcon";
import CtSmsIcon from "../atoms/icons/CtSmsIcon";
import CtCallIcon from "../atoms/icons/CtCallIcon";
import CtButton from "../atoms/CtButton";

// Zod validation schema
const formSchema = z.object({
    fullName: z
        .string()
        .min(1, "نام و نام خانوادگی باید حداقل 1 کاراکتر باشد")
        .max(100, "نام و نام خانوادگی نباید بیش از 100 کاراکتر باشد"),

    email: z
        .string()
        .email("آدرس ایمیل معتبر نیست")
        .min(1, "آدرس ایمیل الزامی است"),

    phone: z
        .string()
        .regex(/^(\+98|0)?9\d{9}$/, "شماره تماس معتبر نیست (مثال: 09123456789)")
        .min(1, "شماره تماس الزامی است"),

    services: z.array(z.string()).min(1, "حداقل یک سرویس را انتخاب کنید"),

    description: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const serviceOptions = [
    { id: "seo", label: "خدمات سئو", value: "خدمات سئو" },
    { id: "webDesign", label: "طراحی وب سایت", value: "طراحی وب سایت" },
    {
        id: "automation",
        label: "اتوماسیون و بازاریابی",
        value: "اتوماسیون و بازاریابی",
    },
    {
        id: "campaigns",
        label: "کمپین‌های بازاریابی و تبلیغاتی",
        value: "کمپین‌های بازاریابی و تبلیغاتی",
    },
    {
        id: "contentCreation",
        label: "خدمات تولید محتوا",
        value: "خدمات تولید محتوا",
    },
];

const CounselingRequestFormOrganism: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
        mode: "all",
        defaultValues: {
            services: [],
            description: "",
        },
    });

    const onSubmit: SubmitHandler<FormData> = async (data: FormData) => {
        setIsLoading(true);
        setSubmitError(null);

        try {
            await new Promise<void>((resolve) => setTimeout(resolve, 2000));

            console.log("فرم ارسال شد");
            console.log("Form Data:", data);

            reset();
            alert("فرم شما با موفقیت ارسال شد");
        } catch (error) {
            console.error("Error submitting form:", error);
            setSubmitError(
                "خطایی در ارسال فرم رخ داد. لطفاً مجدداً تلاش کنید.",
            );
        } finally {
            setIsLoading(false);
        }
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onError = (errors: any) => {
        console.log("Validation errors found. Form not submitted.", errors);
        const firstError = document.querySelector(".text-red-500");
        firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    return (
        <section
            className="px-4 py-8 md:px-30 md:py-16"
            id="CounselingRequestFormOrganism"
        >
            <h2 className="typography-20-bold text-black-900 mb-6 text-center">
                فرم دریافت مشاوره
            </h2>
            <p className="typography-16-demi text-black-500 text-center">
                برای ارتقای بیزینس خود به دنبال فرصتی ناب هستید؟ فرم زیر را
                تکمیل کنید تا مشاوران ما به صورت کاملان رایگان شما را راهنمایی
                کنند.
            </p>

            {submitError && (
                <div className="mt-4 rounded-lg bg-red-50 p-4 text-center text-red-600">
                    {submitError}
                </div>
            )}

            <form
                onSubmit={handleSubmit(onSubmit, onError)}
                className="border-grey-200 mt-8 space-y-6 rounded-lg border bg-white p-4 md:p-10"
            >
                {/* Row 1: Name, Email, Phone */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <CtInput
                        label="نام و نام خانوادگی خود را وارد کنید"
                        rightIcon={
                            <CtProfileCircleIcon
                                height={24}
                                width={24}
                                stroke="#E13333"
                            />
                        }
                        placeholder="نام و نام خانوادگی"
                        error={errors.fullName?.message}
                        registration={register("fullName")}
                        disabled={isLoading}
                    />

                    <CtInput
                        label="آدرس ایمیل خود را وارد کنید"
                        rightIcon={
                            <CtSmsIcon
                                height={24}
                                width={24}
                                stroke="#E13333"
                            />
                        }
                        type="email"
                        placeholder="example@domain.com"
                        error={errors.email?.message}
                        registration={register("email")}
                        disabled={isLoading}
                    />
                    <CtInput
                        label="شماره تماس خود را وارد کنید"
                        rightIcon={
                            <CtCallIcon
                                height={24}
                                width={24}
                                stroke="#E13333"
                            />
                        }
                        type="tel"
                        placeholder="09123456789"
                        error={errors.phone?.message}
                        registration={register("phone")}
                        disabled={isLoading}
                    />
                </div>

                <div className="pt-4">
                    <CtCheckboxGroup
                        label="نوع سرویس(های) مورد نظر خود را انتخاب کنید"
                        options={serviceOptions}
                        error={errors.services?.message}
                        registration={register("services")}
                    />
                </div>

                <div className="pt-4">
                    <CtTextarea
                        label={
                            <>
                                در مورد درخواست خود برای ما بنویسید. {""}
                                <span className="mr-1 text-xs text-gray-500">
                                    (اختیاری)
                                </span>
                            </>
                        }
                        placeholder="توضیحات خود را اینجا بنویسید..."
                        registration={register("description")}
                        rows={6}
                        disabled={isLoading}
                    />
                </div>

                <div className="flex justify-center pt-4">
                    <CtButton
                        variant="secondaryGray"
                        type="submit"
                        loading={isLoading}
                        disabled={isLoading}
                        className={`min-w-[300px] rounded-2xl! ${
                            isLoading ? "cursor-not-allowed opacity-70" : ""
                        }`}
                    >
                        ثبت درخواست
                    </CtButton>
                </div>
            </form>
        </section>
    );
};

export default CounselingRequestFormOrganism;
