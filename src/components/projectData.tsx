export type Project = {
  id: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  year: string;
  yearNum: number;
  timeline: string;
  role: string;
  roleCategory: "Backend" | "Frontend" | "Full-Stack" | "Mobile";
  tags: string[];
  image: string;
  repoUrl: string;
  achievements: string[];
};

export const allProjects: Project[] = [
  {
    id: "atlas",
    index: "01",
    yearNum: 2025,
    title: "Atlas: Distributed Payments Ledger",
    summary:
      "A fault-tolerant, event-sourced ledger processing 40k transactions per second with exactly-once settlement guarantees.",
    description:
      "Atlas is a distributed, fault-tolerant payments ledger built to handle the financial throughput demands of a high-growth fintech platform. The system processes over 40,000 transactions per second with exactly-once settlement guarantees, achieved through an event-sourced architecture built on Apache Kafka, PostgreSQL, and a custom gRPC settlement service written in Go.\n\nThe design prioritises correctness above all else: every state transition is an immutable event, enabling full audit trails, time-travel debugging, and zero-downtime schema migrations. Idempotency keys at the API boundary ensure that retried requests — inevitable in any distributed system — produce no duplicate side effects.\n\nDeployment is fully containerised on Kubernetes with blue/green release gates tied to settlement accuracy metrics. Any degradation in exactly-once guarantees triggers an automatic rollback before it reaches production traffic.",
    year: "2025",
    timeline: "Jan 2025 – Aug 2025",
    role: "Backend Engineer",
    roleCategory: "Backend",
    tags: ["Go", "Kafka", "PostgreSQL", "gRPC", "Kubernetes"],
    image:
      "https://images.unsplash.com/photo-1696838163915-3649669f300f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Architected the event-sourcing model and Kafka topic schema, enabling full audit trails and time-travel debugging with zero performance overhead.",
      "Reduced end-to-end settlement latency by 60% by replacing synchronous DB writes with an async event log and materialized view refresh.",
      "Implemented idempotency key middleware that eliminated 100% of duplicate charge incidents in the first month of deployment.",
      "Established a 99.999% uptime SLA through blue/green Kubernetes releases gated on settlement accuracy metrics.",
      "Mentored two engineers on event-sourcing patterns; co-authored internal ADR and runbook documentation.",
    ],
  },
  {
    id: "prism",
    index: "02",
    yearNum: 2024,
    title: "Prism: Realtime Analytics Console",
    summary:
      "An observability workspace that turns raw telemetry into live, explorable dashboards for engineering teams.",
    description:
      "Prism is a real-time observability platform that transforms raw telemetry data into live, explorable engineering dashboards. Built for a multi-tenant SaaS environment, it ingests billions of events per day through a streaming pipeline and renders them as interactive visualisations with sub-second latency.\n\nThe frontend is a React application built on WebSockets for live updates, with a TypeScript data layer that decouples the rendering logic from the transport protocol entirely. Recharts handles visualisation, but the critical architectural decision was a normalised in-memory store that lets the UI process thousands of incremental updates per second without triggering unnecessary re-renders.\n\nThe backend query engine supports ad-hoc aggregations in near real-time, with results cached in Redis and invalidated on the next event batch. This gives users the feel of a live dashboard while keeping database load predictable.",
    year: "2024",
    timeline: "Mar 2024 – Dec 2024",
    role: "Full-Stack Engineer",
    roleCategory: "Full-Stack",
    tags: ["React", "TypeScript", "WebSockets", "Redis", "Python"],
    image:
      "https://images.unsplash.com/photo-1688494963827-9f9dc1c51bd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Designed the WebSocket message protocol and in-memory normalisation layer, achieving <100 ms end-to-end latency for live metric updates.",
      "Reduced mean time-to-detection for production incidents from 18 minutes to 4 minutes through threshold-based smart alerting.",
      "Shipped a query builder UI that replaced 30% of ad-hoc SQL requests, freeing the data team from repetitive analyst queries.",
      "Optimised React rendering pipeline, eliminating 95% of unnecessary re-renders by moving to a selector-based subscription model.",
      "Grew platform to serve 200+ engineering teams with zero additional infrastructure cost through aggressive Redis cache tuning.",
    ],
  },
  {
    id: "harbor",
    index: "03",
    yearNum: 2024,
    title: "Harbor: Mobile Field Toolkit",
    summary:
      "Offline-first cross-platform app for logistics crews, syncing seamlessly when connectivity returns.",
    description:
      "Harbor is an offline-first cross-platform mobile application for logistics field crews operating in low-connectivity environments. Built with Flutter and Dart, it syncs task assignments, delivery manifests, and status updates seamlessly when connectivity returns, using a custom SQLite-based conflict-resolution engine.\n\nThe sync engine is the technical centrepiece of the project. It uses a vector-clock approach to detect conflicting edits made offline by multiple devices and resolves them deterministically, without requiring a server round-trip for most cases. Edge cases that can't be resolved automatically are surfaced to the user as clear, actionable merge decisions.\n\nThe application ships to both iOS and Android from a single codebase, with platform-specific adaptations handled through Flutter's platform channels. Push notification delivery and background sync are coordinated through a lightweight Go microservice.",
    year: "2024",
    timeline: "Feb 2024 – Oct 2024",
    role: "Mobile Engineer",
    roleCategory: "Mobile",
    tags: ["Flutter", "Dart", "SQLite", "Go"],
    image:
      "https://images.unsplash.com/photo-1652120268427-9ba66e870467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Designed and implemented a vector-clock conflict-resolution engine over SQLite capable of handling 100k+ offline records per device.",
      "Achieved <0.5% crash rate across 10,000 daily active users on both iOS and Android from a single Flutter codebase.",
      "Reduced data sync time after reconnection by 70% by switching from full-table sync to delta-based changeset diffing.",
      "Built a background sync coordinator in Go that batches and prioritises updates, reducing server load by 45% during peak reconnection windows.",
      "Shipped to the App Store and Google Play within a 2-week review window with zero critical post-launch issues.",
    ],
  },
  {
    id: "signal",
    index: "04",
    yearNum: 2023,
    title: "Signal: Edge ML Inference",
    summary:
      "Low-latency inference platform deploying quantized models to the edge with automated rollback.",
    description:
      "Signal is an edge inference platform that deploys quantized machine learning models to remote edge devices with automated rollback and continuous health monitoring. The system supports ONNX model formats and uses a Python orchestration layer backed by a Rust runtime for the performance-critical inference path.\n\nThe deployment pipeline is model-aware: it validates accuracy benchmarks against a holdout set before promoting a new model version to production traffic. Canary releases ramp from 5% to 100% traffic over a configurable window, with automatic rollback triggered by any drop in inference accuracy or latency above p99 thresholds.\n\nOn-device performance is achieved through INT8 quantization applied at export time. The Rust inference runtime adds less than 2 ms overhead compared to running the same model natively, while providing memory safety guarantees that are essential for long-running edge deployments without remote intervention.",
    year: "2023",
    timeline: "Jun 2023 – Jan 2024",
    role: "Full-Stack Engineer",
    roleCategory: "Full-Stack",
    tags: ["Python", "Rust", "ONNX", "Kubernetes"],
    image:
      "https://images.unsplash.com/photo-1736843638363-aeb3924788e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Built a Rust inference runtime with <2 ms overhead versus native execution, enabling production deployment on resource-constrained edge hardware.",
      "Designed the canary deployment pipeline with accuracy-gated rollbacks, reducing the risk of bad model promotions to zero over 14 months.",
      "Implemented INT8 quantization export tooling that reduced model binary size by 75% without measurable accuracy degradation on benchmark sets.",
      "Authored the model validation framework that runs on every PR, catching three regressions before they reached the staging environment.",
      "Reduced average inference cold-start time from 340 ms to 28 ms by preloading model weights into shared memory at device boot.",
    ],
  },
  {
    id: "nova",
    index: "05",
    yearNum: 2023,
    title: "Nova: Design System & Component Library",
    summary:
      "A comprehensive React design system with 60+ accessible components, dark mode, and Storybook documentation.",
    description:
      "Nova is an internal design system built to unify the visual language and interaction patterns across a suite of SaaS products. It ships 60+ React components built on Radix UI primitives, styled with a design token layer that supports light, dark, and high-contrast themes.\n\nEvery component ships with full keyboard navigation, ARIA attributes, and WCAG 2.1 AA compliance built in:not bolted on. The token architecture separates semantic roles (surface, border, accent) from raw values, making theme changes a single-file edit rather than a codebase sweep.\n\nStorybook documentation with live prop controls, accessibility audits, and copy-ready code snippets ensures teams can adopt components correctly on the first try.",
    year: "2023",
    timeline: "Feb 2023 – Sep 2023",
    role: "Frontend Engineer",
    roleCategory: "Frontend",
    tags: ["React", "TypeScript", "Storybook", "Radix UI"],
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Shipped 60+ accessible components with full WCAG 2.1 AA compliance, zero accessibility regressions across 18 months.",
      "Introduced a semantic token layer that reduced theming time from 3 days to 2 hours for new product teams.",
      "Grew internal adoption from 1 to 9 product teams within the first quarter of release.",
      "Automated visual regression testing with Chromatic, catching 14 unintentional UI regressions before production.",
    ],
  },
  {
    id: "pulse",
    index: "06",
    yearNum: 2023,
    title: "Pulse: Personal Health Monitoring",
    summary:
      "A Flutter mobile app for continuous health metric tracking with real-time visualisations and clinician sharing.",
    description:
      "Pulse is a cross-platform mobile application for continuous personal health monitoring, built with Flutter and backed by Firebase. It collects data from wearable sensors (heart rate, sleep cycles, activity) and surfaces it through clean, readable visualisations updated in real time.\n\nThe architecture separates concerns between the data ingestion layer (BLE device pairing and packet parsing) and the presentation layer (charting and streak tracking). Offline data buffering ensures no reading is lost when the user's phone loses connectivity.\n\nClinicians can receive shareable health snapshots:time-bounded, privacy-scoped PDF exports:without needing to create an account. HIPAA-aligned data handling was a design constraint from day one.",
    year: "2023",
    timeline: "Apr 2023 – Nov 2023",
    role: "Mobile Engineer",
    roleCategory: "Mobile",
    tags: ["Flutter", "Dart", "Firebase", "BLE"],
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Implemented a BLE packet parser for 6 wearable device protocols with zero data loss across 72-hour stress tests.",
      "Delivered real-time health visualisations with <50 ms chart update latency using reactive streams.",
      "Designed HIPAA-aligned data model with field-level encryption; passed external security audit on first attempt.",
      "Achieved 4.8★ App Store rating (1,200+ reviews) in the first 3 months post-launch.",
    ],
  },
  {
    id: "forge",
    index: "07",
    yearNum: 2022,
    title: "Forge: CI/CD Pipeline Orchestrator",
    summary:
      "A self-hosted pipeline orchestrator with YAML-defined workflows, parallel job execution, and artifact management.",
    description:
      "Forge is a self-hosted CI/CD orchestrator designed for teams who want the power of GitHub Actions without the vendor lock-in. Pipelines are defined as YAML manifests, compiled into a DAG, and executed by a Go worker pool with configurable parallelism.\n\nThe scheduler is the technical heart of the system: it topologically sorts jobs, handles fan-out and fan-in steps, and propagates failures with configurable retry policies. Artifacts are stored in an S3-compatible backend with content-addressed deduplication, ensuring identical build outputs are never stored twice.\n\nThe web UI provides a live Gantt-style timeline view of running pipelines, real-time log streaming via WebSockets, and a diff viewer for comparing artifact outputs across runs.",
    year: "2022",
    timeline: "Jan 2022 – Aug 2022",
    role: "Backend Engineer",
    roleCategory: "Backend",
    tags: ["Go", "PostgreSQL", "Docker", "WebSockets"],
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Built a DAG scheduler in Go that executes 500+ concurrent jobs with <10 ms scheduling overhead per job.",
      "Implemented content-addressed artifact deduplication reducing storage costs by 40% in typical monorepo workloads.",
      "Shipped live log streaming over WebSockets with backpressure handling, supporting 200 concurrent viewers.",
      "Reduced median pipeline wait time by 65% compared to the team's prior Jenkins setup through parallelism tuning.",
    ],
  },
  {
    id: "mosaic",
    index: "08",
    yearNum: 2022,
    title: "Mosaic: Headless CMS Platform",
    summary:
      "A headless CMS with a block-based editor, multi-tenant workspaces, and a type-safe content delivery API.",
    description:
      "Mosaic is a headless CMS built for content teams who need flexibility without sacrificing structure. It ships a block-based rich-text editor built on Prosemirror, a multi-tenant workspace model, and a GraphQL content delivery API with full TypeScript types generated from the content schema.\n\nContent schemas are defined in code, version-controlled, and migrated automatically:treating content types with the same rigour as database schemas. The block editor enforces the schema at input time, eliminating invalid content before it reaches the API layer.\n\nThe delivery API supports preview mode (draft content), locale-aware queries, and edge-cached responses via Cloudflare Workers, giving content-heavy sites sub-50 ms TTFB globally.",
    year: "2022",
    timeline: "Mar 2022 – Oct 2022",
    role: "Full-Stack Engineer",
    roleCategory: "Full-Stack",
    tags: ["React", "TypeScript", "PostgreSQL", "GraphQL"],
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Designed a code-first content schema system with automated migrations, eliminating all manual CMS config drift.",
      "Built a Prosemirror block editor with schema validation that reduced invalid content submissions by 100%.",
      "Achieved sub-50 ms TTFB globally through Cloudflare Worker edge caching with stale-while-revalidate patterns.",
      "Generated full TypeScript types from content schemas, reducing frontend integration bugs by an estimated 80%.",
    ],
  },
  {
    id: "lens",
    index: "09",
    yearNum: 2022,
    title: "Lens: Image Processing API",
    summary:
      "A high-throughput image processing service handling transformations, format conversion, and ML tagging at scale.",
    description:
      "Lens is an image processing microservice that handles format conversion, resizing, cropping, watermarking, and ML-powered auto-tagging for a media-heavy SaaS platform. It is built in Python with a FastAPI interface and a Rust extension module for the compute-critical transformation pipeline.\n\nThe architecture separates the API gateway (Python/FastAPI, handles auth, rate limiting, and job queueing) from the processing workers (Rust extension via PyO3, handles the actual pixel operations). This hybrid approach gives the developer ergonomics of Python at the boundary while achieving near-native performance where it counts.\n\nML tagging uses CLIP embeddings to generate semantic tags and similarity vectors, enabling visual search across the media library without manual labelling.",
    year: "2022",
    timeline: "May 2022 – Dec 2022",
    role: "Backend Engineer",
    roleCategory: "Backend",
    tags: ["Python", "Rust", "FastAPI", "ONNX"],
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Built Rust transformation extension via PyO3, achieving 8× throughput improvement over the pure-Python baseline.",
      "Designed the job queue with priority lanes and back-pressure, sustaining 5,000 images/minute at peak load.",
      "Integrated CLIP-based auto-tagging that reduced manual content labelling time by 90% across the media library.",
      "Achieved P99 transformation latency of 120 ms for standard resize operations at full production load.",
    ],
  },
  {
    id: "tide",
    index: "10",
    yearNum: 2021,
    title: "Tide: E-commerce Storefront",
    summary:
      "A performant, composable e-commerce platform with SSR, inventory sync, and a real-time order management console.",
    description:
      "Tide is a composable e-commerce storefront built with Next.js for a mid-market retailer migrating off a monolithic platform. It renders product pages server-side for SEO and fast first paint, then hydrates to a fully interactive React application for cart management and checkout.\n\nInventory state is synchronised in real time from the warehouse ERP via a webhook pipeline, ensuring stock levels on the storefront reflect reality within seconds. The order management console is a separate React application sharing the same design system, giving warehouse staff a live view of incoming orders.\n\nCheckout performance was a primary focus: the critical path from add-to-cart to order confirmation was optimised to 3 network requests, reducing checkout abandonment by 22%.",
    year: "2021",
    timeline: "Mar 2021 – Oct 2021",
    role: "Full-Stack Engineer",
    roleCategory: "Full-Stack",
    tags: ["React", "TypeScript", "PostgreSQL", "Go"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Reduced checkout from 9 to 3 network requests, cutting abandonment rate by 22% in A/B testing.",
      "Built a real-time inventory sync pipeline that propagates ERP stock changes to the storefront in under 5 seconds.",
      "Achieved Lighthouse performance score of 97 on product listing pages via ISR and image optimisation.",
      "Shipped the order management console in parallel with zero impact on storefront deployment cadence.",
    ],
  },
  {
    id: "beacon",
    index: "11",
    yearNum: 2021,
    title: "Beacon: IoT Sensor Dashboard",
    summary:
      "A real-time IoT monitoring dashboard aggregating data from 500+ edge sensors with alerting and anomaly detection.",
    description:
      "Beacon is a real-time monitoring dashboard for an industrial IoT network of 500+ edge sensors distributed across a manufacturing floor. Sensor telemetry flows through an MQTT broker into a time-series store, where it is aggregated into live dashboards and evaluated against threshold rules for alerting.\n\nThe frontend is a React application with WebSocket subscriptions to a Python event bus. Panels update at configurable refresh rates without polling, keeping bandwidth low even at high sensor density. Users can define custom alert rules through a no-code rule builder backed by a rules engine that evaluates 10,000+ data points per second.\n\nAnomaly detection runs as a lightweight statistical model on the edge device, flagging outliers before they reach the backend, reducing network traffic by 60% compared to shipping raw readings.",
    year: "2021",
    timeline: "Jan 2021 – Aug 2021",
    role: "Full-Stack Engineer",
    roleCategory: "Full-Stack",
    tags: ["React", "Python", "WebSockets", "PostgreSQL"],
    image:
      "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Built a WebSocket subscription model supporting 500+ concurrent sensor streams with no measurable latency degradation.",
      "Deployed edge anomaly detection that reduced raw telemetry upload volume by 60%, cutting data transfer costs significantly.",
      "Designed a no-code alert rule builder that enabled non-technical ops staff to configure 80% of alerting rules independently.",
      "Achieved 99.97% dashboard uptime over 12 months including two planned infrastructure migrations.",
    ],
  },
  {
    id: "apex",
    index: "12",
    yearNum: 2020,
    title: "Apex: System Performance Profiler",
    summary:
      "A low-overhead Linux performance profiling tool using eBPF for kernel-level tracing with a web-based flame graph UI.",
    description:
      "Apex is a continuous profiling tool for Linux servers that uses eBPF kernel probes to capture CPU, memory, and I/O events with near-zero overhead. Profiles are aggregated into flame graphs and exposed through a web UI backed by a Rust HTTP server.\n\nThe core innovation is the eBPF program loader, written in Rust with libbpf bindings, that safely attaches probes to arbitrary kernel functions without kernel module compilation. This eliminates the traditional overhead of profiling agents and makes Apex safe to run continuously in production.\n\nFlame graphs are rendered as interactive SVGs in the browser, with filtering by process, thread, and time window. Profiles from different time windows can be diffed side-by-side to pinpoint regressions introduced by a specific deployment.",
    year: "2020",
    timeline: "Apr 2020 – Nov 2020",
    role: "Backend Engineer",
    roleCategory: "Backend",
    tags: ["Rust", "Python", "Go", "eBPF"],
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    repoUrl: "#",
    achievements: [
      "Implemented eBPF probe loader in Rust with <0.3% CPU overhead in production profiling mode.",
      "Built interactive flame graph renderer as pure SVG with time-window filtering and cross-run diff mode.",
      "Used Apex to identify a kernel scheduling bottleneck that had resisted 3 months of conventional profiling.",
      "Open-sourced the eBPF Rust bindings layer, which has since been adopted by two other internal tools teams.",
    ],
  },
];
