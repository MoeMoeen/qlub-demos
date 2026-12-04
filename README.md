# qlub demos

Static demo of the qlub customer app (legacy pay-at-table + Next Gen menu), one page per lead.

- `/<lead-id>/` — clean demo for that restaurant (no Tweaks panel, locked to the lead, qlub+ off)
- `/studio/` — full prototype with Tweaks and the lead picker (internal)
- Leads live in `leads/<lead-id>.json` (+ photos in `leads/<lead-id>/`); list in `leads/index.json`

Pages are marked noindex and `robots.txt` blocks crawlers.
