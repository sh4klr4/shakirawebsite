import React, { useRef, useState } from 'react';
import './componentscss/AtmosComponent.css';

// Bilder- & Video-Imports
import atmosHero from '../assets/images/codeimages/atmosheader.png';
import pyramids from '../assets/images/codeimages/PyramidsAtmos.mp4';
import suzuki from '../assets/images/codeimages/SuzukiAtmos.mp4';
import functions from '../assets/images/codeimages/functionsAtmos.mp4';
import desktopSmall from '../assets/images/codeimages/atmosDesktopSmall.png';
import desktopLarge from '../assets/images/codeimages/atmosDesktopLarge.png';
import widgetSmall from '../assets/images/codeimages/atmosWidgetSmall.png';
import widgetMedium from '../assets/images/codeimages/atmosWidgetMedium.png';
import widgetLarge from '../assets/images/codeimages/atmosWidgetLarge.png';

const PillVideo = ({ src }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  return (
    <div
      className={`atmos-video-wrapper atmos-video-wrapper--pill ${
        isPlaying ? 'is-playing' : ''
      }`}
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        className="atmos-video"
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src={`${src}#t=0.001`} type="video/mp4" />
      </video>

      <button
        type="button"
        className="atmos-play-btn"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" rx="1.5" />
            <rect x="14" y="5" width="4" height="14" rx="1.5" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          >
            <path d="M8 6.5l10 5.5-10 5.5V6.5z" />
          </svg>
        )}
      </button>
    </div>
  );
};

const AtmosComponent = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div
      className={`atmos-container ${isExpanded ? 'atmos-expanded' : ''}`}
      onClick={handleToggle}
    >
      {/* 1. Main Hero Image */}
      <div className="atmos-hero-wrapper">
        <img
          src={atmosHero}
          alt="Atmos Hero Image"
          fetchPriority="high"
          decoding="async"
          className="atmos-hero-img"
        />
      </div>

      {/* 2. Content Area */}
      <div className="atmos-content-area">
        <div className="atmos-header-row">
          <div className="atmos-titles">
            <h1>atmos</h1>
            <span className="atmos-subtitle">macOS Native Project</span>
          </div>

          <div className="atmos-intro-text">
            <p>
              Built a floating macOS audio-visualizer widget using Tauri,
              Rust, and Swift ScreenCaptureKit that analyzes live system audio and
              drives a real-time ferrofluid simulation.
            </p>
          </div>

          <div className="atmos-toggle-icon">
            <div className="atmos-icon-bar atmos-horizontal"></div>
            <div className="atmos-icon-bar atmos-vertical"></div>
          </div>
        </div>

        {/* 3. Expanded Content */}
        <div className="atmos-expanded-details">
          {/* 1. Pyramids & Suzuki nebeneinander */}
          <div className="atmos-media-grid">
            <PillVideo src={pyramids} />
            <PillVideo src={suzuki} />
          </div>

          {/* 2. Feature-Text */}
          <div className="atmos-text-block">
            <p>
              Atmos floats unobtrusively above any workspace without stealing
              window focus. Its frosted-glass pill is tuned for clean legibility
              over any background, combining a live ferrofluid blob with album
              artwork, track info, and native playback controls on hover.
            </p>
          </div>

          {/* 3. Drittes Video (Functions) */}
          <div
            className="atmos-video-wrapper atmos-video-spaced"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              className="atmos-video"
              controls
              playsInline
              preload="metadata"
            >
              <source src={`${functions}#t=0.001`} type="video/mp4" />
            </video>
          </div>

  

          


          <div className="atmos-text-block">
            <p>
              Freely resizable from a subtle corner companion to a full desktop
              centerpiece. As you scale the pill, the layout adapts
              automatically — stepping cleanly between the standalone blob,
              album art, and full track details.
            </p>
          </div>

          {/* 5. Widget-Bilder nebeneinander (Small, Medium, Large) */}
          <div className="atmos-media-grid atmos-media-grid--three atmos-media-grid--last">
            <img
              src={widgetSmall}
              alt="Atmos Widget Small View"
              className="atmos-grid-img"
              loading="lazy"
            />
            <img
              src={widgetMedium}
              alt="Atmos Widget Medium View"
              className="atmos-grid-img"
              loading="lazy"
            />
            <img
              src={widgetLarge}
              alt="Atmos Widget Large View"
              className="atmos-grid-img"
              loading="lazy"
            />
          </div>

          {/* 6. Download-Bereich (gekürzt) */}
          <div
            className="atmos-download-section"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="atmos-download-header">
              <div>
                <p>Try Atmos on macOS (Apple Silicon, macOS 13+)</p>
                <p>Download and setup instructions are available on GitHub.</p>
              </div>
              <a
                href="https://github.com/sh4klr4/atmos/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="atmos-download-btn"
              >
                Download
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AtmosComponent;