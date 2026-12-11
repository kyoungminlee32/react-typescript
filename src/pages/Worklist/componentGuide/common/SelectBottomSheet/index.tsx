import React, { useEffect, useId } from 'react';
import style from './style.module.css';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
  subText?: string;
  disabled?: boolean;
}

export interface SelectBottomSheetProps<T extends string = string> {
  isOpen: boolean;
  title?: string;
  options: SelectOption<T>[];
  selectedValue?: T;
  onSelect: (option: SelectOption<T>) => void;
  onClose: () => void;
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
}

export function SelectBottomSheet<T extends string = string>({
  isOpen,
  title = '',
  options,
  selectedValue,
  onSelect,
  onClose,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  className = '',
}: SelectBottomSheetProps<T>) {
  const titleId = useId();

  // ESC 키로 닫기 및 열렸을 때 배경 스크롤 잠금
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (closeOnEscape && event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeOnEscape) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      if (closeOnEscape) {
        window.removeEventListener('keydown', handleKeyDown);
      }
    };
  }, [isOpen, closeOnEscape, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdropClick && event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleSelectOption = (option: SelectOption<T>) => {
    if (option.disabled) return;
    onSelect(option);
    onClose();
  };

  const backdropClassName = [
    style['bottom-sheet-backdrop'],
    style['is-open'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={style.options}>
      <ul>
        {options.map((option) => {
          const isSelected = selectedValue === option.value;
          const optionClassName = [
            style.option,
            isSelected ? style['is-selected'] : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <li key={option.value}>
              <button
                type='button'
                className={optionClassName}
                aria-pressed={isSelected}
                disabled={option.disabled}
                onClick={() => handleSelectOption(option)}
              >
                {option.label}
                {option.subText && (
                  <span className={style.sub}>{option.subText}</span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
