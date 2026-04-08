import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600;700&family=Fira+Code:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:          #080B12;
    --bg2:         #0D1117;
    --bg3:         #111620;
    --surface:     #141920;
    --surface2:    #1A2030;
    --surface3:    #1F2738;
    --border:      rgba(255,255,255,.07);
    --border2:     rgba(255,255,255,.13);
    --border3:     rgba(255,255,255,.22);
    --cyan:        #00D4FF;
    --cyan-dim:    rgba(0,212,255,.12);
    --cyan-glow:   rgba(0,212,255,.25);
    --blue:        #3B82F6;
    --blue-dim:    rgba(59,130,246,.12);
    --violet:      #8B5CF6;
    --violet-dim:  rgba(139,92,246,.12);
    --violet-glow: rgba(139,92,246,.3);
    --emerald:     #10B981;
    --emerald-dim: rgba(16,185,129,.12);
    --rose:        #F43F5E;
    --rose-dim:    rgba(244,63,94,.12);
    --amber:       #F59E0B;
    --amber-dim:   rgba(245,158,11,.12);
    --text:        #F1F5F9;
    --text2:       #CBD5E1;
    --muted:       #64748B;
    --hint:        #475569;
    --r-sm:   8px;
    --r-md:   14px;
    --r-lg:   20px;
    --r-xl:   28px;
    --r-2xl:  36px;
    --glow-cyan:   0 0 30px rgba(0,212,255,.18), 0 0 60px rgba(0,212,255,.08);
    --glow-violet: 0 0 30px rgba(139,92,246,.2),  0 0 60px rgba(139,92,246,.09);
  }

  html, body { height: 100%; background: var(--bg); color: var(--text); font-family: 'Outfit', sans-serif; }

  body::before {
    content: ''; position: fixed; inset: 0; z-index: 0;
    background-image: linear-gradient(rgba(0,212,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,.03) 1px, transparent 1px);
    background-size: 48px 48px; pointer-events: none;
  }
  body::after {
    content: ''; position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background:
      radial-gradient(ellipse 60% 50% at 15% 25%, rgba(139,92,246,.08) 0%, transparent 60%),
      radial-gradient(ellipse 50% 40% at 85% 70%, rgba(0,212,255,.07) 0%, transparent 60%),
      radial-gradient(ellipse 45% 35% at 50% 5%,  rgba(59,130,246,.05) 0%, transparent 60%);
    animation: orbDrift 18s ease-in-out infinite alternate;
  }
  @keyframes orbDrift { from{transform:scale(1) rotate(0deg)} to{transform:scale(1.06) rotate(2deg)} }

  #icon-canvas { position:fixed; inset:0; pointer-events:none; z-index:0; overflow:hidden; }
  .float-fig { position:absolute; bottom:-140px; opacity:0; animation: ascend linear infinite; will-change: transform, opacity; }
  @keyframes ascend {
    0%   { opacity:0;    transform:translateY(0)      rotate(-4deg) scale(.88); }
    5%   { opacity:.14; }
    75%  { opacity:.09; }
    100% { opacity:0;    transform:translateY(-105vh) rotate(10deg) scale(1.08); }
  }

  .r-float { animation: rFloat 2.8s ease-in-out infinite; }
  .r-ant   { transform-origin:28px 5px; animation: antWiggle 1.8s ease-in-out infinite; }
  .r-eyeL  { transform-origin:19px 27px; animation: blink 4s ease-in-out infinite; }
  .r-eyeR  { transform-origin:37px 27px; animation: blink 4s .6s ease-in-out infinite; }
  .r-scan  { animation: scanPulse 2s ease-in-out infinite; }
  @keyframes rFloat   { 0%,100%{transform:translateY(0px)}  50%{transform:translateY(-9px)} }
  @keyframes antWiggle{ 0%,100%{transform:rotate(-12deg)}   50%{transform:rotate(12deg)} }
  @keyframes blink    { 0%,88%,100%{transform:scaleY(1)} 94%{transform:scaleY(.08)} }
  @keyframes scanPulse{ 0%,100%{opacity:.6} 50%{opacity:1;filter:brightness(1.5)} }

  .h-legL  { transform-origin:18px 44px; animation:legL .85s ease-in-out infinite alternate; }
  .h-legR  { transform-origin:30px 44px; animation:legR .85s ease-in-out infinite alternate; }
  .h-armL  { transform-origin:14px 26px; animation:legR .85s ease-in-out infinite alternate; }
  .h-armR  { transform-origin:34px 26px; animation:legL .85s ease-in-out infinite alternate; }
  .h-body  { animation:bodyBob .85s ease-in-out infinite alternate; }
  @keyframes legL    { from{transform:rotate(-24deg)} to{transform:rotate(24deg)} }
  @keyframes legR    { from{transform:rotate(24deg)}  to{transform:rotate(-24deg)} }
  @keyframes bodyBob { from{transform:translateY(0)} to{transform:translateY(-2.5px)} }

  .app { position:relative; z-index:1; min-height:100vh; padding:3rem 1.5rem 7rem; }

  @keyframes slideDown { from{opacity:0;transform:translateY(-36px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeUp    { from{opacity:0;transform:translateY(44px)}  to{opacity:1;transform:translateY(0)} }
  @keyframes popIn     { from{opacity:0;transform:scale(.4) rotate(-10deg)} to{opacity:1;transform:scale(1) rotate(0)} }
  @keyframes pulse2    { 0%,100%{opacity:1} 50%{opacity:.2} }
  @keyframes spin      { to{transform:rotate(360deg)} }
  @keyframes shimmerDk { from{background-position:200% 0} to{background-position:-200% 0} }
  @keyframes slideInL  { from{opacity:0;transform:translateX(-24px)} to{opacity:1;transform:translateX(0)} }
  @keyframes bounceIn  { 0%{opacity:0;transform:scale(.3)} 65%{transform:scale(1.1)} 100%{opacity:1;transform:scale(1)} }
  @keyframes checkPop  { 0%{opacity:0;transform:scale(0)rotate(-30deg)} 70%{transform:scale(1.25)rotate(5deg)} 100%{opacity:1;transform:scale(1)} }
  @keyframes borderGlow{ 0%,100%{box-shadow:0 0 0 1px rgba(0,212,255,.25),var(--glow-cyan)} 50%{box-shadow:0 0 0 1px rgba(139,92,246,.35),var(--glow-violet)} }
  @keyframes glowLine  { from{background-position:0% 50%} to{background-position:100% 50%} }
  @keyframes successRing{ 0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,.3)} 50%{box-shadow:0 0 0 10px rgba(16,185,129,0)} }

  .header { text-align:center; margin-bottom:4rem; animation:slideDown 1s cubic-bezier(.16,1,.3,1); }

  .status-badge {
    display:inline-flex; align-items:center; gap:.55rem;
    background:rgba(0,212,255,.06); border:1px solid rgba(0,212,255,.22); color:var(--cyan);
    font-family:'Fira Code',monospace; font-size:.6rem; letter-spacing:.2em; text-transform:uppercase;
    padding:.45rem 1.3rem; border-radius:100px; margin-bottom:1.6rem;
    box-shadow:0 0 20px rgba(0,212,255,.12); animation:borderGlow 4s ease-in-out infinite;
  }
  .status-dot { width:7px; height:7px; border-radius:50%; background:var(--cyan); animation:pulse2 1.6s infinite; box-shadow:0 0 8px var(--cyan); }

  .main-title { font-family:'Syne',sans-serif; font-size:clamp(2.8rem,7vw,5rem); font-weight:800; letter-spacing:-.03em; line-height:1.04; color:var(--text); }
  .title-accent { background:linear-gradient(135deg, var(--cyan) 0%, var(--violet) 60%, var(--blue) 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-size:200% 200%; animation:glowLine 4s linear infinite; }
  .title-italic { font-style:italic; opacity:.85; }

  .subtitle { color:var(--muted); font-size:.78rem; margin-top:1rem; font-family:'Fira Code',monospace; letter-spacing:.08em; display:inline-flex; align-items:center; gap:.5rem; }
  .subtitle-bar { width:24px; height:1px; background:var(--cyan); opacity:.5; }

  .hero-pills { display:flex; justify-content:center; flex-wrap:wrap; gap:.55rem; margin-top:1.8rem; }
  .hero-pill {
    display:inline-flex; align-items:center; gap:.45rem;
    background:var(--surface); border:1px solid var(--border2); color:var(--text2); font-size:.7rem; font-weight:500;
    padding:.38rem 1rem; border-radius:100px; font-family:'Outfit',sans-serif;
    transition:transform .2s, box-shadow .2s, border-color .2s, color .2s; cursor:default;
  }
  .hero-pill:hover { transform:translateY(-4px); border-color:rgba(0,212,255,.4); color:var(--cyan); box-shadow:0 8px 24px rgba(0,212,255,.12); }

  .card {
    max-width:780px; margin:0 auto; background:var(--surface); border:1px solid var(--border2); border-radius:var(--r-2xl);
    padding:2.8rem 3rem; box-shadow:0 24px 64px rgba(0,0,0,.45), 0 0 0 1px rgba(255,255,255,.03);
    animation:fadeUp 1s .2s cubic-bezier(.16,1,.3,1) both; position:relative; overflow:hidden;
  }
  .card::before {
    content:''; position:absolute; top:0; left:0; right:0; height:2px;
    background:linear-gradient(90deg, transparent, var(--cyan), var(--violet), var(--blue), transparent);
    background-size:200% 100%; animation:glowLine 3s linear infinite;
  }
  .card::after {
    content:''; position:absolute; bottom:-60px; right:-60px; width:220px; height:220px;
    background:radial-gradient(circle, rgba(139,92,246,.07) 0%, transparent 70%); border-radius:50%; pointer-events:none;
  }

  .section-label { display:flex; align-items:center; gap:.6rem; font-family:'Fira Code',monospace; font-size:.58rem; letter-spacing:.2em; text-transform:uppercase; color:var(--muted); margin-bottom:1.4rem; }
  .section-label-icon { font-size:.75rem; }
  .section-label::after { content:''; flex:1; height:1px; background:var(--border); }

  .form-row { display:grid; grid-template-columns:1fr 1fr; gap:1.5rem; margin-bottom:1.5rem; }
  @media(max-width:540px) { .form-row{grid-template-columns:1fr} .card{padding:2rem 1.4rem} }

  .form-group { display:flex; flex-direction:column; gap:.6rem; }
  .form-label { font-size:.6rem; font-weight:600; text-transform:uppercase; letter-spacing:.18em; color:var(--muted); font-family:'Fira Code',monospace; display:flex; align-items:center; gap:.5rem; }
  .label-chip { display:inline-flex; align-items:center; justify-content:center; width:22px; height:22px; border-radius:6px; background:var(--cyan-dim); border:1px solid rgba(0,212,255,.2); font-size:.8rem; }

  .form-select {
    appearance:none; background:var(--surface2); border:1px solid var(--border); color:var(--text2);
    font-family:'Outfit',sans-serif; font-size:.88rem; font-weight:400; padding:.88rem 2.6rem .88rem 1.1rem; border-radius:var(--r-md); cursor:pointer;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2364748b' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    background-repeat:no-repeat; background-position:right 1rem center;
    transition:border-color .2s, box-shadow .2s, transform .15s, background .2s; width:100%; outline:none;
  }
  .form-select option { background:var(--surface2); color:var(--text); }
  .form-select:hover { border-color:rgba(0,212,255,.35); background:var(--surface3); }
  .form-select:focus { border-color:var(--cyan); box-shadow:0 0 0 3px rgba(0,212,255,.1), 0 0 16px rgba(0,212,255,.08); transform:translateY(-1px); }

  .multi-wrapper { border:1px solid var(--border); border-radius:var(--r-md); background:var(--surface2); overflow:hidden; transition:border-color .2s, box-shadow .2s; }
  .multi-wrapper:focus-within { border-color:var(--cyan); box-shadow:0 0 0 3px rgba(0,212,255,.1); }

  .form-select-multi { appearance:none; background:transparent; border:none; color:var(--text2); font-family:'Outfit',sans-serif; font-size:.88rem; padding:.6rem; width:100%; height:162px; outline:none; cursor:pointer; }
  .form-select-multi option { padding:.45rem .8rem; background:var(--surface2); color:var(--text); }
  .form-select-multi option:checked { background:var(--cyan-dim); color:var(--cyan); }

  .tags { display:flex; flex-wrap:wrap; gap:.5rem; min-height:28px; margin-top:.55rem; }
  .tag {
    display:inline-flex; align-items:center; gap:.45rem;
    background:var(--cyan-dim); border:1px solid rgba(0,212,255,.25); color:var(--cyan);
    font-family:'Fira Code',monospace; font-size:.65rem; font-weight:500; padding:.3rem .85rem; border-radius:100px;
    animation:popIn .28s cubic-bezier(.34,1.56,.64,1); box-shadow:0 0 10px rgba(0,212,255,.1);
  }
  .tag-remove { cursor:pointer; opacity:.45; transition:opacity .15s, color .15s; background:none; border:none; color:var(--cyan); font-size:.82rem; padding:0; line-height:1; }
  .tag-remove:hover { opacity:1; color:var(--rose); }

  .divider { height:1px; margin:2.2rem 0; background:linear-gradient(90deg, transparent, var(--border2), transparent); position:relative; }
  .divider::after { content:'◆'; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); font-size:.5rem; color:var(--muted); background:var(--surface); padding:0 .8rem; }

  .btn {
    width:100%; padding:1.05rem 1.5rem; border:none; border-radius:var(--r-md); cursor:pointer;
    font-family:'Syne',sans-serif; font-size:.95rem; font-weight:700; letter-spacing:.04em;
    position:relative; overflow:hidden; transition:transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .25s;
    display:flex; align-items:center; justify-content:center; gap:.75rem;
    background:linear-gradient(135deg, #0891B2 0%, #7C3AED 100%); color:#fff;
    box-shadow:0 4px 24px rgba(0,212,255,.2), 0 1px 4px rgba(0,0,0,.4);
  }
  .btn::before { content:''; position:absolute; top:-50%; left:-60%; width:40%; height:200%; background:linear-gradient(90deg, transparent, rgba(255,255,255,.18), transparent); transform:skewX(-15deg); transition:left .55s; }
  .btn:hover::before { left:130%; }
  .btn::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg, rgba(255,255,255,.1), transparent 60%); pointer-events:none; }
  .btn:hover:not(:disabled) { transform:translateY(-3px) scale(1.01); box-shadow:0 14px 40px rgba(0,212,255,.28), 0 4px 16px rgba(124,58,237,.2); }
  .btn:active:not(:disabled) { transform:translateY(0) scale(.99); }
  .btn:disabled { opacity:.45; cursor:not-allowed; }

  .btn-icon { display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:8px; background:rgba(255,255,255,.15); transition:transform .3s, background .2s; font-size:.9rem; flex-shrink:0; }
  .btn:hover:not(:disabled) .btn-icon { transform:rotate(-12deg) scale(1.18); background:rgba(255,255,255,.25); }

  .btn-submit { margin-top:1.8rem; background:linear-gradient(135deg, #065F46 0%, #10B981 100%); box-shadow:0 4px 24px rgba(16,185,129,.18); }
  .btn-submit:hover:not(:disabled) { box-shadow:0 14px 40px rgba(16,185,129,.28); animation:successRing 1.5s infinite; }

  .spinner { width:18px; height:18px; border:2px solid rgba(255,255,255,.2); border-top-color:#fff; border-radius:50%; animation:spin .7s linear infinite; }

  .shimmer-line { background:linear-gradient(90deg, var(--surface2) 25%, rgba(0,212,255,.05) 50%, var(--surface2) 75%); background-size:200% 100%; animation:shimmerDk 1.5s infinite; border-radius:8px; margin:10px 0; }

  .results { margin-top:2.2rem; animation:fadeUp .6s cubic-bezier(.16,1,.3,1); }

  .results-header { display:flex; align-items:center; gap:.75rem; margin-bottom:1.6rem; font-size:.58rem; font-weight:500; text-transform:uppercase; letter-spacing:.22em; color:var(--muted); font-family:'Fira Code',monospace; }
  .results-header::before,.results-header::after { content:''; flex:1; height:1px; background:var(--border); }

  .question-item {
    display:flex; flex-direction:column; gap:.9rem; padding:1.25rem 1.5rem;
    background:var(--surface2); border:1px solid var(--border); border-radius:var(--r-lg); margin-bottom:.9rem;
    transition:border-color .25s, box-shadow .25s, transform .25s, background .25s;
    animation:slideInL .45s cubic-bezier(.16,1,.3,1) both; position:relative; overflow:hidden; cursor:default;
  }
  .question-item::before { content:''; position:absolute; left:0; top:0; bottom:0; width:0; background:linear-gradient(180deg, var(--cyan), var(--violet)); transition:width .3s cubic-bezier(.34,1.56,.64,1); border-radius:var(--r-lg) 0 0 var(--r-lg); }
  .question-item:focus-within::before { width:3px; }
  .question-item:focus-within { border-color:rgba(0,212,255,.3); background:var(--surface3); box-shadow:0 8px 32px rgba(0,0,0,.3), 0 0 0 1px rgba(0,212,255,.1); transform:translateX(4px); }

  .q-header { display:flex; align-items:flex-start; gap:1rem; }
  .q-num { min-width:34px; height:34px; border-radius:10px; background:linear-gradient(135deg, #0891B2, #7C3AED); display:flex; align-items:center; justify-content:center; font-family:'Fira Code',monospace; font-size:.62rem; color:#fff; flex-shrink:0; box-shadow:0 4px 14px rgba(0,212,255,.22); position:relative; }
  .q-num::after { content:''; position:absolute; inset:0; border-radius:10px; background:linear-gradient(135deg, rgba(255,255,255,.2), transparent 60%); }
  .q-text { font-size:.88rem; font-weight:400; line-height:1.75; color:var(--text2); padding-top:6px; flex:1; font-family:'Outfit',sans-serif; }

  .answer-wrap { position:relative; }
  .answer-label { font-family:'Fira Code',monospace; font-size:.56rem; text-transform:uppercase; letter-spacing:.18em; color:var(--muted); margin-bottom:.5rem; display:flex; align-items:center; gap:.45rem; }
  .ans-dot { width:5px; height:5px; border-radius:50%; background:var(--cyan); box-shadow:0 0 6px var(--cyan); }

  .answer-input { width:100%; min-height:88px; resize:vertical; background:var(--bg2); border:1px solid var(--border); border-radius:var(--r-sm); padding:.75rem 1rem; font-family:'Outfit',sans-serif; font-size:.84rem; line-height:1.7; color:var(--text2); outline:none; transition:border-color .2s, box-shadow .2s, background .2s; }
  .answer-input::placeholder { color:var(--hint); }
  .answer-input:focus { border-color:rgba(0,212,255,.4); box-shadow:0 0 0 3px rgba(0,212,255,.08), 0 0 16px rgba(0,212,255,.05); background:var(--bg3); color:var(--text); }
  .answer-input.has-value { border-color:rgba(16,185,129,.4); background:rgba(16,185,129,.04); color:var(--text); }

  .answer-saved { display:inline-flex; align-items:center; gap:.4rem; font-family:'Fira Code',monospace; font-size:.58rem; color:var(--emerald); margin-top:.4rem; animation:checkPop .3s cubic-bezier(.34,1.56,.64,1); }
  .check-icon { font-size:.7rem; }

  .config-row { display:flex; flex-wrap:wrap; gap:.5rem; margin-bottom:1.8rem; }
  .chip { display:inline-flex; align-items:center; gap:.4rem; padding:.32rem .9rem; border-radius:100px; font-size:.62rem; font-family:'Fira Code',monospace; font-weight:500; border:1px solid; }
  .chip-role  { background:var(--amber-dim);   border-color:rgba(245,158,11,.25);  color:var(--amber);   }
  .chip-level { background:var(--emerald-dim); border-color:rgba(16,185,129,.25);  color:var(--emerald); }
  .chip-tech  { background:var(--violet-dim);  border-color:rgba(139,92,246,.25);  color:var(--violet);  }

  .prog-label { display:flex; justify-content:space-between; font-family:'Fira Code',monospace; font-size:.58rem; color:var(--muted); margin-bottom:.55rem; }
  .prog-wrap { background:var(--surface3); border-radius:100px; height:6px; overflow:hidden; margin-bottom:1.6rem; border:1px solid var(--border); }
  .prog-fill { height:100%; border-radius:100px; background:linear-gradient(90deg, var(--cyan), var(--violet)); transition:width .5s cubic-bezier(.16,1,.3,1); box-shadow:0 0 12px rgba(0,212,255,.4); }

  .error-box { text-align:center; color:var(--rose); font-family:'Fira Code',monospace; font-size:.75rem; padding:1.1rem; border:1px solid rgba(244,63,94,.25); border-radius:var(--r-md); margin-top:1.6rem; background:var(--rose-dim); animation:bounceIn .3s cubic-bezier(.34,1.56,.64,1); }
  .hint-txt { color:var(--hint); font-size:.58rem; font-family:'Fira Code',monospace; }

  /* Evaluating overlay */
  .eval-overlay {
    position:fixed; inset:0; z-index:100;
    background:rgba(8,11,18,.92); backdrop-filter:blur(8px);
    display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1.5rem;
  }
  .eval-spinner { width:56px; height:56px; border:3px solid rgba(0,212,255,.15); border-top-color:var(--cyan); border-radius:50%; animation:spin .9s linear infinite; }
  .eval-text { font-family:'Syne',sans-serif; font-size:1.2rem; font-weight:700; color:var(--text); }
  .eval-sub { font-family:'Fira Code',monospace; font-size:.65rem; color:var(--muted); letter-spacing:.1em; }

  ::-webkit-scrollbar { width:5px; height:5px; }
  ::-webkit-scrollbar-track { background:var(--bg); }
  ::-webkit-scrollbar-thumb { background:var(--surface3); border-radius:4px; }
  ::-webkit-scrollbar-thumb:hover { background:var(--border2); }
`;

/* ════════════════════════════════════════════
   SVG Robot
════════════════════════════════════════════ */
const RobotSVG = ({ size = 56, primaryColor = "#00D4FF", accentColor = "#8B5CF6" }) => (
  <svg width={size} height={size * 1.35} viewBox="0 0 56 76" fill="none">
    <g className="r-float">
      <ellipse cx="28" cy="68" rx="16" ry="4" fill={primaryColor} opacity=".08"/>
      <g className="r-ant">
        <line x1="28" y1="4" x2="28" y2="14" stroke={primaryColor} strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="28" cy="3" r="3" fill={primaryColor} opacity=".9"/>
        <circle cx="28" cy="3" r="5" fill={primaryColor} opacity=".12"/>
      </g>
      <rect x="9" y="13" width="38" height="28" rx="9" fill={accentColor} opacity=".25"/>
      <rect x="9" y="13" width="38" height="28" rx="9" fill="none" stroke={primaryColor} strokeWidth="1" opacity=".4"/>
      <rect x="13" y="17" width="30" height="20" rx="5" fill="#080B12" opacity=".9"/>
      <rect x="13" y="17" width="30" height="20" rx="5" fill="none" stroke={primaryColor} strokeWidth=".5" opacity=".5"/>
      <g className="r-eyeL">
        <rect x="16" y="21" width="9" height="9" rx="3" fill={primaryColor} opacity=".15"/>
        <rect x="16" y="21" width="9" height="9" rx="3" fill="none" stroke={primaryColor} strokeWidth=".8" opacity=".7"/>
        <circle cx="20.5" cy="25.5" r="3" fill={primaryColor} opacity=".9"/>
        <circle cx="21.5" cy="24.5" r="1" fill="white" opacity=".8"/>
      </g>
      <g className="r-eyeR">
        <rect x="31" y="21" width="9" height="9" rx="3" fill={accentColor} opacity=".15"/>
        <rect x="31" y="21" width="9" height="9" rx="3" fill="none" stroke={accentColor} strokeWidth=".8" opacity=".7"/>
        <circle cx="35.5" cy="25.5" r="3" fill={accentColor} opacity=".9"/>
        <circle cx="36.5" cy="24.5" r="1" fill="white" opacity=".8"/>
      </g>
      <line x1="15" y1="30.5" x2="41" y2="30.5" stroke={primaryColor} strokeWidth=".5" opacity=".3" className="r-scan"/>
      <rect x="19" y="34" width="18" height="3" rx="1.5" fill="none" stroke={primaryColor} strokeWidth=".6" opacity=".4"/>
      <rect x="21" y="35" width="3" height="1" rx=".5" fill={primaryColor} opacity=".7"/>
      <rect x="26" y="35" width="4" height="1" rx=".5" fill={primaryColor} opacity=".5"/>
      <rect x="32" y="35" width="3" height="1" rx=".5" fill={primaryColor} opacity=".7"/>
      <rect x="23" y="41" width="10" height="5" rx="2" fill={accentColor} opacity=".3"/>
      <rect x="10" y="46" width="36" height="24" rx="7" fill={accentColor} opacity=".2"/>
      <rect x="10" y="46" width="36" height="24" rx="7" fill="none" stroke={primaryColor} strokeWidth=".6" opacity=".3"/>
      <rect x="17" y="50" width="22" height="14" rx="4" fill="#080B12" opacity=".8"/>
      <circle cx="23" cy="57" r="3" fill={primaryColor} opacity=".7"/>
      <circle cx="29" cy="57" r="2" fill={accentColor} opacity=".7"/>
      <rect x="1" y="46" width="8" height="18" rx="4" fill={accentColor} opacity=".3"/>
      <rect x="47" y="46" width="8" height="18" rx="4" fill={accentColor} opacity=".3"/>
      <rect x="14" y="70" width="10" height="6" rx="3" fill={accentColor} opacity=".35"/>
      <rect x="32" y="70" width="10" height="6" rx="3" fill={accentColor} opacity=".35"/>
    </g>
  </svg>
);

/* ════════════════════════════════════════════
   SVG Human
════════════════════════════════════════════ */
const HumanSVG = ({ size = 48, color = "#8B5CF6" }) => (
  <svg width={size} height={size * 1.55} viewBox="0 0 48 74" fill="none">
    <g>
      <ellipse cx="24" cy="72" rx="12" ry="3" fill={color} opacity=".07"/>
      <circle cx="24" cy="10" r="9.5" fill={color} opacity=".22"/>
      <circle cx="24" cy="10" r="9.5" fill="none" stroke={color} strokeWidth=".8" opacity=".5"/>
      <circle cx="21" cy="9" r="1.8" fill={color} opacity=".8"/>
      <circle cx="27" cy="9" r="1.8" fill={color} opacity=".8"/>
      <path d="M21 13.5 Q24 16 27 13.5" stroke={color} strokeWidth="1" strokeLinecap="round" fill="none" opacity=".6"/>
      <rect x="21" y="19.5" width="6" height="5.5" rx="2" fill={color} opacity=".4"/>
      <g className="h-body">
        <rect x="12" y="25" width="24" height="22" rx="8" fill={color} opacity=".22"/>
        <rect x="12" y="25" width="24" height="22" rx="8" fill="none" stroke={color} strokeWidth=".7" opacity=".4"/>
      </g>
      <g className="h-armL"><rect x="5" y="25" width="8.5" height="19" rx="4.25" fill={color} opacity=".28"/></g>
      <g className="h-armR"><rect x="34.5" y="25" width="8.5" height="19" rx="4.25" fill={color} opacity=".28"/></g>
      <g className="h-legL"><rect x="13" y="47" width="10" height="23" rx="5" fill={color} opacity=".3"/></g>
      <g className="h-legR"><rect x="25" y="47" width="10" height="23" rx="5" fill={color} opacity=".3"/></g>
    </g>
  </svg>
);

const FIGURES = [
  { type:"robot", dur:15, delay:0,   left:3,  size:52, pc:"#00D4FF", ac:"#8B5CF6" },
  { type:"human", dur:19, delay:3,   left:10, size:44, color:"#8B5CF6" },
  { type:"robot", dur:17, delay:7,   left:20, size:62, pc:"#3B82F6", ac:"#00D4FF" },
  { type:"human", dur:21, delay:1.5, left:33, size:40, color:"#00D4FF" },
  { type:"robot", dur:14, delay:9,   left:47, size:58, pc:"#8B5CF6", ac:"#3B82F6" },
  { type:"human", dur:18, delay:4,   left:60, size:46, color:"#3B82F6" },
  { type:"robot", dur:16, delay:11,  left:72, size:54, pc:"#00D4FF", ac:"#8B5CF6" },
  { type:"human", dur:20, delay:2,   left:82, size:42, color:"#8B5CF6" },
  { type:"robot", dur:23, delay:6,   left:91, size:60, pc:"#3B82F6", ac:"#00D4FF" },
  { type:"human", dur:13, delay:13,  left:27, size:38, color:"#00D4FF" },
];

const TECH_OPTIONS = ["ReactJS", "NextJS", "ExpressJS", "NodeJS", "Java", "Python"];

export default function App() {
  const [role,        setRole]       = useState("");
  const [level,       setLevel]      = useState("");
  const [techStack,   setTechStack]  = useState([]);
  const [questions,   setQuestions]  = useState([]);
  const [loading,     setLoading]    = useState(false);
  const [evaluating,  setEvaluating] = useState(false);  // ← separate state for eval spinner
  const [error,       setError]      = useState("");
  const [answers,     setAnswers]    = useState([]);
  const navigate = useNavigate();

  const handleTechChange = (e) => setTechStack(Array.from(e.target.selectedOptions, o => o.value));
  const removeTag = (val) => setTechStack(prev => prev.filter(t => t !== val));
  const handleAnswerChange = (idx, val) => setAnswers(prev => { const u=[...prev]; u[idx]=val; return u; });

  /* ── Generate Questions ── */
  const generateQuestions = async () => {
    setError(""); 
    if (!role || !level || techStack.length === 0) {
      setError("⚠ Please select a Role, Level & at least one Tech Stack item.");
      return;
    }
    setLoading(true); setQuestions([]); setAnswers([]);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are a professional technical interviewer.
Generate exactly 5 ${level} level interview questions for a ${role} role.
Focus specifically on: ${techStack.join(", ")}.
Return ONLY a JSON array of exactly 5 question strings. No numbering, no extra text.
Example format: ["Question one?", "Question two?", "Question three?", "Question four?", "Question five?"]`
          }]
        })
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);
      const data = await response.json();
      const text = data.content.map(b => b.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);

      if (!Array.isArray(parsed)) throw new Error("Invalid response format");

      setQuestions(parsed);
      setAnswers(new Array(parsed.length).fill(""));
    } catch (err) {
      setError("⚠ Error generating questions. Please try again.");
      console.error(err);
    }
    setLoading(false);
  };

  /* ── Evaluate Answers ── */
  const evaluateAnswers = async () => {
    setError("");
    setEvaluating(true);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are an expert technical interviewer evaluating a ${role} (${level}) candidate.
Tech Stack: ${techStack.join(", ")}

Evaluate each answer below and return ONLY valid JSON — no markdown, no explanation outside JSON.

${questions.map((q, i) => `Q${i + 1}: ${q}\nA${i + 1}: ${answers[i] || "(No answer provided)"}`).join("\n\n")}

Return this exact JSON structure:
{
  "overallScore": <number 0-10>,
  "overallFeedback": "<2-3 sentence summary of overall performance>",
  "questionResults": [
    {
      "score": <number 0-10>,
      "feedback": "<specific feedback on this answer>",
      "idealAnswer": "<brief ideal answer or key points>"
    }
  ]
}`
          }]
        })
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);
      const data = await response.json();
      const text = data.content.map(b => b.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const evaluation = JSON.parse(clean);

      // ✅ Navigate with ALL needed data — evaluation already computed
      navigate("/result", {
        state: {
          role,
          level,
          techStack,
          questions,
          answers,
          evaluation,   // ← pre-computed, Result.jsx will use this directly
        }
      });
    } catch (err) {
      setError("⚠ Evaluation failed. Please try again.");
      console.error(err);
      setEvaluating(false);
    }
  };

  const filled   = answers.filter(a => a?.trim()).length;
  const progress = questions.length > 0 ? Math.round((filled / questions.length) * 100) : 0;

  return (
    <>
      <style>{styles}</style>

      {/* Evaluating overlay */}
      {evaluating && (
        <div className="eval-overlay">
          <div className="eval-spinner" />
          <div className="eval-text">Evaluating your answers…</div>
          <div className="eval-sub">AI is reviewing your responses</div>
        </div>
      )}

      {/* Floating figures */}
      <div id="icon-canvas">
        {FIGURES.map((fig, i) => (
          <div key={i} className="float-fig" style={{ left:`${fig.left}%`, animationDuration:`${fig.dur}s`, animationDelay:`${fig.delay}s` }}>
            {fig.type === "robot"
              ? <RobotSVG size={fig.size} primaryColor={fig.pc} accentColor={fig.ac}/>
              : <HumanSVG size={fig.size} color={fig.color}/>
            }
          </div>
        ))}
      </div>

      <div className="app">

        {/* Header */}
        <div className="header">
          <div className="status-badge"><span className="status-dot"/> AI-Powered Platform</div>
          <h1 className="main-title">
            Interview <span className="title-accent">Prep</span><br/>
            <span className="title-italic">Studio</span>
          </h1>
          <p className="subtitle"><span className="subtitle-bar"/> generate · practice · master <span className="subtitle-bar"/></p>
          <div className="hero-pills">
            <div className="hero-pill">💻 Tech Roles</div>
            <div className="hero-pill">🎯 All Levels</div>
            <div className="hero-pill">⚡ AI Generated</div>
            <div className="hero-pill">📋 Smart Questions</div>
            <div className="hero-pill">🔒 Secure Session</div>
          </div>
        </div>

        {/* Card */}
        <div className="card">
          <div className="section-label"><span className="section-label-icon">⚙</span> Configure your session</div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label"><span className="label-chip">👤</span> Role</label>
              <select className="form-select" value={role} onChange={e=>setRole(e.target.value)}>
                <option value="">Select Role</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label"><span className="label-chip">📊</span> Seniority Level</label>
              <select className="form-select" value={level} onChange={e=>setLevel(e.target.value)}>
                <option value="">Select Level</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="form-group" style={{marginBottom:"1rem"}}>
            <label className="form-label">
              <span className="label-chip">🔧</span> Tech Stack
              <span className="hint-txt">&nbsp;(Ctrl/⌘ for multiple)</span>
            </label>
            <div className="multi-wrapper">
              <select className="form-select-multi" multiple value={techStack} onChange={handleTechChange}>
                {TECH_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          {techStack.length > 0 && (
            <div className="tags">
              {techStack.map(t => (
                <div className="tag" key={t}>{t}<button className="tag-remove" onClick={()=>removeTag(t)}>✕</button></div>
              ))}
            </div>
          )}

          <div className="divider"/>

          <button className="btn" onClick={generateQuestions} disabled={loading || evaluating}>
            {loading
              ? <><span className="spinner"/> Generating questions…</>
              : <><span className="btn-icon">🚀</span> Generate Interview Questions</>
            }
          </button>

          {error && <div className="error-box">{error}</div>}

          {loading && (
            <div className="results">
              {[80,65,90,70,75].map((w,i) => (
                <div key={i} className="shimmer-line" style={{width:`${w}%`, height:`${14+i*2}px`}}/>
              ))}
            </div>
          )}

          {!loading && questions.length > 0 && (
            <div className="results">
              <div className="config-row">
                {role      && <div className="chip chip-role">👤 {role}</div>}
                {level     && <div className="chip chip-level">📊 {level}</div>}
                {techStack.map(t => <div className="chip chip-tech" key={t}>⚙ {t}</div>)}
              </div>

              <div className="prog-label">
                <span>Answers completed</span>
                <span style={{color: progress===100 ? "var(--emerald)" : "var(--muted)"}}>
                  {filled} / {questions.length} — {progress}%
                </span>
              </div>
              <div className="prog-wrap"><div className="prog-fill" style={{width:`${progress}%`}}/></div>

              <div className="results-header">⬡ Interview Questions</div>

              {questions.map((q, i) => (
                <div className="question-item" key={i} style={{animationDelay:`${i*0.07}s`}}>
                  <div className="q-header">
                    <div className="q-num">{String(i+1).padStart(2,"0")}</div>
                    <div className="q-text">{q}</div>
                  </div>
                  <div className="answer-wrap">
                    <div className="answer-label"><span className="ans-dot"/> Your Answer</div>
                    <textarea
                      className={`answer-input${answers[i]?.trim() ? " has-value" : ""}`}
                      placeholder="Type your answer here…"
                      value={answers[i] || ""}
                      onChange={e => handleAnswerChange(i, e.target.value)}
                    />
                    {answers[i]?.trim() && (
                      <div className="answer-saved"><span className="check-icon">✓</span> Answer recorded</div>
                    )}
                  </div>
                </div>
              ))}

              <button className="btn btn-submit" onClick={evaluateAnswers} disabled={filled === 0 || evaluating}>
                <span className="btn-icon">✅</span>
                Submit All Answers &nbsp;·&nbsp; {filled}/{questions.length}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}