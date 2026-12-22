---
# ─────────────────────────────────────────────────────────────
#  PROJECTS page (Russian). English version: content/en/projects/_index.md
#  Delete this file (or leave "projects" empty) and the page and its menu item disappear.
#
#  Each project — one "- name:" block. Only "name" is required:
#    name         project name
#    description  one or two sentences (Markdown allowed: **bold**, `code`, [link](...))
#    tags         [Go, Kafka, ...]
#    github       repository URL  → "Code" button
#    link         site / demo URL → "Open" button; the title links here (or to github)
#    status       active | wip | archived
#    year         any text: 2025, "2023 — 2024"
#    platforms    [macos, linux, windows] → OS icons
#    soon         true → "Coming soon" badge instead of links (or your own text: soon: "Beta in March")
#    featured     true → large card on top with a visual
#    image        picture for a featured card, from static/images/projects/ (else a generated one)
#    hue          0–360, override the card colour (by default it is derived from the name)
# ─────────────────────────────────────────────────────────────
title: "Проекты"
projects:
  - name: "Koi"
    description: "Десктопный клиент для Kafka на macOS, Linux и Windows. Полностью нативный: написан на **Rust** и **GPUI**, без веба, Electron и Tauri. Удобный UI/UX - от разработчика для разработчиков."
    tags: [Rust, GPUI, Kafka]
    platforms: [macos, linux, windows]
    status: active
    soon: true
    featured: true
---
Личные проекты, над которыми я работаю в свободное время.
