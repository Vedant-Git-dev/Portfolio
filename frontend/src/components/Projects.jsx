import { useEffect, useRef, useState } from 'react';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const projects = [
    {
      title: "PhiCraft",
      role: "Autonomous Agent Architecture",
      category: "Agent Systems",
      image : "https://plus.unsplash.com/premium_photo-1683120963435-6f9355d4a776?q=80&w=663&auto=format&fit=crop",
      github: "https://github.com/Vedant-Git-dev/PhiCraft",
      shortDescription: "An LLM-powered autonomous Minecraft agent capable of multi-step planning and execution with dynamic error recovery.",
      fullDescription: "Built a ReAct inspired planning engine that recursively decomposes complex tasks into executable primitives. The system maintains a hierarchical task graph, tracks environmental state (inventory, world state), and dynamically replans when execution fails. Implemented 12 autonomous pipelines covering mining, crafting, farming, and navigation. The hardest challenge was handling uncertainty in a non-deterministic environment where mobs attack, resources shift, and tools break unexpectedly.",
      metrics: [
        "90%+ success rate on complex multi-step tasks",
        "4-8 levels of recursive planning depth",
        "12 autonomous execution pipelines",
        "Real-time error detection and replanning"
      ],
      status: "COMPLETED",
      tech: ["Python", "Node.js", "Mineflayer", "ReAct Planning", "State Machines"]
    },
    {
      title: "GeoVision",
      role: "AI Geospatial Intelligence Platform",
      category: "Geospatial AI",
      image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1170&auto=format&fit=crop",
      github: "https://github.com/Vedant-Git-dev/GeoVision",
      shortDescription: "An AI-powered satellite intelligence platform that detects land-cover changes and answers environmental questions using natural language.",
      fullDescription: "Built an end-to-end geospatial intelligence platform that combines Google Earth Engine, Sentinel-2 imagery, Dynamic World land-cover probabilities, and LLM reasoning into a unified analysis pipeline. Instead of displaying raw satellite classifications, GeoVision detects meaningful land-cover transitions through a multi-stage validation engine using confidence thresholds, probability surge analysis, and spectral cross-validation with NDVI and NDWI. Users interact through a natural language chat interface that automatically resolves locations, generates satellite composites, computes land-cover statistics, and produces AI-generated explanations with live streaming updates. The primary challenge was minimizing false-positive detections while keeping the analysis interpretable, requiring a rule-based change detection engine rather than simple pixel differencing.",
      metrics: [
        "5-stage satellite analysis pipeline",
        "Three-gate validation for false-positive reduction",
        "Natural language geospatial querying",
        "Real-time streamed AI analysis"
      ],
      status: "COMPLETED",
      tech: [
        "Python",
        "Google Earth Engine",
        "Sentinel-2",
        "Dynamic World",
        "Flask",
        "Leaflet",
        "Groq",
        "JavaScript"
      ]
    },
    {
      title: "AEDE",
      role: "Context Optimization Engine",
      category: "LLM Infrastructure",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1170&auto=format&fit=crop",
      github: "https://github.com/Vedant-Git-dev/AEDE",
      shortDescription: "An adaptive evidence distillation engine that reduces LLM context size while preserving answer quality through multi-stage reasoning.",
      fullDescription: "Designed a context optimization engine that improves Retrieval-Augmented Generation workflows by transforming large document collections into distilled evidence before final reasoning. Rather than forwarding entire retrieved contexts to frontier models, AEDE extracts claims, analyzes evidence coverage, removes redundancy, and dynamically routes execution using LangGraph. The system adapts between retrieval, compression, and direct answering depending on query complexity, enabling efficient multi-model reasoning while maintaining traceable evidence. The key engineering challenge was balancing aggressive context compression with answer fidelity, requiring an evidence-first pipeline that preserves supporting citations throughout reasoning.",
      metrics: [
        "Up to 84% context reduction",
        "90% answer quality retention",
        "Evaluated on 50+ benchmark questions",
        "Adaptive LangGraph routing"
      ],
      status: "COMPLETED",
      tech: [
        "Python",
        "FastAPI",
        "LangGraph",
        "ChromaDB",
        "Next.js",
        "Sentence Transformers",
        "Groq",
        "Gemini"
      ]
    },
    {
      title: "Multi-Agent Model Debugger",
      role: "ML Diagnosis System",
      category: "Machine Learning Systems",image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1170&auto=format&fit=crop",
      shortDescription: "A multi-agent system that explains why classification models succeed or fail instead of reporting only evaluation metrics.",
      fullDescription: "Built an intelligent machine learning analysis framework that transforms conventional model evaluation into structured diagnosis. After training a baseline classifier on tabular data, specialized agents independently analyze metrics, dataset characteristics, prediction errors, and feature importance before a reasoning agent synthesizes their findings into an evidence-based report. Rather than producing generic recommendations, the system distinguishes confirmed issues from suspected ones and prioritizes improvements according to their impact. The primary challenge was designing reasoning logic that remains cautious under limited evidence, ensuring the system avoids unsupported conclusions while providing actionable debugging insights.",
      metrics: [
        "6 specialized analysis agents",
        "Evidence-based diagnostic reasoning",
        "Priority-ranked improvement recommendations",
        "Automated model failure analysis"
      ],
      status: "COMPLETED",
      tech: [
        "Python",
        "Scikit-learn",
        "Streamlit",
        "Multi-Agent Systems",
        "Machine Learning",
        "Rule-based Reasoning"
      ]
    },
    {
      title: "RAG Configuration Optimizer",
      role: "ML System Design & Learning to Rank",
      image : "https://images.unsplash.com/photo-1597733336794-12d05021d510?q=80&w=1374&auto=format&fit=crop",
      category: "ML Systems",
      github: "https://github.com/Vedant-Git-dev/RAG-Optimizer",
      shortDescription: "A two-stage ML system that automatically selects optimal RAG configurations per question using learning-to-rank.",
      fullDescription: "Production RAG systems fail with static configurations because different questions need different retrieval strategies. I framed configuration selection as a learning-to-rank problem with a two-stage pipeline. Stage 1: LightGBM proposer does high-recall candidate selection from the configuration space. Stage 2: LambdaRank ranker uses listwise optimization to rank configurations per query, trained with reward-based relevance signals. The challenge was training a ranker without labeled data, solved by using retrieval quality metrics as implicit feedback in a multi-armed bandit setup.",
      metrics: [
        "Near-zero median regret across diverse queries",
        "Dynamic per-query configuration selection",
        "No manual tuning required per domain",
        "Listwise ranking with group-aware training"
      ],
      status: "COMPLETED",
      tech: ["Python", "LightGBM", "LambdaRank", "scikit-learn", "RAG Pipelines"]
    },
    {
      title: "RadiantAI",
      role: "Clinical Decision AI System",
      category: "Applied AI Systems",
      image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=687&auto=format&fit=crop",
      github: "https://github.com/Vedant-Git-dev/RadiantAI",
      shortDescription: "An MCP-driven clinical AI assistant for chest X-ray screening that adapts decisions based on model confidence and uncertainty.",
      fullDescription: "Built an adaptive clinical screening system that augments chest X-ray interpretation using a Model Context Protocol architecture. Instead of returning static predictions, the system evaluates model confidence, dynamically selects actions, and surfaces uncertainty explicitly. The pipeline processes medical images, performs EfficientNetB0 inference, and applies clinically calibrated thresholds to classify cases as normal, indeterminate, or high-risk. Intermediate cases trigger human-review pathways with Grad-CAM visualization, while high-confidence abnormal cases are escalated with structured clinical guidance. The core challenge was designing a system that behaves safely under uncertainty rather than maximizing raw accuracy, requiring precision–recall based threshold optimization and decision orchestration logic.",
      metrics: [
        "~0.78 AUC on unseen test data",
        "~97% recall optimized for screening sensitivity",
        "Confidence-aware decision routing",
        "Explainability triggered only for uncertain predictions"
      ],
      status: "COMPLETED",
      tech: ["Python", "TensorFlow", "OpenCV", "Grad-CAM", "Medical Imaging", "Decision Systems"]
    }

  ];

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className={`py-32 px-6 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-cyan-400"></div>
            <span className="text-cyan-400 text-sm font-mono tracking-widest">SYSTEM LOGS / PROJECTS</span>
            <div className="h-px w-12 bg-cyan-400"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-white">Architecting </span>
            <span className="text-cyan-400">Intelligence.</span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center">
          <button 
            onClick={() => window.open('https://github.com/Vedant-Git-dev', '_blank')}
            className="px-8 py-4 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-all text-sm font-medium inline-flex items-center gap-2 group cursor-pointer"
          >
            Explore GitHub
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}