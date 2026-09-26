<script lang="ts">
  import { onMount } from 'svelte';
  import hljs from 'highlight.js/lib/core';
  import typescript from 'highlight.js/lib/languages/typescript';
  import 'highlight.js/styles/atom-one-dark.css';
  import {
    Sparkles,
    Type,
    Layers,
    Sigma,
    Code,
    Table as TableIcon,
  } from "lucide-svelte";
  import { ui } from '../../i18n/ui';

  let { lang = 'en' } = $props();
  const strings = $derived(ui[lang as keyof typeof ui] || ui['en']);


  // Register TypeScript language for highlight.js
  hljs.registerLanguage('typescript', typescript);

  let richTextStep = $state(0);
  let richTextRef: HTMLDivElement | undefined = $state();
  let scrollFrame = 0;
  
  // Highlighted code
  const codeString = `import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI: GoogleGenerativeAI = new GoogleGenerativeAI(
  process.env.API_KEY as string
);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

async function run(): Promise<void> {
  const prompt: string = "Explain AI to me.";
  const result = await model.generateContent(prompt);
  console.log(result.response.text());
}`;
  
  const highlightedCode = hljs.highlight(codeString, { language: 'typescript' }).value;

  const updateStepFromScroll = () => {
    scrollFrame = 0;
    if (!richTextRef) return;
    const rect = richTextRef.getBoundingClientRect();
    const scrollDistance = Math.max(rect.height - window.innerHeight, 1);
    const scrollProgress = Math.min(
      Math.max(-rect.top / scrollDistance, 0),
      1,
    );
    const step = Math.min(Math.floor(scrollProgress * 5), 4);
    richTextStep = step;
  };

  const handleScroll = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(updateStepFromScroll);
  };

  onMount(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  });

  const handleStepClick = (idx: number) => {
    if (!richTextRef) return;
    const rect = richTextRef.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const containerHeight = rect.height;
    const viewportHeight = window.innerHeight;

    // Use idx / 4 to smoothly cover 0, 0.25, 0.5, 0.75, 1.0 progress
    const targetProgress = idx / 4;
    const targetScrollY =
      containerTop + targetProgress * (containerHeight - viewportHeight);

    richTextStep = idx;
    window.scrollTo({
      top: targetScrollY,
      behavior: "smooth",
    });
  };

  const steps = $derived([
    { icon: Type, label: strings['features.richText.step0'] },
    { icon: Layers, label: strings['features.richText.step1'] },
    { icon: Sigma, label: strings['features.richText.step2'] },
    { icon: Code, label: strings['features.richText.step3'] },
    { icon: TableIcon, label: strings['features.richText.step4'] },
  ]);
</script>

