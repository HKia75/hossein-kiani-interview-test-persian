import CounselingRequestFormOrganism from "@/components/organisms/CounselingRequestFormOrganism";
import { FAQOrganism } from "@/components/organisms/FAQOrganism";
import HeroSectionOrganism from "@/components/organisms/HeroSectionOrganism";
import SliderOrganism from "@/components/organisms/SliderOrganism";

export default function Home() {
    return (
        <>
            <HeroSectionOrganism />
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
