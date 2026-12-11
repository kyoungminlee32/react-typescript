import React, { KeyboardEventHandler, useRef } from 'react';

type FwAmountFieldMode = 'readonly' | 'input';

interface FwAmountFieldProps {
  mode?: FwAmountFieldMode;
  type?: string;
  value?: string;
  defaultValue?: string;
  onClick?: () => void;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
  label?: string;
  showLabel?: boolean;
  id?: string;
  unit?: string;
  placeholder?: string;
  infoText?: string;
  readOnly?: boolean;
  inputClassName?: string;
  showClearButton?: boolean;
  onClear?: () => void;
  clearButtonAriaLabel?: string;
}

export const FwAmountField = ({
  mode = 'readonly',
  type = 'tel',
  value,
  defaultValue,
  onClick,
  onChange,
  onKeyDown,
  label = '가입금액',
  showLabel = true,
  id = 'joinAmount',
  unit = '원',
  placeholder = '직접입력',
  infoText = '',
  readOnly,
  inputClassName = 'right',
  showClearButton,
  onClear,
  clearButtonAriaLabel = '입력내용 삭제',
}: FwAmountFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const isInputMode = mode === 'input';
  const resolvedReadOnly = readOnly ?? !isInputMode;
  const resolvedShowClearButton = showClearButton ?? isInputMode;
  const textClassName = isInputMode ? 'text -won' : 'text -won -readonly -unit';

  const handleClear = () => {
    if (onClear) {
      onClear();
      return;
    }

    if (inputRef.current && value === undefined) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
  };

  return (
    <div className='field'>
      {showLabel && (
        <label htmlFor={id} className='label -readonly -textless'>
          {label}
        </label>
      )}
      <div className='mix'>
        <div className={textClassName}>
          <input
            ref={inputRef}
            type={type}
            id={id}
            className={inputClassName}
            value={value}
            defaultValue={defaultValue}
            onClick={onClick}
            onChange={onChange}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            readOnly={resolvedReadOnly}
          />
          <div className='won'>{unit}</div>
          {resolvedShowClearButton && (
            <button
              className='clear'
              type='button'
              aria-label={clearButtonAriaLabel}
              style={{ zIndex: 1 }}
              onClick={handleClear}
            >
              <div className='hide'>{clearButtonAriaLabel}</div>
            </button>
          )}
        </div>
        {infoText &&
          (isInputMode ? (
            <div className='info-wrap'>
              <p className='message'>{infoText}</p>
            </div>
          ) : (
            <p className='info right'>{infoText}</p>
          ))}
      </div>
    </div>
  );
};

export default FwAmountField;
