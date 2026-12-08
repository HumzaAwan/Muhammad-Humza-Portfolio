const ICON_BASE = "https://cdn.jsdelivr.net/npm/simple-icons@15.0.0/icons";
const ICON_ALT = {
    amazonaws: "https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/amazonaws.svg",
    amazonec2: "https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/amazonec2.svg",
    awslambda: "https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/awslambda.svg",
    amazons3: "https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/amazons3.svg",
    amazondynamodb: "https://cdn.jsdelivr.net/npm/simple-icons@14/icons/amazondynamodb.svg",
};

const DOMAINS = [
    {
        index: "01",
        span: "s6",
        prominent: true,
        title: "Generative AI, LLMs & Agentic Systems",
        line: "Models sit inside a call, a graph, or a retrieval step. The product is the system around them.",
        groups: [
            {
                title: "LLMs & Foundation Models",
                items: [
                    ["OpenAI", "openai"],
                    ["Hugging Face", "huggingface"],
                    ["Ollama", "ollama"],
                ],
            },
            {
                title: "Agentic AI & Multi-Agent Systems",
                items: [
                    ["LangChain", "langchain"],
                    ["LangGraph", "langgraph"],
                    ["MCP"],
                ],
            },
            {
                title: "Model Integration & Inference",
                note: "Local serving, hosted APIs, and a graph that keeps the call order.",
            },
        ],
    },
    {
        index: "02",
        span: "s6",
        prominent: true,
        title: "Machine Learning & Data Science",
        line: "Forecasts, classifiers, and vision models that were trained, scored, and handed to a live workflow.",
        groups: [
            {
                title: "Problem Types",
                items: [
                    ["Time Series"],
                    ["Classification"],
                    ["Regression"],
                    ["Clustering"],
                    ["Recommendation Systems"],
                ],
            },
            {
                title: "Training & Classical ML",
                items: [
                    ["PyTorch", "pytorch"],
                    ["TensorFlow", "tensorflow"],
                    ["Keras", "keras"],
                    ["Scikit-learn", "scikitlearn"],
                    ["XGBoost"],
                    ["LightGBM"],
                ],
            },
            {
                title: "Numerical & Vision",
                items: [
                    ["NumPy", "numpy"],
                    ["Pandas", "pandas"],
                    ["SciPy", "scipy"],
                    ["OpenCV", "opencv"],
                ],
            },
            {
                title: "Visualization, tracking, and scale",
                items: [
                    ["Matplotlib"],
                    ["Plotly", "plotly"],
                    ["MLflow", "mlflow"],
                    ["Apache Spark", "apachespark"],
                ],
            },
        ],
    },
    {
        index: "03",
        span: "s4",
        prominent: true,
        title: "Backend, APIs & Application Development",
        line: "Services, a dispatch UI, and the sockets that keep a voice session alive.",
        groups: [
            {
                title: "Backend Frameworks",
                items: [
                    ["FastAPI", "fastapi"],
                    ["Flask", "flask"],
                    ["Django", "django"],
                    ["Node.js", "nodedotjs"],
                ],
            },
            {
                title: "Frontend Development",
                items: [["React", "react"]],
            },
            {
                title: "Real-Time Communication",
                items: [
                    ["Socket.IO", "socketdotio"],
                    ["WebSockets"],
                    ["Twilio", "twilio"],
                ],
            },
            {
                title: "API & Integration",
                items: [["GraphQL", "graphql"], ["JWT"]],
            },
        ],
    },
    {
        index: "04",
        span: "s2",
        title: "Speech & Real-Time AI",
        line: "A low-latency path from microphone to tool call and back to speech.",
        groups: [
            {
                title: "Speech Recognition",
                items: [["Whisper"], ["Faster-Whisper"]],
            },
            {
                title: "Text-to-Speech",
                items: [["Kokoro TTS"]],
            },
            {
                title: "Voice AI & Streaming Pipelines",
                items: [["VAD"]],
                note: "Streaming audio into a live tool call.",
            },
        ],
    },
    {
        index: "05",
        span: "s2",
        title: "Programming Languages & Data",
        line: "The languages the systems above are actually written in.",
        groups: [
            {
                title: "Languages",
                items: [
                    ["Python", "python"],
                    ["JavaScript", "javascript"],
                    ["TypeScript", "typescript"],
                ],
            },
            {
                title: "Data Languages",
                items: [
                    ["SQL"],
                    ["R", "r"],
                    ["Scala", "scala"],
                ],
            },
        ],
    },
    {
        index: "06",
        span: "s2",
        title: "RAG & Knowledge Systems",
        line: "Retrieval that keeps document structure, then fuses sparse and dense hits.",
        groups: [
            {
                title: "Vector Databases",
                items: [["FAISS"], ["Pinecone"], ["Weaviate"]],
            },
            {
                title: "Retrieval & RAG Systems",
                note: "Hybrid dense plus sparse search, rank fusion, and reranking on the legal corpus and the finance assistant.",
            },
            {
                title: "Multimodal Retrieval & Document Intelligence",
                note: "Hierarchical and semantic chunks so a clause stays a clause inside long legal PDFs.",
            },
        ],
    },
    {
        index: "07",
        span: "s2",
        title: "Databases & Storage",
        line: "Transactional data, a cache in front of the session, and a graph when the link matters.",
        groups: [
            {
                title: "Relational Databases",
                items: [
                    ["PostgreSQL", "postgresql"],
                    ["MySQL", "mysql"],
                    ["SQLite", "sqlite"],
                    ["Supabase", "supabase"],
                ],
            },
            {
                title: "Caching & Storage",
                items: [["Redis", "redis"]],
            },
            {
                title: "NoSQL & Document Databases",
                items: [
                    ["MongoDB", "mongodb"],
                    ["Firebase", "firebase"],
                    ["Amazon DynamoDB", "amazondynamodb"],
                ],
            },
            {
                title: "Graph Databases",
                items: [["Neo4j", "neo4j"]],
            },
        ],
    },
    {
        index: "08",
        span: "s4",
        title: "Cloud, DevOps & Infrastructure",
        line: "Containers and a cloud account around the model, with the GPU called out on its own.",
        groups: [
            {
                title: "Cloud Platforms",
                items: [
                    ["AWS", "amazonaws"],
                    ["EC2", "amazonec2"],
                    ["Lambda", "awslambda"],
                    ["S3", "amazons3"],
                    ["AWS Bedrock"],
                    ["RunPod"],
                    ["Vercel", "vercel"],
                ],
            },
            {
                title: "Containerization & Orchestration",
                items: [
                    ["Docker", "docker"],
                    ["Kubernetes", "kubernetes"],
                ],
            },
            {
                title: "GPU Computing & CI/CD",
                items: [
                    ["NVIDIA CUDA", "nvidia"],
                    ["GitHub Actions", "githubactions"],
                ],
            },
            {
                title: "Deployment & Infrastructure",
                items: [
                    ["Caddy", "caddy"],
                    ["Nginx", "nginx"],
                    ["Linux", "linux"],
                    ["OSRM"],
                    ["CI/CD"],
                ],
            },
        ],
    },
    {
        index: "09",
        span: "s2",
        title: "AI Evaluation & Observability",
        line: "Traces and evals for the model. Service metrics live in the next card, once.",
        groups: [
            {
                title: "LLM Observability & Tracing",
                items: [["Langfuse"], ["OpenTelemetry", "opentelemetry"]],
            },
            {
                title: "RAG & LLM Evaluation",
                items: [["RAGAS"], ["DeepEval"]],
            },
            {
                title: "Performance & Quality Monitoring",
                note: "Latency, token use, and answer quality.",
            },
        ],
    },
    {
        index: "10",
        span: "s6",
        title: "Monitoring, Testing & Developer Tools",
        line: "How a running service is watched, poked, and shipped.",
        groups: [
            {
                title: "Infrastructure Monitoring",
                items: [
                    ["Prometheus", "prometheus"],
                    ["Grafana", "grafana"],
                ],
            },
            {
                title: "API & Automated Testing",
                items: [
                    ["Postman", "postman"],
                    ["Selenium", "selenium"],
                ],
            },
            {
                title: "Version Control",
                items: [
                    ["Git", "git"],
                    ["GitHub", "github"],
                    ["GitLab", "gitlab"],
                ],
            },
            {
                title: "Analytics & Reporting",
                items: [["Power BI"]],
            },
        ],
    },
];

