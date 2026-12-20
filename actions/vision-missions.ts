"use server"

import {environment} from "@/app/config/environment";
import {ActionResponse, Mission, VisionMissionItem} from "@/app/types/general";

export async function getVisionMissions(): Promise<ActionResponse<VisionMissionItem | null>> {
    const baseUrl = environment.API_URL_SERVER;

    const response = await fetch(`${baseUrl}/vision-missions`, {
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
            missions
        }
    };
}