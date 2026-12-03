import { useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Download,
  ImagePlus,
  Link2,
  Moon,
  RotateCw,
  Sparkles,
  Sun,
  Upload,
} from "lucide-react";
import { toast } from "sonner";

type Template = {
  id: string;
  title: string;
  category: string;
  note: string;
  accent: string;
  scene: string;
  icon: string;
};

const templates: Template[] = [
  { id: "spawn", title: "Spawn Point", category: "Populer", note: "Berdiri di depan portal", accent: "#8d72ff", scene: "#24233c", icon: "✦" },
  { id: "champion", title: "PTS Champion", category: "Badge", note: "Pose pemenang", accent: "#e9b84b", scene: "#36301d", icon: "♛" },
  { id: "skyblock", title: "Skyblock", category: "Adventure", note: "Lompat ke pulau baru", accent: "#54c5c2", scene: "#16353b", icon: "↗" },
  { id: "night", title: "Night Shift", category: "Moody", note: "Cahaya malam neon", accent: "#f16b8f", scene: "#301d35", icon: "☾" },
  { id: "builder", title: "The Builder", category: "Classic", note: "Ready bikin dunia", accent: "#d5794f", scene: "#3b2921", icon: "⌂" },
  { id: "squad", title: "PTS Squad", category: "Social", note: "Foto bareng tim", accent: "#74ad57", scene: "#263623", icon: "+" },
];

const categories = ["Semua", "Populer", "Badge", "Adventure", "Moody", "Classic", "Social"];

function PixelAvatar({ accent, skinLoaded, rotation, zoom, pose }: { accent: string; skinLoaded: boolean; rotation: number; zoom: number; pose: string }) {
  return (
    <div className="avatar-stage" style={{ "--avatar-accent": accent, "--avatar-rotation": `${rotation}deg`, "--avatar-zoom": zoom / 100 } as React.CSSProperties}>
      <div className={`pixel-avatar pose-${pose}`}>
        <div className="avatar-shadow" />
        <div className="avatar-head"><span className="hair" /><span className="eye left" /><span className="eye right" /><span className="smile" /></div>
        <div className="avatar-body"><span className="shirt-mark">{skinLoaded ? "SKIN" : "PTS"}</span></div>
        <div className="avatar-arm arm-left" /><div className="avatar-arm arm-right" />
        <div className="avatar-leg leg-left" /><div className="avatar-leg leg-right" />
      </div>
      <div className="stage-corner stage-corner-tl">PTS / 01</div>
      <div className="stage-corner stage-corner-br">{skinLoaded ? "CUSTOM SKIN" : "ARPI MC"}</div>
    </div>
  );
}

