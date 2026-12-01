const EMAIL = "pedrosilva01.oficial@mail.com";

const i18n = {
  pt: {
    "status.pill": "Disponível para novos desafios",
    "nav.projects": "Projetos",
    "nav.contact": "Contacto",
    "cmd.btn": "Atalhos",
    "hero.eyebrow": "Engenharia de Sistemas, ITSM & Web",
    "hero.title1": "Pedro Silva.",
    "hero.title2": "Sistemas estáveis, interfaces limpas.",
    "hero.desc": "Foco-me em <strong>gestão de serviços de TI (ITSM)</strong>, <strong>infraestrutura em Docker</strong> preparada para picos de carga e <strong>desenvolvimento web</strong>. Gosto de montar plataformas que aguentam o dia a dia real — sem descurar a experiência de quem as usa.",
    "hero.cta1": "Ver Projetos ↓",
    "hero.hint": "para navegar depressa, copiar o e-mail ou mudar de idioma",
    "topo.title": "Arquitetura de Referência",
    "svc.kicker": "Projetos Públicos",
    "svc.title": "O que tenho construído",
    "svc.sub": "Código aberto, testado e pronto a correr",
    "p1.cat": "Infraestrutura · LMS de Alta Concorrência",
    "p1.desc": "Stack Docker Compose construída de raiz para aguentar picos de exames simultâneos em instituições com milhares de utilizadores. Inclui PostgreSQL 16 afinado, duas instâncias Redis separadas (sessões e cache MUC), Nginx com X-Accel-Redirect, cron dedicado com supercronic e scripts em Bash para validação e backups a quente.",
    "p2.cat": "ITSM · Infraestrutura",
    "p2.desc": "Stack Docker Compose pronta para produção de GLPI 11 com MariaDB 11.4 afinada, cache Redis dedicada, limites PHP ajustados, configuração automática de fuso horário e rotina de backups.",
    "p3.cat": "ITSM · Extensão PHP",
    "p3.desc": "Plugin leve em PHP para GLPI 11 que regista quem abriu cada ticket, quando e quantas vezes — com debounce integrado para evitar escritas desnecessárias na base de dados.",
    "btn.repo": "Ver no GitHub ↗",
    "contact.title": "Vamos falar?",
    "contact.desc": "Se quiseres trocar ideias sobre infraestrutura, ITSM ou algum destes projetos, envia mensagem.",
    "contact.copy": "Copiar E-mail",
    "footer.note": "Feito em HTML, CSS e JavaScript puro.",
    "toast.email": "E-mail copiado!"
  },
  en: {
    "status.pill": "Open to new challenges",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "cmd.btn": "Shortcuts",
    "hero.eyebrow": "Systems Engineering, ITSM & Web",
    "hero.title1": "Pedro Silva.",
    "hero.title2": "Reliable systems, clean interfaces.",
    "hero.desc": "I focus on <strong>IT Service Management (ITSM)</strong>, <strong>Docker infrastructure</strong> built for real load spikes, and <strong>web development</strong>. I like building platforms that hold up in production — without overlooking the people using them.",
    "hero.cta1": "View Projects ↓",
    "hero.hint": "to jump around quickly, copy email, or switch language",
    "topo.title": "Reference Architecture",
    "svc.kicker": "Public Projects",
    "svc.title": "What I've been building",
    "svc.sub": "Open source, tested, and ready to run",
    "p1.cat": "Infrastructure · High-Concurrency LMS",
    "p1.desc": "Clean-room Docker Compose stack built to handle simultaneous exam spikes for institutions with thousands of users. Features tuned PostgreSQL 16, split Redis instances (sessions and MUC cache), Nginx X-Accel-Redirect, dedicated supercronic, and Bash scripts for validation and hot backups.",
    "p2.cat": "ITSM · Infrastructure",
    "p2.desc": "Production-ready Docker Compose stack for GLPI 11 featuring tuned MariaDB 11.4, dedicated Redis cache, optimized PHP limits, automated timezone setup, and scheduled backups.",
    "p3.cat": "ITSM · PHP Extension",
    "p3.desc": "Lightweight PHP plugin for GLPI 11 that tracks who opened each ticket, when, and how many times — with built-in debounce to avoid unnecessary database writes.",
    "btn.repo": "View on GitHub ↗",
    "contact.title": "Want to talk?",
    "contact.desc": "If you'd like to discuss infrastructure, ITSM, or any of these projects, feel free to reach out.",
    "contact.copy": "Copy Email",
    "footer.note": "Built with plain HTML, CSS, and JavaScript.",
    "toast.email": "Email copied!"
  }
};

