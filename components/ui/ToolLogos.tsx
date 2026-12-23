import Reveal from '@/components/ui/Reveal';
import { toolMarks } from '@/lib/toolLogos';

/**
 * The tools of a service as marks on slanted tiles that turn over one after
 * another. Single colour on purpose: they name tools, they are not badges.
 */
export default function ToolLogos({ stack, tone = 'light' }: { stack: string[]; tone?: 'light' | 'color' }) {
  return (
    <Reveal>
      <ul className="tool-logos flex flex-wrap gap-x-4 gap-y-6">
        {toolMarks(stack).map((tool, index) => (
          <li key={tool.name} className="group w-[84px] text-center" style={{ '--i': index } as React.CSSProperties}>
            <span className={`tool-tile slant mx-auto grid h-[68px] w-[76px] place-items-center transition-colors duration-200 ${tone === 'light' ? 'bg-black text-white group-hover:bg-yoca-lime group-hover:text-black' : 'bg-black text-white group-hover:bg-white group-hover:text-black'}`}>
              {tool.path ? (
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8" fill="currentColor"><path d={tool.path} /></svg>
              ) : (
                <span aria-hidden="true" className="text-[22px] font-extrabold tracking-[-0.04em]">{tool.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</span>
              )}
            </span>
            <span className="mt-2 block text-[13px] font-bold leading-tight">{tool.name}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
