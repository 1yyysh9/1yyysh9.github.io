const translations = {
  zh: {
    brand: "黃郁珊",
    navAbout: "關於",
    navWork: "事蹟",
    navContact: "聯絡",
    langButton: "EN",
    heroEyebrow: "互動設計師 / 產品思考者",
    heroTitle: "黃郁珊，把複雜想法整理成清楚、舒服的數位體驗。",
    heroLead: "我專注於介面設計、互動原型與資料敘事，喜歡用簡潔的畫面讓重點自然被看見。",
    heroCta: "聯絡我",
    heroAlt: "查看事蹟",
    cardLabel: "目前狀態",
    cardTitle: "接受產品設計與網站合作邀約",
    statProjects: "專案",
    statTalks: "演講",
    statYears: "年經驗",
    aboutEyebrow: "ABOUT",
    aboutTitle: "關於我",
    aboutIntroTitle: "簡介",
    aboutIntro: "黃郁珊是一位虛構的互動設計師，擅長把使用者研究、品牌語氣與前端原型整合成清楚的產品方向。",
    traitsTitle: "興趣",
    traitOne: "城市散步",
    traitTwo: "攝影",
    traitThree: "咖啡",
    traitFour: "互動原型",
    workEyebrow: "MILESTONES",
    workTitle: "事蹟",
    storyOneTitle: "城市資料儀表板設計",
    storyOneText: "替虛構城市團隊設計即時資料平台，讓交通、天氣與民眾回饋能被快速理解。",
    storyTwoTitle: "成立 Lumen Lab",
    storyTwoText: "每月發表小型網頁實驗，探索動態介面、聲音互動與 AI 輔助創作。",
    storyThreeTitle: "公益互動簡報",
    storyThreeText: "將長篇研究資料整理成可互動的故事，協助提案更清楚傳達影響力。",
    contactEyebrow: "CONTACT",
    contactTitle: "聯絡我",
    contactText: "歡迎透過 Email 或社群和我聊聊產品、設計、網站與新的合作可能。"
  },
  en: {
    brand: "Yu-Shan Huang",
    navAbout: "About",
    navWork: "Milestones",
    navContact: "Contact",
    langButton: "中",
    heroEyebrow: "Interaction Designer / Product Thinker",
    heroTitle: "Yu-Shan Huang shapes complex ideas into clear, calm digital experiences.",
    heroLead: "I focus on interface design, interactive prototypes, and data storytelling, using simple visuals to make the important things easy to see.",
    heroCta: "Contact Me",
    heroAlt: "View Milestones",
    cardLabel: "Current status",
    cardTitle: "Open to product design and website collaborations",
    statProjects: "Projects",
    statTalks: "Talks",
    statYears: "Years",
    aboutEyebrow: "ABOUT",
    aboutTitle: "About Me",
    aboutIntroTitle: "Profile",
    aboutIntro: "Yu-Shan Huang is a fictional interaction designer who blends user research, brand voice, and front-end prototypes into focused product direction.",
    traitsTitle: "Interests",
    traitOne: "City walks",
    traitTwo: "Photography",
    traitThree: "Coffee",
    traitFour: "Interactive prototypes",
    workEyebrow: "MILESTONES",
    workTitle: "Milestones",
    storyOneTitle: "City data dashboard design",
    storyOneText: "Designed a real-time data platform for a fictional city team, making traffic, weather, and public feedback easier to understand.",
    storyTwoTitle: "Founded Lumen Lab",
    storyTwoText: "Published monthly web experiments exploring motion interfaces, sound interaction, and AI-assisted creation.",
    storyThreeTitle: "Nonprofit interactive briefing",
    storyThreeText: "Turned long-form research into an interactive story that helped proposals communicate impact more clearly.",
    contactEyebrow: "CONTACT",
    contactTitle: "Contact",
    contactText: "Reach out by email or social platforms to talk about products, design, websites, and new collaboration ideas."
  }
};

const root = document.documentElement;
const langButton = document.querySelector("#lang-toggle");
const themeButton = document.querySelector("#theme-toggle");
let currentLang = "zh";

function setLanguage(lang) {
  currentLang = lang;
  root.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[lang][key];
  });

  if (window.gsap) {
    gsap.from("[data-i18n]", {
      y: 6,
      opacity: 0,
      duration: 0.22,
      stagger: 0.01,
      ease: "power2.out"
    });
  }
}

function toggleTheme() {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);

  if (window.gsap) {
    gsap.fromTo("body", { opacity: 0.88 }, { opacity: 1, duration: 0.25 });
  }
}

function animateCounters() {
  document.querySelectorAll("[data-counter]").forEach((el) => {
    const target = Number(el.dataset.counter);
    const update = (value) => {
      el.textContent = Math.round(value);
    };

    if (window.gsap && window.ScrollTrigger) {
      gsap.fromTo({ value: 0 }, { value: target }, {
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate() {
          update(this.targets()[0].value);
        }
      });
    } else {
      update(target);
    }
  });
}

function setupAnimations() {
  if (!window.gsap) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  gsap.from(".site-header", { y: -18, opacity: 0, duration: 0.5, ease: "power2.out" });
  gsap.from(".hero-copy > *, .profile-card", {
    y: 24,
    opacity: 0,
    duration: 0.72,
    stagger: 0.08,
    ease: "power3.out"
  });

  gsap.utils.toArray(".panel, .timeline-item").forEach((item) => {
    gsap.from(item, {
      y: 30,
      opacity: 0,
      duration: 0.55,
      ease: "power2.out",
      scrollTrigger: { trigger: item, start: "top 88%" }
    });
  });
}

langButton.addEventListener("click", () => {
  setLanguage(currentLang === "zh" ? "en" : "zh");
});

themeButton.addEventListener("click", toggleTheme);

const savedTheme = localStorage.getItem("theme");
root.dataset.theme = savedTheme || "light";

window.addEventListener("load", () => {
  setLanguage(currentLang);
  setupAnimations();
  animateCounters();
});
