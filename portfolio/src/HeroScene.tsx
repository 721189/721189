export default function HeroScene() {
  return <div className="scene hero-scene" role="img" aria-label="Animated abstract network model representing connected engineering systems">
    <svg className="hero-scene-art" viewBox="0 0 560 500" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="coreFill"><stop stopColor="#183e55"/><stop offset=".72" stopColor="#0b1b2b"/><stop offset="1" stopColor="#07111d"/></radialGradient>
        <linearGradient id="ringStroke" x1="60" y1="80" x2="500" y2="420"><stop stopColor="#63e6f2" stopOpacity=".08"/><stop offset=".52" stopColor="#63e6f2" stopOpacity=".62"/><stop offset="1" stopColor="#a78bfa" stopOpacity=".18"/></linearGradient>
        <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      <circle cx="280" cy="250" r="178" stroke="url(#ringStroke)" strokeWidth="1.2" strokeDasharray="3 9" className="hero-orbit orbit-a"/>
      <ellipse cx="280" cy="250" rx="218" ry="92" transform="rotate(-31 280 250)" stroke="#63e6f2" strokeOpacity=".28" strokeWidth="1" className="hero-orbit orbit-b"/>
      <ellipse cx="280" cy="250" rx="218" ry="92" transform="rotate(48 280 250)" stroke="#a78bfa" strokeOpacity=".25" strokeWidth="1" className="hero-orbit orbit-c"/>
      <g className="hero-network">
        <path d="M280 250 174 143 116 220 185 333 280 250 392 146 454 236 376 350 280 250 280 82 280 418M174 143 280 82 392 146M116 220 280 250 454 236M185 333 280 418 376 350M174 143 185 333M392 146 376 350M116 220 174 143M454 236 392 146" stroke="#63e6f2" strokeOpacity=".35" strokeWidth="1.2"/>
        <path d="M174 143 280 250 392 146M185 333 280 250 376 350" stroke="#a78bfa" strokeOpacity=".3" strokeWidth="1.2"/>
        {[[280,82],[174,143],[116,220],[185,333],[280,418],[376,350],[454,236],[392,146]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="8" fill="#63e6f2" opacity=".12" filter="url(#softGlow)"/><circle cx={x} cy={y} r={i%2===0?3.8:2.8} fill={i%3===0?"#b9a7ff":"#75e8f4"}/></g>)}
      </g>
      <circle cx="280" cy="250" r="82" fill="#63e6f2" opacity=".08" filter="url(#softGlow)"/>
      <circle cx="280" cy="250" r="58" fill="url(#coreFill)" stroke="#63e6f2" strokeOpacity=".55" strokeWidth="1.4"/>
      <circle cx="280" cy="250" r="43" stroke="#63e6f2" strokeOpacity=".28" strokeDasharray="2 6" className="hero-core-ring"/>
      <path d="M280 212 313 231V269L280 288 247 269V231L280 212Z" stroke="#8beaf2" strokeOpacity=".8" strokeWidth="1.4" fill="#0c2637"/>
      <path d="M280 212V250L313 269M280 250 247 269M280 250 313 231" stroke="#8beaf2" strokeOpacity=".62" strokeWidth="1.2"/>
      <circle cx="280" cy="250" r="5" fill="#a9f3f5"/>
      <circle cx="280" cy="250" r="3" fill="#fff"/>
      <circle cx="103" cy="122" r="2.5" fill="#a78bfa"/><circle cx="451" cy="112" r="2" fill="#63e6f2"/><circle cx="478" cy="333" r="2.5" fill="#a78bfa"/><circle cx="93" cy="360" r="2" fill="#63e6f2"/>
    </svg>
    <div className="scene-glow"/>
  </div>;
}
