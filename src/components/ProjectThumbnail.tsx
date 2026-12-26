interface ProjectThumbnailProps {
  projectId: string;
}

export function ProjectThumbnail({ projectId }: ProjectThumbnailProps) {
  switch (projectId) {
    case 'namma-kelsa':
      return (
        <svg
          viewBox="0 0 480 300"
          className="h-full w-full"
          role="img"
          aria-label="Namma-Kelsa proximity marketplace editorial diagram"
        >
          <rect width="480" height="300" fill="var(--bg-secondary)" />
          {/* Subtle architectural grid */}
          <g stroke="var(--border-subtle)" strokeWidth="1">
            <line x1="120" y1="0" x2="120" y2="300" />
            <line x1="240" y1="0" x2="240" y2="300" />
            <line x1="360" y1="0" x2="360" y2="300" />
            <line x1="0" y1="100" x2="480" y2="100" />
            <line x1="0" y1="200" x2="480" y2="200" />
          </g>
          {/* Proximity rings */}
          <circle
            cx="165"
            cy="155"
            r="96"
            fill="none"
            stroke="var(--accent-deep)"
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity="0.65"
          />
          <circle
            cx="165"
            cy="155"
            r="56"
            fill="var(--accent)"
            fillOpacity="0.16"
            stroke="var(--text-primary)"
            strokeWidth="1"
            opacity="0.7"
          />
          <circle cx="165" cy="155" r="5" fill="var(--text-primary)" />
          {/* Radius callout */}
          <text
            x="165"
            y="48"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.6"
          >
            RADIUS · 2.0 KM
          </text>
          {/* Worker profile card schematic */}
          <rect
            x="252"
            y="62"
            width="184"
            height="176"
            fill="var(--bg-primary)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <rect x="268" y="80" width="44" height="44" fill="var(--bg-secondary)" stroke="var(--border-subtle)" />
          <circle cx="290" cy="96" r="8" fill="var(--accent-deep)" opacity="0.6" />
          <path d="M276 118c4-9 24-9 28 0" fill="var(--accent-deep)" opacity="0.6" />
          <rect x="324" y="84" width="92" height="8" fill="var(--text-primary)" opacity="0.85" />
          <rect x="324" y="100" width="62" height="6" fill="var(--text-secondary)" opacity="0.55" />
          {/* 3-photo gallery strip */}
          <rect x="268" y="138" width="46" height="34" fill="var(--accent)" fillOpacity="0.35" stroke="var(--border-subtle)" />
          <rect x="321" y="138" width="46" height="34" fill="var(--bg-secondary)" stroke="var(--border-subtle)" />
          <rect x="374" y="138" width="46" height="34" fill="var(--accent-deep)" fillOpacity="0.28" stroke="var(--border-subtle)" />
          {/* Skill chips & 1-tap call bar */}
          <rect x="268" y="184" width="56" height="16" fill="var(--bg-secondary)" />
          <rect x="330" y="184" width="48" height="16" fill="var(--bg-secondary)" />
          <rect x="268" y="208" width="152" height="18" fill="var(--text-primary)" />
          <text
            x="344"
            y="220"
            textAnchor="middle"
            fill="var(--bg-primary)"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.4"
          >
            ONE-TAP CALL · LIVE
          </text>
        </svg>
      );

    case 'youtube-ai-chatbot':
      return (
        <svg
          viewBox="0 0 480 300"
          className="h-full w-full"
          role="img"
          aria-label="YouTube AI Chatbot live command telemetry graphic"
        >
          <rect width="480" height="300" fill="var(--bg-secondary)" />
          {/* Stream frame */}
          <rect
            x="42"
            y="46"
            width="226"
            height="208"
            fill="var(--bg-primary)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <rect x="58" y="64" width="194" height="114" fill="var(--bg-secondary)" stroke="var(--border-subtle)" />
          {/* Play symbol */}
          <polygon points="146,108 146,134 170,121" fill="var(--text-primary)" opacity="0.82" />
          {/* Live indicator */}
          <circle cx="70" cy="198" r="4" fill="var(--accent-deep)" />
          <text
            x="82"
            y="201"
            fill="var(--text-primary)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.2"
          >
            LIVE STREAM · YT API V3
          </text>
          <rect x="58" y="216" width="150" height="6" fill="var(--border-strong)" opacity="0.45" />
          <rect x="58" y="229" width="108" height="6" fill="var(--border-subtle)" />

          {/* Connector line */}
          <path
            d="M268 122 L296 122"
            stroke="var(--text-primary)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Chat & Gemini Response Stack */}
          <rect
            x="296"
            y="46"
            width="142"
            height="208"
            fill="var(--bg-primary)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <text
            x="312"
            y="68"
            fill="var(--text-secondary)"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.4"
          >
            CHAT MONITOR
          </text>
          <rect x="312" y="82" width="110" height="32" fill="var(--bg-secondary)" stroke="var(--border-subtle)" />
          <text
            x="320"
            y="101"
            fill="var(--text-primary)"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
          >
            !ai explain API
          </text>
          <rect x="312" y="126" width="110" height="68" fill="var(--accent)" fillOpacity="0.24" stroke="var(--accent-deep)" />
          <text
            x="320"
            y="144"
            fill="var(--text-primary)"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.8"
          >
            GEMINI RESPONSE
          </text>
          <rect x="320" y="155" width="90" height="5" fill="var(--text-primary)" opacity="0.65" />
          <rect x="320" y="166" width="76" height="5" fill="var(--text-primary)" opacity="0.5" />
          <rect x="320" y="177" width="84" height="5" fill="var(--text-primary)" opacity="0.4" />
          <text
            x="312"
            y="236"
            fill="var(--text-secondary)"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.2"
          >
            FIREBASE SYNC · OK
          </text>
        </svg>
      );

    case 'morsewave':
      return (
        <svg
          viewBox="0 0 480 300"
          className="h-full w-full"
          role="img"
          aria-label="MorseWave eye landmark EAR and Morse signal schematic"
        >
          <rect width="480" height="300" fill="var(--bg-secondary)" />
          {/* Eye contour + 6 EAR landmarks */}
          <path
            d="M84 128 Q168 68 252 128 Q168 188 84 128 Z"
            fill="var(--bg-primary)"
            stroke="var(--text-primary)"
            strokeWidth="1.4"
          />
          <circle cx="168" cy="128" r="24" fill="var(--accent)" fillOpacity="0.32" stroke="var(--accent-deep)" strokeWidth="1.2" />
          <circle cx="168" cy="128" r="6" fill="var(--text-primary)" />
          {/* EAR measurement lines */}
          <line x1="144" y1="100" x2="144" y2="156" stroke="var(--accent-deep)" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="192" y1="100" x2="192" y2="156" stroke="var(--accent-deep)" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="84" y1="128" x2="252" y2="128" stroke="var(--border-strong)" strokeWidth="1" />
          {[
            [84, 128],
            [144, 100],
            [192, 100],
            [252, 128],
            [192, 156],
            [144, 156],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.2" fill="var(--bg-primary)" stroke="var(--text-primary)" strokeWidth="1.4" />
          ))}
          <text
            x="84"
            y="62"
            fill="var(--text-secondary)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.5"
          >
            EAR LANDMARK TRACKING
          </text>

          {/* Audio + Blink Signal Bars */}
          <rect
            x="286"
            y="58"
            width="152"
            height="120"
            fill="var(--bg-primary)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <text
            x="300"
            y="78"
            fill="var(--text-secondary)"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.2"
          >
            SIGNAL WAVEFORM
          </text>
          {[24, 52, 18, 64, 38, 22, 58, 30, 14, 46, 26].map((barH, idx) => (
            <rect
              key={idx}
              x={302 + idx * 11}
              y={152 - barH}
              width="6"
              height={barH}
              fill={idx % 3 === 1 ? 'var(--text-primary)' : 'var(--accent-deep)'}
              opacity="0.82"
            />
          ))}

          {/* Morse output strip */}
          <rect x="42" y="210" width="396" height="46" fill="var(--bg-primary)" stroke="var(--border-strong)" strokeWidth="1.2" />
          {/* Dots and dashes */}
          <circle cx="72" cy="233" r="5" fill="var(--text-primary)" />
          <rect x="88" y="229" width="26" height="8" fill="var(--text-primary)" />
          <circle cx="128" cy="233" r="5" fill="var(--text-primary)" />
          <rect x="148" y="229" width="26" height="8" fill="var(--accent-deep)" />
          <rect x="184" y="229" width="26" height="8" fill="var(--accent-deep)" />
          <circle cx="226" cy="233" r="5" fill="var(--text-primary)" />
          <text
            x="420"
            y="237"
            textAnchor="end"
            fill="var(--text-primary)"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="2.4"
          >
            MORSE → TEXT
          </text>
        </svg>
      );

    case 'cricket-match-prediction':
      return (
        <svg
          viewBox="0 0 480 300"
          className="h-full w-full"
          role="img"
          aria-label="Cricket Match Prediction analytical chart illustration"
        >
          <rect width="480" height="300" fill="var(--bg-secondary)" />
          <rect
            x="42"
            y="42"
            width="396"
            height="216"
            fill="var(--bg-primary)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          {/* Coordinate grid */}
          <g stroke="var(--border-subtle)" strokeWidth="1">
            <line x1="76" y1="92" x2="412" y2="92" />
            <line x1="76" y1="138" x2="412" y2="138" />
            <line x1="76" y1="184" x2="412" y2="184" />
            <line x1="76" y1="226" x2="412" y2="226" />
          </g>
          {/* Probability curve */}
          <path
            d="M76 206 C134 198, 168 148, 224 152 C276 156, 314 102, 410 86"
            fill="none"
            stroke="var(--text-primary)"
            strokeWidth="2.2"
          />
          <path
            d="M76 206 C134 198, 168 148, 224 152 C276 156, 314 102, 410 86 L410 226 L76 226 Z"
            fill="var(--accent)"
            fillOpacity="0.22"
          />
          {/* Data nodes */}
          {[
            [76, 206],
            [156, 168],
            [224, 152],
            [316, 120],
            [410, 86],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="4" fill="var(--bg-primary)" stroke="var(--text-primary)" strokeWidth="1.8" />
          ))}
          <text
            x="76"
            y="70"
            fill="var(--text-secondary)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.4"
          >
            WIN PROBABILITY &amp; FEATURE EVALUATION
          </text>
          <text
            x="410"
            y="70"
            textAnchor="end"
            fill="var(--text-primary)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
          >
            SHADOWFOX · ML
          </text>
        </svg>
      );

    default:
      // E-Commerce Application
      return (
        <svg
          viewBox="0 0 480 300"
          className="h-full w-full"
          role="img"
          aria-label="Full-stack E-Commerce Application editorial wireframe"
        >
          <rect width="480" height="300" fill="var(--bg-secondary)" />
          {/* Browser / store sheet */}
          <rect
            x="42"
            y="42"
            width="258"
            height="216"
            fill="var(--bg-primary)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <line x1="42" y1="70" x2="300" y2="70" stroke="var(--border-subtle)" />
          <text
            x="58"
            y="60"
            fill="var(--text-secondary)"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.4"
          >
            STOREFRONT · AUTH
          </text>
          {/* Product blocks */}
          <rect x="58" y="86" width="104" height="94" fill="var(--bg-secondary)" stroke="var(--border-subtle)" />
          <rect x="178" y="86" width="104" height="94" fill="var(--accent)" fillOpacity="0.24" stroke="var(--border-subtle)" />
          <rect x="58" y="192" width="76" height="6" fill="var(--text-primary)" opacity="0.8" />
          <rect x="58" y="205" width="52" height="5" fill="var(--text-secondary)" opacity="0.6" />
          <rect x="178" y="192" width="84" height="6" fill="var(--text-primary)" opacity="0.8" />
          <rect x="178" y="205" width="46" height="5" fill="var(--text-secondary)" opacity="0.6" />

          {/* Order Ledger + COD Panel */}
          <rect
            x="316"
            y="42"
            width="122"
            height="216"
            fill="var(--bg-primary)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <text
            x="332"
            y="66"
            fill="var(--text-secondary)"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.2"
          >
            CART · COD
          </text>
          <rect x="332" y="86" width="90" height="8" fill="var(--bg-secondary)" />
          <rect x="332" y="104" width="74" height="8" fill="var(--bg-secondary)" />
          <rect x="332" y="122" width="86" height="8" fill="var(--bg-secondary)" />
          <line x1="332" y1="150" x2="422" y2="150" stroke="var(--border-subtle)" />
          <text
            x="332"
            y="174"
            fill="var(--text-primary)"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
          >
            STATUS: TRACKED
          </text>
          <rect x="332" y="208" width="90" height="28" fill="var(--text-primary)" />
          <text
            x="377"
            y="225"
            textAnchor="middle"
            fill="var(--bg-primary)"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.2"
          >
            PLACE ORDER
          </text>
        </svg>
      );
  }
}
