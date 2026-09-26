<script lang="ts">
  import type { Snippet } from 'svelte';
  import {getVideoSuffix, useTranslations} from '../i18n/utils';
  import type { SupportedLanguage } from '../i18n/ui';

  let { children, lang = 'en' }: { children?: Snippet, lang?: SupportedLanguage } = $props();
  let activeStep = $state(1);

  const t = $derived(useTranslations(lang));

  const steps = $derived.by(() => [
    {
      step: 1,
      text: t('quickstart.step1'),
      video: `/videos/step1${getVideoSuffix(lang)}.mp4`,
    },
    {
      step: 2,
      text: t('quickstart.step2'),
      video: `/videos/step2${getVideoSuffix(lang)}.mp4`,
    },
    {
      step: 3,
      text: t('quickstart.step3'),
      video: `/videos/step3${getVideoSuffix(lang)}.mp4`,
    },
    {
      step: 4,
      text: t('quickstart.step4'),
      video: `/videos/step4${getVideoSuffix(lang)}.mp4`,
    },
    {
      step: 5,
      text: t('quickstart.step5'),
      video: `/videos/barDemo${getVideoSuffix(lang)}.mp4`,
    },
  ]);

  function toggleStep(step: number) {
    activeStep = activeStep === step ? 0 : step;
  }
</script>

<section id="tutorial" class="py-12 md:py-24" data-quickstart>
  <div class="mx-auto max-w-4xl px-3 md:px-4">
    <div class="mb-10 md:mb-16 text-center">
      <h2 class="mb-3 md:mb-4 text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white">
        {t('quickstart.title')}
      </h2>
      <p class="text-base md:text-lg font-medium text-slate-500 dark:text-slate-300">
        {t('quickstart.subtitle')}
      </p>
      <div class="mt-6 md:mt-8 text-center">
        <a
          href={`/${lang}/guides/install`}
          class="inline-block min-h-[44px] rounded-full bg-[var(--page-accent)] px-6 md:px-8 py-2.5 md:py-3 font-bold text-[var(--page-accent-ink)] transition-all duration-300 hover:bg-[var(--page-accent-hover)]"
        >
          {t('quickstart.viewDocs')}
        </a>
      </div>
    </div>

    <div class="space-y-3 md:space-y-4">
      {#each steps as item (item.step)}
        <div
          data-step-card={item.step}
          class="group overflow-hidden rounded-2xl md:rounded-3xl border bg-white transition-all duration-300 dark:bg-slate-900 {activeStep ===
          item.step
            ? 'border-rose-200 shadow-xl shadow-rose-500/5 dark:border-rose-900/50'
            : 'border-slate-100 shadow-sm hover:border-rose-100 dark:border-slate-800 dark:hover:border-rose-900/30'}"
        >
          <button
            onclick={() => toggleStep(item.step)}
            data-step-toggle={item.step}
            aria-expanded={activeStep === item.step}
            class="flex w-full items-center gap-3 md:gap-6 p-4 md:p-6 text-left min-h-[72px]"
          >
            <div
              data-step-number
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base md:text-lg font-black transition-all duration-300 md:h-12 md:w-12 md:text-xl {activeStep ===
              item.step
                ? 'bg-[var(--page-accent)] text-[var(--page-accent-ink)] shadow-lg shadow-rose-600/20'
                : 'bg-slate-100 text-slate-500 group-hover:bg-rose-50 group-hover:text-rose-600 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-rose-900/20 dark:group-hover:text-rose-300'}">
              {item.step}
            </div>
            <div
              class="grow text-base md:text-lg lg:text-xl font-bold text-slate-800 dark:text-slate-100"
            >
              {item.text}
            </div>
            <div
              data-step-arrow
              class="h-5 w-5 md:h-6 md:w-6 text-slate-600 dark:text-slate-400 transition-transform duration-300 {activeStep ===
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
            data-step-content={item.step}
            class="grid transition-all duration-500 ease-in-out"
            style="grid-template-rows: {activeStep === item.step ? '1fr' : '0fr'}; opacity: {activeStep === item.step ? '1' : '0'};"
          >
            <div class="overflow-hidden">
              <div class="px-4 pb-4 md:px-24 md:pb-8">
                <div
                  class="overflow-hidden rounded-xl md:rounded-2xl bg-slate-50 shadow-inner dark:bg-slate-800"
                >
                  <video
                    src={item.video}
                    autoplay
                    loop
                    muted
                    playsinline
                    preload={item.step === 5 ? "none" : "metadata"}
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
