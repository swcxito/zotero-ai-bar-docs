const richTextActiveClasses = [
  "translate-x-2",
  "bg-rose-50/50",
  "text-rose-700",
  "dark:bg-rose-900/10",
  "dark:text-rose-300",
];

const richTextInactiveClasses = [
  "text-slate-500",
  "dark:text-slate-400",
  "hover:bg-slate-50",
  "hover:text-slate-700",
  "dark:hover:bg-slate-800/50",
  "dark:hover:text-slate-300",
];

const richTextIconActiveClasses = [
  "bg-rose-100",
  "text-rose-700",
  "dark:bg-rose-900/30",
  "dark:text-rose-300",
];

const richTextIconInactiveClasses = [
  "bg-slate-100",
  "text-slate-600",
  "group-hover:text-slate-700",
  "dark:bg-slate-800",
  "dark:text-slate-300",
  "dark:group-hover:text-slate-200",
];

function toggleClasses(element: Element, classes: string[], enabled: boolean) {
  for (const className of classes) element.classList.toggle(className, enabled);
}

function initRichText() {
  const roots = Array.from(document.querySelectorAll<HTMLElement>("[data-rich-text-root]"));
  if (roots.length === 0) return;

  const setStep = (root: HTMLElement, step: number) => {
    root.dataset.activeStep = String(step);

    for (const button of root.querySelectorAll<HTMLButtonElement>("[data-rich-text-step]")) {
      const active = Number(button.dataset.richTextStep) === step;
      button.setAttribute("aria-current", active ? "step" : "false");
      toggleClasses(button, richTextActiveClasses, active);
      toggleClasses(button, richTextInactiveClasses, !active);

      const icon = button.querySelector("[data-rich-text-step-icon]");
      if (icon) {
        toggleClasses(icon, richTextIconActiveClasses, active);
        toggleClasses(icon, richTextIconInactiveClasses, !active);
      }
    }

    for (const panel of root.querySelectorAll<HTMLElement>("[data-rich-text-panel]")) {
      const active = Number(panel.dataset.richTextPanel) === step;
      panel.setAttribute("aria-hidden", String(!active));
      toggleClasses(panel, ["opacity-100"], active);
      toggleClasses(panel, ["opacity-0", "pointer-events-none"], !active);
      if (panel.dataset.richTextPanel !== "0") {
        toggleClasses(panel, ["text-left"], active);
      }
    }
  };

  for (const root of roots) {
    setStep(root, Number(root.dataset.activeStep) || 0);

    root.addEventListener("click", (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>("[data-rich-text-step]");
      if (!button) return;

      const step = Number(button.dataset.richTextStep);
      const rect = root.getBoundingClientRect();
      const distance = Math.max(root.offsetHeight - window.innerHeight, 0);
      const target = window.scrollY + rect.top + (step / 4) * distance;
      setStep(root, step);
      window.scrollTo({ top: target, behavior: "smooth" });
    });
  }

  let frame = 0;
  const update = () => {
    frame = 0;
    for (const root of roots) {
      const rect = root.getBoundingClientRect();
      const distance = Math.max(root.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / distance, 0), 1);
      setStep(root, Math.min(Math.floor(progress * 5), 4));
    }
  };
  const scheduleUpdate = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(update);
  };

  scheduleUpdate();
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
}

function initContextSwitcher() {
  const groups = new Map<string, boolean>();
  const roots = Array.from(document.querySelectorAll<HTMLElement>("[data-image-switcher]"));

  const renderGroup = (groupId: string) => {
    const active = groups.get(groupId) ?? true;
    for (const root of roots.filter((item) => item.dataset.switcherGroup === groupId)) {
      const image = root.querySelector<HTMLImageElement>("img");
      if (image && (root.dataset.switcherMode === "image" || root.dataset.switcherMode === "both")) {
        image.src = active ? root.dataset.imageB ?? "" : root.dataset.imageA ?? "";
        image.alt = active ? root.dataset.textB ?? "" : root.dataset.textA ?? "";
      }

      const button = root.querySelector<HTMLButtonElement>("[data-switcher-toggle]");
      if (!button) continue;
      button.setAttribute("aria-checked", String(active));
      button.style.backgroundColor = active ? "var(--active-color-current)" : "";
      button.classList.toggle("bg-slate-300", !active);
      button.classList.toggle("dark:bg-slate-700", !active);
      button.querySelector("div")?.classList.toggle("translate-x-7", active);

      const label = root.querySelector<HTMLElement>("[data-switcher-label] span");
      if (label) {
        label.textContent = active ? root.dataset.textB ?? "" : root.dataset.textA ?? "";
        label.style.color = active ? "var(--active-color-current)" : "";
        label.classList.toggle("text-slate-600", !active);
        label.classList.toggle("dark:text-slate-400", !active);
      }
    }
  };

  for (const root of roots) {
    const groupId = root.dataset.switcherGroup ?? "default";
    if (!groups.has(groupId)) groups.set(groupId, true);
    renderGroup(groupId);

    root.querySelector("[data-switcher-toggle]")?.addEventListener("click", () => {
      groups.set(groupId, !(groups.get(groupId) ?? true));
      renderGroup(groupId);
    });
  }

  const timers = new Map<string, number>();
  for (const root of roots) {
    const groupId = root.dataset.switcherGroup ?? "default";
    if (
      root.dataset.switcherMode !== "image" &&
      root.dataset.switcherMode !== "both"
    ) continue;
    if (root.dataset.autoPlay !== "true" || timers.has(groupId)) continue;

    let paused = false;
    const timer = window.setInterval(() => {
      if (paused) return;
      groups.set(groupId, !(groups.get(groupId) ?? true));
      renderGroup(groupId);
    }, 5000);
    timers.set(groupId, timer);
    root.addEventListener("mouseenter", () => { paused = true; });
    root.addEventListener("mouseleave", () => { paused = false; });
  }
}

