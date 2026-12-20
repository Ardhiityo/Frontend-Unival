"use server";

import { environment } from "@/app/config/environment";
import { ActionResponse, Mission, VisionMissionItem } from "@/app/types/general";

export async function getVisionMissions(): Promise<
    ActionResponse<VisionMissionItem | null>
> {
    const baseUrl = environment.API_URL_SERVER;

    try {
        const response = await fetch(`${baseUrl}/vision-missions`, {
            cache: "no-store",
        });

        if (!response.ok) {
            return {
                success: false,
                data: null,
            };
        }

        const result = await response.json();

        const vision = result.data.vision;

        const missions = result.data.missions.map(
            (item: Mission, index: number) => {
                return {
                    ...item,
                    delay: index * 80,
                };
            },
        );

        return {
            success: true,
            data: {
                vision,
                missions,
            },
        };
    } catch {
        return {
            success: false,
            data: null,
        };
    }
}
