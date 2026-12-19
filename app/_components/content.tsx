"use client"

import {BackgroundGradient} from "./background-gradient";
import {VisionMission} from "./vision-mission";
import {Faculties} from "./faculties";
import {Service} from "./service";
import Contact from "./contact";
import {Information} from "./information";
import {About} from "./about";
import {HeroSection} from "./hero-section";
import {News} from "./news";
import {ContactItem, SocialMediaItem} from "@/app/types/general";

type Props = {
    contact: ContactItem | null,
    socialMedia: SocialMediaItem[] | []
}

export default function Content(props: Props) {
    const {contact, socialMedia} = props;

    return (
        <main>
            <BackgroundGradient/>
            <HeroSection/>
            <About/>
            <VisionMission/>
            <Faculties/>
            <Service/>
            <News/>
            <Information/>
            <Contact
                socialMedia={socialMedia}
                contact={contact}
            />
        </main>
    )
}