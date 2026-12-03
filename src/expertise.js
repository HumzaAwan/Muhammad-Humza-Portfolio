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
        when: "Jun 2025 — Present",
        title: "AI/ML Engineer · YAMSOL",
        text: "Developing production AI systems for Non-Emergency Medical Transportation (NEMT), including voice agents, multi-agent dispatch workflows, a real-time dispatch board, and predictive models for ETA and will-call time estimation. Working across Python and FastAPI backend services, real-time integrations, deployment, and observability to build reliable AI-powered transportation operations.",
    },
    {
        when: "Feb 2024 — Apr 2025",
        title: "AI/ML Engineer · Vebtual",
        text: "Built and delivered AI/ML solutions across retail, clinical, and manufacturing domains, including predictive models, an enterprise legal RAG system, and a dual-modal emotion recognition system powering a real-time therapy chatbot. Worked on applied machine learning, document intelligence, retrieval-augmented generation, and intelligent automation, translating client requirements into practical AI solutions.",
    },
    {
        when: "Jun 2023 — Present",
        title: "Freelance · Senior AI/ML Engineer",
        text: "Working with international clients to design, develop, and integrate end-to-end AI/ML solutions. Responsibilities span problem analysis, solution architecture, model and application development, backend integration, deployment, and technical communication, with a focus on delivering practical systems aligned with business requirements.",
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
            "Ollama and smaller conversational models on a live dispatch line: confirm, cancel, reschedule, and answer ETA or driver-status questions.",
            "Structured outputs for finance queries, and OpenAI embeddings over the legal corpus.",
            "Voice-path latency down by more than 40%, with sub-second inference across 200+ requests a day.",
        ],
    },
    {
        title: "Agentic AI & Multi-Agent Systems",
        points: [
            "One orchestrator and three sub-agents — dispatcher, manager, broker — each limited to its own tools.",
            "18+ tools for booking, cancellation, trip lookup, and driver assignment.",
            "A 7-node LangGraph for personal finance, with intent routing that falls back to a heuristic when the model is unsure.",
        ],
    },
    {
        title: "RAG & Knowledge Engineering",
        points: [
            "500+ legal PDFs, chunked hierarchically and semantically so a clause stays intact.",
            "Dense vectors in Pinecone plus BM25. The finance assistant adds Chroma, reciprocal rank fusion, and a cross-encoder.",
            "Manual legal research time on that engagement fell about 40%.",
        ],
    },
    {
        title: "Machine Learning Engineering",
        points: [
            "ETA and will-call models inside dispatch: accuracy up 15–20%, manual scheduling effort down about 60%.",
            "Retail forecast across 10+ stores (overstock about 18% lower), BERT tags on 5,000+ clinical records at 89% accuracy, and a maintenance model that cut unplanned downtime about 25%.",
        ],
    },
    {
        title: "Voice AI & Real-Time Systems",
        points: [
            "Faster-Whisper, text-to-speech, voice activity detection, and WebSockets in one speech pipeline.",
            "Twilio inbound and outbound, including voicemail handling and an SMS fallback.",
            "Kokoro TTS with live CPU and GPU monitoring, built as an independent project.",
        ],
    },
    {
        title: "Backend & Distributed Systems",
        points: [
            "FastAPI services, REST, Redis session memory, and server-sent events for the finance assistant.",
            "React, Python, and Firebase dispatch board with live filtering and drag-and-drop reassignment.",
            "The voice agent runs as microservices around the speech and tool path.",
        ],
    },
    {
        title: "Deployment",
        points: [
            "Caddy in front of Docker and Kubernetes.",
            "The same services run on a local server, a virtual VPS, and AWS.",
            "That path covers the voice mesh, the legal RAG system, the finance assistant, and the vision pipeline.",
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
        text: "Trip booking, cancellation, driver assignment, and ETA on a medical transport desk at Yamsol. At Vebtual: condition and urgency tags on 5,000+ records, and a live emotion system for a therapy chatbot.",
    },
    {
        icon: "ri-route-line",
        title: "Transportation & Logistics",
        tag: "Production",
        text: "Scheduling, will-call timing, and drag-and-drop reassignment inside that same NEMT operation.",
    },
    {
        icon: "ri-scales-3-line",
        title: "Legal",
        tag: "Production",
        text: "Retrieval over 500+ PDFs for a US law firm. Clause-level chunks and hybrid search. Research time on that work fell about 40%.",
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
        text: "Twilio inbound and outbound on the NEMT line, with voicemail and SMS fallback. The client work is medical transport. Telephony is the channel.",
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
    if (unique.size !== names.length || names.length !== 82) {
        console.error("Tech stack must list 82 unique names.", names.length, unique.size, names);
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
            role.points.forEach((point) => list.append(el("li", null, point)));
            card.append(list);
        } else if (role.text) {
            card.append(el("p", null, role.text));
        }
        row.append(node, card);
        roles.append(row);
    });
    expWrap.append(roles);
    expWrap.append(el("p", "xp-edu", "BS Business Analytics · FAST NUCES · 2021–2025"));
    const practice = el("div", "xp-eng");
    PRACTICE.forEach((item) => {
        const card = el("article");
        card.append(el("h3", null, item.title));
        const list = el("ul");
        item.points.forEach((point) => list.append(el("li", null, point)));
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
