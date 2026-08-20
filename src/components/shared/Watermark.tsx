export default function Watermark() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img
        src="/images/monograma-hn.png"
        alt=""
        style={{
          width: 600,
          maxWidth: "80vw",
          height: "auto",
          opacity: 0.08,
          userSelect: "none",
        }}
      />
    </div>
  );
}
