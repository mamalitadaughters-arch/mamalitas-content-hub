import { useState, useEffect, useRef } from "react";

const C = {
  cream: "#FDF6EE", blush: "#F2C4B0", rose: "#C97B6B", mauve: "#8B4F5E",
  plum: "#4A2535", gold: "#C9A84C", sage: "#7A9E7E", warm: "#FFFAF5",
  mist: "#F7F0E8",
};

const BRAND_SYSTEM = `You are the content writer for Simply Mama Lita's — a faith-based digital lifestyle brand for Christian mothers. 

BRAND VOICE: Warm, honest, relatable, grace-filled, never preachy, never perfect. Celebrates the messy reality of motherhood while pointing to God's grace as the anchor. Fun and real, not corporate or stiff.

TARGET AUDIENCE: Christian moms (Filipino moms, single moms, all moms) navigating the mental load of modern motherhood — multitasking, mom-brain, laundry that smells like regret, stretching the budget, raising kids with faith.

BRAND PILLARS: Mindful living · Faith & grace · Family finances · Mom life · Intentional motherhood

TONE RULES:
- Speak like a wise, warm older sister or mama figure
- Use "mama" and "sis" naturally
- Scripture references should feel organic, not forced
- Humor is welcome — relatable, self-aware mom humor
- Always end with encouragement or a call to action
- Hashtags should include: #MamaLitas #SimplyMamaLitas #ChristianMom #Proverbs31Woman #MomLife #MindfulMom #FilipinoMom`;

const CONTENT_TYPES = [
  { id: "instagram", label: "Instagram Post", icon: "📸", color: C.rose },
  { id: "facebook", label: "Facebook Post", icon: "💙", color: "#1877F2" },
  { id: "blog", label: "Blog Post", icon: "📝", color: C.sage },
  { id: "devotional", label: "Devotional", icon: "🙏", color: C.mauve },
  { id: "product", label: "Product Description", icon: "🛒", color: C.gold },
  { id: "caption", label: "Reel Caption", icon: "🎬", color: C.plum },
];

const TOPICS = {
  instagram: ["Mom guilt & grace", "Budget tips for moms", "Faith in the chaos", "Self-care without guilt", "Raising kids with faith", "Meal planning on a budget", "Mom-brain is real", "Finding joy in the mundane"],
  facebook: ["Community question for moms", "Share a parenting win", "Faith encouragement", "Budget hack of the week", "Mindful living tip", "Mom confession", "Prayer request post", "Weekly gratitude"],
  blog: ["How to budget as a Christian mom", "Finding God in the chaos of motherhood", "10 mindful habits for tired moms", "Proverbs 31 woman in 2026", "How to manage mom guilt", "Faith-based financial stewardship", "Simple self-care for moms"],
  devotional: ["Grace for the overwhelmed mama", "God meets you in the laundry room", "When you feel like you're failing", "Trusting God with your finances", "Sabbath rest for busy moms", "Praying through mom anxiety"],
  product: ["Mom devotional journal", "Family budget planner", "Mindful mom gratitude journal", "Faith & finances workbook", "30-day prayer journal", "Meal planning notepad"],
  caption: ["POV: Mom finally has a plan", "Day in the life of a Christian mom", "Budget tip that changed everything", "Mom win of the week", "Faith over fear moment", "Behind the scenes of mom life"],
};

function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }

function Card({ children, style = {} }) {
  return <div style={{ background: C.warm, borderRadius: 18, padding: "20px 22px", boxShadow: "0 2px 20px rgba(74,37,53,0.07)", border: "1px solid rgba(201,168,76,0.15)", ...style }}>{children}</div>;
}

function Btn({ children, onClick, style = {}, disabled = false, variant = "primary" }) {
  const base = {
    border: "none", borderRadius: 50, padding: "10px 22px", fontSize: 13,
    fontFamily: "'Lato', sans-serif", fontWeight: 700, cursor: disabled ? "not-allowed" : "pointer",
    letterSpacing: "0.04em", transition: "all 0.2s", opacity: disabled ? 0.5 : 1,
  };
  const variants = {
    primary: { background: `linear-gradient(135deg, ${C.rose}, ${C.mauve})`, color: "#fff" },
    gold: { background: `linear-gradient(135deg, ${C.gold}, #b8902a)`, color: C.plum },
    ghost: { background: "transparent", color: C.mauve, border: `1.5px solid ${C.mauve}` },
    sage: { background: C.sage, color: "#fff" },
    danger: { background: "#fee", color: "#c00", border: "1px solid #fcc" },
  };
  return <button onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant], ...style }}>{children}</button>;
}

