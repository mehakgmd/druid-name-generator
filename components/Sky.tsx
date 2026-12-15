import { mulberry32 } from "@/lib/random";

/**
 * The page background: a soft dawn gradient, slowly drifting glows, twinkling stars and a
 * regular shower of shooting stars. Pure CSS animation; positions come from a fixed seed so the server and browser agree.
 */
const COLORS = ["#6b46fe", "#b892ff", "#ff90b3", "#ef7a85", "#b892ff"];

type Star = { left: number; top: number; size: number; color: string; dur: number; delay: number };

function makeStars(count: number, seed: number, minSize: number, maxSize: number): Star[] {
    const r = mulberry32(seed);
    return Array.from({ length: count }, () => ({
        left: r() * 100,
        top: r() * 100,
        size: minSize + r() * (maxSize - minSize),
        color: COLORS[Math.floor(r() * COLORS.length)],
        dur: 2.5 + r() * 4,
        delay: -r() * 6,
    }));
}

const dots = makeStars(70, 11, 2, 4.5);
const sparkles = makeStars(18, 29, 10, 20);
/**
 * A meteor shower: all five share one cycle so they fall together, but each starts a moment apart from its
 * own spot, with its own length and distance, so the burst looks random. Every SHOWER_EVERY seconds.
 */
const SHOWER_EVERY = 7;
const shooting = [
    { top: 6, left: 4, delay: 0.6, length: 150, travel: 42 },
    { top: 2, left: 33, delay: 0.95, length: 110, travel: 34 },
    { top: 22, left: 18, delay: 1.3, length: 170, travel: 48 },
    { top: 10, left: 58, delay: 0.75, length: 125, travel: 30 },
    { top: 30, left: 44, delay: 1.15, length: 95, travel: 38 },
];

const vars = (s: { color?: string; dur: number; delay: number }) =>
    ({ "--star": s.color, "--dur": `${s.dur}s`, "--delay": `${s.delay}s` }) as React.CSSProperties;

export function Sky() {
    return (
        <div aria-hidden className="sky">
            <div className="sky-glow" style={{ width: "55vw", height: "40vw", left: "22%", top: "-18vw", background: "rgb(255 194 226 / 0.45)" }} />
            <div className="sky-glow" style={{ width: "40vw", height: "40vw", left: "-12vw", top: "35%", background: "rgb(184 146 255 / 0.3)", animationDelay: "-9s" }} />
            <div className="sky-glow" style={{ width: "45vw", height: "35vw", right: "-14vw", bottom: "-8vw", background: "rgb(255 144 179 / 0.25)", animationDelay: "-17s" }} />

            {dots.map((s, i) => (
                <span
                    key={`d${i}`}
                    className="star"
                    style={{ ...vars(s), left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }}
                />
            ))}

            {sparkles.map((s, i) => (
                <svg
                    key={`s${i}`}
                    className="sparkle"
                    viewBox="0 0 24 24"
                    width={s.size}
                    height={s.size}
                    style={{ ...vars(s), left: `${s.left}%`, top: `${s.top}%` }}
                >
                    <path d="M12 0c.6 6.3 5.7 11.4 12 12-6.3.6-11.4 5.7-12 12-.6-6.3-5.7-11.4-12-12C6.3 11.4 11.4 6.3 12 0z" fill="currentColor" />
                </svg>
            ))}

            {shooting.map((s, i) => (
                <span
                    key={`m${i}`}
                    className="shooting-star"
                    style={{
                        ...vars({ dur: SHOWER_EVERY, delay: s.delay }),
                        "--travel": `${s.travel}vw`,
                        top: `${s.top}%`,
                        left: `${s.left}%`,
                        width: s.length,
                    } as React.CSSProperties}
                />
            ))}
        </div>
    );
}
