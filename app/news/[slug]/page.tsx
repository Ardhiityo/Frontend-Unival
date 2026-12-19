"use client"

import Header from "../../_components/header";
import Footer from "../../_components/footer";
import {BackgroundGradient} from "../../_components/background-gradient";
import NewsDetailManagement from "./_components/news-detail-management";
import {useEffect, useState} from "react";
import {ContactItem, SocialMediaItem} from "@/app/types/general";
import {environment} from "@/app/config/environment";

export default function NewsDetailPage() {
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
            <BackgroundGradient/>
            <NewsDetailManagement/>
            <Footer
                socialMedia={socialMedia}
                contact={contact}
            />
        </>
    );
}