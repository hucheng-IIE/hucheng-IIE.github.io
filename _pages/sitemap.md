---
layout: academic
title: Sitemap
permalink: /sitemap/
sitemap: false
---
<div>
  <h1><span class="en">Sitemap</span><span class="zh">网站地图</span></h1>
  <section>
    <h2><span class="en">Cheng Hu</span><span class="zh">胡成</span></h2>
    <ul>
      <li><a href="{{ '/' | relative_url }}"><span class="en">Home</span><span class="zh">首页</span></a></li>
      <li><a href="{{ '/cv/' | relative_url }}"><span class="en">Curriculum Vitae</span><span class="zh">个人简历</span></a></li>
    </ul>
  </section>
  <section>
    <h2><a href="{{ '/publications/' | relative_url }}"><span class="en">Publications</span><span class="zh">全部论文</span></a></h2>
    <ul>
      {% assign publications = site.publications | sort: 'date' | reverse %}
      {% for paper in publications %}<li><a href="{{ paper.url | relative_url }}">{{ paper.title | escape }}</a></li>{% endfor %}
    </ul>
  </section>
</div>
