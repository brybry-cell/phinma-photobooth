
import "./photostrip.css";

// Coordinates matched to the yellow photo areas
// of the 330 x 972 px photostrip.
export const PHOTO_SLOTS = [
  {
    left: 11.5,
    top: 26.1,
    width: 77.3,
    height: 19.5,
  },
  {
    left: 11.5,
    top: 50.0,
    width: 77.3,
    height: 19.5,
  },
  {
    left: 11.5,
    top: 73.5,
    width: 77.3,
    height: 19.5,
  },
];

export default function Photostrip({ photos = [], className = "" }) {
  return (
    <div className={`photostrip-frame ${className}`}>

      {/* Background layer */}
      <img
        className="photostrip-background"
        src="/photostrip.png"
        alt="PHINMA Fridays Kids Party photostrip background"
      />

      {/* Captured photos layer */}
      {PHOTO_SLOTS.map((slot, i) => (
        <div
          key={i}
          className={`photostrip-photo-slot ${photos[i] ? "has-photo" : ""}`}
          style={{
            left: `${slot.left}%`,
            top: `${slot.top}%`,
            width: `${slot.width}%`,
            height: `${slot.height}%`,
          }}
        >
          {photos[i] ? (
            <img
              src={photos[i]}
              alt={`Captured photo ${i + 1}`}
            />
          ) : (
            <span className="empty-slot-label">
              PHOTO {i + 1}
            </span>
          )}
        </div>
      ))}

      {/* Top layer: Memes and characters */}
      <img
        className="photostrip-memes"
        src="/photostrip_meme.png"
        alt="Photostrip memes and characters"
      />

    </div>
  );
}
