"use server";

import {ActionResponse, StatisticItem} from "@/app/types/general";
import {environment} from "@/app/config/environment";

export async function getStatistics(): Promise<ActionResponse<StatisticItem[] | []>> {
    const baseUrl = environment.API_URL_SERVER;

    const response = await fetch(`${baseUrl}/statistics`, {
        next: {
            revalidate: 3600,
        },
    })

    if (!response.ok) {
        return {
            success: false,
            data: []
        };
    }

    const result = await response.json();

    return {
        success: true,
        data: result.data
    };
}
