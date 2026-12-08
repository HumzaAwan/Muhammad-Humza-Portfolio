# Muhammad Humza

Senior AI/ML Engineer in Lahore, Pakistan. This repository is the source for his portfolio: production voice and multi-agent systems, retrieval, and the engineering that takes a model from a proof of concept into a running service.

## Selected systems

- **AI Dispatch Optimization** (Yamsol): full-stack NEMT dispatch for 10+ companies, 1,000+ drivers, and 10,000+ daily trips. Self-hosted OSRM avoided $776K–$1M a year in routing API charges.
- **Multi-Agent Voice Platform** (Yamsol): one orchestrator, specialized sub-agents, 18+ tools, and role-based access, at 1,000+ daily requests.
- **Outbound AI Voice Agent** (Yamsol): 5,000+ daily trip-confirmation calls in English and Spanish.
- **RunPod Inference Layer** (Yamsol): Caddy and Node.js in front of RunPod, with health checks and live Twilio audio routing.
- **Legal RAG Stack** (Vebtual Ltd): retrieval over 500+ legal PDFs with hierarchical chunking, Pinecone, and hybrid dense plus BM25 search.
- **Finance Assistant**: a seven-node LangGraph assistant for transactions, budgets, health scoring, and anomaly checks, with 59 regression tests.

## Experience on the site

- **Yamsol**, AI/ML Engineer (Jun 2025–Dec 2026): dispatch optimization, voice AI, outbound calling, and inference infrastructure.
- **Freelance** (Jun 2023–present): international client work, end-to-end AI development, delivery, and technical communication.
- **Vebtual Ltd**, AI/ML Engineer (Feb 2024–Apr 2025): client-facing AI, RAG, document processing, and applied machine learning.

## Run locally

Requires Node.js 20.

```bash
git clone https://github.com/HumzaAwan/Muhammad-Humza-Portfolio.git
cd Muhammad-Humza-Portfolio
npm install
npm run dev
```

Vite prints the local URL. `npm run build` writes the static site to `dist/`. `npm run preview` serves that build.

## Deploy

The production build is a static `dist/` folder.

- **Cloudflare Workers**: `wrangler.toml` publishes `./dist`. Build command `npm run build`, then `npx wrangler deploy`.
- **Vercel**: `vercel.json` sets the Vite build and `dist` as the output directory.

## Site stack

Vite, Tailwind CSS, GSAP, Lenis, and Remix Icon. Project, experience, and stack content live in `index.html` and `src/expertise.js`.

## License

[MIT](LICENSE)
