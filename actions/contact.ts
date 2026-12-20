"use server";

import { environment } from "@/app/config/environment";
import { ActionResponse, ContactItem } from "@/app/types/general";

export async function getContact(): Promise<
    ActionResponse<ContactItem | null>
> {
    const baseUrl = environment.API_URL_SERVER;

    try {
        const response = await fetch(`${baseUrl}/contacts`, { cache: "no-store" });

        if (!response.ok) {
            return {
                success: false,
                data: null,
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
            data: null,
        };
    }
}