function Tag({ children, color = C.rose }) {
  return <span style={{ background: color + "22", color, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 50, letterSpacing: "0.06em", fontFamily: "'Lato', sans-serif" }}>{children}</span>;
}

// ── CREATE TAB ──
function CreateTab({ onSaveDraft }) {
  const [mode, setMode] = useState("write"); // write | improve
  const [contentType, setContentType] = useState("instagram");
  const [topic, setTopic] = useState("");
  const [customTopic, setCustomTopic] = useState("");
  const [tone, setTone] = useState("warm");
  const [draftInput, setDraftInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const outputRef = useRef(null);

  const tones = [
    { id: "warm", label: "Warm & encouraging 🌸" },
    { id: "fun", label: "Fun & relatable 😄" },
    { id: "devotional", label: "Soft & devotional 🙏" },
    { id: "bold", label: "Bold & motivating 💪" },
  ];

  async function generate() {
    setLoading(true); setOutput("");
    const ct = CONTENT_TYPES.find(c => c.id === contentType);
    const topicFinal = customTopic || topic;

    let prompt = "";
    if (mode === "write") {
      prompt = `Write a ${ct.label} for Simply Mama Lita's about: "${topicFinal}". 
Tone: ${tones.find(t => t.id === tone)?.label}.
${contentType === "instagram" || contentType === "caption" ? "Include 8-10 relevant hashtags at the end." : ""}
${contentType === "blog" ? "Write a full blog post with an intro, 3-4 sections with subheadings, and a conclusion. Aim for 500-700 words." : ""}
${contentType === "devotional" ? "Include a scripture reference, a personal reflection, and a closing prayer or action step." : ""}
${contentType === "product" ? "Write a compelling product description with a headline, 3-4 benefit bullets, and a call to action." : ""}
Make it feel authentically Mama Lita's — real, warm, faith-rooted, and relatable.`;
    } else {
      prompt = `Here is a draft for a ${ct.label} for Simply Mama Lita's:

"${draftInput}"

Please improve this draft to better match the Simply Mama Lita's brand voice — warm, faith-rooted, relatable, and encouraging. Keep the core message but make it shine. ${contentType === "instagram" || contentType === "caption" ? "Add or improve hashtags." : ""}`;
    }

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          system: BRAND_SYSTEM,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      setOutput(data.content?.map(c => c.text || "").join("") || "Something went wrong. Please try again.");
    } catch { setOutput("Connection error. Please try again."); }
    setLoading(false);
    setTimeout(() => outputRef.current?.scrollIntoView({ behavior: "smooth" }), 300);
  }

  function copyToClipboard() {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function saveDraft() {
    const ct = CONTENT_TYPES.find(c => c.id === contentType);
    onSaveDraft({
      id: Date.now(),
      type: contentType,
      typeLabel: ct.label,
      typeIcon: ct.icon,
      topic: customTopic || topic,
      content: output,
      createdAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Mode toggle */}
      <Card>
        <div style={{ fontFamily: "'Playfair Display', serif", color: C.plum, fontSize: 15, fontWeight: 700, marginBottom: 12 }}>How would you like to create?</div>
        <div style={{ display: "flex", gap: 10 }}>
          {[{ id: "write", label: "✍️ Write for me", desc: "Give me a topic, I'll write it" }, { id: "improve", label: "✨ Improve my draft", desc: "Paste your draft, I'll enhance it" }].map(m => (
            <button key={m.id} onClick={() => setMode(m.id)} style={{
              flex: 1, border: `2px solid ${mode === m.id ? C.mauve : C.blush}`,
              borderRadius: 14, padding: "12px 10px", cursor: "pointer", textAlign: "center",
              background: mode === m.id ? `${C.mauve}11` : C.cream, transition: "all 0.2s",
            }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: mode === m.id ? C.mauve : C.plum, fontFamily: "'Lato', sans-serif" }}>{m.label}</div>
              <div style={{ fontSize: 11, color: "#aaa", marginTop: 3, fontFamily: "'Lato', sans-serif" }}>{m.desc}</div>
            </button>
          ))}
        </div>
      </Card>

      {/* Content type */}
      <Card>
        <div style={{ fontFamily: "'Playfair Display', serif", color: C.plum, fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Content Type</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {CONTENT_TYPES.map(ct => (
            <button key={ct.id} onClick={() => { setContentType(ct.id); setTopic(""); setCustomTopic(""); }} style={{
              border: `2px solid ${contentType === ct.id ? ct.color : C.blush}`,
              borderRadius: 12, padding: "10px 12px", cursor: "pointer", textAlign: "left",
              background: contentType === ct.id ? ct.color + "15" : C.cream, transition: "all 0.2s",
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <span style={{ fontSize: 18 }}>{ct.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: contentType === ct.id ? ct.color : C.plum, fontFamily: "'Lato', sans-serif" }}>{ct.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Topic or Draft */}
      {mode === "write" ? (
        <Card>
          <div style={{ fontFamily: "'Playfair Display', serif", color: C.plum, fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Choose a Topic</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 14 }}>
            {(TOPICS[contentType] || []).map(t => (
              <button key={t} onClick={() => { setTopic(t); setCustomTopic(""); }} style={{
                background: topic === t ? `${C.mauve}15` : C.cream,
                border: `1.5px solid ${topic === t ? C.mauve : C.blush}`,
                borderRadius: 10, padding: "9px 14px", textAlign: "left", cursor: "pointer",
                fontSize: 13, color: topic === t ? C.mauve : C.plum,
                fontFamily: "'Lato', sans-serif", fontWeight: topic === t ? 700 : 400,
                transition: "all 0.15s",
              }}>{t}</button>
            ))}
          </div>
          <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: "#aaa", marginBottom: 6 }}>Or type your own topic:</div>
          <input value={customTopic} onChange={e => { setCustomTopic(e.target.value); setTopic(""); }}
            placeholder="e.g. How I saved $200 on groceries this month..."
            style={{ width: "100%", border: `1.5px solid ${C.blush}`, borderRadius: 10, padding: "10px 14px", fontFamily: "'Lato', sans-serif", fontSize: 13, color: C.plum, background: C.cream, outline: "none", boxSizing: "border-box" }} />
        </Card>
      ) : (
        <Card>
          <div style={{ fontFamily: "'Playfair Display', serif", color: C.plum, fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Paste Your Draft</div>
          <textarea value={draftInput} onChange={e => setDraftInput(e.target.value)} rows={6}
            placeholder="Paste your draft here and I'll improve it to match the Mama Lita's brand voice..."
            style={{ width: "100%", border: `1.5px solid ${C.blush}`, borderRadius: 12, padding: "12px 14px", fontFamily: "'Lato', sans-serif", fontSize: 13, color: C.plum, background: C.cream, resize: "none", outline: "none", boxSizing: "border-box", lineHeight: 1.6 }} />
        </Card>
      )}

      {/* Tone */}
      <Card>
        <div style={{ fontFamily: "'Playfair Display', serif", color: C.plum, fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Tone</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {tones.map(t => (
            <button key={t.id} onClick={() => setTone(t.id)} style={{
              border: `1.5px solid ${tone === t.id ? C.mauve : C.blush}`,
              borderRadius: 50, padding: "7px 16px", cursor: "pointer",
              background: tone === t.id ? `${C.mauve}15` : C.cream,
              fontSize: 12, fontWeight: tone === t.id ? 700 : 400,
              color: tone === t.id ? C.mauve : C.plum, fontFamily: "'Lato', sans-serif",
              transition: "all 0.15s",
            }}>{t.label}</button>
          ))}
        </div>
      </Card>

      {/* Generate button */}
      <Btn onClick={generate} disabled={loading || (mode === "write" ? (!topic && !customTopic) : !draftInput)}
        style={{ padding: "14px", fontSize: 15, fontFamily: "'Playfair Display', serif", letterSpacing: "0.03em" }}>
        {loading ? "Writing for you..." : mode === "write" ? "✍️ Write My Content" : "✨ Improve My Draft"}
      </Btn>

      {/* Output */}
      {(output || loading) && (
        <Card ref={outputRef} style={{ borderLeft: `4px solid ${C.gold}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontFamily: "'Playfair Display', serif", color: C.mauve, fontSize: 15, fontWeight: 700 }}>
              {CONTENT_TYPES.find(c => c.id === contentType)?.icon} Your Content
            </div>
            {output && (
              <div style={{ display: "flex", gap: 8 }}>
                <Btn onClick={copyToClipboard} variant="ghost" style={{ padding: "6px 14px", fontSize: 12 }}>
                  {copied ? "✓ Copied!" : "📋 Copy"}
                </Btn>
                <Btn onClick={saveDraft} variant="sage" style={{ padding: "6px 14px", fontSize: 12 }}>
                  💾 Save Draft
                </Btn>
              </div>
            )}
          </div>
          {loading
            ? <div style={{ color: "#bbb", fontStyle: "italic", fontFamily: "'Lato', sans-serif", fontSize: 13 }}>Mama Lita's is writing... 🌸</div>
            : <div style={{ color: C.plum, fontSize: 14, lineHeight: 1.75, fontFamily: "'Lato', sans-serif", whiteSpace: "pre-wrap" }}>{output}</div>
          }
        </Card>
      )}
    </div>
  );
}

// ── DRAFTS TAB ──
function DraftsTab({ drafts, onDelete }) {
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState(null);

  const filtered = filter === "all" ? drafts : drafts.filter(d => d.type === filter);

  function copy(id, text) {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Card style={{ background: `linear-gradient(135deg, ${C.plum}, ${C.mauve})` }}>
        <div style={{ color: C.gold, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "'Lato', sans-serif", marginBottom: 4 }}>Simply Mama Lita's</div>
        <div style={{ fontFamily: "'Playfair Display', serif", color: "#fff", fontSize: 22, fontWeight: 700 }}>Saved Drafts</div>
        <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, marginTop: 4, fontFamily: "'Lato', sans-serif" }}>{drafts.length} draft{drafts.length !== 1 ? "s" : ""} saved</div>
      </Card>

      {/* Filter */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => setFilter("all")} style={{ border: `1.5px solid ${filter === "all" ? C.mauve : C.blush}`, borderRadius: 50, padding: "6px 14px", cursor: "pointer", background: filter === "all" ? `${C.mauve}15` : C.cream, fontSize: 12, fontWeight: filter === "all" ? 700 : 400, color: filter === "all" ? C.mauve : C.plum, fontFamily: "'Lato', sans-serif" }}>All</button>
        {CONTENT_TYPES.map(ct => (
          <button key={ct.id} onClick={() => setFilter(ct.id)} style={{ border: `1.5px solid ${filter === ct.id ? ct.color : C.blush}`, borderRadius: 50, padding: "6px 14px", cursor: "pointer", background: filter === ct.id ? ct.color + "15" : C.cream, fontSize: 12, fontWeight: filter === ct.id ? 700 : 400, color: filter === ct.id ? ct.color : C.plum, fontFamily: "'Lato', sans-serif" }}>
            {ct.icon} {ct.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card style={{ textAlign: "center", padding: "40px 20px" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📝</div>
          <div style={{ fontFamily: "'Playfair Display', serif", color: C.plum, fontSize: 16, marginBottom: 6 }}>No drafts yet</div>
          <div style={{ color: "#aaa", fontSize: 13, fontFamily: "'Lato', sans-serif" }}>Create some content and save your drafts here!</div>
        </Card>
      ) : (
        filtered.map(draft => (
          <Card key={draft.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 20 }}>{draft.typeIcon}</span>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", color: C.plum, fontSize: 14, fontWeight: 700 }}>{draft.typeLabel}</div>
                  <div style={{ fontSize: 11, color: "#aaa", fontFamily: "'Lato', sans-serif" }}>{draft.topic} · {draft.createdAt}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Btn onClick={() => copy(draft.id, draft.content)} variant="ghost" style={{ padding: "5px 12px", fontSize: 11 }}>
                  {copied === draft.id ? "✓" : "📋"}
                </Btn>
                <Btn onClick={() => onDelete(draft.id)} variant="danger" style={{ padding: "5px 12px", fontSize: 11 }}>🗑</Btn>
              </div>
            </div>
            <div style={{ background: C.mist, borderRadius: 10, padding: "12px 14px", fontSize: 13, color: C.plum, lineHeight: 1.65, fontFamily: "'Lato', sans-serif", maxHeight: 120, overflow: "hidden", position: "relative" }}>
              {draft.content.slice(0, 300)}{draft.content.length > 300 ? "..." : ""}
            </div>
          </Card>
        ))
      )}
    </div>
  );
}

// ── PLANNER TAB ──
function PlannerTab() {
  const [plan, setPlan] = useState(() => load("ml_content_plan", []));
  const [adding, setAdding] = useState(false);
  const [newItem, setNewItem] = useState({ date: "", type: "instagram", topic: "", status: "planned" });
  useEffect(() => save("ml_content_plan", plan), [plan]);

  const statuses = [
    { id: "planned", label: "Planned", color: C.gold },
    { id: "drafted", label: "Drafted", color: C.sage },
    { id: "posted", label: "Posted ✓", color: "#27ae60" },
  ];

  function addItem() {
    if (!newItem.date || !newItem.topic) return;
    const ct = CONTENT_TYPES.find(c => c.id === newItem.type);
    setPlan(p => [...p, { ...newItem, id: Date.now(), typeIcon: ct.icon, typeLabel: ct.label }]);
    setNewItem({ date: "", type: "instagram", topic: "", status: "planned" });
    setAdding(false);
  }

  function updateStatus(id, status) {
    setPlan(p => p.map(i => i.id === id ? { ...i, status } : i));
  }

  const sorted = [...plan].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Card style={{ background: `linear-gradient(135deg, ${C.sage}, #5A7E5E)` }}>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "'Lato', sans-serif", marginBottom: 4 }}>Simply Mama Lita's</div>
        <div style={{ fontFamily: "'Playfair Display', serif", color: "#fff", fontSize: 22, fontWeight: 700 }}>Content Planner</div>
        <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
          {statuses.map(s => (
            <div key={s.id} style={{ textAlign: "center" }}>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'Lato', sans-serif" }}>{s.label}</div>
              <div style={{ color: "#fff", fontSize: 20, fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{plan.filter(p => p.status === s.id).length}</div>
            </div>
          ))}
        </div>
      </Card>

      <Btn onClick={() => setAdding(!adding)} variant="gold">+ Schedule Content</Btn>

      {adding && (
        <Card style={{ border: `2px solid ${C.gold}` }}>
          <div style={{ fontFamily: "'Playfair Display', serif", color: C.plum, fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Schedule New Content</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div>
              <div style={{ fontSize: 11, color: "#aaa", fontFamily: "'Lato', sans-serif", marginBottom: 4 }}>Date</div>
              <input type="date" value={newItem.date} onChange={e => setNewItem(n => ({ ...n, date: e.target.value }))}
                style={{ border: `1.5px solid ${C.blush}`, borderRadius: 10, padding: "8px 12px", fontFamily: "'Lato', sans-serif", fontSize: 13, color: C.plum, background: C.cream, outline: "none", width: "100%" }} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#aaa", fontFamily: "'Lato', sans-serif", marginBottom: 4 }}>Content Type</div>
              <select value={newItem.type} onChange={e => setNewItem(n => ({ ...n, type: e.target.value }))}
                style={{ border: `1.5px solid ${C.blush}`, borderRadius: 10, padding: "8px 12px", fontFamily: "'Lato', sans-serif", fontSize: 13, color: C.plum, background: C.cream, outline: "none", width: "100%" }}>
                {CONTENT_TYPES.map(ct => <option key={ct.id} value={ct.id}>{ct.icon} {ct.label}</option>)}
              </select>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#aaa", fontFamily: "'Lato', sans-serif", marginBottom: 4 }}>Topic</div>
              <input value={newItem.topic} onChange={e => setNewItem(n => ({ ...n, topic: e.target.value }))}
                placeholder="What is this content about?"
                style={{ border: `1.5px solid ${C.blush}`, borderRadius: 10, padding: "8px 12px", fontFamily: "'Lato', sans-serif", fontSize: 13, color: C.plum, background: C.cream, outline: "none", width: "100%", boxSizing: "border-box" }} />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn onClick={addItem} variant="sage" style={{ flex: 1 }}>Add to Plan</Btn>
              <Btn onClick={() => setAdding(false)} variant="ghost">Cancel</Btn>
            </div>
          </div>
        </Card>
      )}

      {sorted.length === 0 && !adding ? (
        <Card style={{ textAlign: "center", padding: "40px 20px" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📅</div>
          <div style={{ fontFamily: "'Playfair Display', serif", color: C.plum, fontSize: 16, marginBottom: 6 }}>No content scheduled yet</div>
          <div style={{ color: "#aaa", fontSize: 13, fontFamily: "'Lato', sans-serif" }}>Start planning your content calendar above!</div>
        </Card>
      ) : (
        sorted.map(item => {
          const status = statuses.find(s => s.id === item.status);
          return (
            <Card key={item.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ background: `${C.mauve}15`, borderRadius: 10, padding: "8px 10px", textAlign: "center", minWidth: 48 }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", color: C.mauve, fontSize: 16, fontWeight: 700, lineHeight: 1 }}>
                      {new Date(item.date + "T12:00:00").toLocaleDateString("en-US", { day: "numeric" })}
                    </div>
                    <div style={{ color: C.rose, fontSize: 10, fontFamily: "'Lato', sans-serif", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      {new Date(item.date + "T12:00:00").toLocaleDateString("en-US", { month: "short" })}
                    </div>
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                      <span style={{ fontSize: 14 }}>{item.typeIcon}</span>
                      <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: "#aaa" }}>{item.typeLabel}</span>
                    </div>
                    <div style={{ fontFamily: "'Playfair Display', serif", color: C.plum, fontSize: 14, fontWeight: 700 }}>{item.topic}</div>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <Tag color={status.color}>{status.label}</Tag>
                  <button onClick={() => setPlan(p => p.filter(i => i.id !== item.id))} style={{ background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: 14 }}>🗑</button>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
                {statuses.map(s => (
                  <button key={s.id} onClick={() => updateStatus(item.id, s.id)} style={{
                    border: `1.5px solid ${item.status === s.id ? s.color : C.blush}`,
                    borderRadius: 50, padding: "4px 12px", cursor: "pointer", fontSize: 11,
                    background: item.status === s.id ? s.color + "20" : C.cream,
                    color: item.status === s.id ? s.color : "#aaa", fontFamily: "'Lato', sans-serif", fontWeight: 600,
                  }}>{s.label}</button>
                ))}
              </div>
            </Card>
          );
        })
      )}
    </div>
  );
}

// ── MAIN APP ──
export default function App() {
  const [tab, setTab] = useState("create");
  const [drafts, setDrafts] = useState(() => load("ml_drafts", []));
  useEffect(() => save("ml_drafts", drafts), [drafts]);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=Lato:wght@300;400;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  function saveDraft(draft) {
    setDrafts(d => [draft, ...d]);
  }

  function deleteDraft(id) {
    setDrafts(d => d.filter(i => i.id !== id));
  }

  const tabs = [
    { id: "create", label: "Create", icon: "✍️" },
    { id: "drafts", label: `Drafts${drafts.length > 0 ? ` (${drafts.length})` : ""}`, icon: "💾" },
    { id: "planner", label: "Planner", icon: "📅" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.cream, paddingBottom: 90 }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(160deg, ${C.plum} 0%, ${C.mauve} 70%, ${C.rose} 100%)`, padding: "28px 20px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -50, right: -50, width: 200, height: 200, borderRadius: "50%", background: "rgba(201,168,76,0.12)" }} />
        <div style={{ position: "absolute", bottom: -30, left: -30, width: 130, height: 130, borderRadius: "50%", background: "rgba(242,196,176,0.1)" }} />
        <div style={{ position: "relative" }}>
          <div style={{ color: C.gold, fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "'Lato', sans-serif", fontWeight: 700, marginBottom: 4 }}>Simply Mama Lita's</div>
          <div style={{ fontFamily: "'Playfair Display', serif", color: "#fff", fontSize: 26, fontWeight: 700, lineHeight: 1.15 }}>Content Hub ✨</div>
          <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, fontFamily: "'Lato', sans-serif", marginTop: 6 }}>Create · Save · Plan · Publish</div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "16px 16px 0" }}>
        {tab === "create" && <CreateTab onSaveDraft={saveDraft} />}
        {tab === "drafts" && <DraftsTab drafts={drafts} onDelete={deleteDraft} />}
        {tab === "planner" && <PlannerTab />}
      </div>

      {/* Bottom nav */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: C.warm, borderTop: `1px solid ${C.blush}`, display: "flex", justifyContent: "space-around", padding: "10px 0 16px", boxShadow: "0 -4px 20px rgba(74,37,53,0.08)" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "4px 20px" }}>
            <span style={{ fontSize: 22 }}>{t.icon}</span>
            <span style={{ fontSize: 10, fontFamily: "'Lato', sans-serif", color: tab === t.id ? C.mauve : "#bbb", fontWeight: tab === t.id ? 700 : 400, letterSpacing: "0.04em" }}>{t.label}</span>
            {tab === t.id && <div style={{ width: 20, height: 2, background: C.gold, borderRadius: 99 }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
