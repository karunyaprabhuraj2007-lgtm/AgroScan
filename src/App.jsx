import { useState, useCallback, createContext, useContext } from "react";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const T = {
  govGreen: "#1B6B2E", govGreenLight: "#2E8B45", govGreenPale: "#E8F5EC",
  darkBlue: "#0D2B52", darkBlueMid: "#1A3F73",
  gold: "#B8860B", goldLight: "#F0C040",
  white: "#FFFFFF", offWhite: "#F6F8FA", grayBg: "#EFF2F6",
  grayCard: "#F2F4F7", grayBorder: "#D8DDE6", grayText: "#5B6680",
  darkText: "#1A2340", danger: "#C0392B", dangerPale: "#FDECEA",
  warning: "#D35400", warningPale: "#FEF3E8", info: "#1565C0",
  infoPale: "#E3EEF9", success: "#1B6B2E", successPale: "#E8F5EC",
  shadow: "0 2px 12px rgba(13,43,82,0.10)", shadowMd: "0 4px 24px rgba(13,43,82,0.13)",
};

const AuthCtx = createContext(null);
const useAuth = () => useContext(AuthCtx);

const GS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'IBM Plex Sans',sans-serif;background:#F6F8FA;color:#1A2340}
    ::-webkit-scrollbar{width:5px;height:5px}
    ::-webkit-scrollbar-track{background:#EFF2F6}
    ::-webkit-scrollbar-thumb{background:#D8DDE6;border-radius:3px}
    ::-webkit-scrollbar-thumb:hover{background:#1B6B2E}
    input,select,textarea,button{font-family:'IBM Plex Sans',sans-serif}
    .sl{transition:all .18s ease}
    .sl:hover{background:rgba(27,107,46,0.12)!important;color:#2E8B45!important}
    .sl.act{background:#1B6B2E!important;color:white!important}
    .ch{transition:box-shadow .2s,transform .2s}
    .ch:hover{box-shadow:0 4px 24px rgba(13,43,82,0.13);transform:translateY(-1px)}
    .bp{background:#1B6B2E;color:white;border:none;padding:10px 22px;border-radius:6px;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s}
    .bp:hover{background:#2E8B45}
    .bs{background:#0D2B52;color:white;border:none;padding:10px 22px;border-radius:6px;font-weight:600;font-size:14px;cursor:pointer}
    .bo{background:transparent;color:#1B6B2E;border:1.5px solid #1B6B2E;padding:9px 20px;border-radius:6px;font-weight:600;font-size:14px;cursor:pointer;transition:all .18s}
    .bo:hover{background:#E8F5EC}
    .nt{transition:all .18s;border-bottom:2px solid transparent;padding:10px 18px;cursor:pointer;font-size:14px;font-weight:500;color:#5B6680}
    .nt.act{border-bottom-color:#1B6B2E;color:#1B6B2E}
    .nt:hover{color:#1B6B2E}
    .badge{display:inline-block;padding:2px 10px;border-radius:100px;font-size:11px;font-weight:600}
    .tr:hover{background:#E8F5EC}
    .fi{animation:fi .4s ease}
    @keyframes fi{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
    input:focus,select:focus,textarea:focus{outline:none;border-color:#1B6B2E!important;box-shadow:0 0 0 3px rgba(27,107,46,0.12)}
  `}</style>
);

// ── Icons ──────────────────────────────────────────────────────────────────────
const I = {
  dash:   <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  map:    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
  drone:  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
  up:     <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  rep:    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  alert:  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  user:   <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  cog:    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  farm:   <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  logout: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  sat:    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 7 9 3 3 9l4 4"/><path d="m13 7 4 4-6 6-4-4 6-6z"/><path d="m14 6 3-3 3 3-3 3z"/><path d="M3 21 7 17"/><path d="M17 3l4 4"/></svg>,
  bat:    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="18" height="10" rx="2"/><line x1="22" y1="11" x2="22" y2="13"/></svg>,
  pin:    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  surv:   <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M10 12l2 2 4-4"/></svg>,
  bell:   <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  chev:   <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>,
  menu:   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  x:      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  eye:    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  eyex:   <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
  chk:    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>,
  plus:   <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  dl:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  ref:    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>,
  filt:   <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  crop:   <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6.13 1L6 16a2 2 0 0 0 2 2h15"/><path d="M1 6.13l15-.13a2 2 0 0 1 2 2v15"/></svg>,
  send:   <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  spd:    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12" y2="20"/></svg>,
};

// ── Logo ───────────────────────────────────────────────────────────────────────
function Logo({ size = 38, text = true, light = false }) {
  const tc = light ? "white" : T.darkBlue;
  const sc = light ? "rgba(255,255,255,0.7)" : T.govGreen;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <path d="M24 3L6 10V22C6 32.4 13.8 42.1 24 45C34.2 42.1 42 32.4 42 22V10L24 3Z" fill={T.darkBlue} />
        <path d="M24 6L9 12.3V22C9 30.9 15.9 39.4 24 42C32.1 39.4 39 30.9 39 22V12.3L24 6Z" fill={T.govGreen} />
        <circle cx="24" cy="22" r="9" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        <ellipse cx="24" cy="22" rx="5" ry="9" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        <line x1="15" y1="22" x2="33" y2="22" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        <line x1="16" y1="18" x2="32" y2="18" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
        <line x1="16" y1="26" x2="32" y2="26" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
        <path d="M24 14C24 14 19 16 18 20C17 23 19 26 22 26C22 26 20 21 24 18C28 21 26 26 26 26C29 26 31 23 30 20C29 16 24 14 24 14Z" fill={T.goldLight} />
        <line x1="19" y1="22" x2="29" y2="22" stroke="white" strokeWidth="1.4" />
        <line x1="24" y1="17" x2="24" y2="27" stroke="white" strokeWidth="1.4" />
        <circle cx="19" cy="22" r="1.8" fill={T.goldLight} />
        <circle cx="29" cy="22" r="1.8" fill={T.goldLight} />
        <circle cx="24" cy="17" r="1.8" fill={T.goldLight} />
        <circle cx="24" cy="27" r="1.8" fill={T.goldLight} />
        <circle cx="24" cy="22" r="2.2" fill="white" />
        <path d="M16 38 Q24 42 32 38" stroke={T.goldLight} strokeWidth="1.5" fill="none" />
      </svg>
      {text && (
        <div>
          <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: size * 0.44, color: tc, lineHeight: 1.1, letterSpacing: 0.8 }}>AGROSCAN-X</div>
          <div style={{ fontSize: size * 0.21, color: sc, fontWeight: 500, letterSpacing: 0.3, lineHeight: 1 }}>National Agricultural GeoSpatial System</div>
        </div>
      )}
    </div>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────────
function Bdg({ label, type = "info" }) {
  const m = { success: [T.successPale, T.govGreen], danger: [T.dangerPale, T.danger], warning: [T.warningPale, T.warning], info: [T.infoPale, T.info], neutral: [T.grayBg, T.grayText], gold: ["#FBF3DA", T.gold] };
  const [bg, col] = m[type] || m.info;
  return <span className="badge" style={{ background: bg, color: col }}>{label}</span>;
}

function Card({ children, title, extra, style: s = {}, pad = true }) {
  return (
    <div style={{ background: T.white, borderRadius: 10, boxShadow: T.shadow, border: `1px solid ${T.grayBorder}`, ...s }}>
      {title && <div style={{ padding: "14px 20px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${T.grayBorder}` }}><div style={{ fontSize: 14, fontWeight: 600, color: T.darkText }}>{title}</div>{extra}</div>}
      {pad ? <div style={{ padding: 18 }}>{children}</div> : children}
    </div>
  );
}

function Stat({ label, value, icon, color, sub }) {
  return (
    <div className="ch" style={{ background: T.white, borderRadius: 10, padding: "18px 20px", boxShadow: T.shadow, border: `1px solid ${T.grayBorder}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 500, color: T.grayText, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8 }}>{label}</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: T.darkText, lineHeight: 1 }}>{value}</div>
          {sub && <div style={{ fontSize: 11, color: T.grayText, marginTop: 5 }}>{sub}</div>}
        </div>
        <div style={{ width: 40, height: 40, borderRadius: 9, background: color + "18", display: "flex", alignItems: "center", justifyContent: "center", color }}>{icon}</div>
      </div>
    </div>
  );
}

function Empty({ icon, title, msg, action }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "50px 20px", color: T.grayText }}>
      <div style={{ width: 64, height: 64, borderRadius: "50%", background: T.grayBg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, color: T.grayBorder, transform: "scale(1.6)" }}>{icon}</div>
      <div style={{ fontSize: 16, fontWeight: 600, color: T.darkText, marginBottom: 7, marginTop: 10 }}>{title}</div>
      <div style={{ fontSize: 13, color: T.grayText, textAlign: "center", maxWidth: 300, lineHeight: 1.6 }}>{msg}</div>
      {action && <button className="bo" style={{ marginTop: 18 }} onClick={action.fn}>{action.label}</button>}
    </div>
  );
}

function PH({ title, sub, actions }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 10 }}>
      <div>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: T.darkBlue, lineHeight: 1.2 }}>{title}</h1>
        {sub && <p style={{ fontSize: 13, color: T.grayText, marginTop: 3 }}>{sub}</p>}
      </div>
      {actions && <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{actions}</div>}
    </div>
  );
}

function Toggle({ on, onChange }) {
  return (
    <div onClick={onChange} style={{ width: 42, height: 22, borderRadius: 11, background: on ? T.govGreen : T.grayBorder, position: "relative", cursor: "pointer", transition: "background .2s", flexShrink: 0 }}>
      <div style={{ width: 16, height: 16, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: on ? 23 : 3, transition: "left .2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
    </div>
  );
}

// ── GIS Map ────────────────────────────────────────────────────────────────────
function MapView({ live = false }) {
  return (
    <div style={{ background: "#E4EBF3", borderRadius: 10, overflow: "hidden", position: "relative", minHeight: 400 }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.2 }}>
        <defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#7B9FC9" strokeWidth="0.5" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#g)" />
      </svg>
      <svg width="100%" height="100%" viewBox="0 0 800 440" style={{ position: "absolute", inset: 0 }}>
        <path d="M145,75 L290,58 L430,88 L530,75 L630,138 L668,202 L648,282 L588,342 L508,382 L398,402 L298,380 L195,340 L138,258 L118,175 Z" fill="rgba(27,107,46,0.07)" stroke="rgba(27,107,46,0.4)" strokeWidth="1.5" />
        {[["250","178","Nashik"],["384","198","Aurangabad"],["494","218","Latur"],["202","258","Pune"],["304","298","Solapur"],["444","308","Osmanabad"],["554","248","Nanded"],["162","198","Igatpuri"],["362","138","Jalgaon"],["480","158","Akola"],["320","178","Ahmednagar"],["228","318","Satara"]].map(([x,y,n])=>(
          <g key={n}>
            <circle cx={x} cy={y} r="5" fill={T.govGreen} opacity="0.7"/>
            <circle cx={x} cy={y} r="2.5" fill="white"/>
            <text x={+x+9} y={+y+4} fontSize="9.5" fill={T.darkBlue} fontFamily="IBM Plex Sans" fontWeight="500">{n}</text>
          </g>
        ))}
        {live && (
          <g>
            <circle cx="384" cy="198" r="14" fill="none" stroke={T.danger} strokeWidth="2" opacity="0.7">
              <animate attributeName="r" values="14;22;14" dur="2s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.7;0.15;0.7" dur="2s" repeatCount="indefinite"/>
            </circle>
            <circle cx="384" cy="198" r="5" fill={T.danger}/>
            <rect x="395" y="184" width="80" height="18" rx="4" fill="rgba(192,57,43,0.9)"/>
            <text x="400" y="196" fontSize="10" fill="white" fontFamily="IBM Plex Sans" fontWeight="600">● LIVE MISSION</text>
          </g>
        )}
        <text x="20" y="420" fontSize="9" fill={T.grayText} fontFamily="IBM Plex Sans">Maharashtra GIS | Leaflet.js Ready</text>
      </svg>
      <div style={{ position: "absolute", top: 12, right: 12, display: "flex", flexDirection: "column", gap: 2 }}>
        {["+","−","⊡"].map(c => <button key={c} style={{ width: 30, height: 30, background: T.white, border: `1px solid ${T.grayBorder}`, borderRadius: 4, fontSize: 15, color: T.darkText, boxShadow: T.shadow, cursor: "pointer" }}>{c}</button>)}
      </div>
      <div style={{ position: "absolute", bottom: 12, left: 12, background: "rgba(255,255,255,0.96)", borderRadius: 7, padding: "8px 12px", boxShadow: T.shadow, fontSize: 10 }}>
        <div style={{ fontWeight: 600, color: T.darkBlue, marginBottom: 5, fontSize: 10 }}>LEGEND</div>
        {[[T.govGreen,"Active District"],[T.info,"Farmer Markers"],[T.danger,"Drone Mission"],[T.gold,"Survey Region"]].map(([c,l])=>(
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
            <div style={{ width: 9, height: 9, borderRadius: "50%", background: c }}/>
            <span style={{ color: T.grayText }}>{l}</span>
          </div>
        ))}
      </div>
      {!live && <div style={{ position: "absolute", top: 12, left: 12, background: "rgba(255,255,255,0.95)", borderRadius: 7, padding: "6px 12px", fontSize: 12, color: T.grayText, boxShadow: T.shadow }}>No Active Drone Mission</div>}
    </div>
  );
}

// ── Telemetry ──────────────────────────────────────────────────────────────────
function Telemetry({ on = false }) {
  return (
    <Card title="Live Telemetry" extra={on ? <><span style={{ width: 7, height: 7, borderRadius: "50%", background: T.govGreen, display: "inline-block", marginRight: 5, boxShadow: "0 0 0 3px rgba(27,107,46,0.25)" }}/><span style={{ fontSize: 11, color: T.govGreen }}>Connected</span></> : <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#9CA3AF", display: "inline-block" }}/>}>
      {on ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
          {[["GPS","18.5204°N, 73.856°E",T.govGreen],["Altitude","85.4 m AGL",T.darkBlueMid],["Speed","12.6 m/s",T.info],["Heading","NNE 022°",T.gold],["Battery","74%",T.govGreen],["Satellites","14 GPS",T.darkBlueMid]].map(([l,v,c])=>(
            <div key={l} style={{ background: T.grayCard, borderRadius: 7, padding: "10px 12px", borderLeft: `3px solid ${c}` }}>
              <div style={{ fontSize: 10, color: T.grayText, marginBottom: 3 }}>{l}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: T.darkText }}>{v}</div>
            </div>
          ))}
        </div>
      ) : (
        <Empty icon={I.sat} title="Waiting for Telemetry" msg="No Pixhawk connection detected. Connect a drone to view live telemetry." />
      )}
    </Card>
  );
}

// ── Sidebar ────────────────────────────────────────────────────────────────────
const MENUS = {
  "Government Admin": [
    { id: "dash",    label: "Dashboard",       icon: I.dash  },
    { id: "gis",     label: "GIS Monitoring",  icon: I.map   },
    { id: "drone",   label: "Drone Surveillance",icon: I.drone },
    { id: "survey",  label: "Survey Mgmt",     icon: I.surv  },
    { id: "upload",  label: "Upload Data",      icon: I.up    },
    { id: "reports", label: "Reports",          icon: I.rep   },
    { id: "alerts",  label: "Alerts",           icon: I.alert },
    { id: "profile", label: "Profile",          icon: I.user  },
    { id: "settings",label: "Settings",         icon: I.cog   },
  ],
  "Farmer": [
    { id: "fdash",   label: "My Dashboard",    icon: I.dash  },
    { id: "upload",  label: "Upload Data",     icon: I.up    },
    { id: "reports", label: "My Reports",      icon: I.rep   },
    { id: "alerts",  label: "Alerts",          icon: I.alert },
    { id: "profile", label: "Profile",         icon: I.user  },
    { id: "settings",label: "Settings",        icon: I.cog   },
  ],
  "District Officer": [
    { id: "ddash",   label: "District Dashboard",icon: I.dash },
    { id: "gis",     label: "GIS Monitoring",    icon: I.map  },
    { id: "drone",   label: "Drone Panel",       icon: I.drone },
    { id: "reports", label: "Reports",           icon: I.rep  },
    { id: "alerts",  label: "Alerts",            icon: I.alert },
    { id: "profile", label: "Profile",           icon: I.user },
    { id: "settings",label: "Settings",          icon: I.cog  },
  ],
  "Survey Team": [
    { id: "sdash",   label: "Survey Dashboard", icon: I.dash  },
    { id: "gis",     label: "GIS Monitoring",   icon: I.map   },
    { id: "upload",  label: "Upload Survey",    icon: I.up    },
    { id: "drone",   label: "Drone Panel",      icon: I.drone },
    { id: "reports", label: "Reports",          icon: I.rep   },
    { id: "profile", label: "Profile",          icon: I.user  },
    { id: "settings",label: "Settings",         icon: I.cog   },
  ],
};

function Sidebar({ col, setCol }) {
  const { user, page, setPage, logout } = useAuth();
  const items = MENUS[user?.role] || MENUS["Government Admin"];
  return (
    <aside style={{ width: col ? 58 : 228, minWidth: col ? 58 : 228, background: T.darkBlue, display: "flex", flexDirection: "column", transition: "width .25s,min-width .25s", overflow: "hidden", flexShrink: 0, height: "100vh", position: "sticky", top: 0 }}>
      <div style={{ padding: col ? "16px 10px" : "16px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: col ? "center" : "space-between" }}>
        {!col && <Logo size={30} light />}
        {col && <Logo size={30} text={false} light />}
        <button onClick={() => setCol(!col)} style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.55)", cursor: "pointer", padding: 2 }}>{col ? I.chev : I.x}</button>
      </div>
      <nav style={{ flex: 1, padding: "10px 6px", overflowY: "auto" }}>
        {items.map(item => (
          <button key={item.id} className={`sl ${page === item.id ? "act" : ""}`}
            onClick={() => setPage(item.id)}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, padding: col ? "11px" : "9px 12px", borderRadius: 7, background: "transparent", border: "none", color: "rgba(255,255,255,0.72)", justifyContent: col ? "center" : "flex-start", marginBottom: 2, fontSize: 13, cursor: "pointer" }}>
            {item.icon}
            {!col && <span>{item.label}</span>}
          </button>
        ))}
      </nav>
      <div style={{ padding: col ? "12px 6px" : "12px 14px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        {!col && (
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 9 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: T.govGreen, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{user?.name?.[0] || "U"}</div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "white", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user?.name}</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)" }}>{user?.role}</div>
            </div>
          </div>
        )}
        <button onClick={logout} className="sl" style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, padding: col ? "9px" : "7px 10px", borderRadius: 7, background: "transparent", border: "none", color: "rgba(255,255,255,0.45)", justifyContent: col ? "center" : "flex-start", fontSize: 12, cursor: "pointer" }}>
          {I.logout}{!col && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}

// ── Topbar ─────────────────────────────────────────────────────────────────────
function Topbar() {
  const { user, page } = useAuth();
  const TITLES = { dash:"Admin Dashboard", fdash:"Farmer Dashboard", ddash:"District Dashboard", sdash:"Survey Dashboard", gis:"GIS Monitoring", drone:"Drone Surveillance", upload:"Upload Data", reports:"Reports & Analytics", alerts:"Alerts", profile:"My Profile", settings:"Settings", survey:"Survey Management" };
  return (
    <header style={{ background: T.white, borderBottom: `1px solid ${T.grayBorder}`, padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 6px rgba(13,43,82,0.07)" }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: T.darkBlue }}>{TITLES[page] || "AGROSCAN-X"}</div>
        <div style={{ fontSize: 10, color: T.grayText }}>National Agricultural GeoSpatial Monitoring System</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ fontSize: 11, color: T.grayText }}>{new Date().toLocaleDateString("en-IN", { weekday: "short", year: "numeric", month: "short", day: "numeric" })}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: T.grayCard, borderRadius: 7, padding: "5px 10px" }}>
          <div style={{ width: 26, height: 26, borderRadius: "50%", background: T.govGreen, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 11 }}>{user?.name?.[0]}</div>
          <div><div style={{ fontSize: 11, fontWeight: 600, color: T.darkText }}>{user?.name}</div><div style={{ fontSize: 9, color: T.grayText }}>{user?.role}</div></div>
        </div>
      </div>
    </header>
  );
}

function GovRibbon() {
  return (
    <div style={{ background: T.darkBlue, color: "rgba(255,255,255,0.75)", padding: "5px 22px", display: "flex", justifyContent: "space-between", fontSize: 10, borderBottom: `2px solid ${T.govGreen}`, flexShrink: 0 }}>
      <span>🇮🇳  Government of India · Ministry of Agriculture & Farmers Welfare</span>
      <span>Helpline: 1800-180-1551 · agroscan.gov.in</span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ── PAGES ──────────────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════

function AdminDash() {
  const { setPage } = useAuth();
  return (
    <div className="fi">
      <PH title="Government Admin Dashboard" sub="National Agricultural GeoSpatial Monitoring — Overview"
        actions={[
          <button key="r" className="bo" style={{ display: "flex", alignItems: "center", gap: 5 }}>{I.ref} Refresh</button>,
          <button key="d" className="bp" style={{ display: "flex", alignItems: "center", gap: 5 }}>{I.dl} Export Report</button>,
        ]} />
      <div style={{ background: T.infoPale, border: `1px solid #BFCFE8`, borderRadius: 7, padding: "9px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 9 }}>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#9CA3AF", display: "inline-block" }}/>
        <span style={{ fontSize: 12, color: T.info }}>System initialized. Awaiting drone connection and farmer data uploads. Connect Pixhawk to begin telemetry.</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Registered Farmers", value: "0", icon: I.farm, color: T.govGreen, sub: "No farmer data" },
          { label: "Active Drone Missions", value: "0", icon: I.drone, color: T.darkBlueMid, sub: "No active drones" },
          { label: "Districts Covered", value: "0", icon: I.map, color: T.gold, sub: "Pending activation" },
          { label: "Pending Alerts", value: "0", icon: I.alert, color: T.danger, sub: "No active alerts" },
        ].map(s => <Stat key={s.label} {...s} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 18, marginBottom: 18 }}>
        <Card title="Maharashtra GIS Overview" extra={<Bdg label="No Active Mission" type="neutral" />} pad={false}><MapView /></Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Telemetry on={false} />
          <Card title="Drone Fleet">
            <Empty icon={I.drone} title="No Active Drone" msg="No drones connected or registered." action={{ label: "Register Drone", fn: () => setPage("drone") }} />
          </Card>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
        <Card title="District Survey Completion"><Empty icon={I.map} title="No Survey Data Available" msg="Activate survey teams to view district analytics." /></Card>
        <Card title="Farmer Upload Activity"><Empty icon={I.up} title="Waiting for Farmer Uploads" msg="No crop data submitted yet." action={{ label: "Go to Upload", fn: () => setPage("upload") }} /></Card>
      </div>
      <Card title="System Alerts" extra={<Bdg label="0 Active" type="neutral" />}>
        <Empty icon={I.bell} title="No Active Alerts" msg="No system alerts. All monitored zones are currently inactive." />
      </Card>
    </div>
  );
}

function FarmerDash() {
  const { setPage } = useAuth();
  return (
    <div className="fi">
      <PH title="Farmer Dashboard" sub="Manage your crop data, uploads and field reports"
        actions={[<button key="u" className="bp" style={{ display: "flex", alignItems: "center", gap: 5 }} onClick={() => setPage("upload")}>{I.up} Upload Field Data</button>]} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14, marginBottom: 22 }}>
        {[
          { label: "My Submissions", value: "0", icon: I.up, color: T.govGreen, sub: "No uploads yet" },
          { label: "Land Area Registered", value: "0 Ha", icon: I.crop, color: T.darkBlueMid, sub: "No fields added" },
          { label: "Pending Review", value: "0", icon: I.rep, color: T.warning, sub: "Nothing pending" },
          { label: "Alerts for Me", value: "0", icon: I.alert, color: T.danger, sub: "No alerts" },
        ].map(s => <Stat key={s.label} {...s} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
        <Card title="My Field Locations"><Empty icon={I.pin} title="No Fields Registered" msg="Upload geo-tagged photos to register your farm on GIS." action={{ label: "Upload Now", fn: () => setPage("upload") }} /></Card>
        <Card title="Crop Health Summary"><Empty icon={I.crop} title="No Crop Data" msg="Upload NPK values and photos to see crop health analysis." action={{ label: "Upload Now", fn: () => setPage("upload") }} /></Card>
      </div>
      <Card title="My Recent Submissions"><Empty icon={I.rep} title="No Submissions Yet" msg="You haven't submitted any data. Start by uploading field information." action={{ label: "Make First Upload", fn: () => setPage("upload") }} /></Card>
    </div>
  );
}

function DistrictDash() {
  return (
    <div className="fi">
      <PH title="District Officer Dashboard — Pune Division" sub="Monitor agricultural activities in your district"
        actions={[<button key="d" className="bo" style={{ display: "flex", alignItems: "center", gap: 5 }}>{I.dl} Export District Report</button>]} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Registered Farmers", value: "0", icon: I.farm, color: T.govGreen, sub: "District: Pune" },
          { label: "Verified Submissions", value: "0", icon: I.chk, color: T.info, sub: "Awaiting data" },
          { label: "Pending Approvals", value: "0", icon: I.rep, color: T.warning, sub: "Nothing to review" },
          { label: "Active Surveys", value: "0", icon: I.surv, color: T.darkBlueMid, sub: "No surveys active" },
        ].map(s => <Stat key={s.label} {...s} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 18 }}>
        <Card title="District GIS — Pune Division" pad={false}><MapView /></Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Card title="Farmer Submission Queue"><Empty icon={I.up} title="No Pending Submissions" msg="No farmer data pending review in your district." /></Card>
          <Card title="District Crop Index"><Empty icon={I.crop} title="No Crop Data" msg="Awaiting farmer uploads for crop analysis." /></Card>
        </div>
      </div>
    </div>
  );
}

function SurveyDash() {
  return (
    <div className="fi">
      <PH title="Survey Team Dashboard" sub="Field survey management, GIS data collection and drone coordination"
        actions={[<button key="n" className="bp" style={{ display: "flex", alignItems: "center", gap: 5 }}>{I.plus} New Survey Mission</button>]} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Assigned Surveys", value: "0", icon: I.surv, color: T.govGreen, sub: "No assignments" },
          { label: "Completed This Month", value: "0", icon: I.chk, color: T.info, sub: "No data" },
          { label: "Fields Geo-tagged", value: "0", icon: I.pin, color: T.darkBlueMid, sub: "No fields" },
          { label: "Drone Sorties", value: "0", icon: I.drone, color: T.gold, sub: "No missions" },
        ].map(s => <Stat key={s.label} {...s} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card title="Active Survey Zones"><Empty icon={I.map} title="No Active Zones" msg="No survey missions assigned. Contact District Officer." /></Card>
        <Card title="Pending Field Reports"><Empty icon={I.rep} title="No Pending Reports" msg="All reports up to date. Upload new survey data when ready." /></Card>
      </div>
    </div>
  );
}

function GISDash() {
  const [tab, setTab] = useState("map");
  return (
    <div className="fi">
      <PH title="GIS Monitoring Dashboard" sub="Maharashtra Agricultural GeoSpatial Intelligence System"
        actions={[
          <button key="e" className="bo" style={{ display: "flex", alignItems: "center", gap: 5 }}>{I.dl} Export</button>,
          <button key="f" className="bp" style={{ display: "flex", alignItems: "center", gap: 5 }}>{I.filt} Filter</button>,
        ]} />
      <div style={{ display: "flex", borderBottom: `2px solid ${T.grayBorder}`, marginBottom: 18 }}>
        {[["map","Map View"],["layers","Layer Controls"],["analytics","GIS Analytics"]].map(([k,l])=>(<div key={k} className={`nt ${tab===k?"act":""}`} onClick={()=>setTab(k)}>{l}</div>))}
      </div>
      {tab === "map" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 18 }}>
            {[["Districts Mapped","0",T.govGreen],["Farmer Markers","0",T.info],["Survey Regions","0",T.gold],["Drone Tracks","0",T.danger]].map(([l,v,c])=>(
              <div key={l} style={{ background: T.white, borderRadius: 8, padding: "12px 16px", boxShadow: T.shadow, border: `1px solid ${T.grayBorder}`, borderTop: `3px solid ${c}` }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: T.darkText }}>{v}</div>
                <div style={{ fontSize: 11, color: T.grayText, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
          <Card pad={false}><MapView /></Card>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginTop: 18 }}>
            <Card title="Farmer Upload Markers"><Empty icon={I.pin} title="No Farmer Markers" msg="No geo-tagged uploads from farmers yet." /></Card>
            <Card title="Active Drone Position"><Empty icon={I.drone} title="No Active Drone" msg="No drone mission in progress." /></Card>
            <Card title="Crop Survey Regions"><Empty icon={I.crop} title="No Survey Regions" msg="No crop survey zones defined yet." /></Card>
          </div>
        </>
      )}
      {tab === "layers" && (
        <Card title="GIS Layer Controls">
          {["District Boundaries","Farmer Fields","Drone Flight Paths","Crop Health Zones","Irrigation Networks","Soil Type Zones","Rainfall Distribution"].map(l=>(
            <div key={l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: `1px solid ${T.grayBorder}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{ width: 16, height: 3, borderRadius: 2, background: T.grayBorder }}/>
                <span style={{ fontSize: 13 }}>{l}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Bdg label="No Data" type="neutral" />
                <Toggle on={false} onChange={()=>{}} />
              </div>
            </div>
          ))}
        </Card>
      )}
      {tab === "analytics" && <Card title="GIS Analytics"><Empty icon={I.map} title="No Analytics Available" msg="Activate districts and collect field data to generate GIS analytics." /></Card>}
    </div>
  );
}

function DroneDash() {
  return (
    <div className="fi">
      <PH title="Drone Surveillance Dashboard" sub="Real-time Pixhawk telemetry, live video feed and mission control"
        actions={[
          <button key="r" className="bo" style={{ display: "flex", alignItems: "center", gap: 5 }}>{I.plus} Register Drone</button>,
          <button key="m" className="bp" style={{ display: "flex", alignItems: "center", gap: 5 }}>{I.send} New Mission</button>,
        ]} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Total Registered", value: "0", icon: I.drone, color: T.darkBlueMid },
          { label: "Online / Active", value: "0", icon: I.chk, color: T.govGreen },
          { label: "Offline", value: "0", icon: I.x, color: T.danger },
          { label: "Last Mission", value: "—", icon: I.rep, color: T.gold },
        ].map(s=><Stat key={s.label} {...s} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
        <Card title="Live Drone Feed" extra={<Bdg label="No Feed" type="neutral" />}>
          <div style={{ background: "#09172A", borderRadius: 9, minHeight: 270, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 28px,rgba(255,255,255,0.02) 28px,rgba(255,255,255,0.02) 29px),repeating-linear-gradient(90deg,transparent,transparent 28px,rgba(255,255,255,0.02) 28px,rgba(255,255,255,0.02) 29px)", borderRadius: 9 }} />
            <div style={{ color: "rgba(255,255,255,0.2)", transform: "scale(2.5)", marginBottom: 18 }}>{I.drone}</div>
            <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, fontWeight: 600, marginBottom: 5 }}>No Live Drone Feed</div>
            <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, textAlign: "center", maxWidth: 220 }}>RTSP/MJPEG stream not available. Connect drone camera to begin live feed.</div>
            <div style={{ position: "absolute", top: 10, left: 10, display: "flex", gap: 5 }}>
              {["FPV","MAP","HUD"].map(m=><div key={m} style={{ background: "rgba(255,255,255,0.1)", borderRadius: 3, padding: "2px 7px", fontSize: 9, color: "rgba(255,255,255,0.4)", fontFamily: "JetBrains Mono" }}>{m}</div>)}
            </div>
          </div>
        </Card>
        <Telemetry on={false} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card title="Drone Fleet Registry"><Empty icon={I.drone} title="No Drones Registered" msg="Register your first drone to begin monitoring. Connect via MAVLink." action={{ label: "Register Drone", fn: ()=>{} }} /></Card>
        <Card title="Mission History"><Empty icon={I.rep} title="No Mission Records" msg="No drone missions logged. Start a mission to track flight history." /></Card>
      </div>
    </div>
  );
}

function UploadPage() {
  const [drag, setDrag] = useState(false);
  const [files, setFiles] = useState([]);
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [f, setF] = useState({ cropType: "", moisture: "", nitrogen: "", phosphorus: "", potassium: "", landArea: "", district: "", village: "", disaster: "None", notes: "" });
  const handleDrop = useCallback(e => {
    e.preventDefault(); setDrag(false);
    const fs = Array.from(e.dataTransfer?.files || e.target?.files || []);
    setFiles(p => [...p, ...fs.map(fi => ({ name: fi.name, size: (fi.size / 1024).toFixed(0) + " KB" }))]);
  }, []);
  if (done) return (
    <div className="fi" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 400 }}>
      <div style={{ width: 70, height: 70, borderRadius: "50%", background: T.successPale, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, color: T.govGreen, transform: "scale(1.4)" }}>{I.chk}</div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: T.darkBlue, marginBottom: 7, marginTop: 10 }}>Data Submitted Successfully</h2>
      <p style={{ fontSize: 14, color: T.grayText, marginBottom: 20 }}>Your field data has been submitted for review by the District Officer.</p>
      <button className="bp" onClick={() => { setDone(false); setStep(1); setFiles([]); setF({ cropType:"",moisture:"",nitrogen:"",phosphorus:"",potassium:"",landArea:"",district:"",village:"",disaster:"None",notes:"" }); }}>Submit Another</button>
    </div>
  );
  return (
    <div className="fi">
      <PH title="Upload Agricultural Data" sub="Submit crop data, field images, soil readings and disaster reports" />
      <div style={{ display: "flex", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 6 }}>
        {[["1","Field Details"],["2","Soil & Crop"],["3","Images"],["4","Submit"]].map(([n,l],i)=>(
          <div key={n} style={{ display: "flex", alignItems: "center" }}>
            <div onClick={() => setStep(i+1)} style={{ display: "flex", alignItems: "center", gap: 7, cursor: "pointer" }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: step > i ? T.govGreen : step === i+1 ? T.darkBlue : T.grayBorder, color: step >= i+1 ? "white" : T.grayText, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600 }}>{step > i ? "✓" : n}</div>
              <span style={{ fontSize: 12, color: step === i+1 ? T.darkBlue : T.grayText, fontWeight: step === i+1 ? 600 : 400 }}>{l}</span>
            </div>
            {i < 3 && <div style={{ width: 32, height: 1, background: T.grayBorder, margin: "0 8px" }} />}
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 18 }}>
        <div>
          {step === 1 && (
            <Card title="Field Location Details">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[["district","District","e.g. Pune"],["village","Village / Taluka","e.g. Baramati"],["landArea","Land Area (Ha)","e.g. 2.5"]].map(([k,l,p])=>(
                  <div key={k}><label style={{ fontSize: 12, fontWeight: 500, color: T.darkText, display: "block", marginBottom: 5 }}>{l}</label>
                    <input value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} placeholder={p} style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite }} /></div>
                ))}
                <div><label style={{ fontSize: 12, fontWeight: 500, color: T.darkText, display: "block", marginBottom: 5 }}>GPS Coordinates</label>
                  <input placeholder="Auto-detected from image metadata" disabled style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.grayCard, color:T.grayText }} /></div>
              </div>
              <div style={{ marginTop: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 500, color: T.darkText, display: "block", marginBottom: 5 }}>Disaster Report</label>
                <select value={f.disaster} onChange={e=>setF({...f,disaster:e.target.value})} style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite }}>
                  {["None","Flood Damage","Drought","Pest Attack","Hailstorm","Fire Damage","Other"].map(o=><option key={o}>{o}</option>)}
                </select>
              </div>
              <div style={{ marginTop: 18, display: "flex", justifyContent: "flex-end" }}>
                <button className="bp" onClick={() => setStep(2)}>Next: Soil Data →</button>
              </div>
            </Card>
          )}
          {step === 2 && (
            <Card title="Soil & Crop Readings">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[["cropType","Crop Type","e.g. Sugarcane"],["moisture","Soil Moisture (%)","e.g. 42"],["nitrogen","Nitrogen N (mg/kg)","e.g. 250"],["phosphorus","Phosphorus P (mg/kg)","e.g. 18"],["potassium","Potassium K (mg/kg)","e.g. 180"]].map(([k,l,p])=>(
                  <div key={k}><label style={{ fontSize: 12, fontWeight: 500, color: T.darkText, display: "block", marginBottom: 5 }}>{l}</label>
                    <input value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} placeholder={p} style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite }} /></div>
                ))}
                <div><label style={{ fontSize: 12, fontWeight: 500, color: T.darkText, display: "block", marginBottom: 5 }}>Notes</label>
                  <textarea value={f.notes} onChange={e=>setF({...f,notes:e.target.value})} placeholder="Additional observations..." style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite, resize:"vertical", minHeight:68 }} /></div>
              </div>
              <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between" }}>
                <button className="bo" onClick={() => setStep(1)}>← Back</button>
                <button className="bp" onClick={() => setStep(3)}>Next: Images →</button>
              </div>
            </Card>
          )}
          {step === 3 && (
            <Card title="Upload Field Images">
              <div onDragOver={e=>{e.preventDefault();setDrag(true);}} onDragLeave={()=>setDrag(false)} onDrop={handleDrop}
                style={{ border:`2px dashed ${drag?T.govGreen:T.grayBorder}`, borderRadius:9, padding:36, textAlign:"center", background:drag?T.govGreenPale:T.grayCard, transition:"all .2s", cursor:"pointer" }}>
                <div style={{ fontSize: 30, marginBottom: 10 }}>📷</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: T.darkText, marginBottom: 5 }}>Drag & Drop Field Images</div>
                <div style={{ fontSize: 12, color: T.grayText, marginBottom: 14 }}>JPG, PNG, HEIC · GPS metadata extracted automatically</div>
                <label style={{ cursor: "pointer" }}>
                  <span className="bo" style={{ fontSize: 13 }}>Browse Files</span>
                  <input type="file" multiple accept="image/*" style={{ display: "none" }} onChange={handleDrop} />
                </label>
              </div>
              {files.map((fi,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"9px 12px", background:T.grayCard, borderRadius:7, marginTop:8, border:`1px solid ${T.grayBorder}` }}>
                  <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                    <span>🖼</span>
                    <div><div style={{ fontSize:13, fontWeight:500 }}>{fi.name}</div><div style={{ fontSize:10, color:T.grayText }}>{fi.size}</div></div>
                  </div>
                  <button onClick={()=>setFiles(files.filter((_,j)=>j!==i))} style={{ background:"none", border:"none", color:T.danger, fontSize:17, cursor:"pointer" }}>×</button>
                </div>
              ))}
              <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between" }}>
                <button className="bo" onClick={() => setStep(2)}>← Back</button>
                <button className="bp" onClick={() => setStep(4)}>Next: Review →</button>
              </div>
            </Card>
          )}
          {step === 4 && (
            <Card title="Review & Submit">
              <div style={{ background:T.grayCard, borderRadius:8, padding:18, marginBottom:18 }}>
                <div style={{ fontSize:13, fontWeight:600, color:T.darkBlue, marginBottom:12 }}>Submission Summary</div>
                {[["District",f.district||"—"],["Village",f.village||"—"],["Land Area",f.landArea?f.landArea+" Ha":"—"],["Crop Type",f.cropType||"—"],["Soil Moisture",f.moisture?f.moisture+"%":"—"],["N P K",`${f.nitrogen||"—"} / ${f.phosphorus||"—"} / ${f.potassium||"—"}`],["Disaster",f.disaster],["Images",files.length+" file(s)"]].map(([k,v])=>(
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"5px 0", borderBottom:`1px solid ${T.grayBorder}`, fontSize:13 }}>
                    <span style={{ color:T.grayText }}>{k}</span>
                    <span style={{ fontWeight:500 }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", justifyContent:"space-between" }}>
                <button className="bo" onClick={() => setStep(3)}>← Back</button>
                <button className="bp" style={{ display:"flex", alignItems:"center", gap:5 }} onClick={() => setDone(true)}>{I.send} Submit Data</button>
              </div>
            </Card>
          )}
        </div>
        <Card title="Upload Guidelines" style={{ position: "sticky", top: 70 }}>
          {[["📍","Ensure GPS is enabled on your phone before photos"],["🌿","Upload current-season crop images only"],["📊","Enter accurate NPK values from soil test kit"],["📱","Max 10 MB per image file"],["✅","Reviewed by District Officer within 48h"],["⚠️","Mark disaster type if fields are affected"]].map(([ic,t])=>(
            <div key={t} style={{ display:"flex", gap:8, marginBottom:10, fontSize:12, color:T.grayText, lineHeight:1.5 }}><span style={{ flexShrink:0 }}>{ic}</span><span>{t}</span></div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function ReportsPage() {
  const [tab, setTab] = useState("overview");
  return (
    <div className="fi">
      <PH title="Reports & Analytics" sub="District-level agricultural intelligence and crop analytics"
        actions={[
          <button key="g" className="bo" style={{ display:"flex", alignItems:"center", gap:5 }}>{I.filt} Filter</button>,
          <button key="d" className="bp" style={{ display:"flex", alignItems:"center", gap:5 }}>{I.dl} Export PDF</button>,
        ]} />
      <div style={{ display: "flex", borderBottom: `2px solid ${T.grayBorder}`, marginBottom: 18 }}>
        {[["overview","Overview"],["crop","Crop Health"],["district","District"],["drones","Drone Coverage"]].map(([k,l])=>(<div key={k} className={`nt ${tab===k?"act":""}`} onClick={()=>setTab(k)}>{l}</div>))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Total Reports", value: "0", icon: I.rep, color: T.govGreen },
          { label: "Districts Covered", value: "0", icon: I.map, color: T.info },
          { label: "Survey Completion", value: "0%", icon: I.chk, color: T.gold },
          { label: "Drone Coverage", value: "0 Ha", icon: I.drone, color: T.darkBlueMid },
        ].map(s=><Stat key={s.label} {...s} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card title="Crop Health Trend"><Empty icon={I.crop} title="No Survey Data Available" msg="Begin surveys and upload farmer data to generate crop health trends." /></Card>
        <Card title="District Coverage Map"><Empty icon={I.map} title="No District Data" msg="No district-level data available. Activate district monitoring." /></Card>
        <Card title="Moisture Analysis"><Empty icon={I.spd} title="No Moisture Data" msg="Upload soil moisture readings to view analysis charts." /></Card>
        <Card title="NPK Distribution"><Empty icon={I.crop} title="No NPK Data" msg="Submit soil test results to view nutrient distribution." /></Card>
      </div>
    </div>
  );
}

function AlertsPage() {
  const [filt, setFilt] = useState("all");
  return (
    <div className="fi">
      <PH title="Alerts & Notifications" sub="System alerts, drone warnings, crop distress and admin notifications"
        actions={[
          <button key="m" className="bo" style={{ display:"flex", alignItems:"center", gap:5 }}>{I.chk} Mark All Read</button>,
          <button key="c" className="bp" style={{ display:"flex", alignItems:"center", gap:5 }}>{I.plus} Create Alert</button>,
        ]} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Critical Alerts", value: "0", icon: I.alert, color: T.danger },
          { label: "Warnings", value: "0", icon: I.alert, color: T.warning },
          { label: "Info Alerts", value: "0", icon: I.bell, color: T.info },
          { label: "Resolved Today", value: "0", icon: I.chk, color: T.govGreen },
        ].map(s=><Stat key={s.label} {...s} />)}
      </div>
      <Card title="Alert Feed" extra={
        <div style={{ display:"flex", gap:4 }}>
          {["all","critical","warning","info"].map(t=>(
            <button key={t} onClick={()=>setFilt(t)} style={{ padding:"3px 11px", borderRadius:20, border:`1px solid ${filt===t?T.govGreen:T.grayBorder}`, background:filt===t?T.govGreenPale:T.white, color:filt===t?T.govGreen:T.grayText, fontSize:11, fontWeight:500, cursor:"pointer", textTransform:"capitalize" }}>{t}</button>
          ))}
        </div>
      }>
        <Empty icon={I.bell} title="No Alerts Found" msg="No alerts generated for the selected category. System is monitoring all connected assets." />
      </Card>
    </div>
  );
}

function ProfilePage() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [p, setP] = useState({ name: user?.name||"", email: user?.email||"", phone: "", district: user?.district||"", designation: "", dept: "Ministry of Agriculture" });
  return (
    <div className="fi">
      <PH title="My Profile" sub="Manage your account information and credentials" />
      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 22 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Card>
            <div style={{ textAlign:"center", padding:"8px 0" }}>
              <div style={{ width:72, height:72, borderRadius:"50%", background:T.govGreen, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:700, fontSize:26, margin:"0 auto 12px" }}>{user?.name?.[0]||"U"}</div>
              <div style={{ fontSize:16, fontWeight:700, color:T.darkText }}>{user?.name}</div>
              <div style={{ fontSize:12, color:T.grayText, margin:"3px 0 7px" }}>{user?.role}</div>
              <Bdg label="Active" type="success" />
            </div>
            <div style={{ marginTop:14, paddingTop:14, borderTop:`1px solid ${T.grayBorder}` }}>
              {[["District",user?.district||"—"],["Joined","May 2025"],["Last Login","Today, 09:42 AM"]].map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:7, fontSize:12 }}>
                  <span style={{ color:T.grayText }}>{k}</span>
                  <span style={{ fontWeight:500 }}>{v}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card title="Security">
            {[["Password","Change"],["2-Factor Auth","Enable"],["Login Sessions","View All"]].map(([l,a])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:`1px solid ${T.grayBorder}`, fontSize:12 }}>
                <span>{l}</span>
                <button style={{ background:"none", border:"none", color:T.govGreen, fontSize:11, fontWeight:600, cursor:"pointer" }}>{a}</button>
              </div>
            ))}
          </Card>
        </div>
        <Card title="Profile Information" extra={
          <button onClick={() => setEditing(!editing)} className={editing ? "bp" : "bo"} style={{ padding:"5px 14px", fontSize:12 }}>
            {editing ? "Save Changes" : "Edit Profile"}
          </button>
        }>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[["name","Full Name"],["email","Email"],["phone","Mobile"],["district","District"],["designation","Designation"],["dept","Department"]].map(([k,l])=>(
              <div key={k}>
                <label style={{ fontSize:12, fontWeight:500, color:T.darkText, display:"block", marginBottom:5 }}>{l}</label>
                <input value={p[k]} onChange={e=>setP({...p,[k]:e.target.value})} disabled={!editing}
                  style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${editing?T.grayBorder:"transparent"}`, borderRadius:7, fontSize:13, background:editing?T.offWhite:T.grayCard }} />
              </div>
            ))}
          </div>
          <div style={{ marginTop:18 }}>
            <label style={{ fontSize:12, fontWeight:500, color:T.darkText, display:"block", marginBottom:6 }}>Role</label>
            <div style={{ display:"inline-block", padding:"7px 14px", background:T.infoPale, color:T.info, borderRadius:7, fontSize:12, fontWeight:600 }}>{user?.role}</div>
            <div style={{ fontSize:11, color:T.grayText, marginTop:5 }}>Role changes require admin approval.</div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function SettingsPage() {
  const [notif, setNotif] = useState({ email:true, sms:false, app:true, alerts:true, reports:false });
  const [sys, setSys] = useState({ autoRefresh:true, lang:"English", tz:"IST (UTC+5:30)", ret:"90 days" });
  return (
    <div className="fi">
      <PH title="System Settings" sub="Manage notifications, preferences and system configuration" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
        <Card title="Notification Preferences">
          {[["email","Email Notifications","Receive alerts via email"],["sms","SMS Notifications","Receive alerts via SMS"],["app","In-App Notifications","Show in dashboard"],["alerts","System Alerts","Critical drone & system alerts"],["reports","Report Summaries","Weekly analytics reports"]].map(([k,l,d])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0", borderBottom:`1px solid ${T.grayBorder}` }}>
              <div><div style={{ fontSize:13, fontWeight:500 }}>{l}</div><div style={{ fontSize:11, color:T.grayText }}>{d}</div></div>
              <Toggle on={notif[k]} onChange={()=>setNotif({...notif,[k]:!notif[k]})} />
            </div>
          ))}
        </Card>
        <Card title="System Preferences">
          {[["lang","Language",["English","Hindi","Marathi"]],["tz","Timezone",["IST (UTC+5:30)"]],["ret","Data Retention",["30 days","90 days","1 year","Permanent"]]].map(([k,l,opts])=>(
            <div key={k} style={{ marginBottom:16 }}>
              <label style={{ fontSize:12, fontWeight:500, color:T.darkText, display:"block", marginBottom:5 }}>{l}</label>
              <select value={sys[k]} onChange={e=>setSys({...sys,[k]:e.target.value})} style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite }}>
                {opts.map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:12, borderTop:`1px solid ${T.grayBorder}` }}>
            <div><div style={{ fontSize:13, fontWeight:500 }}>Auto-Refresh Dashboard</div><div style={{ fontSize:11, color:T.grayText }}>Refresh telemetry every 5 seconds</div></div>
            <Toggle on={sys.autoRefresh} onChange={()=>setSys({...sys,autoRefresh:!sys.autoRefresh})} />
          </div>
        </Card>
        <Card title="API & Integrations">
          {[["MAVLink Telemetry Endpoint","Not configured"],["Cloudinary Storage","Not connected"],["Firebase Real-time DB","Not configured"],["RTSP Stream URL","Not set"]].map(([l,s])=>(
            <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"11px 0", borderBottom:`1px solid ${T.grayBorder}` }}>
              <span style={{ fontSize:13 }}>{l}</span>
              <div style={{ display:"flex", alignItems:"center", gap:7 }}><Bdg label={s} type="neutral" /><button style={{ background:"none", border:"none", color:T.govGreen, fontSize:11, cursor:"pointer", fontWeight:600 }}>Configure</button></div>
            </div>
          ))}
        </Card>
        <Card title="Data Management">
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {[["Export All Data","Download complete data as JSON",T.info,"Export"],["Clear Cache","Clear temp files and cached data",T.warning,"Clear"],["Backup Database","Create full system backup",T.govGreen,"Backup"],["Delete My Data","Permanently delete all your data",T.danger,"Delete"]].map(([l,d,c,a])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:12, background:T.grayCard, borderRadius:8, border:`1px solid ${T.grayBorder}` }}>
                <div><div style={{ fontSize:13, fontWeight:500 }}>{l}</div><div style={{ fontSize:11, color:T.grayText }}>{d}</div></div>
                <button style={{ background:c+"18", color:c, border:`1px solid ${c}30`, padding:"5px 12px", borderRadius:5, fontSize:11, fontWeight:600, cursor:"pointer" }}>{a}</button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function SurveyMgmt() {
  const [tab, setTab] = useState("missions");
  return (
    <div className="fi">
      <PH title="Survey Mission Management" sub="Plan, track and manage field survey operations"
        actions={[<button key="n" className="bp" style={{ display:"flex", alignItems:"center", gap:5 }}>{I.plus} Create Mission</button>]} />
      <div style={{ display:"flex", borderBottom:`2px solid ${T.grayBorder}`, marginBottom:18 }}>
        {[["missions","Survey Missions"],["teams","Survey Teams"],["schedule","Schedule"]].map(([k,l])=>(<div key={k} className={`nt ${tab===k?"act":""}`} onClick={()=>setTab(k)}>{l}</div>))}
      </div>
      {tab === "missions" && (
        <>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:18 }}>
            {[{ label:"Total Missions", value:"0", icon:I.surv, color:T.govGreen },{ label:"Active", value:"0", icon:I.chk, color:T.info },{ label:"Completed", value:"0", icon:I.rep, color:T.darkBlueMid },{ label:"Pending", value:"0", icon:I.alert, color:T.warning }].map(s=><Stat key={s.label} {...s} />)}
          </div>
          <Card title="Survey Mission Registry"><Empty icon={I.surv} title="No Survey Missions Found" msg="Create a new mission to begin coordinated field data collection." action={{ label:"Create Mission", fn:()=>{} }} /></Card>
        </>
      )}
      {tab === "teams" && <Card title="Survey Teams"><Empty icon={I.user} title="No Teams Configured" msg="Configure survey teams and assign district responsibilities." /></Card>}
      {tab === "schedule" && <Card title="Survey Schedule"><Empty icon={I.rep} title="No Schedule Set" msg="Create missions to populate the survey calendar." /></Card>}
    </div>
  );
}

// ── App Shell ──────────────────────────────────────────────────────────────────
function AppShell() {
  const { page } = useAuth();
  const [col, setCol] = useState(false);
  const PAGES = { dash:<AdminDash/>, fdash:<FarmerDash/>, ddash:<DistrictDash/>, sdash:<SurveyDash/>, gis:<GISDash/>, drone:<DroneDash/>, upload:<UploadPage/>, reports:<ReportsPage/>, alerts:<AlertsPage/>, profile:<ProfilePage/>, settings:<SettingsPage/>, survey:<SurveyMgmt/> };
  return (
    <div style={{ display:"flex", flexDirection:"column", minHeight:"100vh", maxHeight:"100vh", overflow:"hidden" }}>
      <GovRibbon />
      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
        <Sidebar col={col} setCol={setCol} />
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
          <Topbar />
          <main style={{ flex:1, overflowY:"auto", padding:"22px 24px 36px" }}>
            {PAGES[page] || <AdminDash />}
          </main>
          <footer style={{ background:T.darkBlue, color:"rgba(255,255,255,0.5)", fontSize:11, padding:"12px 22px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0, borderTop:`2px solid ${T.govGreen}` }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}><Logo size={22} text={false} light /><span>AGROSCAN-X · National Agricultural GeoSpatial Monitoring System</span></div>
            <span>© 2025 Government of India · Ministry of Agriculture & Farmers Welfare · v2.4.1</span>
          </footer>
        </div>
      </div>
    </div>
  );
}

// ── Login ──────────────────────────────────────────────────────────────────────
function LoginScreen() {
  const { login } = useAuth();
  const [sub, setSub] = useState("login");
  const [form, setForm] = useState({ email:"", password:"", role:"Government Admin" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [reg, setReg] = useState({ name:"", email:"", phone:"", district:"", role:"Farmer", password:"" });
  const [fe, setFe] = useState(""); const [fs, setFs] = useState(false);
  const roles = ["Government Admin","District Officer","Survey Team","Farmer"];
  const doLogin = () => {
    if (!form.email || !form.password) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); login({ name: "Rajesh Kumar", email: form.email, role: form.role, district: "Pune" }); }, 900);
  };
  return (
    <div style={{ minHeight:"100vh", background:T.darkBlue, display:"flex", flexDirection:"column" }}>
      <GovRibbon />
      <div style={{ flex:1, display:"flex" }}>
        {/* Left */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", padding:"50px 60px", background:`linear-gradient(145deg,${T.darkBlue} 0%,${T.darkBlueMid} 100%)` }}>
          <Logo size={48} light />
          <div style={{ marginTop:36, color:"white" }}>
            <h2 style={{ fontSize:26, fontWeight:300, fontFamily:"'DM Serif Display',serif", lineHeight:1.35, marginBottom:14 }}>National Agricultural<br />Intelligence Platform</h2>
            <p style={{ fontSize:13, color:"rgba(255,255,255,0.6)", lineHeight:1.8, maxWidth:360 }}>A centralized GIS-enabled monitoring system for crop surveys, Pixhawk drone telemetry, farmer data collection and district-level agricultural intelligence.</p>
          </div>
          <div style={{ marginTop:40, display:"flex", flexDirection:"column", gap:14 }}>
            {[["🛰","Real-time Pixhawk Drone Telemetry"],["🗺","GIS District Mapping — Maharashtra"],["👨🌾","Farmer Geo-tagged Upload Portal"],["📊","District Analytics & Crop Health Reports"]].map(([ic,l])=>(
              <div key={l} style={{ display:"flex", alignItems:"center", gap:11, color:"rgba(255,255,255,0.7)", fontSize:13 }}><span style={{ fontSize:17 }}>{ic}</span><span>{l}</span></div>
            ))}
          </div>
          <div style={{ marginTop:"auto", paddingTop:36, borderTop:"1px solid rgba(255,255,255,0.1)", fontSize:10, color:"rgba(255,255,255,0.35)", lineHeight:1.8 }}>
            Ministry of Agriculture & Farmers Welfare · Govt. of India<br />© 2025. Authorized access only.
          </div>
        </div>
        {/* Right */}
        <div style={{ width:440, background:T.white, display:"flex", flexDirection:"column", justifyContent:"center", padding:"50px 44px", overflowY:"auto" }}>
          {sub === "login" && (
            <div className="fi">
              <div style={{ marginBottom:28 }}>
                <h2 style={{ fontSize:21, fontWeight:700, color:T.darkBlue }}>Sign In to AGROSCAN-X</h2>
                <p style={{ fontSize:13, color:T.grayText, marginTop:3 }}>Authorized government personnel only</p>
              </div>
              <div style={{ marginBottom:14 }}>
                <label style={{ fontSize:12, fontWeight:500, color:T.darkText, display:"block", marginBottom:5 }}>Login Role</label>
                <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})} style={{ width:"100%", padding:"9px 12px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite }}>
                  {roles.map(r=><option key={r}>{r}</option>)}
                </select>
              </div>
              <div style={{ marginBottom:14 }}>
                <label style={{ fontSize:12, fontWeight:500, color:T.darkText, display:"block", marginBottom:5 }}>Email / User ID</label>
                <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Enter your email" style={{ width:"100%", padding:"9px 12px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite }} />
              </div>
              <div style={{ marginBottom:6 }}>
                <label style={{ fontSize:12, fontWeight:500, color:T.darkText, display:"block", marginBottom:5 }}>Password</label>
                <div style={{ position:"relative" }}>
                  <input value={form.password} onChange={e=>setForm({...form,password:e.target.value})} type={showPw?"text":"password"} placeholder="Enter password"
                    onKeyDown={e=>e.key==="Enter"&&doLogin()}
                    style={{ width:"100%", padding:"9px 40px 9px 12px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite }} />
                  <button onClick={()=>setShowPw(!showPw)} style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", color:T.grayText, cursor:"pointer" }}>{showPw?I.eyex:I.eye}</button>
                </div>
              </div>
              <div style={{ textAlign:"right", marginBottom:22 }}><button onClick={()=>setSub("forgot")} style={{ background:"none", border:"none", color:T.govGreen, fontSize:12, fontWeight:500, cursor:"pointer" }}>Forgot Password?</button></div>
              <button className="bp" onClick={doLogin} disabled={loading} style={{ width:"100%", padding:12, fontSize:14, borderRadius:7 }}>{loading?"Signing In…":"Sign In"}</button>
              <div style={{ textAlign:"center", marginTop:18, fontSize:12, color:T.grayText }}>New user?{" "}<button onClick={()=>setSub("register")} style={{ background:"none", border:"none", color:T.govGreen, fontWeight:600, fontSize:12, cursor:"pointer" }}>Register Here</button></div>
              <div style={{ marginTop:24, padding:14, background:T.grayCard, borderRadius:8, border:`1px solid ${T.grayBorder}` }}>
                <div style={{ fontSize:10, fontWeight:600, color:T.grayText, marginBottom:7 }}>DEMO — Click any role to auto-fill</div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:4 }}>
                  {roles.map(r=>(
                    <button key={r} onClick={()=>setForm({email:"demo@agroscan.gov.in",password:"demo123",role:r})}
                      style={{ textAlign:"left", background:"none", border:`1px solid ${T.grayBorder}`, padding:"5px 8px", fontSize:11, color:T.info, cursor:"pointer", borderRadius:5 }}>→ {r}</button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {sub === "register" && (
            <div className="fi">
              <button onClick={()=>setSub("login")} style={{ background:"none", border:"none", color:T.govGreen, fontSize:12, marginBottom:18, cursor:"pointer" }}>← Back to Login</button>
              <h2 style={{ fontSize:20, fontWeight:700, color:T.darkBlue, marginBottom:4 }}>Create Account</h2>
              <p style={{ fontSize:12, color:T.grayText, marginBottom:22 }}>Register for AGROSCAN-X access</p>
              {[["name","Full Name","text","Your full name"],["email","Email","email","Official email"],["phone","Mobile","tel","10-digit mobile"],["district","District","text","e.g. Pune"]].map(([k,l,t,p])=>(
                <div key={k} style={{ marginBottom:12 }}>
                  <label style={{ fontSize:12, fontWeight:500, color:T.darkText, display:"block", marginBottom:4 }}>{l}</label>
                  <input type={t} value={reg[k]} onChange={e=>setReg({...reg,[k]:e.target.value})} placeholder={p} style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite }} />
                </div>
              ))}
              <div style={{ marginBottom:12 }}>
                <label style={{ fontSize:12, fontWeight:500, color:T.darkText, display:"block", marginBottom:4 }}>Role</label>
                <select value={reg.role} onChange={e=>setReg({...reg,role:e.target.value})} style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite }}>
                  {roles.map(r=><option key={r}>{r}</option>)}
                </select>
              </div>
              <div style={{ marginBottom:20 }}>
                <label style={{ fontSize:12, fontWeight:500, color:T.darkText, display:"block", marginBottom:4 }}>Password</label>
                <input type="password" value={reg.password} onChange={e=>setReg({...reg,password:e.target.value})} placeholder="Min. 8 characters" style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite }} />
              </div>
              <button className="bp" style={{ width:"100%", padding:12 }} onClick={()=>setSub("login")}>Submit Registration</button>
              <p style={{ fontSize:11, color:T.grayText, marginTop:12, textAlign:"center" }}>Requires verification by District Officer.</p>
            </div>
          )}
          {sub === "forgot" && (
            <div className="fi">
              <button onClick={()=>setSub("login")} style={{ background:"none", border:"none", color:T.govGreen, fontSize:12, marginBottom:18, cursor:"pointer" }}>← Back to Login</button>
              {!fs ? (
                <>
                  <h2 style={{ fontSize:20, fontWeight:700, color:T.darkBlue, marginBottom:4 }}>Reset Password</h2>
                  <p style={{ fontSize:12, color:T.grayText, marginBottom:22 }}>Enter your registered email to receive a reset link.</p>
                  <label style={{ fontSize:12, fontWeight:500, color:T.darkText, display:"block", marginBottom:5 }}>Registered Email</label>
                  <input type="email" value={fe} onChange={e=>setFe(e.target.value)} placeholder="Enter your email" style={{ width:"100%", padding:"9px 11px", border:`1.5px solid ${T.grayBorder}`, borderRadius:7, fontSize:13, background:T.offWhite, marginBottom:20 }} />
                  <button className="bp" style={{ width:"100%", padding:12 }} onClick={()=>setFs(true)}>Send Reset Link</button>
                </>
              ) : (
                <div style={{ textAlign:"center", padding:"36px 0" }}>
                  <div style={{ width:60, height:60, borderRadius:"50%", background:T.successPale, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", color:T.govGreen, transform:"scale(1.2)" }}>{I.chk}</div>
                  <h3 style={{ fontSize:17, fontWeight:600, color:T.darkBlue, marginBottom:7, marginTop:6 }}>Email Sent</h3>
                  <p style={{ fontSize:13, color:T.grayText }}>Instructions sent to <strong>{fe}</strong>. Check your inbox.</p>
                  <button className="bo" style={{ marginTop:20 }} onClick={()=>{setSub("login");setFs(false);}}>Back to Login</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Root ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dash");
  const login = (u) => {
    const map = { "Government Admin":"dash", "District Officer":"ddash", "Farmer":"fdash", "Survey Team":"sdash" };
    setPage(map[u.role] || "dash");
    setUser(u);
  };
  const logout = () => { setUser(null); setPage("dash"); };
  return (
    <AuthCtx.Provider value={{ user, login, logout, page, setPage }}>
      <GS />
      {!user ? <LoginScreen /> : <AppShell />}
    </AuthCtx.Provider>
  );
}
