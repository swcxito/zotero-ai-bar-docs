<script>
  import { fade, fly } from 'svelte/transition';
  import { imageState } from './imageStore.svelte.ts';
  import { onMount, onDestroy } from 'svelte';

  let { activeColor = '#3b82f6', imgA, imgB, txtA, txtB, mode = 'both', autoPlay = true, interval = 5000 } = $props();
  
  let intervalId;
  let isPaused = $state(false);

  function toggle() {
    imageState.isActive = !imageState.isActive;
  }

  function startAutoPlay() {
    if (autoPlay && !isPaused) {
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

  function handleMouseEnter() {
    isPaused = true;
    stopAutoPlay();
  }

  function handleMouseLeave() {
    isPaused = false;
    startAutoPlay();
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
        class="col-start-1 row-start-1 w-full flex items-start justify-center"
        in:fly={{ x: -20, duration: 400 }}
        out:fade={{ duration: 400 }}
      >
        <img 
          src={imgA} 
          alt={txtA} 
          class="w-full h-auto object-contain" 
          loading="eager"

        />
      </div>
    {:else}
      <div 
        class="col-start-1 row-start-1 w-full flex items-start justify-center"
        in:fly={{ x: 20, duration: 400 }}
        out:fade={{ duration: 400 }}
      >
        <img 
          src={imgB} 
          alt={txtB} 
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
      onclick={toggle}
      class="relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none flex-shrink-0"
      style="background-color: {imageState.isActive ? activeColor : '#d1d5db'}"
      aria-label="Toggle images"
    >
      <div
        class="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 {imageState.isActive ? 'translate-x-7' : ''}"
      ></div>
    </button>

    <div class="relative min-w-[120px] h-7">
      {#if !imageState.isActive}
        <span
          class="absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-lg font-medium text-gray-600 dark:text-gray-400"
          in:fade={{ duration: 300 }}
          out:fade={{ duration: 300 }}
        >
          {txtA}
        </span>
      {:else}
        <span
          class="absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-lg font-medium"
          style="color: {activeColor}"
          in:fade={{ duration: 300 }}
          out:fade={{ duration: 300 }}
        >
          {txtB}
        </span>
      {/if}
    </div>
  </div>
{/if}


<style>
  /* 可选：添加一些平滑滚动相关的样式 */
</style>
