"use client"

import {useRef, useState} from "react";
import Counter from "./counter";
import Reveal from "./reveal";
import {StatisticItem} from "../types/general";
import {parseNumber} from "../helper";
import {useEffect} from "react";

export default function StatSection({statistics}: { statistics: StatisticItem[] | [] }) {
    const [countersStart, setCountersStart] = useState(false);
    const statsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = statsRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setCountersStart(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            {threshold: 0.4},
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={statsRef}>
            <section id="statistik" className="px-4 py-6">
                <div className="mx-auto max-w-6xl glass rounded-4xl p-6 sm:p-10">
                    <Reveal>
                        <div className="grid gap-6 sm:grid-cols-3">
                            {statistics.map((statistic, index) => (
                                <div className="stat-card text-center" key={`${statistic.title}-${index}`}>
                                    <Counter target={parseNumber(statistic.total)} start={countersStart}/>
                                    <p className="mt-2 font-semibold">{statistic.title}</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                        {statistic.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}