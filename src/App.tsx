import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, Scissors, Palette, Layers3, Orbit, MessageCircle, X } from "lucide-react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
};

function Button({ className = "", variant = "default", children, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center font-medium transition cursor-pointer pointer-events-auto";
  const styles =
    variant === "outline"
      ? "border border-white/15 bg-transparent text-white hover:bg-white/10"
      : "bg-white text-black hover:bg-white/90";

  return (
    <button type="button" className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={className}>{children}</div>;
}

function CardContent({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={className}>{children}</div>;
}

type Service = {
  title: string;
  eyebrow: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
};

type WorkItem = {
  video: string;
  poster: string;
  startTime: number;
  width: string;
};

const services: Service[] = [
  {
    title: "3D & 2D Animation",
    eyebrow: "Motion & storytelling",
    description:
      "High-quality 3D and 2D animation for ads, product films, brand films, and digital content — from concept frames to final animated delivery.",
    icon: Orbit,
  },
  {
    title: "Colour DI & Finishing",
    eyebrow: "Precision image finishing",
    description:
      "High-end colour grading, DI workflows, look development, cleanup, balancing, and final delivery built for ads, branded content, films, and platform campaigns.",
    icon: Palette,
  },
  {
    title: "Post Production",
    eyebrow: "Edits that move faster",
    description:
      "Edits, cutdowns, tactical adaptations, versioning, tag-ons, mute tags, credit titles, logo replacement, supers, mandates, stings, and broadcast-ready outputs.",
    icon: Scissors,
  },
  {
    title: "AI Content",
    eyebrow: "New production systems",
    description:
      "AI influencers, AI photography, AI brand content, and AI cataloguing designed to help brands create more, test faster, and scale visual worlds without losing polish.",
    icon: Sparkles,
  },
  {
    title: "VFX & Visual Cleanup",
    eyebrow: "Invisible craft",
    description:
      "Roto, paint, pack-shot updates, compositing support, object cleanup, screen replacements, product polish, and shot-level enhancement for premium output.",
    icon: Layers3,
  },
];

const demoVideoUrl = "https://res.cloudinary.com/djj36xegh/video/upload/gautam_edit_1_aghhkw.mp4";

const createMailLink = (subject: string, body?: string) => {
  const defaultBody = `Hey, let’s connect at the earliest.\n\nYour company name:\nService inquiry:`;
  return `mailto:team@mauve.media?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body || defaultBody)}`;
};

const openMailDraft = (subject: string, body?: string) => {
  if (typeof window === "undefined") return;
  window.location.href = createMailLink(subject, body);
};

const workItems: WorkItem[] = [
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775275680/steam_deck_1_-_Trim_ddl9ie.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_3.1/v1775275680/steam_deck_1_-_Trim_ddl9ie.jpg",
    startTime: 3.1,
    width: "w-[320px] md:w-[420px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775275493/3d_billboarrd_shopper_stop_1_v6knvz.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_2.6/v1775275493/3d_billboarrd_shopper_stop_1_v6knvz.jpg",
    startTime: 2.6,
    width: "w-[260px] md:w-[340px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775275302/riot_project_gun_reavel_cgi_part_nmfbga.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_4.2/v1775275302/riot_project_gun_reavel_cgi_part_nmfbga.jpg",
    startTime: 4.2,
    width: "w-[300px] md:w-[380px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775274686/videoplayback_2_wmlgxg.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_1.7/v1775274686/videoplayback_2_wmlgxg.jpg",
    startTime: 1.7,
    width: "w-[240px] md:w-[300px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775274619/videoplayback_1_hlvnrh.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_2.9/v1775274619/videoplayback_1_hlvnrh.jpg",
    startTime: 2.9,
    width: "w-[280px] md:w-[360px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775274554/videoplayback_xi5ycv.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_3.6/v1775274554/videoplayback_xi5ycv.jpg",
    startTime: 3.6,
    width: "w-[340px] md:w-[440px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775274294/linkedin-video_1_wnbb19.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_5.1/v1775274294/linkedin-video_1_wnbb19.jpg",
    startTime: 5.1,
    width: "w-[230px] md:w-[290px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775278560/linkedin-video_aj3fac_6e3030.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_3.8/v1775278560/linkedin-video_aj3fac_6e3030.jpg",
    startTime: 3.8,
    width: "w-[250px] md:w-[320px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775278401/videoplayback_1_hlvnrh_41a5d7.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_4.4/v1775278401/videoplayback_1_hlvnrh_41a5d7.jpg",
    startTime: 4.4,
    width: "w-[300px] md:w-[380px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775279186/videoplayback_1_hlvnrh_41a5d7_8bdc62.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_2.2/v1775279186/videoplayback_1_hlvnrh_41a5d7_8bdc62.jpg",
    startTime: 2.2,
    width: "w-[260px] md:w-[330px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775279127/videoplayback_1_hlvnrh_41a5d7_2a3e34.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_3.3/v1775279127/videoplayback_1_hlvnrh_41a5d7_2a3e34.jpg",
    startTime: 3.3,
    width: "w-[290px] md:w-[360px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775280038/videoplayback_3_owinct.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_2.5/v1775280038/videoplayback_3_owinct.jpg",
    startTime: 2.5,
    width: "w-[280px] md:w-[360px]",
  },
  {
    video: "https://res.cloudinary.com/djj36xegh/video/upload/v1775280271/For_knorr_india_uypdrk.mp4",
    poster: "https://res.cloudinary.com/djj36xegh/video/upload/so_3.2/v1775280271/For_knorr_india_uypdrk.jpg",
    startTime: 3.2,
    width: "w-[320px] md:w-[420px]",
  },
];

function useViewportWidth() {
  const [width, setWidth] = useState(1400);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return width;
}

function HeroGraphic() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 20]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, y }}
      className="relative h-[420px] w-full overflow-hidden rounded-[32px] border border-white/10 bg-black"
    >
      <video
        src={demoVideoUrl}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,10,0.08),rgba(5,5,10,0.32)),radial-gradient(circle_at_20%_20%,rgba(199,125,255,0.08),transparent_30%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.06),transparent_28%)]" />
      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-md">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-white/50">Mauve Motion System</p>
          <p className="mt-1 text-sm text-white/85">Scroll-led, cinematic, sharp, and production-first.</p>
        </div>
        <Orbit className="h-5 w-5 text-white/70" />
      </div>
    </motion.div>
  );
}