export default function Home() {
  const [activeId, setActiveId] = useState("spawn");
  const [category, setCategory] = useState("Semua");
  const [skinName, setSkinName] = useState("");
  const [pose, setPose] = useState("idle");
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [light, setLight] = useState(70);
  const [shadow, setShadow] = useState(true);
  const [floor, setFloor] = useState(true);
  const [background, setBackground] = useState("scene");
  const fileRef = useRef<HTMLInputElement>(null);
  const selected = templates.find((template) => template.id === activeId) ?? templates[0];
  const filtered = useMemo(() => category === "Semua" ? templates : templates.filter((template) => template.category === category), [category]);

  const onFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".png")) {
      toast.error("Skin harus berupa file PNG.");
      return;
    }
    setSkinName(file.name);
    toast.success("Skin berhasil dimuat ke preview.");
  };

  const settings = { template: selected.id, pose, rotation, zoom, light, shadow, floor, background, skin: skinName || "default" };

  const copySettings = async () => {
    await navigator.clipboard?.writeText(JSON.stringify(settings, null, 2));
    toast.success("Pengaturan avatar disalin.");
  };

  const downloadAvatar = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 900; canvas.height = 900;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = selected.scene; ctx.fillRect(0, 0, 900, 900);
    ctx.fillStyle = selected.accent; ctx.globalAlpha = .22; ctx.fillRect(70, 90, 760, 720);
    ctx.globalAlpha = 1; ctx.fillStyle = "#f2e8d5"; ctx.font = "700 24px monospace"; ctx.fillText("ARPI MC / PTS", 60, 70);
    ctx.fillStyle = "#1c1b22"; ctx.fillRect(300, 200, 300, 300); ctx.fillStyle = selected.accent; ctx.fillRect(335, 235, 230, 230);
    ctx.fillStyle = "#2a2630"; ctx.fillRect(345, 520, 210, 180); ctx.fillStyle = "#e9b84b"; ctx.font = "700 30px monospace"; ctx.fillText("PTS", 420, 625);
    ctx.fillStyle = "#f2e8d5"; ctx.font = "500 18px monospace"; ctx.fillText(`${selected.title.toUpperCase()} • ${pose.toUpperCase()}`, 60, 850);
    const link = document.createElement("a"); link.download = `arpimc-pts-${selected.id}.png`; link.href = canvas.toDataURL("image/png"); link.click();
    toast.success("Avatar PNG siap diunduh.");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><div className="brand-mark">A</div><div><div className="brand-name">ArpiMC<span>-PTS</span></div><div className="brand-sub">AVATAR MAKER / v1.0</div></div></div>
        <div className="top-actions"><button className="text-button"><Moon size={15} /> Dark mode</button><button className="pill-button">My gallery <ChevronDown size={15} /></button></div>
      </header>

      <main className="workspace">
        <aside className="template-panel">
          <div className="eyebrow">01 / TEMPLATE LIBRARY</div>
          <h1>Make your<br /><em>PTS avatar.</em></h1>
          <p className="intro">Pilih template, masukkan skin Minecraft kamu, lalu bikin foto profil yang beda.</p>
          <div className="filter-row">{categories.map((item) => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}</div>
          <div className="template-list">{filtered.map((template) => <button key={template.id} onClick={() => setActiveId(template.id)} className={activeId === template.id ? "template-card active" : "template-card"}>
            <div className="template-thumb" style={{ "--thumb-accent": template.accent, "--thumb-scene": template.scene } as React.CSSProperties}><span>{template.icon}</span><div className="mini-person" /></div>
            <div className="template-copy"><strong>{template.title}</strong><small>{template.note}</small></div><span className="template-index">{String(templates.indexOf(template) + 1).padStart(2, "0")}</span>
          </button>)}</div>
          <button className="add-template" onClick={() => toast.info("Template baru bisa ditambahkan lewat data katalog templates.")}><Sparkles size={15} /> Add more templates <span>↗</span></button>
        </aside>

        <section className="preview-panel">
          <div className="preview-toolbar"><div><span className="live-dot" /> LIVE PREVIEW <span className="toolbar-muted">/ {selected.title}</span></div><div className="toolbar-icons"><button aria-label="Rotate" onClick={() => setRotation((value) => value + 15)}><RotateCw size={16} /></button><button aria-label="Light"><Sun size={16} /></button></div></div>
          <PixelAvatar accent={selected.accent} skinLoaded={Boolean(skinName)} rotation={rotation} zoom={zoom} pose={pose} />
          <div className="preview-caption"><div><span className="caption-label">CURRENT TEMPLATE</span><strong>{selected.title}</strong></div><div className="caption-meta">{selected.category}<br /><span>customizable</span></div></div>
        </section>

        <aside className="controls-panel">
          <div className="eyebrow">02 / CUSTOMIZE</div>
          <div className="control-section"><div className="section-title"><span>Skin Minecraft</span><span className="section-count">PNG / 200KB</span></div><input ref={fileRef} type="file" accept="image/png" hidden onChange={onFile} /><button className="upload-box" onClick={() => fileRef.current?.click()}><div className="upload-icon"><Upload size={17} /></div><div><strong>{skinName || "Upload skin PNG"}</strong><small>{skinName ? "Skin aktif di preview" : "atau klik untuk memilih file"}</small></div><ImagePlus size={18} className="upload-arrow" /></button></div>
          <div className="control-section"><div className="section-title"><span>Pose</span><span className="section-count">{pose.toUpperCase()}</span></div><div className="segmented">{["idle", "wave", "jump"].map((item) => <button key={item} className={pose === item ? "selected" : ""} onClick={() => setPose(item)}>{item}</button>)}</div></div>
          <div className="control-section"><div className="section-title"><span>Camera</span><button className="reset" onClick={() => { setRotation(0); setZoom(100); }}>reset</button></div><label className="range-label"><span>Rotate</span><output>{rotation}°</output></label><input type="range" min="-180" max="180" value={rotation} onChange={(e) => setRotation(Number(e.target.value))} /><label className="range-label"><span>Zoom</span><output>{zoom}%</output></label><input type="range" min="75" max="130" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} /></div>
          <div className="control-section"><div className="section-title"><span>Scene</span><span className="section-count">LIGHTING</span></div><label className="range-label"><span>Light intensity</span><output>{light}</output></label><input type="range" min="0" max="100" value={light} onChange={(e) => setLight(Number(e.target.value))} /><div className="switch-row"><span><Sun size={15} /> Shadows</span><button className={shadow ? "switch on" : "switch"} onClick={() => setShadow(!shadow)}><i /></button></div><div className="switch-row"><span><span className="floor-icon">▱</span> Floor</span><button className={floor ? "switch on" : "switch"} onClick={() => setFloor(!floor)}><i /></button></div><div className="background-options">{["scene", "solid", "none"].map((item) => <button key={item} className={background === item ? "bg-option active" : "bg-option"} onClick={() => setBackground(item)}>{item}</button>)}</div></div>
          <div className="action-stack"><button className="download-button" onClick={downloadAvatar}><Download size={17} /> Download avatar <span>PNG</span></button><button className="share-button" onClick={copySettings}><Link2 size={16} /> Copy share settings</button></div>
          <div className="saved-note"><Check size={14} /> Your changes are saved locally</div>
        </aside>
      </main>
      <footer className="footer"><span>ARPI MC / PTS</span><span>Made for builders, players &amp; profile pics.</span><span className="footer-status"><span className="live-dot" /> All systems good</span></footer>
    </div>
  );
}
