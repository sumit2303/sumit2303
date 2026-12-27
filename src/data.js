export const resumeData = {
    name: "Sumit Kumar",
    role: "Lead AI & Platform Engineer",
    location: "Dublin, Ireland",
    contact: {
        email: "sumitk2303@gmail.com",
        linkedin: "https://www.linkedin.com/in/sumit2303/",
        github: "https://github.com/sumit2303",
        website: "https://sumitkumar.space"
    },
    summary: `Engineering leader with 13+ years of experience building scalable AI platforms, multi-tenant LLM gateways, and durable agentic systems. Currently leading the shared AI Gateway and agent execution stack at <strong>EXL Service (EXLerate AI Platform)</strong> on AWS EKS.

Previously spent four years at <strong>DIGIT, A Scopely Studio</strong> (Star Trek Fleet Command) shipping autonomous AI QA agents, MCP servers, and Unity tooling. Experienced across AWS, Kubernetes, developer platforms, and real-time spatial &amp; computer vision systems.`,
    skills: [
        {
            category: "AI Gateways & Agentic Systems",
            items: [
                "LiteLLM",
                "Amazon Bedrock / AgentCore",
                "Temporal",
                "MCP Servers",
                "LangGraph / LangChain",
                "OpenAI SDK",
                "RAG"
            ]
        },
        {
            category: "Cloud & Infrastructure",
            items: [
                "AWS (EKS, SageMaker, RDS, IAM)",
                "Kubernetes",
                "Docker",
                "Helm",
                "Terraform / Terragrunt",
                "CI/CD (Jenkins, GitHub, GitLab, Azure)"
            ]
        },
        {
            category: "Observability & Governance",
            items: [
                "ClickHouse",
                "Langfuse",
                "Bedrock Guardrails",
                "Virtual-Key & RBAC Tenancy",
                "PostgreSQL",
                "Redis"
            ]
        },
        {
            category: "Languages, Backend & Spatial",
            items: [
                "Python",
                "FastAPI",
                "TypeScript",
                "C# (Unity)",
                "Java (Spring Boot)",
                "Flutter / Dart",
                "PyTorch / OpenCV",
                "Three.js / ARCore / ARKit"
            ]
        }
    ],
    experience: [
        {
            company: "EXL Service — EXLerate AI Platform",
            role: "Lead AI Engineer",
            period: "Jul 2026 – Present · Dublin",
            tech: "Python, LiteLLM, AWS EKS, Bedrock / AgentCore, Temporal, MCP, ClickHouse, Langfuse, Terraform/Helm",
            details: [
                "Multi-Tenant AI Gateway",
                "Durable Agent Execution",
                "Access & RBAC Governance",
                "AI Guardrails",
                "Observability & Telemetry",
                "MCP Integrations"
            ]
        },
        {
            company: "DIGIT, A Scopely Studio (Star Trek Fleet Command)",
            role: "Senior Game Engineer",
            period: "Jul 2022 – Jul 2026 · Dublin",
            tech: "C# (Unity), Python, OpenAI SDK, MCP, nunu.ai, GitLab CI",
            details: [
                "Autonomous AI QA Agents",
                "MCP & Tooling Integration",
                "Unity Editor Tooling",
                "Runtime Telemetry",
                "Developer Productivity"
            ]
        },
        {
            company: "Munich Re Automation Solutions",
            role: "Senior Automation Engineer",
            period: "Aug 2020 – Jun 2022 · Dublin",
            tech: "TypeScript, Cypress, REST/SOAP APIs, Azure DevOps, JMeter",
            details: [
                "API & UI Test Automation",
                "Regression Pipelines",
                "Azure DevOps CI/CD",
                "Load Optimization"
            ]
        },
        {
            company: "Trinity College Dublin",
            role: "MSc in Computer Science (Augmented & Virtual Reality)",
            period: "Sep 2018 – Aug 2019 · Dublin",
            tech: "Python, Unity, ARCore, PyTorch, TensorFlow",
            details: [
                "Omnidirectional Video Streaming",
                "AR/VR Systems",
                "PyTorch & Computer Vision"
            ]
        },
        {
            company: "Volvo India Pvt Ltd (Volvo Group)",
            role: "Software Engineer → Senior Software Engineer",
            period: "Jul 2013 – Jun 2018 · Bangalore",
            tech: "Java, Spring Boot, Hibernate, PostgreSQL, AngularJS, Jenkins",
            details: [
                "Full-Stack Development",
                "Service Mapping Platform",
                "SQL Optimization",
                "B2B Microservices",
                "Jenkins CI/CD"
            ]
        },
        {
            company: "Bangalore Institute of Technology",
            role: "B.E. in Information Science & Engineering",
            period: "Aug 2009 – Jun 2013 · Bangalore",
            tech: "Computer Science, Java, C++, Data Structures",
            details: [
                "Information Science & Engineering",
                "Cricket Team Member"
            ]
        }
    ],
    projects: [
        {
            id: "01",
            title: "Enterprise AI Gateway & Durable Agent Blueprint",
            tech: "LiteLLM, AWS EKS, Temporal, MCP, ClickHouse, Langfuse, Bedrock",
            diagram: "ai-gateway",
            ctaLabel: "INSPECT ↗",
            description: "Multi-tenant <strong>LiteLLM</strong> gateway on <strong>AWS EKS</strong> with virtual-key RBAC, <strong>Bedrock Guardrails</strong>, <strong>Temporal</strong> HITL workers, <strong>MCP</strong> connectors, and <strong>ClickHouse + Langfuse</strong> telemetry.",
            stats: [
                { label: "Scope", value: "Multi-Tenant" },
                { label: "Pattern", value: "Zero-Trust & HITL" }
            ]
        },
        {
            id: "02",
            title: "AkshAR — 3D Tabletop AR for Kids Learning",
            tech: "Flutter, ARCore / Filament, ARKit / SceneKit, MLX (FLUX), TripoSR, Blender",
            ctaLabel: "INSPECT ↗",
            link: { label: "VISIT AKSH.AR ↗", url: "https://aksh.ar" },
            images: [
                { src: "./media/akshar/phone_ar_elephant.png", caption: "Native Tabletop AR Scene (iOS ARKit / Android ARCore)" },
                { src: "./media/akshar/phone_ar_dog.png", caption: "Normalized 0.22m Toy-Scale 3D Models & Phonics TTS" },
                { src: "./media/akshar/phone_home.png", caption: "Child-Centric Candy Glass Curriculum UI" }
            ],
            description: "Native AR learning app (<strong>Flutter</strong>, <strong>ARCore</strong>, <strong>ARKit</strong>) with 70+ normalized 3D models and a local Apple Silicon pipeline (<strong>FLUX.1-schnell</strong> + <strong>TripoSR</strong> + <strong>Blender</strong>) for on-demand 3D scenes.",
            stats: [
                { label: "Catalog", value: "70+ 3D Models" },
                { label: "Quality", value: "794 Passing Tests" }
            ]
        },
        {
            id: "03",
            title: "Generative AI Architect Agent",
            tech: "Python, FastAPI, LLM Agents, CP-SAT Solver, RAG, Three.js / GLB",
            ctaLabel: "INSPECT ↗",
            galleryLayout: "wide",
            images: [
                { src: "./media/architect/studio_modern_g1.png", caption: "Prompt-to-3D Studio — 30×40 Modern G+1 with Live 2D Plan & QA" },
                { src: "./media/architect/studio_cutaway_3d.png", caption: "Interactive 3D Ground Floor Cutaway & Synchronized Blueprint" },
                { src: "./media/architect/studio_luxury_villa.png", caption: "40×60 4BHK G+2 Luxury Villa — Multi-Stage Solver & 3D Render" }
            ],
            description: "Prompt-driven 3D architectural engine pairing <strong>LLM agents</strong>, <strong>RAG</strong> building-code compliance, a <strong>CP-SAT spatial solver</strong>, and live <strong>Three.js / GLB</strong> 3D synthesis.",
            stats: [
                { label: "Engine", value: "LLM + CP-SAT + 3D" },
                { label: "Output", value: "Interactive GLB" }
            ]
        },
        {
            id: "04",
            title: "On-Device Cricket Delivery & Pose Detection",
            tech: "Flutter, Dart, ML Kit, FFmpeg, Pose Detection, Edge AI",
            ctaLabel: "DEMO ↗",
            video: "./media/delivery-detection-clips.mp4",
            description: "Parallelized Consumer-Producer on-device pipeline using <strong>Flutter &amp; ML Kit</strong>, thermal throttling, zero-copy storage (-80%), and <strong>FFmpeg</strong> sub-2s clip generation.",
            stats: [
                { label: "Platform", value: "Mobile/Edge" },
                { label: "Latency", value: "Real-time" }
            ]
        },
        {
            id: "05",
            title: "High-Fidelity Cricket Ball Tracking",
            tech: "Python, OpenCV, PyTorch, 3D Reconstruction, Docker",
            ctaLabel: "DEMO ↗",
            video: "./media/tracking_2d.mp4",
            description: "Custom <strong>TrackNet Nano</strong> (MobileNetV3) ball tracking with monocular 3D trajectory reconstruction on serverless GPUs (RunPod).",
            stats: [
                { label: "AI Model", value: "Custom CNN" },
                { label: "Scale", value: "Serverless" }
            ]
        },
        {
            id: "06",
            title: "Interactive 3D Video Replay System",
            tech: "Three.js, WebGL, GLSL, Spatial Mapping, Data Viz",
            ctaLabel: "DEMO ↗",
            video: "./media/3d-reconstruction.mp4",
            description: "Python-to-Web visualization bridge rendering physics-accurate 3D stadium replays with <strong>Three.js &amp; WebGL</strong> and Catmull-Rom spline smoothing.",
            stats: [
                { label: "Render", value: "Three.js" },
                { label: "Mode", value: "Interactive" }
            ]
        }
    ]
};
