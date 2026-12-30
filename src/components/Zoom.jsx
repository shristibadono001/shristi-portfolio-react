export default function Zoom({ image, onClose }) {
  return (
    <div id="zoom" hidden={!image} onClick={onClose}>
      {image && <img src={image.src} alt={image.alt} />}
      <button aria-label="Close">✕</button>
    </div>
  );
}
