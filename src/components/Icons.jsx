/**
 * Unified retro LED / dot-matrix icon system.
 * Every UI icon and AI mascot renders as crisp circular SVG dots so the entire
 * portfolio shares one cohesive halftone / dot-matrix visual language.
 */

function parseMatrix(rows, radius = 0.42) {
  const dots = [];
  const height = rows.length;
  const width = rows[0]?.length || 0;
  let idx = 0;
  for (let y = 0; y < height; y += 1) {
    const row = rows[y];
    for (let x = 0; x < row.length; x += 1) {
      const ch = row[x];
      if (ch !== '.') {
        dots.push({ x, y, ch, idx });
        idx += 1;
      }
    }
  }
  return { dots, width, height, radius };
}

function DotMatrix({ glyph, size = 16, className = '', ...rest }) {
  const { dots, width, height, radius } = glyph;
  const scaledWidth = width === height ? size : Number(((size * width) / height).toFixed(2));
  return (
    <svg
      width={scaledWidth}
      height={size}
      viewBox={`0 0 ${width} ${height}`}
      fill="currentColor"
      className={`dot-icon ${className}`}
      aria-hidden="true"
      {...rest}
    >
      {dots.map((d) => (
        <circle
          key={`${d.x}-${d.y}`}
          cx={d.x + 0.5}
          cy={d.y + 0.5}
          r={radius}
          style={{ '--dot-i': d.idx }}
        />
      ))}
    </svg>
  );
}

