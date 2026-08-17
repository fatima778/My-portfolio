import "./AmbientBlobs.css";

const VARIANTS = {
  "violet-pink": ["#9b6bff", "#ff5fb8"],
  "pink-violet": ["#ff5fb8", "#c9b6ff"],
  "violet-gold": ["#9b6bff", "#e8c07d"],
  "teal-violet": ["#7fd8c4", "#9b6bff"],
};

export default function AmbientBlobs({ variant = "violet-pink", flip = false }) {
  const [colorA, colorB] = VARIANTS[variant] || VARIANTS["violet-pink"];

  return (
    <div className={`ambient-blobs ${flip ? "ambient-blobs--flip" : ""}`} aria-hidden="true">
      <span className="ambient-blob ambient-blob--a" style={{ "--blob-color": colorA }} />
      <span className="ambient-blob ambient-blob--b" style={{ "--blob-color": colorB }} />
    </div>
  );
}