const topologyInfo = {
  pt: {
    nginx:    { tag: "Nginx",      amber: false, text: "Entrega de ficheiros via X-Accel-Redirect e isolamento de rede.", metric: "Camada Web" },
    php:      { tag: "PHP-FPM",    amber: false, text: "Workers estáticos e OPcache afinado para picos súbitos.",         metric: "Aplicação" },
    postgres: { tag: "PostgreSQL", amber: false, text: "Escrita concorrente sem bloqueios e backups consistentes.",       metric: "Base de Dados" },
    redis:    { tag: "Redis ×2",   amber: false, text: "Sessões e cache separados para evitar perdas sob pressão.",       metric: "Memória" },
    itsm:     { tag: "ITSM",       amber: true,  text: "Gestão de incidentes, fluxos de suporte e automação.",            metric: "Service Desk" },
    plugin:   { tag: "Extensões",  amber: true,  text: "Plugins leves em PHP com debounce e auditoria nativa.",           metric: "Customização" },
    mariadb:  { tag: "MariaDB",    amber: true,  text: "Base de dados afinada com fuso horário e backups agendados.",     metric: "Persistência" }
  },
  en: {
    nginx:    { tag: "Nginx",      amber: false, text: "File offloading via X-Accel-Redirect and network isolation.",     metric: "Web Tier" },
    php:      { tag: "PHP-FPM",    amber: false, text: "Static workers and tuned OPcache for sudden traffic spikes.",     metric: "Application" },
    postgres: { tag: "PostgreSQL", amber: false, text: "Lock-free concurrent writes and consistent hot snapshots.",       metric: "Database" },
    redis:    { tag: "Redis ×2",   amber: false, text: "Split sessions and cache to prevent drops under memory load.",    metric: "In-Memory" },
    itsm:     { tag: "ITSM",       amber: true,  text: "Incident management, service workflows, and automation.",         metric: "Service Desk" },
    plugin:   { tag: "Extensions", amber: true,  text: "Lightweight PHP plugins with built-in debounce and auditing.",    metric: "Customization" },
    mariadb:  { tag: "MariaDB",    amber: true,  text: "Tuned database with automated timezones and scheduled backups.",  metric: "Persistence" }
  }
};

let activeNodeKey = "nginx";

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}

function updateInspector(key, animate = true) {
  const lang = document.documentElement.lang === "en" ? "en" : "pt";
  const data = topologyInfo[lang][key];
  if (!data) return;
  activeNodeKey = key;

  const wrap = document.getElementById("insp-wrap");
  const tag = document.getElementById("insp-tag");
  const text = document.getElementById("insp-text");
  const metric = document.getElementById("insp-metric");

  const apply = () => {
    tag.textContent = data.tag;
    tag.classList.toggle("amber", data.amber);
    text.textContent = data.text;
    metric.textContent = data.metric;
  };

  if (!animate) {
    apply();
    return;
  }

  wrap.classList.add("switching");
  setTimeout(() => {
    apply();
    wrap.classList.remove("switching");
  }, 130);
}

