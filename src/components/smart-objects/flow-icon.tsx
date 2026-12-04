const strokes = {
  piece: "M4 20v-7a8 8 0 0 1 16 0v7h-5v-7a3 3 0 0 0-6 0v7H4Z",
  phone: "M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm2 17h2",
  tap: "M10 12V5a2 2 0 0 1 4 0v6l4 1a3 3 0 0 1 2 3l-1 4a2 2 0 0 1-2 2h-5l-6-6a1.8 1.8 0 0 1 2.5-2.5l1.5 1.5M5 8a7 7 0 0 1 3-5m9 0a7 7 0 0 1 3 5",
  qr: "M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm12 0h3v3h-3zm3 3h3v3h-3m-3-9h6",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  open: "M12 3h8v8m0-8-9 9m7 1v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6",
  guest: "M3 20v-9m18 9v-5a2 2 0 0 0-2-2H3m3 0v-3a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3m-10 4h18",
  menu: "M4 3v5a3 3 0 0 0 6 0V3M7 3v18m11-18c-2 2-3 5-3 9h4m0-9v18",
  store: "M5 7h14l2 14H3L5 7Zm4 1V6a3 3 0 1 1 6 0v2",
} as const;

export function FlowIcon({ name }: { name: keyof typeof strokes }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={strokes[name]} /></svg>;
}
