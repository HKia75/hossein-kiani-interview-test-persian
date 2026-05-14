import CounselingRequestFormOrganism from "@/components/organisms/CounselingRequestFormOrganism";
import FAQOrganism from "@/components/organisms/FAQOrganism";
import HeroSectionOrganism from "@/components/organisms/HeroSectionOrganism";
import SliderOrganism from "@/components/organisms/SliderOrganism";
import { sampleFAQs } from "@/data/sampleFAQs";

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
