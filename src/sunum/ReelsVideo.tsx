import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  getReelSceneStarts,
  REEL_TRANSITION_FRAMES,
  SUNUM_REELS_SCREENSHOTS,
  SunumReelProps,
} from "./schema";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FONT = "Arial, Helvetica, sans-serif";

const Backdrop: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 90) * 24;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(155deg,#07111E 0%,#071B25 48%,#05090D 100%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 930, height: 930, borderRadius: "50%", left: 70 + drift, top: -330, background: `radial-gradient(circle,${accent}35 0%,transparent 68%)`, filter: "blur(85px)" }} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.14, backgroundImage: "linear-gradient(to right,rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.08) 1px,transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(circle at 50% 45%,black 15%,transparent 85%)" }} />
    </AbsoluteFill>
  );
};

const Eyebrow: React.FC<{ children: React.ReactNode; accent: string }> = ({ children, accent }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, border: `1px solid ${accent}66`, background: "rgba(255,255,255,.055)", padding: "10px 18px", borderRadius: 999, color: "#D6E4EE", fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 1.1 }}>
    <span style={{ width: 9, height: 9, borderRadius: 99, background: accent, boxShadow: `0 0 16px ${accent}` }} />
    {children}
  </div>
);

const HookScene: React.FC<{ p: SunumReelProps }> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 2, fps, config: { damping: 18, stiffness: 125 } });
  const word = spring({ frame: frame - 10, fps, config: { damping: 18, stiffness: 145 } });
  return (
    <AbsoluteFill>
      <Backdrop accent={p.accentColor} />
      <div style={{ position: "absolute", top: 190, left: 66, right: 66, display: "flex", flexDirection: "column", gap: 38 }}>
        <Eyebrow accent={p.accentColor}>{p.format === "organic" ? "İŞLETMELER İÇİN KISA NOT" : "SUNUM ERP · İŞLETME ÇÖZÜMÜ"}</Eyebrow>
        <div style={{ fontFamily: FONT, color: "#F8FAFC", fontSize: 78, lineHeight: 1.04, fontWeight: 850, letterSpacing: -2.4, opacity: interpolate(enter,[0,.35],[0,1],CLAMP), transform: `translateY(${interpolate(enter,[0,1],[34,0],CLAMP)}px)` }}>
          {p.hook}
        </div>
        <div style={{ height: 8, width: 180, borderRadius: 99, background: p.accentColor, transform: `scaleX(${word})`, transformOrigin: "left" }} />
        <div style={{ color: "#9FB2C2", fontFamily: FONT, fontSize: 26, letterSpacing: 1.2, fontWeight: 650 }}>SUNUM ERP</div>
      </div>
      <div style={{ position: "absolute", bottom: 170, left: 66, right: 66, color: "#718696", fontFamily: FONT, fontSize: 20, letterSpacing: 2 }}>OPERASYON • KONTROL • VERİMLİLİK</div>
    </AbsoluteFill>
  );
};

const ProblemScene: React.FC<{ p: SunumReelProps }> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 4, fps, config: { damping: 21, stiffness: 130 } });
  const lines = p.problem.split("\n").filter(Boolean);
  return (
    <AbsoluteFill>
      <Backdrop accent="#F59E0B" />
      <div style={{ position: "absolute", top: 175, left: 66, right: 66 }}>
        <Eyebrow accent="#F59E0B">ASİL SORUN NEREDE?</Eyebrow>
        <div style={{ marginTop: 48, fontFamily: FONT, fontSize: 56, lineHeight: 1.15, color: "#F8FAFC", fontWeight: 800, opacity: interpolate(enter,[0,.35],[0,1],CLAMP), transform: `translateY(${interpolate(enter,[0,1],[30,0],CLAMP)}px)` }}>{p.problem}</div>
        <div style={{ marginTop: 52, height: 2, background: "rgba(255,255,255,.12)" }} />
        <div style={{ marginTop: 38, fontFamily: FONT, fontSize: 23, color: "#9FB2C2", lineHeight: 1.55 }}>Sorun yalnızca iş yükü değil; bilgi, stok ve kararların birbirinden kopması.</div>
      </div>
      <div style={{ position: "absolute", bottom: 190, left: 66, right: 66, display: "flex", gap: 14 }}>
        {["DAĞINIK BİLGİ","GEÇ FARK EDİLEN RİSK","KONTROL KAYBI"].map((v,i)=><div key={v} style={{ flex:1, border: "1px solid rgba(255,255,255,.12)", borderRadius: 16, padding: "18px 12px", color: i===1?"#FBBF24":"#AFC1CF", fontFamily:FONT, fontSize:15, fontWeight:800, textAlign:"center", background:"rgba(0,0,0,.24)" }}>{v}</div>)}
      </div>
    </AbsoluteFill>
  );
};

