window.LUCKYGUA_ARTICLES = [
  {
    id: "art-01",
    category: "guide",
    categoryLabel: "玩法攻略",
    vip: false,
    date: "2026-12-15",
    readTime: "6 分钟阅读",
    author: "幸运呱内容编辑部",
    authorRole: "关卡与体验研究组",
    views: "3,420",
    tags: ["关卡节奏", "难度曲线", "新手体验", "益智休闲"],
    coverKey: "sawtooth",
    title: "休闲益智关卡的「锯齿难度曲线」：如何让新手 3 分钟上手且越玩越顺手",
    summary:
      "系统拆解轻度解谜与消除类产品的节奏波峰波谷设计，附前 15 关教学引导、难度锚点与爽感释放节点的完整实操方法论。",
    sections: [
      {
        heading: "一、为什么单调递增的难度反而更容易劝退玩家？",
        paragraphs: [
          "很多团队在设计前 30 关时，习惯按线性公式逐关抬高目标步数或障碍数量。但在真实体验测试中，线性爬坡往往带来两个极端：前 5 关过于平淡导致缺乏记忆点，或者第 8 关之后连续 4 关都处于高压状态，玩家稍有失误就产生疲劳感。",
          "成熟休闲产品的核心节奏规律被称为「锯齿难度曲线（Sawtooth Curve）」：以每 5 关为一个小节，在引入新机制或挑战关之后，必然紧跟 1 关低阻力爽感释放关，让大脑在「紧张求解 → 破局解压 → 信心回满」之间形成正向循环。"
        ],
        callout:
          "核心原则：玩家记住的不是平均难度，而是「险胜之后的下一关有多畅快」。连续两关高压卡点会让新手流失率成倍放大。"
      },
      {
        heading: "二、前 15 关黄金节奏分配参考表",
        paragraphs: [
          "以常见竖屏益智与消除整理品类为例，可以将前 15 关划分为三个清晰阶段：首 3 关建立零门槛直觉认知，第 4–9 关完成核心连击爽感教育，第 10–15 关引入首个轻量策略变体并树立阶段里程碑。"
        ],
        table: {
          headers: ["关卡区间", "核心定位", "推荐通过体感", "设计要点"],
          rows: [
            ["第 1–3 关", "零文字直觉教学", "95%–100% 顺滑过关", "首屏 5 秒内完成首次有效交互，弱引导箭头替代长段弹窗"],
            ["第 4–6 关", "爽感放大器", "85%–92% 轻松连击", "刻意预埋 1–2 次满屏连锁清场局面，强化音画正反馈"],
            ["第 7–9 关", "轻策略热身", "70%–78% 小有思考", "引入单一新障碍元素，先演示再组合，单关时长 60–90 秒"],
            ["第 10 关", "首个节奏小高潮", "55%–65% 紧张险胜", "作为第一章节验证关，通关后给予醒目的视觉礼花与成就反馈"],
            ["第 11–12 关", "解压回落关", "88%–95% 畅快释放", "主动回调复杂度，让刚经历挑战的玩家收获「我变强了」的掌控感"],
            ["第 13–15 关", "组合机制进阶", "62%–72% 策略博弈", "叠加前两种元素形成新解局思路，为中长线内容铺垫深度"]
          ]
        }
      },
      {
        heading: "三、前 3 分钟上手体验的 4 条微交互细节",
        paragraphs: [
          "除了数值排布，交互反馈的细腻度同样直接决定玩家是否愿意继续下一关。我们在多轮实机可用性观察中总结出四条高性价比打磨项："
        ],
        bullets: [
          "首屏免教程弹窗：尽量用「高亮可点对象 + 呼吸动效」代替遮挡全屏的规则说明书，玩家动手一次胜过读十行字。",
          "宽容的触控热区：竖屏单手操作场景下，高频元素点击热区建议不小于 48×48px，邻近元素保持安全间距防止误触。",
          "即时预测反馈：在手指按住或选中目标的瞬间，同步给出轻微缩放、音效起音与目标位预览高亮，将响应体感压在 80ms 内。",
          "失败复盘给方向：挑战失败时避免只弹冷冰冰的「失败」二字，可高亮剩余目标或给出简洁思路提示，鼓励再次尝试。"
        ]
      },
      {
        heading: "四、如何用轻量仿真提前发现卡点关？",
        paragraphs: [
          "在正式上线前，团队可以编写简单的多水平策略脚本（例如「随机点击」「基础贪心」「前瞻两步」三档模拟策略），对 1–50 关各跑 200 次自动推演。如果发现某一关连高阶策略通过率都骤降 30% 以上，或普通策略出现无解死局，就能在策划阶段第一时间平滑修正，把玩家最糟糕的挫败体验挡在上线之前。"
        ]
      }
    ]
  },
  {
    id: "art-02",
    category: "notice",
    categoryLabel: "产品公告",
    vip: false,
    date: "2026-12-12",
    readTime: "4 分钟阅读",
    author: "幸运呱合规与客服组",
    authorRole: "平台运营与安全团队",
    views: "2,185",
    tags: ["官网升级", "内容安全", "先审后发", "服务规范"],
    coverKey: "safety",
    title: "幸运呱官方网站信息服务升级与内容安全「先审后发」制度公示",
    summary:
      "官网全新上线数字互动娱乐资讯中心、独立文章阅读页、用户账号与透明资费体系，并全面公示三级内容审核与 24 小时举报受理机制。",
    sections: [
      {
        heading: "一、本次官网升级的核心内容",
        paragraphs: [
          "为向玩家、独立开发者与行业合作伙伴提供更加系统、可靠的数字互动娱乐资讯与服务，深圳幸运呱科技有限公司对官方网站（www.luckygua.cn）完成了架构与内容升级，正式启用「资讯与攻略发布平台」「幸运呱研习社个人会员」「企业与创作者专栏服务」以及「内容安全与违法不良信息举报中心」。",
          "所有资讯、攻略与研发手记均配备独立阅读页、目录导航、收藏与分享功能，同时兼容桌面端与移动端浏览器访问。"
        ]
      },
      {
        heading: "二、严格执行「先审后发」三级内容安全审核",
        paragraphs: [
          "依据《中华人民共和国网络安全法》《互联网信息服务管理办法》等相关法律法规，本平台对所有拟上线内容（含编辑部原创、用户投稿与合作机构专栏）实行全流程先审后发制度："
        ],
        bullets: [
          "第一级（技术校验）：入库前自动执行涉政、暴恐、低俗、欺诈违禁词检测及外链安全扫描。",
          "第二级（编辑初审）：专职审核人员逐条核查内容真实性、原创版权归属与合规边界，严禁涉及未经批准的专项前置审批内容。",
          "第三级（安全复核与留痕）：重点专栏须经安全负责人复核签发；审核记录与网络访问日志依法加密留存不少于 6 个月。"
        ]
      },
      {
        heading: "三、资费透明与用户自主选择承诺",
        paragraphs: [
          "我们始终坚持透明经营与用户自主原则：全站公开资讯与基础攻略永久免费阅读；个人会员与企业专栏服务均明码标价，不设隐藏扣费与默认自动续费。站内及邮件资讯更新通知默认处于关闭状态，仅在用户主动开启后按需递送，且支持随时一键取消订阅或注销账号。"
        ],
        callout:
          "服务监督与举报通道：工作日人工客服与 24 小时举报热线 18675586192，官方邮箱 364629673@qq.com，我们承诺接到有效举报后 2 小时内响应核查、24 小时内完成处置并反馈。"
      }
    ]
  },
  {
    id: "art-03",
    category: "devlog",
    categoryLabel: "研发手记",
    vip: false,
    date: "2026-12-08",
    readTime: "7 分钟阅读",
    author: "幸运呱客户端研发组",
    authorRole: "图形与性能工程团队",
    views: "4,012",
    tags: ["性能优化", "2D美术", "分包加载", "帧率稳定"],
    coverKey: "perf",
    title: "移动端轻量化 2D 美术与帧率优化实践：如何在小包体下保持清晰画质",
    summary:
      "结合一线小游戏与移动端项目实战，拆解首包与按需资源分层、纹理压缩选型、图集合批与色彩层级控制四项核心工程经验。",
    sections: [
      {
        heading: "一、画质与包体不是二选一：先建立清晰的分层架构",
        paragraphs: [
          "轻量化移动产品常面临一个误区：为了把初始加载包压缩进几兆甚至十几兆，被迫把角色贴图降分辨率、删减动作帧数，结果上线后画面发糊、动作僵硬，首屏点击转化大打折扣。",
          "更合理的工程策略是「核心即显、大包按需」：首屏界面、高频图标、通用控件与第一关核心元素随首包秒开；中后期章节背景、高帧数角色序列图与独立活动立绘则按关卡单元拆分，在进入对应场景前按需静默预载，切换场景后及时释放不再使用的内存引用。"
        ]
      },
      {
        heading: "二、移动端 2D 资源治理核对清单",
        paragraphs: [
          "在保持美术原始分辨率和清晰边缘的前提下，通过合理的纹理格式、图集组织与渲染批次管理，通常可以在不损失肉眼观感的情况下将显存占用降低 45%–65%："
        ],
        table: {
          headers: ["治理维度", "常见问题", "推荐工程标准", "预期收益"],
          rows: [
            ["纹理压缩", "直接保留未压缩 RGBA32 导致中低端机闪退", "移动端优先采用 ASTC 4×4 硬件压缩格式", "显存占用下降约 70%，边缘锐度几乎无损"],
            ["图集合批", "零散小图各自独立 DrawCall 引起发热掉帧", "按页面/高频模块打成 1024/2048 合理图集", "战斗/主界面 DrawCall 稳定控制在 35 以内"],
            ["色彩层级", "地面、角色与特效明度相近，画面发灰杂乱", "冷色调低饱和背景 + 暖色高对比前景角色", "核心交互目标 0.5 秒内清晰可辨"],
            ["音频资源", "无压缩 WAV 拖慢下载、切换后台音轨泄漏", "短音效与背景乐统一合理码率 MP3，监听切后台暂停", "音频体积缩小 80%，杜绝来电/切屏音画错乱"]
          ]
        }
      },
      {
        heading: "三、警惕比平均帧率更致命的「微卡顿」",
        paragraphs: [
          "许多产品在性能面板里平均帧率能达到 58–60 FPS，但玩家依然觉得「有点卡手」。排查下来，罪魁祸首往往是单帧耗时尖峰（Spike）：例如结算瞬间一次性创建大量浮动文字节点、点击连发时频繁触发垃圾回收（GC）、或首次播放未预热的特效材质。",
          "针对这三类隐患，团队可通过对象池复用高频飘字与粒子节点、在加载过渡帧提前完成核心资源解码，以及在构建流水线里加入低端机帧耗时统计，将 P99 单帧耗时稳稳压在 22ms 以内。"
        ]
      }
    ]
  },
  {
    id: "art-04",
    category: "vip",
    categoryLabel: "会员专享",
    vip: true,
    date: "2026-12-16",
    readTime: "11 分钟阅读",
    author: "幸运呱研习社 · 首席策划",
    authorRole: "核心循环与数值研究",
    views: "1,890",
    tags: ["会员专栏", "核心循环", "槽位张力", "数值模型"],
    coverKey: "loop",
    title: "【会员专栏】空间整理与连锁消除的爽感公式：高留存核心循环深度拆解",
    summary:
      "结合 200+ 组实测关卡样本，深度剖析目标可视化、槽位冗余张力计算与多段连击音画同步设计，附可直接复用的关卡熵值评估表。",
    sections: [
      {
        heading: "一、解压感从何而来：从「混乱视觉噪音」到「可预判秩序」",
        paragraphs: [
          "近年来，空间整理、物品归类与多槽位消除类产品持续保持极高的首日留存表现。其底层心理驱动力并非单纯的「消除得分」，而是人类视觉皮层对「将无序杂乱迅速归整为清晰秩序」的天然奖赏机制。",
          "当玩家第一眼看到略显杂乱但色彩边界清晰的物品堆时，大脑会在 0.3 秒内自发寻找配对线索；一旦前三次点击都能触发干净利落的归位与清槽动画，即刻进入心流状态。"
        ],
        callout:
          "实测结论：将单屏同框色系控制在 5–7 种高区分度色相，并保持前景物件与底板亮度差 ≥ 35%，新手首分钟误操作率可下降超过 40%。"
      },
      {
        heading: "二、槽位张力区间（18%–26% 黄金冗余率）简明对照",
        paragraphs: [
          "在多槽位整理玩法中，决定「刚好刺激又不会频繁卡死」的核心变量是可用缓冲槽位占比（Slot Tension）。下面为公开摘要版参考区间："
        ],
        table: {
          headers: ["缓冲槽位占用率", "玩家情绪状态", "适用关卡节点", "调控手段"],
          rows: [
            ["< 45%", "轻松愉悦、高频连消", "教学关 / 解压释放关", "提高相邻目标匹配密度"],
            ["45%–70%", "专注投入、策略规划", "常规推进关主体阶段", "交替释放中层目标色块"],
            ["70%–85%", "紧张心跳、关键决策", "关末 20% 高潮收尾", "保留至少 1 条可执行破局链"],
            ["> 85%", "高危预警、极易受挫", "仅限 Boss/挑战关峰值", "配合清晰的危险呼吸提示音"]
          ]
        }
      }
    ],
    lockedOutline: [
      "三、色块颜色熵（Color Entropy）计算公式与 Excel/Python 自动化校验模板",
      "四、三拍连击反馈设计：预备 Anticipation → 命中定帧 → 音阶递增升调方案",
      "五、200 组实测关卡 AB 复盘：哪些数值微调让次日留存提升 6.4 个百分点"
    ]
  },
  {
    id: "art-05",
    category: "vip",
    categoryLabel: "会员专享",
    vip: true,
    date: "2026-12-10",
    readTime: "14 分钟阅读",
    author: "幸运呱研习社 · 数据分析组",
    authorRole: "行业观察与体验指标",
    views: "1,540",
    tags: ["会员专栏", "季度研报", "留存分析", "内容日历"],
    coverKey: "report",
    title: "【2026 Q4 研报】国内轻中度休闲互动娱乐内容消费与留存洞察月报",
    summary:
      "聚焦碎片化轻互动用户的活跃时段分布、前 15 分钟体验流失归因模型，以及面向中小团队的长线内容更新节奏实操建议。",
    sections: [
      {
        heading: "一、2026 Q4 轻中度休闲用户行为三大变化",
        paragraphs: [
          "2026 年第四季度，随着碎片化场景下的内容供给高度丰富，轻中度互动产品用户的「首屏耐心窗口」进一步收窄，但对精品手感与连贯视觉品质的容忍度和口碑分享意愿显著提升。",
          "通过对公开渠道样本及多组脱敏可用性测试的横向追踪，我们观察到三个清晰趋势：午休（12:00–13:30）与睡前（21:30–23:30）双峰值占比突破 54%；前 180 秒无强制中断体验的产品次留普遍高出行业均值 8–12 个百分点；具备轻度目标收集与周期主题活动的产品，7 日回访曲线明显更平滑。"
        ]
      },
      {
        heading: "二、前 15 分钟核心体验漏斗诊断框架",
        paragraphs: [
          "许多团队只盯住整体留存率，却不知道用户具体在哪个瞬间关掉了页面。将前 15 分钟拆解为五个可量化的体验检查点，能快速锁定 80% 的流失根因："
        ],
        bullets: [
          "T+5 秒（首屏启动）：加载进度条平滑可见，杜绝黑屏/白屏停滞与过早弹出的权限打断。",
          "T+30 秒（首次反馈）：玩家完成第一个核心动作，画面、动效与音效同步给予明确正向回馈。",
          "T+2 分钟（首个小目标达成）：完成第 1 关或首轮闭环，清晰展示下一阶段值得期待的解锁物。",
          "T+8 分钟（首次策略决策）：引入轻度选择分支，让玩家感受到技巧与策略带来的差异化收益。",
          "T+15 分钟（次日钩子埋设）：通过温和的进度里程碑或次日待领预告建立自然回访动机。"
        ]
      }
    ],
    lockedOutline: [
      "三、2026 Q4 五大细分休闲赛道（合成 / 消除 / 策略防守 / 模拟经营 / 找茬解谜）指标基准对比",
      "四、中小团队 14 天轻量化主题活动日历与低成本内容复更模板",
      "五、玩家原声舆情高频吐槽聚类 TOP 10 及版本迭代优先级打分卡"
    ]
  },
  {
    id: "art-06",
    category: "vip",
    categoryLabel: "会员专享",
    vip: true,
    date: "2026-12-03",
    readTime: "9 分钟阅读",
    author: "幸运呱研习社 · 交互设计组",
    authorRole: "移动端 UI 与无障碍规范",
    views: "1,316",
    tags: ["会员专栏", "交互规范", "多屏适配", "无障碍体验"],
    coverKey: "ui",
    title: "【会员专栏】竖屏互动界面的微交互与无障碍可读性设计规范（完整手册）",
    summary:
      "覆盖 16:9 至 21:9 多比例全面屏安全区避让、高对比排版规范、单手拇指热区布局与轻量化视听同步验收标准。",
    sections: [
      {
        heading: "一、为什么竖屏多机型适配总在顶部和底部「翻车」？",
        paragraphs: [
          "当前主流移动设备的屏幕长宽比横跨 16:9、19.5:9、20:9 直至 21:9 折叠屏与平板分屏。若设计稿仅按单一 1080×1920 居中缩放，极易出现顶部状态栏/右上角胶囊遮挡核心数值栏，或在超长屏手机上导致底部主操作区悬空、大片空白留白割裂的问题。",
          "稳健的适配原则是「安全区锚定 + 视口宽优先 + 背景延展」：顶部与底部功能栏始终锚定在系统 SafeArea 内侧并预留胶囊避让槽，中间内容画布采用等比居中保护关键视觉焦点，外围仅做氛围背景延展。"
        ]
      },
      {
        heading: "二、移动端清晰可读性基础参数表",
        paragraphs: [
          "无论面向年轻用户还是中老年休闲群体，高对比度与克制的信息密度都能显著降低阅读疲劳："
        ],
        table: {
          headers: ["规范项", "最低底线", "推荐标准", "验收要点"],
          rows: [
            ["正文对比度", "WCAG AA ≥ 4.5:1", "≥ 7:1（高清晰）", "浅底深字或深底亮字，避免彩图上直接叠浅灰小字"],
            ["核心按钮尺寸", "≥ 44×44px", "48–56px 高度", "相邻可点击控件中心距 ≥ 12px，防止大拇指误触"],
            ["单行字数", "避免孤字换行", "每行 12–22 汉字", "标点不出现在行首，弹窗正文控制在 3 行内易读"],
            ["顶部安全避让", "避开状态栏高度", "预留右上角胶囊区", "重要关闭键与资产数值严禁落在右上角遮挡区"]
          ]
        }
      }
    ],
    lockedOutline: [
      "三、28 条移动端界面发布前自动化视觉巡检红线（含刘海屏 / 超长屏 / 平板兼容）",
      "四、高阶微交互动效参数：缓动曲线、点击按压回弹与连续快速点击零卡顿处理",
      "五、适老化与色觉友好配色方案（避免红绿单通道区分核心状态）"
    ]
  }
];

