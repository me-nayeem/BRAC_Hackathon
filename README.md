# Nishchit (নিশ্চিত)

**AI back-office automation that flags risky cash-on-delivery orders before they ship.**

Team **No_Space** · SUST · Aethermind 2026 · Category **2.5 Industry & Enterprise Automation** · Supports **UN SDG Target 8.3**

---

## The problem

In Bangladesh, most online orders are cash on delivery, and a large share of those parcels come back unpaid. Small sellers lose the courier fee on every return, and spend hours on manual order paperwork: typing orders from Messenger chats, phoning every buyer to confirm, and booking couriers one by one.

## What Nishchit does

1. **Import orders**: paste a chat, upload the courier CSV, or upload a photo/screenshot of a handwritten memo (Bangla and English OCR).
2. **AI reads and checks**: pulls out items, phone and address, and matches the address to a real district › thana › area, flagging missing details.
3. **Risk score with reasons**: automatic rule checks and a trained model give each order a return-risk score, with the reasons behind it.
4. **The seller decides**: approve and book the courier, send an SMS to confirm, or ask the delivery fee upfront. Nishchit never cancels an order on its own.
5. **Savings report**: every prediction is checked against the real delivery outcome, and the seller sees returns avoided and money saved.

## About this repository (Round 1)

This repository contains **only the static Round 1 frontend prototype and documentation**, as the Aethermind 2026 rules require before **December 11, 2026, 12:00 PM**.

- There is **no backend, database, API integration or AI/ML code** in this repository yet.
- Every "AI result" shown in the demo (extracted fields, address matches, risk scores, reasons, dashboard numbers) is **hand-written sample data** in `src/lib/data.ts`.
- SMS sending, courier booking and payments are **simulated in the browser** with buttons labelled "Simulate…".
- The site is built with `output: "export"`, so it is plain static HTML/JS with no server code.

The real pipeline (order extractor, address normalizer, return-risk model, validation loop, Steadfast courier API, SMS gateway) will be built and committed during the build window, **December 11–20, 2026**.

## Demo flow (about one minute)

1. Open the site and click **Try the live demo**.
2. Click **+ Import orders** and import the sample chat.
3. Watch Nishchit read the order, check the address and score the risk.
4. Choose **Send SMS to confirm**, simulate the buyer’s reply, and book the courier.
5. Open **Savings** to see the sample savings report.

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router, static export)
- React 19, TypeScript
- Tailwind CSS 3
- Fonts: Space Grotesk, Inter, Noto Sans Bengali, Caveat (Google Fonts)

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Deploy (Vercel)

1. Push this repository to GitHub (public).
2. On [vercel.com](https://vercel.com), choose **Add New → Project**, import the repository, keep the default Next.js settings, and click **Deploy**.

## AI and outside tools used (rule 7.2)

- **Claude (Anthropic)** was used to help write the frontend code, the sample data and this README.
- No AI-generated images or videos are used in this prototype.
- Open-source libraries: Next.js, React, Tailwind CSS, PostCSS, Autoprefixer, TypeScript.
- Data sources quoted on the site: eGrow (2026), EasySell (2026), Pathao and Paperfly courier rate cards.

## Team

Md. Nayeem Islam · Sakib Hasan · Sayem Ali · Maruf Hasan

## License

[MIT](./LICENSE)
