import { useState } from 'react';
import style from './style.module.css';

interface UiDateRangeFieldProps {
  id?: string;
  label?: string;
  startDate: string;
  endDate: string;
  startPlaceholder?: string;
  endPlaceholder?: string;
  onStartDateChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEndDateChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export const UiDateRangeField = ({
  id = 'searchdate',
  label = '조회기간',
  startDate,
  endDate,
  startPlaceholder = '시작일 선택',
  endPlaceholder = '종료일 선택',
  onStartDateChange,
  onEndDateChange,
  className = '',
}: UiDateRangeFieldProps) => {
  const classNames = className
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => style[name] ?? name)
    .join(' ');

  const [isFocused, setIsFocused] = useState(false);

  const focusClassName = [style.field, isFocused ? style['-focused'] : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`${focusClassName} ${classNames}`.trim()}>
      <label id={id} className={style.label}>
        {label}
      </label>
      <div className={style.mix} role='group' aria-labelledby={id}>
        {/* 시작일 */}
        <div
          className={`${style['input-wrap']} ${style['-readonly']}`}
          data-clear='false'
        >
          <label htmlFor={`${id}-start`} className='hide'>
            조회 시작일
          </label>
          <input
            type='text'
            id={`${id}-start`}
            title='시작일을 선택하세요'
            className={`${style.center} ${style['-calendar']} ${style['start-date']}`}
            value={startDate}
            onChange={onStartDateChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            readOnly
            role='button'
            aria-haspopup='dialog'
            placeholder={startPlaceholder}
          />
        </div>

        <div className={style.tilde} aria-hidden='true'>
          ~
        </div>

        {/* 종료일 */}
        <div
          className={`${style['input-wrap']} ${style['-readonly']}`}
          data-clear='false'
        >
          <label htmlFor={`${id}-end`} className='hide'>
            조회 종료일
          </label>
          <input
            type='text'
            id={`${id}-end`}
            title='종료일을 선택하세요'
            className={`${style.center} ${style['-calendar']} ${style['end-date']}`}
            value={endDate}
            onChange={onEndDateChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            readOnly
            role='button'
            aria-haspopup='dialog'
            placeholder={endPlaceholder}
          />
        </div>
      </div>
    </div>
  );
};
