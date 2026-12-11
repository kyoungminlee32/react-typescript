import React from 'react';
import style from './style.module.css';

interface UiCheckboxProps {
  id: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
  onMoreClick?: (title: string) => void;
  label?: string;
  className: string;
  more?: boolean;
}

export const UiCheckbox = ({
  id,
  checked,
  disabled = false,
  onChange,
  onMoreClick,
  label,
  className,
  more,
}: UiCheckboxProps) => {
  const classNames = className
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => style[name] ?? name)
    .join(' ');

  const handleMoreButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const title = `${label ?? '약관'} 이용약관`;
    if (onMoreClick) {
      onMoreClick(title);
    } else {
      console.log(`${title} 약관 보기 팝업 열기`);
    }
  };

  return (
    <div className={`${style.checkbox} ${classNames}`}>
      <input
        type='checkbox'
        id={id}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <label htmlFor={id}>{label}</label>
      {more && (
        <button
          type='button'
          className={style.more}
          onClick={handleMoreButtonClick}
        >
          <span className='hide'>{label} 이용약관</span>
        </button>
      )}
    </div>
  );
};