const ProductScene: React.FC<{ p: SunumReelProps }> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 3, fps, config: { damping: 22, stiffness: 145 } });
  const image = SUNUM_REELS_SCREENSHOTS[p.screenshotKey];
  const zoom = interpolate(frame,[0,Math.max(30,p.sceneDurations[2]-16)],[1,1.13],{...CLAMP,easing:Easing.inOut(Easing.cubic)});
  return (
    <AbsoluteFill>
      <Backdrop accent={p.accentColor} />
      <div style={{ position:"absolute", top:142, left:58, right:58 }}>
        <Eyebrow accent={p.accentColor}>SUNUM ERP · {p.moduleLabel.toLocaleUpperCase("tr-TR")}</Eyebrow>
        <div style={{ marginTop:34, fontFamily:FONT, color:"#F8FAFC", fontSize:53, lineHeight:1.1, fontWeight:850 }}>{p.solution}</div>
      </div>
      <div style={{ position:"absolute", top:590, left:46, width:988, height:790, borderRadius:26, overflow:"hidden", border:"1px solid rgba(255,255,255,.2)", background:"#07111E", boxShadow:"0 34px 100px rgba(0,0,0,.58)", opacity:interpolate(enter,[0,.32],[0,1],CLAMP), transform:`translateY(${interpolate(enter,[0,1],[40,0],CLAMP)}px)` }}>
        <div style={{ height:54, background:"#0C1927", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 20px", fontFamily:FONT, color:"#D9E4ED", fontSize:16, fontWeight:700 }}>
          <span style={{display:"flex",alignItems:"center",gap:12}}><span style={{width:10,height:10,borderRadius:99,background:p.accentColor}}/> SUNUM ERP</span>
          <span style={{color:"#7F98AA"}}>{p.moduleLabel}</span>
        </div>
        <div style={{ position:"relative", width:"100%", height:736, overflow:"hidden", background:"#fff" }}>
          <Img src={staticFile(image)} style={{ position:"absolute", width:"100%", height:"100%", objectFit:"contain", objectPosition:"center", transform:`scale(${zoom})`, transformOrigin:"center center" }} />
        </div>
      </div>
      <div style={{ position:"absolute", top:1430, left:62, right:62, display:"flex", gap:14, flexWrap:"wrap" }}>
        {p.proofPoints.slice(0,3).map((v,i)=><div key={i} style={{ flex:"1 1 45%", borderRadius:14, background:"rgba(12,24,36,.9)", border:`1px solid ${p.accentColor}55`, padding:"17px 20px", fontFamily:FONT, color:"#E5EDF3", fontSize:20, fontWeight:700 }}>{v}</div>)}
      </div>
    </AbsoluteFill>
  );
};

const ProofScene: React.FC<{ p: SunumReelProps }> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Backdrop accent={p.accentColor} />
      <div style={{ position:"absolute", top:200, left:66, right:66 }}>
        <Eyebrow accent={p.accentColor}>ÖZELLİK DEĞİL, İŞ AKIŞI</Eyebrow>
        <div style={{ marginTop:45, color:"#F8FAFC", fontFamily:FONT, fontSize:61, fontWeight:850, lineHeight:1.08 }}>Operasyonunuzu tek bir akışta görün.</div>
        <div style={{ marginTop:52, display:"flex", flexDirection:"column", gap:22 }}>
          {p.proofPoints.slice(0,3).map((v,i)=>{
            const s=spring({frame:frame-(8+i*7),fps,config:{damping:20,stiffness:140}});
            return <div key={i} style={{display:"flex",gap:18,alignItems:"center",padding:"24px 22px",borderRadius:18,background:"rgba(255,255,255,.055)",border:"1px solid rgba(255,255,255,.13)",opacity:interpolate(s,[0,.35],[0,1],CLAMP),transform:`translateX(${interpolate(s,[0,1],[36,0],CLAMP)}px)`}}>
              <div style={{width:42,height:42,borderRadius:13,background:p.accentColor,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:FONT,fontWeight:900,color:"#031019",fontSize:21}}>{i+1}</div>
              <div style={{fontFamily:FONT,fontSize:27,color:"#E4EDF4",fontWeight:700,lineHeight:1.28}}>{v}</div>
            </div>;
          })}
        </div>
        {p.proofDisclaimer ? <div style={{marginTop:22,fontFamily:FONT,fontSize:17,color:"#8CA1B1"}}>{p.proofDisclaimer}</div>:null}
      </div>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC<{ p: SunumReelProps }> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter=spring({frame:frame-8,fps,config:{damping:18,stiffness:125}});
  return (
    <AbsoluteFill>
      <Backdrop accent={p.accentColor} />
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 70px",textAlign:"center",opacity:interpolate(enter,[0,.35],[0,1],CLAMP),transform:`translateY(${interpolate(enter,[0,1],[34,0],CLAMP)}px)`}}>
        <div style={{fontFamily:FONT,fontWeight:900,fontSize:22,letterSpacing:5,color:p.accentColor}}>SUNUM ERP</div>
        <div style={{marginTop:32,fontFamily:FONT,fontWeight:850,fontSize:70,lineHeight:1.06,color:"#F8FAFC"}}>{p.cta}</div>
        <div style={{marginTop:42,background:p.accentColor,color:"#041018",borderRadius:999,padding:"22px 34px",fontFamily:FONT,fontSize:25,fontWeight:850,boxShadow:`0 18px 56px ${p.accentColor}55`}}>{p.format==="organic"?"Takip et · Kaydet · Paylaş":"Canlı demoyu inceleyin"}</div>
        <div style={{marginTop:36,color:"#91A6B6",fontFamily:FONT,fontSize:22}}>{p.website}</div>
      </div>
    </AbsoluteFill>
  );
};

