# VeilPay AI — BNB Chain Privacy Hackathon

**Track:** AnomaPay ($10k, LLM-assisted welcome) — fallback Hinkal Privacy Pools ($2.5k)
**Deadline:** 15 Jan 2027 23:59 UTC · https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon

## Idea
Private freelancer payments: AI turns a plain invoice ("Pay Shiva $500 for website") into a shielded payment request. Payer pays privately; payee gets a verifiable receipt that reveals amount to them only, not on public explorer. Solves real India-freelancer pain: clients/employers seeing all income on-chain.

## MVP scope (5-7 days)
1. Invoice builder UI (Next.js) + AI note/invoice text (local template, LLM swap point)
2. Shielded transfer integration: AnomaPay SDK/API if available, else Hinkal shielded pool on BNB testnet — **Day 1: verify SDK/docs on official track page before coding integration**
3. Payment link + QR, payer flow, private receipt page (viewing key / note)
4. Demo video 90s + X post (required) + live deploy (Vercel)

## Run starter
Open `index.html` (static starter: invoice form, AI note, mock shielded link/QR placeholder). No keys, no real funds, testnet only.

## Plan
- Day 1: Verify AnomaPay vs Hinkal SDK, pick one, register on HackQuest
- Day 2-3: Wallet connect (BNB testnet) + shielded deposit/transfer
- Day 4: Invoice/link/receipt UI polish
- Day 5: Deploy, video, X post, submit (2 days early buffer)

## Honest notes
No privacy claim beyond what the chosen protocol actually provides; state testnet + protocol name in submission. Do not fake tx hashes.

## Premium MVP upgrade (27 Dec 2026)
Polished demo-ready UI: hero + privacy stats, invoice builder (client/work/amount/currency/due/AI tone), live invoice preview card, AI payment note (friendly/professional/short), shielded link + QR-style code from SHA-256 commitment hash, copy-link, simulated client payment, private receipt view, how-it-works. Honest demo labelling throughout; single swap points: `shieldedLink()` → AnomaPay/Hinkal SDK, `aiNote()` → LLM. Open `index.html` or deploy static (GitHub Pages/Vercel) for live demo URL.
