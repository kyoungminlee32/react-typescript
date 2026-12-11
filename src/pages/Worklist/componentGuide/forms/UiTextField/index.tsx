import { useState, useEffect, memo } from 'react';
import style from './style.module.css';

interface TextFieldProps {
  id: string;
  label?: string;
  value: string; // 필수로 받는 것이 안전합니다
  placeholder?: string;
  title?: string;
  maxLength?: number;
  readonly?: boolean;
  disabled?: boolean;
  className?: string;
  setDeleteButton?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; // onChange 필수화
  lengthCount?: boolean;
  message?: string; // 인풋 아래에 띄울 안내/에러 메시지
  messageClass?: string; // 메시지 전용 클래스 (예: 에러일 때 빨간색 글씨 등)
}

export const UiTextField = memo(
  ({
    id,
    label = 'Default',
    value = '',
    placeholder = '입력해 주세요.',
    title = '',
    maxLength,
    readonly = false,
    disabled = false,
    className = '',
    setDeleteButton = true,
    onChange,
    lengthCount = false,
    message,
    messageClass = '',
  }: TextFieldProps) => {
    const classNames = className
      .split(/\s+/)
      .filter(Boolean)
      .map((name) => style[name] ?? name)
      .join(' ');

    const [isFocused, setIsFocused] = useState(false);
    // 💡 부모에서 내려주는 value가 변경될 때 내부 state 동기화
    useEffect(() => {
      onChange;
    }, [value]);

    const focusClassName = [style.field, isFocused ? style['-focused'] : '']
      .filter(Boolean)
      .join(' ');

    // 초기화 버튼 클릭 시 부모의 값을 비워주기 위해 onChange나 별도 핸들러 필요
    const handleClear = () => {
      // 가상의 이벤트를 만들어 부모의 onChange로 전달하거나 초기화 전용 함수 호출
      const syntheticEvent = {
        target: { value: '' },
      } as React.ChangeEvent<HTMLTextAreaElement>;
      onChange?.(syntheticEvent);
    };

    const hasLabel = Boolean(label && label.trim());

    return (
      <div className={`${focusClassName} ${classNames}`.trim()}>
        {hasLabel && (
          <label htmlFor={id} className={style.label}>
            {label}
          </label>
        )}
        <div className={`${style.textarea}`}>
          <textarea
            id={id}
            value={value}
            placeholder={placeholder}
            title={title}
            maxLength={maxLength}
            readOnly={readonly}
            disabled={disabled}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={onChange}
          />
          {setDeleteButton && value && !readonly && (
            <button className={style.clear} type='button' onClick={handleClear}>
              <div className='hide'>초기화</div>
            </button>
          )}
        </div>
        {/* 인풋 필드에 대한 안내 문구를 표시하는 컴포넌트 */}
        {message ? <p className={messageClass}>{message}</p> : null}
        {lengthCount && (
          <div className={style['text-count']}>
            <span className={style.count}>{value.length}</span>
            <span className={style.total}>{maxLength}</span>
          </div>
        )}
      </div>
    );
  }
);
