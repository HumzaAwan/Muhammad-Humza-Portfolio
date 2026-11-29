# Muhammad Humza

Senior AI/ML Engineer in Lahore, Pakistan. This repository is the source for his portfolio: production voice and multi-agent systems, retrieval, and the engineering that takes a model from a proof of concept into a running service.

## Selected systems

- **NEMT Voice Mesh** (Yamsol): one orchestrator and role-scoped sub-agents for dispatcher, manager, and broker, with 18+ tools and Twilio.
- **Legal RAG Stack** (Vebtual Ltd): retrieval over 500+ legal PDFs with hierarchical chunking, Pinecone, and hybrid dense plus BM25 search.
- **Finance Assistant**: a seven-node LangGraph assistant for transactions, budgets, health scoring, and anomaly checks, with 59 regression tests.

## Experience on the site

- **Yamsol**, AI/ML Engineer (Jun 2025–present): production voice AI, predictive models for transportation, FastAPI/Python backends, and observability.
- **Freelance** (Jun 2023–present): international client work, end-to-end AI development, delivery, and technical communication.
- **Vebtual Ltd**, AI/ML Developer (Feb 2024–Apr 2025): client-facing AI, RAG, document processing, and applied machine learning.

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
