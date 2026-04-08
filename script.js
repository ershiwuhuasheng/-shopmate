(() => {
  const navLinks = [...document.querySelectorAll('.nav-link[data-page]')];
  const pages = [...document.querySelectorAll('.page')];
  const topbar = document.querySelector('.topbar');
  const shell = document.querySelector('.page-shell');
  const langButtons = [...document.querySelectorAll('.lang-btn[data-lang]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activePage = document.querySelector('.page.is-active') || pages[0];
  let revealObserver = null;
  let pageResizeObserver = null;

  const i18n = {
    en: {
      'nav.home': 'Home',
      'nav.product': 'Product',
      'nav.solution': 'Solution',
      'nav.about': 'About us',
      'nav.resource': 'Resource',
      'nav.cta': 'Start for free',

      'hero.title': 'Proactive AI Sales <span>Agent</span>',
      'hero.desc': 'Proactively acting before visitors leave, sparking conversations,<br />and turning chats into sales for maximum conversions',
      'hero.install': 'Install on Shopify',
      'hero.signup': 'Sign up free',
      'hero.trial': 'Free 14-day trial',
      'hero.card': 'No credit card required',
      'hero.bubbleLeft': "Hi! I noticed you're viewing our<br />fitness trackers. Can I help you<br />find the best one?",
      'hero.bubbleRight': 'Sure! What features are most popular?',

      'feature.heading': 'What we can <span>do</span>',
      'feature.sub': 'Faster, sharper, and more engaging than any sales',
      'feature.tag1': 'Engage before visitors leave',
      'feature.tag2': 'Guided Selling',
      'feature.tag3': 'Turns Chats into Checkouts',
      'feature.title': 'Proactive AI-Powered Pop-up <span>Generator</span>',
      'feature.li1': 'Trigger just before exit to intercept drop-off',
      'feature.li2': 'Spark conversations and keep visitors engaged',
      'feature.li3': 'Turn passersby into qualified chats and leads',
      'feature.btn': 'Try to start',
      'feature.chat1': 'Hi there! 👋',
      'feature.chat2': 'Looking for breathable summer jeans?',
      'feature.chat3': 'Not sure about your size?',

      'pain.title': 'We Know Where It Hurts-And We Go Further.',
      'pain.sub': 'From first-touch friction to checkout hesitation, ShopMate closes the revenue gaps that generic AI leaves behind.',
      'pain.c1t': 'Traffic to Inquiry, Not Just Landing',
      'pain.c1d': 'AI starts conversations the moment intent appears and guides visitors into product discovery with context-aware prompts.',
      'pain.c2t': 'Instant Attention, Closer-to-Sale',
      'pain.c2d': 'Capture hesitation in real time, inject the right message, and reduce bounce before it becomes lost demand.',
      'pain.c3t': 'Recommend and Upsell in Real Time',
      'pain.c3d': 'Personalized product guidance, objection handling, and bundle nudges all happen inside the same conversation.',
      'pain.c4t': 'Answer Every Touch Equally Instantly',
      'pain.c4d': 'Always-on AI support handles repetitive questions with consistent quality, freeing humans for higher-value work.',

      'steps.title': 'Set Up in 5 Minutes - 4 Steps, No Code',
      'steps.sub': 'Multimodal Knowledge Ingestion, Auto-Trained Sale Agent.',
      'steps.s1t': 'Register an Account',
      'steps.s1d': 'just 3 seconds to sign up.',
      'steps.s2t': 'Connect to Shopify',
      'steps.s2d': 'authorize access and automatically sync your products and store info.',
      'steps.s3t': 'Test Your Bot',
      'steps.s3d': 'run a quick conversation test to make sure everything works.',
      'steps.s4t': 'Enable in Shopify Theme Editor',
      'steps.s4d': 'switch it on in your theme settings and go live.',
      'steps.phoneTitle': 'Live Chat',
      'steps.phoneIntro': "Hi there! 👋 I'm ShopMate, your friendly AI salesperson.",
      'steps.phonePrompt': 'How can I help you today?',
      'steps.phoneProduct': 'Blue Dress',
      'steps.phonePrice': '$149.99',
      'steps.phoneAction1': 'Ask About',
      'steps.phoneAction2': 'Compare',
      'steps.phoneAction3': 'Add to Cart',
      'steps.phoneAction4': 'Find Similar',
      'steps.phoneFoot1': 'Attachment',
      'steps.phoneFoot2': 'Emoji',
      'steps.phoneFoot3': 'Clear',
      'steps.phoneFoot4': 'Shortcuts',

      'testimonials.title': 'Customer on 3WiN.ai',
      'testimonials.sub': 'How 3WiN.ai is helping Shopify stores convert more visitors and<br />serve them better.',
      'testimonials.q1': '3WiN AI feels like having a top sales associate online 24/7. It suggests the perfect outfits, answers size questions instantly, and our return rate dropped by 15%.',
      'testimonials.c1n': 'Olivia Parker',
      'testimonials.c1r': 'Owner, Livia Wear',
      'testimonials.q2': 'Customers often have skincare questions before buying. With 3WiN AI, they get instant, personalized recommendations and our conversion rate for new visitors jumped by 22%.',
      'testimonials.c2n': 'Sophie Martinez',
      'testimonials.c2r': 'Founder, GlowLab Beauty',
      'testimonials.q3': 'We get lots of questions about ingredients and dosage. The AI answers them accurately every time, builds trust, and our repeat purchase rate is noticeably higher.',
      'testimonials.c3n': 'Michael Thompson',
      'testimonials.c3r': 'Owner, VitaPlus Health',

      'compare.title': 'What Makes Us Different?',
      'compare.sub': 'See how Shopmate AI Sales Robot outperforms basic AI assistants in driving sales<br />and customer engagement.',
      'compare.basic': 'Basic AI Assistant',
      'compare.pro': 'Shopmate: The AI Sales Robot',
      'compare.k1': 'Customer Outreach',
      'compare.k2': 'Purchase Guidance',
      'compare.k3': 'Objection Handling',
      'compare.k4': 'Sales Follow-Up',
      'compare.k5': 'Information Focus',
      'compare.k6': 'Recommendations',
      'compare.b1': 'Reactive: Waits for Inquiries',
      'compare.b2': 'Provides Instructions',
      'compare.b3': 'Just the Facts',
      'compare.b4': 'One-Time Interaction',
      'compare.b5': 'Overloads with Details',
      'compare.b6': 'Matches Requests',
      'compare.p1': 'Proactive: Starts the Conversation',
      'compare.p2': 'Guides Customers to Purchase',
      'compare.p3': 'Persuades with Benefits & Offers',
      'compare.p4': 'Builds Lasting Relationships',
      'compare.p5': 'Delivers Key Selling Points',
      'compare.p6': 'Anticipates Customer Needs',

      'cta.title': 'Ready to turn your traffic into<br />sales - automatically?',
      'cta.btn': 'Start for free',
      'cta.sub': 'Try ShopMate free. No credit card. Just results.',

      'product.title': 'Product',
      'product.sub': 'The full stack behind proactive AI selling, from on-site engagement to revenue guidance.',
      'product.c1t': 'Proactive Pop-up Engine',
      'product.c1d': 'Launch behavior-aware prompts before visitors bounce and convert hesitation into guided conversations.',
      'product.c2t': 'Live Product Guidance',
      'product.c2d': 'Recommend the right products, answer objections, and move shoppers toward checkout in-session.',
      'product.c3t': 'Revenue Intelligence',
      'product.c3d': 'Surface high-intent moments, conversion blockers, and assisted-sales performance across the funnel.',

      'solution.title': 'Solution',
      'solution.sub': 'Use ShopMate across acquisition, conversion, retention, and support without adding operational drag.',
      'solution.c1t': 'Acquire Better Leads',
      'solution.c1d': 'Engage qualified visitors earlier with messaging tailored to source, session depth, and browsing intent.',
      'solution.c2t': 'Lift Conversion Rate',
      'solution.c2d': 'Guide buyers through selection, comparison, and objection handling inside one continuous sales flow.',
      'solution.c3t': 'Support at Scale',
      'solution.c3d': 'Resolve repetitive questions instantly while keeping the tone, logic, and offers consistent with your brand.',

      'about.title': 'About us',
      'about.sub': 'We build practical AI sales systems that help e-commerce teams convert more traffic without bloating headcount.',
      'about.c1t': 'Mission',
      'about.c1d': 'Turn every storefront visit into a qualified, revenue-minded conversation.',
      'about.c2t': 'Approach',
      'about.c2d': 'Mix proactive timing, sales psychology, and real-time store data instead of generic chatbot scripts.',
      'about.c3t': 'Promise',
      'about.c3d': 'Fast rollout, measurable lift, and a design language that feels like part of your brand, not a bolt-on widget.',

      'resource.title': 'Resource',
      'resource.sub': 'Launch packs, implementation notes, and operational templates for teams rolling out ShopMate fast.',
      'resource.c1t': 'Implementation Checklist',
      'resource.c1d': 'A no-code rollout sequence covering account setup, catalog sync, theme activation, and live QA.',
      'resource.c2t': 'Conversation Playbook',
      'resource.c2d': 'Reference flows for product guidance, exit interception, and objection handling by category.',
      'resource.c3t': 'Reporting Template',
      'resource.c3d': 'Track assisted revenue, conversion lift, engagement depth, and deflection savings in one weekly report.'
    },

    zh: {
      'nav.home': '首页',
      'nav.product': '产品',
      'nav.solution': '方案',
      'nav.about': '关于我们',
      'nav.resource': '资源',
      'nav.cta': '免费开始',

      'hero.title': '主动式 AI 销售 <span>Agent</span>',
      'hero.desc': '在访客离开前主动发起对话、识别意图，<br />把每一次聊天都推进到更接近成交的位置',
      'hero.install': '安装到 Shopify',
      'hero.signup': '免费注册',
      'hero.trial': '14 天免费试用',
      'hero.card': '无需信用卡',
      'hero.bubbleLeft': '你好！我注意到你正在浏览<br />我们的运动手环。需要我帮你<br />推荐最合适的一款吗？',
      'hero.bubbleRight': '当然，目前哪些功能最受欢迎？',

      'feature.heading': '我们能为你 <span>做到</span>',
      'feature.sub': '更快、更准，也比普通销售助手更会主动成交',
      'feature.tag1': '离站前主动触达',
      'feature.tag2': '引导式销售',
      'feature.tag3': '把对话变成下单',
      'feature.title': '主动式 AI 弹窗成交 <span>Generator</span>',
      'feature.li1': '在访客准备离开前触发关键弹窗，拦截流失',
      'feature.li2': '主动发起高相关对话，持续提升停留与参与',
      'feature.li3': '把路过流量转化成高质量会话与销售线索',
      'feature.btn': '立即开始',
      'feature.chat1': '你好呀！👋',
      'feature.chat2': '想找透气款夏季牛仔裤吗？',
      'feature.chat3': '还不确定你的尺码？',

      'pain.title': '我们知道痛点在哪，而且修得更彻底。',
      'pain.sub': '从首次触达到结账犹豫，ShopMate 直接补上普通 AI 最容易漏掉的收入断点。',
      'pain.c1t': '不止承接流量，更要把浏览变咨询',
      'pain.c1d': 'AI 在识别到购买意图的第一时间发起对话，把访客带进更高价值的商品路径。',
      'pain.c2t': '即时吸引注意，更快接近成交',
      'pain.c2d': '实时捕捉犹豫信号，在流失发生前给出合适提醒和推进话术。',
      'pain.c3t': '实时推荐与加购提升',
      'pain.c3d': '把推荐、异议处理和组合加购整合进同一段会话，不打断转化节奏。',
      'pain.c4t': '每一次触点都能秒级响应',
      'pain.c4d': '7x24 处理重复问题，保持一致体验，把人工资源留给更高价值的环节。',

      'steps.title': '5 分钟完成部署，4 步上线，无需代码',
      'steps.sub': '多模态知识接入，自动训练销售 Agent。',
      'steps.s1t': '注册账号',
      'steps.s1d': '3 秒即可完成创建。',
      'steps.s2t': '连接 Shopify',
      'steps.s2d': '授权后自动同步商品和店铺信息。',
      'steps.s3t': '测试你的机器人',
      'steps.s3d': '先跑一轮对话，确认整体流程工作正常。',
      'steps.s4t': '在 Shopify 主题编辑器中启用',
      'steps.s4d': '在主题设置里打开即可正式上线。',
      'steps.phoneTitle': '在线对话',
      'steps.phoneIntro': '你好！👋 我是 ShopMate，你的智能销售助手。',
      'steps.phonePrompt': '今天我可以怎么帮你？',
      'steps.phoneProduct': '蓝色连衣裙',
      'steps.phonePrice': '$149.99',
      'steps.phoneAction1': '问详情',
      'steps.phoneAction2': '做对比',
      'steps.phoneAction3': '加入购物车',
      'steps.phoneAction4': '找相似款',
      'steps.phoneFoot1': '附件',
      'steps.phoneFoot2': '表情',
      'steps.phoneFoot3': '清空',
      'steps.phoneFoot4': '快捷短语',

      'testimonials.title': '3WiN.ai 客户反馈',
      'testimonials.sub': '看看 3WiN.ai 如何帮助 Shopify 商家转化更多访客，<br />并提供更好的服务体验。',
      'testimonials.q1': '3WiN AI 就像一位 24/7 在线金牌销售。它会推荐最合适的穿搭、即时回答尺码问题，我们的退货率下降了 15%。',
      'testimonials.c1n': 'Olivia Parker',
      'testimonials.c1r': 'Livia Wear 店主',
      'testimonials.q2': '很多顾客在购买护肤品前都有顾虑。3WiN AI 能立刻给出个性化建议，新访客转化率提升了 22%。',
      'testimonials.c2n': 'Sophie Martinez',
      'testimonials.c2r': 'GlowLab Beauty 创始人',
      'testimonials.q3': '我们经常收到成分和剂量相关的问题。AI 回答稳定又准确，建立了信任，复购率明显更高。',
      'testimonials.c3n': 'Michael Thompson',
      'testimonials.c3r': 'VitaPlus Health 店主',

      'compare.title': '我们的不同之处是什么？',
      'compare.sub': '看看 Shopmate AI Sales Robot 如何在销售推进和客户参与上，<br />明显优于基础 AI 助手。',
      'compare.basic': '基础 AI 助手',
      'compare.pro': 'Shopmate：AI 销售机器人',
      'compare.k1': '客户触达',
      'compare.k2': '购买引导',
      'compare.k3': '异议处理',
      'compare.k4': '销售跟进',
      'compare.k5': '信息聚焦',
      'compare.k6': '推荐策略',
      'compare.b1': '被动等待咨询',
      'compare.b2': '只能提供说明',
      'compare.b3': '只讲事实，缺少说服',
      'compare.b4': '一次性交互',
      'compare.b5': '信息堆叠，重点不清',
      'compare.b6': '只会匹配已有需求',
      'compare.p1': '主动开启会话',
      'compare.p2': '引导用户走向购买',
      'compare.p3': '用利益点和优惠推进成交',
      'compare.p4': '建立长期关系',
      'compare.p5': '提炼关键卖点',
      'compare.p6': '预判客户潜在需求',

      'cta.title': '准备好把你的流量自动转成<br />销量了吗？',
      'cta.btn': '免费开始',
      'cta.sub': '立即试用 ShopMate，无需信用卡，直接看结果。',

      'product.title': '产品',
      'product.sub': '从站内主动触达到收入洞察，完整覆盖 proactive AI selling 的关键能力。',
      'product.c1t': '主动弹窗引擎',
      'product.c1d': '在访客流失前触发行为感知提示，把犹豫转成高质量会话。',
      'product.c2t': '实时导购能力',
      'product.c2d': '推荐正确商品、处理异议，并在会话中持续推动用户走向下单。',
      'product.c3t': '收入级洞察',
      'product.c3d': '快速识别高意图时刻、转化阻塞点和 AI 辅助销售表现。',

      'solution.title': '方案',
      'solution.sub': '用一套 ShopMate 能力覆盖获客、转化、留存与客服，不增加团队负担。',
      'solution.c1t': '获取更高质量线索',
      'solution.c1d': '根据渠道、会话深度和浏览意图，提前向高价值访客发起更合适的对话。',
      'solution.c2t': '提升转化率',
      'solution.c2d': '把选品、比对、异议处理串成一条连续销售流程，减少中途流失。',
      'solution.c3t': '放大客服效率',
      'solution.c3d': '即时解决重复问题，同时保持品牌语气、逻辑和优惠策略的一致性。',

      'about.title': '关于我们',
      'about.sub': '我们专注构建真正能帮电商团队把更多流量转成销售结果的 AI 销售系统。',
      'about.c1t': '使命',
      'about.c1d': '让每一次店铺访问都变成更有成交价值的会话机会。',
      'about.c2t': '方法',
      'about.c2d': '用主动触达时机、销售心理学和实时店铺数据替代传统通用问答脚本。',
      'about.c3t': '承诺',
      'about.c3d': '上线快、效果可量化，而且整体体验像你品牌的一部分，而不是外挂组件。',

      'resource.title': '资源',
      'resource.sub': '面向快速落地 ShopMate 的团队，提供上线包、实施说明和运营模板。',
      'resource.c1t': '实施检查清单',
      'resource.c1d': '覆盖账号创建、商品同步、主题启用和上线验收的无代码部署顺序。',
      'resource.c2t': '会话运营手册',
      'resource.c2d': '提供按品类拆分的导购、离站拦截和异议处理标准流程。',
      'resource.c3t': '数据复盘模板',
      'resource.c3d': '用一份周报同时追踪辅助收入、转化提升、互动深度和客服分流。'
    }
  };

  function updatePageHeight(page = activePage) {
    if (!shell || !page) return;
    const nextHeight = Math.max(page.scrollHeight, page.offsetHeight, Math.ceil(page.getBoundingClientRect().height));
    shell.style.minHeight = `${nextHeight}px`;
  }

  function observeActivePage(page = activePage) {
    if (pageResizeObserver) pageResizeObserver.disconnect();
    updatePageHeight(page);

    if (!page || !('ResizeObserver' in window)) return;

    pageResizeObserver = new ResizeObserver(() => {
      updatePageHeight(page);
    });

    pageResizeObserver.observe(page);
  }

  function getRevealObserver() {
    if (reduceMotion || !('IntersectionObserver' in window)) return null;
    if (revealObserver) return revealObserver;

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -8% 0px'
    });

    return revealObserver;
  }

  function markVisibleRevealTargets(targets) {
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;

    targets.forEach((target) => {
      const rect = target.getBoundingClientRect();
      if (rect.top <= viewportHeight * 0.92 && rect.bottom >= 0) {
        target.classList.add('in-view');
      }
    });
  }

  function runReveal(scope) {
    const targets = [...scope.querySelectorAll('.reveal')];
    if (!targets.length) return;

    if (reduceMotion) {
      targets.forEach((target) => target.classList.add('in-view'));
      return;
    }

    const observer = getRevealObserver();
    if (!observer) {
      targets.forEach((target) => target.classList.add('in-view'));
      return;
    }

    markVisibleRevealTargets(targets);
    document.body.classList.add('is-reveal-enabled');

    targets.forEach((target) => {
      if (target.classList.contains('in-view')) return;
      observer.observe(target);
    });
  }

  function syncActiveLayout() {
    observeActivePage(activePage);
    runReveal(activePage);
  }

  function setNavActive(name) {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.page === name);
    });
  }

  function switchPage(name) {
    const next = document.getElementById(`page-${name}`);
    if (!next || next === activePage) return;

    setNavActive(name);

    if (reduceMotion) {
      activePage.classList.remove('is-active');
      next.classList.add('is-active');
      activePage = next;
      syncActiveLayout();
      return;
    }

    const prev = activePage;
    prev.classList.add('is-leaving');

    setTimeout(() => {
      prev.classList.remove('is-active', 'is-leaving');
      next.classList.add('is-active');
      activePage = next;
      syncActiveLayout();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 240);
  }

  function setLanguage(lang) {
    const pack = i18n[lang] || i18n.en;

    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.body.classList.toggle('lang-zh', lang === 'zh');

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.getAttribute('data-i18n');
      if (pack[key] !== undefined) element.textContent = pack[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((element) => {
      const key = element.getAttribute('data-i18n-html');
      if (pack[key] !== undefined) element.innerHTML = pack[key];
    });

    langButtons.forEach((button) => {
      button.classList.toggle('is-active', button.dataset.lang === lang);
    });

    try {
      localStorage.setItem('site-lang', lang);
    } catch (_) {}

    requestAnimationFrame(syncActiveLayout);
  }

  function handleTopbarScroll() {
    if (!topbar) return;
    topbar.classList.toggle('is-scrolled', window.scrollY > 16);
    topbar.classList.toggle('is-compact', window.scrollY > 90);
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => switchPage(link.dataset.page));
  });

  langButtons.forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });

  document.querySelectorAll('[data-jump-page]').forEach((button) => {
    button.addEventListener('click', () => switchPage(button.dataset.jumpPage));
  });

  let initialLang = 'en';
  try {
    const saved = localStorage.getItem('site-lang');
    if (saved === 'en' || saved === 'zh') initialLang = saved;
  } catch (_) {}

  setLanguage(initialLang);
  syncActiveLayout();
  handleTopbarScroll();

  window.addEventListener('scroll', handleTopbarScroll, { passive: true });
  window.addEventListener('resize', syncActiveLayout, { passive: true });
  window.addEventListener('load', syncActiveLayout, { once: true });
  window.addEventListener('pageshow', syncActiveLayout);

  if (document.fonts?.ready) {
    document.fonts.ready.then(syncActiveLayout).catch(() => {});
  }
})();
