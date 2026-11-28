# Participant guide

The event is described in the [README](README.md). This page is how to add your project.

## Your team

Create one folder named after your team and put the project in it:

```text
teams/your-team-name/
  README.md
  ...your code
```

Use lowercase and hyphens, like `nairobi-builders`. Teams are 2–3 people. One folder per team.

The README needs:

- Team name and members
- What you built
- Demo link
- Celina, PrimeCloud, or both, and how you used it
- How to run it

Explain the project so someone who is not a developer can tell what it does and try the demo.

Open a pull request with that folder. Do not commit API keys or `.env` files.

## Celina — AI & Web3

Call the [Celina API](https://usecelina.xyz/api). You do not need the SDK.

Create a key in the console, then call `https://api.usecelina.xyz` with `Authorization: Bearer celina_…`. Tool names are the path, for example `POST /v1/get_network_status`. Payments, balances, identity, DeFi, and governance all count when the product actually calls the API.

## PrimeCloud — Cloud

Create a `Dockerfile` in `teams/your-team-name/` and deploy that image on [PrimeCloud](https://primecloud.cloud/). Put the live URL in your README.

A database or storage add-on does not replace the Dockerfile. Using Celina as well is fine. Say which one you used.
