import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";

export default function Hero() {
    const { t } = useTranslation();
    const [commits, setCommits] = useState<number | null>(null);

    useEffect(() => {
        fetch("/api/commits")
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => d?.total && setCommits(d.total))
            .catch(() => {
            });
    }, []);

    // Count up from 0 so the number reads as live data; skipped for reduced motion
    const [shown, setShown] = useState(0);
    useEffect(() => {
        if (commits === null) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(commits);
        const start = performance.now();
        let frame = 0;
        const tick = (now: number) => {
            const p = Math.min((now - start) / 4000, 1);
            setShown(Math.round(commits * (1 - (1 - p) ** 3)));
            if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [commits]);

    return (
        <div className="mx-auto max-w-[1000px] px-6 pb-10 pt-16">
            <section
                className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
                {/* Title bar */}
                <div className="flex items-center gap-4 border-b border-border bg-surface2 px-4 py-2.5">
                    <div className="flex flex-shrink-0 gap-[7px]">
                        <span className="block h-[11px] w-[11px] rounded-full bg-[#F5716C]"/>
                        <span className="block h-[11px] w-[11px] rounded-full bg-[#F5C15E]"/>
                        <span className="block h-[11px] w-[11px] rounded-full bg-[#6FE39A]"/>
                    </div>
                    <span className="border-b-2 border-accent px-0.5 py-1 font-mono text-xs text-ink">
                        {t("hero.tabs.about")}
                    </span>
                    <span className="font-mono text-xs text-muted">tom.jpg</span>
                </div>

                <div className="flex flex-wrap">
                    {/* Text column */}
                    <div className="flex flex-[999_1_420px] flex-col gap-[22px] px-6 py-10 sm:px-11 sm:py-12">
                        <div className="font-mono text-sm leading-[1.8] text-muted">
                            <Kw>const</Kw> <Fn>developer</Fn> = {"{"}<br/>
                            &nbsp;&nbsp;<Prop>name</Prop>: <Str>"Tom Christer Schöön"</Str>,<br/>
                            &nbsp;&nbsp;<Prop>location</Prop>: <Str>"Oslo, NO"</Str>,<br/>
                            &nbsp;&nbsp;<Prop>commits</Prop>: <span
                            className="tabular-nums text-[#F59E6C]">{shown.toLocaleString("nb-NO")}</span>,<br/>
                            {"};"}
                        </div>

                        <h1 className="font-mono text-[32px] font-extrabold leading-[1.1] tracking-[-1px] text-ink sm:text-[52px]">
                            {t("hero.titleLine1")}
                            <br/>
                            {t("hero.titleLine2")}
                            <span
                                className="ml-2 inline-block h-[0.85em] w-[0.22em] animate-blink bg-accent align-[-0.08em]"/>
                        </h1>

                        <p className="max-w-[560px] text-[19px] leading-relaxed text-muted">
                            <Trans
                                i18nKey="hero.bio"
                                components={{ bold: <b className="font-semibold text-ink"/> }}
                            />
                        </p>

                        <div className="flex flex-wrap gap-3 pt-1.5">
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 rounded-lg border border-accent bg-accent px-[22px] py-3.5 font-mono text-sm font-bold text-[#08221D] transition-transform hover:-translate-y-px"
                            >
                                {t("hero.viewProjects")}
                                <ArrowRight className="h-[14px] w-[14px]" aria-hidden="true"/>
                            </a>
                            <a
                                href="#contact"
                                className="inline-flex items-center rounded-lg border border-[#3E4C5D] px-[22px] py-3.5 font-mono text-sm font-bold text-ink transition-colors hover:border-accent hover:text-accent"
                            >
                                {t("hero.getInTouch")}
                            </a>
                        </div>
                    </div>

                    {/* Photo column */}
                    <div
                        className="flex flex-[1_1_300px] flex-col justify-center gap-5 border-t border-border bg-[#0E131A] p-5 sm:p-9 md:border-l md:border-t-0">
                        <img
                            src="/images/potrett.jpg"
                            alt="Portrett av Tom Christer Schöön"
                            className="block aspect-[16/10] w-full md:aspect-[4/5] rounded-[10px] border border-border object-cover object-[50%_25%]"
                        />
                        <div className="font-mono text-[11px] leading-[1.9] text-muted sm:text-[12.5px]">
                            <div>
                                <span className="text-[#4F5B68]">role&nbsp;&nbsp;&nbsp;&nbsp;</span>{" "}
                                <span className="text-accent">{t("hero.jobTitle")}</span> @{" "}
                                <a href="https://www.linkedin.com/company/softwareone/" target="_blank"
                                   rel="noreferrer" className="text-accent hover:text-[#9ff3e6]">SoftwareOne</a>
                            </div>
                            {[
                                ["github", "https://github.com/TomChrister", "TomChrister"],
                                ["linkedin", "https://www.linkedin.com/in/tom-christer-schöön-bb8ab1226", "Tom Christer Schöön"],
                            ].map(([label, href, text]) => (
                                <div key={label} className="flex">
                                    <span className="w-[9ch] flex-shrink-0 text-[#4F5B68]">{label}</span>
                                    <a href={href} target="_blank" rel="noreferrer"
                                       className="text-accent hover:text-[#9ff3e6]">{text}</a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

const Kw = ({ children }: { children: React.ReactNode }) => (
    <span className="text-[#C58AF0]">{children}</span>
);
const Fn = ({ children }: { children: React.ReactNode }) => (
    <span className="text-accent">{children}</span>
);
const Str = ({ children }: { children: React.ReactNode }) => (
    <span className="text-amber">{children}</span>
);
const Prop = ({ children }: { children: React.ReactNode }) => (
    <span className="text-[#7FB4F5]">{children}</span>
);
