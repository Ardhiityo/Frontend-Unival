import Image from "next/image";
import Link from "next/link";
import {ContactItem, SocialMediaItem} from "@/app/types/general";

type Props = {
    contact: ContactItem | null,
    socialMedia: SocialMediaItem[] | []
}

export default function Footer(props: Props) {
    const currentYear = new Date().getFullYear();
    const {contact, socialMedia} = props;

    return (
        <footer className="px-4 pb-10 pt-10">
            <div className="mx-auto max-w-6xl glass rounded-4xl p-8 sm:p-10">
                <div className="grid gap-10 md:grid-cols-4">
                    <div className="md:col-span-1">
                        <div className="flex flex-col items-center gap-2">
                            <span className="logo-mark">
                                <Image src={"/unival.webp"} width={500} height={500} alt="unival" loading="lazy"/>
                            </span>
                            <span className="font-display text-base font-bold">
                                Universitas Al-Khairiyah
                            </span>
                        </div>
                        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 text-center">
                            Kampus riset modern yang berkomitmen mencetak lulusan unggul,
                            berintegritas, dan siap berkontribusi secara global.
                        </p>
                    </div>
                    <div>
                        <h4 className="footer-title">Navigasi</h4>
                        <ul className="footer-list">
                            <li>
                                <Link href="/#home">Home</Link>
                            </li>
                            <li>
                                <Link href="/#tentang">Tentang</Link>
                            </li>
                            <li>
                                <Link href="/#visimisi">Visi &amp; Misi</Link>
                            </li>
                            <li>
                                <Link href="/#fakultas">Fakultas</Link>
                            </li>
                            <li>
                                <Link href="/#layanan">Layanan</Link>
                            </li>
                            <li>
                                <Link href="/#berita">Berita</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="footer-title">Kontak</h4>
                        <ul className="footer-list">
                            <li>
                                {contact?.phone ?
                                    <>
                                        <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                                    </>
                                    :
                                    <>
                                        <a href="tel:+622150998877"> (0254) 7877057</a>
                                    </>
                                }
                            </li>
                            <li>
                                {contact?.email ?
                                    <>
                                        <a href={`mailto:${contact?.email}`}>
                                            {contact?.email}
                                        </a>
                                    </>
                                    :
                                    <>
                                        <a href="mailto:alkhairiyah.university@gmail.com">
                                            alkhairiyah.university@gmail.com
                                        </a>
                                    </>
                                }
                            </li>
                            <li>
                                {contact?.address ?
                                    <span>{contact.address}</span>
                                    :
                                    <span>
                                        Jl. Kh.Enggus Arja No.1, Kec. Citangkil, Kota Cilegon
                                    </span>
                                }
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="footer-title">Sosial Media</h4>
                        <ul className="footer-list">
                            {socialMedia.length ?
                                <>
                                    {socialMedia.map((item, index) => {
                                        return <li key={index}>
                                            <a
                                                href={item.url}
                                                target="_blank"
                                                rel="noopener"
                                            >
                                                {item.name}
                                            </a>
                                        </li>
                                    })}
                                </>
                                :
                                <>
                                    <li>
                                        <a
                                            href="https://www.instagram.com/humas_unival"
                                            target="_blank"
                                            rel="noopener"
                                        >
                                            Instagram
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="https://www.facebook.com/share/1CGXwtSxKG/"
                                            target="_blank"
                                            rel="noopener"
                                        >
                                            Facebook
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="https://www.youtube.com/@al-khairiyahtv432"
                                            target="_blank"
                                            rel="noopener"
                                        >
                                            YouTube
                                        </a>
                                    </li>
                                </>
                            }
                        </ul>
                    </div>
                </div>
                <div
                    className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-6 text-sm text-slate-500 dark:text-slate-400 sm:flex-row">
                    <p>
                        © {currentYear}. Seluruh hak cipta dilindungi.
                    </p>
                    <Link href="https://linkedin.com/in/ardhiityo" target="_blank"
                          className="text-slate-500 dark:text-slate-400">
                        Developed By <span className="text-slate-600 dark:text-brand-200">Arya Adhi Prasetyo</span>
                    </Link>
                </div>
            </div>
        </footer>
    )
}