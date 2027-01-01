---
layout: academic
title: Publications
description: "Papers, source code, and BibTeX citations for Cheng Hu’s research on event prediction and graph learning."
permalink: /publications/
---
<div class="publications">
  <div class="section-heading">
    <h1><span class="en">Publications</span><span class="zh">全部论文</span></h1>
    <a href="{{ site.author.googlescholar | escape }}">Google Scholar ↗</a>
  </div>
  {% assign papers = site.publications | sort: 'date' | reverse %}
  {% for paper in papers %}
    {% include paper.html paper=paper summary=true heading="h2" %}
  {% endfor %}
</div>