const ROLES = [
    {
        when: "Jun 2025 — Dec 2026",
        title: "AI/ML Engineer · YAMSOL",
        points: [
            "Independently engineered a full-stack dispatch platform for 10+ NEMT companies, supporting 1,000+ drivers and 10,000+ daily trips, contributing to client-reported 30–50% daily gross revenue improvements.",
            "Designed a cost-based driver-trip assignment engine for availability, multi-leg trips, shared rides, and dynamic scheduling. Planning time fell 80%+ (5–6 hours to under 30 minutes) and manual scheduling effort fell 60%.",
            "Replaced paid Google Maps routing with self-hosted OSRM, avoiding up to $90K a month and $776K–$1M a year in third-party API charges across 10+ companies at five planning runs a day.",
            "Co-architected a production multi-agent voice platform with an orchestrator, specialized sub-agents, 18+ tools, and role-based access control, handling 1,000+ daily requests.",
            "Optimized Faster-Whisper, VAD, WebSocket, and TTS pipelines, cutting response latency 40%+ to about 700–900 ms, excluding tool execution. Load-tested for 200+ concurrent calls.",
            "Built outbound AI calling that automates 5,000+ daily trip-confirmation calls in English and Spanish, with conversational decisions, voicemail detection, and human review.",
            "Developed will-call and trip-cancellation models that improved dispatch accuracy by 15–20%, plus a receipt OCR service for billing adjustments.",
            "Deployed inference on RunPod behind Caddy, Node.js, and Docker, with health checks, request buffering, retries, and WebSocket routing. Monitored services with Kubernetes, Langfuse, and Prometheus.",
        ],
    },
    {
        when: "Feb 2024 — Apr 2025",
        title: "AI/ML Engineer · Vebtual",
        points: [
            "Designed and deployed 5+ machine learning models with Python, TensorFlow, and Hugging Face across retail, healthcare, and manufacturing.",
            "Sales forecasting across 10+ retail locations lowered overstock costs by about 18%.",
            "BERT classification across 5,000+ patient records reached 89% accuracy.",
            "Predictive maintenance models reduced unplanned manufacturing downtime by about 25%.",
            "Co-developed a real-time therapy chatbot emotion system: a CNN on FER+ plus speech features (MFCCs, jitter, shimmer) in a stacked XGBoost and SVM model, at 85% accuracy, with chatbot tone updating at inference.",
            "Engineered a production legal RAG chatbot for a US law firm over 500+ PDFs, using hierarchical and semantic chunking, OpenAI embeddings, Pinecone, and hybrid dense plus BM25 retrieval. Manual research time fell about 40%.",
        ],
    },
    {
        when: "Jun 2023 — Present",
        title: "Freelance · Senior AI/ML Engineer",
        text: "Working with international clients to design, develop, and integrate end-to-end AI/ML solutions. Responsibilities span problem analysis, solution architecture, model and application development, backend integration, deployment, and technical communication, with a focus on delivering practical systems aligned with business requirements.",
    },
];

