export default function IdCard({ id, visible, onClose, onCopyId, onCopyLink }) {
  return (
    <div className={`id-card${visible ? " show" : ""}`}>
      <button className="close" onClick={onClose} aria-label="Close">
        ✕
      </button>
      <div className="lbl">Snippet pinned</div>
      <div className="val">{id || "—"}</div>
      <div className="actions">
        <button onClick={onCopyId}>Copy ID</button>
        <button onClick={onCopyLink}>Copy link</button>
      </div>
    </div>
  );
}
