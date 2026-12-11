import React from 'react';
import style from './style.module.css';

type UiSegment = {
  text: string;
  point?: boolean;
};

interface UiTextPointProps {
  segments: UiSegment[][];
  isCenter?: boolean;
  className?: string;
}

export const UiTextPoint = ({
  segments,
  isCenter,
  className,
}: UiTextPointProps) => {
  const classNames =
    className
      ?.split(/\s+/)
      .filter(Boolean)
      .map((name) => style[name] ?? name)
      .join(' ') ?? '';
  return (
    <p className={`${style.p} ${classNames} ${isCenter ? 'center' : ''}`}>
      <React.Fragment>
        {segments.map((segmentGroup, groupIndex) => (
          <React.Fragment key={groupIndex}>
            {segmentGroup.map((segment, segmentIndex) => (
              <span
                key={segmentIndex}
                className={segment.point ? style.point : undefined}
              >
                {segment.text}
              </span>
            ))}
          </React.Fragment>
        ))}
      </React.Fragment>
    </p>
  );
};
