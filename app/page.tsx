import Footer from "./_components/footer";
import Header from "./_components/header";
import Content from "./_components/content";
import {getContact} from "@/actions/contact";
import {getSocialMedia} from "@/actions/social-media";
import {getStatistics} from "@/actions/statistic";
import {getHeroSections} from "@/actions/hero-section";
import {getAboutSections} from "@/actions/about";
import {getVisionMissions} from "@/actions/vision-missions";

export default async function Page() {
    const contact = await getContact();
    const socialMedia = await getSocialMedia();
    const statistics = await getStatistics();
    const heroSection = await getHeroSections();
    const aboutSection = await getAboutSections();
    const visionMissions = await getVisionMissions();

    return (
        <>
            <Header/>
            <Content
                contact={contact.data}
                socialMedia={socialMedia.data}
                statistics={statistics.data}
                heroSection={heroSection.data}
                aboutSection={aboutSection.data}
                visionMissions={visionMissions.data}
            />
            <Footer
                contact={contact.data}
                socialMedia={socialMedia.data}
            />
        </>
    );
}
