import { useState } from 'react';
import style from './style.module.css';

interface UiAddressFieldProps {
  id?: string;
  label?: string;
  dongValue: string;
  hoValue: string;
  onDongChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onHoChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export const UiAddressField = ({
  id = 'addre',
  label = '동/호수',
  dongValue,
  hoValue,
  onDongChange,
  onHoChange,
  className = '',
}: UiAddressFieldProps) => {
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
        {/* 동 입력 */}
        <div className={`${style['input-wrap']}`} data-clear='false'>
          <label htmlFor={`${id}1`} className='hide'>
            동 입력
          </label>
          <input
            type='tel'
            id={`${id}1`}
            className='right'
            title='동을 입력하세요'
            placeholder='입력'
            value={dongValue}
            onChange={onDongChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            inputMode='numeric'
            pattern='[0-9]*'
          />
        </div>
        <div className={`${style.space} ${style.bold}`} aria-hidden='true'>
          동
        </div>

        <span className={style.tilde} aria-hidden='true'></span>

        {/* 호수 입력 */}
        <div className={`${style['input-wrap']}`} data-clear='false'>
          <label htmlFor={`${id}2`} className='hide'>
            호수 입력
          </label>
          <input
            type='tel'
            id={`${id}2`}
            className='right'
            title='호수를 입력하세요'
            placeholder='입력'
            value={hoValue}
            onChange={onHoChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            inputMode='numeric'
            pattern='[0-9]*'
          />
        </div>
        <div className={`${style.space} ${style.bold}`} aria-hidden='true'>
          호
        </div>
      </div>
    </div>
  );
};
