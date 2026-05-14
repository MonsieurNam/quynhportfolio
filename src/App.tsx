import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hls from "hls.js";
import type { FormEvent } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const hlsSource = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

const assetUrl = (name: string) => new URL(`../assets/images/${name}`, import.meta.url).href;

const works = [
  {
    title: "Content Ads",
    subtitle: "Fanpage Mị - Hoa Handmade",
    image: assetUrl("z7823005844665_d8ab2691cd12736a0a175171d5db1590.jpg"),
    href: "https://www.facebook.com/Mijhoahandmade?mibextid=kFxxJD",
    description: "Viết bài giới thiệu sản phẩm hoa handmade, chọn hình ảnh đi kèm và đăng lên fanpage.",
  },
  {
    title: "Sản phẩm hoa kẽm nhung",
    subtitle: "Phân tích khách hàng",
    image: assetUrl("005-773e8f698859.jpg"),
    href: "#work",
    description: "Sản phẩm có thiết kế riêng, giữ được lâu và hợp với nhóm khách trẻ thích quà tặng bền.",
  },
  {
    title: "Visual Content",
    subtitle: "Ảnh sản phẩm hoa",
    image: assetUrl("004-727b1dfd7b8b.png"),
    href: "#explorations",
    description: "Chỉnh ảnh, chọn góc nhìn rõ bó hoa và thử cách trình bày để khách dễ hình dung sản phẩm.",
  },
  {
    title: "The Team - DA22QKDB",
    subtitle: "Giải nhất cuộc thi nhóm",
    image: assetUrl("award-first-prize.svg"),
    href: "#resume",
    description: "Cùng lớp xây dựng kịch bản cho cuộc thi Nghề tôi chọn, nơi tôi học qua lăng kính.",
  },
];

const journalEntries = [
  {
    title: "Tôi học được gì khi viết bài cho fanpage bán hoa handmade",
    date: "Content Ads",
    readTime: "03 phút",
    image: assetUrl("z7823005826627_e3af6cedf1d66b312866c51124e222f1.jpg"),
  },
  {
    title: "Vì sao hoa kẽm nhung hợp với nhóm khách trẻ thích quà bền",
    date: "Insight",
    readTime: "04 phút",
    image: assetUrl("002-b50d18b78ef6.jpg"),
  },
  {
    title: "Từ hoạt động lớp đến giải nhất phần thi nhóm",
    date: "Teamwork",
    readTime: "02 phút",
    image: assetUrl("003-2874f9552f4b.jpg"),
  },
  {
    title: "Các mục tiêu học tập tôi đang theo đuổi trước khi tốt nghiệp",
    date: "Roadmap",
    readTime: "03 phút",
    image: assetUrl("z7823005833168_f44fe8ddf676bf626b948dd1de0999df.jpg"),
  },
];

const explorations = [
  assetUrl("005-773e8f698859.jpg"),
  assetUrl("002-b50d18b78ef6.jpg"),
  assetUrl("004-727b1dfd7b8b.png"),
  assetUrl("z7823005833971_e51567d4770d967f0b49fb662f803655.jpg"),
  assetUrl("z7823005836505_7e74e3cf677bdc8006526c7a67019619.jpg"),
  assetUrl("z7823005840018_d39b8832d7986b6cc4f7d9779127257a.jpg"),
];

const proofImages = [
  assetUrl("z7823005835825_d9b9ec87a0a6cfe1414c0fd33d9156e6.jpg"),
  assetUrl("z7823005836717_e1a80ddf333a710ffd7f88d60e586a03.jpg"),
  assetUrl("z7823005837789_7be16e433c2c4457823e16d08d2be85e.jpg"),
  assetUrl("002-260f1f5ecd00.jpg"),
  assetUrl("003-c55361636d55.jpg"),
  assetUrl("003-9fd4217efc5d.png"),
];

const aboutImages = {
  avatarFront: assetUrl("002-648e487a8ff0.jpg"),
  avatarBack: assetUrl("003-c55361636d55.jpg"),
  laptop: assetUrl("002-5840728e4055.jpg"),
  team: assetUrl("003-2874f9552f4b.jpg"),
};

