# Database design (as described in the 2023 thesis)

The original application uses two MySQL databases:

- **licenta**: jocurilevideo (game catalog, minimum/recommended requirements, foreign keys to CPU and GPU records), placi_video (GPU name, clock speed, memory), procesoare (CPU name, clock speed, cores, process technology).
- **users**: utilizatori (account information, password hash and favorite game).

The original database exports were not provided. This is a conceptual description, not a verified executable schema. Do not publish production credentials, real accounts or unverified third-party datasets.
