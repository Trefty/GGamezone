# GGamezone — Personalized Game & Hardware Compatibility

**Full-stack web application | Bachelor's thesis | June 2023**

Ștefania Iriza — Politehnica University Timișoara

GGamezone helps PC gamers compare their hardware against minimum and recommended game requirements without installing a separate desktop application.

## 2026 interactive portfolio demo

**Your PC. Your next adventure.**

Open [demo/index.html](demo/index.html) locally through a static server:

```bash
python -m http.server 8000 --directory demo
# Open http://localhost:8000
node --test demo/engine.test.js
```

The new demo includes a responsive interface, dark/light themes, hardware profile, genre-based ranking, minimum/recommended compatibility explanations, filters and browser-local favorites. No login, database or API key is needed. The six fictional games and hardware tiers are synthetic; this is a deterministic recommendation system, not ML or measured performance. Six adversarial unit tests were executed successfully; the original functional suite is not independently verified in this assessment. The browser test attempt was blocked before page load. See the [security assessment](docs/security-assessment.md).

See [security scope](SECURITY.md) and [changelog](CHANGELOG.md).

## Features (original academic project)

- Catalog described in the thesis: 150 games, with 15 featured titles.
- CPU, GPU and RAM selection and rule-based compatibility checks.
- Minimum and recommended requirement views, including OS and storage information.
- PHP/MySQL backend, JavaScript/AJAX, HTML and CSS frontend.
- JSON endpoint for the game catalog.
- Local account registration, password hashing, login and favorite-game selection.
- Google OAuth was implemented in 2023 but is **disabled in this revision** pending credential rotation and security review.

## Architecture

```mermaid
flowchart TD
 U[Browser] --> W[PHP and JavaScript]
 W --> C[Game selection and JSON endpoint]
 C --> D[(MySQL game catalog)]
 W --> E[Rule-based compatibility]
 D --> E
 E --> R[Minimum and recommended results]
 W --> A[Local authentication and profile]
 A --> B[(MySQL user database)]
```

## Technology

PHP, MySQL, JavaScript, AJAX, JSON, HTML, CSS, Composer, WampServer (original development environment).

## Local setup

This is an archival academic application, not a production-ready deployment. Original database dumps are absent from this repository. A complete run requires the original schema and catalog, recreated locally without real user data. See [database notes](docs/database.md).

Set DB_HOST, DB_USER, DB_PASSWORD, GAMES_DB_NAME and USERS_DB_NAME in the PHP process environment. The .env.example file documents names; PHP does not automatically load it. Use a least-privilege database user. Serve GGamezone.html through a local PHP-capable web server. Do not expose this version to the public internet.

## Limitations and security

The original numeric compatibility heuristic compares component specifications; clock speed, core count, memory and process node alone cannot establish real gaming performance. It does not predict FPS and is not a machine learning model. The current revision removes known hard-coded database credentials, disables OAuth and casts selected IDs to integers before the legacy queries. This is not a comprehensive security audit. Credentials in old Git commits must be revoked or rotated; removing them from the current branch does not erase history. Authentication, CSRF, output encoding, error handling, database constraints, third-party media rights and dependencies need further review. No runtime or browser tests have been executed for this revision.

## Future work (not implemented)

- Reproducible database migrations and synthetic demo catalog.
- Benchmark-based hardware matching and explainable recommendations.
- Automated unit and integration tests and a containerized local environment.
- Optional AI assistant for explaining compatibility decisions using verified benchmark data.
