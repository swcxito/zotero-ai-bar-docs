<script>
  import { fade, fly } from 'svelte/transition';
  import { imageState } from './imageStore.svelte.ts';
  import { onMount, onDestroy } from 'svelte';

  let { 
    activeColor = '#2563eb', 
    activeColorDark = '#93c5fd', 
    imgA, imgB, widthA, heightA, widthB, heightB, txtA, txtB, 
    mode = 'both', autoPlay = true, interval = 5000, groupId = 'default'
  } = $props();
  
  let intervalId;
  let isPaused = $state(false);

  function toggle() {
    imageState.isActive = !imageState.isActive;
  }

  function startAutoPlay() {
    if (autoPlay && !isPaused && (mode === 'image' || mode === 'both')) {
      stopAutoPlay();
      intervalId = setInterval(() => {
        toggle();
      }, interval);
    }
  }

  function stopAutoPlay() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  function handleToggle() {
    toggle();
    resetAutoPlay();
  }

  function handleMouseEnter() {
    isPaused = true;
    stopAutoPlay();
  }

  function handleMouseLeave() {
    isPaused = false;
    startAutoPlay();
  }

  onMount(() => {
    if (autoPlay && (mode === 'image' || mode === 'both')) {
      startAutoPlay();
    }
  });

  onDestroy(() => {
    stopAutoPlay();
  });
</script>

<div
  class="image-switcher-wrapper"
  data-image-switcher
  data-switcher-mode={mode}
  data-switcher-group={groupId}
  data-image-a={imgA}
  data-image-b={imgB}
  data-text-a={txtA}
  data-text-b={txtB}
  data-auto-play={autoPlay}
  style="--active-color: {activeColor}; --active-color-dark: {activeColorDark}"
>
{#if mode === 'image' || mode === 'both'}
<div 
  role="region"
  aria-label="Image switcher"
  class="flex flex-col items-center w-full max-w-2xl mx-auto bg-slate-50 dark:bg-slate-800/50 transition-all duration-300"
  onmouseenter={handleMouseEnter}
  onmouseleave={handleMouseLeave}
>
  <div class="relative w-full grid grid-cols-1 grid-rows-1">
    {#if !imageState.isActive}
      <div 
        class="col-start-1 row-start-1 w-full flex items-start justify-center text-slate-900 dark:text-slate-100"
        in:fly={{ x: -20, duration: 400 }}
        out:fade={{ duration: 400 }}
      >
        <img 
          src={imgA} 
          alt={txtA} 
          width={widthA}
          height={heightA}
          class="w-full h-auto object-contain" 
          loading="eager"
          fetchpriority="high"
        />
      </div>
    {:else}
      <div 
        class="col-start-1 row-start-1 w-full flex items-start justify-center text-slate-900 dark:text-slate-100"
        in:fly={{ x: 20, duration: 400 }}
        out:fade={{ duration: 400 }}
      >
        <img 
          src={imgB} 
          alt={txtB} 
          width={widthB}
          height={heightB}
          class="w-full h-auto object-contain" 
          loading="eager"
        />
      </div>
    {/if}
  </div>
</div>
{/if}

{#if mode === 'toggle' || mode === 'both'}
  <div class="flex justify-center items-center gap-4 mt-6">
    <button
      onclick={handleToggle}
      class="relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none shrink-0 {imageState.isActive ? '' : 'bg-slate-300 dark:bg-slate-700'}"
      style={imageState.isActive ? 'background-color: var(--active-color-current)' : ''}
      aria-label="Toggle images"
      aria-checked={imageState.isActive}
      role="switch"
      data-switcher-toggle
    >
      <div
        class="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 {imageState.isActive ? 'translate-x-7' : ''}"
      ></div>
    </button>

    <div class="relative min-w-30 h-7 text-left" data-switcher-label>
      {#if !imageState.isActive}
        <span
          class="absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-lg font-bold text-slate-600 dark:text-slate-400"
          in:fade={{ duration: 300 }}
          out:fade={{ duration: 300 }}
        >
          {txtA}
        </span>
      {:else}
        <span
          class="absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-lg font-bold"
          style="color: var(--active-color-current)"
          in:fade={{ duration: 300 }}
          out:fade={{ duration: 300 }}
        >
          {txtB}
        </span>
      {/if}
    </div>
  </div>
{/if}
</div>

<style>
  .image-switcher-wrapper {
    --active-color-current: var(--active-color);
    width: 100%;
  }

  :global(.dark) .image-switcher-wrapper {
    --active-color-current: var(--active-color-dark);
  }
</style>
