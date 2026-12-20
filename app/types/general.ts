export type HeroSectionItem = {
    label: string;
    title: string;
    description: string;
    accreditation: string;
    total_industry_partner: number;
    total_number_of_graduate: number;
    image_url: string | null;
    title_label_top_image: string | null;
    description_label_top_image: string | null;
    title_label_bottom_image: string | null;
    description_label_bottom_image: string | null;
};

export type AboutSectionItem = {
    title: string;
    description: string;
    founded_year: number;
    founder: string;
    years_of_service: number;
    campus_area: number;
    founder_image_url: string | null;
    video_profile_url: string | null;
    founder_label_title: string | null;
    founder_label_description: string | null;
};

export type Vision = {
    sub_description: string;
    description: string;
};

export type Mission = {
    sort_order: string | null;
    description: string | null;
    title: string | null;
    delay: number | null;
};

export type VisionMissionItem = {
    vision: Vision;
    missions: Mission[];
};

export type ContactItem = {
    email: string;
    phone: string;
    address: string;
};

export type SocialMediaItem = {
    url: string;
    name: string;
};

export type NewsItem = {
    image_url: string | null;
    title: string;
    date: string;
    slug: string;
    description: string;
};

export type FacultyItem = {
    title: string;
    image_url: string;
    description: string;
    detail_url: string;
};

export type ServiceItem = {
    title: string;
    description: string;
    url: string;
};

export type StatisticItem = {
    title: string;
    description: string;
    total: number;
};

export type ActionResponse<T = null> = {
    success: false,
    data: T
} | {
    success: true,
    data: T
}