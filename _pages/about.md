---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Hello! I am a third-year PhD student in Computer Science at Washington University in St. Louis. I'm fortunate to be advised by Prof. [**Yixin Chen**](https://www.cse.wustl.edu/~yixin.chen/) and to work closely with Prof. [**Muhan Zhang**](https://muhanzhang.github.io/) at Peking University. Previously, I received my master's degree from Zhejiang University, where I was advised by Prof. [**Yang Yang**](http://yangy.org/).

My research focuses on LLMs, dLLMs, structured data synthesis, and graph learning. Specifically, my work includes:

- **Beyond left-to-right generation.** Diffusion large language models (dLLMs) that learn what to generate and in which order: dependency-structured generation ([MAPLE]({{ '/paper/Dependency-Structured-Generation.pdf' | relative_url }}), ICLR 2027) and joint numerical-language diffusion for structured data ([TabDLM](https://arxiv.org/abs/2602.22586), NeurIPS 2026).
- **Learning and reasoning over graphs.** Teaching LLMs to reason over text-attributed graphs ([GRIP](https://arxiv.org/abs/2511.07457), KDD 2026), and self-supervised learning on multi-channel brain signals, where the correlations between channels are modeled as a graph ([MBrain](https://arxiv.org/abs/2306.13102), KDD 2023).
- **Self-evolving LLMs/agents.** I also have experience with, and a strong interest in, reinforcement learning and self-evolving LLMs/agents ([Nonsense Helps (LoPE)](https://arxiv.org/abs/2605.05566), EMNLP 2026; [R-Quest](https://arxiv.org/abs/2610.04299), ICLR 2027; [BetaPRM](https://arxiv.org/abs/2605.15529)), including on-going work on self-evolving memory for LLM agents.
{: .research-list}

> I am seeking **Spring or Summer 2027 Research Scientist Intern and Applied Scientist Intern** opportunities. Please feel free to [reach out by email](mailto:donghongcai98@gmail.com) if you think I could be a good fit. [Find my CV here]({{ '/repos/CV_DonghongCai_1217.pdf' | relative_url }}).
{: .seeking}

# News
<div class="news" markdown="1">

- *2026.12* 🎉&nbsp; Two papers are accepted to **ICLR 2027**: [MAPLE]({{ '/paper/Dependency-Structured-Generation.pdf' | relative_url }}) and [R-Quest](https://arxiv.org/abs/2610.04299)!
- *2026.09* 🎉&nbsp; [TabDLM](https://arxiv.org/abs/2602.22586) is accepted to **NeurIPS 2026**!
- *2026.08* 🎉&nbsp; [Nonsense Helps (LoPE)](https://arxiv.org/abs/2605.05566) is accepted to **EMNLP 2026**!
- *2026.05* 🎉&nbsp; [GRIP](https://arxiv.org/abs/2511.07457) is accepted to **KDD 2026**!
- *2026.02* 🔥&nbsp; [TabDLM](https://arxiv.org/abs/2602.22586) released, we proposed a unified numerical-language diffusion framework for generating high-fidelity tabular data with numerical, categorical and free-form text features.
- *2025.11* 🔥&nbsp; [GRIP](https://arxiv.org/abs/2511.07457) released, GRIP is a parameter-efficient framework that injects graph knowledge into LLMs, enabling efficient and context-free reasoning over large-scale text-attributed graphs.
- *2024.12* 🧑‍💻&nbsp; Following an agreement with our collaborating hospital and industry partners, we are pleased to make the MBrain code publicly available. The repository can be found [here](https://github.com/ilikevegetable/MBrain).
- *2024.08* ✨&nbsp; I started my PhD at Washington University in St. Louis (WashU).
{: .dated-list #news-list}

<button class="news-toggle" type="button" aria-expanded="false" aria-controls="news-list">Show all</button>
</div>

# Selected Publications
<p class="pub-note">* Equal contribution</p>

[//]: # (published-paper-1: MBrain)
<div class="paper-box">
<button class="paper-thumb" type="button" aria-haspopup="dialog" aria-label="Enlarge the MBrain figure"><img src="images/papers/mbrain.png" alt="MBrain overview figure"></button>
<div class="paper-box-text" markdown="1">

<span class="paper-venue">KDD 2023</span> <span class="paper-links">[code](https://github.com/ilikevegetable/MBrain)</span>
{: .paper-meta}

[MBrain: A Multi-channel Self-Supervised Learning Framework for Brain Signals](https://dl.acm.org/doi/pdf/10.1145/3580305.3599426)
{: .paper-title}

**Donghong Cai\***, [Junru Chen](https://mrnobodycali.github.io/)\*, [Yang Yang](http://yangy.org/), Teng Liu, Yafeng Li
{: .paper-authors}

MBrain is the first generalized self-supervised learning framework, which can be applied to pre-train both EEG and SEEG signals.
{: .paper-summary}
</div>
</div>

[//]: # (published-paper-2: tabdlm)
<div class="paper-box">
<button class="paper-thumb" type="button" aria-haspopup="dialog" aria-label="Enlarge the TabDLM figure"><img src="images/papers/tabdlm.png" alt="TabDLM overview figure"></button>
<div class="paper-box-text" markdown="1">

<span class="paper-venue">NeurIPS 2026</span> <span class="paper-links">[code](https://github.com/ilikevegetable/TabDLM)</span>
{: .paper-meta}

[TabDLM: Free-Form Tabular Data Generation via Joint Numerical–Language Diffusion](https://arxiv.org/pdf/2602.22586)
{: .paper-title}

**Donghong Cai**, [Jiarui Feng](https://jiaruifeng.github.io/), [Yanbo Wang](https://yanxwb.github.io/), Da Zheng, [Yixin Chen](https://www.cse.wustl.edu/~yixin.chen/), [Muhan Zhang](https://muhanzhang.github.io/)
{: .paper-authors}

We formalize the important yet underexplored problem of free-form tabular data generation and propose TabDLM, the first joint numerical–language diffusion model for generating tables with numerical, categorical, and free-form text features.
{: .paper-summary}
</div>
</div>

[//]: # (published-paper-3: maple)
<div class="paper-box">
<button class="paper-thumb" type="button" aria-haspopup="dialog" aria-label="Enlarge the MAPLE figure"><img src="images/papers/maple.png" alt="MAPLE overview figure"></button>
<div class="paper-box-text" markdown="1">

<span class="paper-venue">ICLR 2027</span>
{: .paper-meta}

[Dependency-Structured Generation with Masked Diffusion Language Models]({{ '/paper/Dependency-Structured-Generation.pdf' | relative_url }})
{: .paper-title}

[Hanqing Zeng](https://hanqingzeng.com/)\*, [Diyi Hu](https://sites.google.com/a/usc.edu/diyi_hu/)\*, **Donghong Cai\***, [Jiarui Feng](https://jiaruifeng.github.io/), [Yizhe Zhang](https://dreasysnail.github.io/), [Yinglong Xia](https://sites.google.com/site/yinglongxia/), [Yangtian Zhang](https://zytzrh.github.io/), Spilios Evmorfos, Jiayi Liu, [Lizhu Zhang](https://zhanglizhu.github.io/), Hongwei Wang, Hongyu Xiong, [Yang Song](http://sonyis.me/), Xiangjun Fan, [Yixin Chen](https://www.cse.wustl.edu/~yixin.chen/), [Fei Sha](https://feisha.org/)
{: .paper-authors}

MAPLE trains masked diffusion language models on reveal orders induced by a teacher-extracted token dependency graph, improving math reasoning and code generation while keeping the standard parallel decoder.
{: .paper-summary}
</div>
</div>

[//]: # (published-paper-4: grip)
<div class="paper-box">
<button class="paper-thumb" type="button" aria-haspopup="dialog" aria-label="Enlarge the GRIP figure"><img src="images/papers/grip.png" alt="GRIP overview figure"></button>
<div class="paper-box-text" markdown="1">

<span class="paper-venue">KDD 2026</span> <span class="paper-links">[code](https://github.com/JiaruiFeng/GRIP)</span>
{: .paper-meta}

[GRIP: In-Parameter Graph Reasoning through Fine-Tuning Large Language Models](https://arxiv.org/pdf/2511.07457)
{: .paper-title}

[Jiarui Feng](https://jiaruifeng.github.io/), **Donghong Cai**, [Yixin Chen](https://www.cse.wustl.edu/~yixin.chen/), [Muhan Zhang](https://muhanzhang.github.io/)
{: .paper-authors}

GRIP is a parameter-efficient framework that injects graph knowledge into LLMs, enabling efficient and context-free inference over text-attributed graphs.
{: .paper-summary}
</div>
</div>

[//]: # (published-paper-5: lope)
<div class="paper-box">
<button class="paper-thumb" type="button" aria-haspopup="dialog" aria-label="Enlarge the LoPE figure"><img src="images/papers/lope.png" alt="LoPE overview figure"></button>
<div class="paper-box-text" markdown="1">

<span class="paper-venue">EMNLP 2026</span> <span class="paper-links">[code](https://github.com/shrango/LoPE)</span>
{: .paper-meta}

[Nonsense Helps: Prompt Space Perturbation Broadens Reasoning Exploration](https://arxiv.org/pdf/2605.05566)
{: .paper-title}

[Langlin Huang](https://shrango.github.io/), [Chengsong Huang](https://chengsong-huang.github.io/), [Jinyuan Li](https://sites.google.com/view/jinyuanli), **Donghong Cai**, [Yuyi Yang](https://yyuyi.github.io/), [Jiaxin Huang](https://teapot123.github.io/)
{: .paper-authors}

LoPE is a simple yet effective training framework that prepends random Lorem Ipsum text to prompts when all rollouts fail, broadening reasoning exploration in LLM reinforcement learning.
{: .paper-summary}
</div>
</div>

[//]: # (published-paper-6: rquest)
<div class="paper-box">
<button class="paper-thumb" type="button" aria-haspopup="dialog" aria-label="Enlarge the R-Quest figure"><img src="images/papers/rquest.png" alt="R-Quest overview figure"></button>
<div class="paper-box-text" markdown="1">

<span class="paper-venue">ICLR 2027</span> <span class="paper-links">[code](https://github.com/JinYuanLi0012/R-Quest)</span>
{: .paper-meta}

[Questioning the Questions: Sustaining Self-Evolution in Reasoning Models](https://arxiv.org/pdf/2610.04299)
{: .paper-title}

[Jinyuan Li](https://sites.google.com/view/jinyuanli), [Chengsong Huang](https://chengsong-huang.github.io/), [Langlin Huang](https://shrango.github.io/), **Donghong Cai**, [Shiping Gao](https://github.com/gaoshiping), [Yuyi Yang](https://yyuyi.github.io/), [Jiaxin Huang](https://teapot123.github.io/)
{: .paper-authors}

R-Quest sustains self-evolution in reasoning models by using question validity and novelty feedback to reject invalid and repeated self-generated questions, keeping performance gains stable over ten rounds of self-training.
{: .paper-summary}
</div>
</div>

[//]: # (# 🎖 Honors and Awards)

[//]: # (- *2021.10* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. )

[//]: # (- *2021.09* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. )

# Educations
- *2024.08 - present* Ph.D., Computer Science, **Washington University in St. Louis**, Saint Louis, US.
- *2020.09 - 2023.03* Master's, Software Engineering, **Zhejiang University**, Hangzhou, China.
- *2016.09 - 2020.06* Bachelor's, Software Engineering, **Huazhong University of Science and Technology**, Wuhan, China.
{: .dated-list .dated-list--range}

# Work Experience
- *2023.04 - 2024.07* Machine Learning Engineer, **Alibaba Group**, Shenzhen, China.
{: .dated-list .dated-list--range}

# Misc
- I am from Shenzhen, China.
- In my spare time, I play basketball and enjoy photography.
- I have a cat, her name is Latte! <button class="latte-gallery-trigger" type="button" aria-haspopup="dialog" aria-controls="latte-gallery">🐾&nbsp; View photos</button>

<script type="application/json" id="latte-photos">
[
  {"src": "{{ '/images/latte/latte_looking_up.jpg' | relative_url }}", "alt": "Latte looking up at the camera", "w": 1086, "h": 1448},
  {"src": "{{ '/images/latte/latte_napping.jpg' | relative_url }}", "alt": "Latte asleep on her back on a sofa", "w": 1086, "h": 1448},
  {"src": "{{ '/images/latte/latte_in_arms.jpg' | relative_url }}", "alt": "Latte resting against someone's shoulder", "w": 1200, "h": 1600},
  {"src": "{{ '/images/latte/latte_scratching.jpg' | relative_url }}", "alt": "Latte lying on the floor, scratching her ear", "w": 1200, "h": 1600},
  {"src": "{{ '/images/latte/latte_on_the_table.jpg' | relative_url }}", "alt": "Latte on a table, leaning towards the camera", "w": 1200, "h": 1600},
  {"src": "{{ '/images/latte/latte_in_lap.jpg' | relative_url }}", "alt": "Latte being held in someone's lap", "w": 900, "h": 1600}
]
</script>
<div class="latte-gallery" id="latte-gallery" role="dialog" aria-modal="true" aria-label="Photos of Latte" hidden>
  <div class="latte-gallery__backdrop"></div>
  <button class="latte-gallery__close" type="button" aria-label="Close photo gallery">&times;</button>
  <div class="latte-gallery__viewer">
    <button class="latte-gallery__arrow latte-gallery__arrow--prev" type="button" aria-label="Previous photo">&#8249;</button>
    <figure class="latte-gallery__figure">
      <img class="latte-gallery__image" src="{{ '/images/latte/latte_looking_up.jpg' | relative_url }}" alt="Latte looking up at the camera" width="1086" height="1448" loading="lazy">
      <figcaption class="latte-gallery__caption" aria-live="polite">Latte <span class="latte-gallery__count">1 / 6</span></figcaption>
    </figure>
    <button class="latte-gallery__arrow latte-gallery__arrow--next" type="button" aria-label="Next photo">&#8250;</button>
  </div>
</div>
<script src="{{ '/assets/js/latte-gallery.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
<script src="{{ '/assets/js/news-toggle.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
<script src="{{ '/assets/js/paper-zoom.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>

[//]: # ([![Hits]&#40;https://hits.seeyoufarm.com/api/count/incr/badge.svg?url=https%3A%2F%2Filikevegetable.github.io&count_bg=%2379C83D&title_bg=%23555555&icon=&icon_color=%23E7E7E7&title=visits&edge_flat=false&#41;]&#40;https://hits.seeyoufarm.com&#41;)
