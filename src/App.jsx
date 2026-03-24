import { useState, useEffect } from "react";
import { Megaphone, Target, Settings, DollarSign, AlertTriangle, Swords, CheckCircle2, Link as LinkIcon, Sparkles, Loader2, Zap, Search } from "lucide-react";
import "./index.css";

const SECTIONS = [
  {
    id: "positioning",
    label: "Positioning & Messaging",
    icon: <Megaphone size={20} />,
    accent: "#818cf8",
    num: "01",
    prompt: `Analyze this company's website and extract their core positioning and messaging strategy.
Return ONLY raw JSON (no markdown, no backticks):
{
  "headline": "Their main value proposition in one sentence",
  "tagline": "Their actual tagline or slogan if visible",
  "tone": "e.g. authoritative, friendly, technical, aspirational",
  "targetEmotion": "What emotion they're trying to trigger",
  "keyMessages": ["message 1", "message 2", "message 3"],
  "summary": "2-sentence strategic assessment of their positioning"
}`
  },
  {
    id: "audience",
    label: "Target Audience",
    icon: <Target size={20} />,
    accent: "#22d3ee",
    num: "02",
    prompt: `Analyze this company's website and identify their target audience in detail.
Return ONLY raw JSON (no markdown, no backticks):
{
  "primarySegment": "Main customer type",
  "companySize": "e.g. SMBs, Enterprise, Solopreneurs",
  "geography": "Target regions/markets",
  "painPoints": ["pain point 1", "pain point 2", "pain point 3"],
  "buyerPersonas": ["persona 1", "persona 2"],
  "summary": "2-sentence assessment of how well-defined their audience targeting is"
}`
  },
  {
    id: "features",
    label: "Key Features & Offerings",
    icon: <Settings size={20} />,
    accent: "#c084fc",
    num: "03",
    prompt: `Analyze this company's website and list their key product features and offerings.
Return ONLY raw JSON (no markdown, no backticks):
{
  "coreProduct": "What they sell in one line",
  "features": [{"name": "feature name", "description": "what it does"}],
  "uniqueCapabilities": ["capability 1", "capability 2"],
  "integrations": ["integration 1", "integration 2"],
  "summary": "2-sentence assessment of their product depth and differentiation"
}`
  },
  {
    id: "pricing",
    label: "Pricing Signals",
    icon: <DollarSign size={20} />,
    accent: "#34d399",
    num: "04",
    prompt: `Analyze this company's website for any pricing signals, models, or strategies.
Return ONLY raw JSON (no markdown, no backticks):
{
  "model": "e.g. subscription, one-time, freemium, usage-based",
  "transparency": "high/medium/low - how openly they show pricing",
  "signals": ["signal 1", "signal 2", "signal 3"],
  "tiers": ["tier or plan name if visible"],
  "positioning": "budget/mid-market/premium/enterprise",
  "summary": "2-sentence assessment of their pricing strategy and what it tells you"
}`
  },
  {
    id: "weaknesses",
    label: "Weaknesses & Gaps",
    icon: <AlertTriangle size={20} />,
    accent: "#fbbf24",
    num: "05",
    prompt: `Analyze this company's website and identify potential weaknesses, gaps, and vulnerabilities.
Return ONLY raw JSON (no markdown, no backticks):
{
  "productGaps": ["gap 1", "gap 2", "gap 3"],
  "messagingWeaknesses": ["weakness 1", "weakness 2"],
  "audienceGaps": ["underserved segment 1", "underserved segment 2"],
  "redFlags": ["red flag 1", "red flag 2"],
  "summary": "2-sentence assessment of their biggest strategic vulnerability"
}`
  },
  {
    id: "beatthem",
    label: "How to Beat Them",
    icon: <Swords size={20} />,
    accent: "#f87171",
    num: "06",
    prompt: `Based on this company's website, provide a strategic playbook for how a competitor could beat them.
Return ONLY raw JSON (no markdown, no backticks):
{
  "wedgeStrategy": "The single best angle of attack",
  "tactics": [{"tactic": "tactic name", "rationale": "why it works"}],
  "messagingCounterpunch": "How to position against them",
  "quickWins": ["quick win 1", "quick win 2", "quick win 3"],
  "summary": "2-sentence overall battle strategy to win against this competitor"
}`
  }
];