const OPEN_SOURCE = [
    {
        title: "BeeAI Framework",
        href: "https://github.com/i-am-bee/beeai-framework/pull/2085",
        text: "TypeScript. Fixed ToolCallingAgent retry handling so totalMaxRetries: 0 is respected, using nullish coalescing, and added regression tests.",
    },
    {
        title: "Backlot",
        href: "https://github.com/brekkylab/backlot/pull/1622",
        text: "Python. Improved HubSpot numeric, boolean, and list property serialization, with regression coverage across listing, GET, search, batch operations, and property projections.",
    },
];

const PRACTICE = [
    {
        title: "Computer Vision & CNN",
        points: [
            "CNN facial pipeline on FER+, reading a live video feed for a therapy chatbot.",
            "Speech model uses MFCCs, jitter, and shimmer, stacked as XGBoost plus SVM.",
            "85% emotion classification. Chatbot tone updates at inference.",
        ],
    },
    {
        title: "Generative AI & LLM Engineering",
        points: [
            "Ollama on the live dispatch line, and GPT-4o on outbound confirmation and cancellation calls.",
            "Structured outputs for finance queries, and OpenAI embeddings over the legal corpus.",
            "Voice-path latency down 40%+ to about 700–900 ms, excluding tool execution, across 1,000+ daily requests.",
        ],
    },
    {
        title: "Agentic AI & Multi-Agent Systems",
        points: [
            "One orchestrator and specialized sub-agents, each limited by role-based access, with 18+ tools for booking, cancellation, trip lookup, and driver assignment.",
            "The voice platform handles 1,000+ daily requests. Outbound calling covers 5,000+ confirmation calls a day.",
            "A 7-node LangGraph for personal finance, with intent routing that falls back to a heuristic when the model is unsure.",
        ],
    },
    {
        title: "RAG & Knowledge Engineering",
        points: [
            "500+ legal PDFs, chunked hierarchically and semantically so a clause stays intact.",
            "Dense vectors in Pinecone plus BM25. The finance assistant adds Chroma, reciprocal rank fusion, and a cross-encoder over 16 US/UK finance documents.",
            "Manual legal research time on that engagement fell about 40%. Finance routes keep FCA-oriented guardrails.",
        ],
    },
    {
        title: "Machine Learning Engineering",
        points: [
            "Will-call and cancellation models inside dispatch: accuracy up 15–20%. The assignment engine cut planning time 80%+ and manual scheduling about 60%.",
            "Retail forecast across 10+ stores (overstock about 18% lower), BERT tags on 5,000+ clinical records at 89% accuracy, and a maintenance model that cut unplanned downtime about 25%.",
        ],
    },
    {
        title: "Voice AI & Real-Time Systems",
        points: [
            "Faster-Whisper, text-to-speech, voice activity detection, and WebSockets in one speech pipeline. Load-tested at 200+ concurrent calls.",
            "Outbound workflows automate 5,000+ daily trip-confirmation calls in English and Spanish, with voicemail detection, recordings, and human review.",
            "Kokoro TTS with live CPU and GPU monitoring, built as an independent project.",
        ],
    },
    {
        title: "Backend & Distributed Systems",
        points: [
            "FastAPI services, REST, Redis session memory, and server-sent events for the finance assistant.",
            "React, FastAPI, and MongoDB dispatch platform with review-before-publish planning for 10+ companies.",
            "Caddy and Node.js in front of RunPod: health checks, request buffering, retries, and direct WebSocket routing for Twilio audio.",
        ],
    },
    {
        title: "Deployment",
        points: [
            "Caddy in front of Docker and Kubernetes.",
            "RunPod inference endpoints sit behind readiness polling, timeouts, and retry handling, on Docker and Kubernetes.",
            "That path covers dispatch, the voice platform, outbound calling, the legal RAG system, and the finance assistant.",
        ],
    },
    {
        title: "Evaluation",
        points: [
            "Each project is traced in Langfuse and watched in Prometheus and Grafana.",
            "RAG and agent answers are scored with RAGAS and DeepEval.",
            "The finance assistant also keeps 59 regression tests on its routes.",
        ],
    },
    {
        title: "Production AI Engineering",
        points: [
            "LLM evaluation and regression testing.",
            "Caching and rate limiting.",
            "API gateway authentication.",
            "Structured output validation.",
            "Retry, timeout and fallback strategies.",
            "Observability and distributed tracing.",
            "Security and prompt injection mitigation.",
        ],
    },
];