const GLYPHS = {
  // Navigation (9x9)
  Home: parseMatrix([
    '....#....',
    '...###...',
    '..##.##..',
    '.##...##.',
    '##.....##',
    '.#.....#.',
    '.#.###.#.',
    '.#.#.#.#.',
    '.#######.',
  ]),
  FolderGit2: parseMatrix([
    '.####....',
    '#....####',
    '#.......#',
    '#..#..#.#',
    '#..####.#',
    '#..#....#',
    '#.......#',
    '.#######.',
    '.........',
  ]),
  Briefcase: parseMatrix([
    '...###...',
    '..#...#..',
    '.#######.',
    '#.......#',
    '###.#.###',
    '#.......#',
    '#.......#',
    '.#######.',
    '.........',
  ]),
  Layers: parseMatrix([
    '....#....',
    '..##.##..',
    '##.....##',
    '..##.##..',
    '#...#...#',
    '..##.##..',
    '#...#...#',
    '..##.##..',
    '....#....',
  ]),
  Award: parseMatrix([
    '..#####..',
    '.#.....#.',
    '.#..#..#.',
    '.#.....#.',
    '..#####..',
    '..#...#..',
    '..#...#..',
    '.#..#..#.',
    '.#.....#.',
  ]),

  // Theme Switcher (9x9)
  Monitor: parseMatrix([
    '.#######.',
    '#.......#',
    '#.......#',
    '#.......#',
    '#.......#',
    '.#######.',
    '....#....',
    '..#####..',
    '.........',
  ]),
  Sun: parseMatrix([
    '....#....',
    '.#.....#.',
    '...###...',
    '..#####..',
    '#.#####.#',
    '..#####..',
    '...###...',
    '.#.....#.',
    '....#....',
  ]),
  Moon: parseMatrix([
    '...###...',
    '..###....',
    '.##......',
    '.##......',
    '.##......',
    '.##....#.',
    '..###.##.',
    '...####..',
    '.........',
  ]),

  // Arrows & Chrome (7x7 / 9x9)
  ArrowRight: parseMatrix([
    '...#...',
    '....#..',
    '.....#.',
    '#######',
    '.....#.',
    '....#..',
    '...#...',
  ], 0.43),
  ArrowLeft: parseMatrix([
    '...#...',
    '..#....',
    '.#.....',
    '#######',
    '.#.....',
    '..#....',
    '...#...',
  ], 0.43),
  ArrowUp: parseMatrix([
    '...#...',
    '..###..',
    '.#.#.#.',
    '#..#..#',
    '...#...',
    '...#...',
    '...#...',
  ], 0.43),
  ArrowUpRight: parseMatrix([
    '.......',
    '..#####',
    '.....##',
    '....#.#',
    '...#..#',
    '..#....',
    '.#.....',
  ], 0.43),
  ExternalLink: parseMatrix([
    '.....####',
    '.......##',
    '.####.#.#',
    '#....#..#',
    '#...#....',
    '#.......#',
    '#.......#',
    '.#######.',
    '.........',
  ]),
  Menu: parseMatrix([
    '.......',
    '#######',
    '.......',
    '#######',
    '.......',
    '#######',
    '.......',
  ], 0.43),
  X: parseMatrix([
    '.......',
    '.#...#.',
    '..#.#..',
    '...#...',
    '..#.#..',
    '.#...#.',
    '.......',
  ], 0.43),

  // Contact, File & Actions
  Mail: parseMatrix([
    '.........',
    '.#######.',
    '##.....##',
    '#.#...#.#',
    '#..#.#..#',
    '#...#...#',
    '#.......#',
    '.#######.',
    '.........',
  ]),
  Phone: parseMatrix([
    '.##......',
    '###......',
    '.##......',
    '..#......',
    '..##.....',
    '...##....',
    '....##.##',
    '.....####',
    '......##.',
  ]),
  FileDown: parseMatrix([
    '.#####...',
    '.#...##..',
    '.#....##.',
    '.#..#..#.',
    '.#..#..#.',
    '.#.###.#.',
    '.#..#..#.',
    '.#######.',
    '.........',
  ]),
  Download: parseMatrix([
    '...#...',
    '...#...',
    '.#.#.#.',
    '..###..',
    '...#...',
    '#.....#',
    '#######',
  ], 0.43),
  Copy: parseMatrix([
    '...#####.',
    '..#.....#',
    '..#.....#',
    '.#####..#',
    '#.....#.#',
    '#.....#.#',
    '#.....##.',
    '#.....#..',
    '.#####...',
  ]),
  Check: parseMatrix([
    '.......',
    '......#',
    '.....#.',
    '#...#..',
    '.#.#...',
    '..#....',
    '.......',
  ], 0.44),
  Eye: parseMatrix([
    '.........',
    '..#####..',
    '.#.....#.',
    '#..###..#',
    '#..#.#..#',
    '#..###..#',
    '.#.....#.',
    '..#####..',
    '.........',
  ]),

  // Tech, Status & Credentials
  Code2: parseMatrix([
    '......#....',
    '......#....',
    '..#...#.#..',
    '.#...#...#.',
    '#....#....#',
    '.#...#...#.',
    '..#.#...#..',
    '....#......',
    '....#......',
  ]),
  CheckCircle: parseMatrix([
    '..#####..',
    '.#.....#.',
    '#.....#.#',
    '#....#..#',
    '#.#.#...#',
    '#..#....#',
    '#.......#',
    '.#.....#.',
    '..#####..',
  ]),
  ShieldCheck: parseMatrix([
    '..#####..',
    '##.....##',
    '#.....#.#',
    '#....#..#',
    '#.#.#...#',
    '.#.#...#.',
    '..#...#..',
    '...#.#...',
    '....#....',
  ]),
  Lock: parseMatrix([
    '...###...',
    '..#...#..',
    '..#...#..',
    '.#######.',
    '#.......#',
    '#...#...#',
    '#...#...#',
    '#.......#',
    '.#######.',
  ]),
  Calendar: parseMatrix([
    '..#...#..',
    '.#######.',
    '#.......#',
    '#########',
    '#.#.#.#.#',
    '#.......#',
    '#.#.#.#.#',
    '.#######.',
    '.........',
  ]),
  GraduationCap: parseMatrix([
    '....#....',
    '..#####..',
    '#########',
    '..#####.#',
    '..#...#.#',
    '..#...#.#',
    '...###...',
    '.........',
    '.........',
  ]),

  // Social Brands (9x9)
  Github: parseMatrix([
    '..#...#..',
    '.#######.',
    '#########',
    '##.###.##',
    '#########',
    '.#######.',
    '#..###...',
    '.###.#...',
    '...#.#...',
  ]),
  Linkedin: parseMatrix([
    '.#.......',
    '.........',
    '.#..#.###',
    '.#..##..#',
    '.#..#...#',
    '.#..#...#',
    '.#..#...#',
    '.#..#...#',
    '.........',
  ]),
};

