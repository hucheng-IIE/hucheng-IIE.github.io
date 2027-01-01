---
permalink: /
layout: academic
title: "Cheng Hu 胡成 · Event Forecasting"
description: "Cheng Hu is a PhD candidate at IIE, Chinese Academy of Sciences and UCAS. His research focuses on event forecasting, temporal knowledge graphs, and uncertainty quantification."
redirect_from:
  - /about/
  - /about.html
---
<div class="home">
  <header class="profile">
    <div class="portrait">
      <img src="{{ '/images/hc.webp' | relative_url }}" width="640" height="960" alt="Cheng Hu 胡成" fetchpriority="high">
    </div>
    <div class="intro">
      <h1><span lang="en">Cheng Hu</span> <span class="native-name" lang="zh-CN">胡成</span></h1>
      <p class="en">I am a PhD candidate in Cyberspace Security at the <a href="https://www.iie.ac.cn/">Institute of Information Engineering, Chinese Academy of Sciences</a> (IIE, CAS) and the <a href="https://www.ucas.ac.cn/">University of Chinese Academy of Sciences</a> (UCAS). I expect to graduate in June 2027.</p>
      <p class="zh">我在<a href="https://www.iie.ac.cn/">中国科学院信息工程研究所</a>和<a href="https://www.ucas.ac.cn/">中国科学院大学</a>网络空间安全学院攻读博士学位，预计于 2027 年 6 月毕业。</p>
      {% include contacts.html %}
    </div>
  </header>
  <section>
    <h2><span class="en">Research Interests</span><span class="zh">研究方向</span></h2>
    <p class="en">I study how to make <strong>event forecasts</strong> more reliable. My work uses temporal knowledge graphs to model how events unfold over time and conformal prediction to quantify uncertainty. I am currently exploring how reinforcement learning can help agents decide which evidence to retrieve before making a forecast.</p>
    <p class="zh">我研究如何提高<strong>事件预测</strong>的可靠性。我用时序知识图谱刻画事件之间的关联及其演化，利用保形预测量化不确定性。近期，我在探索如何用强化学习训练智能体，让它在预测前主动检索和筛选证据。</p>
  </section>
  <section>
    <div class="section-heading">
      <h2><span class="en">Selected Publications</span><span class="zh">代表论文</span></h2>
      <a href="{{ '/publications/' | relative_url }}"><span class="en">All publications</span><span class="zh">全部论文</span> →</a>
    </div>
    {% assign selected = site.publications | where: 'selected', true | sort: 'priority' %}
    {% for paper in selected %}
      {% include paper.html paper=paper %}
    {% endfor %}
  </section>
  {% include project.html %}
  {% include background.html %}
</div>
