// Icônes simples (trait 1,75 px), sans bibliothèque externe.
const paths: Record<string, string> = {
  star: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z",
  book: "M4 5.5A1.5 1.5 0 015.5 4H11v15H5.5A1.5 1.5 0 014 17.5zM20 5.5A1.5 1.5 0 0018.5 4H13v15h5.5a1.5 1.5 0 001.5-1.5z",
  users: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20a6.5 6.5 0 0113 0M16 4.3a3.5 3.5 0 010 6.4M18 14a6.5 6.5 0 013.5 6",
  heart: "M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z",
  home: "M3.5 11L12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5h4v5",
  chat: "M4 5h16v10H9l-5 4z",
  mail: "M3.5 6h17v12h-17zM3.5 6.5l8.5 6.5 8.5-6.5",
  pin: "M12 21s-6.5-6.2-6.5-11.5a6.5 6.5 0 0113 0C18.5 14.8 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  download: "M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14",
  copy: "M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4",
  arrow: "M5 12h14M13 6l6 6-6 6",
  whatsapp: "M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.9-1z",
  facebook: "M14 8h2.5V4.5H14A3.5 3.5 0 0010.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.6c0-.3.3-.6.6-.6z",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3.5 2",
  bus: "M6 17V6a2 2 0 012-2h8a2 2 0 012 2v11zM6 11h12M8.5 20v-3M15.5 20v-3",
  parking: "M5 3.5h14v17H5zM10 16V8h3a2.5 2.5 0 010 5h-3",
  chevron: "M9 6l6 6-6 6",
};

export function Icon({ name, size = 22, className }: { name: string; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={paths[name] ?? paths.star} />
    </svg>
  );
}