<div bind:this={richTextRef} class="relative h-[200vh]" data-rich-text-root data-active-step={richTextStep}>
  <div class="sticky top-0 flex h-screen items-center overflow-hidden">
    <div class="mx-auto grid w-full max-w-7xl items-end gap-16 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
      <div class="space-y-8 py-12 text-left">
        <div class="flex h-16 w-16 items-center justify-center rounded-3xl bg-[var(--page-accent)] text-[var(--page-accent-ink)] shadow-xl shadow-rose-500/20">
          <Sparkles size={36} />
        </div>
        <div class="space-y-4">
          <h3 class="text-4xl font-black text-slate-900 md:text-5xl dark:text-white">
            {strings['features.richText.title']}
          </h3>
          <p class="text-xl leading-relaxed text-slate-600 dark:text-slate-300">
            {strings['features.richText.description']}
          </p>
        </div>

        <div class="space-y-2">
          {#each steps as item, idx}
            <button
              onclick={() => handleStepClick(idx)}
              data-rich-text-step={idx}
              class="group -ml-2 flex w-full items-center gap-3 rounded-2xl p-2 text-left transition-all {richTextStep === idx
                ? 'translate-x-2 bg-rose-50/50 text-rose-700 dark:bg-rose-900/10 dark:text-rose-300'
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 hover:text-slate-700 dark:hover:bg-slate-800/50 dark:hover:text-slate-300'}"
            >
              <div
                data-rich-text-step-icon
                class="flex h-10 w-10 items-center justify-center rounded-xl transition-colors {richTextStep === idx
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'
                  : 'bg-slate-100 text-slate-600 group-hover:text-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:text-slate-200'}"
              >
                <item.icon size={18} />
              </div>
              <span class="text-lg font-bold">{item.label}</span>
            </button>
          {/each}
        </div>
      </div>

      <div class="relative flex h-125 items-end justify-end">
        <div class="relative mb-16 min-h-100 w-full overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-8 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
          <!-- Step 0: Basic Formatting -->
          <div
            data-rich-text-panel="0"
            aria-hidden={richTextStep !== 0}
            class="chat-message absolute left-8 right-8 top-1/2 -translate-y-1/2 gap-2 transition-all duration-500 {richTextStep === 0 ? 'opacity-100' : 'pointer-events-none opacity-0'}"
          >
            <h1>{strings['features.richText.demo.h1']}</h1>
            <h2>{strings['features.richText.demo.h2']}</h2>
            <p class="font-bold">{strings['features.richText.demo.bold']}</p>
            <p class="italic">{strings['features.richText.demo.italic']}</p>
            <p class="line-through">{strings['features.richText.demo.strike']}</p>
            <p class="">
              <a href="https://example.com" class="text-rose-600 dark:text-rose-400 hover:underline">
                {strings['features.richText.demo.link']}
              </a>
            </p>
            <p class="mt-8 text-sm text-slate-600 dark:text-slate-400">
              {strings['features.richText.demo.basicdesc']}
            </p>
          </div>

          <!-- Step 1: Lists -->
          <div
            data-rich-text-panel="1"
            aria-hidden={richTextStep !== 1}
            class="chat-message absolute left-8 right-8 top-1/2 -translate-y-1/2 transition-all duration-500 {richTextStep === 1 ? 'text-left opacity-100' : 'pointer-events-none opacity-0'}"
          >
            <h3>{strings['features.richText.demo.listHeader']}</h3>
            <ul>
              <li>{strings['features.richText.demo.list1']}</li>
              <li>{strings['features.richText.demo.list2']}</li>
              <li>{strings['features.richText.demo.list3']}</li>
            </ul>
            <ol>
              <li>{strings['features.richText.demo.ordered1']}</li>
              <li>{strings['features.richText.demo.ordered2']}</li>
              <li>{strings['features.richText.demo.ordered3']}</li>
            </ol>
          </div>

          <!-- Step 2: Math Formulas -->
          <div
            data-rich-text-panel="2"
            aria-hidden={richTextStep !== 2}
            class="absolute left-8 right-8 top-1/2 -translate-y-1/2 transition-all duration-500 {richTextStep === 2 ? 'text-left opacity-100' : 'pointer-events-none opacity-0'}"
          >
            <h3 class="mb-4 text-xl font-bold">{strings['features.richText.demo.mathTitle']}</h3>
            <div class="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-xl dark:border-slate-700 dark:bg-slate-800">
              <!-- svelte-ignore a11y_missing_content -->
              <math xmlns="http://www.w3.org/1998/Math/MathML" display="block">
                <msup>
                  <mi>e</mi>
                  <mrow>
                    <mi>i</mi>
                    <mi>π</mi>
                  </mrow>
                </msup>
                <mo>+</mo>
                <mn>1</mn>
                <mo>=</mo>
                <mn>0</mn>
              </math>
            </div>
            <p class="mt-4 text-slate-600 dark:text-slate-400">
              {strings['features.richText.demo.mathDescPre']}
              <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline">
                <mi>E</mi>
                <mo>=</mo>
                <mi>m</mi>
                <msup>
                  <mi>c</mi>
                  <mn>2</mn>
                </msup>
              </math>
              {strings['features.richText.demo.mathDescPost']}
            </p>
          </div>

          <!-- Step 3: Code -->
          <div
            data-rich-text-panel="3"
            aria-hidden={richTextStep !== 3}
            class="chat-message absolute left-8 right-8 top-1/2 -translate-y-1/2 transition-all duration-500 {richTextStep === 3 ? 'text-left opacity-100' : 'pointer-events-none opacity-0'}"
          >
            <h2>{strings['features.richText.demo.codeTitle']}</h2>
            <div class="group relative mb-4">
              <div class="absolute top-2 right-4 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                TYPESCRIPT
              </div>
              <pre class="overflow-x-auto rounded-xl bg-[#282c34]! p-4 text-left font-mono text-[11px] leading-relaxed"><code class="hljs language-typescript">{@html highlightedCode}</code></pre>
            </div>
            <p class="chat-message">
              {strings['features.richText.demo.codeDesc']} <code>const x = 10;</code> 。
            </p>
          </div>

          <!-- Step 4: Tables and Quote -->
          <div
            data-rich-text-panel="4"
            aria-hidden={richTextStep !== 4}
            class="chat-message absolute left-8 right-8 top-1/2 -translate-y-1/2 transition-all duration-500 {richTextStep === 4 ? 'text-left opacity-100' : 'pointer-events-none opacity-0'}"
          >
            <h2>{strings['features.richText.demo.tableTitle']}</h2>
            <table>
              <thead>
                <tr>
                  <th>
                    {strings['features.richText.demo.tableHeader1']}
                  </th>
                  <th>
                    {strings['features.richText.demo.tableHeader2']}
                  </th>
                  <th>
                    {strings['features.richText.demo.tableHeader3']}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    {strings['features.richText.demo.tableRow1Col1']}
                  </td>
                  <td>
                    {strings['features.richText.demo.tableRow1Col2']}
                  </td>
                  <td>
                    {strings['features.richText.demo.tableRow1Col3']}
                  </td>
                </tr>
                <tr>
                  <td>
                    {strings['features.richText.demo.tableRow2Col1']}
                  </td>
                  <td>
                    {strings['features.richText.demo.tableRow2Col2']}
                  </td>
                  <td>
                    {strings['features.richText.demo.tableRow2Col3']}
                  </td>
                </tr>
              </tbody>
            </table>
            <blockquote>
              "<span class="font-black">{strings['features.richText.demo.quote']}</span>"
              <p class="pl-12">—— <span class="font-bold">{strings['features.richText.demo.quoteAuthor']}</span></p>
            </blockquote>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
