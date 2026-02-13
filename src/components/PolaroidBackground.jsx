import { polaroids } from '../data/stories';

export function PolaroidBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,210,198,0.26),rgba(14,4,9,0.62)_55%,rgba(6,2,4,0.95)_100%)]" />
      <div className="absolute inset-x-8 top-[14%] h-px bg-[#f6c9c2]/45 blur-[0.2px]" />
      <div className="absolute inset-x-14 top-[35%] h-px bg-[#f6c9c2]/35 blur-[0.2px]" />
      <div className="absolute inset-x-20 top-[67%] h-px bg-[#f6c9c2]/35 blur-[0.2px]" />
      {polaroids.map((item, index) => {
        const depthClass =
          item.depth === 'near'
            ? 'z-20 blur-0 opacity-95'
            : item.depth === 'mid'
              ? 'z-10 blur-[0.7px] opacity-90'
              : 'z-0 blur-[1.2px] opacity-75';

        return (
          <figure
            key={item.id}
            className={`absolute h-[130px] w-[102px] rounded-[4px] border border-[#f0cdc4]/65 bg-[#f8e4df] p-2 shadow-[0_15px_26px_rgba(16,5,9,0.36)] ${depthClass} animate-drift`}
            style={{
              ...item,
              '--rotate': item.rotate,
              '--duration': `${7 + (index % 4) * 1.6}s`,
              transform: `rotate(${item.rotate})`,
            }}
          >
            <img src={item.image} alt="Couple memory" className="h-full w-full object-cover saturate-[0.85]" loading="lazy" />
            <span className="absolute left-1/2 top-[-28px] h-7 w-px -translate-x-1/2 bg-[#e8b6b4]/70" />
          </figure>
        );
      })}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(9,4,2,0)_58%,rgba(6,2,4,0.64)_100%)]" />
    </div>
  );
}
