import React, { useState } from "react";
import {
  AlertTriangle,
  Volume2,
  ExternalLink,
  RotateCcw,
  RotateCw,
  Play,
  Pause,
  Repeat,
  Headphones,
} from "../Icons";
import { useLanguage } from "../../context/LanguageContext";

export const PlayerCard = React.memo(({
  playerController,
  isEmbedRestricted,
  currentSentenceText,
  sourceLang,
  isPlaying = false,
  onReplay,
  onPlayPause,
  onSeekRelative,
  onSpeakSentence,
  videoUrl,
}) => {
  const { t } = useLanguage();
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
    if (playerController) {
      playerController.setPlaybackRate(speed);
    }
  };

  const isAudio = Boolean(
    playerController?.isAudioMode ||
    (videoUrl && (videoUrl.startsWith("/audio/") || videoUrl.includes(".mp3") || videoUrl.includes(".m4a")))
  );

  const youtubeTimestampUrl = React.useMemo(() => {
    if (!videoUrl || isAudio) return "#";
    const sec = Math.floor(playerController?.currentLoopStart || 0);
    const cleanUrl = videoUrl.replace(/[?&]t=\d+s?/, "");
    const sep = cleanUrl.includes("?") ? "&" : "?";
    return `${cleanUrl}${sep}t=${sec}s`;
  }, [videoUrl, isAudio, playerController?.currentLoopStart]);

  return (
    <section className="card player-card">
      {/* Embed Warning Banner (YouTube Error 150/101) */}
      {!isAudio && isEmbedRestricted && (
        <div style={{ background: "var(--warning-bg)", border: "1px solid var(--warning)", borderRadius: "8px", padding: "12px", marginBottom: "14px" }}>
          <div style={{ fontWeight: 600, color: "var(--warning)", display: "flex", alignItems: "center", gap: "8px" }}>
            <AlertTriangle size={18} strokeWidth={2.2} />
            <span>{t("player.embedRestricted")}</span>
          </div>
          <div style={{ marginTop: "10px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button className="btn btn-primary btn-with-icon" style={{ padding: "6px 12px", fontSize: "0.85rem" }} onClick={onSpeakSentence}>
              <Volume2 size={16} strokeWidth={2} />
              <span>{t("player.ttsPronounce")}</span>
            </button>
            <a href={youtubeTimestampUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-with-icon" style={{ padding: "6px 12px", fontSize: "0.85rem", textDecoration: "none" }}>
              <span>{t("player.openOnYoutube")}</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}

      {/* Local Authentic Audio Player Visual Card */}
      {isAudio && (
        <div
          className="ielts-audio-player-display"
          style={{
            padding: "24px 20px",
            background: "var(--bg-secondary)",
            borderRadius: "12px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            border: "1px solid var(--border-color)",
            marginBottom: "12px"
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "4px 12px",
              borderRadius: "20px",
              background: "rgba(37, 99, 235, 0.1)",
              color: "var(--primary)",
              fontSize: "0.82rem",
              fontWeight: 600
            }}
          >
            <Headphones size={15} />
            <span>{t("player.cambridgeAuthentic")}</span>
          </div>
          <div style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--text-primary)" }}>
            {t("player.cambridgeSubtitle")}
          </div>
          <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {t("player.cambridgeHint")}
          </div>
        </div>
      )}

      {/* Video Container (hidden when local audio) */}
      <div className="video-wrapper" style={{ display: isAudio ? "none" : "block" }}>
        <div id="youtube-player"></div>
      </div>

      {/* Playback Controls & Speed */}
      <div className="playback-controls">
        <div className="controls-row">
          <button className="btn btn-secondary btn-icon" title={t("player.seekBackTitle")} onClick={() => onSeekRelative && onSeekRelative(-3)}>
            <RotateCcw size={16} strokeWidth={2.2} />
          </button>

          <button className="btn btn-secondary btn-icon" title={isPlaying ? t("player.pauseVideoTitle") : t("player.playVideoTitle")} onClick={onPlayPause}>
            {isPlaying ? (
              <Pause size={17} fill="currentColor" />
            ) : (
              <Play size={17} fill="currentColor" style={{ marginLeft: "2px" }} />
            )}
          </button>

          <button className="btn btn-secondary btn-icon" title={t("player.replaySegmentTitle")} onClick={onReplay}>
            <Repeat size={16} strokeWidth={2.2} />
          </button>

          <button className="btn btn-secondary btn-icon" title={t("player.seekForwardTitle")} onClick={() => onSeekRelative && onSeekRelative(3)}>
            <RotateCw size={16} strokeWidth={2.2} />
          </button>

          <div className="speed-group">
            {[0.75, 0.9, 1.0, 1.25].map((speed) => (
              <button
                key={speed}
                className={`speed-btn ${playbackSpeed === speed ? "active" : ""}`}
                onClick={() => handleSpeedChange(speed)}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});