function useHlsVideo(videoRef: React.RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(hlsSource);
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = hlsSource;
    }

    return () => {
      hls?.destroy();
    };
  }, [videoRef]);
}

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const words = ["Design", "Create", "Inspire"];

  useEffect(() => {
    const wordTimer = window.setInterval(() => {
      setWordIndex((current) => (current + 1) % words.length);
    }, 900);

    let frame = 0;
    const start = performance.now();
    const duration = 2700;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(progress * 100));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(onComplete, 400);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(wordTimer);
    };
  }, [onComplete, words.length]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-bg"
      exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }}
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="absolute left-6 top-6 text-xs uppercase tracking-[0.3em] text-muted"
      >
        Portfolio
      </motion.div>
      <div className="absolute inset-0 grid place-items-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={words[wordIndex]}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="font-display text-4xl italic text-text-primary/80 md:text-6xl lg:text-7xl"
          >
            {words[wordIndex]}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="absolute bottom-10 right-6 font-display text-6xl tabular-nums text-text-primary md:text-8xl lg:text-9xl">
        {String(count).padStart(3, "0")}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-stroke/50">
        <motion.div
          className="h-full origin-left accent-gradient"
          style={{
            scaleX: count / 100,
            boxShadow: "0 0 8px rgba(137, 170, 204, 0.35)",
          }}
        />
      </div>
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const links = [
    { label: "Home", href: "#home" },
    { label: "Work", href: "#work" },
    { label: "Resume", href: "#resume" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (label: string, href: string) => {
    setActive(label);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
      <div
        className={`inline-flex items-center rounded-full border border-white/10 bg-surface px-2 py-2 backdrop-blur-md transition-shadow ${
          scrolled ? "shadow-md shadow-black/10" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => handleClick("Home", "#home")}
          className="group grid h-9 w-9 place-items-center rounded-full p-[2px] accent-gradient transition hover:scale-110"
          aria-label="Home"
        >
          <span className="grid h-full w-full place-items-center rounded-full bg-bg font-display text-[13px] italic">NQ</span>
        </button>
        <span className="mx-1 hidden h-5 w-px bg-stroke sm:block" />
        {links.map((link) => (
          <button
            key={link.label}
            type="button"
            onClick={() => handleClick(link.label, link.href)}
            className={`rounded-full px-3 py-1.5 text-xs transition sm:px-4 sm:py-2 sm:text-sm ${
              active === link.label ? "bg-stroke/50 text-text-primary" : "text-muted hover:bg-stroke/50 hover:text-text-primary"
            }`}
          >
            {link.label}
          </button>
        ))}
        <span className="mx-1 hidden h-5 w-px bg-stroke sm:block" />
        <a href="mailto:QuynhhQuynhh04@gmail.com" className="relative rounded-full p-[2px] text-xs sm:text-sm">
          <span className="absolute inset-0 rounded-full opacity-0 animated-gradient-border transition-opacity hover:opacity-100" />
          <span className="relative inline-flex rounded-full bg-surface px-3 py-1.5 backdrop-blur-md sm:px-4 sm:py-2">
            Say hi ↗
          </span>
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["Content", "Marketing", "Visual", "Student"];
  useHlsVideo(videoRef);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [roles.length]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline.fromTo(".name-reveal", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2, delay: 0.1 });
      timeline.fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1 },
        0.3,
      );
    });
    const fallback = window.setTimeout(() => {
      gsap.set([".name-reveal", ".blur-in"], { opacity: 1, filter: "blur(0px)", y: 0 });
    }, 1600);

    return () => {
      window.clearTimeout(fallback);
      ctx.revert();
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <video
        ref={videoRef}
        className="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-muted">COLLECTION '26</p>
        <h1 className="name-reveal mb-6 font-display text-5xl italic leading-[0.9] tracking-tight text-text-primary sm:text-6xl md:text-8xl lg:text-9xl">
          Ngô Như Quỳnh
        </h1>
        <p className="blur-in mb-4 text-lg text-text-primary/90 md:text-2xl">
          A{" "}
          <span key={roleIndex} className="inline-block animate-role-fade-in font-display italic text-text-primary">
            {roles[roleIndex]}
          </span>{" "}
          learner lives in Trà Vinh.
        </p>
        <p className="blur-in mb-12 max-w-md text-sm text-muted md:text-base">
          Portfolio này tập hợp fanpage Mị - Hoa Handmade, bài phân tích khách hàng, hình ảnh sản phẩm và các hoạt động tôi đã tham gia.
        </p>
        <div className="blur-in inline-flex flex-wrap justify-center gap-4">
          <a
            href="#work"
            className="relative rounded-full p-[2px] transition hover:scale-105"
          >
            <span className="absolute inset-0 rounded-full opacity-0 animated-gradient-border transition-opacity hover:opacity-100" />
            <span className="relative inline-flex rounded-full bg-text-primary px-7 py-3.5 text-sm font-semibold text-bg transition hover:bg-bg hover:text-text-primary">
              See Works
            </span>
          </a>
          <a
            href="mailto:QuynhhQuynhh04@gmail.com"
            className="relative rounded-full p-[2px] transition hover:scale-105"
          >
            <span className="absolute inset-0 rounded-full opacity-0 animated-gradient-border transition-opacity hover:opacity-100" />
            <span className="relative inline-flex rounded-full border-2 border-stroke bg-bg px-7 py-3.5 text-sm font-semibold text-text-primary">
              Reach out...
            </span>
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">SCROLL</p>
        <div className="relative mx-auto h-10 w-px overflow-hidden bg-stroke">
          <div className="absolute inset-x-0 h-1/2 animate-scroll-down accent-gradient" />
        </div>
      </div>
    </section>
  );
}

function AboutMe() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section id="about" className="relative overflow-hidden bg-bg py-16 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px accent-gradient opacity-40" />
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 md:grid-cols-[0.88fr_1.12fr] md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">About me</span>
          </div>
          <h2 className="mb-5 text-4xl font-semibold leading-tight text-text-primary md:text-6xl">
            Một sinh viên <span className="font-display italic">Content Marketing</span> đang học bằng dự án thật.
          </h2>
          <p className="mb-8 max-w-xl text-sm leading-7 text-muted md:text-base">
            Tôi quan tâm đến cách nội dung, hình ảnh và insight khách hàng cùng tạo ra một trải nghiệm bán hàng rõ ràng hơn. Portfolio này gom lại những phần tôi đã làm: viết bài fanpage, phân tích sản phẩm hoa kẽm nhung, thiết kế visual và hoạt động nhóm.
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {["Content Ads", "Customer Insight", "Visual Content", "Teamwork"].map((item) => (
              <div key={item} className="rounded-full border border-stroke bg-surface/60 px-4 py-3 text-text-primary">
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="about-overlay-stack relative mx-auto h-[560px] w-full max-w-[560px] md:h-[620px]"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="absolute left-3 top-10 h-[360px] w-[68%] -rotate-8 overflow-hidden rounded-[28px] border border-stroke bg-surface shadow-2xl shadow-black/40 md:left-0 md:h-[420px]">
            <img src={aboutImages.laptop} alt="Không gian làm việc với laptop" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 text-xs uppercase tracking-[0.25em] text-text-primary/70">Laptop work</p>
          </div>

          <div className="absolute right-0 top-24 h-[340px] w-[64%] rotate-7 overflow-hidden rounded-[28px] border border-stroke bg-surface shadow-2xl shadow-black/50 md:h-[400px]">
            <img src={aboutImages.team} alt="Hoạt động nhóm và trải nghiệm sinh viên" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-bg/20" />
            <p className="absolute bottom-5 right-5 text-right text-xs uppercase tracking-[0.25em] text-text-primary/70">Team moment</p>
          </div>

          <button
            type="button"
            onClick={() => setIsFlipped((current) => !current)}
            className="about-flip-card absolute bottom-0 left-1/2 h-[380px] w-[72%] max-w-[330px] -translate-x-1/2 rounded-[32px] p-[2px] text-left [perspective:1200px] focus:outline-none focus:ring-2 focus:ring-white/40"
            aria-label="Lật xem ảnh đại diện"
          >
            <motion.div
              className="relative h-full w-full rounded-[30px] [transform-style:preserve-3d]"
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="absolute inset-0 overflow-hidden rounded-[30px] border border-white/15 bg-surface shadow-2xl shadow-black/60 [backface-visibility:hidden]">
                <img src={aboutImages.avatarFront} alt="Ảnh đại diện Ngô Như Quỳnh" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/5 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="mb-2 text-xs uppercase tracking-[0.25em] text-muted">Ảnh đại diện</p>
                  <h3 className="font-display text-3xl italic text-text-primary">Ngô Như Quỳnh</h3>
                </div>
              </div>
              <div className="absolute inset-0 overflow-hidden rounded-[30px] border border-white/15 bg-surface shadow-2xl shadow-black/60 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <img src={aboutImages.avatarBack} alt="Ảnh cá nhân thứ hai của Ngô Như Quỳnh" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="mb-2 text-xs uppercase tracking-[0.25em] text-muted">Tap to flip</p>
                  <h3 className="text-lg font-semibold text-text-primary">Sinh viên Quản trị kinh doanh</h3>
                  <p className="mt-2 text-sm text-text-primary/70">Tập trung vào content, insight khách hàng và cách trình bày sản phẩm.</p>
                </div>
              </div>
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  italic,
  text,
  action,
}: {
  eyebrow: string;
  title: string;
  italic: string;
  text: string;
  action?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="mb-10 flex items-end justify-between gap-6"
    >
      <div>
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-stroke" />
          <span className="text-xs uppercase tracking-[0.3em] text-muted">{eyebrow}</span>
        </div>
        <h2 className="mb-4 text-4xl font-semibold leading-tight text-text-primary md:text-6xl">
          {title} <span className="font-display italic">{italic}</span>
        </h2>
        <p className="max-w-xl text-sm text-muted md:text-base">{text}</p>
      </div>
      {action ? (
        <a href={action} className="relative hidden rounded-full p-[2px] md:inline-flex">
          <span className="absolute inset-0 rounded-full opacity-0 animated-gradient-border transition-opacity hover:opacity-100" />
          <span className="relative rounded-full bg-bg px-5 py-3 text-sm text-text-primary">View all ↗</span>
        </a>
      ) : null}
    </motion.div>
  );
}

function SelectedWorks() {
  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured"
          italic="projects"
          text="Các dự án và minh chứng được chọn từ fanpage, bài phân tích khách hàng, thiết kế hình ảnh và hoạt động nhóm."
          action="#explorations"
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {works.map((work, index) => (
            <motion.a
              key={work.title}
              href={work.href}
              target={work.href.startsWith("http") ? "_blank" : undefined}
              rel={work.href.startsWith("http") ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl border border-stroke bg-surface ${
                index % 4 === 0 || index % 4 === 3 ? "md:col-span-7" : "md:col-span-5"
              } ${index % 2 === 0 ? "aspect-[1.1]" : "aspect-[0.88]"}`}
            >
              <img src={work.image} alt={work.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div
                className="absolute inset-0 opacity-20 mix-blend-multiply"
                style={{ backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)", backgroundSize: "4px 4px" }}
              />
              <div className="absolute inset-0 grid place-items-center bg-bg/70 opacity-0 backdrop-blur-lg transition duration-300 group-hover:opacity-100">
                <div className="relative rounded-full p-[2px] animated-gradient-border">
                  <span className="block rounded-full bg-white px-5 py-3 text-sm text-bg">
                    View — <span className="font-display italic">{work.title}</span>
                  </span>
                </div>
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <p className="mb-2 text-xs uppercase tracking-[0.25em] text-text-primary/70">{work.subtitle}</p>
                <h3 className="text-2xl font-semibold text-text-primary">{work.title}</h3>
                <p className="mt-2 max-w-md text-sm text-text-primary/70">{work.description}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journal() {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Journal"
          title="Recent"
          italic="thoughts"
          text="Một vài ghi chú ngắn về cách tôi học Content Marketing qua dự án, hoạt động và sản phẩm thật."
          action="#resume"
        />
        <div className="space-y-4">
          {journalEntries.map((entry) => (
            <motion.article
              key={entry.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group flex items-center gap-6 rounded-[40px] border border-stroke bg-surface/30 p-4 transition hover:bg-surface sm:rounded-full"
            >
              <img src={entry.image} alt="" className="h-20 w-20 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-lg font-medium text-text-primary md:text-2xl">{entry.title}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{entry.date}</p>
              </div>
              <span className="hidden text-sm text-muted sm:block">{entry.readTime}</span>
              <span className="text-muted transition group-hover:translate-x-1">↗</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Explorations() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: contentRef.current,
          pinSpacing: false,
        });
      }

      itemRefs.current.forEach((item, index) => {
        if (!item) return;
        gsap.to(item, {
          y: index % 2 === 0 ? -180 : 180,
          rotate: index % 2 === 0 ? -5 : 5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="explorations" className="relative min-h-[300vh] bg-bg">
      <div ref={contentRef} className="sticky top-0 z-10 grid h-screen place-items-center px-6 text-center">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted">Explorations</p>
          <h2 className="mb-5 text-5xl font-semibold text-text-primary md:text-7xl">
            Visual <span className="font-display italic">playground</span>
          </h2>
          <p className="mx-auto mb-8 max-w-lg text-sm text-muted md:text-base">
            Các hình ảnh gốc từ sản phẩm, hoạt động và quá trình làm portfolio. Bấm vào ảnh để xem lớn hơn.
          </p>
          <a href="https://sites.google.com/view/nhqunh112222068/trang-ch%E1%BB%A7?authuser=0" target="_blank" rel="noreferrer" className="rounded-full border border-stroke px-5 py-3 text-sm text-text-primary">
            Original site ↗
          </a>
        </div>
      </div>
      <div className="absolute inset-x-0 top-0 z-20 mx-auto grid max-w-[1400px] grid-cols-2 gap-12 px-6 py-40 md:gap-40">
        {explorations.map((image, index) => (
          <button
            key={image}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            type="button"
            onClick={() => setLightbox(image)}
            className={`aspect-square max-w-[320px] overflow-hidden rounded-3xl border border-stroke bg-surface ${
              index % 2 === 0 ? "justify-self-start" : "mt-64 justify-self-end"
            }`}
            style={{ transform: `rotate(${index % 2 === 0 ? -3 : 3}deg)` }}
          >
            <img src={image} alt="Portfolio exploration" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {lightbox ? (
          <motion.button
            className="fixed inset-0 z-[9998] grid place-items-center bg-black/80 p-6"
            onClick={() => setLightbox(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            type="button"
          >
            <img src={lightbox} alt="Ảnh minh chứng phóng to" className="max-h-[86vh] max-w-[92vw] rounded-3xl object-contain" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function Stats() {
  const stats = [
    ["03", "Case học tập", "Content Ads, phân tích khách hàng, visual content."],
    ["01", "Giải nhất", "The Team - DA22QKDB trong cuộc thi nhóm."],
    ["05", "Mục tiêu", "Tốt nghiệp, kỹ năng mềm, tin học, Anh văn B1, nghề Content."],
  ];

  return (
    <section id="resume" className="bg-bg py-16 md:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 px-6 md:grid-cols-3 md:px-10 lg:px-16">
        {stats.map(([number, label, text]) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-stroke bg-surface p-8"
          >
            <p className="mb-4 font-display text-7xl italic text-text-primary">{number}</p>
            <h3 className="mb-3 text-xl font-semibold text-text-primary">{label}</h3>
            <p className="text-sm text-muted">{text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ContactFooter() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const [formStatus, setFormStatus] = useState("");
  useHlsVideo(videoRef);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio contact - ${name || "Người xem portfolio"}`);
    const body = encodeURIComponent(`Họ tên: ${name}\nEmail: ${email}\n\nNội dung:\n${message}`);

    window.location.href = `mailto:ngnam2k4@gmail.com?subject=${subject}&body=${body}`;
    setFormStatus("Ứng dụng email đã được mở với nội dung liên hệ.");
    form.reset();
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-bg pb-8 pt-16 md:pb-12 md:pt-20">
      <video
        ref={videoRef}
        className="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 scale-y-[-1] object-cover opacity-40"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-black/60" />
      <div ref={marqueeRef} className="relative z-10 mb-16 flex w-max whitespace-nowrap font-display text-7xl italic text-text-primary/10 md:text-9xl">
        {Array.from({ length: 10 }).map((_, index) => (
          <span key={index}>BUILDING THE FUTURE •&nbsp;</span>
        ))}
      </div>
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 text-center md:px-10 lg:px-16">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted">Contact</p>
        <h2 className="mx-auto mb-8 max-w-3xl text-5xl font-semibold text-text-primary md:text-7xl">
          Trao đổi thêm về <span className="font-display italic">Content Marketing</span>
        </h2>
        <a href="mailto:QuynhhQuynhh04@gmail.com" className="relative inline-flex rounded-full p-[2px]">
          <span className="absolute inset-0 rounded-full animated-gradient-border" />
          <span className="relative rounded-full bg-bg px-7 py-3.5 text-sm font-semibold text-text-primary">
            QuynhhQuynhh04@gmail.com ↗
          </span>
        </a>
        <form onSubmit={handleContactSubmit} className="mx-auto mt-10 grid max-w-2xl gap-3 text-left">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              name="name"
              required
              placeholder="Họ tên"
              className="rounded-3xl border border-stroke bg-bg/80 px-5 py-4 text-sm text-text-primary outline-none transition placeholder:text-muted focus:border-white/30"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Email của bạn"
              className="rounded-3xl border border-stroke bg-bg/80 px-5 py-4 text-sm text-text-primary outline-none transition placeholder:text-muted focus:border-white/30"
            />
          </div>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Nội dung muốn trao đổi"
            className="resize-none rounded-3xl border border-stroke bg-bg/80 px-5 py-4 text-sm text-text-primary outline-none transition placeholder:text-muted focus:border-white/30"
          />
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" className="rounded-full bg-text-primary px-7 py-3.5 text-sm font-semibold text-bg transition hover:scale-105">
              Gửi qua email
            </button>
            {formStatus ? <p className="text-xs text-muted">{formStatus}</p> : null}
          </div>
        </form>
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-stroke pt-6 text-sm text-muted md:flex-row">
          <div className="flex gap-5">
            <a href="https://www.facebook.com/Mijhoahandmade?mibextid=kFxxJD" target="_blank" rel="noreferrer">Facebook</a>
            <a href="mailto:ngnam2k4@gmail.com">Email notice</a>
            <a href="tel:0343255801">0343255801</a>
            <a href="https://sites.google.com/view/nhqunh112222068/trang-ch%E1%BB%A7?authuser=0" target="_blank" rel="noreferrer">Original Site</a>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-500" />
            <span>Available for internship / content roles</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ProofMarquee() {
  return (
    <div className="overflow-hidden border-y border-stroke bg-bg py-4">
      <div className="flex w-max gap-4 [animation:gradient-shift_20s_linear_infinite]">
        {[...proofImages, ...proofImages].map((image, index) => (
          <img key={`${image}-${index}`} src={image} alt="" className="h-40 w-64 rounded-3xl border border-stroke object-cover" />
        ))}
      </div>
    </div>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(() => !new URLSearchParams(window.location.search).has("skipLoading"));

  return (
    <>
      <AnimatePresence>{isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}</AnimatePresence>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.7 }}
        className="bg-bg text-text-primary"
      >
        <Navbar />
        <Hero />
        <AboutMe />
        <SelectedWorks />
        <Journal />
        <ProofMarquee />
        <Explorations />
        <Stats />
        <ContactFooter />
      </motion.main>
    </>
  );
}

export default App;
