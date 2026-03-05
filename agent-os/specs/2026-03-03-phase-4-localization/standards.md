# Standards for Phase 4: Localization

The following standards apply to this work.

---

## global/project-structure

- i18n files: `client/src/locales/` — en.json, es.json, pt.json
- Components use useTranslation hook; no direct string imports for user-facing text

---

## global/tech-stack

- Add react-i18next to CRA client
- No backend changes; API messages stay in English for Phase 4