const INDUSTRIES = [
    {
        icon: "ri-heart-pulse-line",
        title: "Healthcare & NEMT",
        tag: "Production",
        text: "Dispatch, voice, and billing for 10+ NEMT companies at Yamsol: 1,000+ drivers, 10,000+ daily trips, and client-reported 30–50% daily gross revenue gains. Receipt OCR for billing adjustments. At Vebtual: tags on 5,000+ records at 89% accuracy, and a live emotion system at 85% for a therapy chatbot.",
    },
    {
        icon: "ri-route-line",
        title: "Transportation & Logistics",
        tag: "Production",
        text: "Cost-based driver-trip assignment for multi-leg trips, shared rides, and dynamic scheduling. Planning time down 80%+, from 5–6 hours to under 30 minutes, and manual scheduling down 60%. Self-hosted OSRM replaced Google Maps and avoided up to $90K a month, $776K–$1M a year, in routing API charges at five planning runs a day.",
    },
    {
        icon: "ri-scales-3-line",
        title: "Legal",
        tag: "Production",
        text: "Retrieval over 500+ PDFs for a US law firm. Hierarchical and semantic chunks, OpenAI embeddings, Pinecone, and hybrid dense plus BM25 search. Research time on that work fell about 40%.",
    },
    {
        icon: "ri-store-2-line",
        title: "Retail",
        tag: "Production",
        text: "Multi-store sales forecasts across 10+ locations. Overstock cost on that project fell about 18%.",
    },
    {
        icon: "ri-settings-3-line",
        title: "Manufacturing",
        tag: "Production",
        text: "A predictive maintenance model for a manufacturing client. Unplanned downtime on that engagement fell about 25%.",
    },
    {
        icon: "ri-phone-line",
        title: "Telephony",
        tag: "Applied",
        text: "Outbound AI calling on the NEMT line: 5,000+ daily trip-confirmation calls in English and Spanish, with voicemail detection, recordings, transcripts, and human review. Load-tested at 200+ concurrent calls. The client work is medical transport. Telephony is the channel.",
    },
    {
        icon: "ri-flashlight-line",
        title: "Energy",
        tag: "Project",
        text: "A solar-site diagnosis exercise: a large model on every ticket was the wrong fit for weak links and small hardware.",
    },
];

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
}

