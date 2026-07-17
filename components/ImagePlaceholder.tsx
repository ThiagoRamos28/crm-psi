import styles from "./ImagePlaceholder.module.css";

type Props = {
  shape?: "rect" | "rounded" | "circle";
  caption: string;
};

export default function ImagePlaceholder({ shape = "rounded", caption }: Props) {
  const shapeClass =
    shape === "circle" ? styles.circle : shape === "rect" ? styles.rect : styles.rounded;
  // Small circular slots (avatars) are too tight for icon + caption — icon only.
  const compact = shape === "circle";

  return (
    <div className={`${styles.slot} ${shapeClass}`} title={caption}>
      <svg
        className={styles.icon}
        width={compact ? 16 : 26}
        height={compact ? 16 : 26}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      {!compact && <div className={styles.caption}>{caption}</div>}
    </div>
  );
}
