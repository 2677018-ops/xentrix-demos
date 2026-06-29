/* Xentrix — icon set (stroke, 24x24, currentColor) */
const Icon = ({ d, size = 20, sw = 1.7, fill, children, vb = 24, style }) => (
  <svg width={size} height={size} viewBox={`0 0 ${vb} ${vb}`} fill={fill || "none"}
    stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
    style={style} aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
);

const I = {
  search:   (p) => <Icon {...p} children={<><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></>} />,
  pin:      (p) => <Icon {...p} children={<><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></>} />,
  layers:   (p) => <Icon {...p} children={<><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></>} />,
  building: (p) => <Icon {...p} children={<><rect x="5" y="3" width="14" height="18" rx="1.2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/></>} />,
  land:     (p) => <Icon {...p} children={<><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v8l9 4 9-4V7"/></>} />,
  gauge:    (p) => <Icon {...p} children={<><path d="M5 18a8 8 0 1 1 14 0"/><path d="M12 14l4-4"/><circle cx="12" cy="18" r="1" fill="currentColor" stroke="none"/></>} />,
  doc:      (p) => <Icon {...p} children={<><path d="M7 3h7l4 4v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v4h4"/><path d="M9 13h6M9 16h6"/></>} />,
  report:   (p) => <Icon {...p} children={<><rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 8h6M9 12h6M9 16h3"/></>} />,
  download: (p) => <Icon {...p} children={<><path d="M12 4v11M7 11l5 5 5-5"/><path d="M5 20h14"/></>} />,
  spark:    (p) => <Icon {...p} children={<><path d="M12 3l1.7 4.8L18.5 9l-4.8 1.7L12 15.5l-1.7-4.8L5.5 9l4.8-1.2L12 3z"/></>} />,
  chevron:  (p) => <Icon {...p} children={<path d="M9 6l6 6-6 6"/>} />,
  chevronD: (p) => <Icon {...p} children={<path d="M6 9l6 6 6-6"/>} />,
  arrowUp:  (p) => <Icon {...p} children={<><path d="M12 19V5"/><path d="M6 11l6-6 6 6"/></>} />,
  check:    (p) => <Icon {...p} children={<path d="M5 12l4.5 4.5L19 7"/>} />,
  checkCircle:(p) => <Icon {...p} children={<><circle cx="12" cy="12" r="9"/><path d="M8 12l2.5 2.5L16 9"/></>} />,
  bolt:     (p) => <Icon {...p} children={<path d="M13 3L5 13h6l-1 8 8-10h-6l1-8z"/>} />,
  shield:   (p) => <Icon {...p} children={<><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></>} />,
  external: (p) => <Icon {...p} children={<><path d="M14 5h5v5"/><path d="M19 5l-8 8"/><path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4"/></>} />,
  bell:     (p) => <Icon {...p} children={<><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 20a2 2 0 0 0 4 0"/></>} />,
  filter:   (p) => <Icon {...p} children={<path d="M4 5h16l-6 7v6l-4 2v-8L4 5z"/>} />,
  scale:    (p) => <Icon {...p} children={<><path d="M12 4v16M7 20h10"/><path d="M5 8h14"/><path d="M5 8l-2 5a3 3 0 0 0 6 0L7 8M19 8l-2 5a3 3 0 0 0 6 0l-2-5"/></>} />,
  coins:    (p) => <Icon {...p} children={<><ellipse cx="9" cy="7" rx="5" ry="2.5"/><path d="M4 7v5c0 1.4 2.2 2.5 5 2.5"/><ellipse cx="15" cy="13" rx="5" ry="2.5"/><path d="M10 13v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4"/></>} />,
  ruler:    (p) => <Icon {...p} children={<><rect x="3" y="8" width="18" height="8" rx="1" transform="rotate(0)"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/></>} />,
  clock:    (p) => <Icon {...p} children={<><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></>} />,
  copy:     (p) => <Icon {...p} children={<><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></>} />,
  user:     (p) => <Icon {...p} children={<><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6"/></>} />,
  grid:     (p) => <Icon {...p} children={<><rect x="4" y="4" width="7" height="7" rx="1.4"/><rect x="13" y="4" width="7" height="7" rx="1.4"/><rect x="4" y="13" width="7" height="7" rx="1.4"/><rect x="13" y="13" width="7" height="7" rx="1.4"/></>} />,
  info:     (p) => <Icon {...p} children={<><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>} />,
  plus:     (p) => <Icon {...p} children={<path d="M12 5v14M5 12h14"/>} />,
  x:        (p) => <Icon {...p} children={<path d="M6 6l12 12M18 6L6 18"/>} />,
  send:     (p) => <Icon {...p} children={<><path d="M4 12l16-7-7 16-2-7-7-2z"/></>} />,
};

window.Icon = Icon;
window.I = I;