export function Home(props) { return <DotMatrix glyph={GLYPHS.Home} {...props} />; }
export function FolderGit2(props) { return <DotMatrix glyph={GLYPHS.FolderGit2} {...props} />; }
export function Briefcase(props) { return <DotMatrix glyph={GLYPHS.Briefcase} {...props} />; }
export function Layers(props) { return <DotMatrix glyph={GLYPHS.Layers} {...props} />; }
export function Award(props) { return <DotMatrix glyph={GLYPHS.Award} {...props} />; }

export function Monitor(props) { return <DotMatrix glyph={GLYPHS.Monitor} {...props} />; }
export function Sun(props) { return <DotMatrix glyph={GLYPHS.Sun} {...props} />; }
export function Moon(props) { return <DotMatrix glyph={GLYPHS.Moon} {...props} />; }

export function ArrowRight(props) { return <DotMatrix glyph={GLYPHS.ArrowRight} {...props} />; }
export function ArrowLeft(props) { return <DotMatrix glyph={GLYPHS.ArrowLeft} {...props} />; }
export function ArrowUp(props) { return <DotMatrix glyph={GLYPHS.ArrowUp} {...props} />; }
export function ArrowUpRight(props) { return <DotMatrix glyph={GLYPHS.ArrowUpRight} {...props} />; }
export function ExternalLink(props) { return <DotMatrix glyph={GLYPHS.ExternalLink} {...props} />; }
export function Menu(props) { return <DotMatrix glyph={GLYPHS.Menu} {...props} />; }
export function X(props) { return <DotMatrix glyph={GLYPHS.X} {...props} />; }

export function Mail(props) { return <DotMatrix glyph={GLYPHS.Mail} {...props} />; }
export function Phone(props) { return <DotMatrix glyph={GLYPHS.Phone} {...props} />; }
export function FileDown(props) { return <DotMatrix glyph={GLYPHS.FileDown} {...props} />; }
export function Download(props) { return <DotMatrix glyph={GLYPHS.Download} {...props} />; }
export function Copy(props) { return <DotMatrix glyph={GLYPHS.Copy} {...props} />; }
export function Check(props) { return <DotMatrix glyph={GLYPHS.Check} {...props} />; }
export function Eye(props) { return <DotMatrix glyph={GLYPHS.Eye} {...props} />; }

export function Code2(props) { return <DotMatrix glyph={GLYPHS.Code2} {...props} />; }
export function CheckCircle(props) { return <DotMatrix glyph={GLYPHS.CheckCircle} {...props} />; }
export function CheckCircle2(props) { return <DotMatrix glyph={GLYPHS.CheckCircle} {...props} />; }
export function ShieldCheck(props) { return <DotMatrix glyph={GLYPHS.ShieldCheck} {...props} />; }
export function Lock(props) { return <DotMatrix glyph={GLYPHS.Lock} {...props} />; }
export function Calendar(props) { return <DotMatrix glyph={GLYPHS.Calendar} {...props} />; }
export function GraduationCap(props) { return <DotMatrix glyph={GLYPHS.GraduationCap} {...props} />; }

export function GithubIcon(props) { return <DotMatrix glyph={GLYPHS.Github} {...props} />; }
export function LinkedinIcon(props) { return <DotMatrix glyph={GLYPHS.Linkedin} {...props} />; }

/* ==========================================================================
   Dot-Matrix AI Agent Mascots (Sidebar Playground)
   ========================================================================== */

const CLAWD_BODY_DOTS = (() => {
  const body = [];
  const eyes = [
    { x: 4, y: 2 },
    { x: 9, y: 2 },
  ];
  for (let y = 1; y <= 6; y += 1) {
    for (let x = 2; x <= 11; x += 1) {
      if ((x === 4 || x === 9) && y === 2) continue;
      body.push({ x, y });
    }
  }
  for (let y = 3; y <= 4; y += 1) {
    body.push({ x: 0, y }, { x: 1, y }, { x: 12, y }, { x: 13, y });
  }
  const legsA = [
    { x: 3, y: 7 }, { x: 3, y: 8 },
    { x: 8, y: 7 }, { x: 8, y: 8 },
  ];
  const legsB = [
    { x: 5, y: 7 }, { x: 5, y: 8 },
    { x: 10, y: 7 }, { x: 10, y: 8 },
  ];
  return { body, eyes, legsA, legsB };
})();

