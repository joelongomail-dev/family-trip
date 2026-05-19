import { useState, useEffect } from "react";

// ── THEME ──────────────────────────────────────────────────────────────
const C = {
  bg:"#f4efe6", sand:"#e6dbc8", cardBg:"#fdfaf4", cardBorder:"#d8ccb4",
  ocean:"#1e5f7a", oceanSoft:"#1e5f7a18",
  kelp:"#4a6e30", kelpSoft:"#4a6e3018",
  sunset:"#b85528", sunsetSoft:"#b8552818",
  gold:"#9e7c38", goldSoft:"#9e7c3818",
  purple:"#7a4a9a", purpleSoft:"#7a4a9a18",
  ink:"#1a2530", muted:"#6a7880", fog:"#9aabba",
};
const AC = ["#1e5f7a","#4a6e30","#b85528","#9e7c38","#7a4a9a","#2a7a6a","#8a4a4a","#3a6a8a"];
const gc = i => AC[i % AC.length];

// ── FAMILY (Grandpa=84, Grandma=82) ───────────────────────────────────
const FAMILY = [
  { id:1, name:"Grandpa", relation:"Grandfather · Carmel local", age:84, mobility:"limited", icon:"👴" },
  { id:2, name:"Grandma", relation:"Grandmother · Carmel local", age:82, mobility:"limited", icon:"👵" },
  { id:3, name:"Joe",     relation:"Son of Grandparents",         age:58, mobility:"full",    icon:"👨" },
  { id:4, name:"Patti",   relation:"Joe's life partner",          age:56, mobility:"full",    icon:"👩" },
  { id:5, name:"Amanda",  relation:"Joe's daughter",              age:30, mobility:"full",    icon:"🧑" },
  { id:6, name:"Ally",    relation:"Joe's daughter · Engaged 💍", age:28, mobility:"full",    icon:"👩" },
  { id:7, name:"Katie",   relation:"Ally's fiancée · Engaged 💍", age:27, mobility:"full",    icon:"👩" },
  { id:8, name:"Bella",   relation:"Joe's daughter",              age:23, mobility:"full",    icon:"🧑" },
];

const DEFAULT_ACTS = {
  "🍷 Wine Tasting": [
    "Carmel Valley wine tasting",
    "Carmel Village wine tasting",
    "Taste of Monterey (Cannery Row) wine tasting",
  ],
  "🌊 Coastal & Scenic": [
    "17-Mile Drive scenic cruise",
    "Carmel Beach sunset stroll",
    "Point Lobos State Reserve walk (flat loop)",
    "Asilomar State Beach walk",
    "Lover's Point tide pools — Pacific Grove",
    "Big Sur scenic drive & Bixby Bridge",
    "Pebble Beach coastal trail walk",
    "Pacific Grove Monarch Butterfly Sanctuary",
  ],
  "🦭 Monterey Classics": [
    "Fisherman's Wharf lunch & sea lions",
    "Monterey Bay Aquarium",
    "Cannery Row stroll & shopping",
    "Old Fisherman's Wharf whale watching cruise",
    "Carmel Mission Basilica tour",
    "Carmel-by-the-Sea village gallery & shop hop",
    "Monterey State Historic Path walk",
    "Custom House & Maritime Museum",
  ],
  "🎭 Arts & Culture": [
    "Carmel Art Association galleries",
    "Gallery hopping in Carmel village",
    "Pacific Grove Museum of Natural History",
    "Sunset Center event or concert",
    "Ansel Adams photography spots",
  ],
  "🏃 Active Options": [
    "Kayaking in Monterey Bay",
    "Bike ride on Monterey Bay Coastal Trail",
    "Stand-up paddleboarding",
    "Elkhorn Slough boat tour",
  ],
  "🏠 At Grandma & Grandpa's": [
    "Movie night",
    "Board games",
    "Puzzles",
    "Corn hole",
    "Card games",
    "Baking together",
  ],
};

const DEFAULT_YES = [
  "Family memories & nostalgia","Travel stories","Food & restaurants",
  "Local Carmel/Monterey history","Music","Movies & TV shows",
  "Career wins & stories","Funny stories","Sports (watching)",
  "Nature & wildlife","Books & podcasts","Pets & animals",
  "Photography","Fashion & style","Home & garden","Cooking & recipes",
  "Games & trivia","Upcoming life milestones","Ally & Katie's wedding plans 💍",
  "Grandma & Grandpa's memories",
];

const DEFAULT_NO = [
  "Politics","Religion","Money / personal finances",
  "Past relationships / exes","Old family conflicts","Family drama",
  "Weight / diet / body comments","Health problems (others')",
  "Work complaints","Parenting criticism","Death & grief",
  "Social media drama","Divisive news events","Unsolicited relationship advice",
];

const MEAL_PREFS = [
  "No restrictions","Vegetarian","Vegan","Gluten-free",
  "Seafood allergy","Shellfish allergy","Dairy-free",
  "Nut allergy","Low sodium","Diabetic-friendly",
];

const DEFAULT_VIBES = [
  "Casual & relaxed","Classic Monterey seafood","Upscale / fine dining",
  "Lively & festive","Outdoor / patio","Wine-focused",
  "Family-style sharing","No preference",
];

