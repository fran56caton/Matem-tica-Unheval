const geometry: Record<string, string> = {
  trayectoria: 'M14 91 Q88 -26 188 91 M14 91 Q71 4 143 91 M14 91h180',
  resorte: 'M10 53C21 -18 39 -12 52 53S81 110 95 53S123 16 137 53S165 74 186 53M10 53h180',
  orbitas: 'M54 88C7 52 59 11 123 15s86 40 39 67S78 106 54 88ZM77 72C52 51 80 27 114 31s50 25 24 40s-43 13-61 1ZM119 56a8 8 0 1 0-16 0 8 8 0 0 0 16 0',
  choques: 'M11 79h179M32 79V46h42v33m47 0V37h56v42M43 30h50l-10-8m10 8-10 8',
  'circuito-rc': 'M17 58V23h44l6-8 9 16 9-16 9 16 9-8h71v25m0 18v32H17V72m-8-15h16M6 71h22m131-22h30m-30 17h30',
  interferencia: 'M8 42Q24 -1 40 42T72 42 104 42 136 42 168 42 200 42M8 72Q24 29 40 72T72 72 104 72 136 72 168 72 200 72',
  lentes: 'M99 10q24 42 0 94-24-52 0-94ZM15 42h84l78 33m-162-33 162 33m-162-33v23m162 10V64M12 57h178',
  difusion: 'M18 24v64h168M18 36q38 3 70 16t96 22M18 36l166 38m-166-19q38-14 70 0t96 19',
  integracion: 'M22 15v79h162m-154-9h28V72h28V62h28V47h28V33h28V17h13M30 85q67-9 155-75',
  probabilidad: 'M21 86h164m-141 0V76h13v10m7 0V64h13v22m7 0V43h13v43m7 0V26h13v60m7 0V38h13v48m7 0V57h13v29m7 0V71h13v15',
};

export function Diagram({ slug }: { slug: string }) {
  return <svg viewBox="0 0 200 112" aria-hidden="true">
    <path d="M0 28h200M0 56h200M0 84h200M28 0v112M56 0v112M84 0v112M112 0v112M140 0v112M168 0v112" stroke="currentColor" opacity=".18" />
    <path d={geometry[slug]} stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>;
}
