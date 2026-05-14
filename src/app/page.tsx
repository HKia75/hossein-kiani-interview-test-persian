import CtButton from "@/components/atoms/CtButton";
import CounselingRequestFormOrganism from "@/components/organisms/CounselingRequestFormOrganism";
import { FAQOrganism } from "@/components/organisms/FAQOrganism";
import SliderOrganism from "@/components/organisms/SliderOrganism";
import Image from "next/image";

export default function Home() {
    return (
        <>
            <section className="flex w-full flex-col items-center bg-white px-6 py-10 md:flex-row-reverse md:px-30 md:py-8">
                <div className="w-full">
                    <Image
                        className="md:max-w-172.5"
                        alt="hero-image"
                        src={"/image/Heroimage.svg"}
                        width={690}
                        height={428}
                    />
                </div>
                <div className="flex w-full flex-col items-center justify-center text-center md:items-start md:text-right">
                    <h1 className="typography-24-bold text-black-900">
                        کمپین‌های بازاریابی و تبلیغاتی
                    </h1>
                    <p className="typography-18-demi text-black-500 mt-4 max-w-121.5">
                        آیا به دنبال راهی مطمئن برای دیده شدن برندتان هستید؟
                        مشاوره رایگان ما به شما کمک می‌کند تا مسیر موفقیت را
                        پیدا کنید. همین حالا قدم اول را بردارید!
                    </p>
                    <p className="typography-16-bold text-grey-900 mt-3">
                        جهت دریافت مشاوره رایگان با شماره‌ی زیر تماس بگیرید
                    </p>

                    <CtButton className="mt-8.75">دریافت مشاوره</CtButton>
                </div>
            </section>

            <SliderOrganism />

            <CounselingRequestFormOrganism />

            <FAQOrganism defaultOpenIndex={0} faqs={sampleFAQs} />
        </>
    );
}

const sampleFAQs = [
    {
        id: 1,
        question: "چگونه می‌توانم ثبت‌نام کنم؟",
        answer: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در .",
    },
    {
        id: 2,
        question: "چگونه می‌توانم ثبت‌نام کنم؟",
        answer: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در .",
    },
    {
        id: 3,
        question: "چگونه می‌توانم ثبت‌نام کنم؟",
        answer: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در .",
    },
    {
        id: 4,
        question: "چگونه می‌توانم ثبت‌نام کنم؟",
        answer: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در .",
    },
    {
        id: 5,
        question: "چگونه می‌توانم ثبت‌نام کنم؟",
        answer: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در .",
    },
];