const KEY_RE = /\$\d[\d,]*(?:\.\d+)?[KMB](?:[–-]\$?\d[\d,]*(?:\.\d+)?[KMB])?|\d[\d,]*(?:\s*[–-]\s*\d[\d,]*)?\s*(?:%\+|%|\+|(?:hours|minutes|ms)\b)|\b(?:16|59)\b|\b7-node\b/gi;

function appendKeyed(parent, text) {
    let last = 0;
    for (const match of text.matchAll(KEY_RE)) {
        if (match.index > last) parent.append(document.createTextNode(text.slice(last, match.index)));
        parent.append(el("strong", "xp-key", match[0]));
        last = match.index + match[0].length;
    }
    if (last < text.length) parent.append(document.createTextNode(text.slice(last)));
}

function keyed(tag, className, text) {
    const node = el(tag, className);
    appendKeyed(node, text);
    return node;
}

function chip(item) {
    const [name, slug] = item;
    const li = el("li", "xp-chip");
    if (slug) {
        const img = document.createElement("img");
        img.alt = "";
        img.width = 14;
        img.height = 14;
        img.loading = "lazy";
        img.decoding = "async";
        img.src = ICON_ALT[slug] || `${ICON_BASE}/${slug}.svg`;
        img.addEventListener("error", () => img.remove());
        li.append(img);
    }
    li.append(el("span", null, name));
    return li;
}

function groupNode(group) {
    const wrap = el("div", "xp-group");
    wrap.append(el("h4", null, group.title));
    if (group.items?.length) {
        const list = el("ul", "xp-chips");
        group.items.forEach((item) => list.append(chip(item)));
        wrap.append(list);
    }
    if (group.note) wrap.append(el("p", "xp-note", group.note));
    return wrap;
}

function cardNode(domain) {
    const card = el("article", `xp-card ${domain.span}${domain.prominent ? " p" : ""}`);
    const top = el("div", "xp-card-top");
    top.append(el("h3", null, domain.title));
    top.append(el("span", "xp-idx", domain.index));
    card.append(top);
    if (domain.line) card.append(el("p", "xp-line", domain.line));
    const groups = el("div", "xp-groups");
    domain.groups.forEach((group) => groups.append(groupNode(group)));
    card.append(groups);
    return card;
}

function assertStack() {
    const names = [];
    const take = (groups) => groups?.forEach((group) => group.items?.forEach((item) => names.push(item[0])));
    DOMAINS.forEach((domain) => take(domain.groups));
    const unique = new Set(names);
    if (unique.size !== names.length || names.length !== 85) {
        console.error("Tech stack must list 85 unique names.", names.length, unique.size, names);
    }
}

