export function ScoreSlider({ attr, value, color, quality, onScore, onQuality }) {
  const pct = ((value - 6) / 4) * 100;

  function update(clientX, el) {
    const rect = el.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const next = Math.max(6, Math.min(10, Math.round((6 + progress * 4) * 4) / 4));
    onScore(attr.id, next);
  }

  function handlePointerDown(event) {
    const el = event.currentTarget;
    el.setPointerCapture(event.pointerId);
    update(event.clientX, el);
    el.onpointermove = (moveEvent) => update(moveEvent.clientX, el);
    el.onpointerup = () => {
      el.onpointermove = null;
      el.onpointerup = null;
    };
  }

  return (
    <div className="score-slider">
      <div className="score-row">
        <span>{attr.label}</span>
        <strong style={{ color }}>{value.toFixed(2)}</strong>
      </div>
      <div className="slider-track-hit" onPointerDown={handlePointerDown}>
        <div className="slider-track" />
        <div className="slider-fill" style={{ width: `${pct}%`, background: color }} />
        <div className="slider-thumb" style={{ left: `calc(${pct}% - 9px)`, background: color }} />
      </div>
      <div className="slider-scale">
        {[6, 7, 8, 9, 10].map((n) => <span key={n}>{n}</span>)}
      </div>
      {attr.qualities && (
        <div className="quality-row">
          {attr.qualities.map((item) => (
            <button key={item} className={quality === item ? 'selected' : ''} type="button" onClick={() => onQuality(attr.id, item)}>
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
