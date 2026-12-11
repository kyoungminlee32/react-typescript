import { useState, useCallback, memo } from 'react';
import style from './style.module.css';

interface TextInputFieldProps {
  id: string;
  label?: string;
  value: string; // 부모로부터 값을 필수로 받음 (Controlled)
  placeholder?: string;
  title?: string;
  disabled?: boolean;
  readonly?: boolean;
  type?: string;
  maxLength?: number;
  className?: string;
  setDeleteButton?: boolean;
  displayType?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; // 부모의 변경 함수 필수
  lengthCount?: boolean;
  message?: string; // 인풋 아래에 띄울 안내/에러 메시지
  messageClass?: string; // 메시지 전용 클래스 (예: 에러일 때 빨간색 글씨 등)
}

export const UiTextInputField = memo(
  ({
    id,
    label = '',
    value = '',
    placeholder = '입력해 주세요.',
    title = '',
    maxLength,
    disabled = false,
    readonly = false,
    type = 'text',
    className = '',
    setDeleteButton = true,
    displayType = '',
    onChange,
    lengthCount = false,
    message,
    messageClass = '',
  }: TextInputFieldProps) => {
    const classNames = className
      .split(/\s+/)
      .filter(Boolean)
      .map((name) => style[name] ?? name)
      .join(' ');

    const [isFocused, setIsFocused] = useState(false);

    const focusClassName = [style.field, isFocused ? style['-focused'] : '']
      .filter(Boolean)
      .join(' ');

    // 1. 모든 인풋의 값을 담을 객체 상태 선언
    const [form, setForm] = useState({
      text1: '',
      text2: '',
      text3: '',
      text4: '1234',
      text5: '텍스트',
      singleText1: '텍스트',
      singleText2: '텍스트',
      listText3: '',
      listText4: '텍스트',
      listText5: '텍스트',
      listText6: '텍스트',
      success1: '텍스트',
      error1: '텍스트',
      // 필요할 때 여기에 필드를 계속 추가하면 됩니다!
    });

    // 2. 공용 핸들러 함수 하나로 모든 인풋의 변경을 처리
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { id, value } = e.target;
      setForm((prev) => ({
        ...prev,
        [id]: value, // 입력된 인풋의 id에 해당하는 값만 업데이트
      }));
    };

    // 초기화 버튼 클릭 시 부모의 상태를 빈 문자열('')로 초기화
    const handleClear = () => {
      const syntheticEvent = {
        target: { id, name: id, value: '' },
        currentTarget: { id, name: id, value: '' },
      } as unknown as React.ChangeEvent<HTMLInputElement>;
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
        <div className={`${style['input-wrap']}`}>
          <input
            type={type}
            id={id}
            value={value}
            placeholder={placeholder}
            title={title}
            maxLength={maxLength}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={onChange}
            disabled={disabled}
            readOnly={readonly}
          />
          {/* 값이 존재하고 읽기 전용이 아닐 때만 초기화 버튼 노출 */}
          {setDeleteButton && value && !readonly && (
            <button className={style.clear} type='button' onClick={handleClear}>
              <div className='hide'>초기화</div>
            </button>
          )}
          {displayType === 'price' && (
            <div className={`${style.space} bold`}>원</div>
          )}
          {displayType === 'search' && (
            <div className={`${style.space}`}>
              <button
                type='button'
                className={`${style['icon-button']} ${style['-search']}`}
              >
                <span className='hide'>조회</span>
              </button>
            </div>
          )}
          {displayType === 'calendar' && (
            <div className={`${style.space}`}>
              <button
                type='button'
                className={`${style['icon-button']} ${style['-calendar']}`}
                aria-haspopup='dialog'
              >
                <span className='hide'>달력 보기</span>
              </button>
            </div>
          )}
        </div>
        {/* 인풋 필드에 대한 안내 문구를 표시하는 컴포넌트 */}
        {message && (
          <p className={`${style.info} ${messageClass}`.trim()}>{message}</p>
        )}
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
