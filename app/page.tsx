"use client";

import Footer from "./_components/footer";
import Header from "./_components/header";
import Content from "./_components/content";
import {useEffect, useState} from "react";
import {environment} from "@/app/config/environment";
import {ContactItem, SocialMediaItem} from "@/app/types/general";

export default function Page() {
    const baseUrl = environment.API_URL;
    const [contact, setContact] =
        useState<ContactItem | null>(null);
    const [socialMedia, setSocialMedia] =
        useState<SocialMediaItem[] | []>([]);

    useEffect(() => {
        async function fetchContact() {
            const response = await fetch(`${baseUrl}/contacts`);
            if (response.ok) {
                const result = await response.json();
                const contact = result.data;
                setContact(contact);
            }
        }

        async function fetchSocialMedia() {
            const response = await fetch(`${baseUrl}/social-media`);
            if (response.ok) {
                const result = await response.json();
                const socialMedia = result.data;
                setSocialMedia(socialMedia);
            }
        }

        fetchContact();
        fetchSocialMedia();
    }, [baseUrl]);

    return (
        <>
            <Header/>
            <Content
                contact={contact}
                socialMedia={socialMedia}
            />
            <Footer
                contact={contact}
                socialMedia={socialMedia}
            />
        </>
    );
}
