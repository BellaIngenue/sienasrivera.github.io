---
title: "Journal & Publications"
permalink: /journal/
layout: single
---
Notes, explainers, project updates, and educational writing from across the studio.

{% assign entries = site.posts | sort: "date" | reverse %}
{% for post in entries %}
## [{{ post.title }}]({{ post.url | relative_url }})

<small>{{ post.date | date: "%B %-d, %Y" }}</small>

{{ post.excerpt }}

{% endfor %}
