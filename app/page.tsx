import Footer from "./_components/footer";
import Header from "./_components/header";
import Content from "./_components/content";
import { getContact } from "@/actions/contact";
import { getSocialMedia } from "@/actions/social-media";
import { getStatistics } from "@/actions/statistic";
import { getHeroSections } from "@/actions/hero-section";
import { getAboutSections } from "@/actions/about";
import { getVisionMissions } from "@/actions/vision-missions";

export const dynamic = "force-dynamic";

export default async function Page() {
    const [
        contact,
        socialMedia,
        statistics,
        heroSection,
        aboutSection,
        visionMissions,
    ] = await Promise.all([
        getContact(),
        getSocialMedia(),
        getStatistics(),
        getHeroSections(),
        getAboutSections(),
        getVisionMissions(),
    ]);

    return (
        <>
            <Header />
            <Content
                contact={contact.data}
                socialMedia={socialMedia.data}
                statistics={statistics.data}
                heroSection={heroSection.data}
                aboutSection={aboutSection.data}
                visionMissions={visionMissions.data}
            />
            <Footer contact={contact.data} socialMedia={socialMedia.data} />
        </>
    );
}