const SceneCaption: React.FC<{ text: string; accent: string }> = ({ text, accent }) => {
  const frame = useCurrentFrame();
  const cleanText = text.replace(/\[[^\]]+\]/g, "").trim();
  const opacity = interpolate(frame, [0, 7], [0, 1], CLAMP);
  const lift = interpolate(frame, [0, 7], [16, 0], CLAMP);
  return (
    <div
      style={{
        position: "absolute",
        left: 58,
        right: 58,
        bottom: 128,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: \`translateY(\${lift}px)\`,
      }}
    >
      <div
        style={{
          maxWidth: 960,
          borderRadius: 20,
          border: "1px solid rgba(255,255,255,.22)",
          borderBottom: \`4px solid \${accent}\`,
          background: "rgba(3,8,14,.90)",
          padding: "18px 26px",
          boxShadow: "0 14px 40px rgba(0,0,0,.38)",
        }}
      >
        <div
          style={{
            color: "#FFFFFF",
            fontFamily: FONT,
            fontSize: 30,
            fontWeight: 800,
            lineHeight: 1.22,
            textAlign: "center",
            textShadow: "0 2px 8px rgba(0,0,0,.45)",
          }}
        >
          {cleanText}
        </div>
      </div>
    </div>
  );
};

const SceneCrossfade: React.FC<{ durationInFrames: number; children: React.ReactNode }> = ({ durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, REEL_TRANSITION_FRAMES], [0, 1], CLAMP);
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - REEL_TRANSITION_FRAMES), durationInFrames],
    [1, 0],
    CLAMP
  );
  return <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>{children}</AbsoluteFill>;
};

export const SunumReelVideo: React.FC<{ project: SunumReelProps }> = ({ project: p }) => {
  const starts = getReelSceneStarts(p.sceneDurations);
  const totalFrames = p.sceneDurations.reduce((sum, value) => sum + value, 0) -
    (p.sceneDurations.length - 1) * REEL_TRANSITION_FRAMES;

  const scenes = [
    <HookScene p={p} />,
    <ProblemScene p={p} />,
    <ProductScene p={p} />,
    <ProofScene p={p} />,
    <OutroScene p={p} />,
  ];

  return (
    <AbsoluteFill style={{ background: "#05090D" }}>
      {p.musicFile ? (
        <Sequence from={0} durationInFrames={totalFrames}>
          <Audio src={staticFile(p.musicFile)} volume={p.musicVolume} />
        </Sequence>
      ) : null}
      {p.voiceoverFiles.map((file, index) => (
        <Sequence
          key={file}
          from={starts[index]}
          durationInFrames={p.sceneDurations[index]}
        >
          <Audio src={staticFile(file)} volume={1} />
        </Sequence>
      ))}
      {scenes.map((scene, index) => (
        <Sequence
          key={index}
          from={starts[index]}
          durationInFrames={p.sceneDurations[index]}
          name={["Kanca", "Problem", "Ürün Kanıtı", "Fayda", "CTA"][index]}
        >
          <SceneCrossfade durationInFrames={p.sceneDurations[index]}>
            <>
              {scene}
              <SceneCaption text={p.voiceScenes[index]} accent={p.accentColor} />
            </>
          </SceneCrossfade>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