function sectionHead(kicker, title, lead) {
    const head = el("header", "xp-head");
    head.append(el("p", "xp-kicker", kicker));
    head.append(el("h2", null, title));
    if (lead) head.append(el("p", "xp-lead", lead));
    return head;
}

function mount() {
    const root = document.getElementById("expertise-root");
    if (!root) return;
    assertStack();

    const tech = el("section", "xp");
    tech.id = "expertise";
    const techWrap = el("div", "xp-wrap");
    techWrap.append(sectionHead(
        "01  ·  Technologies & Tools",
        "The stack, once each.",
        "Every name is on the card. Models, agents, and backend sit in the wider cards."
    ));
    const bento = el("div", "xp-bento");
    DOMAINS.forEach((domain) => bento.append(cardNode(domain)));
    techWrap.append(bento);
    tech.append(techWrap);

    const experience = el("section", "xp xp-light");
    experience.id = "experience";
    const expWrap = el("div", "xp-wrap");
    expWrap.append(sectionHead(
        "02  ·  Engineering Experience",
        "What actually shipped.",
        "Three roles, then the engineering inside them. The numbers are from that work."
    ));
    const roles = el("div", "xp-roles");
    const roleLine = el("span", "xp-role-line");
    roleLine.setAttribute("aria-hidden", "true");
    roles.append(roleLine);
    ROLES.forEach((role) => {
        const row = el("div", "xp-role-row");
        const node = el("span", "xp-role-node");
        node.setAttribute("aria-hidden", "true");
        const card = el("article", "xp-role");
        card.append(el("p", "xp-kicker", role.when));
        card.append(el("h3", null, role.title));
        if (role.points) {
            const list = el("ul");
            role.points.forEach((point) => list.append(keyed("li", null, point)));
            card.append(list);
        } else if (role.text) {
            card.append(keyed("p", null, role.text));
        }
        row.append(node, card);
        roles.append(row);
    });
    expWrap.append(roles);
    expWrap.append(el("p", "xp-edu", "BS Business Analytics · FAST NUCES · 2021–2025 · CGPA 3.08/4.00 · AWS Academy Cloud Foundations · IELTS C1"));
    expWrap.append(el("h3", "xp-oss-title", "Open source"));
    const oss = el("div", "xp-eng");
    OPEN_SOURCE.forEach((item) => {
        const card = el("article", "xp-oss-card");
        const link = el("a", "xp-oss-link");
        link.href = item.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `Open the ${item.title} pull request on GitHub`);
        const icon = document.createElement("i");
        icon.className = "ri-arrow-right-up-line";
        icon.setAttribute("aria-hidden", "true");
        link.append(icon);
        card.append(link);
        card.append(el("h3", null, item.title));
        card.append(keyed("p", null, item.text));
        oss.append(card);
    });
    expWrap.append(oss);
    expWrap.append(el("h3", "xp-oss-title", "Engineering"));
    const practice = el("div", "xp-eng");
    PRACTICE.forEach((item) => {
        const card = el("article");
        card.append(el("h3", null, item.title));
        const list = el("ul");
        item.points.forEach((point) => list.append(keyed("li", null, point)));
        card.append(list);
        practice.append(card);
    });
    expWrap.append(practice);
    experience.append(expWrap);

    const industries = el("section", "xp xp-mist");
    industries.id = "industries";
    const indWrap = el("div", "xp-wrap");
    indWrap.append(sectionHead(
        "03  ·  Industries & Domain Experience",
        "Where the work landed.",
        "Production is client delivery. Applied is a channel inside that delivery. Project is independent work."
    ));
    const grid = el("div", "xp-ind");
    INDUSTRIES.forEach((item) => {
        const card = el("article");
        const top = el("div", "xp-ind-top");
        const icon = document.createElement("i");
        icon.className = item.icon;
        icon.setAttribute("aria-hidden", "true");
        top.append(icon);
        top.append(el("span", `xp-tag${item.tag === "Project" ? " project" : ""}`, item.tag));
        card.append(top);
        card.append(el("h3", null, item.title));
        card.append(el("p", null, item.text));
        grid.append(card);
    });
    indWrap.append(grid);
    industries.append(indWrap);

    root.replaceChildren(tech, experience, industries);
}

mount();
