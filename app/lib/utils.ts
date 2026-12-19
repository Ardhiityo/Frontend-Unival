export const getYoutubeEmbedUrl = (url: string) => {
    const videoId = new URL(url).pathname.split("/").pop();

    return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
};