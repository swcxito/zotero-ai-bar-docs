<script>
  import { fade } from 'svelte/transition';
  import { onMount, onDestroy } from 'svelte';

  let { 
    items = [], 
    activeColor = '#059669', 
    activeColorDark = '#34d399', 
    autoPlay = true, 
    interval = 5000 
  } = $props();
  let activeIndex = $state(0);
  let intervalId;
  let isPaused = $state(false);

  function handleMouseEnter(index) {
    activeIndex = index;
    isPaused = true;
    stopAutoPlay();
  }

  function handleMouseLeave() {
    isPaused = false;
    startAutoPlay();
  }

  function nextSlide() {
    activeIndex = (activeIndex + 1) % items.length;
  }

  function startAutoPlay() {
    if (autoPlay && !isPaused && items.length > 1) {
      intervalId = setInterval(() => {
        nextSlide();
      }, interval);
    }
  }

  function stopAutoPlay() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  onMount(() => {
    if (autoPlay) {
      startAutoPlay();
    }
  });

  onDestroy(() => {
    stopAutoPlay();
  });
</script>

<div 
  role="region" 
  aria-label="Multi-language switcher" 
  class="flex flex-row h-112 w-full multilang-switcher-wrapper"
  data-multi-language-switcher
  onmouseleave={handleMouseLeave}
  style="--active-color: {activeColor}; --active-color-dark: {activeColorDark}"
>
    <!-- 图片展示区域 -->
  <div class="flex-1 relative overflow-hidden flex items-center justify-center bg-zinc-100 dark:bg-slate-800/30">
    {#each items as item, i}
      {#if activeIndex === i}
        <div 
          class="absolute inset-0 flex items-center justify-center"
          in:fade={{ duration: 300 }}
          out:fade={{ duration: 200 }}
        >
          <img 
            src={item.image} 
            alt={item.label} 
            width={item.width}
            height={item.height}
            class="w-full h-full object-contain"
            data-multi-language-preview
            loading={i === 0 ? "eager" : "lazy"}
            fetchpriority={i === 0 ? "high" : "auto"}
          />
        </div>
      {/if}
    {/each}
  </div>

  <!-- 竖向按钮列 -->
  <div class="flex flex-col justify-center gap-2 p-2 w-24 shrink-0 border-r border-slate-200 dark:border-slate-700  bg-white dark:bg-slate-900">
    {#each items as item, i}
      <button
        onmouseenter={() => handleMouseEnter(i)}
        data-language-option
        data-image={item.image}
        data-label={item.label}
        data-width={item.width}
        data-height={item.height}
        class="relative py-3 w-full rounded-lg text-sm font-bold transition-all duration-300 overflow-hidden border {activeIndex === i ? 'shadow-sm translate-x-1' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'}"
        style:border-color={activeIndex === i ? 'var(--active-color-current)' : 'transparent'}
        style:color={activeIndex === i ? 'var(--active-color-current)' : ''}
        style:background-color={activeIndex === i ? 'color-mix(in srgb, var(--active-color-current) 10%, transparent)' : 'transparent'}
      >
        {item.label}
        {#if activeIndex === i}
          <div
            data-active-indicator
            class="absolute left-0 top-0 bottom-0 w-1" 
            style="background-color: var(--active-color-current)"
          ></div>
        {/if}
      </button>
    {/each}
  </div>
</div>

<style>
  button {
    cursor: pointer;
    outline: none;
  }

  .multilang-switcher-wrapper {
    --active-color-current: var(--active-color);
  }

  :global(.dark) .multilang-switcher-wrapper {
    --active-color-current: var(--active-color-dark);
  }
</style>
