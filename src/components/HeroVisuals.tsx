export function AgentConsole() {
  return (
    <div className="overflow-hidden rounded-[10px] border border-[#26365a] bg-navy2 shadow-[0_40px_100px_rgb(0_0_0/.45)]">
      <div className="flex items-center justify-between border-b border-[#22304f] bg-[#12203f] px-[18px] py-[13px]">
        <span className="font-mono text-[12.5px] text-[#9aa9c7]">agent · intake-and-qualify</span>
        <span className="flex items-center gap-[7px] font-mono text-xs text-[#7fe0a4]"><i className="pl block size-[7px] rounded-full bg-[#34d27a]" />running</span>
      </div>
      <div className="min-h-[278px] px-6 pb-6 pt-[22px] font-mono text-sm leading-[1.95]" aria-label="Example of an AI agent handling a new enquiry">
        <div className="l1 text-[#7e8daa]">$ agent start --task "handle new enquiry"</div>
        <div className="l2 text-[#e6ecf8]"><span className="text-ac">▸</span> Reading enquiry from the website form</div>
        <div className="l3 text-[#e6ecf8]"><span className="text-ac">▸</span> Checking CRM for an existing client</div>
        <div className="l4 text-[#e6ecf8]"><span className="text-ac">▸</span> Drafting a reply, proposing two call times</div>
        <div className="l5 text-[#e6ecf8]"><span className="text-ac">▸</span> Logging the lead and notifying the team</div>
        <div className="l6 mt-1.5 text-[#e6ecf8]"><span className="text-[#34d27a]">✓</span> Complete. Awaiting human approval<span className="bl ml-1.5 inline-block h-4 w-2 bg-ac align-[-3px]" /></div>
        <div className="mt-[18px] h-1 overflow-hidden rounded-sm bg-[#22304f]"><div className="pg h-full w-0 bg-ac" /></div>
      </div>
    </div>
  );
}

export function Orbit() {
  const lab = { fontFamily: "IBM Plex Mono, monospace", fontSize: 12, fill: "#fff" } as const;
  return (
    <svg viewBox="0 0 520 520" width="100%" className="mx-auto block max-w-[480px]" role="img" aria-label="Diagram: CRM, email, data and documents connected to a central AI agent">
      <g fill="none" stroke="#26365A" strokeWidth="1.5"><circle cx="260" cy="260" r="90"/><circle cx="260" cy="260" r="160" strokeDasharray="3 7"/><circle cx="260" cy="260" r="230"/></g>
      <g><animateTransform attributeName="transform" type="rotate" from="0 260 260" to="360 260 260" dur="30s" repeatCount="indefinite"/><circle cx="260" cy="30" r="7" fill="var(--ac)"/><circle cx="260" cy="490" r="5" fill="#fff"/><circle cx="30" cy="260" r="5" fill="#8FB0FF"/></g>
      <g><animateTransform attributeName="transform" type="rotate" from="360 260 260" to="0 260 260" dur="22s" repeatCount="indefinite"/>
        <rect x="232" y="88" width="56" height="26" rx="4" fill="#0F1A33" stroke="var(--ac)" strokeWidth="1.5"/><text x="260" y="106" textAnchor="middle" {...lab}>CRM</text>
        <rect x="344" y="248" width="64" height="26" rx="4" fill="#0F1A33" stroke="#4A5C82" strokeWidth="1.5"/><text x="376" y="266" textAnchor="middle" {...lab}>email</text>
        <rect x="228" y="406" width="64" height="26" rx="4" fill="#0F1A33" stroke="var(--ac)" strokeWidth="1.5"/><text x="260" y="424" textAnchor="middle" {...lab}>data</text>
        <rect x="112" y="248" width="64" height="26" rx="4" fill="#0F1A33" stroke="#4A5C82" strokeWidth="1.5"/><text x="144" y="266" textAnchor="middle" {...lab}>docs</text></g>
      <circle cx="260" cy="260" r="62" fill="var(--ac)"/><circle className="pl" cx="260" cy="260" r="76" fill="none" stroke="var(--ac)" strokeWidth="2"/>
      <text x="260" y="257" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="21" fontWeight="700" fill="#fff">AI agent</text>
      <text x="260" y="278" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#fff">plans · acts · reports</text>
    </svg>
  );
}

export function FlowDiagram() {
  const t = { fontFamily: "Inter, sans-serif", fontSize: 14, fontWeight: 600, fill: "#fff" } as const;
  return (
    <svg viewBox="0 0 520 360" width="100%" className="mx-auto block max-w-[540px]" role="img" aria-label="Diagram: a new enquiry and documents feed an AI agent, which acts on your systems and sends decisions to a person for approval">
      <g fill="none" stroke="#3A4A68" strokeWidth="2" className="dm"><path d="M140 80 C175 80 170 165 200 165"/><path d="M140 280 C175 280 170 195 200 195"/><path d="M320 165 C350 165 350 80 380 80"/><path d="M320 195 C350 195 350 280 380 280"/></g>
      <circle r="5" fill="var(--ac)"><animateMotion dur="3s" repeatCount="indefinite" path="M140 80 C175 80 170 165 200 165"/></circle>
      <circle r="5" fill="#fff"><animateMotion dur="3.4s" repeatCount="indefinite" path="M140 280 C175 280 170 195 200 195"/></circle>
      <circle r="5" fill="var(--ac)"><animateMotion dur="3.2s" repeatCount="indefinite" path="M320 165 C350 165 350 80 380 80"/></circle>
      <circle r="5" fill="#fff"><animateMotion dur="3.6s" repeatCount="indefinite" path="M320 195 C350 195 350 280 380 280"/></circle>
      <rect x="20" y="58" width="120" height="44" rx="4" fill="#0F1A33" stroke="#4A5C82" strokeWidth="1.5"/><text x="80" y="85" textAnchor="middle" {...t}>New enquiry</text>
      <rect x="20" y="258" width="120" height="44" rx="4" fill="#0F1A33" stroke="#4A5C82" strokeWidth="1.5"/><text x="80" y="285" textAnchor="middle" {...t}>Documents</text>
      <rect x="380" y="58" width="120" height="44" rx="4" fill="#0F1A33" stroke="var(--ac)" strokeWidth="1.5"/><text x="440" y="85" textAnchor="middle" {...t}>Your systems</text>
      <rect x="380" y="258" width="120" height="44" rx="4" fill="#0F1A33" stroke="var(--ac)" strokeWidth="1.5"/><text x="440" y="285" textAnchor="middle" {...t}>Human approval</text>
      <rect x="200" y="140" width="120" height="80" rx="6" fill="var(--ac)"/><text x="260" y="177" textAnchor="middle" {...t} fontSize="18" fontWeight="700">AI agent</text><text x="260" y="199" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#fff">plans · acts</text>
      <circle className="pl" cx="260" cy="180" r="70" fill="none" stroke="var(--ac)" strokeWidth="1.5" opacity=".6"/>
    </svg>
  );
}
