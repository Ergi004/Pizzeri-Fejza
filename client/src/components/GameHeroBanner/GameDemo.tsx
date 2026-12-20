import Image from "next/image";

// Each ingredient lands a third of a loop after the previous one; the box
// keyframes in globals.css are timed to be under it.
const drops = [
  { name: "tomato", x: "8cqw", restY: "18cqh", delay: "-4.8s" },
  { name: "basil", x: "38cqw", restY: "34cqh", delay: "-3.2s" },
  { name: "mushroom", x: "68cqw", restY: "12cqh", delay: "-1.6s" },
];

export const GameDemo = ({ label }: { label: string }) => (
  <div
    role="img"
    aria-label={label}
    className="game-demo relative aspect-[9/15] overflow-hidden rounded-[1.6rem] bg-[#fff7ed]"
  >
    <div className="pizza-tablecloth absolute inset-x-0 bottom-0 h-[16%]" />
    {drops.map(({ name, x, restY, delay }) => (
      <div key={name} className="absolute left-0 top-0" style={{ transform: `translateX(${x})` }}>
        <div
          className="game-demo-drop w-[24cqw]"
          style={{ transform: `translateY(${restY})`, animationDelay: delay }}
        >
          <Image
            src={`/images/game/ingredient-${name}.png`}
            alt=""
            width={128}
            height={128}
            className="h-auto w-full"
          />
        </div>
        <span
          className="game-demo-points absolute left-0 top-0 w-[24cqw] text-center text-3xl font-black text-[#b91c1c]"
          style={{ animationDelay: delay }}
        >
          +20
        </span>
      </div>
    ))}
    <div className="game-demo-box absolute bottom-[5%] left-0 w-[44cqw]">
      <Image
        src="/images/game/pizza-box-open.png"
        alt=""
        width={300}
        height={300}
        className="h-auto w-full"
      />
    </div>
  </div>
);
