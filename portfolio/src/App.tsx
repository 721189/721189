import React, { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Cpu, Orbit, Menu, X, Activity,
  Layers3, Radio, Globe2, Workflow, Database, ShieldCheck, Code2,
  MessageSquare, CheckCircle2, Mail, Award
} from "lucide-react";
import "./business.css";

const HeroScene = lazy(() => import("./HeroScene"));

const projects = [
  { n:"01", name:"Synapse Memory", type:"AI INFRASTRUCTURE", desc:"Open-source memory infrastructure for AI applications, combining hybrid retrieval, token-aware context selection, tenant isolation and developer observability.", stack:["Python","FastAPI","PostgreSQL","pgvector"], url:"https://github.com/721189/Synapse-Memory", accent:"cyan", status:"OPEN SOURCE" },
  { n:"02", name:"Market Metrics", type:"RESEARCH AUTOMATION", desc:"An evidence-first market research workflow that separates source discovery, model reasoning, claim verification and deterministic calculations.", stack:["TypeScript","AI workflows","Research","APIs"], url:"https://github.com/721189/Market-Metrics", accent:"amber", status:"INDEPENDENT BUILD" },
  { n:"03", name:"SWARMOS", type:"AUTONOMOUS SYSTEMS", desc:"A research-oriented swarm orchestration framework exploring decentralized coordination, anomaly-aware validation, failure injection and recovery.", stack:["Multi-agent systems","Python","Simulation","Reliability"], url:"https://github.com/721189/SWARMOS", accent:"violet", status:"RESEARCH BUILD" },
  { n:"04", name:"OmniApply Agent", type:"AGENTIC WORKFLOWS", desc:"An AI-assisted workflow for organizing job research and preparing application materials from a candidate's technical footprint.", stack:["AI agents","Automation","Full-stack"], url:"https://github.com/721189/OmniApply-Agent", accent:"pink", status:"PROTOTYPE" },
  { n:"05", name:"AetherLab", type:"ENVIRONMENTAL INTELLIGENCE", desc:"An environmental intelligence platform connecting satellite, weather and reanalysis data with evidence-grounded analysis workflows.", stack:["Python","Geospatial data","AI workflows","Data pipelines"], url:"https://github.com/721189/AetherLab", accent:"green", status:"INDEPENDENT BUILD" }
];

const services = [
  { icon:Cpu, number:"01", title:"AI features & agent workflows", description:"Integrate model APIs into real product flows: retrieval and RAG, tool calling, structured outputs, evaluation and workflow automation.", tags:["LLM integrations","RAG","Agents"] },
  { icon:Code2, number:"02", title:"Full-stack product development", description:"Build and extend user-facing applications, API endpoints and database-backed features that fit an existing product and codebase.", tags:["React","TypeScript","Node.js"] },
  { icon:Database, number:"03", title:"Backend & data integrations", description:"Connect third-party services, design API contracts, implement ingestion workflows and work with relational stores and background jobs.", tags:["Python","FastAPI","PostgreSQL"] },
  { icon:ShieldCheck, number:"04", title:"Testing & engineering handoff", description:"Investigate defects, add regression coverage, improve observability and leave behind clear setup notes and implementation documentation.", tags:["Testing","Reliability","Deployment"] },
  { icon:Globe2, number:"05", title:"Business websites & landing pages", description:"Create responsive, fast websites for consultants, coaching businesses, shops and service providers, with clear calls to action and straightforward content management needs.", tags:["Responsive design","SEO foundations","Lead generation"] },
  { icon:Database, number:"06", title:"Business dashboards & internal tools", description:"Turn repetitive spreadsheet or admin workflows into focused web tools with forms, dashboards, database-backed records and role-appropriate access.", tags:["Dashboards","CRUD workflows","SQL"] }
];

const workflow = [
  ["01","Define the task","Agree on the problem, existing stack, constraints and acceptance criteria before implementation."],
  ["02","Scope the milestone","Break the work into deliverables, dependencies and a clear review point."],
  ["03","Build and verify","Implement in the existing workflow, share progress and test the important paths."],
  ["04","Handoff cleanly","Deliver code, setup notes and known limitations so the team can maintain the result."]
];

