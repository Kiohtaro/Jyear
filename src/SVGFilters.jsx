export function SVGFilters() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{
        position: "absolute",
        width: 0,
        height: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <defs>
        {/* WigglyPaint-style 3-frame discrete boiling line filter (large text / titles) */}
        <filter
          id="wiggly-paint"
          filterUnits="objectBoundingBox"
          x="-12%"
          y="-18%"
          width="124%"
          height="136%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.032"
            numOctaves="2"
            seed="2"
            result="noise"
          >
            <animate
              attributeName="seed"
              values="2;9;17"
              dur="0.42s"
              calcMode="discrete"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="3.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Synced gentler 3-frame boil for small captions and sticker tags */}
        <filter
          id="wiggly-paint-sm"
          filterUnits="objectBoundingBox"
          x="-12%"
          y="-20%"
          width="124%"
          height="140%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.045"
            numOctaves="2"
            seed="2"
            result="noise"
          >
            <animate
              attributeName="seed"
              values="2;9;17"
              dur="0.42s"
              calcMode="discrete"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
