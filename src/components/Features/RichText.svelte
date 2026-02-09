<script lang="ts">
  import { onMount } from 'svelte';
  import {
    Sparkles,
    Type,
    Layers,
    Sigma,
    Code,
    Table as TableIcon,
  } from "lucide-svelte";

  let richTextStep = $state(0);
  let richTextRef: HTMLDivElement | undefined = $state();

  const handleScroll = () => {
    if (!richTextRef) return;
    const rect = richTextRef.getBoundingClientRect();
    const scrollProgress = Math.min(
      Math.max(-rect.top / (rect.height - window.innerHeight), 0),
      1,
    );
    const step = Math.min(Math.floor(scrollProgress * 5), 4);
    richTextStep = step;
  };

  onMount(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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

    window.scrollTo({
      top: targetScrollY,
      behavior: "smooth",
    });
  };

  const steps = [
    { icon: Type, label: "基础格式" },
    { icon: Layers, label: "列表排版" },
    { icon: Sigma, label: "数学公式" },
    { icon: Code, label: "代码展示" },
    { icon: TableIcon, label: "表格与引用" },
  ];
</script>

<div bind:this={richTextRef} class="relative h-[200vh]">
  <div class="sticky top-0 flex h-screen items-end overflow-hidden">
    <div class="mx-auto grid w-full max-w-7xl items-end gap-16 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
      <div class="space-y-8 py-12 text-left">
        <div class="flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-500 text-white shadow-xl shadow-amber-500/20">
          <Sparkles size={36} />
        </div>
        <div class="space-y-4">
          <h3 class="text-4xl font-black text-slate-900 md:text-5xl dark:text-white">
            精美富文本渲染
          </h3>
          <p class="text-xl leading-relaxed text-slate-600 dark:text-slate-400">
            AI 的回答不仅有深度，更有颜值。支持完整的 Markdown
            渲染，让公式、代码、表格清晰可读。
          </p>
        </div>

        <div class="space-y-2">
          {#each steps as item, idx}
            <button
              onclick={() => handleStepClick(idx)}
              class="group -ml-2 flex w-full items-center gap-3 rounded-2xl p-2 text-left transition-all {richTextStep === idx
                ? 'translate-x-2 bg-rose-50/50 text-rose-600 dark:bg-rose-900/10'
                : 'text-slate-400 opacity-60 hover:bg-slate-50 hover:opacity-100 dark:hover:bg-slate-800/50'}"
            >
              <div
                class="flex h-10 w-10 items-center justify-center rounded-xl transition-colors {richTextStep === idx
                  ? 'bg-rose-100 text-rose-600 dark:bg-rose-900/30'
                  : 'bg-slate-100 text-slate-400 group-hover:text-slate-600 dark:bg-slate-800 dark:group-hover:text-slate-300'}"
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
            class="chat-message absolute left-8 right-8 top-1/2 -translate-y-1/2 gap-2 transition-all duration-500 {richTextStep === 0 ? 'opacity-100' : 'pointer-events-none opacity-0'}"
          >
            <h1>主标题 H1</h1>
            <h2>副标题 H2</h2>
            <p class="font-bold">这是加粗文字</p>
            <p class="italic">这是斜体演示</p>
            <p class="line-through">这是删除线内容</p>
            <p class="">
              <a href="#" class="">
                这是一个链接
              </a>
            </p>
            <p class="mt-8 text-sm text-slate-500">
              所有基础 Markdown 语法均可完美解析。
            </p>
          </div>

          <!-- Step 1: Lists -->
          <div
            class="chat-message absolute left-8 right-8 top-1/2 -translate-y-1/2 transition-all duration-500 {richTextStep === 1 ? 'text-left opacity-100' : 'pointer-events-none opacity-0'}"
          >
            <h3>有序与无序列表</h3>
            <ul>
              <li>第一项关键发现</li>
              <li>第二项实验观察</li>
              <li>第三项结论总结</li>
            </ul>
            <ol>
              <li>第一步：配置 API</li>
              <li>第二步：选择模型</li>
              <li>第三步：开始对话</li>
            </ol>
          </div>

          <!-- Step 2: Math Formulas -->
          <div
            class="absolute left-8 right-8 top-1/2 -translate-y-1/2 transition-all duration-500 {richTextStep === 2 ? 'text-left opacity-100' : 'pointer-events-none opacity-0'}"
          >
            <h3 class="mb-4 text-xl font-bold">数学公式 (LaTex)</h3>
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
            <p class="mt-4 text-slate-500">
              行内公式如
              <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline">
                <mi>E</mi>
                <mo>=</mo>
                <mi>m</mi>
                <msup>
                  <mi>c</mi>
                  <mn>2</mn>
                </msup>
              </math>
              也能优雅地融合在正文中。
            </p>
          </div>

          <!-- Step 3: Code -->
          <div
            class="chat-message absolute left-8 right-8 top-1/2 -translate-y-1/2 transition-all duration-500 {richTextStep === 3 ? 'text-left opacity-100' : 'pointer-events-none opacity-0'}"
          >
            <h2>代码块与行内代码</h2>
            <div class="group relative mb-4">
              <div class="absolute top-2 right-4 font-mono text-[10px] text-slate-400">
                JAVASCRIPT
              </div>
              <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-left font-mono text-[10px] leading-relaxed text-rose-300">
                {
                  'import { GoogleGenerativeAI } from "@google/generative-ai";\n\n'
                }
                {
                  "const genAI = new GoogleGenerativeAI(process.env.API_KEY);\n"
                }
                {
                  'const model = genAI.getGenerativeModel({ model: "gemini-pro" });\n\n'
                }
                {"async function run() {\n"}
                {'  const prompt = "Explain AI to me.";\n'}
                {"  const result = await model.generateContent(prompt);\n"}
                {"  console.log(result.response.text());\n"}
                {"}"}
              </pre>
            </div>
            <p class="chat-message">
              支持行内代码，例如 <code>const x = 10;</code> 。
            </p>
          </div>

          <!-- Step 4: Tables and Quote -->
          <div
            class="chat-message absolute left-8 right-8 top-1/2 -translate-y-1/2 transition-all duration-500 {richTextStep === 4 ? 'text-left opacity-100' : 'pointer-events-none opacity-0'}"
          >
            <h2>表格与引用</h2>
            <table>
              <thead>
                <tr>
                  <th>
                    模型
                  </th>
                  <th>
                    延迟
                  </th>
                  <th>
                    准确度
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    Flash
                  </td>
                  <td>
                    低
                  </td>
                  <td>
                    高
                  </td>
                </tr>
                <tr>
                  <td>
                    Pro
                  </td>
                  <td>
                    中
                  </td>
                  <td>
                    极高
                  </td>
                </tr>
              </tbody>
            </table>
            <blockquote>
              "科学的边界在于我们提问的能力。"
            </blockquote>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
