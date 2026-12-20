# build/ — turns app/ + content/ into the website and the Android copy

```bash
python3 build/build_site.py      # -> dist/ (index.html, login.html, admin.html, privacy.html, body.html, config.js, locks.json)
python3 build/build_android.py   # -> android/app/src/main/assets/www/ (needs dist/ and node_modules/)
```

- `build_site.py` the website. See the pipeline in `docs/ARCHITECTURE.md`.
- `build_android.py` the offline copy: local fonts and KaTeX, three.js bundled with esbuild into one classic script (Android's WebView cannot load ES modules from `file://`).
- `quiz_data.py` merges the quiz lessons with their translations into uz/ru/en (used by `build_site.py`).
- `extract_quiz_strings.py` a tool for translators: writes every Uzbek quiz string with its key to `.build/uz_strings.json`.

The output folders are generated and not committed. CI builds them on every push (`docs/CI.md`).

**Does not belong here:** tests (→ `tests/`), content (→ `content/`).