// ── DEMO SURVEYS ──────────────────────────────────────────────────────
const DEMO = {
  1:{ love:["Carmel Beach sunset stroll","Fisherman's Wharf lunch & sea lions","Carmel Valley wine tasting","Carmel Mission Basilica tour","Carmel-by-the-Sea village gallery & shop hop","Carmel Art Association galleries"], skip:["Kayaking in Monterey Bay","Bike ride on Monterey Bay Coastal Trail","Golf at Pebble Beach"], topicYes:["Family memories & nostalgia","Local Carmel/Monterey history","Grandma & Grandpa's memories","Food & restaurants","Funny stories"], topicNo:["Politics","Social media drama","Work complaints"], otherNo:"", mealPrefs:["Low sodium","Diabetic-friendly"], vibes:["Casual & relaxed","Outdoor / patio"], notes:"Prefers flat terrain and seating. Loves sharing Carmel history!" },
  2:{ love:["Carmel Beach sunset stroll","Carmel-by-the-Sea village gallery & shop hop","Carmel Valley wine tasting","Carmel Art Association galleries","Carmel Mission Basilica tour","Pacific Grove Monarch Butterfly Sanctuary"], skip:["Kayaking in Monterey Bay","Bike ride on Monterey Bay Coastal Trail","Golf at Pebble Beach"], topicYes:["Family memories & nostalgia","Grandma & Grandpa's memories","Cooking & recipes","Home & garden","Books & podcasts","Ally & Katie's wedding plans 💍"], topicNo:["Politics","Death & grief","Health problems (others')","Money / personal finances"], otherNo:"", mealPrefs:["No restrictions"], vibes:["Casual & relaxed","Outdoor / patio","Wine-focused"], notes:"Loves anything with flowers or art. Ask her about her garden!" },
  3:{ love:["17-Mile Drive scenic cruise","Carmel Valley wine tasting","Carmel Village wine tasting","Taste of Monterey (Cannery Row) wine tasting","Fisherman's Wharf lunch & sea lions","Old Fisherman's Wharf whale watching cruise"], skip:["Sunset Center event or concert"], topicYes:["Sports (watching)","Travel stories","Food & restaurants","Career wins & stories","Funny stories","Family memories & nostalgia"], topicNo:["Parenting criticism","Unsolicited relationship advice"], otherNo:"", mealPrefs:["No restrictions"], vibes:["Classic Monterey seafood","Upscale / fine dining","Wine-focused"], notes:"Huge wine enthusiast. Knows the Carmel Valley well." },
  4:{ love:["Carmel Beach sunset stroll","Carmel-by-the-Sea village gallery & shop hop","Carmel Village wine tasting","Carmel Art Association galleries"], skip:["Old Fisherman's Wharf whale watching cruise"], topicYes:["Fashion & style","Home & garden","Food & restaurants","Travel stories","Books & podcasts","Ally & Katie's wedding plans 💍"], topicNo:["Politics","Work complaints"], otherNo:"Fantasy football", mealPrefs:["Gluten-free"], vibes:["Upscale / fine dining","Wine-focused","Outdoor / patio"], notes:"Gluten-free — flag cross-contamination. Loves a beautiful atmosphere." },
  5:{ love:["Monterey Bay Aquarium","Point Lobos State Reserve walk (flat loop)","Elkhorn Slough boat tour","Carmel Beach sunset stroll","Cannery Row stroll & shopping"], skip:[], topicYes:["Nature & wildlife","Photography","Books & podcasts","Travel stories","Movies & TV shows","Pets & animals"], topicNo:["Money / personal finances","Past relationships / exes"], otherNo:"", mealPrefs:["Vegetarian"], vibes:["Casual & relaxed","Family-style sharing","Outdoor / patio"], notes:"Vegetarian. Wildlife nerd — Elkhorn Slough will be her highlight." },
  6:{ love:["Carmel Beach sunset stroll","Carmel Valley wine tasting","17-Mile Drive scenic cruise","Lover's Point tide pools — Pacific Grove"], skip:["Monterey State Historic Path walk"], topicYes:["Ally & Katie's wedding plans 💍","Travel stories","Music","Movies & TV shows","Funny stories","Fashion & style"], topicNo:["Work complaints","Death & grief"], otherNo:"", mealPrefs:["No restrictions"], vibes:["Lively & festive","Wine-focused","Family-style sharing"], notes:"Would love a celebratory engagement moment. Loves Dametra's live music!" },
  7:{ love:["Carmel Beach sunset stroll","Taste of Monterey (Cannery Row) wine tasting","Monterey Bay Aquarium","Lover's Point tide pools — Pacific Grove","Carmel-by-the-Sea village gallery & shop hop"], skip:[], topicYes:["Ally & Katie's wedding plans 💍","Family memories & nostalgia","Music","Pets & animals","Movies & TV shows","Travel stories"], topicNo:["Politics","Divisive news events","Past relationships / exes"], otherNo:"", mealPrefs:["No restrictions"], vibes:["Lively & festive","Outdoor / patio","Wine-focused"], notes:"First big family trip together — excited and wants everyone comfortable." },
  8:{ love:["Monterey Bay Aquarium","Cannery Row stroll & shopping","Big Sur scenic drive & Bixby Bridge","Carmel Beach sunset stroll","Bike ride on Monterey Bay Coastal Trail"], skip:["Carmel Mission Basilica tour","Monterey State Historic Path walk"], topicYes:["Music","Movies & TV shows","Funny stories","Travel stories","Nature & wildlife","Photography","Games & trivia"], topicNo:["Work complaints","Unsolicited relationship advice","Parenting criticism"], otherNo:"", mealPrefs:["No restrictions"], vibes:["Casual & relaxed","Lively & festive","Family-style sharing"], notes:"The energy of the group! Will push for Big Sur day." },
};

// ── GROUP EMAIL CONFIG ────────────────────────────────────────────────
// Emails are collected from each guest's survey — no hardcoding needed.
// This helper builds the recipient list from saved survey data at send time.
function getRecipients(guests) {
  return guests
    .map(g => g.survey?.email)
    .filter(e => e && e.includes("@"));
}

const CATEGORY_LABELS = {
  acts: "activity",
  yes:  "conversation topic",
  no:   "topic to avoid",
  vibes:"dining vibe",
};

async function sendGroupEmail({ addedBy, category, item, recipients }) {
  if (!recipients.length) return { ok: false, reason: "no emails configured" };

  const label = CATEGORY_LABELS[category] || category;
  const subject = `🏖️ Monterey Trip — new ${label} added by ${addedBy}`;
  const body = [
    `Hi everyone,`,
    ``,
    `${addedBy} just added a new ${label} to the Monterey family trip planner:`,
    ``,
    `   "${item}"`,
    ``,
    `Head back to the planner and update your survey if you'd like to select it for your own preferences!`,
    ``,
    `— The Monterey Harmony Planner 🌊`,
  ].join("\n");

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        mcp_servers: [{ type:"url", url:"https://gmailmcp.googleapis.com/mcp/v1", name:"gmail" }],
        messages: [{
          role: "user",
          content: `Send an email using Gmail with these exact details and nothing else. Do not add any extra commentary.
To: ${recipients.join(", ")}
Subject: ${subject}
Body:
${body}

After sending confirm with just: "sent"`
        }],
      }),
    });
    const data = await res.json();
    const text = data.content?.map(b => b.text||"").join("") || "";
    return { ok: true, text };
  } catch (e) {
    return { ok: false, reason: e.message };
  }
}

// ── STORAGE ───────────────────────────────────────────────────────────
const SK = { acts:"mry6:acts", yes:"mry6:yes", no:"mry6:no", vibes:"mry6:vibes", surveys:"mry6:surveys", emails:"mry6:emails" };
function sLoad(key, fb) { try { const v=localStorage.getItem(key); return v?JSON.parse(v):fb; } catch { return fb; } }
function sSave(key, val) { try { localStorage.setItem(key,JSON.stringify(val)); } catch {} }
function pLoad(key, fb) { try { const v=localStorage.getItem(key); return v?JSON.parse(v):fb; } catch { return fb; } }
function pSave(key, val) { try { localStorage.setItem(key,JSON.stringify(val)); } catch {} }

