/* ============================================================
   在这里修改你的个人信息：
   1. roles —— 首屏打字机轮播的头衔/标签
   2. articles —— 「文章分享」板块的标题、日期、摘要和正文
   3. MY_EMAIL —— 点击“复制邮箱地址”时复制的邮箱
   ============================================================ */

const MY_EMAIL = "hello@example.com";

const roles = [
  "Web 开发者",
  "开源爱好者",
  "终身学习者",
  "产品创造者"
];

const articles = [
  {
    title: "我的第一个 GitHub Pages 个人网站上线了！",
    date: "2026-12-26",
    tag: "建站记录",
    summary: "从零开始用 HTML、CSS 和 GitHub Pages 搭建免费个人主页的完整过程与心得。",
    body: [
      "一直想拥有一个属于自己的个人主页，不需要复杂的服务器，也不用付托管费用。这次我用 GitHub Pages 把想法变成了现实！",
      "整个流程非常简单：准备一个 index.html，新建一个名为 用户名.github.io 的仓库，把代码传上去，再在 Settings → Pages 里开启部署，几分钟后就能通过专属链接访问了。",
      "接下来我计划继续打磨这个网站：把项目列表换成自己真正做过的作品，定期在这里记录学习和踩坑笔记。如果你也想做，欢迎一起交流！"
    ]
  },
  {
    title: "新手如何快速上手 HTML 与 CSS？",
    date: "2026-12-20",
    tag: "学习笔记",
    summary: "梳理前端入门最核心的几个概念：标签结构、盒模型、Flex 布局与响应式设计。",
    body: [
      "HTML 负责网页的骨架，CSS 负责网页的皮肤。刚开始不用死记所有标签，掌握常用的 div、section、h1-h3、p、a、img、button 就能拼出大部分页面。",
      "CSS 方面最推荐优先吃透三点：",
      "1. 盒模型：每个元素都是 content + padding + border + margin 组成的盒子。",
      "2. Flex 布局：用 display: flex 配合 justify-content 和 align-items，轻松搞定水平和垂直居中、卡片排列。",
      "3. 媒体查询：用 @media (max-width: 820px) 给手机端单独写一套样式，让网站在手机上也能好看地显示。"
    ]
  },
  {
    title: "保持持续学习的三个小习惯",
    date: "2026-12-15",
    tag: "随笔",
    summary: "关于输出倒逼输入、做小项目和复盘的一些思考。",
    body: [
      "学技术最怕的是只看不动手。看完十篇教程，不如自己动手敲出一个能跑的小东西。",
      "我的做法是：每学一个新知识点，就立刻用它改造一下现有的小项目，或者写一篇简短的笔记。把模糊的理解变成清晰的文字，本身就是一种高效的查漏补缺。",
      "另外，善用 GitHub 给自己存一个长期迭代的个人仓库，过几个月回头看 commit 记录，会非常有成就感。"
    ]
  }
];

// ---------- 首屏打字机效果 ----------
const typingEl = document.getElementById("typingText");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const currentRole = roles[roleIndex];
  if (!isDeleting) {
    charIndex++;
    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1800);
      typingEl.innerHTML = currentRole + '<span class="typing-cursor"></span>';
      return;
    }
  } else {
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  typingEl.innerHTML = currentRole.slice(0, charIndex) + '<span class="typing-cursor"></span>';
  setTimeout(typeLoop, isDeleting ? 70 : 140);
}
typeLoop();

// ---------- 浅色 / 深色主题切换 ----------
const themeBtn = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

function updateThemeIcon() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  themeBtn.textContent = isDark ? "☀️" : "🌙";
}
updateThemeIcon();

themeBtn.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const next = isDark ? "light" : "dark";
  if (next === "light") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  localStorage.setItem("theme", next);
  updateThemeIcon();
});

// ---------- 移动端菜单 ----------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ---------- 渲染文章列表 & 阅读弹窗 ----------
const articlesList = document.getElementById("articlesList");
const modal = document.getElementById("articleModal");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

articles.forEach((article, index) => {
  const item = document.createElement("div");
  item.className = "card article-item";
  item.innerHTML = `
    <div>
      <h3>${article.title}</h3>
      <p>${article.summary}</p>
    </div>
    <div class="article-meta">
      <div>${article.date}</div>
      <span>阅读全文 →</span>
    </div>
  `;
  item.addEventListener("click", () => openArticle(index));
  articlesList.appendChild(item);
});

function openArticle(index) {
  const article = articles[index];
  modalTitle.textContent = article.title;
  modalMeta.textContent = `${article.date} · ${article.tag}`;
  modalBody.innerHTML = article.body.map(p => `<p>${p}</p>`).join("");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// ---------- 复制邮箱 & 页脚年份 ----------
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(MY_EMAIL);
    showToast("✅ 邮箱已复制：" + MY_EMAIL);
  } catch (err) {
    showToast("邮箱地址：" + MY_EMAIL);
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
