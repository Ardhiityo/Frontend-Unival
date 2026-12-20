"use server";

import { ActionResponse, StatisticItem } from "@/app/types/general";
import { environment } from "@/app/config/environment";

export async function getStatistics(): Promise<
    ActionResponse<StatisticItem[] | []>
> {
    const baseUrl = environment.API_URL_SERVER;

    try {
        const response = await fetch(`${baseUrl}/statistics`, { cache: "no-store" });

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
