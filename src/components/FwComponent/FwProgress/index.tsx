import { CSSProperties } from 'react';
import style from './style.module.css';

interface FwProgressProps {
  current: number;
  max: number;
}

export const FwProgress = ({ current, max }: FwProgressProps) => {
  const safeCurrent = Math.min(Math.max(current, 1), Math.max(max, 1));
  const safeMax = Math.max(max, 1);

  const progressStyle = {
    '--current': safeCurrent,
    '--max': safeMax,
  } as CSSProperties;

  return (
    <div
      className={style['progress-top']}
      style={progressStyle}
      aria-label={`진행 ${safeCurrent}/${safeMax}`}
    >
      <div className={style.progress}>
        <div className={style.bar}>
          <div className={style.gauge} />
        </div>
      </div>
    </div>
  );
};

export default FwProgress;
