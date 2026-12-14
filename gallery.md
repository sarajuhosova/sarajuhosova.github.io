---
layout: gallery
title: Sára's Gallery
---

# {{ page.title }}

<div class="picture-grid">

    {% assign pictures = site.data.pictures | sort: "date" | reverse %}

    {% for picture in pictures %}

    <div>
        <img src="/assets/images/pretty/{{ picture.date }}-{{ picture.source }}">
        <h3>{{ picture.caption }}</h3>

        <p class="location">{{ picture.location }}</p>
        <p class="date">{{ picture.date | date: "%d %B %Y" }}</p>
    </div>

    {% endfor %}

</div>