function App() {
  const [menu,setMenu]=useState(false);
  const [heroReady,setHeroReady]=useState(false);
  useEffect(()=>{
    const timer=window.setTimeout(()=>setHeroReady(true),180);
    return ()=>window.clearTimeout(timer);
  },[]);
  useEffect(()=>{
    if(!menu) return;
    document.querySelector<HTMLAnchorElement>("#primary-navigation a")?.focus();
    const handleKeyDown=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){
        setMenu(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown",handleKeyDown);
    return ()=>window.removeEventListener("keydown",handleKeyDown);
  },[menu]);
  const reduce=useReducedMotion();
  const reveal={hidden:{opacity:0,y:24},show:{opacity:1,y:0,transition:{duration:0.65}}};
  const close=()=>setMenu(false);
  const contactUrl="https://www.linkedin.com/in/shivam-singh360";
  return <div className="app-shell">
    <div className="noise"/>
    <header className="topbar">
      <a className="brand" href="#home" onClick={close}><span className="brand-mark" aria-hidden="true">S<span>.</span></span><span className="brand-name">Shivam Singh</span></a>
      <nav id="primary-navigation" className={menu?"nav-links open":"nav-links"} aria-label="Main navigation">
        { [["Services","#services"],["Work","#projects"],["Synapse","#synapse-case-study"],["Swarm research","#swarm-research"],["Recognition","#achievements"],["About","#about"],["Contact","#contact"]].map(([label,href])=><a key={href} href={href} onClick={close}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">DISCUSS A PROJECT <ArrowUpRight size={14}/></a>
      <button id="menu-toggle" type="button" className="menu-toggle" aria-label={menu?"Close navigation":"Open navigation"} aria-controls="primary-navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial={reduce?false:"hidden"} animate="show" variants={reveal} className="eyebrow"><span className="pulse-dot"/> REMOTE ENGINEERING SUPPORT <span className="eyebrow-line"/></motion.div>
          <motion.h1 initial={reduce?false:"hidden"} animate="show" variants={{hidden:{opacity:0,y:35},show:{opacity:1,y:0,transition:{duration:reduce?0:0.8,delay:reduce?0:0.08}}}}>
            AI-powered<br/>products and<br/><em>reliable systems</em><span className="period">.</span>
          </motion.h1>
          <motion.p className="hero-description" initial={reduce?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:reduce?0:0.28,duration:reduce?0:0.7}}>
            I build practical digital products for two kinds of clients: software teams that need dependable engineering capacity, and businesses that need a stronger website, workflow or internal tool.
          </motion.p>
          <motion.div className="hero-actions" initial={reduce?false:{opacity:0}} animate={{opacity:1}} transition={{delay:reduce?0:0.5,duration:reduce?0:0.35}}>
            <a className="button-primary" href="#contact">DISCUSS A PROJECT <ArrowUpRight size={16}/></a>
            <a className="button-quiet" href="#projects"><Code2 size={16}/> VIEW ENGINEERING WORK</a>
          </motion.div>
          <div className="hero-meta"><span><span className="tiny-dot"/> IIT MADRAS · BS DATA SCIENCE</span><span>REMOTE · INDIA</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-label top"><span>FIG 01 / SYSTEM CORE</span><span>ANIMATED MODEL</span></div>
          {heroReady ? <Suspense fallback={<div className="scene scene-fallback" aria-label="Loading animated system model" />}><HeroScene/></Suspense> : <div className="scene scene-fallback" aria-label="Animated system model loading" />}
          <div className="visual-coordinates">AI ENGINEERING / 001<br/>FULL-STACK SYSTEMS</div>
          <div className="orbit-tag tag-one"><Cpu size={13}/> AI SYSTEMS</div>
          <div className="orbit-tag tag-two"><Orbit size={13}/> PRODUCT ENGINEERING</div>
        </div>
        <a className="scroll-cue" href="#services"><span>EXPLORE HOW I CAN HELP</span><ArrowDown size={14}/></a>
      </section>

      <section className="ticker" aria-label="Engineering capabilities"><div className="ticker-track">
        {Array.from({length:2}).flatMap((_,i)=>["AI PRODUCT INTEGRATIONS","FULL-STACK DEVELOPMENT","BACKEND APIS","DATA WORKFLOWS","TESTING & RELIABILITY","AGENCY DELIVERY SUPPORT"].map((item,j)=><span key={i+"-"+j}>{item}<i>✳</i></span>))}
      </div></section>

      <section className="section-wrap service-section" id="services">
        <div className="section-kicker"><span>01 / ENGINEERING SUPPORT</span><span>WAYS TO COLLABORATE</span></div>
        <div className="service-heading">
          <div><p className="eyebrow">PRACTICAL, SCOPED DELIVERY</p><h2>Build what your<br/><em>next stage needs.</em></h2></div>
          <p className="service-intro">From a scoped feature inside an existing product to a new business website or workflow tool, every engagement starts with a clear outcome, scope and review point.</p>
        </div>
        <div className="service-grid">{services.map((service,index)=><motion.article className="service-card" key={service.number} initial={reduce?false:"hidden"} whileInView="show" viewport={{once:true,amount:0.18}} variants={{hidden:{opacity:0,y:22},show:{opacity:1,y:0,transition:{duration:0.45,delay:index*0.06}}}}>
          <div className="service-card-top"><service.icon size={20}/><span>{service.number}</span></div>
          <h3>{service.title}</h3><p>{service.description}</p>
          <div className="chips">{service.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
        </motion.article>)}</div>
        <div className="fit-strip"><span>GOOD FIT FOR</span><p>Agency overflow <b>·</b> Product features <b>·</b> AI integrations <b>·</b> Business websites <b>·</b> Landing pages <b>·</b> Dashboards & internal tools</p></div>
      </section>

      <section className="section-wrap about-section" id="about">
        <div className="section-kicker"><span>02 / THE ENGINEER</span><span>ABOUT</span></div>
        <div className="about-grid">
          <motion.div className="about-heading" initial={reduce?false:"hidden"} whileInView="show" viewport={{once:true,amount:0.25}} variants={reveal}><h2>From system design<br/>to <em>working software.</em></h2></motion.div>
          <motion.div className="about-copy" initial={reduce?false:"hidden"} whileInView="show" viewport={{once:true,amount:0.25}} variants={reveal}>
            <p className="lead">I’m an independent engineering contributor and an IIT Madras BS student focused on AI engineering and full-stack systems.</p>
            <p>I build across AI infrastructure, agentic workflows, data-intensive applications and autonomous systems. I enjoy the complete engineering loop: understanding a requirement, designing the implementation, testing important failure paths and documenting what ships.</p>
            <p>For software teams, I take on clearly scoped implementation work that fits an existing codebase and review process. For business owners, I focus on practical websites and tools that solve a defined customer or operational problem. I work remotely from India and agree on deliverables before starting.</p>
            <a className="text-link" href="https://github.com/721189?tab=repositories" target="_blank" rel="noreferrer">INSPECT THE CODE <ArrowUpRight size={15}/></a>
          </motion.div>
        </div>
        <div className="proof-grid">
          <div><span className="proof-icon"><Layers3 size={18}/></span><strong>End-to-end</strong><small>Architecture, implementation and deployment workflows</small></div>
          <div><span className="proof-icon"><CheckCircle2 size={18}/></span><strong>Test-minded</strong><small>Regression checks, failure paths and verifiable changes</small></div>
          <div><span className="proof-icon"><Workflow size={18}/></span><strong>Integration-focused</strong><small>APIs, data flows and AI capabilities inside products</small></div>
          <div><span className="proof-icon"><Globe2 size={18}/></span><strong>Remote-ready</strong><small>Milestone-based work and clear written handoffs</small></div>
        </div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <div className="section-kicker"><span>03 / SELECTED BUILDS</span><span>PUBLIC ENGINEERING WORK</span></div>
        <div className="section-heading"><h2>Work you can<br/><em>inspect for yourself.</em></h2><p>Independent builds and research prototypes. Open the repositories to review implementation details, architecture and project history.</p></div>
        <div className="project-list">{projects.map((project,index)=><motion.a href={project.url} target="_blank" rel="noreferrer" className={"project-card "+project.accent} key={project.n} initial={reduce?false:"hidden"} whileInView="show" viewport={{once:true,amount:0.12}} variants={{hidden:{opacity:0,y:28},show:{opacity:1,y:0,transition:{duration:0.5,delay:index*0.045}}}}>
          <div className="project-number">{project.n}</div>
          <div className="project-main"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.desc}</p><div className="chips">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div></div>
          <div className="project-side"><span className="project-status">{project.status}</span><span className="project-arrow" aria-label={"View "+project.name+" repository"}><ArrowUpRight size={19}/></span></div>
        </motion.a>)}</div>
        <div className="project-footnote"><span>01 / CODE & IMPLEMENTATION</span><a href="https://pypi.org/project/synapse-memory-engine/" target="_blank" rel="noreferrer">SYNAPSE MEMORY PYPI PACKAGE <ArrowUpRight size={14}/></a></div>
        <article className="case-study" id="synapse-case-study">
          <div className="case-study-header">
            <div>
              <p className="eyebrow">FEATURED CASE STUDY / 01</p>
              <h3>Giving AI applications <em>a memory layer.</em></h3>
            </div>
            <span className="case-study-status">OPEN-SOURCE · PYPI v1.5.2</span>
          </div>
          <div className="case-study-grid">
            <div className="case-study-story">
              <div className="case-study-block">
                <span className="case-study-label">THE PROBLEM</span>
                <p>LLM requests are stateless. Product teams that need continuity have to build their own memory pipeline, decide what context is relevant, fit it into a limited token window, and keep data separated across users or tenants.</p>
              </div>
              <div className="case-study-block">
                <span className="case-study-label">THE ENGINEERING APPROACH</span>
                <p>I built Synapse Memory as a self-hostable memory service with a Python SDK and FastAPI engine, a Node gateway and React dashboard, plus PostgreSQL/pgvector storage for production-shaped deployments.</p>
                <ul>
                  <li><strong>Hybrid retrieval:</strong> PostgreSQL full-text/BM25 and pgvector HNSW results fused with Reciprocal Rank Fusion.</li>
                  <li><strong>Context selection:</strong> 0/1 Knapsack dynamic programming packs relevant memories within a token budget, with a bounded greedy fallback.</li>
                  <li><strong>Memory lifecycle:</strong> temporal decay, feedback-adjusted confidence and two-stage duplicate detection.</li>
                  <li><strong>Tenant boundaries:</strong> PostgreSQL row-level security plus explicit tenant predicates and scoped API keys.</li>
                  <li><strong>Operational controls:</strong> health/readiness probes, Prometheus metrics, rate limiting, migrations and backup/recovery guidance.</li>
                </ul>
              </div>
              <div className="case-study-block case-study-caveat">
                <span className="case-study-label">SECURITY & DEPLOYMENT BOUNDARIES</span>
                <p>Encrypted memory content has a plaintext search projection to support lexical retrieval; database and backup access controls remain important. The repository also identifies workload-specific production validation, independent security review and customer usage as outstanding. This is an actively developed open-source project, not a claim of independently certified production readiness.</p>
              </div>
            </div>
            <aside className="case-study-aside">
              <div className="case-study-fact"><span>CORE STACK</span><strong>Python · FastAPI · PostgreSQL · pgvector</strong></div>
              <div className="case-study-fact"><span>INTEGRATION SURFACES</span><strong>Python SDK · HTTP API · LangChain · LlamaIndex · MCP</strong></div>
              <div className="case-study-fact"><span>RELEASE EVIDENCE</span><strong>PyPI v1.5.2 · 7 Dec 2026</strong></div>
              <div className="case-study-fact"><span>REGISTRY ID</span><strong>io.github.721189/synapse-memory</strong></div>
              <div className="case-study-links">
                <a href="https://github.com/721189/Synapse-Memory" target="_blank" rel="noreferrer">INSPECT SOURCE <ArrowUpRight size={14}/></a>
                <a href="https://pypi.org/project/synapse-memory-engine/" target="_blank" rel="noreferrer">PYPI PACKAGE <ArrowUpRight size={14}/></a>
                <a href="https://github.com/721189/Synapse-Memory/blob/main/docs/quickstart.md" target="_blank" rel="noreferrer">QUICKSTART & DOCS <ArrowUpRight size={14}/></a>
                <a href="https://mcprush.com/721189/synapse-memory-mcp" target="_blank" rel="noreferrer">MCPRUSH LISTING <ArrowUpRight size={14}/></a>
              </div>
            </aside>
          </div>
        </article>
        <article className="case-study swarm-case-study" id="swarm-research">
          <div className="case-study-header">
            <div>
              <p className="eyebrow">FEATURED RESEARCH / 02 · TWO RELATED TRACKS</p>
              <h3>Building <em>resilient intelligence</em> for robot swarms.</h3>
            </div>
            <span className="case-study-status">MULTI-AGENT SYSTEMS · SIMULATION RESEARCH</span>
          </div>
          <div className="swarm-research-intro">
            <p>Two complementary research efforts explore a shared challenge: how decentralized robot teams coordinate when communication is constrained, agents fail, or participants behave adversarially. They are separate implementations and research tracks—not one merged codebase or a single combined experiment.</p>
          </div>
          <div className="swarm-track-grid">
            <section className="swarm-track">
              <div className="swarm-track-top"><span>TRACK A / SWARMOS</span><span className="swarm-track-tag">PUBLIC RESEARCH FRAMEWORK</span></div>
              <h4>Physically grounded resilience against anomalous agents.</h4>
              <p className="swarm-track-question">Research question</p>
              <p>Can a decentralized task-allocation system detect coordination messages that violate known physical or mission constraints, and recover tasks when a node is quarantined or disappears?</p>
              <p className="swarm-track-question">Engineering approach</p>
              <ul>
                <li>CBBA-based decentralized task allocation with anomaly-aware bid and telemetry checks.</li>
                <li>A fail-closed safety compiler for mission-manifest bounds and numerical validation.</li>
                <li>Heartbeat-based recovery and task re-auction after agent failure or quarantine.</li>
                <li>Injected packet loss, node failures and adversarial bidding scenarios, with baseline and ablation tooling.</li>
              </ul>
              <div className="swarm-track-links">
                <a href="https://github.com/721189/SWARMOS" target="_blank" rel="noreferrer">SOURCE REPOSITORY <ArrowUpRight size={14}/></a>
                <a href="https://github.com/721189/SWARMOS/blob/main/MANUSCRIPT.md" target="_blank" rel="noreferrer">RESEARCH MANUSCRIPT <ArrowUpRight size={14}/></a>
                <a href="https://github.com/721189/SWARMOS/blob/main/docs/THREAT_MODEL.md" target="_blank" rel="noreferrer">THREAT MODEL <ArrowUpRight size={14}/></a>
              </div>
            </section>
            <section className="swarm-track">
              <div className="swarm-track-top"><span>TRACK B / TDMA-CBAA</span><span className="swarm-track-tag">COMPANION SIMULATION</span></div>
              <h4>Consensus under scheduled, lossy communication.</h4>
              <p className="swarm-track-question">Research question</p>
              <p>What happens to decentralized task allocation when robots share a slotted radio channel, packets can be lost, and agents discard stale beliefs?</p>
              <p className="swarm-track-question">Engineering approach</p>
              <ul>
                <li>Event-driven TDMA scheduling with configurable slot duration and two-stage packet loss.</li>
                <li>Time-stamped belief ledgers with expiry, plus a dynamic TDMA scheduling extension.</li>
                <li>Single-task CBAA allocation, drone-silence detection and task recovery.</li>
                <li>Reproducible benchmark and analysis pipeline, with a Streamlit simulation interface.</li>
              </ul>
              <div className="swarm-track-links">
                <a href="https://swarm-robotics.streamlit.app/" target="_blank" rel="noreferrer">OPEN LIVE SIMULATION <ArrowUpRight size={14}/></a>
              </div>
            </section>
          </div>
          <div className="swarm-research-boundary">
            <span>RESEARCH SCOPE & LIMITATIONS</span>
            <p>Both tracks are simulation and analytical research. The SWARMOS manuscript explicitly treats physical multi-UAV flight tests as future work; the TDMA-CBAA paper describes its radio layer as a communication abstraction rather than a physical-channel model. The manuscripts are research drafts, not claims of peer-reviewed publication or field-proven deployment. Numerical benchmark claims are intentionally omitted here until the experiment specifications, generated reports and manuscript tables are reconciled.</p>
          </div>
          <div className="swarm-research-footer">
            <span>SHARED THEMES / DECENTRALIZATION · COMMUNICATION RESILIENCE · TASK RECOVERY · REPRODUCIBLE SIMULATION</span>
          </div>
        </article>
      </section>

      <section className="section-wrap achievements-section" id="achievements">
        <div className="section-kicker"><span>04 / ECOSYSTEM RECOGNITION</span><span>VERIFIABLE MILESTONES</span></div>
        <div className="section-heading"><h2>Built in public.<br/><em>Recognised in the ecosystem.</em></h2><p>Independent marketplace discovery, an official registry release and contributor recognition — with links to the original sources.</p></div>
        <div className="achievement-grid">
          <article className="achievement-card featured">
            <div className="achievement-top"><span className="achievement-icon"><Award size={19}/></span><span className="achievement-kind">MARKETPLACE LISTING</span><span className="achievement-grade">GRADE A</span></div>
            <p className="achievement-source">MCPRUSH · INDEPENDENTLY DISCOVERED</p>
            <h3>Synapse Memory MCP</h3>
            <p className="achievement-description">MCPRush added the Synapse Memory MCP listing after discovering the published PyPI package. The listing is free and currently unclaimed; publisher ownership has not been claimed.</p>
            <div className="achievement-stats">
              <div><strong>97/100</strong><span>TRUST SCORE</span></div>
              <div><strong>3,318</strong><span>DOWNLOADS SHOWN</span></div>
              <div><strong>357</strong><span>DOWNLOADS / 30D</span></div>
            </div>
            <p className="achievement-footnote">Marketplace snapshot: 12 Dec 2026. Metrics can change; shown as captured.</p>
            <a className="achievement-link" href="https://mcprush.com/721189/synapse-memory-mcp" target="_blank" rel="noreferrer">VIEW MCPRUSH LISTING <ArrowUpRight size={15}/></a>
          </article>
          <article className="achievement-card">
            <div className="achievement-top"><span className="achievement-icon"><Globe2 size={19}/></span><span className="achievement-kind">OFFICIAL ECOSYSTEM PUBLICATION</span></div>
            <p className="achievement-source">MODEL CONTEXT PROTOCOL</p>
            <h3>Published to the official MCP Registry</h3>
            <p className="achievement-description">Synapse Memory MCP v1.5.2 was published through the repository's release workflow, with package verification and registry publication.</p>
            <div className="achievement-detail"><strong>v1.5.2</strong><span>7 DEC 2026</span><span>Apache-2.0</span></div>
            <a className="achievement-link" href="https://github.com/721189/Synapse-Memory" target="_blank" rel="noreferrer">VIEW RELEASE & REPOSITORY <ArrowUpRight size={15}/></a>
          </article>
          <article className="achievement-card">
            <div className="achievement-top"><span className="achievement-icon"><Award size={19}/></span><span className="achievement-kind">CONTRIBUTOR RECOGNITION</span></div>
            <p className="achievement-source">XERJ CORPUS HUB</p>
            <h3>Listed as a contributor</h3>
            <p className="achievement-description">Contributor recognition linked from the Synapse Memory project. See the public contributor profile for the source record.</p>
            <a className="achievement-link" href="https://hub.xerj.org/contributors/721189" target="_blank" rel="noreferrer">VIEW CONTRIBUTOR PROFILE <ArrowUpRight size={15}/></a>
          </article>
        </div>
      </section>

      <section className="section-wrap process-section" id="process">
        <div className="section-kicker"><span>05 / DELIVERY APPROACH</span><span>HOW WORK GETS DONE</span></div>
        <div className="process-heading"><h2>Clear scope.<br/><em>Clean handoff.</em></h2><p>A straightforward collaboration model that protects the team’s time and keeps progress reviewable.</p></div>
        <div className="process-grid">{workflow.map(([number,title,description])=><article className="process-step" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        <div className="paid-pilot"><div><MessageSquare size={19}/><strong>Start with a paid, well-defined milestone.</strong></div><p>Share the requirement, current stack, constraints and expected outcome. We can confirm fit and scope before any implementation begins.</p></div>
      </section>

      <section className="section-wrap research-section" id="research">
        <div className="section-kicker"><span>06 / TECHNICAL INTERESTS</span><span>RESEARCH FRONTIER</span></div>
        <div className="research-grid">
          <div><h2>Systems at the<br/><em>edge of autonomy.</em></h2><p className="research-intro">Alongside product engineering, I explore how intelligent systems coordinate, make decisions and remain dependable when the environment is uncertain.</p></div>
          <div className="research-items">{[
            [Radio,"01","Communication-constrained swarms","Local coordination, packet loss, TDMA and multi-hop networks."],
            [Activity,"02","Fault tolerance & resilience","Failure injection, recovery, reliability metrics and robust autonomy."],
            [Layers3,"03","Reliable AI infrastructure","Retrieval quality, evaluation, observability and trustworthy agents."],
            [Globe2,"04","Environmental intelligence","Geospatial data, remote sensing and evidence-grounded analysis."]
          ].map(([Icon,number,title,description]:any)=><div className="research-item" key={number}><Icon size={19}/><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={15}/></div>)}</div>
        </div>
      </section>

      <section className="section-wrap toolkit-section">
        <div className="section-kicker"><span>07 / THE TOOLBOX</span><span>TECHNICAL PRACTICE</span></div>
        <div className="toolkit-grid"><h2>Tools are the<br/><em>means, not the goal.</em></h2><div className="tool-groups">
          <div><span>LANGUAGES</span><p>Python <b>/</b> TypeScript <b>/</b> JavaScript <b>/</b> SQL <b>/</b> C++</p></div>
          <div><span>APPLICATIONS</span><p>React <b>/</b> Next.js <b>/</b> FastAPI <b>/</b> Node.js</p></div>
          <div><span>DATA & INFRASTRUCTURE</span><p>PostgreSQL <b>/</b> Redis <b>/</b> Docker <b>/</b> Git</p></div>
          <div><span>FOCUS AREAS</span><p>RAG <b>/</b> AI agents <b>/</b> Distributed systems <b>/</b> Robotics</p></div>
        </div></div>
      </section>

      <section className="contact-section" id="contact"><div className="contact-orb"/><div className="section-wrap contact-inner">
        <div className="section-kicker"><span>08 / START A CONVERSATION</span><span>REMOTE COLLABORATION</span></div>
        <p className="eyebrow">NEED AN EXTRA ENGINEERING HAND?</p>
        <h2>Let’s move your<br/><em>next deliverable.</em></h2>
        <p className="contact-copy">Whether you’re an agency with a development backlog or a business owner planning a website or workflow tool, share the goal, timeline and any existing materials. I’ll review the requirements and reply with a realistic scope and next step.</p>
        <div className="contact-actions"><a className="button-primary" href="mailto:shivamsingh.tech3@gmail.com?subject=Project%20Enquiry">EMAIL ME <Mail size={16}/></a><a className="button-quiet" href={contactUrl} target="_blank" rel="noreferrer">MESSAGE ON LINKEDIN <ArrowUpRight size={16}/></a><a className="button-quiet" href="https://github.com/721189" target="_blank" rel="noreferrer"><Github size={16}/> REVIEW GITHUB</a></div>
        <p className="contact-note">Email: <a href="mailto:shivamsingh.tech3@gmail.com">shivamsingh.tech3@gmail.com</a></p>
        <p className="contact-note">For agencies and product teams: scoped engineering support. For businesses: websites, landing pages and focused internal tools. No inflated promises — scope, timeline and deliverables are agreed before work begins.</p>
      </div></section>
    </main>

    <footer className="footer section-wrap">
      <a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SHIVAM SINGH</span></a>
      <span>ENGINEERED WITH CURIOSITY. DELIVERED WITH CARE.</span>
      <a href="#home">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} SHIVAM SINGH</small>
    </footer>
  </div>;
}

export default App;
