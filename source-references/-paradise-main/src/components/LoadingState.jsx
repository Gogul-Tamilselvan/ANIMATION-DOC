import styles from "./LoadingState.module.css";

/**
 * LoadingState — the house lights going down.
 * Shows real byte progress of the reel. When the reel is ready the hairline
 * runs out to the edges of the screen and the room goes dark.
 */
export default function LoadingState({ progress, done }) {
  const pct = Math.round(progress * 100);
  return (
    <div
      className={styles.loader}
      data-loader=""
      data-done={done || undefined}
      role="progressbar"
      aria-label="Loading film"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <span className={`${styles.corner} ${styles.tl}`} />
      <span className={`${styles.corner} ${styles.tr}`} />
      <span className={`${styles.corner} ${styles.bl}`} />
      <span className={`${styles.corner} ${styles.br}`} />

      <div className={styles.center}>
        <p className={styles.word}>
          <span>
            <em>The</em> Paradise
          </span>
        </p>
        <div className={styles.track}>
          <span className={styles.fill} style={{ transform: `scaleX(${progress})` }} />
        </div>
        <p className={styles.count}>
          <span>Reel 01</span>
          <span className={styles.num}>{String(pct).padStart(3, "0")}</span>
        </p>
      </div>
    </div>
  );
}
