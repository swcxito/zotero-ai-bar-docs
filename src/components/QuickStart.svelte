<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children }: { children?: Snippet } = $props();
  let activeStep = $state(1);

  const steps = [
    {
      step: 1,
      text: "下载并安装 Zotero AI Bar 插件 (.xpi 文件)",
      video: "/videos/step1.mp4",
    },
    {
      step: 2,
      text: "在 Zotero 设置中找到 AI Bar 标签页",
      video: "/videos/step2.mp4",
    },
    {
      step: 3,
      text: "添加 AI 供应商，填写 API Key 和模型名称",
      video: "/videos/step3.mp4",
    },
    {
      step: 4,
      text: "保存设置并返回阅读器",
      video: "/videos/step4.mp4",
    },
    {
      step: 5,
      text: "划选一段文字，点击出现的 AI 按钮！",
      video: "/videos/barDemo.mp4",
    },
  ];

  function toggleStep(step: number) {
    activeStep = activeStep === step ? 0 : step;
  }
</script>

<section id="tutorial" class="py-24">
  <div class="mx-auto max-w-4xl px-4">
    <div class="mb-16 text-center">
      <h2 class="mb-4 text-4xl font-black text-slate-900 dark:text-white">
        快速开始
      </h2>
      <p class="text-lg font-medium text-slate-500 dark:text-slate-400">
        只需五步，开启你的科研 AI 之旅
      </p>
    </div>

    <div class="space-y-4">
      {#each steps as item (item.step)}
        <div
          class="group overflow-hidden rounded-3xl border bg-white transition-all duration-300 dark:bg-slate-900 {activeStep ===
          item.step
            ? 'border-rose-200 shadow-xl shadow-rose-500/5 dark:border-rose-900/50'
            : 'border-slate-100 shadow-sm hover:border-rose-100 dark:border-slate-800 dark:hover:border-rose-900/30'}"
        >
          <button
            onclick={() => toggleStep(item.step)}
            class="flex w-full items-center gap-6 p-6 text-left md:p-8"
          >
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-black transition-all duration-300 md:h-12 md:w-12 md:text-xl {activeStep ===
              item.step
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/20'
                : 'bg-slate-100 text-slate-500 group-hover:bg-rose-50 group-hover:text-rose-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-rose-900/20'}"
            >
              {item.step}
            </div>
            <div
              class="grow text-lg font-bold text-slate-800 md:text-xl dark:text-slate-100"
            >
              {item.text}
            </div>
            <div
              class="h-6 w-6 text-slate-400 transition-transform duration-300 {activeStep ===
              item.step
                ? 'rotate-180 text-rose-600'
                : ''}"
            >
              {#if children}
                {@render children()}
              {/if}
            </div>
          </button>

          <div
            class="grid transition-all duration-500 ease-in-out"
            style="grid-template-rows: {activeStep === item.step ? '1fr' : '0fr'}; opacity: {activeStep === item.step ? '1' : '0'};"
          >
            <div class="overflow-hidden">
              <div class="px-6 pb-6 md:px-24 md:pb-8">
                <div
                  class="overflow-hidden rounded-2xl bg-slate-50 shadow-inner dark:bg-slate-800"
                >
                  <video
                    src={item.video}
                    autoplay
                    loop
                    muted
                    playsinline
                    class="h-auto w-full object-cover"
                  >
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