function initLanguageSwitcher() {
  for (const root of document.querySelectorAll<HTMLElement>("[data-multi-language-switcher]")) {
    const options = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-language-option]"));
    const image = root.querySelector<HTMLImageElement>("[data-multi-language-preview]");
    if (!image || options.length === 0) continue;

    let activeIndex = 0;
    let paused = false;

    const select = (index: number) => {
      const option = options[index];
      if (!option) return;
      activeIndex = index;
      image.src = option.dataset.image ?? "";
      image.alt = option.dataset.label ?? "";
      image.width = Number(option.dataset.width) || image.width;
      image.height = Number(option.dataset.height) || image.height;
      image.loading = "eager";

      options.forEach((button, buttonIndex) => {
        const active = buttonIndex === index;
        button.classList.toggle("shadow-sm", active);
        button.classList.toggle("translate-x-1", active);
        button.classList.toggle("border-transparent", !active);
        button.classList.toggle("text-slate-500", !active);
        button.classList.toggle("hover:text-slate-700", !active);
        button.classList.toggle("dark:text-slate-400", !active);
        button.classList.toggle("dark:hover:text-slate-300", !active);
        button.style.borderColor = active ? "var(--active-color-current)" : "transparent";
        button.style.color = active ? "var(--active-color-current)" : "";
        button.style.backgroundColor = active
          ? "color-mix(in srgb, var(--active-color-current) 10%, transparent)"
          : "transparent";
        button.querySelector("[data-active-indicator]")?.remove();
        if (active) {
          const indicator = document.createElement("span");
          indicator.dataset.activeIndicator = "";
          indicator.className = "absolute left-0 top-0 bottom-0 w-1";
          indicator.style.backgroundColor = "var(--active-color-current)";
          button.append(indicator);
        }
      });
    };

    options.forEach((button, index) => {
      button.addEventListener("mouseenter", () => {
        paused = true;
        select(index);
      });
      button.addEventListener("click", () => select(index));
    });
    root.addEventListener("mouseleave", () => { paused = false; });
    window.setInterval(() => {
      if (!paused) select((activeIndex + 1) % options.length);
    }, 5000);
    select(0);
  }
}

function initQuickStart() {
  for (const root of document.querySelectorAll<HTMLElement>("[data-quickstart]")) {
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-step-card]"));

    const setActiveStep = (activeStep: number) => {
      cards.forEach((card) => {
        const step = Number(card.dataset.stepCard);
        const active = activeStep === step;
        const button = card.querySelector<HTMLButtonElement>("[data-step-toggle]");
        const number = card.querySelector<HTMLElement>("[data-step-number]");
        const arrow = card.querySelector<HTMLElement>("[data-step-arrow]");
        const content = card.querySelector<HTMLElement>(`[data-step-content="${step}"]`);
        const video = card.querySelector<HTMLVideoElement>("video");

        card.classList.toggle("border-rose-200", active);
        card.classList.toggle("shadow-xl", active);
        card.classList.toggle("shadow-rose-500/5", active);
        card.classList.toggle("dark:border-rose-900/50", active);
        card.classList.toggle("border-slate-100", !active);
        card.classList.toggle("shadow-sm", !active);
        card.classList.toggle("hover:border-rose-100", !active);
        card.classList.toggle("dark:border-slate-800", !active);
        card.classList.toggle("dark:hover:border-rose-900/30", !active);

        number?.classList.toggle("bg-[var(--page-accent)]", active);
        number?.classList.toggle("text-[var(--page-accent-ink)]", active);
        number?.classList.toggle("shadow-lg", active);
        number?.classList.toggle("shadow-rose-600/20", active);
        number?.classList.toggle("bg-slate-100", !active);
        number?.classList.toggle("text-slate-500", !active);
        number?.classList.toggle("group-hover:bg-rose-50", !active);
        number?.classList.toggle("group-hover:text-rose-600", !active);
        number?.classList.toggle("dark:bg-slate-800", !active);
        number?.classList.toggle("dark:text-slate-300", !active);
        number?.classList.toggle("dark:group-hover:bg-rose-900/20", !active);
        number?.classList.toggle("dark:group-hover:text-rose-300", !active);

        arrow?.classList.toggle("rotate-180", active);
        arrow?.classList.toggle("text-rose-600", active);
        content?.style.setProperty("grid-template-rows", active ? "1fr" : "0fr");
        content?.style.setProperty("opacity", active ? "1" : "0");
        button?.setAttribute("aria-expanded", String(active));

        if (video) {
          if (active) void video.play().catch(() => {});
          else video.pause();
        }
      });
    };

    const initiallyActive = cards.find((card) => {
      const content = card.querySelector<HTMLElement>("[data-step-content]");
      return content?.style.gridTemplateRows === "1fr";
    });
    setActiveStep(Number(initiallyActive?.dataset.stepCard) || 0);

    root.addEventListener("click", (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>("[data-step-toggle]");
      if (!button) return;
      const step = Number(button.dataset.stepToggle);
      const isOpen = button.getAttribute("aria-expanded") === "true";
      setActiveStep(isOpen ? 0 : step);
    });
  }
}

initRichText();
initContextSwitcher();
initLanguageSwitcher();
initQuickStart();
