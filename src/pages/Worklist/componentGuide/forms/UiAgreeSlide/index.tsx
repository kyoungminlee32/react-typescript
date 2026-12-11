import React, { useCallback, useEffect, useId, useState } from 'react';
import { UiCheckbox } from '../../forms/UiCheckbox';
import style from './style.module.css';

export interface UiAgreeSlideProps {
  id: string;
  label: string;
  showCheckbox?: boolean;
  children?: React.ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  defaultOpen?: boolean;
  open?: boolean;
  onToggle?: (nextOpen: boolean) => void;
  className?: string;
}

export const UiAgreeSlide = ({
  id,
  label,
  children,
  showCheckbox = true,
  checked,
  onChange,
  defaultOpen = true,
  open,
  onToggle,
  className = '',
}: UiAgreeSlideProps) => {
  const panelId = useId();
  const [internalChecked, setInternalChecked] = useState(false);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isChecked = checked ?? internalChecked;
  const isOpen = open ?? internalOpen;

  useEffect(() => {
    setInternalOpen(defaultOpen);
  }, [defaultOpen]);

  const handleAllChange = useCallback(
    (nextChecked: boolean) => {
      if (checked === undefined) {
        setInternalChecked(nextChecked);
      }
      onChange?.(nextChecked);
    },
    [checked, onChange]
  );

  const handleAccordionToggle = useCallback(() => {
    const nextOpen = !isOpen;
    if (open === undefined) {
      setInternalOpen(nextOpen);
    }
    onToggle?.(nextOpen);
  }, [isOpen, open, onToggle]);

  const customClass = className
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => style[token] ?? token)
    .join(' ');

  const agreeClass = [style.agree, customClass, isOpen ? style['-active'] : '']
    .filter(Boolean)
    .join(' ');

  const panelClass = [style.panel, isOpen ? style['-open'] : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={agreeClass} data-role='fold'>
      <div className={style.title}>
        {showCheckbox ? (
          <UiCheckbox
            id={id}
            checked={isChecked}
            onChange={handleAllChange}
            label={label}
            className='checkbox -sm'
          />
        ) : (
          <span id={id}>{label}</span>
        )}

        {children && (
          <button
            type='button'
            className={style.marker}
            data-role='marker'
            aria-label={`${label} 상세 목록 ${isOpen ? '접기' : '펼치기'}`}
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={handleAccordionToggle}
          />
        )}
      </div>

      {children && (
        <div
          id={panelId}
          className={panelClass}
          data-role='hidden'
          aria-hidden={!isOpen}
        >
          <div className={style.panelInner}>{children}</div>
        </div>
      )}
    </div>
  );
};
