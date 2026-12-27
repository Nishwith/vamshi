import { motion } from "framer-motion";

const ink = "#321f22",
  red = "#cf0019",
  pink = "#ffc4bd",
  paper = "#fffdf8";
const ease = [0.18, 0.86, 0.25, 1] as const;
function appear(delay: number, x = 0, y = 12) {
  return {
    hidden: { opacity: 0, x, y, scale: 0.84 },
    shown: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { delay, duration: 0.46, ease },
    },
  };
}
function trace(delay: number) {
  return {
    hidden: { pathLength: 0 },
    shown: { pathLength: 1, transition: { duration: 0.58, delay, ease } },
  };
}
function Registration() {
  return (
    <>
      <g transform="rotate(-9 145 146)">
        <rect x="70" y="49" width="142" height="184" rx="7" fill={pink} />
        <path
          d="M85 37H189L221 69V209Q221 217 213 217H85Q77 217 77 209V45Q77 37 85 37Z"
          fill={paper}
        />
        <path d="M189 37V69H221" fill={pink} />
        <path d="M98 66H153M98 78H133" stroke={red} strokeWidth="6" />
        {[104, 119, 134, 149].map((y, i) => (
          <motion.path
            key={y}
            d={"M98 " + y + "h" + [100, 82, 92, 59][i]}
            variants={trace(0.06 * i)}
            strokeWidth="3"
          />
        ))}
        <motion.path
          variants={trace(0.24)}
          d="M96 192Q132 153 122 179T111 195Q111 186 144 177L135 191L160 184"
          strokeWidth="2.7"
          stroke={red}
        />
      </g>
      <motion.g variants={appear(0.46, 0, -28)}>
        <path
          d="M181 203L166 254L185 246L195 263L210 212L224 253L234 239L249 242L230 197"
          fill={pink}
        />
        <circle cx="205" cy="188" r="39" fill={red} />
        <circle
          cx="205"
          cy="188"
          r="32"
          stroke={paper}
          strokeDasharray="2 5"
          strokeWidth="2.5"
        />
        <motion.path
          d="M190 188L201 199L221 177"
          stroke={paper}
          strokeWidth="6"
          variants={trace(0.66)}
        />
      </motion.g>
    </>
  );
}
function Branding() {
  return (
    <>
      <rect x="44" y="55" width="174" height="174" fill={paper} rx="5" />
      <path
        d="M68 55V229M194 55V229M44 80H218M44 206H218"
        stroke={pink}
        strokeDasharray="4 4"
      />
      <motion.path
        variants={trace(0.06)}
        d="M69 176C69 88 193 88 193 176"
        stroke={red}
        strokeWidth="15"
      />
      <path d="M69 176V110H193V176" strokeWidth="1.6" />
      {[69, 193].map((x) => (
        <g key={x}>
          <circle cx={x} cy="110" r="5" fill={pink} />
          <rect x={x - 5} y="171" width="10" height="10" fill={paper} />
        </g>
      ))}
      <motion.g variants={appear(0.2, 14, 32)}>
        <path d="M131 126L100 176L114 197H148L162 176Z" fill={red} />
        <path d="M131 127V166" stroke={paper} />
        <circle cx="131" cy="168" r="6" fill={paper} />
        <rect x="105" y="197" width="52" height="13" rx="3" fill={paper} />
        <path d="M110 210H152V247H110Z" fill={ink} />
      </motion.g>
      {[ink, red, pink].map((color, i) => (
        <motion.g key={color} variants={appear(0.32 + i * 0.08, 22, 0)}>
          <rect
            x="197"
            y={75 + i * 49}
            width="51"
            height="49"
            rx="3"
            fill={color}
          />
        </motion.g>
      ))}
    </>
  );
}
function Website() {
  return (
    <>
      <rect x="24" y="63" width="226" height="155" rx="10" fill={pink} />
      <rect x="30" y="56" width="226" height="155" rx="10" fill={paper} />
      <path d="M30 84H256" />
      {[46, 57, 68].map((x) => (
        <circle key={x} cx={x} cy="70" r="3" fill={red} stroke="none" />
      ))}
      <motion.g variants={appear(0.1, -15, 0)}>
        <path d="M50 113H119M50 128H98" strokeWidth="7" />
        <path d="M50 148H112M50 157H96" />
        <rect
          x="48"
          y="172"
          width="43"
          height="14"
          rx="7"
          fill={red}
          stroke="none"
        />
      </motion.g>
      <motion.g variants={appear(0.19)}>
        <rect
          x="143"
          y="99"
          width="92"
          height="92"
          rx="5"
          fill={pink}
          stroke="none"
        />
        <circle cx="187" cy="145" r="32" fill={red} stroke="none" />
        <path d="M163 146H211M187 121V169" stroke={paper} strokeWidth="4" />
      </motion.g>
      <motion.g variants={appear(0.38, 16, 40)}>
        <rect
          x="184"
          y="125"
          width="73"
          height="121"
          rx="11"
          fill={paper}
          strokeWidth="4"
        />
        <path d="M210 135H231M207 235H234" strokeWidth="3" />
        <rect
          x="194"
          y="147"
          width="53"
          height="46"
          rx="3"
          stroke="none"
          fill={pink}
        />
        <circle cx="220" cy="170" r="16" fill={red} stroke="none" />
        <path d="M197 206H239M197 215H222" strokeWidth="4" />
      </motion.g>
    </>
  );
}
function Social() {
  return (
    <>
      <g transform="rotate(-6 142 142)">
        <rect x="62" y="43" width="156" height="196" rx="14" fill={paper} />
        <circle cx="85" cy="65" r="10" fill={red} stroke="none" />
        <path d="M106 65H148" strokeWidth="6" />
        <rect x="76" y="86" width="128" height="106" rx="5" fill={pink} />
        <circle cx="140" cy="139" r="32" fill={red} stroke="none" />
        <path d="M133 123L156 139L133 155Z" fill={paper} stroke="none" />
        <path
          d="M78 213H130M187 208V222L195 216L203 222V208Z"
          strokeWidth="3"
        />
      </g>
      <motion.g variants={appear(0.22, 0, 30)}>
        <path
          d="M185 42H238Q256 42 256 60V91Q256 109 238 109H213L192 126V109H185Q167 109 167 91V60Q167 42 185 42Z"
          fill={red}
        />
        <path
          d="M211 95C165 66 203 51 211 68C220 51 257 66 211 95Z"
          fill={paper}
          stroke="none"
        />
      </motion.g>
      <motion.g variants={appear(0.42, -12, 10)}>
        <path
          d="M44 154H93Q109 154 109 170V192Q109 207 93 207H70L49 223V207Q28 207 28 192V170Q28 154 44 154Z"
          fill={ink}
        />
        <path d="M45 175H91M45 186H74" stroke={paper} strokeWidth="4" />
      </motion.g>
    </>
  );
}
function Ads() {
  return (
    <>
      <rect x="36" y="72" width="196" height="145" rx="10" fill={paper} />
      <rect
        x="51"
        y="88"
        width="46"
        height="26"
        rx="4"
        fill={pink}
        stroke="none"
      />
      <text
        x="74"
        y="107"
        fontSize="19"
        fontWeight="650"
        textAnchor="middle"
        fill={ink}
        stroke="none"
      >
        Ad
      </text>
      <path d="M54 195H199" />
      {[22, 36, 54, 79].map((h, i) => (
        <motion.rect
          key={h}
          variants={{
            hidden: { scaleY: 0 },
            shown: {
              scaleY: 1,
              transition: { duration: 0.46, delay: 0.12 * i, ease },
            },
          }}
          style={{ transformOrigin: "bottom" }}
          x={60 + i * 34}
          y={194 - h}
          width="21"
          height={h}
          rx="2"
          fill={i === 3 ? red : pink}
        />
      ))}
      <motion.g variants={appear(0.12, 10, -12)}>
        {[52, 39, 26, 13].map((r, i) => (
          <circle
            key={r}
            cx="203"
            cy="95"
            r={r}
            fill={i % 2 ? paper : red}
            stroke={i === 0 ? ink : "none"}
          />
        ))}
      </motion.g>
      <motion.g variants={appear(0.35, 32, 47)}>
        <path
          d="M203 95L259 133L235 138L250 166L235 174L221 145L206 163Z"
          fill={ink}
          stroke={paper}
          strokeWidth="3"
        />
      </motion.g>
      <motion.circle
        cx="203"
        cy="95"
        r="12"
        stroke={red}
        variants={{
          hidden: { opacity: 0 },
          shown: {
            opacity: [0, 1, 0],
            scale: [1, 1, 5],
            transition: { delay: 0.61, duration: 0.55 },
          },
        }}
      />
    </>
  );
}
const drawings = [Registration, Branding, Website, Social, Ads];
export function ServiceArt({ index }: { index: number }) {
  const Art = drawings[index];
  return (
    <motion.svg
      key={index}
      className="swDrawing"
      viewBox="0 0 290 290"
      aria-hidden="true"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.24 }}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ stroke: ink, strokeWidth: 2.3 }}
    >
      <motion.g variants={appear(0)}>
        <Art />
      </motion.g>
    </motion.svg>
  );
}
