import { BackgroundGradient } from "./background-gradient";
import { VisionMission } from "./vision-mission";
import { Faculties } from "./faculties";
import { Service } from "./service";
import Contact from "./contact";
import { Information } from "./information";
import { About } from "./about";
import { HeroSection } from "./hero-section";
import { News } from "./news";
import {
    AboutSectionItem,
    ContactItem,
    HeroSectionItem,
    SocialMediaItem,
    StatisticItem,
    VisionMissionItem
} from "@/app/types/general";
import StatSection from "@/app/_components/stat-section";

type Props = {
    contact: ContactItem | null,
    socialMedia: SocialMediaItem[] | [],
    statistics: StatisticItem[] | [],
    heroSection: HeroSectionItem | null,
    aboutSection: AboutSectionItem | null,
    visionMissions: VisionMissionItem | null
}

export default function Content(props: Props) {
    const {
        contact,
        socialMedia,
        statistics,
        heroSection,
        aboutSection,
        visionMissions
    } = props;

    return (
        <main>
            <BackgroundGradient />
            <HeroSection heroSection={heroSection} />
            <StatSection statistics={statistics} />
            <About aboutSection={aboutSection} />
            <VisionMission visionMissions={visionMissions} />
            <Faculties />
            <Service />
            <News />
            <Information />
            <Contact
                socialMedia={socialMedia}
                contact={contact}
            />
        </main>
    )
}