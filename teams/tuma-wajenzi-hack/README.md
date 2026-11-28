# Tuma

**Money that moves like a message.**

Tuma is a mobile-first wallet prototype for sending, requesting, and receiving money across borders using a phone number, `@tag`, wallet address, QR code, or shareable link. Cash links let a recipient claim funds into a Tuma wallet or to mobile money in the demo.

## Demo

[Try Tuma](https://tuma-wajenzi-hack.primecloud.cloud/)

Choose **Try the demo wallet** to explore the app. Mobile-money transactions run in sandbox mode by default.

## PrimeCloud

Tuma is deployed on PrimeCloud from this folder's Dockerfile. The container listens on port `8080`, provides `/healthz` for health checks, and stores its JSON database in `DATA_DIR`. The app uses PrimeCloud hosting; it does not integrate Celina.

## Run locally

From the repository root:

```bash
cd teams/tuma-wajenzi-hack/teams/tuma
npm install
npm start
```

Open `http://localhost:8080`.

See [the full project README](teams/tuma/README.md) for features, configuration, API details, and prototype limitations.

## Team

Add the names and roles of the 2–3 team members before submitting.
