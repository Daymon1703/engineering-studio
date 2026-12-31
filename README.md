# Engineering Studio Community

A public, offline educational edition adapted from the author's earlier Engineering Studio. Learn system administration and software operations through theory, reproducible exercises and self-check questions. This is a curated subset of the full personal studio, not an external AI mentor or a credential/certification.

## Start
Open `index.html` in a modern browser; no login, API key, installation or internet required. The links to sources open only when clicked. Each completed unit is stored in this browser's localStorage (some file:// modes may block persistence). All content is stored in `data.js`.

For a reliable local origin use Python 3:
```bash
python -m http.server 8792 --bind 127.0.0.1
```
Then open http://127.0.0.1:8792. Do not serve private directories. Run the server only from this project directory.

## What's included
Core units adapted from original lessons / generic labs in Linux, networks, Python, PostgreSQL, Git, Docker, SRE, architecture and web UI performance. Each includes explanatory text, a task and acceptance criteria; where available, self-check prompts and links to primary docs. Complete the tasks only in your own safe lab. Some advanced labs require tools not bundled; simulate or use an isolated lab. Specific personal infrastructure, workplace records, paid model integration and personal progress were excluded.

```bash
node --check app.js
node tests/check.js
```

## Русский
Откройте index.html или запустите локальный Python-сервер. Выберите тему, выполните задание, проверьте критерии, отметьте урок. Фильтры и прогресс работают в браузере. Ни рабочие данные, ни личная инфраструктура, ни платный API не включены. Проект не выдаёт дипломов и не заменяет проверку навыков на реальной машине.
