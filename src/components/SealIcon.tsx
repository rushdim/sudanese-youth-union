const paths: Record<string, string> = {
  seal: "M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.5 7.2 17l.9-5.4L4.2 7.7l5.4-.8L12 2z",
  scroll: "M6 4h9a3 3 0 013 3v10a3 3 0 01-3 3H8a2 2 0 01-2-2V4zM6 4a2 2 0 00-2 2v12a2 2 0 002 2",
  balance: "M12 3v18M5 8l-3 6a3 3 0 006 0l-3-6zM19 8l-3 6a3 3 0 006 0l-3-6zM5 8h14M9 21h6",
  coin: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v10M9 9.5c0-1.4 1.3-2.5 3-2.5s3 1.1 3 2.5S13.7 12 12 12s-3 1.1-3 2.5 1.3 2.5 3 2.5 3-1.1 3-2.5",
  hands: "M7 12V6a2 2 0 114 0v5M11 11V4a2 2 0 114 0v7M15 11V6a2 2 0 114 0v6c0 4-2 8-7 8s-7-3-8-6l-1-3a1.8 1.8 0 013-1.5L7 14",
  ball: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 3v18M3.5 9h17M3.5 15h17",
  camera: "M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1zM12 17a4 4 0 100-8 4 4 0 000 8z",
  book: "M4 5.5A2.5 2.5 0 016.5 3H12v18H6.5A2.5 2.5 0 014 18.5v-13zM20 5.5A2.5 2.5 0 0017.5 3H12v18h5.5a2.5 2.5 0 002.5-2.5v-13z",
};

export default function SealIcon({ icon }: { icon: string }) {
  const d = paths[icon] ?? paths.seal;
  return (
    <div className="seal">
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </div>
  );
}