function setLang(lang) {
  const dict = i18n[lang] || i18n.pt;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.getElementById("lang-toggle").textContent = lang === "pt" ? "EN" : "PT";
  localStorage.setItem("psilva_lang", lang);
  updateInspector(activeNodeKey, false);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    const lang = document.documentElement.lang === "en" ? "en" : "pt";
    showToast(i18n[lang]["toast.email"]);
  } catch {
    window.location.href = `mailto:${EMAIL}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Idioma
  const saved = localStorage.getItem("psilva_lang");
  setLang(saved || (navigator.language.startsWith("pt") ? "pt" : "en"));

  document.getElementById("lang-toggle").addEventListener("click", () => {
    setLang(document.documentElement.lang === "pt" ? "en" : "pt");
  });

  document.getElementById("copy-email-btn").addEventListener("click", copyEmail);

  // 2. Barra de progresso de scroll
  const progress = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  }, { passive: true });

  // 3. Spotlight + Borda luminosa nos cartões Bento
  document.querySelectorAll(".bento-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 4. Botões magnéticos subtis (GSAP)
  if (typeof gsap !== "undefined") {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.24;
        gsap.to(btn, { x, y, duration: 0.25, ease: "power2.out" });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.5)" });
      });
    });
  }

  // 5. Topologia interativa com destaque de ligações
  const nodes = document.querySelectorAll(".topo-node");
  const wires = document.querySelectorAll(".wire-flow");

  function highlightNode(node) {
    const key = node.getAttribute("data-node");
    nodes.forEach((n) => n.classList.remove("active"));
    node.classList.add("active");

    wires.forEach((w) => {
      const pair = w.getAttribute("data-connects").split(" ");
      const connected = pair.includes(key);
      w.classList.toggle("lit", connected);
      w.classList.toggle("dimmed", !connected);
    });

    if (key !== activeNodeKey) {
      updateInspector(key, true);
    }
  }

  nodes.forEach((node) => {
    node.addEventListener("mouseenter", () => highlightNode(node));
    node.addEventListener("click", () => highlightNode(node));
  });

  document.querySelector(".topology-svg").addEventListener("mouseleave", () => {
    wires.forEach((w) => w.classList.remove("lit", "dimmed"));
  });

  // 6. Command Palette (Ctrl + K)
  const overlay = document.getElementById("cmd-overlay");
  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");
  let selectedIndex = 0;

  const commands = [
    { label: "Moodle 4.5 LTS Production Stack", hint: "GitHub ↗", action: () => window.open("https://github.com/PSilva001/moodle-production-stack", "_blank") },
    { label: "GLPI 11 Production Stack", hint: "GitHub ↗", action: () => window.open("https://github.com/PSilva001/glpi11-production-stack", "_blank") },
    { label: "TicketViewTracker (Plugin GLPI 11)", hint: "GitHub ↗", action: () => window.open("https://github.com/PSilva001/ticketviewtracker", "_blank") },
    { label: "Copiar E-mail (" + EMAIL + ")", hint: "Copiar", action: copyEmail },
    { label: "Abrir LinkedIn", hint: "Externo ↗", action: () => window.open("https://www.linkedin.com/in/pedromosilva01/", "_blank") },
    { label: "Abrir GitHub", hint: "Externo ↗", action: () => window.open("https://github.com/PSilva001", "_blank") },
    { label: "Mudar Idioma / Switch Language (PT ⇄ EN)", hint: "PT / EN", action: () => setLang(document.documentElement.lang === "pt" ? "en" : "pt") }
  ];

  let filtered = [...commands];

  function renderCommands() {
    list.innerHTML = "";
    filtered.forEach((cmd, idx) => {
      const li = document.createElement("li");
      li.className = "cmd-item" + (idx === selectedIndex ? " selected" : "");
      li.innerHTML = `<span>${cmd.label}</span><span class="cmd-item-hint">${cmd.hint}</span>`;
      li.addEventListener("click", () => {
        cmd.action();
        closeCmd();
      });
      list.appendChild(li);
    });
  }

  function openCmd() {
    overlay.classList.add("open");
    input.value = "";
    filtered = [...commands];
    selectedIndex = 0;
    renderCommands();
    input.focus();
  }

  function closeCmd() {
    overlay.classList.remove("open");
  }

  document.getElementById("open-cmd").addEventListener("click", openCmd);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeCmd(); });

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase();
    filtered = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    selectedIndex = 0;
    renderCommands();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      overlay.classList.contains("open") ? closeCmd() : openCmd();
      return;
    }
    if (!overlay.classList.contains("open")) return;

    if (e.key === "Escape") {
      closeCmd();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % Math.max(filtered.length, 1);
      renderCommands();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1);
      renderCommands();
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
      closeCmd();
    }
  });

  // 7. Animações de entrada + ScrollTrigger (blur-to-sharp)
  if (typeof gsap !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-copy > *", {
      opacity: 0,
      y: 18,
      filter: "blur(6px)",
      duration: 0.7,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "filter"
    });

    gsap.from(".console-panel", {
      opacity: 0,
      y: 22,
      scale: 0.98,
      duration: 0.8,
      delay: 0.15,
      ease: "power3.out"
    });

    gsap.utils.toArray(".reveal-card").forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 26,
        filter: "blur(5px)",
        duration: 0.65,
        delay: i * 0.06,
        ease: "power3.out",
        clearProps: "filter",
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
          once: true
        }
      });
    });
  }
});
