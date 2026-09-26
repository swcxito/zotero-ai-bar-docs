<script lang="ts">
  import { onMount } from 'svelte';
  import { ui } from '../i18n/ui'; // check path: ../i18n/ui.ts
  import { Download, ExternalLink, Coffee, Heart, Home, Zap } from 'lucide-svelte';

  let { lang = 'en' } = $props();
  // @ts-ignore
  const strings = $derived(ui[lang] || ui['en']);

  const downloadUrl = "https://github.com/swcxito/zotero-ai-bar/releases/latest/download/zotero-ai-bar.xpi";
  const mirrorUrl = "https://github.com/swcxito/zotero-ai-bar/releases";
  const homeUrl = lang === 'en' ? '/' : `/${lang}/`;
  const afdianUrl = "https://afdian.com/a/swcxito";
  const bmcUrl = "https://www.buymeacoffee.com/fukeke";

  let countdown = $state(5);
  let hasStarted = $state(false);

  function triggerDownload() {
    if (hasStarted) return;
    hasStarted = true;
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.setAttribute('download', 'zotero-ai-bar.xpi');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  onMount(() => {
    const timer = setInterval(() => {
      countdown -= 1;
      if (countdown <= 0) {
        clearInterval(timer);
        triggerDownload();
      }
    }, 1000);

    return () => clearInterval(timer);
  });
</script>

<div class="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 space-y-8 animate-fade-in">
  
  <!-- Success Icon / Header -->
  <div class="space-y-4">
    <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 mb-4 animate-bounce-slow">
      <Download size={40} />
    </div>
    <h1 class="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-rose-400">
      {strings['thankyou.title']}
    </h1>
    <p class="text-xl text-slate-600 dark:text-slate-300">
      {strings['thankyou.subtitle']}
    </p>
  </div>

  <!-- Auto Download Status -->
  <div class="h-8">
    {#if countdown > 0}
      <p class="text-slate-500 font-medium">
        {strings['thankyou.autoDownload'].replace('{seconds}', String(countdown))}
      </p>
    {:else}
      <p class="text-rose-600 font-bold flex items-center gap-2">
        {strings['thankyou.downloading']}
      </p>
    {/if}
  </div>

  <!-- Manual Actions -->
  <div class="flex flex-col md:flex-row gap-4 w-full max-w-md mx-auto">
    <a 
      href={downloadUrl}
      class="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[var(--page-accent)] hover:bg-[var(--page-accent-hover)] text-[var(--page-accent-ink)] rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-rose-600/20"
      onclick={triggerDownload}
    >
      <Download size={20} />
      {strings['thankyou.manualDownload']}
    </a>
    <a 
      href={mirrorUrl}
      target="_blank"
      class="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200 rounded-xl font-medium transition-all hover:bg-slate-50 dark:hover:bg-slate-700/50"
    >
      <ExternalLink size={18} />
      {strings['thankyou.mirrorDownload']}
    </a>
  </div>

  <div class="text-sm text-slate-400">
    {strings['thankyou.trouble']}
  </div>

  <!-- Divider -->
  <div class="w-full max-w-2xl h-px bg-slate-200 dark:bg-slate-800 my-8"></div>

  <!-- Support Section -->
  <div class="space-y-6 max-w-2xl w-full">
    <div class="space-y-2">
      <h2 class="text-2xl font-bold flex items-center justify-center gap-2">
        <Heart class="text-rose-500 fill-rose-500" />
        {strings['thankyou.support']}
      </h2>
      <p class="text-slate-500 dark:text-slate-400">
        {strings['thankyou.supportDesc']}
      </p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <!-- Buy Me A Coffee -->
      <a 
      href={bmcUrl}
      target="_blank"
      rel="noopener noreferrer"
        class="group flex items-center p-4 bg-[#FFDD00] text-black rounded-xl hover:bg-[#FFDD00]/90 transition-all hover:-translate-y-1 shadow-md"
      >
        <div class="bg-white p-2 rounded-full mr-4 text-[#FFDD00] shadow-sm">
           <Coffee size={24} fill="currentColor" />
        </div>
        <div class="text-left">
          <div class="font-bold text-lg">Buy me a coffee</div>
          <div class="text-xs opacity-80">Support via BMC</div>
        </div>
        <ExternalLink size={16} class="ml-auto opacity-50 group-hover:opacity-100" />
      </a>

      <!-- Afdian -->
      <a 
      href={afdianUrl}
      target="_blank"
      rel="noopener noreferrer"
        class="group flex items-center p-4 bg-[#946ce6] text-white rounded-xl hover:bg-[#946ce6]/90 transition-all hover:-translate-y-1 shadow-md"
      >
        <div class="bg-white p-2 rounded-full mr-4 text-[#946ce6] shadow-sm">
           <Zap size={24} fill="currentColor" />
        </div>
        <div class="text-left">
          <div class="font-bold text-lg">爱发电</div>
          <div class="text-xs opacity-80">Support via Afdian</div>
        </div>
        <ExternalLink size={16} class="ml-auto opacity-50 group-hover:opacity-100" />
      </a>
    </div>
  </div>

   <a href={homeUrl} class="mt-8 flex items-center gap-2 text-slate-500 hover:text-rose-600 transition-colors">
      <Home size={16} />
      {strings['thankyou.backToDocs']}
  </a>

</div>

<style>
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fade-in 0.6s ease-out forwards;
  }
  .animate-bounce-slow {
    animation: bounce 2s infinite;
  }
</style>