window.LUCKYGUA_RENDER_COVER = function (coverKey) {
  const map = {
    sawtooth: `
      <svg viewBox="0 0 640 240" class="cover-svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-saw" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0E241C"/>
            <stop offset="100%" stop-color="#194233"/>
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill="url(#bg-saw)"/>
        <g stroke="rgba(110,231,160,0.14)" stroke-width="1">
          <line x1="40" y1="50" x2="600" y2="50"/><line x1="40" y1="100" x2="600" y2="100"/>
          <line x1="40" y1="150" x2="600" y2="150"/><line x1="40" y1="195" x2="600" y2="195"/>
        </g>
        <polyline fill="none" stroke="#2ECC7A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"
          points="56,182 128,154 196,120 264,158 332,96 404,64 472,126 544,58 592,86"/>
        <circle cx="196" cy="120" r="6" fill="#6EE7A0"/><circle cx="404" cy="64" r="7" fill="#FF6B3D"/>
        <circle cx="472" cy="126" r="6" fill="#6EE7A0"/><circle cx="544" cy="58" r="7" fill="#FF6B3D"/>
        <text x="56" y="34" fill="#6EE7A0" font-size="13" font-family="Outfit, sans-serif" letter-spacing="2">SAWTOOTH DIFFICULTY CURVE</text>
        <text x="364" y="48" fill="#FFD1C2" font-size="12" font-family="PingFang SC, sans-serif">节奏高潮关</text>
        <text x="446" y="148" fill="#A7F3D0" font-size="12" font-family="PingFang SC, sans-serif">解压释放关</text>
      </svg>`,
    safety: `
      <svg viewBox="0 0 640 240" class="cover-svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-saf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#10241C"/>
            <stop offset="100%" stop-color="#1B3B31"/>
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill="url(#bg-saf)"/>
        <circle cx="320" cy="120" r="82" fill="rgba(46,204,122,0.12)" stroke="rgba(110,231,160,0.3)" stroke-width="1.5"/>
        <path d="M320 58 L374 80 V124 C374 156 350 180 320 192 C290 180 266 156 266 124 V80 Z" fill="rgba(46,204,122,0.22)" stroke="#6EE7A0" stroke-width="3"/>
        <polyline points="296,124 313,140 346,104" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="48" y="38" fill="#6EE7A0" font-size="13" font-family="Outfit, sans-serif" letter-spacing="2">CONTENT SAFETY &amp; COMPLIANCE</text>
        <text x="48" y="212" fill="rgba(243,250,246,0.72)" font-size="12" font-family="PingFang SC, sans-serif">机器过滤 · 人工复审 · 日志留存 · 24h 举报闭环</text>
      </svg>`,
    perf: `
      <svg viewBox="0 0 640 240" class="cover-svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-prf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0C1F1A"/>
            <stop offset="100%" stop-color="#1E3F35"/>
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill="url(#bg-prf)"/>
        <rect x="64" y="64" width="144" height="112" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(110,231,160,0.4)"/>
        <rect x="248" y="64" width="144" height="112" rx="14" fill="rgba(46,204,122,0.14)" stroke="#6EE7A0"/>
        <rect x="432" y="64" width="144" height="112" rx="14" fill="rgba(255,107,61,0.14)" stroke="#FF8F6B"/>
        <text x="86" y="114" fill="#FFFFFF" font-size="24" font-weight="700" font-family="Outfit, sans-serif">60 FPS</text>
        <text x="86" y="142" fill="#A7F3D0" font-size="12" font-family="PingFang SC, sans-serif">稳定帧率目标</text>
        <text x="270" y="114" fill="#FFFFFF" font-size="24" font-weight="700" font-family="Outfit, sans-serif">-65%</text>
        <text x="270" y="142" fill="#A7F3D0" font-size="12" font-family="PingFang SC, sans-serif">ASTC 显存优化</text>
        <text x="454" y="114" fill="#FFFFFF" font-size="24" font-weight="700" font-family="Outfit, sans-serif">&lt; 35</text>
        <text x="454" y="142" fill="#FFD1C2" font-size="12" font-family="PingFang SC, sans-serif">DrawCall 批次控制</text>
        <text x="64" y="38" fill="#6EE7A0" font-size="13" font-family="Outfit, sans-serif" letter-spacing="2">2D PERFORMANCE ARCHITECTURE</text>
      </svg>`,
    loop: `
      <svg viewBox="0 0 640 240" class="cover-svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-lp" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1A1F2C"/>
            <stop offset="100%" stop-color="#133329"/>
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill="url(#bg-lp)"/>
        <g transform="translate(88,78)">
          <rect x="0" y="0" width="96" height="84" rx="12" fill="rgba(46,204,122,0.18)" stroke="#6EE7A0"/>
          <rect x="120" y="0" width="96" height="84" rx="12" fill="rgba(46,204,122,0.18)" stroke="#6EE7A0"/>
          <rect x="240" y="0" width="96" height="84" rx="12" fill="rgba(255,107,61,0.2)" stroke="#FF8F6B"/>
          <rect x="360" y="0" width="96" height="84" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.28)" stroke-dasharray="5 5"/>
          <text x="20" y="48" fill="#fff" font-size="14" font-family="PingFang SC, sans-serif">目标识别</text>
          <text x="140" y="48" fill="#fff" font-size="14" font-family="PingFang SC, sans-serif">槽位张力</text>
          <text x="260" y="48" fill="#fff" font-size="14" font-family="PingFang SC, sans-serif">连锁清屏</text>
          <text x="380" y="48" fill="#A7F3D0" font-size="14" font-family="PingFang SC, sans-serif">心流闭环</text>
        </g>
        <text x="56" y="38" fill="#FF8F6B" font-size="13" font-family="Outfit, sans-serif" letter-spacing="2">VIP RESEARCH · CORE LOOP &amp; ENTROPY</text>
      </svg>`,
    report: `
      <svg viewBox="0 0 640 240" class="cover-svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-rep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#11221D"/>
            <stop offset="100%" stop-color="#1F3440"/>
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill="url(#bg-rep)"/>
        <rect x="82" y="128" width="48" height="62" rx="8" fill="#2ECC7A"/>
        <rect x="158" y="96" width="48" height="94" rx="8" fill="#2ECC7A" opacity="0.85"/>
        <rect x="234" y="112" width="48" height="78" rx="8" fill="#6EE7A0"/>
        <rect x="310" y="72" width="48" height="118" rx="8" fill="#FF6B3D"/>
        <rect x="386" y="88" width="48" height="102" rx="8" fill="#6EE7A0" opacity="0.9"/>
        <rect x="462" y="60" width="48" height="130" rx="8" fill="#2ECC7A"/>
        <text x="56" y="38" fill="#FF8F6B" font-size="13" font-family="Outfit, sans-serif" letter-spacing="2">2026 Q4 INSIGHTS · RETENTION BENCHMARK</text>
      </svg>`,
    ui: `
      <svg viewBox="0 0 640 240" class="cover-svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-ui" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0F231C"/>
            <stop offset="100%" stop-color="#21463A"/>
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill="url(#bg-ui)"/>
        <rect x="252" y="30" width="136" height="184" rx="22" fill="#0A1712" stroke="#6EE7A0" stroke-width="2.5"/>
        <rect x="294" y="42" width="52" height="7" rx="3.5" fill="rgba(255,255,255,0.28)"/>
        <rect x="268" y="64" width="104" height="26" rx="8" fill="rgba(46,204,122,0.22)" stroke="#6EE7A0"/>
        <rect x="268" y="100" width="104" height="58" rx="10" fill="rgba(255,255,255,0.08)"/>
        <rect x="268" y="168" width="104" height="28" rx="14" fill="#FF6B3D"/>
        <text x="56" y="38" fill="#FF8F6B" font-size="13" font-family="Outfit, sans-serif" letter-spacing="2">PORTRAIT SAFE AREA &amp; ACCESSIBILITY</text>
      </svg>`
  };
  return map[coverKey] || map.sawtooth;
};
