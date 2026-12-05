---
"@ui-sdk/core": patch
---

Guard `el.getAnimations` in `whenFinished`, matching `animateIn`, so enter and exit presence animations finish cleanly in jsdom without requiring a global stub.
