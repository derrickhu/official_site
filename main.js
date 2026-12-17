(() => {
  const nav = document.getElementById("site-nav");
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");

  const onScroll = () => {
    if (!nav) return;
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

  // —— 资讯与攻略发布平台数据（已通过内容安全审核） ——
  const ARTICLES = [
    {
      id: "art-01",
      category: "guide",
      categoryLabel: "玩法攻略",
      vip: false,
      date: "2026-12-15",
      author: "幸运呱内容编辑部",
      views: "3,420",
      title: "休闲益智关卡的「锯齿难度曲线」：如何让新手 3 分钟上手且越玩越顺手",
      summary:
        "系统拆解轻度解谜与合成经营类产品的节奏波峰波谷设计，附前 15 关教学引导与爽感释放节点的实战核对清单。",
      body: [
        "优秀的休闲互动体验并非难度单调递增，而是通过「轻松建信 → 轻度压力 → 高潮解压 → 奖励反馈」的锯齿波段，持续给玩家带来可控的成就感。",
        "在实际设计中，前 3 关应当保证首屏 5 秒内完成首次有效交互，无需大段文字弹窗即可看懂核心规则；第 5、10、15 关可作为节奏锚点，引入新要素前先安排一关低压力演示关。",
        "此外，界面层级与触控热区同样决定上手流畅度：竖屏单手操作区域应确保核心按钮热区不低于 48×48px，反馈动效与音效延迟控制在 80ms 以内。"
      ]
    },
    {
      id: "art-02",
      category: "notice",
      categoryLabel: "产品公告",
      vip: false,
      date: "2026-12-12",
      author: "幸运呱合规与客服组",
      views: "2,185",
      title: "幸运呱官方网站信息服务升级与内容安全「先审后发」制度公示",
      summary:
        "官网全新上线数字互动娱乐资讯中心、用户账号体系、透明资费说明与违法不良信息 24 小时快速举报通道。",
      body: [
        "为更好地服务玩家与行业伙伴，深圳幸运呱科技有限公司对官方网站（www.luckygua.cn）完成了全面升级，正式启用资讯与攻略发布专区、个人会员与企业专栏服务体系。",
        "平台所有资讯、投稿及专栏文章均严格执行「技术敏感词检测 + 专职编辑人工复审」先审后发制度，绝不上线未经审核或违反国家法律法规的内容。",
        "同时，我们坚持用户自主订阅原则：所有站内与邮件更新通知均默认关闭，仅在用户本人明确开启后提供递送，支持随时一键退订与账号注销。"
      ]
    },
    {
      id: "art-03",
      category: "devlog",
      categoryLabel: "研发手记",
      vip: false,
      date: "2026-12-08",
      author: "幸运呱客户端研发组",
      views: "4,012",
      title: "移动端轻量化 2D 美术与帧率优化实践：如何在小包体下保持清晰画质",
      summary:
        "分享多分辨率竖屏适配、按需资源分包加载与低内存设备防掉帧的工程经验，帮助中小型团队提升产品稳定性。",
      body: [
        "移动端轻度产品既要在首次打开时秒级进入，又要在中低端机型上保持稳定流畅的视觉表现，关键在于清晰的首包与按需资源分层架构。",
        "我们在工程实践中坚持「核心界面与高频图标随首包就绪，场景大图与章节资源按需加载并在切换后及时释放」，配合统一色温与前景高对比层次，既守住画质上限又避免内存抖动。",
        "每次版本发布前均会通过多分辨率自动化截图巡检与真机性能回归，确保安全区避让、字体清晰度与交互响应全部达标。"
      ]
    },
    {
      id: "art-04",
      category: "vip",
      categoryLabel: "会员专享",
      vip: true,
      date: "2026-12-16",
      author: "幸运呱研习社 · 首席策划",
      views: "1,890",
      title: "【会员专栏】空间整理与连锁消除的爽感公式：高留存核心循环深度拆解",
      summary:
        "深度剖析目标可视化、槽位张力计算与多段连击视听反馈设计方法，含可复用的关卡熵值评估表。",
      preview:
        "连锁解压类产品的核心秘密在于「可预判的秩序感」与「瞬时清屏的释放感」。本篇专栏结合 200+ 组实测关卡数据，拆解槽位冗余度在 18%–26% 区间内的最优解法……"
    },
    {
      id: "art-05",
      category: "vip",
      categoryLabel: "会员专享",
      vip: true,
      date: "2026-12-10",
      author: "幸运呱研习社 · 数据分析组",
      views: "1,540",
      title: "【2026 Q4 研报】国内轻中度休闲互动娱乐内容消费与留存洞察月报",
      summary:
        "聚焦轻度互动内容的用户活跃时段分布、前 15 分钟体验流失归因模型与健康长线内容更新节奏建议。",
      preview:
        "2026 年第四季度，碎片化轻互动用户的审美门槛与流畅度预期持续抬升。本报告汇总公开行业观察与脱敏体验测试指标，完整梳理 5 大核心体验留存杠杆与内容日历模板……"
    },
    {
      id: "art-06",
      category: "vip",
      categoryLabel: "会员专享",
      vip: true,
      date: "2026-12-03",
      author: "幸运呱研习社 · 交互设计组",
      views: "1,316",
      title: "【会员专栏】竖屏互动界面的微交互与无障碍可读性设计规范（完整手册）",
      summary:
        "覆盖全面屏安全区适配、高对比文字规范、单手拇指热区布局与轻量化音效反馈同步标准。",
      preview:
        "面向 16:9 至 21:9 多比例移动屏幕，如何保证核心信息不遮挡、按钮不误触且老人与年轻用户都能轻松辨认？本手册整理了 28 条可直接落地的界面验收红线……"
    }
  ];

  // —— 本地用户状态（支持真实注册、登录、收藏、自主订阅与注销体验） ——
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

  // —— 弹窗基础控制 ——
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

  // —— 渲染资讯列表 ——
  const gridEl = document.getElementById("article-grid");
  const emptyEl = document.getElementById("portal-empty");
  const tabsEl = document.getElementById("portal-tabs");
  const searchInput = document.getElementById("portal-search-input");

  let activeCat = "all";
  let keyword = "";

  const escapeHtml = (s) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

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
        a.categoryLabel.toLowerCase().includes(kw);
      return catOk && kwOk;
    });

    if (emptyEl) emptyEl.hidden = list.length > 0;
    gridEl.innerHTML = list
      .map(
        (a) => `
      <article class="article-card">
        <div class="article-meta">
          <span class="article-badge ${a.vip ? "article-badge--vip" : ""}">${escapeHtml(a.categoryLabel)}</span>
          <span>${escapeHtml(a.date)}</span>
          <span>阅读 ${escapeHtml(a.views)}</span>
        </div>
        <h3>${escapeHtml(a.title)}</h3>
        <p>${escapeHtml(a.summary)}</p>
        <div class="article-footer">
          <span>${escapeHtml(a.author)}</span>
          <button type="button" class="article-read-btn" data-article-id="${a.id}">
            ${a.vip ? "试读 / 会员解锁 →" : "阅读全文 →"}
          </button>
        </div>
      </article>`
      )
      .join("");

    gridEl.querySelectorAll(".article-read-btn").forEach((btn) => {
      btn.addEventListener("click", () => openArticleModal(btn.dataset.articleId));
    });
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

  // —— 文章阅读弹窗 ——
  const openArticleModal = (id) => {
    const art = ARTICLES.find((a) => a.id === id);
    if (!art) return;
    const user = readUser();
    const bookmarked = user && Array.isArray(user.bookmarks) && user.bookmarks.includes(art.id);

    const bodyHtml = art.vip
      ? `
        <div class="modal-article-body">
          <p>${escapeHtml(art.preview)}</p>
        </div>
        <div class="vip-gate">
          <h4>本篇为「幸运呱研习社」个人会员专享深度内容</h4>
          <p>个人会员资费：¥19 / 月 或 ¥168 / 年（自愿订购、无自动续费陷阱、7 天未消耗可全额退款）。</p>
          <div class="account-actions">
            <button type="button" class="btn btn-primary btn-sm" id="modal-go-vip">查看会员权益与开通方式</button>
            <button type="button" class="btn btn-ghost btn-sm" id="modal-bookmark-btn">${bookmarked ? "已收藏" : "收藏本篇"}</button>
          </div>
        </div>
      `
      : `
        <div class="modal-article-body">
          ${art.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
        </div>
        <div class="account-actions">
          <button type="button" class="btn btn-ghost btn-sm" id="modal-bookmark-btn">${bookmarked ? "已收藏（点击取消）" : "收藏本篇资讯"}</button>
          <a class="btn btn-ghost btn-sm" href="#safety" id="modal-report-jump">发现问题？去举报</a>
        </div>
      `;

    openModal(`
      <p class="section-label" style="margin-bottom:0.4rem;">${escapeHtml(art.categoryLabel)} · ${escapeHtml(art.date)}</p>
      <h2 id="modal-title" style="margin:0 0 0.5rem;font-size:1.38rem;line-height:1.35;">${escapeHtml(art.title)}</h2>
      <p style="margin:0 0 1.25rem;font-size:0.86rem;color:var(--ink-soft);">发布者：${escapeHtml(art.author)} · 阅读 ${escapeHtml(art.views)} · 已通过平台内容安全审核</p>
      ${bodyHtml}
    `);

    const goVip = document.getElementById("modal-go-vip");
    if (goVip) {
      goVip.addEventListener("click", () => openPlanModal("personal_vip"));
    }
    const rj = document.getElementById("modal-report-jump");
    if (rj) rj.addEventListener("click", closeModal);

    const bm = document.getElementById("modal-bookmark-btn");
    if (bm) {
      bm.addEventListener("click", () => {
        const cur = readUser();
        if (!cur) {
          openAuthModal("login", "请先登录或免费注册账号后收藏资讯。");
          return;
        }
        const list = new Set(cur.bookmarks || []);
        if (list.has(art.id)) list.delete(art.id);
        else list.add(art.id);
        cur.bookmarks = Array.from(list);
        saveUser(cur);
        bm.textContent = cur.bookmarks.includes(art.id) ? "已收藏（点击取消）" : "收藏本篇资讯";
      });
    }
  };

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
                .map((a) => `<li>${escapeHtml(a.title)}</li>`)
                .join("")}</ul>`
            : `<p style="margin:0.4rem 0 0;font-size:0.88rem;color:var(--ink-soft);">暂未收藏资讯，浏览文章时可点击收藏。</p>`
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

  // —— 绑定全局按钮 ——
  navAuthBtn?.addEventListener("click", () => openAuthModal("login"));
  document.getElementById("open-submit-btn")?.addEventListener("click", openSubmitModal);
  document.getElementById("open-member-btn")?.addEventListener("click", () => openAuthModal("login"));
  document.querySelectorAll(".pricing-btn").forEach((btn) => {
    btn.addEventListener("click", () => openPlanModal(btn.dataset.plan));
  });

  // —— 违法不良信息快速举报表单 ——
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
