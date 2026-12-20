"use server"

import {environment} from "@/app/config/environment";
import {AboutSectionItem, ActionResponse} from "@/app/types/general";

export async function getAboutSections(): Promise<ActionResponse<AboutSectionItem | null>> {
    const baseUrl = environment.API_URL_SERVER;
    const response = await fetch(`${baseUrl}/abouts`, {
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