function ChapterSection({ section, data, loading, error, provider }) {
  const { accent, icon, label, num } = section;

  const summaryKey = data ? Object.keys(data).find(k => k.toLowerCase().includes("summary")) : null;
  const summary = data?.[summaryKey];
  const entries = data ? Object.entries(data).filter(([k]) => k !== summaryKey) : [];

  return (
    <section className="chapter" id={section.id}>
      {/* Chapter header */}
      <div className="chapter-header">
        <span className="chapter-num" style={{ color: accent }}>{num}</span>
        <div className="chapter-icon" style={{ color: accent, borderColor: accent + "30", background: accent + "10" }}>
          {icon}
        </div>
        <h2 className="chapter-title">{label}</h2>
        <div className="chapter-status">
          {loading && <span className="status-tag loading-tag"><Loader2 size={12} className="spin-icon" /> Analyzing</span>}
          {data && !loading && (
            <span className="status-tag done-tag" style={{ color: accent, borderColor: accent + "40" }}>
              <CheckCircle2 size={12} /> {provider}
            </span>
          )}
          {error && <span className="status-tag error-tag"><AlertTriangle size={12} /> Failed</span>}
        </div>
      </div>

      <div className="chapter-rule" style={{ background: `linear-gradient(90deg, ${accent}60, transparent)` }}></div>

      {/* Body */}
      <div className="chapter-body">
        {loading && (
          <div className="skeleton-block">
            {[70, 90, 55, 80, 65].map((w, i) => (
              <div key={i} className="skeleton-line" style={{ width: `${w}%`, animationDelay: `${i * 0.12}s` }}></div>
            ))}
          </div>
        )}

        {error && (
          <div className="error-row">
            <AlertTriangle size={16} style={{ color: "#f87171", flexShrink: 0 }} />
            <p>{error}</p>
          </div>
        )}

        {data && !loading && (
          <div className="chapter-content">
            {summary && (
              <blockquote className="chapter-quote" style={{ borderColor: accent }}>
                <div className="quote-mark" style={{ color: accent }}>"</div>
                <p>{summary}</p>
              </blockquote>
            )}

            <div className="facts-grid">
              {entries.map(([key, val]) => {
                const label = key.replace(/([A-Z])/g, " $1").trim();
                const isArray = Array.isArray(val);

                return (
                  <div key={key} className={`fact-block ${isArray ? "fact-block--wide" : ""}`}>
                    <div className="fact-label">{label}</div>
                    {isArray ? (
                      <ul className="fact-list">
                        {val.map((item, i) => (
                          <li key={i} className="fact-item">
                            <span className="fact-bullet" style={{ background: accent }}></span>
                            <span className="fact-text">
                              {typeof item === "object"
                                ? <><strong>{item.name || item.tactic}</strong> — <span className="fact-muted">{item.description || item.rationale}</span></>
                                : item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="fact-value">{val}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function App() {
  const [url, setUrl] = useState("");
  const [provider, setProvider] = useState("auto");
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState({});
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState("idle");
  const [analyzedUrl, setAnalyzedUrl] = useState("");
  const [activeProvider, setActiveProvider] = useState("");
  const [sectionProviders, setSectionProviders] = useState({});
  const [examples, setExamples] = useState(["stripe.com", "linear.app", "notion.so", "vercel.com", "figma.com"]);
  const [examplesLoading, setExamplesLoading] = useState(false);

  // Resilient AI call helper that automatically falls back on errors (like quota or rate-limit)
  async function resilientAiCall(prompt, systemPrompt, preferredProvider, batchFailedProviders = new Set()) {
    const KEY_MAP = {
      gemini: import.meta.env.VITE_GEMINI_API_KEY,
      openai: import.meta.env.VITE_OPENAI_API_KEY,
      claude: import.meta.env.VITE_ANTHROPIC_API_KEY,
    };

    const providers = ["gemini", "openai", "claude"];
    const order = preferredProvider && preferredProvider !== "auto"
      ? [preferredProvider, ...providers.filter(p => p !== preferredProvider)]
      : [...providers].sort(() => Math.random() - 0.5);

    let lastError = null;

    for (const p of order) {
      if (batchFailedProviders && batchFailedProviders.has(p)) continue;
      const key = KEY_MAP[p];
      if (!key) continue;

      try {
        let fetchUrl, headers, body;
        if (p === "openai") {
          fetchUrl = "https://api.openai.com/v1/chat/completions";
          headers = { "Content-Type": "application/json", "Authorization": `Bearer ${key}` };
          body = JSON.stringify({
            model: "gpt-4o",
            response_format: { type: "json_object" },
            messages: [{ role: "system", content: systemPrompt }, { role: "user", content: prompt }]
          });
        } else if (p === "claude") {
          fetchUrl = "https://api.anthropic.com/v1/messages";
          headers = {
            "Content-Type": "application/json",
            "x-api-key": key,
            "anthropic-version": "2023-06-01",
            "anthropic-dangerously-allow-browser": "true"
          };
          body = JSON.stringify({
            model: "claude-3-5-sonnet-20240620",
            max_tokens: 1000,
            system: systemPrompt,
            messages: [{ role: "user", content: prompt }]
          });
        } else {
          fetchUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`;
          headers = { "Content-Type": "application/json" };
          body = JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" }
          });
        }

        const res = await fetch(fetchUrl, { method: "POST", headers, body });
        const data = await res.json();

        if (data.error) {
          const msg = data.error.message || "";
          if (msg.includes("quota") || msg.includes("limit") || res.status === 429) {
            if (batchFailedProviders) batchFailedProviders.add(p);
            lastError = msg;
            continue;
          }
          throw new Error(msg || "API Error");
        }

        let text;
        if (p === "openai") text = data.choices[0].message.content || "{}";
        else if (p === "claude") text = data.content?.find(c => c.type === "text")?.text || "{}";
        else text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

        return { text: text.replace(/```json|```/g, "").trim(), provider: p };
      } catch (e) {
        lastError = e.message;
        if (batchFailedProviders && (e.message.includes("fetch") || e.message.includes("Network"))) {
          batchFailedProviders.add(p);
        }
      }
    }
    throw new Error(lastError || "All AI models failed to respond.");
  }

  // On mount — fetch dynamic AI-suggested examples
  useEffect(() => {
    async function fetchExamples() {
      setExamplesLoading(true);
      try {
        const sys = "You are a helpful assistant that returns only raw JSON.";
        const prompt = `List exactly 6 well-known company websites from 6 DIFFERENT industries (e.g. SaaS, ecommerce, fintech, design, AI, productivity, gaming, health, logistics, media). Return ONLY a raw JSON array of domain strings, no markdown, no explanation. Example format: ["stripe.com","airbnb.com","openai.com","shopify.com","figma.com","notion.so"].`;
        
        const { text } = await resilientAiCall(prompt, sys, provider);
        const parsed = JSON.parse(text);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setExamples(parsed.slice(0, 6));
        }
      } catch (e) {
        console.error("Failed to fetch examples:", e);
      } finally {
        setExamplesLoading(false);
      }
    }
    fetchExamples();
  }, []);

  const completedCount = Object.keys(results).length + Object.keys(errors).length;
  const totalSections = SECTIONS.length;

  async function fetchAndAnalyze() {
    if (!url.trim()) return;

    setResults({});
    setErrors({});
    setSectionProviders({});
    setPhase("analyzing");
    setAnalyzedUrl(url.trim());
    
    // Tracks providers that failed for this specific batch run
    const batchFailedProviders = new Set();

    const systemPrompt = `You are a world-class competitive intelligence analyst. The user will give you a website URL. 
Use your knowledge of the company/website to perform deep competitive analysis. 
If you don't know the specific company, make educated inferences based on the domain name, industry signals, and typical patterns for that type of business.
Always respond with ONLY valid raw JSON — no markdown, no backticks, no explanation.`;

    const promises = SECTIONS.map(async (section) => {
      setLoading(l => ({ ...l, [section.id]: true }));
      try {
        const userPrompt = `Website URL: ${url}\n\n${section.prompt}`;
        const { text, provider: usedProvider } = await resilientAiCall(userPrompt, systemPrompt, provider, batchFailedProviders);
        
        setActiveProvider(usedProvider);
        setSectionProviders(p => ({ ...p, [section.id]: usedProvider }));
        const parsed = JSON.parse(text);
        setResults(r => ({ ...r, [section.id]: parsed }));
      } catch (e) {
        console.error(`Analysis failed for section ${section.id}:`, e);
        setErrors(r => ({ ...r, [section.id]: e.message || "Failed to analyze." }));
      } finally {
        setLoading(l => ({ ...l, [section.id]: false }));
      }
    });

    await Promise.all(promises);
    setPhase("done");
  }

  const isRunning = phase === "analyzing";
  const progress = totalSections > 0 ? (completedCount / totalSections) * 100 : 0;

  return (
    <div className="app">
      {/* Background */}
      <div className="bg-noise"></div>
      <div className="bg-orb bg-orb-1"></div>
      <div className="bg-orb bg-orb-2"></div>

      {/* Sticky nav */}
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="brand">
            <div className="brand-mark"><Zap size={14} /></div>
            <span className="brand-text">findthekryptonite</span>
          </div>
          {phase !== "idle" && (
            <div className="nav-progress">
              <div className="nav-progress-bar" style={{ width: `${progress}%` }}></div>
            </div>
          )}
          <span className="brand-tag">AI Intelligence</span>
        </div>
      </nav>

      {/* Page */}
      <main className="page">
        {/* Hero */}
        <div className="hero">
          <div className="hero-eyebrow">
            <span className="eyebrow-pip"></span>
            Competitive Intelligence · Real-time AI Analysis
          </div>
          <h1 className="hero-h1">
            Know your rivals.<br />
            <span className="gradient-text">Dominate the market.</span>
          </h1>
          <p className="hero-p">Enter any competitor's URL and receive a full intelligence brief — positioning, pricing, weaknesses, and a strategic playbook to beat them.</p>
        </div>

        {/* Search */}
        <div className="search-box">
          <div className="search-fields">
            <div className="field-wrap">
              <LinkIcon size={16} className="field-icon" />
              <input
                className="field-input"
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="competitor.com"
                onKeyDown={e => e.key === "Enter" && !isRunning && fetchAndAnalyze()}
              />
            </div>

            <select className="field-select" value={provider} onChange={e => setProvider(e.target.value)} disabled={isRunning}>
              <option value="auto">⚡ Auto</option>
              <option value="gemini">Gemini</option>
              <option value="openai">ChatGPT</option>
              <option value="claude">Claude</option>
            </select>

            <button className="run-btn" onClick={fetchAndAnalyze} disabled={!url.trim() || isRunning}>
              {isRunning
                ? <><Loader2 size={16} className="spin-icon" /> Analyzing…</>
                : <><Search size={16} /> Generate Brief</>}
            </button>
          </div>

          {/* Progress */}
          {isRunning && (
            <div className="search-progress">
              <div className="search-progress-inner" style={{ width: `${progress}%` }}></div>
            </div>
          )}

          {/* Examples */}
          {phase === "idle" && (
            <div className="examples">
              <span className="examples-prefix">{examplesLoading ? "Fetching ideas…" : "Try →"}</span>
              {examplesLoading
                ? [1,2,3,4,5].map(i => <span key={i} className="example-tag example-tag--shimmer"></span>)
                : examples.map(ex => (
                    <button key={ex} onClick={() => setUrl(ex)} className="example-tag">{ex}</button>
                  ))
              }
            </div>
          )}
        </div>

        {/* Brief */}
        {phase !== "idle" && (
          <div className="brief fade-in-up">
            {/* Brief header */}
            <div className="brief-header">
              <div className="brief-meta">
                <span className="brief-label">Intelligence Brief</span>
                <span className="brief-sep">·</span>
                <span className="brief-url">{analyzedUrl}</span>
                {activeProvider && (
                  <><span className="brief-sep">·</span><span className="brief-provider">via {activeProvider}</span></>
                )}
              </div>
              <div className="brief-progress-text">
                {isRunning ? `${completedCount} of ${totalSections} sections complete` : "Analysis complete"}
              </div>
            </div>

            {/* Chapters */}
            <div className="chapters">
              {SECTIONS.map((s, i) => (
                <ChapterSection
                  key={s.id}
                  section={s}
                  data={results[s.id]}
                  loading={!!loading[s.id]}
                  error={errors[s.id]}
                  provider={sectionProviders[s.id]}
                  idx={i}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        findthekryptonite · AI-powered competitive intelligence &nbsp;·&nbsp; Results are AI-generated estimates
      </footer>
    </div>
  );
}
