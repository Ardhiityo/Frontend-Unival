"use server"

import {environment} from "@/app/config/environment";
import {ActionResponse, HeroSectionItem} from "@/app/types/general";

export async function getHeroSections(): Promise<ActionResponse<HeroSectionItem | null>> {
    const baseUrl = environment.API_URL_SERVER;
    const response = await fetch(`${baseUrl}/hero-sections`, {
        next: {
            revalidate: 3600,
        },
    });

    if (!response.ok) {
        return {
            success: false,
            data: null
        };
    }

    const result = await response.json();

    return {
        success: true,
        data: result.data
    };
}

