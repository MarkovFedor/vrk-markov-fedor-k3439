Failed to create stream fd: Operation not permitted
Failed to create stream fd: Operation not permitted
Failed to create stream fd: Operation not permitted
# Сайт отчёта LearnSQL

Статический сайт лабораторной работы 2. Содержимое исходного отчёта находится в `docs/report.md`; страница `docs/index.html` генерируется из него. Шаблон и стили самостоятельные, без внешних CDN и серверной части.

## Пересборка

```bash
python3 -m pip install -r tools/requirements-site.txt
python3 tools/build-report-site.py
```

Стили и поведение: `docs/styles.css` и `docs/app.js`. HTML-шаблон: `tools/report-site-template.html`.

## GitHub Pages

Settings → Pages → Deploy from a branch → `codex/report-site` → `/docs` → Save.

После успешной публикации сайт доступен по адресу https://markovfedor.github.io/vrk-markov-fedor-k3439/ . Этот адрес начинает работать только после включения Pages и завершения сборки.

Все ресурсы подключены относительными путями. Сайт также можно развернуть на любом статическом хостинге, опубликовав содержимое `docs/`.
