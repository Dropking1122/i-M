import React from 'react';

type Sprite = {
  rows: string[];
  palette: Record<string, string>;
};

const coin: Sprite = {
  palette: { Y: '#fbbf24', W: '#fef3c7', O: '#b45309' },
  rows: [
    '..YYYY..',
    '.YWWYYY.',
    'YWWYYYYY',
    'YWYYYYYY',
    'YWYYYYYY',
    'YYYYYYYO',
    '.YYYYYO.',
    '..YOOO..',
  ],
};

const heart: Sprite = {
  palette: { R: '#ef4444', W: '#fca5a5' },
  rows: [
    '.RR..RR.',
    'RWWRRRRR',
    'RWRRRRRR',
    'RRRRRRRR',
    '.RRRRRR.',
    '..RRRR..',
    '...RR...',
  ],
};

// Two-frame walk cycle: legs swap, everything else stays put.
const bodyRows = [
  '....KKKK....',
  '...KHHHHK...',
  '..KHHHHHHK..',
  '..KHSSSSHK..',
  '..KSKSSKSK..',
  '..KSSSSSSK..',
  '...KSSSSK...',
  '..KKCCCCKK..',
  '.KCCCCCCCCK.',
  '.KCCCCCCCCK.',
  '.KCCCCCCCCK.',
  '..KCCCCCCK..',
];
const legsA = ['..KPPKKPPK..', '..KPPK.KPPK.', '..KBBK.KBBK.', '..KKKK.KKKK.'];
const legsB = ['..KPPKKPPK..', '.KPPK...KPPK', '.KBBK...KBBK', 'KKKK.....KKK'];

const heroPalette = {
  K: '#05050a',
  H: '#2b2b3d',
  S: '#f2b98a',
  C: '#10b981',
  P: '#1e3a8a',
  B: '#f8fafc',
};

const heroA: Sprite = { palette: heroPalette, rows: [...bodyRows, ...legsA] };
const heroB: Sprite = { palette: heroPalette, rows: [...bodyRows, ...legsB] };

function PixelSprite({
  rows,
  palette,
  className,
  style,
}: Sprite & { className?: string; style?: React.CSSProperties }) {
  const h = rows.length;
  const w = rows[0].length;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      className={className}
      style={{ imageRendering: 'pixelated', ...style }}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {rows.map((row, y) =>
        [...row].map((ch, x) => {
          const fill = palette[ch];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
}

// Coin and heart drop points: [left%, bottom offset, delay s, duration s, size px]
const COINS: [number, number, number, number, number][] = [
  [8, 22, 0, 14, 26],
  [17, 46, 3.5, 17, 18],
  [26, 12, 7, 12, 22],
  [39, 38, 1.5, 19, 15],
  [48, 16, 9, 15, 20],
  [61, 44, 5, 13, 17],
  [72, 20, 2.5, 18, 24],
  [83, 36, 8, 16, 16],
  [92, 14, 11, 15, 21],
];

const HEARTS: [number, number, number, number][] = [
  [12, 34, 1, 22],
  [45, 28, 4, 18],
  [68, 40, 2.5, 20],
  [88, 30, 6, 24],
];

// Sky stars: [left%, top%, delay s, size px]
const STARS: [number, number, number, number][] = [
  [5, 9, 0, 3],
  [14, 22, 1.2, 2],
  [23, 6, 2.1, 4],
  [31, 17, 0.6, 2],
  [38, 29, 2.8, 3],
  [46, 11, 1.7, 2],
  [55, 24, 0.3, 3],
  [63, 7, 2.4, 2],
  [70, 19, 1.1, 4],
  [78, 10, 3.0, 2],
  [86, 26, 0.9, 3],
  [93, 14, 2.0, 2],
  [9, 38, 2.6, 2],
  [42, 43, 1.4, 2],
  [73, 36, 0.5, 3],
];

export default function PixelWorld() {
  return (
    <>
    <div aria-hidden="true" className="px-world pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Parallax pixel hills */}
      <div className="px-hills" />
      <div className="px-hills px-hills--far" />

      {/* Twinkling stars */}
      {STARS.map(([left, top, delay, size], i) => (
        <span
          key={`star-${i}`}
          className="px-star"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            animationDelay: `-${delay}s`,
          }}
        />
      ))}

      <div className="px-ground" />
    </div>

    {/* Floating collectibles + walking hero: above content, below navbar */}
    <div aria-hidden="true" className="px-front">
        {COINS.map(([left, bottom, delay, duration, size], i) => (
          <PixelSprite
            key={`coin-${i}`}
            rows={coin.rows}
            palette={coin.palette}
            className="px-coin"
            style={{
              left: `${left}%`,
              bottom: `${bottom}%`,
              width: size,
              height: 'auto',
              animationDelay: `-${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        ))}

        {HEARTS.map(([left, bottom, delay, duration], i) => (
          <PixelSprite
            key={`heart-${i}`}
            rows={heart.rows}
            palette={heart.palette}
            className="px-heart"
            style={{
              left: `${left}%`,
              bottom: `${bottom}%`,
              width: 18,
              height: 'auto',
              animationDelay: `-${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        ))}

        <div className="px-stage">
          <div className="px-walker">
            <PixelSprite rows={heroA.rows} palette={heroA.palette} className="px-walk px-walk--a" />
            <PixelSprite rows={heroB.rows} palette={heroB.palette} className="px-walk px-walk--b" />
          </div>
        </div>
      </div>
    </>
  );
}
