import Image from "next/image";
import Reveal from "./reveal";
import Link from "next/link";
import { environment } from "../config/environment";
import { useEffect, useState } from "react";
import { AboutSectionItem } from "../types/general";
import { getYoutubeEmbedUrl } from "../lib/utils";

export function About() {
    const baseUrl = environment.API_URL;

    const [isPlaying, setIsPlaying] = useState(false);

    const [aboutSection, setAboutSection] = useState<AboutSectionItem | null>(
        null,
    );

    useEffect(() => {
        async function fetchAboutSections() {
            const response = await fetch(`${baseUrl}/abouts`);
            if (response.ok) {
                const result = await response.json();
                setAboutSection(result.data);
            }
        }
        fetchAboutSections();
    }, [baseUrl]);
    return (
        <main className="px-4 py-20 sm:py-28 relative">
            <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
                <Reveal>
                    <section id="tentang" className="tilt-card glass rounded-4xl p-3 ">
                        {aboutSection?.founder_image_url ? (
                            <Image
                                src={aboutSection.founder_image_url}
                                alt="Founder Al-Khairiyah"
                                width={500}
                                height={500}
                                loading="lazy"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="w-full rounded-3xl object-cover"
                            />
                        ) : (
                            <Image
                                src="/assets/images/syamun.webp"
                                alt="Suasana kampus Universitas Al-Khairiyah"
                                width={500}
                                height={500}
                                loading="lazy"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="w-full rounded-3xl object-cover"
                            />
                        )}
                        <div className="floater floater-slow glass absolute -lef-15 bottom-3 hidden rounded-2xl px-4 py-3 sm:block">
                            <p className="text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-400 font-bold">
                                {aboutSection?.founder_label_title ? (
                                    <>{aboutSection.founder_label_title}</>
                                ) : (
                                    <>Pendiri Al-Khairiyah</>
                                )}
                            </p>
                            <p className="font-display text-base font-bold">
                                {aboutSection?.founder_label_description ? (
                                    <>{aboutSection.founder_label_description}</>
                                ) : (
                                    <>Brigjend KH. {"Syam'un"}</>
                                )}
                            </p>
                        </div>
                    </section>
                    <div className="mt-4 glass overflow-hidden rounded-4xl p-3">
                        {aboutSection?.video_profile_url ? (
                            <>
                                <div className="relative aspect-video overflow-hidden rounded-3xl">
                                    {isPlaying ? (
                                        <iframe
                                            className="absolute inset-0 w-full h-full"
                                            src={getYoutubeEmbedUrl(aboutSection.video_profile_url)}
                                            title="Video Profil Universitas"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowFullScreen
                                        />
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => setIsPlaying(true)}
                                            className="group absolute inset-0 w-full h-full"
                                            aria-label="Putar Video Profil Universitas"
                                        >
                                            <Image
                                                src="/assets/images/thumbnail.webp"
                                                alt="Video Profil Universitas"
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 100vw, 50vw"
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/40">
                                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 shadow-lg transition group-hover:scale-110">
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        className="h-8 w-8 fill-white"
                                                    >
                                                        <path d="M8 5v14l11-7z" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </button>
                                    )}
                                </div>
                            </>
                        ) : (
                            <video
                                className="w-full rounded-3xl"
                                controls
                                preload="none"
                                poster="/assets/images/thumbnail.webp"
                            >
                                <source src="/unival.mp4" type="video/mp4" />
                                Browser Anda tidak mendukung video.
                            </video>
                        )}
                        <p className="px-2 py-2 text-xs text-slate-500 dark:text-slate-400">
                            Video Profil Universitas Al-Khairiyah
                        </p>
                    </div>
                </Reveal>
                <Reveal delay={120}>
                    <span className="pill">Tentang Kami</span>
                    <h2 className="section-title my-4">
                        {aboutSection?.title ? (
                            <>{aboutSection.title}</>
                        ) : (
                            <>Kampus Peradaban Islam yang Tumbuh Bersama Masyarakat</>
                        )}
                    </h2>
                    {aboutSection?.description ? (
                        <div
                            className="flex flex-col gap-2 text-slate-600 dark:text-slate-300"
                            dangerouslySetInnerHTML={{ __html: aboutSection.description }}
                        />
                    ) : (
                        <>
                            <p className="mt-4 text-slate-600 dark:text-slate-300">
                                Berawal dari Perguruan Islam Al-Khairiyah yang didirikan oleh
                                Pahlawan Nasional{" "}
                                <a
                                    href="https://id.wikipedia.org/wiki/Syam%27un"
                                    target="_blank"
                                >
                                    <b>Brigadir Jendral {"KH.Syam'un"}</b>
                                </a>{" "}
                                pada tahun <b>1916</b>, nama <br /> Al-Khairiyah tersebar di
                                berbagai kota sebagai sekolah Islam terjangkau yang tumbuh
                                bersama masyarakat, dan jaringan alumni yang tersebar di
                                berbagai sektor strategis nasional maupun internasional.
                            </p>
                            <p className="mt-4 text-slate-600 dark:text-slate-300">
                                Al-Khairiyah berevolusi dari Perguruan Islam hingga tepatnya
                                pada tahun <b>2020</b> resmi memiliki{" "}
                                <b>
                                    Surat Keputusan (SK) Kemendikbud dengan nomor 1247/M/2020
                                    tertanggal 30 Desember 2020
                                </b>
                                , dan sejak tahun <b>1916</b> nama <br /> Al-Khairiyah menjadi
                                pelopor pendidikan terjangkau yang berkualitas bagi masyarakat,
                                kini Universitas Al-Khairiyah menjadi{" "}
                                <b>Perguruan Tinggi Swasta No. 1</b> di Kota Cilegon
                            </p>
                        </>
                    )}
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        <div className="info-card">
                            <p className="font-semibold">Pendiri</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {aboutSection?.founder ? (
                                    <>{aboutSection.founder}</>
                                ) : (
                                    <>Brigadir Jendral {"KH.Syam'un"}</>
                                )}
                            </p>
                        </div>
                        <div className="info-card">
                            <p className="font-semibold">Usia Pengabdian</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {aboutSection?.years_of_service ? (
                                    <>{aboutSection.years_of_service} Tahun</>
                                ) : (
                                    <>100 Tahun</>
                                )}
                            </p>
                        </div>
                        <div className="info-card">
                            <p className="font-semibold">Berdiri</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {aboutSection?.founded_year ? (
                                    <>Tahun {aboutSection.founded_year}</>
                                ) : (
                                    <>Tahun 2020</>
                                )}
                            </p>
                        </div>
                        <div className="info-card">
                            <p className="font-semibold">Luas Kampus</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {aboutSection?.campus_area ? (
                                    <>{aboutSection.campus_area} m<sup>2</sup></>
                                ) : (
                                    <>
                                        1000m<sup>2</sup>
                                    </>
                                )}
                            </p>
                        </div>
                    </div>
                    <Link href="#fakultas" className="btn-primary btn-lg mt-8">
                        Selengkapnya
                    </Link>
                </Reveal>
            </div>
        </main>
    );
}
