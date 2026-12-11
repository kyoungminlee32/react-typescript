import { UiTextPoint } from '../UiTextPoint';
import style from './style.module.css';

type UiH2GroupSegment = {
  text: string;
  highlight?: boolean;
};

export type UiTextSegment = {
  text: string;
  point?: boolean;
};

interface UiH2GroupProps {
  segments: UiH2GroupSegment[][];
  sub?: string;
  desc?: UiTextSegment[][];
  className?: string;
}

export const UiH2Group = ({
  segments,
  sub,
  className,
  desc,
}: UiH2GroupProps) => {
  const classNames =
    className
      ?.split(/\s+/)
      .filter(Boolean)
      .map((name) => style[name] ?? name)
      .join(' ') ?? '';

  return (
    <div className={`${style['h2-group']} ${classNames}`}>
      {sub && <p className={style['sub']}>{sub}</p>}
      <h2 className={style['h2']}>
        {segments.map((lineSegments, lineIndex) => (
          <span key={lineIndex}>
            {lineSegments.map((segment, segmentIndex) => (
              <span
                key={`${lineIndex}-${segmentIndex}`}
                className={segment.highlight ? style.highlight : undefined}
              >
                {segment.text}
              </span>
            ))}
            {lineIndex < segments.length - 1 && <br />}
          </span>
        ))}
      </h2>
      {desc && <UiTextPoint segments={desc} />}
    </div>
  );
};

export default UiH2Group;
