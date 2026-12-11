import React, { useCallback, useId, useState } from 'react';
import { UiCheckbox } from '../../forms/UiCheckbox';
import style from './style.module.css';

export interface UiAgreeCheckProps {
  id: string;
  label: string;
  children?: React.ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  onMoreClick?: (title: string) => void;
  className?: string;
  more?: boolean;
}

export const UiAgreeCheck = ({
  id,
  label,
  children,
  checked,
  onChange,
  onMoreClick,
  className = '',
  more,
}: UiAgreeCheckProps) => {
  const panelId = useId();
  const [internalChecked, setInternalChecked] = useState(false);

  const isChecked = checked ?? internalChecked;

  const handleAllChange = useCallback(
    (nextChecked: boolean) => {
      if (checked === undefined) {
        setInternalChecked(nextChecked);
      }
      onChange?.(nextChecked);
    },
    [checked, onChange]
  );

  const handleMoreTrigger = useCallback(() => {
    onMoreClick?.(`${label} 이용약관`);
  }, [label, onMoreClick]);

  const customClass = className
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => style[token] ?? token)
    .join(' ');

  const agreeClass = [style.agree, customClass].filter(Boolean).join(' ');

  return (
    <div className={agreeClass}>
      <div className={style.title}>
        <UiCheckbox
          id={id}
          checked={isChecked}
          onChange={handleAllChange}
          label={label}
          className='checkbox -sm'
          more={more}
          onMoreClick={handleMoreTrigger}
        />
      </div>

      {children && (
        <div id={panelId} aria-labelledby={id} className={style.panel}>
          <div className={style.panelInner}>{children}</div>
        </div>
      )}
    </div>
  );
};
