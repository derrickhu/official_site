(() => {
  const nav = document.getElementById("site-nav");
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");

  const onScroll = () => {
    if (!nav || document.body.classList.contains("page-legal")) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    links.querySelectorAll("a, button").forEach((anchor) => {
      anchor.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  const ARTICLES = Array.isArray(window.LUCKYGUA_ARTICLES) ? window.LUCKYGUA_ARTICLES : [];
  const renderCover =
    typeof window.LUCKYGUA_RENDER_COVER === "function"
      ? window.LUCKYGUA_RENDER_COVER
      : () => "";

  const STORAGE_USER_KEY = "luckygua_portal_user_v1";
  const STORAGE_SUBS_KEY = "luckygua_portal_submissions_v1";

  const readUser = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_USER_KEY) || "null");
    } catch {
      return null;
    }
  };

  const saveUser = (user) => {
    if (!user) {
      localStorage.removeItem(STORAGE_USER_KEY);
    } else {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    }
    syncAuthNav();
  };

  const readSubmissions = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_SUBS_KEY) || "[]");
    } catch {
      return [];
    }
  };

  const saveSubmissions = (list) => {
    localStorage.setItem(STORAGE_SUBS_KEY, JSON.stringify(list));
  };

  const navAuthBtn = document.getElementById("nav-auth-btn");
  const syncAuthNav = () => {
    if (!navAuthBtn) return;
    const u = readUser();
    navAuthBtn.textContent = u ? `会员中心 · ${u.nickname}` : "登录 / 注册";
  };

  const backdrop = document.getElementById("modal-backdrop");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  const closeModal = () => {
    if (!backdrop) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
  };

  const openModal = (html) => {
    if (!backdrop || !modalBody) return;
    modalBody.innerHTML = html;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  };

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop && !backdrop.hidden) closeModal();
  });

  const escapeHtml = (s) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // —— 首页：资讯与攻略卡片列表（点击直达独立阅读页 ./article.html?id=...） ——
  const gridEl = document.getElementById("article-grid");
  const emptyEl = document.getElementById("portal-empty");
  const tabsEl = document.getElementById("portal-tabs");
  const searchInput = document.getElementById("portal-search-input");

  let activeCat = "all";
  let keyword = "";

  const renderArticles = () => {
    if (!gridEl) return;
    const kw = keyword.trim().toLowerCase();
    const list = ARTICLES.filter((a) => {
      const catOk =
        activeCat === "all" ||
        (activeCat === "vip" ? a.vip : a.category === activeCat);
      const kwOk =
        !kw ||
        a.title.toLowerCase().includes(kw) ||
        a.summary.toLowerCase().includes(kw) ||
        a.categoryLabel.toLowerCase().includes(kw) ||
        (a.tags || []).some((t) => t.toLowerCase().includes(kw));
      return catOk && kwOk;
    });

    if (emptyEl) emptyEl.hidden = list.length > 0;
    gridEl.innerHTML = list
      .map(
        (a) => `
      <article class="article-card">
        <a class="article-cover-link" href="./article.html?id=${encodeURIComponent(a.id)}" aria-label="${escapeHtml(a.title)}">
          ${renderCover(a.coverKey)}
        </a>
        <div class="article-card-body">
          <div class="article-meta">
            <span class="article-badge ${a.vip ? "article-badge--vip" : ""}">${escapeHtml(a.categoryLabel)}</span>
            <span>${escapeHtml(a.date)}</span>
            <span>${escapeHtml(a.readTime || "5 分钟阅读")}</span>
          </div>
          <h3>
            <a class="article-title-link" href="./article.html?id=${encodeURIComponent(a.id)}">${escapeHtml(a.title)}</a>
          </h3>
          <p>${escapeHtml(a.summary)}</p>
          <div class="article-tags">
            ${(a.tags || []).slice(0, 3).map((t) => `<span class="article-tag"># ${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="article-footer">
            <span>${escapeHtml(a.author)}</span>
            <a class="article-read-btn" href="./article.html?id=${encodeURIComponent(a.id)}">
              ${a.vip ? "试读并解锁 →" : "阅读全文 →"}
            </a>
          </div>
        </div>
      </article>`
      )
      .join("");
  };

  if (tabsEl) {
    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".portal-tab");
      if (!btn) return;
      activeCat = btn.dataset.cat || "all";
      tabsEl.querySelectorAll(".portal-tab").forEach((t) => {
        const active = t === btn;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderArticles();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      keyword = searchInput.value || "";
      renderArticles();
    });
  }

  // —— 独立文章页渲染（article.html?id=art-01） ——
  const readerEl = document.getElementById("article-reader");
  if (readerEl && ARTICLES.length > 0) {
    const params = new URLSearchParams(window.location.search);
    const artId = params.get("id") || ARTICLES[0].id;
    const art = ARTICLES.find((a) => a.id === artId) || ARTICLES[0];

    document.title = `${art.title} | 幸运呱科技`;
    const crumbCat = document.getElementById("crumb-category");
    if (crumbCat) crumbCat.textContent = art.categoryLabel;

    const user = readUser();
    const isBookmarked = user && Array.isArray(user.bookmarks) && user.bookmarks.includes(art.id);

    const sectionsHtml = (art.sections || [])
      .map((sec, idx) => {
        const secId = `sec-${idx + 1}`;
        const paras = (sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
        const bullets = sec.bullets
          ? `<ul class="reader-bullets">${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
          : "";
        const callout = sec.callout
          ? `<div class="reader-callout">${escapeHtml(sec.callout)}</div>`
          : "";
        const table = sec.table
          ? `<div class="reader-table-wrap"><table class="reader-table">
              <thead><tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
              <tbody>${sec.table.rows
                .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
                .join("")}</tbody>
            </table></div>`
          : "";
        return `<section class="reader-section" id="${secId}">
          <h2>${escapeHtml(sec.heading)}</h2>
          ${paras}${table}${bullets}${callout}
        </section>`;
      })
      .join("");

    const vipGateHtml = art.vip
      ? `<div class="reader-vip-paywall">
          <span class="article-badge article-badge--vip">会员专享 · 剩余深度章节</span>
          <h3>开通「幸运呱研习社」个人会员，解锁完整专栏与附表</h3>
          <p style="margin:0;font-size:0.93rem;color:var(--ink-soft);">本篇已免费试读前两章，以下深度章节与实测模型对会员开放：</p>
          <ul class="reader-vip-outline">
            ${(art.lockedOutline || []).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
          </ul>
          <div class="account-actions" style="margin-top:0;">
            <button type="button" class="btn btn-primary btn-sm" id="reader-unlock-btn">申请开通会员（¥19/月）</button>
            <a class="btn btn-ghost btn-sm" href="./index.html#membership">对比全部服务方案</a>
          </div>
        </div>`
      : "";

    readerEl.innerHTML = `
      <div class="reader-head-meta">
        <span class="article-badge ${art.vip ? "article-badge--vip" : ""}">${escapeHtml(art.categoryLabel)}</span>
        <span>发布于 ${escapeHtml(art.date)}</span>
        <span>·</span>
        <span>${escapeHtml(art.readTime || "6 分钟阅读")}</span>
        <span>·</span>
        <span>阅读 ${escapeHtml(art.views)}</span>
      </div>
      <h1 class="reader-title">${escapeHtml(art.title)}</h1>
      <p class="reader-summary">${escapeHtml(art.summary)}</p>

      <div class="reader-byline">
        <div class="reader-author">
          <span class="reader-avatar" aria-hidden="true">呱</span>
          <div>
            <strong>${escapeHtml(art.author)}</strong>
            <span>${escapeHtml(art.authorRole || "幸运呱编辑部")}</span>
          </div>
        </div>
        <div class="reader-actions">
          <button type="button" class="btn btn-ghost btn-sm" id="reader-bookmark-btn">
            ${isBookmarked ? "已收藏" : "收藏文章"}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="reader-copy-btn">复制链接</button>
        </div>
      </div>

      <figure class="reader-cover">
        ${renderCover(art.coverKey)}
      </figure>

      ${sectionsHtml}
      ${vipGateHtml}

      <div class="article-tags" style="margin-top:1.75rem;">
        ${(art.tags || []).map((t) => `<span class="article-tag"># ${escapeHtml(t)}</span>`).join("")}
      </div>

      <div class="reader-footer-note">
        <span>本文由深圳幸运呱科技有限公司原创编审发布，未经书面授权禁止转载。</span>
        <span>
          <a href="./index.html#portal">返回资讯列表</a> ·
          <a href="./index.html#safety">内容纠错与违规举报</a>
        </span>
      </div>
    `;

    // 侧边栏目录
    const tocEl = document.getElementById("sidebar-toc");
    if (tocEl) {
      const tocItems = (art.sections || []).map(
        (sec, idx) => `<li><a href="#sec-${idx + 1}">${escapeHtml(sec.heading)}</a></li>`
      );
      if (art.vip && art.lockedOutline) {
        art.lockedOutline.forEach((line) => {
          tocItems.push(`<li style="opacity:0.65;">🔒 ${escapeHtml(line)}</li>`);
        });
      }
      tocEl.innerHTML = tocItems.join("");
    }

    // 侧边栏延伸阅读
    const relEl = document.getElementById("sidebar-related");
    if (relEl) {
      const others = ARTICLES.filter((a) => a.id !== art.id).slice(0, 4);
      relEl.innerHTML = others
        .map(
          (o) => `<li>
            <a href="./article.html?id=${encodeURIComponent(o.id)}">${escapeHtml(o.title)}</a>
            <span>${escapeHtml(o.categoryLabel)} · ${escapeHtml(o.date)}</span>
          </li>`
        )
        .join("");
    }

    document.getElementById("reader-unlock-btn")?.addEventListener("click", () => openPlanModal("personal_vip"));
    document.getElementById("sidebar-vip-btn")?.addEventListener("click", () => openPlanModal("personal_vip"));

    const copyBtn = document.getElementById("reader-copy-btn");
    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        copyBtn.textContent = "已复制链接";
        setTimeout(() => {
          copyBtn.textContent = "复制链接";
        }, 2000);
      } catch {
        copyBtn.textContent = "请复制地址栏";
      }
    });

    const bmBtn = document.getElementById("reader-bookmark-btn");
    bmBtn?.addEventListener("click", () => {
      const cur = readUser();
      if (!cur) {
        openAuthModal("login", "请先登录或免费注册账号后收藏文章。");
        return;
      }
      const list = new Set(cur.bookmarks || []);
      if (list.has(art.id)) list.delete(art.id);
      else list.add(art.id);
      cur.bookmarks = Array.from(list);
      saveUser(cur);
      bmBtn.textContent = cur.bookmarks.includes(art.id) ? "已收藏" : "收藏文章";
    });
  }

  // —— 登录 / 注册 / 个人中心弹窗 ——
  const openAuthModal = (mode = "login", notice = "") => {
    const user = readUser();
    if (user) {
      openMemberCenterModal();
      return;
    }

    const isReg = mode === "register";
    openModal(`
      <p class="section-label" style="margin-bottom:0.35rem;">幸运呱用户账号服务</p>
      <h2 id="modal-title" style="margin:0 0 1rem;font-size:1.4rem;">${isReg ? "免费注册幸运呱账号" : "登录幸运呱账号"}</h2>
      ${notice ? `<div class="form-feedback is-ok" style="margin:0 0 1rem;">${escapeHtml(notice)}</div>` : ""}
      <div class="modal-tabs">
        <button type="button" class="modal-tab ${!isReg ? "is-active" : ""}" id="tab-login">账号登录</button>
        <button type="button" class="modal-tab ${isReg ? "is-active" : ""}" id="tab-register">新用户注册</button>
      </div>
      <form id="auth-form" novalidate>
        ${
          isReg
            ? `<div class="form-field">
                <label for="auth-nickname">用户昵称 *</label>
                <input id="auth-nickname" type="text" placeholder="2–16 位中文或字母数字" required />
              </div>`
            : ""
        }
        <div class="form-field">
          <label for="auth-account">手机号或电子邮箱 *</label>
          <input id="auth-account" type="text" placeholder="请输入 11 位手机号或常用邮箱" required />
        </div>
        <div class="form-field">
          <label for="auth-password">密码 *</label>
          <input id="auth-password" type="password" placeholder="至少 6 位字符" required />
        </div>
        <label class="form-check">
          <input type="checkbox" id="auth-agree" required />
          <span>我已阅读并同意《<a href="./legal/terms.html" target="_blank">用户服务协议</a>》与《<a href="./legal/privacy.html" target="_blank">隐私保护政策</a>》，了解平台不强行推送或定制服务。</span>
        </label>
        <button type="submit" class="btn btn-primary btn-full">${isReg ? "确认注册并登录" : "立即登录"}</button>
        <div class="form-feedback" id="auth-feedback"></div>
      </form>
    `);

    document.getElementById("tab-login")?.addEventListener("click", () => openAuthModal("login"));
    document.getElementById("tab-register")?.addEventListener("click", () => openAuthModal("register"));

    document.getElementById("auth-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fb = document.getElementById("auth-feedback");
      const account = (document.getElementById("auth-account")?.value || "").trim();
      const password = (document.getElementById("auth-password")?.value || "").trim();
      const nickname = (document.getElementById("auth-nickname")?.value || "").trim();
      const agree = document.getElementById("auth-agree")?.checked;

      const validAccount = /^1\d{10}$/.test(account) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account);
      if (isReg && (nickname.length < 2 || nickname.length > 16)) {
        fb.className = "form-feedback is-err";
        fb.textContent = "请输入 2–16 位有效昵称。";
        return;
      }
      if (!validAccount) {
        fb.className = "form-feedback is-err";
        fb.textContent = "请输入正确的 11 位中国大陆手机号或电子邮箱。";
        return;
      }
      if (password.length < 6) {
        fb.className = "form-feedback is-err";
        fb.textContent = "密码长度至少需要 6 位。";
        return;
      }
      if (!agree) {
        fb.className = "form-feedback is-err";
        fb.textContent = "请先勾选同意《用户服务协议》与《隐私保护政策》。";
        return;
      }

      const displayNick = isReg ? nickname : account.includes("@") ? account.split("@")[0] : `用户${account.slice(-4)}`;
      saveUser({
        nickname: displayNick,
        account,
        tier: "普通注册用户",
        subscribed: false,
        bookmarks: [],
        createdAt: new Date().toISOString().slice(0, 10)
      });
      openMemberCenterModal("登录成功，欢迎使用幸运呱数字互动娱乐信息服务！");
    });
  };

  const openMemberCenterModal = (toast = "") => {
    const user = readUser();
    if (!user) {
      openAuthModal("login");
      return;
    }
    const subs = readSubmissions();
    const bmArticles = ARTICLES.filter((a) => (user.bookmarks || []).includes(a.id));

    openModal(`
      <p class="section-label" style="margin-bottom:0.35rem;">用户个人中心</p>
      <h2 id="modal-title" style="margin:0 0 1rem;font-size:1.4rem;">你好，${escapeHtml(user.nickname)}</h2>
      ${toast ? `<div class="form-feedback is-ok" style="margin:0 0 1rem;">${escapeHtml(toast)}</div>` : ""}
      <div class="account-box">
        <div><strong>绑定账号：</strong>${escapeHtml(user.account)}</div>
        <div><strong>当前等级：</strong>${escapeHtml(user.tier)}</div>
        <div style="margin-top:0.65rem;">
          <label class="form-check" style="margin:0;">
            <input type="checkbox" id="member-sub-toggle" ${user.subscribed ? "checked" : ""} />
            <span>自愿订阅月度攻略与公告递送（默认关闭，可随时取消）</span>
          </label>
        </div>
      </div>

      <div class="account-box">
        <strong>我的收藏（${bmArticles.length}）</strong>
        ${
          bmArticles.length
            ? `<ul style="margin:0.5rem 0 0;padding-left:1.1rem;font-size:0.9rem;">${bmArticles
                .map((a) => `<li><a href="./article.html?id=${encodeURIComponent(a.id)}" style="color:var(--green-deep);">${escapeHtml(a.title)}</a></li>`)
                .join("")}</ul>`
            : `<p style="margin:0.4rem 0 0;font-size:0.88rem;color:var(--ink-soft);">暂未收藏资讯，阅读文章时可一键收藏。</p>`
        }
      </div>

      <div class="account-box">
        <strong>我的投稿审核记录（${subs.length}）</strong>
        ${
          subs.length
            ? `<ul style="margin:0.5rem 0 0;padding-left:1.1rem;font-size:0.9rem;">${subs
                .map(
                  (s) =>
                    `<li>[${escapeHtml(s.ticketId)}] ${escapeHtml(s.title)} — <span style="color:var(--green-deep);">待人工安全审核</span></li>`
                )
                .join("")}</ul>`
            : `<p style="margin:0.4rem 0 0;font-size:0.88rem;color:var(--ink-soft);">暂无投稿记录。</p>`
        }
      </div>

      <div class="account-actions">
        <button type="button" class="btn btn-primary btn-sm" id="mc-submit-btn">提交新投稿</button>
        <button type="button" class="btn btn-ghost btn-sm" id="mc-upgrade-btn">了解会员升级</button>
        <button type="button" class="btn btn-ghost btn-sm" id="mc-logout-btn">退出登录</button>
      </div>
    `);

    document.getElementById("member-sub-toggle")?.addEventListener("change", (e) => {
      user.subscribed = Boolean(e.target.checked);
      saveUser(user);
    });
    document.getElementById("mc-submit-btn")?.addEventListener("click", openSubmitModal);
    document.getElementById("mc-upgrade-btn")?.addEventListener("click", () => openPlanModal("personal_vip"));
    document.getElementById("mc-logout-btn")?.addEventListener("click", () => {
      saveUser(null);
      closeModal();
    });
  };

  // —— 投稿 / 信息发布申请弹窗（先审后发） ——
  const openSubmitModal = () => {
    const user = readUser();
    if (!user) {
      openAuthModal("register", "为落实实名制与内容安全责任，请先注册或登录账号后再提交投稿。");
      return;
    }

    openModal(`
      <p class="section-label" style="margin-bottom:0.35rem;">先审后发 · 信息内容安全把关</p>
      <h2 id="modal-title" style="margin:0 0 0.5rem;font-size:1.38rem;">提交资讯 / 攻略投稿申请</h2>
      <p style="margin:0 0 1rem;font-size:0.88rem;color:var(--ink-soft);">投稿将先经过敏感词过滤与编辑人工复审（预计 1–2 个工作日），审核通过后方可上线展示。</p>
      <form id="submit-article-form" novalidate>
        <div class="form-field">
          <label for="sub-cat">投稿栏目 *</label>
          <select id="sub-cat" required>
            <option value="玩法攻略">玩法攻略</option>
            <option value="研发手记">研发手记</option>
            <option value="行业洞察">数字娱乐行业洞察</option>
          </select>
        </div>
        <div class="form-field">
          <label for="sub-title">文章标题 *</label>
          <input id="sub-title" type="text" placeholder="请输入 6–40 字清晰标题" required />
        </div>
        <div class="form-field">
          <label for="sub-content">正文内容 *</label>
          <textarea id="sub-content" rows="4" placeholder="请输入原创攻略或行业分析正文…" required></textarea>
        </div>
        <label class="form-check">
          <input type="checkbox" id="sub-pledge" required />
          <span>我承诺稿件为原创且不侵犯第三方知识产权，不含《互联网信息服务管理办法》第十五条禁止内容，接受平台先审后发审核机制。</span>
        </label>
        <button type="submit" class="btn btn-primary btn-full">提交至内容安全审核队列</button>
        <div class="form-feedback" id="sub-feedback"></div>
      </form>
    `);

    document.getElementById("submit-article-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fb = document.getElementById("sub-feedback");
      const title = (document.getElementById("sub-title")?.value || "").trim();
      const content = (document.getElementById("sub-content")?.value || "").trim();
      const cat = document.getElementById("sub-cat")?.value || "玩法攻略";
      const pledge = document.getElementById("sub-pledge")?.checked;

      if (title.length < 6) {
        fb.className = "form-feedback is-err";
        fb.textContent = "文章标题请至少填写 6 个字符。";
        return;
      }
      if (content.length < 20) {
        fb.className = "form-feedback is-err";
        fb.textContent = "正文内容请至少填写 20 个字符，便于编辑审核评估。";
        return;
      }
      if (!pledge) {
        fb.className = "form-feedback is-err";
        fb.textContent = "请先勾选原创与内容合规承诺。";
        return;
      }

      const ticketId = `AUD-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;
      const subs = readSubmissions();
      subs.unshift({ ticketId, cat, title, createdAt: new Date().toISOString() });
      saveSubmissions(subs.slice(0, 20));

      fb.className = "form-feedback is-ok";
      fb.innerHTML = `已进入先审后发人工审核队列！审核单号：<strong>${ticketId}</strong>。<br />如需补充图文素材，可发送至审核邮箱 <a href="mailto:364629673@qq.com">364629673@qq.com</a> 并备注单号。`;
      document.getElementById("submit-article-form").reset();
    });
  };

  // —— 会员 / 企业服务订购与预约登记弹窗 ——
  const openPlanModal = (plan) => {
    if (plan === "free") {
      openAuthModal("register");
      return;
    }
    const user = readUser();
    const isEnterprise = plan === "enterprise";
    openModal(`
      <p class="section-label" style="margin-bottom:0.35rem;">${isEnterprise ? "机构合作 · 专栏信息发布" : "幸运呱研习社 · 会员服务"}</p>
      <h2 id="modal-title" style="margin:0 0 0.75rem;font-size:1.4rem;">${isEnterprise ? "企业与创作者专栏入驻申请" : "开通「幸运呱研习社」个人会员"}</h2>
      <div class="account-box">
        ${
          isEnterprise
            ? `
          <div><strong>服务方案：</strong>品牌专栏托管与专题资讯发布 · ¥1,980 / 季起</div>
          <div><strong>签约流程：</strong>提交主体资质与发布需求 → 签订服务与内容安全协议 → 开通专属专栏并开具正规增值税发票。</div>
          `
            : `
          <div><strong>会员资费：</strong>月度会员 ¥19 / 月 · 年度会员 ¥168 / 年（自愿续费，无自动扣费）</div>
          <div><strong>权益说明：</strong>解锁全站深度攻略专栏、月度研报在线阅读、按需资讯递送及优先客服支持。</div>
          <div><strong>退费保障：</strong>订购 7 日内未消耗专享内容可随时申请原路全额退费。</div>
          `
        }
      </div>
      <form id="plan-order-form" novalidate>
        ${
          isEnterprise
            ? `<div class="form-field">
                <label for="order-org">公司或工作室名称 *</label>
                <input id="order-org" type="text" placeholder="请输入企业全称或创作者团队名" required />
              </div>`
            : `<div class="form-field">
                <label for="order-cycle">选择订购周期 *</label>
                <select id="order-cycle" required>
                  <option value="月度会员（¥19 / 月）">月度会员 — ¥19 / 月</option>
                  <option value="年度会员（¥168 / 年，省 ¥60）">年度会员 — ¥168 / 年（省 ¥60）</option>
                </select>
              </div>`
        }
        <div class="form-field">
          <label for="order-contact">接收开通通知的手机号或邮箱 *</label>
          <input id="order-contact" type="text" value="${user ? escapeHtml(user.account) : ""}" placeholder="请输入手机号或常用邮箱" required />
        </div>
        <label class="form-check">
          <input type="checkbox" id="order-agree" required />
          <span>我已阅读并同意《<a href="./legal/terms.html" target="_blank">用户服务协议</a>》及资费与退费规则。</span>
        </label>
        <button type="submit" class="btn btn-primary btn-full">${isEnterprise ? "提交入驻与报价申请" : "提交会员订购单"}</button>
        <div class="form-feedback" id="order-feedback"></div>
      </form>
    `);

    document.getElementById("plan-order-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fb = document.getElementById("order-feedback");
      const contact = (document.getElementById("order-contact")?.value || "").trim();
      const agree = document.getElementById("order-agree")?.checked;
      const org = (document.getElementById("order-org")?.value || "").trim();
      const cycle = document.getElementById("order-cycle")?.value || "企业专栏服务（¥1,980/季起）";

      if (isEnterprise && org.length < 2) {
        fb.className = "form-feedback is-err";
        fb.textContent = "请填写公司或工作室名称。";
        return;
      }
      if (!contact || contact.length < 5) {
        fb.className = "form-feedback is-err";
        fb.textContent = "请填写有效的手机号或电子邮箱。";
        return;
      }
      if (!agree) {
        fb.className = "form-feedback is-err";
        fb.textContent = "请先勾选同意《用户服务协议》及资费规则。";
        return;
      }

      const orderNo = `ORD-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;
      fb.className = "form-feedback is-ok";
      fb.innerHTML = `订购意向单已生成！单号：<strong>${orderNo}</strong>（${escapeHtml(isEnterprise ? org : cycle)}）。<br />专属客服将在 1 个工作日内通过 <strong>${escapeHtml(contact)}</strong> 核验并协助完成对公/实名开通，亦可直接致电 <a href="tel:18675586192">18675586192</a> 或邮件至 <a href="mailto:364629673@qq.com">364629673@qq.com</a>。`;
    });
  };

  navAuthBtn?.addEventListener("click", () => openAuthModal("login"));
  document.getElementById("open-submit-btn")?.addEventListener("click", openSubmitModal);
  document.getElementById("open-member-btn")?.addEventListener("click", () => openAuthModal("login"));
  document.querySelectorAll(".pricing-btn").forEach((btn) => {
    btn.addEventListener("click", () => openPlanModal(btn.dataset.plan));
  });

  const reportForm = document.getElementById("report-form");
  const reportFeedback = document.getElementById("report-feedback");
  if (reportForm && reportFeedback) {
    reportForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const type = document.getElementById("report-type")?.value || "";
      const target = (document.getElementById("report-target")?.value || "").trim();
      const detail = (document.getElementById("report-detail")?.value || "").trim();
      const contact = (document.getElementById("report-contact")?.value || "").trim();

      if (!type || !target || detail.length < 8 || !contact) {
        reportFeedback.className = "form-feedback is-err";
        reportFeedback.textContent = "请完整选择举报类型、填写涉及内容、至少 8 字情况说明及您的联系方式。";
        return;
      }

      const ticket = `LG-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;
      reportFeedback.className = "form-feedback is-ok";
      reportFeedback.innerHTML = `已受理您的举报线索！回执编号：<strong>${ticket}</strong>。<br />安全小组将在 2 小时内启动核查、24 小时内处理并向 <strong>${escapeHtml(contact)}</strong> 反馈结果；紧急线索请致电 <a href="tel:18675586192">18675586192</a>。`;
      reportForm.reset();
    });
  }

  syncAuthNav();
  renderArticles();
})();
