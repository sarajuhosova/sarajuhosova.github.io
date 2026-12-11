---
layout: books
title: Sára's Library
---

# {{ page.title }}

<div class="book-search">
    <input type="text" id="search-bar" placeholder="Search here..."/>
    <button id="go" onclick="search()">Search</button>
    <button id="clear" onclick="showAll()">Clear</button>
</div>

{% assign english = site.data.books.library | where_exp: "book", "book.metadata.language == 'en'" %}
{% include library/books.html books=english lang='en' %}

{% assign slovak = site.data.books.library | where_exp: "book", "book.metadata.language == 'sk'" %}
{% include library/books.html books=slovak lang='sk' %}

{% assign dutch = site.data.books.library | where_exp: "book", "book.metadata.language == 'nl'" %}
{% include library/books.html books=dutch lang='nl' %}

{% assign german = site.data.books.library | where_exp: "book", "book.metadata.language == 'de'" %}
{% include library/books.html books=german lang='de' %}