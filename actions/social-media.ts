"use server";

import { ActionResponse, SocialMediaItem } from "@/app/types/general";
import { environment } from "@/app/config/environment";

export async function getSocialMedia(): Promise<
    ActionResponse<SocialMediaItem[] | []>
> {
    const baseUrl = environment.API_URL_SERVER;

    try {
        const response = await fetch(`${baseUrl}/social-media`, {
            cache: "no-store",
        });

        if (!response.ok) {
            return {
                success: false,
                data: [],
            };
        }

        const result = await response.json();

        return {
            success: true,
            data: result.data,
        };
    } catch {
        return {
            success: false,
            data: [],
        };
    }
}