/** Dot-matrix Claude Code mascot (Clawd) with blinking dark dot eyes and walking dot legs */
export function ClaudeIcon({ width = 42, className = '' }) {
  const height = Number(((width * 9) / 14).toFixed(1));
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 14 9"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g fill="#D97757">
        {CLAWD_BODY_DOTS.body.map((d) => (
          <circle key={`b-${d.x}-${d.y}`} cx={d.x + 0.5} cy={d.y + 0.5} r="0.41" />
        ))}
      </g>
      <g className="clawd-legs-a" fill="#D97757">
        {CLAWD_BODY_DOTS.legsA.map((d) => (
          <circle key={`a-${d.x}-${d.y}`} cx={d.x + 0.5} cy={d.y + 0.5} r="0.41" />
        ))}
      </g>
      <g className="clawd-legs-b" fill="#D97757">
        {CLAWD_BODY_DOTS.legsB.map((d) => (
          <circle key={`l-${d.x}-${d.y}`} cx={d.x + 0.5} cy={d.y + 0.5} r="0.41" />
        ))}
      </g>
      <g className="clawd-eyes" fill="#141414">
        {CLAWD_BODY_DOTS.eyes.map((d) => (
          <circle key={`e-${d.x}-${d.y}`} cx={d.x + 0.5} cy={d.y + 0.5} r="0.42" />
        ))}
      </g>
    </svg>
  );
}

const CODEX_MATRIX = parseMatrix([
  '....####.......',
  '...########....',
  '..###########..',
  '.#############.',
  '.#############.',
  '####>#########.',
  '#####>#########',
  '######>########',
  '#####>########.',
  '.###>###____##.',
  '..############.',
  '..###########..',
  '...#########...',
  '.....#####.....',
  '...............',
]);

/** Dot-matrix OpenAI Codex puffy blue-lavender cloud with blinking white >_ dot cursor */
export function CodexIcon({ size = 40, className = '', gradientId = 'codex-dot-grad' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${CODEX_MATRIX.width} ${CODEX_MATRIX.height}`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="0" x2="10" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8B0FF" />
          <stop offset="48%" stopColor="#7B92FF" />
          <stop offset="100%" stopColor="#3550FF" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradientId})`}>
        {CODEX_MATRIX.dots
          .filter((d) => d.ch === '#')
          .map((d) => (
            <circle key={`c-${d.x}-${d.y}`} cx={d.x + 0.5} cy={d.y + 0.5} r="0.42" />
          ))}
      </g>
      <g fill="#FFFFFF">
        {CODEX_MATRIX.dots
          .filter((d) => d.ch === '>')
          .map((d) => (
            <circle key={`g-${d.x}-${d.y}`} cx={d.x + 0.5} cy={d.y + 0.5} r="0.43" />
          ))}
      </g>
      <g className="codex-cursor" fill="#FFFFFF">
        {CODEX_MATRIX.dots
          .filter((d) => d.ch === '_')
          .map((d) => (
            <circle key={`u-${d.x}-${d.y}`} cx={d.x + 0.5} cy={d.y + 0.5} r="0.43" />
          ))}
      </g>
    </svg>
  );
}

const GEMINI_MATRIX = parseMatrix([
  '......#...*..',
  '......#..***.',
  '.....###..*..',
  '.....###.....',
  '....#####....',
  '..#########..',
  '#############',
  '..#########..',
  '....#####....',
  '.....###.....',
  '.....###.....',
  '......#......',
  '......#......',
]);

/** Dot-matrix Google Gemini four-point sparkle with twinkling companion dot star */
export function GeminiIcon({ size = 36, className = '', gradientId = 'gemini-dot-grad' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${GEMINI_MATRIX.width} ${GEMINI_MATRIX.height}`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="1" y1="1" x2="12" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="48%" stopColor="#8E75FF" />
          <stop offset="100%" stopColor="#E06D94" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradientId})`}>
        {GEMINI_MATRIX.dots
          .filter((d) => d.ch === '#')
          .map((d) => (
            <circle key={`s-${d.x}-${d.y}`} cx={d.x + 0.5} cy={d.y + 0.5} r="0.42" />
          ))}
      </g>
      <g className="gemini-glint" fill="#8E75FF">
        {GEMINI_MATRIX.dots
          .filter((d) => d.ch === '*')
          .map((d) => (
            <circle key={`t-${d.x}-${d.y}`} cx={d.x + 0.5} cy={d.y + 0.5} r="0.39" />
          ))}
      </g>
    </svg>
  );
}