function ServiceCard({ item, index }: { item: Service; index: number }) {
  const Icon = item.icon;
  const isAnimation = item.title.includes("Animation");
  const isDI = item.title.includes("DI");
  const isPost = item.title.includes("Post");
  const isAI = item.title.includes("AI");
  const isVFX = item.title.includes("VFX");

  const accentClass = isAnimation
    ? "bg-[radial-gradient(circle_at_60%_20%,rgba(236,72,153,0.22),transparent_32%),radial-gradient(circle_at_30%_80%,rgba(59,130,246,0.18),transparent_28%)]"
    : isDI
      ? "bg-[radial-gradient(circle_at_20%_15%,rgba(168,85,247,0.28),transparent_34%),radial-gradient(circle_at_80%_30%,rgba(34,211,238,0.16),transparent_28%)]"
      : isPost
        ? "bg-[radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.22),transparent_32%),radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.16),transparent_26%)]"
        : isAI
          ? "bg-[radial-gradient(circle_at_50%_25%,rgba(16,185,129,0.24),transparent_32%),radial-gradient(circle_at_75%_70%,rgba(168,85,247,0.16),transparent_28%)]"
          : "bg-[radial-gradient(circle_at_50%_10%,rgba(249,115,22,0.22),transparent_30%),radial-gradient(circle_at_20%_80%,rgba(244,114,182,0.12),transparent_24%)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      whileHover={{ y: -10 }}
      className="min-w-[320px] max-w-[390px]"
    >
      <Card className="group relative h-full overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] text-white shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <div className="absolute inset-0 opacity-70 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),transparent_30%,transparent_70%,rgba(255,255,255,0.04))]" />
        <div className={`absolute inset-0 ${accentClass}`} />

        <CardContent className="relative flex h-full flex-col p-7">
          <div className="mb-8 flex items-start justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-white/45">{item.eyebrow}</p>
              <h3 className="mt-3 max-w-[14ch] text-[1.8rem] font-semibold leading-tight text-white">{item.title}</h3>
            </div>
            <div className="rounded-2xl border border-white/12 bg-white/8 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <Icon className="h-5 w-5 text-white" />
            </div>
          </div>

          {isAnimation && (
            <div className="mb-6 overflow-hidden rounded-[24px] border border-white/10 bg-black/20 p-4">
              <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/45">
                <span>Animation Frames</span>
                <span>3D/2D</span>
              </div>
              <div className="flex h-28 items-center gap-2 overflow-hidden rounded-[18px]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-full w-12 rounded-lg bg-gradient-to-b from-pink-400/40 via-purple-400/20 to-transparent" />
                ))}
              </div>
            </div>
          )}

          {isDI && (
            <div className="mb-6 overflow-hidden rounded-[24px] border border-white/10 bg-black/20 p-4">
              <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/45">
                <span>Colour Spectrum</span>
                <span>DI</span>
              </div>
              <div className="h-28 rounded-[18px] bg-[linear-gradient(90deg,rgba(139,92,246,0.5),rgba(236,72,153,0.32),rgba(250,204,21,0.18),rgba(34,211,238,0.26))]" />
            </div>
          )}

          {isPost && (
            <div className="mb-6 overflow-hidden rounded-[24px] border border-white/10 bg-black/20 p-4">
              <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/45">
                <span>Edit System</span>
                <span>Timeline</span>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-full rounded-full bg-white/8" />
                <div className="grid grid-cols-6 gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-9 rounded-xl bg-white/10" />
                  ))}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <div className="h-8 rounded-xl bg-cyan-400/20" />
                  <div className="h-8 rounded-xl bg-white/10" />
                  <div className="h-8 rounded-xl bg-white/10" />
                  <div className="h-8 rounded-xl bg-blue-400/20" />
                </div>
              </div>
            </div>
          )}

          {isAI && (
            <div className="mb-6 overflow-hidden rounded-[24px] border border-white/10 bg-black/20 p-4">
              <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/45">
                <span>AI Engine</span>
                <span>Generate</span>
              </div>
              <div className="relative h-28 overflow-hidden rounded-[18px] border border-white/10 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.22),transparent_45%),radial-gradient(circle_at_65%_40%,rgba(168,85,247,0.18),transparent_34%)]">
                <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm" />
                <div className="absolute inset-x-5 bottom-4 flex justify-between">
                  <div className="h-2 w-16 rounded-full bg-white/15" />
                  <div className="h-2 w-12 rounded-full bg-white/10" />
                  <div className="h-2 w-8 rounded-full bg-white/10" />
                </div>
              </div>
            </div>
          )}

          {isVFX && (
            <div className="mb-6 overflow-hidden rounded-[24px] border border-white/10 bg-black/20 p-4">
              <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/45">
                <span>Cleanup Grid</span>
                <span>VFX</span>
              </div>
              <div className="grid h-28 grid-cols-4 gap-2 rounded-[18px]">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className={`rounded-xl border border-white/8 ${i % 3 === 0 ? "bg-orange-400/16" : "bg-white/10"}`} />
                ))}
              </div>
            </div>
          )}

          <p className="text-sm leading-7 text-white/72">{item.description}</p>

          <Button
            onClick={() =>
              openMailDraft(
                `Inquiry — ${item.title}`,
                `Hey, let’s connect at the earliest.\n\nI’m reaching out regarding ${item.title}.\n\nYour company name:\nService inquiry:\nProject details:`
              )
            }
            variant="outline"
            className="mt-6 rounded-full px-5 py-3 text-sm"
          >
            Enquire
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function HorizontalServices() {
  const containerRef = useRef<HTMLElement | null>(null);
  const width = useViewportWidth();
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const maxShift = useMemo(() => {
    if (width < 768) return -1180;
    if (width < 1200) return -900;
    return -760;
  }, [width]);

  const x = useTransform(scrollYProgress, [0, 1], [0, maxShift]);

  return (
    <section ref={containerRef} className="relative h-[220vh] bg-[#07070b]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">Mauve Post</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white md:text-6xl">Post Production Services</h2>
          </div>
          <motion.div style={{ x }} className="flex gap-6">
            {services.map((item, index) => (
              <ServiceCard item={item} index={index} key={item.title} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WorkPreviewCard({
  item,
  index,
  onPreviewStart,
  onPreviewEnd,
  mobile = false,
}: {
  item: WorkItem;
  index: number;
  onPreviewStart?: () => void;
  onPreviewEnd?: () => void;
  mobile?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playPreview = async () => {
    try {
      if (videoRef.current) {
        videoRef.current.currentTime = item.startTime;
        await videoRef.current.play();
        setIsPlaying(true);
        onPreviewStart?.();
      }
    } catch {
      // ignore autoplay interruption
    }
  };

  const stopPreview = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = item.startTime;
    }
    setIsPlaying(false);
    onPreviewEnd?.();
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = item.startTime;
    }
  };

  const handleMobileToggle = async () => {
    if (!mobile) return;
    if (isPlaying) {
      stopPreview();
      return;
    }
    await playPreview();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      whileHover={mobile ? undefined : { y: -8 }}
      onHoverStart={mobile ? undefined : playPreview}
      onHoverEnd={mobile ? undefined : stopPreview}
      onClick={handleMobileToggle}
      className={`group relative shrink-0 ${mobile ? "w-[78vw] sm:w-[62vw]" : item.width} ${mobile ? "cursor-pointer snap-center" : ""}`}
    >
      <div className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] shadow-[0_20px_80px_rgba(0,0,0,0.35)] ${mobile ? "h-[220px]" : "h-[220px] md:h-[280px]"}`}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${item.poster})` }} />
        <video
          ref={videoRef}
          src={item.video}
          poster={item.poster}
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
          className={`absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105 ${isPlaying ? "opacity-100" : "opacity-0"}`}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,12,0.02),rgba(8,8,12,0.45))]" />
        <div className="absolute inset-[10px] rounded-[22px] border border-white/10" />
        {mobile && (
          <div className="absolute bottom-4 right-4 rounded-full border border-white/10 bg-black/35 px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-white/70 backdrop-blur-md">
            {isPlaying ? "Pause" : "Play"}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function WorkShowcaseSection() {
  const rowOneBase = [workItems[0], workItems[2], workItems[7], workItems[9], workItems[1], workItems[8], workItems[11]];
  const rowTwoBase = [workItems[5], workItems[3], workItems[6], workItems[10], workItems[4], workItems[0], workItems[12]];
  const desktopRowOne = [...rowOneBase, ...rowOneBase];
  const desktopRowTwo = [...rowTwoBase, ...rowTwoBase];
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="relative overflow-hidden px-4 py-20 md:px-10 md:py-24">
      <style>{`
        @keyframes mauveMarqueeLeft {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes mauveMarqueeRight {
          from { transform: translate3d(-50%, 0, 0); }
          to { transform: translate3d(0, 0, 0); }
        }
      `}</style>
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 max-w-2xl md:mb-12">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">Our Work</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-6xl">A motion reel that keeps unfolding.</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 md:mt-5 md:text-base md:leading-8">
            On desktop, the reel keeps moving until someone pauses to watch. On phone, it becomes a clean swipeable gallery so each preview is easier to view.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.12),transparent_24%),radial-gradient(circle_at_80%_30%,rgba(34,211,238,0.08),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] py-6 md:rounded-[40px] md:py-10">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#07070b] to-transparent md:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#07070b] to-transparent md:w-28" />

          <div className="md:hidden">
            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {workItems.map((item, index) => (
                <WorkPreviewCard key={`mobile-${index}`} item={item} index={index} mobile />
              ))}
            </div>
          </div>

          <div className="hidden md:block" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
            <div
              className="mb-8 flex w-max gap-6 px-6"
              style={{
                animation: "mauveMarqueeLeft 34s linear infinite",
                animationPlayState: isPaused ? "paused" : "running",
              }}
            >
              {desktopRowOne.map((item, index) => (
                <WorkPreviewCard
                  key={`row1-${index}`}
                  item={item}
                  index={index}
                  onPreviewStart={() => setIsPaused(true)}
                  onPreviewEnd={() => setIsPaused(false)}
                />
              ))}
            </div>

            <div
              className="flex w-max gap-6 px-6"
              style={{
                animation: "mauveMarqueeRight 40s linear infinite",
                animationPlayState: isPaused ? "paused" : "running",
              }}
            >
              {desktopRowTwo.map((item, index) => (
                <WorkPreviewCard
                  key={`row2-${index}`}
                  item={item}
                  index={index}
                  onPreviewStart={() => setIsPaused(true)}
                  onPreviewEnd={() => setIsPaused(false)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingContactWidget() {
  const [open, setOpen] = useState(false);
  const [company, setCompany] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const handleSend = () => {
    const subject = service ? `Inquiry — ${service}` : "Inquiry";
    const body = `Hey, let’s connect at the earliest.\n\nYour company name: ${company || ""}\nService inquiry: ${service || ""}\nPreferred date: ${date || ""}\nPreferred time: ${time || ""}\nAdditional details: ${notes || ""}`;
    openMailDraft(subject, body);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[320px] rounded-[28px] border border-white/10 bg-[#0b0b12]/95 p-4 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">Contact Mauve</p>
              <p className="mt-1 text-sm text-white/80">Answer a few quick questions.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3">
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Your company name"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35"
            />
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
            >
              <option value="" className="bg-[#0b0b12] text-white">Which service are you interested in?</option>
              <option value="3D & 2D Animation" className="bg-[#0b0b12] text-white">3D & 2D Animation</option>
              <option value="Colour DI & Finishing" className="bg-[#0b0b12] text-white">Colour DI & Finishing</option>
              <option value="Post Production" className="bg-[#0b0b12] text-white">Post Production</option>
              <option value="AI Content" className="bg-[#0b0b12] text-white">AI Content</option>
              <option value="VFX & Visual Cleanup" className="bg-[#0b0b12] text-white">VFX & Visual Cleanup</option>
            </select>
            <div className="grid grid-cols-2 gap-3">
              <input value={date} onChange={(e) => setDate(e.target.value)} type="date" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none" />
              <input value={time} onChange={(e) => setTime(e.target.value)} type="time" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none" />
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Anything else you want us to know?"
              rows={4}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35"
            />
            <Button onClick={handleSend} className="w-full rounded-full px-5 py-3">Open email draft</Button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-3 rounded-full border border-white/10 bg-white px-5 py-4 text-black shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="text-sm font-medium">Contact</span>
      </button>
    </div>
  );
}

function CTASection() {
  return (
    <section className="px-6 pb-20 pt-8 md:px-10 md:pb-24">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_20%_20%,rgba(217,70,239,0.18),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.16),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 shadow-2xl shadow-fuchsia-950/10 backdrop-blur-xl md:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">Mauve</p>
            <h2 className="mt-3 max-w-[13ch] text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Post-production that feels sharp, current, and impossible to ignore.
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <p className="max-w-xl text-base leading-8 text-white/75">
              Built for brands, agencies, and productions that need stronger visual finishing, smarter asset systems, and a more modern content pipeline.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                onClick={() =>
                  openMailDraft(
                    "Inquiry",
                    `Hey, let’s connect at the earliest.\n\nI’d like to start a project with Mauve.\n\nYour company name:\nService inquiry:\nProject timeline:`
                  )
                }
                className="rounded-full px-6 py-6"
              >
                Start a project
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  openMailDraft(
                    "Inquiry",
                    `Hey, let’s connect at the earliest.\n\nI’d like to know more about Mauve’s services.\n\nYour company name:\nService inquiry:\nProject details:`
                  )
                }
                className="rounded-full px-6 py-6"
              >
                View services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#05050a] text-white selection:bg-white/20 selection:text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.12),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.08),transparent_20%),linear-gradient(180deg,#05050a_0%,#07070b_50%,#05050a_100%)]" />

      <header className="sticky top-0 z-40 border-b border-white/8 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
          <div>
            <span className="text-sm uppercase tracking-[0.42em] text-white">Mauve</span>
          </div>
          <nav className="hidden items-center gap-7 text-sm text-white/70 md:flex">
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>
          <Button
            onClick={() =>
              openMailDraft(
                "Inquiry",
                `Hey, let’s connect at the earliest.\n\nI’d like to discuss a potential collaboration with Mauve.\n\nYour company name:\nWhat you’re looking for:\nTimeline:`
              )
            }
            className="rounded-full px-5 py-3"
          >
            Let’s build
          </Button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
          <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-xs uppercase tracking-[0.32em] text-white/45"
              >
                Post Production · DI · AI Content · VFX
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08 }}
                className="mt-5 max-w-[10ch] text-5xl font-semibold leading-[0.95] tracking-tight text-white md:text-7xl xl:text-[7.2rem]"
              >
                Mauve Post
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.16 }}
                className="mt-7 max-w-xl text-base leading-8 text-white/72 md:text-lg"
              >
                Delivering visual effects, animation, and creative technologies for film, TV, and immersive content.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24 }}
                className="mt-9 flex flex-wrap gap-3"
              >
                <Button
                  onClick={() =>
                    openMailDraft(
                      "Inquiry",
                      `Hey, let’s connect at the earliest.\n\nI’m exploring Mauve’s services and would like to know more.\n\nYour company name:\nService inquiry:\nProject brief:`
                    )
                  }
                  className="rounded-full px-6 py-6"
                >
                  Explore services
                </Button>
              </motion.div>
            </div>
            <HeroGraphic />
          </div>
        </section>

        <div id="services">
          <HorizontalServices />
        </div>

        <WorkShowcaseSection />
        <FloatingContactWidget />

        <div id="contact">
          <CTASection />
        </div>
      </main>
    </div>
  );
}
