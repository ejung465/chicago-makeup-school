// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
// Visible protection: a top strip on every page and a faint tiled watermark over the viewport.
export default function PreviewMark() {
  return (
    <>
      <div className="preview-strip" role="note">
        <span>Design preview by <strong>JPX Software Development Co.</strong> © 2026 · not for reuse</span>
        <span className="hide-sm">Facts marked <span className="tbc">to be confirmed</span> await the school</span>
      </div>
      <div className="watermark" aria-hidden="true"></div>
    </>
  );
}