// ── SMALL COMPONENTS ─────────────────────────────────────────────────
function Tag({ label, selected, onClick, color=C.ocean, small }) {
  return (
    <button onClick={onClick} style={{
      padding: small?"4px 9px":"6px 13px", borderRadius:99, cursor:"pointer",
      border:`1.5px solid ${selected?color:C.cardBorder}`,
      background: selected?color+"22":"transparent",
      color: selected?color:C.muted,
      fontSize: small?11:12, fontFamily:"'Lora',serif",
      fontWeight: selected?700:400, transition:"all .15s", whiteSpace:"nowrap",
    }}>{selected?"✓ ":""}{label}</button>
  );
}

function Pill({ label, color }) {
  return <span style={{ padding:"2px 9px", borderRadius:99, background:color+"22", color, fontSize:11, fontFamily:"'Lora',serif" }}>{label}</span>;
}

function PBar({ pct }) {
  return (
    <div style={{ height:3, background:C.sand, borderRadius:99, marginBottom:16 }}>
      <div style={{ height:"100%", borderRadius:99, background:`linear-gradient(90deg,${C.ocean},${C.kelp})`, width:`${pct}%`, transition:"width .4s" }} />
    </div>
  );
}

function AddCustom({ placeholder, color=C.purple, onAdd }) {
  const [v, setV] = useState("");
  const go = () => { if (v.trim()) { onAdd(v.trim()); setV(""); } };
  return (
    <div style={{ display:"flex", gap:5, marginTop:7 }}>
      <input value={v} onChange={e=>setV(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()}
        placeholder={placeholder}
        style={{ flex:1, padding:"5px 10px", borderRadius:7, border:`1.5px solid ${color}55`, background:color+"0d", color:C.ink, fontSize:11, outline:"none", fontFamily:"'Lora',serif" }}
      />
      <button onClick={go} style={{ padding:"5px 11px", borderRadius:7, border:`1.5px solid ${color}`, background:color+"22", color, fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"'Lora',serif" }}>+ Add</button>
    </div>
  );
}

// ── SURVEY MODAL ──────────────────────────────────────────────────────
const STEPS = ["Love ❤️","Skip 🚫","Topics 💬","Avoid ⛔","Dining 🍷","Why 💭"];

function SurveyModal({ person, shared, onSave, onSharedUpdate, onClose }) {
  const idx = FAMILY.findIndex(f=>f.id===person.id);
  const color = gc(idx);
  const [step, setStep] = useState(0);
  const [d, setD] = useState(person.survey || {
    email:"", love:[], skip:[], topicYes:[], topicNo:[], otherNo:"", mealPrefs:[], vibes:[], notes:"", whyVacation:[], whyOther:"",
  });
  const tog = (field, val) => setD(prev => ({
    ...prev, [field]: prev[field].includes(val) ? prev[field].filter(x=>x!==val) : [...prev[field], val],
  }));

  // Use a ref so add-handlers always read the latest shared, never a stale closure
  const sharedRef = { current: shared };
  sharedRef.current = shared;

  const addAct = async (cat, item) => {
    const cur = sharedRef.current;
    const updated = { ...cur.acts, [cat]:[...(cur.acts[cat]||[]), item] };
    await onSharedUpdate("acts", updated, person.name, item);
  };
  const addYes = async item => { const cur = sharedRef.current; if (!cur.yes.includes(item)) await onSharedUpdate("yes",[...cur.yes,item], person.name, item); };
  const addNo  = async item => { const cur = sharedRef.current; if (!cur.no.includes(item))  await onSharedUpdate("no",[...cur.no,item], person.name, item); };
  const addVibe= async item => { const cur = sharedRef.current; if (!cur.vibes.includes(item)) await onSharedUpdate("vibes",[...cur.vibes,item], person.name, item); };

  return (
    <div style={{ position:"fixed", inset:0, background:"#00000077", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:14 }} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{ background:C.cardBg, borderRadius:20, padding:22, maxWidth:560, width:"100%", maxHeight:"90vh", overflowY:"auto", border:`2px solid ${color}55`, fontFamily:"'Lora',serif" }}>

        {/* Header — name & relation ONLY, no age shown */}
        <div style={{ display:"flex", alignItems:"center", gap:11, marginBottom:14 }}>
          <div style={{ width:40, height:40, borderRadius:"50%", background:color+"22", border:`2px solid ${color}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{person.icon}</div>
          <div>
            <div style={{ fontWeight:800, fontSize:15, color:C.ink }}>{person.name}'s Preferences</div>
          </div>
          <button onClick={onClose} style={{ marginLeft:"auto", background:"none", border:"none", fontSize:20, color:C.muted, cursor:"pointer" }}>×</button>
        </div>

        <div style={{ fontSize:9, color:C.muted, marginBottom:3, letterSpacing:"0.06em" }}>
          STEP {step+1}/{STEPS.length} · {["ACTIVITIES I LOVE","ACTIVITIES TO SKIP","TOPICS I ENJOY","TOPICS TO AVOID","DINING PREFERENCES","WHY FAMILY VACATIONS"][step]}
        </div>
        <PBar pct={((step+1)/STEPS.length)*100} />

        {/* Step 0 — love */}
        {step===0 && (
          <div>
            {/* Email capture — first thing they see */}
            <div style={{ marginBottom:18, padding:"13px 15px", borderRadius:12, background:C.oceanSoft, border:`1px solid ${C.ocean}33` }}>
              <div style={{ fontSize:11, fontWeight:700, color:C.ocean, marginBottom:5 }}>✉️ Your email address</div>
              <div style={{ fontSize:10, color:C.muted, marginBottom:8 }}>So we can notify you when someone adds a new activity or topic to the planner.</div>
              <input
                type="email"
                value={d.email||""}
                onChange={e=>setD({...d,email:e.target.value})}
                placeholder="you@example.com"
                style={{ width:"100%", padding:"8px 11px", borderRadius:8, border:`1.5px solid ${C.ocean}55`, background:C.cardBg, color:C.ink, fontSize:12, outline:"none", fontFamily:"'Lora',serif", boxSizing:"border-box" }}
              />
            </div>
            <div style={{ fontSize:11, color:C.muted, marginBottom:11 }}>Select activities that excite you. Don't see something? Add it — everyone will see it!</div>
            {Object.entries(shared.acts).map(([cat, items]) => (
              <div key={cat} style={{ marginBottom:14 }}>
                <div style={{ fontSize:10, color:C.fog, fontWeight:700, marginBottom:5, letterSpacing:"0.05em" }}>{cat}</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                  {items.map(it => <Tag key={it} label={it} small selected={d.love.includes(it)} onClick={()=>tog("love",it)} color={C.kelp} />)}
                </div>
                <AddCustom placeholder={`Add to "${cat}"…`} onAdd={item=>addAct(cat,item)} />
              </div>
            ))}
          </div>
        )}

        {/* Step 1 — skip */}
        {step===1 && (
          <div>
            <div style={{ fontSize:11, color:C.muted, marginBottom:11 }}>Any activities you'd rather sit out?</div>
            {Object.entries(shared.acts).map(([cat, items]) => (
              <div key={cat} style={{ marginBottom:14 }}>
                <div style={{ fontSize:10, color:C.fog, fontWeight:700, marginBottom:5, letterSpacing:"0.05em" }}>{cat}</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                  {items.map(it => <Tag key={it} label={it} small selected={d.skip.includes(it)} onClick={()=>tog("skip",it)} color={C.sunset} />)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 2 — topic yes */}
        {step===2 && (
          <div>
            <div style={{ fontSize:11, color:C.muted, marginBottom:11 }}>What do you enjoy talking about? Add anything new — the whole group can select it too.</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:8 }}>
              {shared.yes.map(t => <Tag key={t} label={t} selected={d.topicYes.includes(t)} onClick={()=>tog("topicYes",t)} color={C.ocean} />)}
            </div>
            <AddCustom placeholder="Add a topic you enjoy…" color={C.ocean} onAdd={item=>{ addYes(item); tog("topicYes",item); }} />
          </div>
        )}

        {/* Step 3 — topic no */}
        {step===3 && (
          <div>
            <div style={{ fontSize:11, color:C.muted, marginBottom:11 }}>Hard "no" topics. These are shared so everyone knows what to steer clear of.</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:8 }}>
              {shared.no.map(t => <Tag key={t} label={t} selected={d.topicNo.includes(t)} onClick={()=>tog("topicNo",t)} color={C.sunset} />)}
            </div>
            <AddCustom placeholder="Add a topic to avoid (visible to all)…" color={C.sunset} onAdd={item=>{ addNo(item); tog("topicNo",item); }} />
            <div style={{ marginTop:14 }}>
              <div style={{ fontSize:10, color:C.muted, marginBottom:3 }}>Private note — not shown to others</div>
              <input value={d.otherNo} onChange={e=>setD({...d,otherNo:e.target.value})}
                placeholder="Anything personal to flag for the organizer…"
                style={{ width:"100%", padding:"6px 10px", borderRadius:7, border:`1.5px solid ${C.cardBorder}`, background:C.bg, color:C.ink, fontSize:12, outline:"none", fontFamily:"'Lora',serif", boxSizing:"border-box" }} />
            </div>
          </div>
        )}

        {/* Step 4 — dining */}
        {step===4 && (
          <div>
            <div style={{ fontSize:12, fontWeight:700, color:C.gold, marginBottom:6 }}>🍽️ Dietary needs</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:18 }}>
              {MEAL_PREFS.map(m => <Tag key={m} label={m} selected={d.mealPrefs.includes(m)} onClick={()=>tog("mealPrefs",m)} color={C.gold} />)}
            </div>

            {/* DINING VIBE — multi-select + custom add */}
            <div style={{ fontSize:12, fontWeight:700, color:C.gold, marginBottom:4 }}>
              🥂 Preferred dining vibe
              <span style={{ fontSize:10, fontWeight:400, color:C.muted, marginLeft:6 }}>Select all that apply</span>
            </div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:6 }}>
              {shared.vibes.map(v => <Tag key={v} label={v} selected={d.vibes.includes(v)} onClick={()=>tog("vibes",v)} color={C.ocean} />)}
            </div>
            <AddCustom
              placeholder='Add a dining vibe (e.g. "Tasting menu", "Dive bar energy")…'
              color={C.purple}
              onAdd={item=>{ addVibe(item); setD(prev=>({ ...prev, vibes:prev.vibes.includes(item)?prev.vibes:[...prev.vibes,item] })); }}
            />

            <div style={{ marginTop:16, fontSize:10, color:C.muted, marginBottom:3 }}>Anything else the group should know?</div>
            <textarea value={d.notes} onChange={e=>setD({...d,notes:e.target.value})}
              placeholder="Mobility needs, allergies, fun facts, favourite local spot…" rows={3}
              style={{ width:"100%", padding:"7px 10px", borderRadius:7, border:`1.5px solid ${C.cardBorder}`, background:C.bg, color:C.ink, fontSize:12, outline:"none", fontFamily:"'Lora',serif", boxSizing:"border-box", resize:"vertical" }} />
          </div>
        )}

        {/* Step 5 — why family vacations */}
        {step===5 && (
          <div>
            <div style={{ fontSize:14, fontWeight:800, color:C.ink, marginBottom:6 }}>Why are family vacations important to me?</div>
            <div style={{ fontSize:11, color:C.muted, marginBottom:14 }}>Select all that apply — your answer helps us understand what matters most to you on this trip.</div>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:16 }}>
              {[
                "A chance to catch up and revisit past memories",
                "A chance to establish new personal memories",
                "A chance to establish new family memories",
                "A vacation from my work/school routine",
              ].map(opt => {
                const on = d.whyVacation.includes(opt);
                return (
                  <div key={opt} onClick={()=>tog("whyVacation", opt)} style={{
                    padding:"12px 15px", borderRadius:11, cursor:"pointer",
                    border:`1.5px solid ${on ? C.ocean : C.cardBorder}`,
                    background: on ? C.oceanSoft : "transparent",
                    display:"flex", alignItems:"center", gap:10,
                    transition:"all .15s",
                  }}>
                    <div style={{
                      width:18, height:18, borderRadius:"50%", flexShrink:0,
                      border:`2px solid ${on ? C.ocean : C.cardBorder}`,
                      background: on ? C.ocean : "transparent",
                      display:"flex", alignItems:"center", justifyContent:"center",
                    }}>
                      {on && <div style={{ width:6, height:6, borderRadius:"50%", background:"#fff" }} />}
                    </div>
                    <span style={{ fontSize:13, color: on ? C.ocean : C.ink, fontFamily:"'Lora',serif", fontWeight: on ? 700 : 400 }}>{opt}</span>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize:10, color:C.muted, marginBottom:5 }}>Anything else you'd like to add?</div>
            <input
              value={d.whyOther||""}
              onChange={e=>setD({...d, whyOther:e.target.value})}
              placeholder="In my own words…"
              style={{ width:"100%", padding:"8px 11px", borderRadius:8, border:`1.5px solid ${C.cardBorder}`, background:C.bg, color:C.ink, fontSize:12, outline:"none", fontFamily:"'Lora',serif", boxSizing:"border-box" }}
            />
          </div>
        )}

        {/* Nav */}
        <div style={{ display:"flex", gap:8, marginTop:18 }}>
          {step>0 && <button onClick={()=>setStep(s=>s-1)} style={{ flex:1, padding:"9px 0", borderRadius:9, border:`1.5px solid ${C.cardBorder}`, background:"transparent", color:C.ink, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Lora',serif" }}>← Back</button>}
          {step<STEPS.length-1
            ? <button onClick={()=>setStep(s=>s+1)} style={{ flex:2, padding:"9px 0", borderRadius:9, border:"none", background:`linear-gradient(135deg,${color},${C.ocean})`, color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Lora',serif" }}>Continue →</button>
            : <button onClick={()=>{ onSave(d); onClose(); }} style={{ flex:2, padding:"9px 0", borderRadius:9, border:"none", background:`linear-gradient(135deg,${C.kelp},${C.ocean})`, color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Lora',serif" }}>✓ Save Preferences</button>}
        </div>
      </div>
    </div>
  );
}

// ── PROFILE MODAL ─────────────────────────────────────────────────────
function ProfileModal({ person, onClose }) {
  const idx = FAMILY.findIndex(f=>f.id===person.id);
  const color = gc(idx); const s = person.survey||{};
  const G = ({ title, items, c }) => {
    if (!items||!items.length) return null;
    return (
      <div style={{ marginBottom:12 }}>
        <div style={{ fontSize:9, fontWeight:700, color:C.muted, marginBottom:5, letterSpacing:"0.05em" }}>{title}</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>{items.map(i=><Pill key={i} label={i} color={c}/>)}</div>
      </div>
    );
  };
  return (
    <div style={{ position:"fixed", inset:0, background:"#00000077", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:14 }} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{ background:C.cardBg, borderRadius:20, padding:22, maxWidth:440, width:"100%", maxHeight:"88vh", overflowY:"auto", border:`2px solid ${color}55`, fontFamily:"'Lora',serif" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
          <div style={{ width:46, height:46, borderRadius:"50%", background:color+"22", border:`2px solid ${color}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{person.icon}</div>
          <div>
            <div style={{ fontSize:17, fontWeight:800, color:C.ink }}>{person.name}</div>
          </div>
          <button onClick={onClose} style={{ marginLeft:"auto", background:"none", border:"none", fontSize:20, color:C.muted, cursor:"pointer" }}>×</button>
        </div>
        {!person.survey
          ? <div style={{ textAlign:"center", padding:"28px 0", color:C.muted }}><div style={{ fontSize:30, marginBottom:9 }}>📋</div>Survey not yet completed</div>
          : <>
            <G title="💬 GREAT TOPICS TO BRING UP" items={s.topicYes} c={C.ocean}/>
            <G title="⛔ PLEASE AVOID THESE TOPICS" items={s.topicNo} c={C.sunset}/>
            <G title="❤️ ACTIVITY LOVES" items={s.love} c={C.kelp}/>
            <G title="🚫 WOULD RATHER SKIP" items={s.skip} c={C.sunset}/>
            <G title="🍽️ DIETARY NEEDS" items={s.mealPrefs} c={C.gold}/>
            <G title="🥂 DINING VIBES" items={s.vibes} c={C.ocean}/>
            <G title="💭 WHY FAMILY VACATIONS MATTER TO ME" items={[...(s.whyVacation||[]), ...(s.whyOther?[s.whyOther]:[])]} c={C.purple}/>
            {s.notes&&<div style={{ padding:"9px 13px", borderRadius:9, background:C.sand, fontSize:12, color:C.ink, marginTop:6 }}><strong>Note: </strong>{s.notes}</div>}
          </>}
      </div>
    </div>
  );
}

// ── GROUP REPORT ──────────────────────────────────────────────────────
function Report({ guests }) {
  const sv = guests.filter(g=>g.survey);
  if (!sv.length) return <div style={{ textAlign:"center", padding:"40px 0", color:C.muted, fontSize:13 }}>Complete surveys to see the group report.</div>;
  const count = arr => { const m={}; arr.forEach(x=>{m[x]=(m[x]||0)+1;}); return Object.entries(m).sort((a,b)=>b[1]-a[1]); };
  const top = (arr,n=6) => count(arr).slice(0,n).filter(([,c])=>c>1);
  const allLove=sv.flatMap(g=>g.survey.love), allSkip=sv.flatMap(g=>g.survey.skip);
  const allNo=sv.flatMap(g=>g.survey.topicNo), allYes=sv.flatMap(g=>g.survey.topicYes);
  const allVibes=sv.flatMap(g=>g.survey.vibes);
  const conflicts=count(allLove).filter(([item])=>allSkip.includes(item));
  const Box=({title,color,items,emoji})=>(
    <div style={{ marginBottom:14, padding:14, borderRadius:12, background:color+"0d", border:`1px solid ${color}33` }}>
      <div style={{ fontSize:10, fontWeight:700, color, marginBottom:8, letterSpacing:"0.05em" }}>{emoji} {title}</div>
      {!items.length?<div style={{ fontSize:11, color:C.muted }}>Need more surveys</div>
        :items.map(([item,cnt])=>(
          <div key={item} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
            <div style={{ flex:1, fontSize:11, color:C.ink }}>{item}</div>
            <div style={{ fontSize:10, color, fontWeight:700, background:color+"22", padding:"1px 7px", borderRadius:99 }}>{cnt}/{sv.length}</div>
          </div>
        ))}
    </div>
  );
  return (
    <div>
      <div style={{ fontSize:11, color:C.muted, textAlign:"center", marginBottom:16 }}>Based on {sv.length} of {guests.length} surveys</div>
      <Box title="MOST POPULAR ACTIVITIES" color={C.kelp} emoji="❤️" items={top(allLove)}/>
      <Box title="TOPICS TO AVOID AT MEALS" color={C.sunset} emoji="⛔" items={top(allNo)}/>
      <Box title="FAVOURITE CONVERSATION TOPICS" color={C.ocean} emoji="💬" items={top(allYes)}/>
      <Box title="PREFERRED DINING VIBES" color={C.gold} emoji="🥂" items={top(allVibes,5)}/>
      {conflicts.length>0&&(
        <div style={{ padding:14, borderRadius:12, background:C.goldSoft, border:`1px solid ${C.gold}44`, marginBottom:14 }}>
          <div style={{ fontSize:10, fontWeight:700, color:C.gold, marginBottom:7 }}>⚡ ACTIVITY CONFLICTS — loved by some, skipped by others</div>
          {conflicts.slice(0,4).map(([item])=><div key={item} style={{ fontSize:11, color:C.ink, marginBottom:3 }}>· {item}</div>)}
        </div>
      )}
      <div style={{ padding:14, borderRadius:12, background:C.oceanSoft, border:`1px solid ${C.ocean}33` }}>
        <div style={{ fontSize:10, fontWeight:700, color:C.ocean, marginBottom:7 }}>🍽️ DIETARY NEEDS ACROSS THE GROUP</div>
        {sv.map(g=>g.survey.mealPrefs.length>0&&(
          <div key={g.id} style={{ fontSize:11, color:C.ink, marginBottom:3 }}><strong>{g.name}:</strong> {g.survey.mealPrefs.join(", ")}</div>
        ))}
      </div>
    </div>
  );
}

// ── AI PLANNER ────────────────────────────────────────────────────────
function AIPlanner({ guests }) {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const sv = guests.filter(g=>g.survey);

  const generate = async () => {
    setLoading(true); setErr(null); setPlan(null);
    const profiles = sv.map(g=>({
      name:g.name, age:g.age, relation:g.relation, mobility:g.mobility,
      love:g.survey.love, skip:g.survey.skip,
      topicYes:g.survey.topicYes,
      topicNo:[...g.survey.topicNo,...(g.survey.otherNo?[g.survey.otherNo]:[])],
      mealPrefs:g.survey.mealPrefs, vibes:g.survey.vibes, notes:g.survey.notes,
    }));
    const unsurveyed = guests.filter(g=>!g.survey).map(g=>`${g.name} (age ${g.age})`);

    const prompt = `You are a Monterey/Carmel local vacation expert. Plan a 4-night family reunion. Context:
- Grandpa (84) and Grandma (82) LIVE in Carmel — they know every spot personally
- Everyone is very familiar with the area — no tourist traps
- Grandpa & Grandma have mobility limitations — ALL activities MUST be flat, short, with seating
- Ally (28) & Katie (27) are engaged — weave in engagement celebration moments
- Carmel Valley wine tasting is a top priority (accessible for seniors, loved by all)

SURVEYED GUESTS (${sv.length}/${guests.length}):
${JSON.stringify(profiles,null,2)}
${unsurveyed.length?`\nNOT YET SURVEYED: ${unsurveyed.join(", ")}`:""} 

RULES:
- One GROUP activity + one GROUP meal (lunch OR dinner, not both) per day × 4 days
- Maximize overlap of loved activities, avoid activities multiple people skipped
- Flag per-day topics to avoid based on individual no-lists
- Suggest specific named venues only

VENUES TO USE:
Activities: 17-Mile Drive, Point Lobos (flat loop only), Carmel Beach, Carmel Valley Village wine walk, Bernardus Winery, Folktale Winery, Joullian Vineyards, Fisherman's Wharf, Monterey Bay Aquarium, Cannery Row, Carmel Mission, Asilomar Beach, Lover's Point Pacific Grove, Pebble Beach coastal trail, Pacific Grove Monarch Butterfly Sanctuary
Restaurants: Passionfish, The Sardine Factory, Montrio Bistro, Dametra Café, La Bicyclette, Corkscrew Café (Carmel Valley), Hog's Breath Inn, First Awakenings, The Bench at Pebble Beach, Cultura Comida y Bebida, Rio Grill, Grasing's Coastal Cuisine

Respond ONLY with valid JSON, no markdown or code fences:
{
  "theme": "evocative one-liner",
  "groupTopicsToAvoid": ["topic"],
  "multiGenTips": ["tip for bridging generations"],
  "days": [
    {
      "day": 1,
      "dayTitle": "catchy name",
      "activity": {
        "name": "Specific Venue",
        "location": "area",
        "description": "what the group does — 2 sentences",
        "seniorNote": "why accessible for Grandpa & Grandma",
        "whyThisGroup": "why this suits everyone surveyed",
        "proTip": "insider tip"
      },
      "meal": {
        "type": "lunch or dinner",
        "restaurant": "Specific Restaurant",
        "location": "area",
        "why": "why this spot for this group",
        "orderTip": "what to order",
        "dietaryNote": "how dietary needs are handled",
        "reservationNote": "booking advice"
      },
      "topicsToAvoidToday": ["topic"],
      "conversationStarter": "warm specific prompt for this family",
      "celebrationNote": "engagement or reunion celebration moment"
    }
  ]
}`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, messages:[{role:"user",content:prompt}] }),
      });
      const data = await res.json();
      const raw = data.content.map(b=>b.text||"").join("").replace(/```json|```/g,"").trim();
      setPlan(JSON.parse(raw));
    } catch { setErr("Something went wrong — please try again."); }
    setLoading(false);
  };

  return (
    <div style={{ fontFamily:"'Lora',serif" }}>
      <div style={{ textAlign:"center", marginBottom:22 }}>
        <div style={{ fontSize:11, color:C.muted, marginBottom:7 }}>{sv.length} of {guests.length} guests surveyed</div>
        <div style={{ height:4, background:C.sand, borderRadius:99, maxWidth:240, margin:"0 auto 18px" }}>
          <div style={{ height:"100%", borderRadius:99, background:`linear-gradient(90deg,${C.ocean},${C.kelp})`, width:`${(sv.length/guests.length)*100}%`, transition:"width .4s" }} />
        </div>
        <button onClick={generate} disabled={loading||sv.length===0} style={{
          padding:"13px 28px", borderRadius:12, border:"none",
          background:sv.length>0?`linear-gradient(135deg,${C.ocean},${C.kelp})`:C.sand,
          color:sv.length>0?"#fff":C.muted,
          fontSize:14, fontWeight:700, cursor:sv.length>0?"pointer":"not-allowed",
          fontFamily:"'Lora',serif", boxShadow:sv.length>0?`0 4px 18px ${C.ocean}44`:"none",
        }}>
          {loading?"🌊 Crafting your itinerary…":"🗺️ Generate 4-Night Itinerary"}
        </button>
        {sv.length===0&&<div style={{ fontSize:10, color:C.muted, marginTop:6 }}>Complete at least one survey or enable Demo</div>}
      </div>
      {err&&<div style={{ color:C.sunset, textAlign:"center", fontSize:12, marginBottom:12 }}>{err}</div>}
      {plan&&(
        <div>
          <div style={{ textAlign:"center", padding:"14px 18px", background:`linear-gradient(135deg,${C.ocean}18,${C.kelp}0d)`, borderRadius:13, border:`1px solid ${C.ocean}33`, marginBottom:16 }}>
            <div style={{ fontSize:9, color:C.muted, letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:3 }}>Trip Theme</div>
            <div style={{ fontSize:16, fontWeight:800, color:C.ink, fontStyle:"italic" }}>"{plan.theme}"</div>
          </div>
          {plan.groupTopicsToAvoid?.length>0&&(
            <div style={{ padding:"11px 15px", borderRadius:10, background:C.sunsetSoft, border:`1px solid ${C.sunset}44`, marginBottom:10 }}>
              <div style={{ fontSize:10, fontWeight:700, color:C.sunset, marginBottom:5 }}>⛔ Avoid at ALL group meals</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>{plan.groupTopicsToAvoid.map(t=><Pill key={t} label={t} color={C.sunset}/>)}</div>
            </div>
          )}
          {plan.multiGenTips?.length>0&&(
            <div style={{ padding:"11px 15px", borderRadius:10, background:C.oceanSoft, border:`1px solid ${C.ocean}44`, marginBottom:16 }}>
              <div style={{ fontSize:10, fontWeight:700, color:C.ocean, marginBottom:5 }}>💡 Bridging the generations</div>
              {plan.multiGenTips.map((t,i)=><div key={i} style={{ fontSize:11, color:C.ink, marginBottom:2 }}>· {t}</div>)}
            </div>
          )}
          {plan.days?.map((d,i)=>(
            <div key={i} style={{ marginBottom:14, borderRadius:15, border:`1.5px solid ${C.cardBorder}`, overflow:"hidden", background:C.cardBg }}>
              <div style={{ padding:"11px 17px", background:`linear-gradient(135deg,${C.ocean}18,${C.kelp}0a)`, borderBottom:`1px solid ${C.cardBorder}`, display:"flex", alignItems:"baseline", gap:9 }}>
                <span style={{ fontSize:17, fontWeight:900, color:C.ocean }}>Day {d.day}</span>
                <span style={{ fontSize:13, fontStyle:"italic", color:C.kelp }}>{d.dayTitle}</span>
              </div>
              <div style={{ padding:"13px 17px" }}>
                <div style={{ marginBottom:12 }}>
                  <div style={{ fontSize:9, fontWeight:700, color:C.kelp, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:3 }}>🎯 Group Activity · {d.activity?.location}</div>
                  <div style={{ fontSize:14, fontWeight:800, color:C.ink, marginBottom:2 }}>{d.activity?.name}</div>
                  <div style={{ fontSize:12, color:C.muted, lineHeight:1.65, marginBottom:6 }}>{d.activity?.description}</div>
                  <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                    {d.activity?.seniorNote&&<div style={{ fontSize:10, color:C.gold, background:C.goldSoft, padding:"2px 7px", borderRadius:5 }}>👴 {d.activity.seniorNote}</div>}
                    {d.activity?.whyThisGroup&&<div style={{ fontSize:10, color:C.kelp, background:C.kelpSoft, padding:"2px 7px", borderRadius:5 }}>✓ {d.activity.whyThisGroup}</div>}
                    {d.activity?.proTip&&<div style={{ fontSize:10, color:C.ocean, background:C.oceanSoft, padding:"2px 7px", borderRadius:5 }}>💡 {d.activity.proTip}</div>}
                  </div>
                </div>
                <div style={{ paddingTop:11, borderTop:`1px dashed ${C.cardBorder}`, marginBottom:10 }}>
                  <div style={{ fontSize:9, fontWeight:700, color:C.gold, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:3 }}>🍷 Group {d.meal?.type} · {d.meal?.location}</div>
                  <div style={{ fontSize:14, fontWeight:800, color:C.ink, marginBottom:2 }}>{d.meal?.restaurant}</div>
                  <div style={{ fontSize:12, color:C.muted, lineHeight:1.65, marginBottom:5 }}>{d.meal?.why}</div>
                  <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                    {d.meal?.orderTip&&<div style={{ fontSize:10, color:C.gold, background:C.goldSoft, padding:"2px 7px", borderRadius:5 }}>🍽️ {d.meal.orderTip}</div>}
                    {d.meal?.dietaryNote&&<div style={{ fontSize:10, color:C.ocean, background:C.oceanSoft, padding:"2px 7px", borderRadius:5 }}>{d.meal.dietaryNote}</div>}
                    {d.meal?.reservationNote&&<div style={{ fontSize:10, color:C.sunset, background:C.sunsetSoft, padding:"2px 7px", borderRadius:5 }}>📞 {d.meal.reservationNote}</div>}
                  </div>
                </div>
                {d.topicsToAvoidToday?.length>0&&(
                  <div style={{ padding:"6px 10px", borderRadius:7, background:C.sunsetSoft, fontSize:10, color:C.sunset, marginBottom:7 }}>
                    ⛔ Skip today: {d.topicsToAvoidToday.join(" · ")}
                  </div>
                )}
                {d.conversationStarter&&<div style={{ padding:"7px 11px", borderRadius:7, background:C.sand, fontSize:11, color:C.ink, marginBottom:d.celebrationNote?7:0 }}><strong>💬 </strong>{d.conversationStarter}</div>}
                {d.celebrationNote&&<div style={{ padding:"7px 11px", borderRadius:7, background:C.goldSoft, border:`1px solid ${C.gold}44`, fontSize:11, color:C.gold }}>✨ {d.celebrationNote}</div>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── GUEST CARD ────────────────────────────────────────────────────────
function GuestCard({ person, idx, onSurvey, onProfile }) {
  const color=gc(idx); const done=!!person.survey;
  return (
    <div style={{ background:C.cardBg, border:`1.5px solid ${done?color+"66":C.cardBorder}`, borderRadius:11, padding:"11px 13px", display:"flex", alignItems:"center", gap:11 }}>
      <div style={{ width:38, height:38, borderRadius:"50%", flexShrink:0, background:color+"22", border:`2px solid ${color}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>{person.icon}</div>
      <div style={{ flex:1 }}>
        <div style={{ fontWeight:800, fontSize:13, color:C.ink }}>{person.name}</div>
      </div>
      <div style={{ display:"flex", gap:5, flexShrink:0 }}>
        {done&&<button onClick={()=>onProfile(person)} style={{ padding:"4px 9px", borderRadius:6, border:`1.5px solid ${color}`, background:color+"18", color, fontSize:11, fontWeight:600, cursor:"pointer", fontFamily:"'Lora',serif" }}>View</button>}
        <button onClick={()=>onSurvey(person)} style={{ padding:"4px 9px", borderRadius:6, border:`1.5px solid ${done?C.cardBorder:color}`, background:done?"transparent":color, color:done?C.muted:"#fff", fontSize:11, fontWeight:600, cursor:"pointer", fontFamily:"'Lora',serif" }}>{done?"Edit ✓":"Survey"}</button>
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────
const TABS = ["👥 Guests","📊 Report","✨ Trip Plan","🗂 Profiles"];

export default function App() {
  const [tab, setTab] = useState(0);
  const [guests, setGuests] = useState(FAMILY.map(f=>({...f})));
  const [surveyP, setSurveyP] = useState(null);
  const [profileP, setProfileP] = useState(null);
  const [shared, setShared] = useState({ acts:DEFAULT_ACTS, yes:DEFAULT_YES, no:DEFAULT_NO, vibes:DEFAULT_VIBES });
  const [demo, setDemo] = useState(false);
  const [ready, setReady] = useState(false);
  const [emailToast, setEmailToast] = useState(null); // { msg, ok }

  const showToast = (msg, ok=true) => {
    setEmailToast({ msg, ok });
    setTimeout(() => setEmailToast(null), 4000);
  };

  useEffect(()=>{
    const acts  = sLoad(SK.acts, DEFAULT_ACTS);
    const yes   = sLoad(SK.yes,  DEFAULT_YES);
    const no    = sLoad(SK.no,   DEFAULT_NO);
    const vibes = sLoad(SK.vibes,DEFAULT_VIBES);
    const saved = pLoad(SK.surveys, {});
    setShared({acts,yes,no,vibes});
    if (Object.keys(saved).length) setGuests(prev=>prev.map(g=>saved[g.id]?{...g,survey:saved[g.id]}:g));
    setReady(true);
  },[]);

  // key = "acts"|"yes"|"no"|"vibes", addedBy = guest name, item = the new string
  const onSharedUpdate = async (key, val, addedBy, item) => {
    setShared(prev => ({...prev, [key]:val}));
    sSave(SK[key], val);
    // Send group notification if caller provided context
    if (addedBy && item) {
      const recipients = getRecipients(guests);
      if (!recipients.length) {
        showToast("✉️ Item added! Guests can enter their email in the survey to get notifications.", true);
        return;
      }
      showToast("✉️ Notifying the group…", true);
      const result = await sendGroupEmail({ addedBy, category:key, item, recipients });
      if (result.ok) showToast(`✅ Group notified about "${item}"`, true);
      else showToast(`⚠️ Item saved, but email failed: ${result.reason}`, false);
    }
  };

  const saveSurvey = (person, data) => {
    const updated = guests.map(g=>g.id===person.id?{...g,survey:data}:g);
    setGuests(updated);
    const s={}; updated.forEach(g=>{ if(g.survey) s[g.id]=g.survey; });
    pSave(SK.surveys, s);
  };

  const dg = demo ? guests.map(g=>({...g,survey:DEMO[g.id]||g.survey})) : guests;
  const surveyed = guests.filter(g=>g.survey).length;

  return (
    <div style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Lora',serif" }}>

      {/* Email toast */}
      {emailToast && (
        <div style={{
          position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)",
          zIndex:500, padding:"10px 18px", borderRadius:10,
          background: emailToast.ok ? C.kelp : C.sunset,
          color:"#fff", fontSize:12, fontWeight:600, fontFamily:"'Lora',serif",
          boxShadow:"0 4px 20px #00000033", whiteSpace:"nowrap",
        }}>{emailToast.msg}</div>
      )}

      <div style={{ background:`linear-gradient(135deg,${C.ocean},#0c3248)`, padding:"18px 16px 0", color:"#fff" }}>
        <div style={{ maxWidth:640, margin:"0 auto" }}>
          <div style={{ fontSize:9, letterSpacing:"0.15em", textTransform:"uppercase", color:"#ffffff55", marginBottom:3 }}>4-Night Family Reunion · Monterey & Carmel</div>
          <h1 style={{ fontSize:21, fontWeight:900, margin:"0 0 2px", lineHeight:1.2 }}>Harmony Vacation Planner</h1>
          <div style={{ fontSize:10, color:"#ffffffaa", marginBottom:14 }}>
            At Grandma & Grandpa's · {guests.length} guests · {surveyed} surveyed · 💍 Ally & Katie
          </div>
          <div style={{ display:"flex", gap:2 }}>
            {TABS.map((t,i)=>(
              <button key={i} onClick={()=>setTab(i)} style={{ padding:"7px 13px", border:"none", borderRadius:"7px 7px 0 0", background:tab===i?C.cardBg:"transparent", color:tab===i?C.ocean:"#ffffffaa", fontSize:11, fontWeight:tab===i?700:500, cursor:"pointer", fontFamily:"'Lora',serif", transition:"all .2s" }}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:640, margin:"0 auto", padding:"20px 14px 56px" }}>
        {tab>0&&(
          <div style={{ display:"flex", alignItems:"center", justifyContent:"flex-end", marginBottom:12, gap:7 }}>
            <span style={{ fontSize:10, color:C.muted }}>Simulated full-group data</span>
            <button onClick={()=>setDemo(d=>!d)} style={{ padding:"4px 11px", borderRadius:7, border:`1.5px solid ${C.ocean}`, background:demo?C.ocean:C.oceanSoft, color:demo?"#fff":C.ocean, fontSize:10, fontWeight:700, cursor:"pointer", fontFamily:"'Lora',serif" }}>
              {demo?"← Live":"Demo ✦"}
            </button>
          </div>
        )}

        {tab===0&&(
          <div>
            <div style={{ fontSize:11, color:C.muted, marginBottom:12, textAlign:"center" }}>
              Tap <strong>Survey</strong> on each guest · Custom items notify the whole group by email
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
              {guests.map((g,i)=><GuestCard key={g.id} person={g} idx={i} onSurvey={()=>setSurveyP(g)} onProfile={()=>setProfileP(g)}/>)}
            </div>
            <div style={{ marginTop:14, padding:"11px 15px", borderRadius:9, background:C.goldSoft, border:`1px solid ${C.gold}44`, fontSize:11, color:C.ink }}>
              💍 <strong>Celebrate!</strong> Ally & Katie's engagement — toast moments woven into every evening.
            </div>
            {!ready&&<div style={{ textAlign:"center", fontSize:9, color:C.muted, marginTop:9 }}>Loading saved data…</div>}
          </div>
        )}
        {tab===1&&<Report guests={dg}/>}
        {tab===2&&<AIPlanner guests={dg}/>}
        {tab===3&&(
          <div>
            <div style={{ fontSize:11, color:C.muted, marginBottom:12, textAlign:"center" }}>Tap a profile to see conversation guides.</div>
            {dg.map((g,i)=>(
              <div key={g.id} onClick={()=>g.survey&&setProfileP(g)} style={{ background:C.cardBg, border:`1.5px solid ${g.survey?gc(i)+"55":C.cardBorder}`, borderRadius:11, padding:"11px 15px", display:"flex", alignItems:"center", gap:11, marginBottom:7, cursor:g.survey?"pointer":"default", opacity:g.survey?1:0.5 }}>
                <div style={{ width:34, height:34, borderRadius:"50%", flexShrink:0, background:gc(i)+"22", border:`2px solid ${gc(i)}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15 }}>{g.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:13, color:C.ink }}>{g.name}</div>
                </div>
                {g.survey?<div style={{ fontSize:11, color:gc(i), fontWeight:600 }}>View →</div>:<div style={{ fontSize:10, color:C.muted }}>Survey pending</div>}
              </div>
            ))}
          </div>
        )}
      </div>

      {surveyP&&<SurveyModal person={surveyP} shared={shared} onSave={data=>saveSurvey(surveyP,data)} onSharedUpdate={onSharedUpdate} onClose={()=>setSurveyP(null)}/>}
      {profileP&&<ProfileModal person={profileP} onClose={()=>setProfileP(null)}/>}
    </div>
  );
}
