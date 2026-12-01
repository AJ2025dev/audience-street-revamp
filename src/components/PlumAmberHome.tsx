import { useState } from "react";
import { Link } from "react-router-dom";
import tasLogo from "@/assets/tas-logo.png";

const interestLabels: Record<string, string> = {
  leadpath: "Leadpath",
  chatstreet: "ChatStreet",
  dsp: "TAS DSP & Audience Curation Platform",
  other: "Something else",
};

/** Midnight & Coral preview, ported from the user's design file. The form opens the visitor's email app (no server storage). */
const PlumAmberHome = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [interest, setInterest] = useState("");
  const menuOpenStr = menuOpen ? "true" : "false";
  const notSent = !sent;
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  const onInterest = (e: React.ChangeEvent<HTMLSelectElement>) => setInterest(e.target.value);
  const pickLeadpath = () => setInterest("leadpath");
  const pickChat = () => setInterest("chatstreet");
  const pickDsp = () => setInterest("dsp");
  const reset = () => { setSent(false); setInterest(""); };
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const topic = interestLabels[v("interest")] || "General enquiry";
    const subject = `Enquiry: ${topic} — ${v("company") || v("name")}`;
    const body = `Name: ${v("name")}\nWork email: ${v("email")}\nCompany: ${v("company")}\nInterested in: ${topic}\n\n${v("message")}`;
    window.location.href = `mailto:support@theaudiencestreet.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
<div className="pa" style={{fontFamily: "Inter, system-ui, sans-serif", color: "hsl(var(--pa-ink))", background: "#FFFFFF", minHeight: "100vh", WebkitFontSmoothing: "antialiased"}}>
{/* HEADER */}
<header style={{position: "sticky", top: "0", zIndex: "30", background: "rgba(255,255,255,0.96)", borderBottom: "1px solid #E1E9EE", backdropFilter: "blur(10px)"}}>
<div className="wrap" style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "72px"}}>
<a href="#home" className="navlink" aria-label="The Audience Street — home" style={{display: "flex", alignItems: "center", gap: "10px", textDecoration: "none"}}>
<img src={tasLogo} alt="" style={{width: "34px", height: "34px", borderRadius: "8px", border: "1px solid #E1E9EE", padding: "3px", background: "#FFFFFF"}} />
<span style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "16px", letterSpacing: "0.08em", color: "hsl(var(--pa-ink))"}}>THE AUDIENCE STREET</span>
</a>
<nav className="navlinks" aria-label="Primary" style={{display: "flex", alignItems: "center", gap: "28px", fontSize: "15px", fontWeight: "500"}}>
<a className="navlink" href="#home">Home</a>
<a className="navlink" href="#leadpath">Leadpath</a>
<a className="navlink" href="#chatstreet">ChatStreet</a>
<a className="navlink" href="#dsp">DSP &amp; Curation</a>
<a className="navlink" href="#about">About</a>
<a className="navlink" href="#contact">Contact</a>
</nav>
<div style={{display: "flex", alignItems: "center", gap: "12px"}}>
<a className="btn hidesm" href="#contact" style={{display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 20px", background: "hsl(var(--pa-ink))", color: "#FFFFFF", borderRadius: "8px", fontWeight: "600", fontSize: "15px", textDecoration: "none"}}>Talk to our team</a>
<button className="menubtn" type="button" aria-label="Open menu" aria-expanded={menuOpenStr} onClick={toggleMenu} style={{alignItems: "center", justifyContent: "center", width: "44px", height: "44px", border: "1px solid #C9D6DE", borderRadius: "8px", background: "#FFFFFF", color: "hsl(var(--pa-ink))", cursor: "pointer"}}>
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>
</button>
</div>
</div>
{menuOpen && (<>
<nav aria-label="Mobile" style={{borderTop: "1px solid #E1E9EE", background: "#FFFFFF"}}>
<div className="wrap" style={{display: "flex", flexDirection: "column", paddingTop: "8px", paddingBottom: "16px", fontSize: "17px", fontWeight: "500"}}>
<a className="navlink" href="#home" onClick={closeMenu} style={{padding: "12px 0", borderBottom: "1px solid #EEF3F6"}}>Home</a>
<a className="navlink" href="#leadpath" onClick={closeMenu} style={{padding: "12px 0", borderBottom: "1px solid #EEF3F6"}}>Leadpath</a>
<a className="navlink" href="#chatstreet" onClick={closeMenu} style={{padding: "12px 0", borderBottom: "1px solid #EEF3F6"}}>ChatStreet</a>
<a className="navlink" href="#dsp" onClick={closeMenu} style={{padding: "12px 0", borderBottom: "1px solid #EEF3F6"}}>DSP &amp; Curation</a>
<a className="navlink" href="#about" onClick={closeMenu} style={{padding: "12px 0", borderBottom: "1px solid #EEF3F6"}}>About</a>
<a className="navlink" href="#contact" onClick={closeMenu} style={{padding: "12px 0"}}>Contact</a>
<a href="#contact" onClick={closeMenu} style={{marginTop: "12px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "48px", background: "hsl(var(--pa-ink))", color: "#FFFFFF", borderRadius: "8px", fontWeight: "600", textDecoration: "none"}}>Talk to our team</a>
</div>
</nav>
</>)}
</header>

{/* HERO */}
<section id="home" className="gridbg" style={{color: "#FFFFFF", overflow: "hidden"}}>
<div className="wrap ghero" style={{paddingTop: "104px", paddingBottom: "96px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "28px"}}>
<p style={{margin: "0", display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "10px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", color: "hsl(var(--pa-inverse-label))", border: "1px solid hsl(var(--pa-inverse-label-border) / 0.35)", borderRadius: "999px", padding: "8px 14px"}}><span className="pulse" aria-hidden="true" style={{width: "7px", height: "7px", borderRadius: "999px", background: "hsl(var(--pa-action))"}}></span>Media · Programmatic · Ad-tech</p>
<h1 className="h1" style={{margin: "0", fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.025em", color: "#FFFFFF"}}>Media expertise and ad-tech built around <span style={{color: "hsl(var(--pa-highlight))"}}>audience outcomes.</span></h1>
<p style={{margin: "0", fontSize: "17px", lineHeight: "1.6", color: "hsl(var(--pa-inverse-muted))", maxWidth: "540px"}}>From curated media and programmatic campaigns to conversational advertising and real-time lead operations, we help teams connect audiences with relevant experiences and measurable activity.</p>
<div className="ctas" style={{display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "4px"}}>
<a className="btn" href="#contact" style={{display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", minHeight: "54px", padding: "0 28px", background: "hsl(var(--pa-action))", color: "hsl(var(--pa-action-ink))", borderRadius: "8px", fontWeight: "600", fontSize: "16px", textDecoration: "none"}}>Talk to our team
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
<a className="btn" href="#platforms" style={{display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", minHeight: "54px", padding: "0 28px", background: "rgba(255,255,255,0.06)", color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.28)", borderRadius: "8px", fontWeight: "600", fontSize: "16px", textDecoration: "none"}}>Explore our platforms</a>
</div>
<div style={{display: "flex", flexWrap: "wrap", gap: "10px 22px", paddingTop: "12px", fontSize: "14px", color: "hsl(var(--pa-inverse-muted))"}}>
<span style={{display: "flex", alignItems: "center", gap: "8px"}}><span aria-hidden="true" style={{width: "8px", height: "8px", borderRadius: "2px", background: "hsl(var(--pa-media-marker))"}}></span>DSP &amp; Audience Curation</span>
<span style={{display: "flex", alignItems: "center", gap: "8px"}}><span aria-hidden="true" style={{width: "8px", height: "8px", borderRadius: "2px", background: "#D4EE7C"}}></span>ChatStreet</span>
<span style={{display: "flex", alignItems: "center", gap: "8px"}}><span aria-hidden="true" style={{width: "8px", height: "8px", borderRadius: "2px", background: "hsl(var(--pa-highlight))"}}></span>Leadpath</span>
</div>
</div>

{/* Hero product composite */}
<div className="stage" role="img" aria-label="Illustrative product screens: a curated campaign planner, a ChatStreet conversation beside an article, and a Leadpath lead routing trace">
{/* A: DSP planner */}
<div className="ca f1" style={{background: "#FFFFFF", color: "hsl(var(--pa-ink))", borderRadius: "14px", boxShadow: "0 30px 60px -24px rgba(0,0,0,0.55)", overflow: "hidden"}}>
<div style={{display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid #E6ECF2", background: "#F6F8FC"}}>
<div style={{display: "flex", gap: "6px"}} aria-hidden="true"><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "#D5DCE6"}}></span><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "#D5DCE6"}}></span><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "#D5DCE6"}}></span></div>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#5B6B85"}}>TAS · Campaign planner</span>
<span style={{fontSize: "11px", fontWeight: "600", color: "hsl(var(--pa-media-primary))", background: "hsl(var(--pa-media-tint))", borderRadius: "99px", padding: "3px 8px"}}>Draft</span>
</div>
<div style={{padding: "18px", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "17px"}}>Curated audience plan</div>
<div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "0.08em", color: "#5B6B85"}}>AUDIENCE</span>
<div style={{display: "flex", flexWrap: "wrap", gap: "6px", fontSize: "12px", fontWeight: "500"}}>
<span style={{background: "hsl(var(--pa-media-tint))", color: "hsl(var(--pa-media-ink))", borderRadius: "6px", padding: "5px 9px"}}>Age</span>
<span style={{background: "hsl(var(--pa-media-tint))", color: "hsl(var(--pa-media-ink))", borderRadius: "6px", padding: "5px 9px"}}>Intent</span>
<span style={{background: "hsl(var(--pa-media-tint))", color: "hsl(var(--pa-media-ink))", borderRadius: "6px", padding: "5px 9px"}}>Lifestyle</span>
<span style={{background: "hsl(var(--pa-media-tint))", color: "hsl(var(--pa-media-ink))", borderRadius: "6px", padding: "5px 9px"}}>Interest</span>
<span style={{border: "1px dashed #B7C1DA", color: "#5B6B85", borderRadius: "6px", padding: "4px 9px"}}>+ Add</span>
</div>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "0.08em", color: "#5B6B85"}}>CHANNELS</span>
<div style={{display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "6px", fontSize: "12px", fontWeight: "600", textAlign: "center"}}>
<span style={{border: "1px solid hsl(var(--pa-media-primary))", color: "hsl(var(--pa-media-ink))", background: "hsl(var(--pa-media-light))", borderRadius: "8px", padding: "9px 4px"}}>Display</span>
<span style={{border: "1px solid hsl(var(--pa-media-primary))", color: "hsl(var(--pa-media-ink))", background: "hsl(var(--pa-media-light))", borderRadius: "8px", padding: "9px 4px"}}>Video</span>
<span style={{border: "1px solid hsl(var(--pa-media-primary))", color: "hsl(var(--pa-media-ink))", background: "hsl(var(--pa-media-light))", borderRadius: "8px", padding: "9px 4px"}}>Mobile</span>
<span style={{border: "1px solid hsl(var(--pa-media-primary))", color: "hsl(var(--pa-media-ink))", background: "hsl(var(--pa-media-light))", borderRadius: "8px", padding: "9px 4px"}}>CTV/OTT</span>
</div>
</div>
<div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", paddingTop: "4px", borderTop: "1px solid #EEF1F6"}}>
<span style={{paddingTop: "10px", fontSize: "12px", color: "#5B6B85"}}>Activation: PMP · PG deals</span>
<span style={{marginTop: "10px", fontSize: "12px", fontWeight: "600", color: "#FFFFFF", background: "hsl(var(--pa-media-primary))", borderRadius: "6px", padding: "6px 10px"}}>Review plan</span>
</div>
</div>
</div>

{/* B: ChatStreet widget */}
<div className="cb f2" style={{background: "#1E4635", color: "#FFFFFF", borderRadius: "16px", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)", padding: "16px", display: "flex", flexDirection: "column", gap: "12px", border: "1px solid rgba(255,255,255,0.08)"}}>
<div style={{display: "flex", alignItems: "center", gap: "10px"}}>
<span aria-hidden="true" style={{width: "28px", height: "28px", borderRadius: "8px", background: "#D4EE7C", color: "#1E4635", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"></path></svg></span>
<div style={{display: "flex", flexDirection: "column"}}><span style={{fontSize: "13px", fontWeight: "600"}}>Ask this page</span><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "0.08em", color: "#A9C2B5"}}>POWERED BY CHATSTREET</span></div>
</div>
<span style={{alignSelf: "flex-start", fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "0.08em", color: "#C9DACF", background: "rgba(255,255,255,0.08)", borderRadius: "6px", padding: "4px 8px"}}>UNDERSTANDS THIS ARTICLE</span>
<div style={{background: "rgba(255,255,255,0.09)", borderRadius: "10px", padding: "10px 12px", fontSize: "12px", lineHeight: "1.5", color: "#E5EFE9"}}>I’ve read this page. Ask me anything about what it covers.</div>
<div style={{display: "flex", flexWrap: "wrap", gap: "6px", fontSize: "11px"}}>
<span style={{border: "1px solid rgba(212,238,124,0.45)", borderRadius: "99px", padding: "5px 9px"}}>Summarise the key points</span>
<span style={{border: "1px solid rgba(212,238,124,0.45)", borderRadius: "99px", padding: "5px 9px"}}>What should I compare?</span>
</div>
<div style={{background: "#FFFFFF", color: "#1E4635", borderRadius: "10px", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "4px"}}>
<span style={{alignSelf: "flex-start", fontSize: "9px", fontWeight: "700", letterSpacing: "0.08em", color: "#5A4300", background: "#F6E7B8", borderRadius: "4px", padding: "2px 6px"}}>SPONSORED</span>
<span style={{fontSize: "12px", fontWeight: "600"}}>A relevant suggestion from a sponsor</span>
</div>
<div style={{display: "flex", alignItems: "center", justifyContent: "space-between", background: "#FFFFFF", borderRadius: "10px", padding: "8px 8px 8px 12px"}}>
<span style={{fontSize: "12px", color: "#6B7D74"}}>Ask a follow-up…</span>
<span aria-hidden="true" style={{width: "26px", height: "26px", borderRadius: "7px", background: "#D4EE7C", color: "#1E4635", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6"></path></svg></span>
</div>
</div>

{/* C: Leadpath trace */}
<div className="cc f3" style={{background: "#FFFFFF", color: "hsl(var(--pa-ink))", borderRadius: "14px", boxShadow: "0 30px 60px -24px rgba(0,0,0,0.55)", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "10px"}}>
<div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "hsl(var(--pa-link))"}}>LEADPATH · EVENT TRACE</span>
<span style={{display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: "600", color: "hsl(var(--pa-link))"}}><span className="pulse" aria-hidden="true" style={{width: "6px", height: "6px", borderRadius: "99px", background: "hsl(var(--pa-focus))"}}></span>Real-time</span>
</div>
<div style={{display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "6px", fontSize: "11px", fontWeight: "600"}}>
<span style={{display: "flex", flexDirection: "column", gap: "6px", padding: "8px", borderRadius: "8px", background: "hsl(var(--pa-lead-tint))", color: "hsl(var(--pa-link-hover))"}}>✓<span style={{fontWeight: "500"}}>Received</span></span>
<span style={{display: "flex", flexDirection: "column", gap: "6px", padding: "8px", borderRadius: "8px", background: "hsl(var(--pa-lead-tint))", color: "hsl(var(--pa-link-hover))"}}>✓<span style={{fontWeight: "500"}}>Consent</span></span>
<span style={{display: "flex", flexDirection: "column", gap: "6px", padding: "8px", borderRadius: "8px", background: "hsl(var(--pa-lead-tint))", color: "hsl(var(--pa-link-hover))"}}>✓<span style={{fontWeight: "500"}}>Fraud screen</span></span>
<span style={{display: "flex", flexDirection: "column", gap: "6px", padding: "8px", borderRadius: "8px", background: "hsl(var(--pa-link))", color: "#FFFFFF"}}>→<span style={{fontWeight: "500"}}>Routed</span></span>
</div>
</div>

<span className="hidesm" style={{position: "absolute", right: "0", bottom: "-30px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "hsl(var(--pa-inverse-subtle))"}}>Illustrative product UI</span>
</div>
</div>

{/* capability strip */}
<div style={{borderTop: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.12)"}}>
<div className="wrap" style={{display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px 28px", paddingTop: "22px", paddingBottom: "22px", fontSize: "14px", color: "hsl(var(--pa-inverse-muted))"}}>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", letterSpacing: "0.1em", color: "hsl(var(--pa-inverse-subtle))"}}>CAPABILITIES</span>
<span>Display</span><span aria-hidden="true" style={{color: "#3B5566"}}>/</span>
<span>Video</span><span aria-hidden="true" style={{color: "#3B5566"}}>/</span>
<span>Mobile</span><span aria-hidden="true" style={{color: "#3B5566"}}>/</span>
<span>CTV/OTT</span><span aria-hidden="true" style={{color: "#3B5566"}}>/</span>
<span>Conversational ads</span><span aria-hidden="true" style={{color: "#3B5566"}}>/</span>
<span>Real-time lead API</span><span aria-hidden="true" style={{color: "#3B5566"}}>/</span>
<span>Managed trading</span>
</div>
</div>
</section>

{/* PLATFORM OVERVIEW */}
<section id="platforms" style={{background: "#F5F8FA", scrollMarginTop: "72px"}}>
<div className="wrap" style={{paddingTop: "96px", paddingBottom: "96px", display: "flex", flexDirection: "column", gap: "44px"}}>
<div style={{display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "12px", maxWidth: "660px"}}>
<p style={{margin: "0", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", color: "hsl(var(--pa-link))"}}>Our platforms</p>
<h2 className="h2" style={{margin: "0", fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.02em"}}>Three platforms, one team behind them.</h2>
</div>
<p style={{margin: "0", maxWidth: "380px", fontSize: "16px", lineHeight: "1.6", color: "#3D5566"}}>Use one platform or combine them. Each is backed by people who run campaigns every day.</p>
</div>
<div className="g3">
{/* Leadpath card */}
<a href="#leadpath" className="cardlink" style={{display: "flex", flexDirection: "column", border: "1px solid #DCE3EA", borderRadius: "16px", overflow: "hidden", textDecoration: "none", color: "hsl(var(--pa-ink))", background: "#FFFFFF"}}>
<div aria-hidden="true" style={{height: "168px", background: "hsl(var(--pa-lead-surface))", padding: "22px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "6px"}}><span style={{background: "#FFFFFF", borderRadius: "6px", padding: "5px 9px", fontSize: "11px", fontWeight: "600", color: "hsl(var(--pa-link-hover))"}}>Source</span><span style={{background: "#FFFFFF", borderRadius: "6px", padding: "5px 9px", fontSize: "11px", fontWeight: "600", color: "hsl(var(--pa-link-hover))"}}>Source</span><span style={{background: "#FFFFFF", borderRadius: "6px", padding: "5px 9px", fontSize: "11px", fontWeight: "600", color: "hsl(var(--pa-link-hover))"}}>Source</span></div>
<span style={{flex: "1", height: "2px", background: "hsl(var(--pa-lead-connector))"}}></span>
<span style={{background: "hsl(var(--pa-link))", color: "#FFFFFF", borderRadius: "10px", padding: "12px 14px", fontSize: "13px", fontWeight: "700"}}>Leadpath</span>
<span style={{flex: "1", height: "2px", background: "hsl(var(--pa-lead-connector))"}}></span>
<div style={{display: "flex", flexDirection: "column", gap: "6px"}}><span style={{background: "#FFFFFF", borderRadius: "6px", padding: "5px 9px", fontSize: "11px", fontWeight: "600", color: "hsl(var(--pa-link-hover))"}}>Buyer</span><span style={{background: "#FFFFFF", borderRadius: "6px", padding: "5px 9px", fontSize: "11px", fontWeight: "600", color: "hsl(var(--pa-link-hover))"}}>Buyer</span></div>
</div>
<div style={{padding: "24px", display: "flex", flexDirection: "column", gap: "10px", flex: "1"}}>
<span style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "22px"}}>Leadpath</span>
<span style={{fontSize: "15px", lineHeight: "1.55", color: "#3D5566"}}>Real-time lead operations, under your brand.</span>
<span style={{marginTop: "auto", paddingTop: "10px", fontWeight: "600", fontSize: "15px", color: "hsl(var(--pa-link))"}}>Explore Leadpath →</span>
</div>
</a>
{/* ChatStreet card */}
<a href="#chatstreet" className="cardlink" style={{display: "flex", flexDirection: "column", border: "1px solid #DCE3EA", borderRadius: "16px", overflow: "hidden", textDecoration: "none", color: "hsl(var(--pa-ink))", background: "#FFFFFF"}}>
<div aria-hidden="true" style={{height: "168px", background: "#EFEBE3", padding: "22px", boxSizing: "border-box", display: "flex", alignItems: "flex-end", gap: "12px"}}>
<div style={{flex: "1", display: "flex", flexDirection: "column", gap: "6px", paddingBottom: "6px"}}><span style={{fontFamily: "Georgia, serif", fontSize: "18px", lineHeight: "1.05", color: "#1E2A22"}}>Publisher article</span><span style={{height: "5px", width: "90%", borderRadius: "99px", background: "#CFC8BB"}}></span><span style={{height: "5px", width: "70%", borderRadius: "99px", background: "#CFC8BB"}}></span></div>
<div style={{width: "46%", background: "#1E4635", borderRadius: "10px", padding: "10px", display: "flex", flexDirection: "column", gap: "6px"}}><span style={{fontSize: "10px", fontWeight: "600", color: "#FFFFFF"}}>Ask this page</span><span style={{height: "18px", borderRadius: "6px", background: "rgba(255,255,255,0.12)"}}></span><span style={{alignSelf: "flex-start", fontSize: "9px", color: "#1E4635", background: "#D4EE7C", borderRadius: "99px", padding: "3px 7px"}}>Follow-up</span></div>
</div>
<div style={{padding: "24px", display: "flex", flexDirection: "column", gap: "10px", flex: "1"}}>
<span style={{alignSelf: "flex-start", fontSize: "12px", fontWeight: "600", color: "#1E4635", background: "#EAF5D0", borderRadius: "999px", padding: "5px 10px"}}>Live demo · Pilots open</span>
<span style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "22px"}}>ChatStreet</span>
<span style={{fontSize: "15px", lineHeight: "1.55", color: "#3D5566"}}>Turn publisher content into conversation.</span>
<span style={{marginTop: "auto", paddingTop: "10px", fontWeight: "600", fontSize: "15px", color: "#2C6A4F"}}>Explore ChatStreet →</span>
</div>
</a>
{/* DSP card */}
<a href="#dsp" className="cardlink" style={{display: "flex", flexDirection: "column", border: "1px solid #DCE3EA", borderRadius: "16px", overflow: "hidden", textDecoration: "none", color: "hsl(var(--pa-ink))", background: "#FFFFFF"}}>
<div aria-hidden="true" style={{height: "168px", background: "hsl(var(--pa-media-surface))", padding: "22px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "8px"}}>
<div style={{display: "flex", gap: "6px"}}><span style={{background: "#FFFFFF", borderRadius: "6px", padding: "5px 9px", fontSize: "11px", fontWeight: "600", color: "hsl(var(--pa-media-ink))"}}>Display</span><span style={{background: "#FFFFFF", borderRadius: "6px", padding: "5px 9px", fontSize: "11px", fontWeight: "600", color: "hsl(var(--pa-media-ink))"}}>Video</span><span style={{background: "hsl(var(--pa-media-primary))", borderRadius: "6px", padding: "5px 9px", fontSize: "11px", fontWeight: "600", color: "#FFFFFF"}}>CTV/OTT</span></div>
<div style={{background: "#FFFFFF", borderRadius: "10px", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "6px"}}><span style={{height: "6px", width: "78%", borderRadius: "99px", background: "hsl(var(--pa-media-primary))"}}></span><span style={{height: "6px", width: "54%", borderRadius: "99px", background: "hsl(var(--pa-media-chart))"}}></span><span style={{height: "6px", width: "34%", borderRadius: "99px", background: "hsl(var(--pa-media-chart-muted))"}}></span></div>
</div>
<div style={{padding: "24px", display: "flex", flexDirection: "column", gap: "10px", flex: "1"}}>
<span style={{alignSelf: "flex-start", fontSize: "12px", fontWeight: "600", color: "hsl(var(--pa-media-ink))", background: "hsl(var(--pa-media-tint))", borderRadius: "999px", padding: "5px 10px"}}>Platform + managed service</span>
<span style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "22px"}}>TAS DSP &amp; Audience Curation</span>
<span style={{fontSize: "15px", lineHeight: "1.55", color: "#3D5566"}}>Plan and activate campaigns with curated audiences.</span>
<span style={{marginTop: "auto", paddingTop: "10px", fontWeight: "600", fontSize: "15px", color: "hsl(var(--pa-media-primary))"}}>Explore DSP &amp; Curation →</span>
</div>
</a>
</div>
</div>
</section>

{/* LEADPATH */}
<section id="leadpath" aria-labelledby="lp-h" style={{background: "#FFFFFF", scrollMarginTop: "72px"}}>
<div className="wrap g2" style={{paddingTop: "104px", paddingBottom: "104px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px"}}>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", color: "hsl(var(--pa-link))"}}>01 · Leadpath</span>
</div>
<h2 id="lp-h" className="h2" style={{margin: "0", fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.02em"}}>Real-time lead operations, under your brand.</h2>
<p style={{margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3D5566"}}>Leadpath is being developed to help lead-generation teams manage campaigns, connect acquisition sources, qualify incoming leads, and route them to buyers through a configurable workflow.</p>
<ul className="gfeat" style={{margin: "0", padding: "0", listStyle: "none"}}>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DCE6EC", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-lead-tint))", color: "hsl(var(--pa-link))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect><path d="M10 6.5h4a3 3 0 0 1 3 3V14"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Campaign and buyer workflows</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DCE6EC", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-lead-tint))", color: "hsl(var(--pa-link))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Connections to acquisition sources</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DCE6EC", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-lead-tint))", color: "hsl(var(--pa-link))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Real-time API and lead routing</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DCE6EC", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-lead-tint))", color: "hsl(var(--pa-link))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h12l-3-3M20 17H8l3 3"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Ping &amp; Post and Host &amp; Post workflows</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DCE6EC", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-lead-tint))", color: "hsl(var(--pa-link))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path><path d="M9 12l2 2 4-4"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Fraud scoring and AI signals</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DCE6EC", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-lead-tint))", color: "hsl(var(--pa-link))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"></rect><path d="M8 16v-3M12 16V9M16 16v-5"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Lead and buyer-outcome reporting</span></li>
</ul>
<div style={{paddingTop: "4px"}}>
<a className="btn" href="#contact" onClick={pickLeadpath} style={{display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", minHeight: "54px", padding: "0 28px", background: "hsl(var(--pa-link))", color: "#FFFFFF", borderRadius: "8px", fontWeight: "600", fontSize: "16px", textDecoration: "none"}}>Discuss a Leadpath pilot
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
</div>
</div>
<figure style={{margin: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{position: "relative", background: "hsl(var(--pa-lead-surface))", borderRadius: "22px", padding: "28px"}}>
<div style={{borderRadius: "12px", overflow: "hidden", background: "#FFFFFF", boxShadow: "0 30px 60px -30px hsl(var(--pa-lead-shadow) / 0.45)", border: "1px solid hsl(var(--pa-lead-border))"}}>
<div style={{display: "flex", alignItems: "center", gap: "12px", padding: "10px 14px", background: "hsl(var(--pa-lead-toolbar))", borderBottom: "1px solid hsl(var(--pa-lead-divider))"}}>
<div style={{display: "flex", gap: "6px"}} aria-hidden="true"><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "hsl(var(--pa-lead-dot))"}}></span><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "hsl(var(--pa-lead-dot))"}}></span><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "hsl(var(--pa-lead-dot))"}}></span></div>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "hsl(var(--pa-lead-caption))"}}>leadpath · product walkthrough</span>
</div>
<video controls preload="none" playsInline poster="/__l5e/assets-v1/314fc1be-48f4-4ce8-a46e-7cbc04f5c3a0/leadpath_poster.jpg" aria-label="Leadpath product walkthrough video" style={{display: "block", width: "100%", aspectRatio: "16 / 9", background: "hsl(var(--pa-ink))"}}><source src="/__l5e/assets-v1/c2afa8e8-481f-4ddc-a475-ab73516dec95/leadpath_explainer.mp4" type="video/mp4" /></video>
</div>
<div className="chipa hidesm f2" aria-hidden="true" style={{display: "flex", alignItems: "center", gap: "8px", background: "#FFFFFF", border: "1px solid hsl(var(--pa-lead-border))", borderRadius: "10px", padding: "9px 12px", boxShadow: "0 14px 28px -16px hsl(var(--pa-lead-chip-shadow) / 0.5)", fontSize: "12px", fontWeight: "600", color: "hsl(var(--pa-link-hover))"}}><span style={{width: "18px", height: "18px", borderRadius: "99px", background: "hsl(var(--pa-focus))", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px"}}>✓</span>Consent verified</div>
<div className="chipb hidesm f3" aria-hidden="true" style={{display: "flex", alignItems: "center", gap: "10px", background: "hsl(var(--pa-ink))", borderRadius: "10px", padding: "9px 12px", boxShadow: "0 14px 28px -14px rgba(0,0,0,0.5)", fontSize: "12px", fontWeight: "600", color: "#FFFFFF"}}>Ping &amp; Post<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "hsl(var(--pa-action-ink))", background: "hsl(var(--pa-highlight))", borderRadius: "4px", padding: "2px 6px"}}>ON</span></div>
</div>
<figcaption style={{fontSize: "13px", lineHeight: "1.5", color: "#5B7080"}}>Leadpath walkthrough · 2:26. Screens are illustrative; sources, integrations and features shown are in development and not yet generally available.</figcaption>
<details style={{border: "1px solid #DCE6EC", borderRadius: "10px", padding: "0 16px", background: "#F9FBFC"}}>
<summary style={{minHeight: "44px", display: "flex", alignItems: "center", fontWeight: "600", fontSize: "14px", color: "hsl(var(--pa-ink))"}}>Transcript &amp; scene description</summary>
<div style={{paddingBottom: "16px", fontSize: "14px", lineHeight: "1.6", color: "#3D5566"}}>
<ol style={{margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px"}}>
<li>Acquisition sources such as search, social, programmatic, native, affiliate and publisher traffic connect into Leadpath.</li>
<li>White-label lead configuration: choose sources, verticals and a delivery model (Ping &amp; Post or Host &amp; Post), then apply qualification steps — consent check, input and duplicate checks, fraud risk signals, campaign qualification, and buyer decision and delivery.</li>
<li>Real-time API: an inbound lead request is validated, screened, matched to buyers and posted, with an event trace of each step.</li>
<li>Ping &amp; Post: a valid lead is pinged to buyers, matching buyers respond, and the selected buyer accepts.</li>
<li>Host &amp; Post: a hosted form leads to qualification, a lead post and the partner’s response.</li>
<li>Leadpath dashboard with demo data showing requests, qualified leads, buyer responses and recent activity.</li>
<li>Closing line: “Your traffic. Your brand. Real-time leads.”</li>
</ol>
</div>
</details>
</figure>
</div>
</section>

{/* CHATSTREET */}
<section id="chatstreet" aria-labelledby="cs-h" style={{background: "#F7F5F0", borderTop: "1px solid #E8E3D8", borderBottom: "1px solid #E8E3D8", scrollMarginTop: "72px"}}>
<div className="wrap g2" style={{paddingTop: "104px", paddingBottom: "104px"}}>
<figure className="rev" style={{margin: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{position: "relative", background: "#1E4635", borderRadius: "22px", padding: "28px"}}>
<div style={{borderRadius: "12px", overflow: "hidden", background: "#F2EEE7", boxShadow: "0 30px 60px -24px rgba(0,0,0,0.55)"}}>
<div style={{display: "flex", alignItems: "center", gap: "12px", padding: "10px 14px", background: "#FBF9F5", borderBottom: "1px solid #E8E3D8"}}>
<div style={{display: "flex", gap: "6px"}} aria-hidden="true"><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "#DCD5C8"}}></span><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "#DCD5C8"}}></span><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "#DCD5C8"}}></span></div>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#6B6455"}}>chatstreet · explainer</span>
</div>
<video controls preload="none" playsInline poster="/__l5e/assets-v1/c9cb6019-755c-40a2-9caa-0cabdaedbbd5/chatstreet_poster.jpg" aria-label="ChatStreet explainer video" style={{display: "block", width: "100%", aspectRatio: "16 / 9", background: "#F2EEE7"}}><source src="/__l5e/assets-v1/27e56b19-9f25-4da2-9a89-c2695cf7677a/chatstreet_explainer.mp4" type="video/mp4" /></video>
</div>
<div className="chipb hidesm f2" aria-hidden="true" style={{display: "flex", alignItems: "center", gap: "8px", background: "#FFFFFF", borderRadius: "10px", padding: "9px 12px", boxShadow: "0 14px 28px -14px rgba(0,0,0,0.45)", fontSize: "12px", fontWeight: "600", color: "#1E4635"}}><span style={{fontSize: "9px", fontWeight: "700", letterSpacing: "0.08em", color: "#5A4300", background: "#F6E7B8", borderRadius: "4px", padding: "2px 6px"}}>SPONSORED</span>Always clearly labelled</div>
</div>
<figcaption style={{fontSize: "13px", lineHeight: "1.5", color: "#6B6455"}}>ChatStreet explainer · 0:45. Campaign figures shown in the video are demo data.</figcaption>
<details style={{border: "1px solid #E3DDD0", borderRadius: "10px", padding: "0 16px", background: "#FFFFFF"}}>
<summary style={{minHeight: "44px", display: "flex", alignItems: "center", fontWeight: "600", fontSize: "14px", color: "hsl(var(--pa-ink))"}}>Transcript &amp; scene description</summary>
<div style={{paddingBottom: "16px", fontSize: "14px", lineHeight: "1.6", color: "#3D5566"}}>
<ol style={{margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px"}}>
<li>Title: ChatStreet — conversational advertising for publisher content.</li>
<li>A publisher article appears with an “Ask this page” assistant beside it.</li>
<li>The assistant uses the article as context; a reader asks a question and receives a relevant answer.</li>
<li>Suggested follow-up questions appear. A note reads “AI guidance · Sponsored suggestions are always labelled.”</li>
<li>A campaign console for a demo campaign shows conversations, qualified intent, sponsored suggestion engagement, leads captured and a live event stream.</li>
<li>The journey is summarised as impression → conversation → intent → lead event.</li>
</ol>
</div>
</details>
</figure>
<div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px"}}>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#2C6A4F"}}>02 · ChatStreet</span>
<span style={{fontSize: "12px", fontWeight: "600", color: "#1E4635", background: "#EAF5D0", borderRadius: "999px", padding: "5px 10px"}}>Live demo · Pilot discussions open</span>
</div>
<h2 id="cs-h" className="h2" style={{margin: "0", fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.02em"}}>Turn publisher content into conversation.</h2>
<p style={{margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3D5566"}}>ChatStreet adds an AI-powered conversational experience alongside publisher content. Readers can ask questions about an article, explore relevant sponsored suggestions, and continue the conversation in context. Sponsorship remains clearly labelled, and campaign activity can be viewed from impression through conversation, intent, and lead events.</p>
<ul className="gfeat" style={{margin: "0", padding: "0", listStyle: "none"}}>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #E3DDD0", borderRadius: "12px", background: "#FFFFFF"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "#1E4635", color: "#D4EE7C", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Article-aware conversations</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #E3DDD0", borderRadius: "12px", background: "#FFFFFF"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "#1E4635", color: "#D4EE7C", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Suggested questions and follow-ups</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #E3DDD0", borderRadius: "12px", background: "#FFFFFF"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "#1E4635", color: "#D4EE7C", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12V4h8l10 10-8 8z"></path><circle cx="7.5" cy="7.5" r="1.5"></circle></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Clearly labelled sponsored suggestions</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #E3DDD0", borderRadius: "12px", background: "#FFFFFF"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "#1E4635", color: "#D4EE7C", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Publisher campaign activity and lead-event visibility</span></li>
</ul>
<div role="img" aria-label="Campaign activity stages: impression, conversation, intent, lead event" style={{display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "0", background: "#FFFFFF", border: "1px solid #E3DDD0", borderRadius: "12px", overflow: "hidden", fontSize: "12px", fontWeight: "600", textAlign: "center"}}>
<span style={{padding: "12px 6px", borderRight: "1px solid #EEE9DF"}}><span style={{display: "block", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#8A8270"}}>01</span>Impression</span>
<span style={{padding: "12px 6px", borderRight: "1px solid #EEE9DF"}}><span style={{display: "block", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#8A8270"}}>02</span>Conversation</span>
<span style={{padding: "12px 6px", borderRight: "1px solid #EEE9DF"}}><span style={{display: "block", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#8A8270"}}>03</span>Intent</span>
<span style={{padding: "12px 6px", background: "#1E4635", color: "#FFFFFF"}}><span style={{display: "block", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#D4EE7C"}}>04</span>Lead event</span>
</div>
<div className="ctas" style={{display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "4px"}}>
<a className="btn" href="https://chatstreet.theaudiencestreet.com/" target="_blank" rel="noopener" style={{display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", minHeight: "54px", padding: "0 28px", background: "#1E4635", color: "#FFFFFF", borderRadius: "8px", fontWeight: "600", fontSize: "16px", textDecoration: "none"}}>View the live experience
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg><span style={{position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)"}}>(opens in a new tab)</span></a>
<a className="btn" href="#contact" onClick={pickChat} style={{display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "54px", padding: "0 28px", background: "#FFFFFF", color: "hsl(var(--pa-ink))", border: "1px solid #CFC8BB", borderRadius: "8px", fontWeight: "600", fontSize: "16px", textDecoration: "none"}}>Discuss a ChatStreet pilot</a>
</div>
</div>
</div>
</section>

{/* DSP & CURATION */}
<section id="dsp" aria-labelledby="dsp-h" style={{background: "#FFFFFF", scrollMarginTop: "72px"}}>
<div className="wrap g2" style={{paddingTop: "104px", paddingBottom: "104px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px"}}>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", color: "hsl(var(--pa-media-primary))"}}>03 · DSP &amp; Curation</span>
<span style={{fontSize: "12px", fontWeight: "600", color: "hsl(var(--pa-media-ink))", background: "hsl(var(--pa-media-tint))", borderRadius: "999px", padding: "5px 10px"}}>Platform + managed service</span>
</div>
<h2 id="dsp-h" className="h2" style={{margin: "0", fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.02em"}}>Plan and activate campaigns with curated audiences.</h2>
<p style={{margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3D5566"}}>The Audience Street combines programmatic media planning and campaign execution with audience and inventory curation. We help advertisers reach relevant audiences across digital channels, supported by hands-on trading expertise and campaign reporting.</p>
<ul className="gfeat" style={{margin: "0", padding: "0", listStyle: "none"}}>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DDE2F0", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-media-tint))", color: "hsl(var(--pa-media-primary))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.5"></circle><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Audience and inventory curation</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DDE2F0", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-media-tint))", color: "hsl(var(--pa-media-primary))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M3 10h18M8 3v4M16 3v4"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Campaign planning and activation</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DDE2F0", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-media-tint))", color: "hsl(var(--pa-media-primary))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="12" rx="2"></rect><path d="M8 21h8"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Display, video, mobile, and CTV/OTT opportunities</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DDE2F0", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-media-tint))", color: "hsl(var(--pa-media-primary))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Managed programmatic trading</span></li>
<li style={{display: "flex", gap: "12px", alignItems: "center", padding: "12px", border: "1px solid #DDE2F0", borderRadius: "12px"}}><span aria-hidden="true" style={{flex: "none", width: "34px", height: "34px", borderRadius: "9px", background: "hsl(var(--pa-media-tint))", color: "hsl(var(--pa-media-primary))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"></rect><path d="M8 16v-3M12 16V9M16 16v-5"></path></svg></span><span style={{fontSize: "15px", fontWeight: "500", lineHeight: "1.35"}}>Campaign performance reporting</span></li>
</ul>
<div style={{paddingTop: "4px"}}>
<a className="btn" href="#contact" onClick={pickDsp} style={{display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", minHeight: "54px", padding: "0 28px", background: "hsl(var(--pa-media-primary))", color: "#FFFFFF", borderRadius: "8px", fontWeight: "600", fontSize: "16px", textDecoration: "none"}}>Plan a campaign with us
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
</div>
</div>
<figure style={{margin: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{position: "relative", background: "hsl(var(--pa-media-surface))", borderRadius: "22px", padding: "28px"}}>
<div style={{position: "relative", borderRadius: "12px", overflow: "hidden", background: "#FFFFFF", boxShadow: "0 30px 60px -30px hsl(var(--pa-media-shadow) / 0.45)", border: "1px solid hsl(var(--pa-media-border))"}}>
<div style={{display: "flex", alignItems: "center", gap: "12px", padding: "10px 14px", background: "#F6F8FC", borderBottom: "1px solid #E3E7F3"}}>
<div style={{display: "flex", gap: "6px"}} aria-hidden="true"><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "#D5DCE6"}}></span><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "#D5DCE6"}}></span><span style={{width: "9px", height: "9px", borderRadius: "99px", background: "#D5DCE6"}}></span></div>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#5B6B85"}}>tas-dsp-curation-demo.mp4 · placeholder</span>
</div>
{/* 16:9 video slot: illustrative UI behind a placeholder play control */}
<div role="img" aria-label="Video placeholder: TAS DSP and Audience Curation product video to be added" style={{position: "relative", aspectRatio: "16 / 9", background: "#F6F8FC", overflow: "hidden"}}>
<div aria-hidden="true" style={{position: "absolute", inset: "0", padding: "18px", display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 3fr)", gap: "14px", opacity: "0.55"}}>
<div style={{background: "#FFFFFF", border: "1px solid #E3E7F3", borderRadius: "10px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px"}}>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "#5B6B85"}}>AUDIENCE</span>
<span style={{height: "22px", borderRadius: "6px", background: "hsl(var(--pa-media-tint))"}}></span><span style={{height: "22px", borderRadius: "6px", background: "hsl(var(--pa-media-tint))"}}></span><span style={{height: "22px", borderRadius: "6px", background: "hsl(var(--pa-media-tint))", width: "70%"}}></span>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "#5B6B85", paddingTop: "4px"}}>INVENTORY</span>
<span style={{height: "22px", borderRadius: "6px", background: "#EEF1F6"}}></span><span style={{height: "22px", borderRadius: "6px", background: "#EEF1F6", width: "80%"}}></span>
</div>
<div style={{background: "#FFFFFF", border: "1px solid #E3E7F3", borderRadius: "10px", padding: "12px", display: "flex", flexDirection: "column", gap: "10px"}}>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "#5B6B85"}}>CHANNEL PLAN</span>
<div style={{display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "6px"}}><span style={{height: "30px", borderRadius: "6px", background: "hsl(var(--pa-media-primary))"}}></span><span style={{height: "30px", borderRadius: "6px", background: "hsl(var(--pa-media-chart-strong))"}}></span><span style={{height: "30px", borderRadius: "6px", background: "hsl(var(--pa-media-chart))"}}></span><span style={{height: "30px", borderRadius: "6px", background: "hsl(var(--pa-media-chart-muted))"}}></span></div>
<span style={{height: "8px", borderRadius: "99px", background: "#EEF1F6"}}></span><span style={{height: "8px", borderRadius: "99px", background: "#EEF1F6", width: "75%"}}></span>
<div style={{flex: "1", borderRadius: "8px", background: "#F6F8FC", border: "1px dashed hsl(var(--pa-media-border))"}}></div>
</div>
</div>
<div style={{position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px", textAlign: "center", padding: "20px"}}>
<span aria-hidden="true" style={{width: "68px", height: "68px", borderRadius: "999px", background: "hsl(var(--pa-media-primary))", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px -10px hsl(var(--pa-media-play-shadow) / 0.6)"}}><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"></path></svg></span>
<span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: "0.08em", color: "hsl(var(--pa-media-ink))", background: "#FFFFFF", border: "1px solid hsl(var(--pa-media-border))", borderRadius: "6px", padding: "6px 10px"}}>VIDEO PLACEHOLDER · tas-dsp-curation-demo.mp4</span>
</div>
</div>
</div>
<div className="chipa hidesm f2" aria-hidden="true" style={{display: "flex", alignItems: "center", gap: "8px", background: "#FFFFFF", border: "1px solid hsl(var(--pa-media-border))", borderRadius: "10px", padding: "9px 12px", boxShadow: "0 14px 28px -16px hsl(var(--pa-media-chip-shadow) / 0.5)", fontSize: "12px", fontWeight: "600", color: "hsl(var(--pa-media-ink))"}}><span style={{width: "8px", height: "8px", borderRadius: "2px", background: "hsl(var(--pa-media-primary))"}}></span>CTV/OTT</div>
<div className="chipb hidesm f3" aria-hidden="true" style={{display: "flex", alignItems: "center", gap: "8px", background: "hsl(var(--pa-ink))", borderRadius: "10px", padding: "9px 12px", boxShadow: "0 14px 28px -14px rgba(0,0,0,0.5)", fontSize: "12px", fontWeight: "600", color: "#FFFFFF"}}>Managed trading desk</div>
</div>
<figcaption style={{fontSize: "13px", lineHeight: "1.5", color: "#5B7080"}}>DSP &amp; Audience Curation walkthrough · [VIDEO TO BE ADDED — replace with product video, poster and captions]</figcaption>
</figure>
</div>
</section>

{/* HOW WE WORK */}
<section aria-labelledby="how-h" className="gridbg" style={{color: "#FFFFFF"}}>
<div className="wrap" style={{paddingTop: "96px", paddingBottom: "96px", display: "flex", flexDirection: "column", gap: "48px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "12px", maxWidth: "720px"}}>
<p style={{margin: "0", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", color: "hsl(var(--pa-inverse-label))"}}>How we work</p>
<h2 id="how-h" className="h2" style={{margin: "0", fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.02em", color: "#FFFFFF"}}>From business goal to measured outcome.</h2>
</div>
<ol className="g4" style={{margin: "0", padding: "0", listStyle: "none"}}>
<li style={{display: "flex", flexDirection: "column", gap: "14px", padding: "26px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "16px"}}>
<div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}><span aria-hidden="true" style={{width: "44px", height: "44px", borderRadius: "12px", background: "hsl(var(--pa-action-tint) / 0.14)", color: "hsl(var(--pa-highlight))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg></span><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "hsl(var(--pa-inverse-subtle))"}}>01</span></div>
<span style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "22px"}}>Understand</span>
<span style={{fontSize: "15px", lineHeight: "1.6", color: "hsl(var(--pa-inverse-muted))"}}>Align on the business goal and audience.</span>
</li>
<li style={{display: "flex", flexDirection: "column", gap: "14px", padding: "26px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "16px"}}>
<div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}><span aria-hidden="true" style={{width: "44px", height: "44px", borderRadius: "12px", background: "hsl(var(--pa-media-icon-tint) / 0.16)", color: "hsl(var(--pa-media-icon))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16M7 12h10M10 18h4"></path></svg></span><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "hsl(var(--pa-inverse-subtle))"}}>02</span></div>
<span style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "22px"}}>Curate</span>
<span style={{fontSize: "15px", lineHeight: "1.6", color: "hsl(var(--pa-inverse-muted))"}}>Select the right inventory, audience, and campaign approach.</span>
</li>
<li style={{display: "flex", flexDirection: "column", gap: "14px", padding: "26px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "16px"}}>
<div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}><span aria-hidden="true" style={{width: "44px", height: "44px", borderRadius: "12px", background: "rgba(212,238,124,0.14)", color: "#D4EE7C", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"></path></svg></span><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "hsl(var(--pa-inverse-subtle))"}}>03</span></div>
<span style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "22px"}}>Activate</span>
<span style={{fontSize: "15px", lineHeight: "1.6", color: "hsl(var(--pa-inverse-muted))"}}>Launch through the appropriate platform or managed workflow.</span>
</li>
<li style={{display: "flex", flexDirection: "column", gap: "14px", padding: "26px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "16px"}}>
<div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}><span aria-hidden="true" style={{width: "44px", height: "44px", borderRadius: "12px", background: "hsl(var(--pa-action-tint) / 0.14)", color: "hsl(var(--pa-highlight))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path></svg></span><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "hsl(var(--pa-inverse-subtle))"}}>04</span></div>
<span style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "22px"}}>Measure</span>
<span style={{fontSize: "15px", lineHeight: "1.6", color: "hsl(var(--pa-inverse-muted))"}}>Review delivery, engagement, leads, and campaign outcomes.</span>
</li>
</ol>
</div>
</section>

{/* ABOUT */}
<section id="about" aria-labelledby="about-h" style={{background: "#FFFFFF", scrollMarginTop: "72px"}}>
<div className="wrap g2" style={{paddingTop: "104px", paddingBottom: "96px", alignItems: "start"}}>
<div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
<p style={{margin: "0", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", color: "hsl(var(--pa-link))"}}>About</p>
<h2 id="about-h" className="h2" style={{margin: "0", fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.02em"}}>A media and ad-tech company.</h2>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
<p style={{margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3D5566"}}>The Audience Street combines programmatic expertise, audience curation, campaign execution, and technology. Our managed services team plans, runs and optimises programmatic campaigns, and we build our own products where they help teams connect audiences with relevant experiences.</p>
<div className="g3" style={{gap: "12px"}}>
<div style={{padding: "18px", border: "1px solid #DCE6EC", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "4px"}}><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", letterSpacing: "0.08em", color: "#5B7080"}}>UNITED STATES</span><span style={{fontWeight: "600"}}>Somerset, NJ</span></div>
<div style={{padding: "18px", border: "1px solid #DCE6EC", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "4px"}}><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", letterSpacing: "0.08em", color: "#5B7080"}}>INDIA</span><span style={{fontWeight: "600"}}>Hyderabad</span></div>
<div style={{padding: "18px", border: "1px solid #DCE6EC", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "4px"}}><span style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", letterSpacing: "0.08em", color: "#5B7080"}}>UAE</span><span style={{fontWeight: "600"}}>Fujairah</span></div>
</div>
</div>
</div>
</section>

{/* CONTACT */}
<section id="contact" aria-labelledby="contact-h" style={{background: "#F5F8FA", borderTop: "1px solid #E1E9EE", scrollMarginTop: "72px"}}>
<div className="wrap gcontact" style={{paddingTop: "96px", paddingBottom: "96px"}}>
<div className="gridbg" style={{borderRadius: "20px", padding: "36px", color: "#FFFFFF", display: "flex", flexDirection: "column", gap: "28px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
<p style={{margin: "0", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", color: "hsl(var(--pa-inverse-label))"}}>Contact</p>
<h2 id="contact-h" className="h2" style={{margin: "0", fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.02em", color: "#FFFFFF"}}>Talk to our team.</h2>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "hsl(var(--pa-inverse-muted))"}}>Tell us about your goals and which platform you’re interested in. We’ll get back to you at your work email.</p>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "10px", fontSize: "16px"}}>
<a href="mailto:support@theaudiencestreet.com" style={{display: "flex", alignItems: "center", gap: "12px", color: "#FFFFFF", textDecoration: "none", minHeight: "44px"}}>
<span aria-hidden="true" style={{flex: "none", width: "40px", height: "40px", borderRadius: "10px", background: "hsl(var(--pa-action-tint) / 0.14)", color: "hsl(var(--pa-highlight))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg></span>
<span>support@theaudiencestreet.com</span></a>
<a href="tel:+919014426692" style={{display: "flex", alignItems: "center", gap: "12px", color: "#FFFFFF", textDecoration: "none", minHeight: "44px"}}>
<span aria-hidden="true" style={{flex: "none", width: "40px", height: "40px", borderRadius: "10px", background: "hsl(var(--pa-action-tint) / 0.14)", color: "hsl(var(--pa-highlight))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"></path></svg></span>
<span>+91 90144 26692</span></a>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "14px", borderTop: "1px solid rgba(255,255,255,0.14)", paddingTop: "22px", marginTop: "auto"}}>
<div style={{fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", letterSpacing: "0.08em", color: "hsl(var(--pa-inverse-subtle))"}}>OFFICES</div>
<div style={{fontSize: "14px", lineHeight: "1.55"}}><div style={{fontWeight: "600"}}>United States</div><div style={{color: "hsl(var(--pa-inverse-muted))"}}>220 Davidson Avenue, Somerset, NJ 08873</div></div>
<div style={{fontSize: "14px", lineHeight: "1.55"}}><div style={{fontWeight: "600"}}>India</div><div style={{color: "hsl(var(--pa-inverse-muted))"}}>WeWork Krishemerald, Hyderabad 500081</div></div>
<div style={{fontSize: "14px", lineHeight: "1.55"}}><div style={{fontWeight: "600"}}>UAE</div><div style={{color: "hsl(var(--pa-inverse-muted))"}}>18th Floor, Creative Tower, Hamad Ben Mohammed St., P.O. Box 4422, Fujairah</div></div>
</div>
</div>

<div style={{background: "#FFFFFF", border: "1px solid #DCE6EC", borderRadius: "20px", padding: "36px", boxShadow: "0 24px 48px -32px rgba(15,42,61,0.25)"}}>
{notSent && (<>
<form onSubmit={submit} style={{display: "flex", flexDirection: "column", gap: "18px"}}>
<div style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "22px"}}>Send us a message</div>
<div className="gform">
<div style={{display: "flex", flexDirection: "column", gap: "6px"}}><label htmlFor="f-name" style={{fontSize: "14px", fontWeight: "600"}}>Name</label><input id="f-name" className="field" type="text" name="name" autoComplete="name" required /></div>
<div style={{display: "flex", flexDirection: "column", gap: "6px"}}><label htmlFor="f-email" style={{fontSize: "14px", fontWeight: "600"}}>Work email</label><input id="f-email" className="field" type="email" name="email" autoComplete="email" required /></div>
</div>
<div className="gform">
<div style={{display: "flex", flexDirection: "column", gap: "6px"}}><label htmlFor="f-company" style={{fontSize: "14px", fontWeight: "600"}}>Company</label><input id="f-company" className="field" type="text" name="company" autoComplete="organization" /></div>
<div style={{display: "flex", flexDirection: "column", gap: "6px"}}><label htmlFor="f-interest" style={{fontSize: "14px", fontWeight: "600"}}>Interested in</label>
<select id="f-interest" className="field" name="interest" value={interest} onChange={onInterest}>
<option value="">Select an option</option>
<option value="leadpath">Leadpath</option>
<option value="chatstreet">ChatStreet</option>
<option value="dsp">TAS DSP &amp; Audience Curation Platform</option>
<option value="other">Something else</option>
</select></div>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "6px"}}><label htmlFor="f-msg" style={{fontSize: "14px", fontWeight: "600"}}>Message</label><textarea id="f-msg" className="field" name="message" rows={5} style={{resize: "vertical"}}></textarea></div>
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px"}}>
<span style={{fontSize: "13px", color: "#5B7080"}}>Opens your email app with your message ready to send to support@theaudiencestreet.com.</span>
<button className="btn" type="submit" style={{display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", minHeight: "54px", padding: "0 28px", background: "hsl(var(--pa-ink))", color: "#FFFFFF", border: "0", borderRadius: "8px", font: "inherit", fontWeight: "600", fontSize: "16px", cursor: "pointer"}}>Send message
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
</div>
</form>
</>)}
{sent && (<>
<div role="status" style={{display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px", padding: "24px 0"}}>
<span aria-hidden="true" style={{width: "48px", height: "48px", borderRadius: "999px", background: "hsl(var(--pa-lead-tint))", color: "hsl(var(--pa-link))", display: "flex", alignItems: "center", justifyContent: "center"}}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></span>
<span style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "24px"}}>Your email app should now be open.</span>
<span style={{fontSize: "16px", color: "#3D5566"}}>Press send there and our team will get back to you at your work email.</span>
<button type="button" onClick={reset} style={{minHeight: "44px", padding: "0 18px", background: "#FFFFFF", color: "hsl(var(--pa-ink))", border: "1px solid #C9D6DE", borderRadius: "8px", font: "inherit", fontWeight: "600", cursor: "pointer"}}>Send another message</button>
</div>
</>)}
</div>
</div>
</section>

{/* FOOTER */}
<footer style={{background: "hsl(var(--pa-inverse-surface))", color: "hsl(var(--pa-inverse-muted))"}}>
<div className="wrap" style={{paddingTop: "40px", paddingBottom: "40px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px"}}>
<div style={{display: "flex", alignItems: "center", gap: "10px"}}>
<img src={tasLogo} alt="" style={{width: "30px", height: "30px", borderRadius: "8px", padding: "3px", background: "#FFFFFF"}} />
<span style={{fontFamily: "'Inter Tight', Inter, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: "0.08em", color: "#FFFFFF"}}>THE AUDIENCE STREET</span>
</div>
<nav aria-label="Footer" style={{display: "flex", flexWrap: "wrap", gap: "20px", fontSize: "14px"}}>
<a href="#leadpath" style={{color: "hsl(var(--pa-inverse-muted))", textDecoration: "none"}}>Leadpath</a>
<a href="#chatstreet" style={{color: "hsl(var(--pa-inverse-muted))", textDecoration: "none"}}>ChatStreet</a>
<a href="#dsp" style={{color: "hsl(var(--pa-inverse-muted))", textDecoration: "none"}}>DSP &amp; Curation</a>
<a href="#about" style={{color: "hsl(var(--pa-inverse-muted))", textDecoration: "none"}}>About</a>
<a href="#contact" style={{color: "hsl(var(--pa-inverse-muted))", textDecoration: "none"}}>Contact</a>
<a href="https://dsp.audiencestreet.ai/login" style={{color: "hsl(var(--pa-inverse-muted))", textDecoration: "none"}}>DSP Login</a>
<Link to="/privacy-policy" style={{color: "hsl(var(--pa-inverse-muted))", textDecoration: "none"}}>Privacy Policy</Link>
<Link to="/terms-conditions" style={{color: "hsl(var(--pa-inverse-muted))", textDecoration: "none"}}>Terms &amp; Conditions</Link>
</nav>
<span style={{fontSize: "13px", color: "hsl(var(--pa-inverse-subtle))"}}>© 2026 The Audience Street. All rights reserved.</span>
</div>
<div className="wrap" style={{paddingBottom: "36px"}}>
<p style={{margin: 0, paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: "13px", lineHeight: 1.6, color: "hsl(var(--pa-inverse-subtle))", textAlign: "center", maxWidth: "900px", marginLeft: "auto", marginRight: "auto"}}>
The Audience Street is registered at 220 Davidson Avenue, Somerset, NJ 08873, United States. All orders and transactions processed through this website are governed by the laws of the State of New Jersey, United States. Payments are processed in USD unless otherwise stated at checkout.
</p>
</div>
</footer>

</div>
  );
};

export default PlumAmberHome;
