import { useState, useRef, ChangeEvent, MouseEvent, ReactNode } from 'react';
import { UiTextInputField } from '../UiTextInputField';
import style from './style.module.css';

interface UiSwitchProps {
  id: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className: string;
  tooltip?: boolean;
  tooltipText?: ReactNode;
}

export const UiSwitchbox = ({
  id,
  checked,
  disabled = false,
  onChange,
  label,
  className,
  tooltip,
  tooltipText,
}: UiSwitchProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  const classNames = className
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => style[name] ?? name)
    .join(' ');

  // 툴팁의 열림/닫힘 상태를 관리하는 state
  const [isOpen, setIsOpen] = useState(false);

  // 툴팁 패널이나 트리거의 위치/너비를 동적으로 제어하기 위한 ref
  // 💡 1. 트리거 버튼과 패널을 제어하기 위한 ref 생성
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLSpanElement>(null);

  // 트리거 버튼 클릭 핸들러
  const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const nextOpenState = !isOpen;
    setIsOpen(nextOpenState);

    // 툴팁이 '열리는' 시점에 계산 실행
    if (nextOpenState && triggerRef.current && panelRef.current) {
      // 트리거 버튼의 브라우저 상 위치 정보 가져오기
      const triggerRect = triggerRef.current.getBoundingClientRect();

      // 예시 1: 화면 전체 넓이 기준(calc(-4.8rem + 100vw))으로 맞추고 싶을 때
      // 패널의 left를 버튼 위치 기준으로 조정하거나, 화면 마진을 고려해 계산할 수 있습니다.
      panelRef.current.style.width = 'calc(-4.8rem + 100vw)';

      // 예시 2: 버튼의 중앙이나 특정 위치를 기준으로 left 값을 동적 계산하고 싶다면?
      // 예컨대 버튼 왼쪽 기준으로 특정 px만큼 이동시키고 싶을 때:
      const calculatedLeft = triggerRect.left - 249; // 보내주신 -249px 예시 반영
      panelRef.current.style.left = `${calculatedLeft}px`;

      // 애니메이션을 위한 스타일 적용 (opacity, transform 등)
      panelRef.current.style.opacity = '1';
      panelRef.current.style.transform = 'translateY(0%)';
    }
  };

  const handleClose = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    setIsOpen(false);
  };

  return (
    <>
      <div className={`${style.switch} ${classNames}`}>
        <input
          type='checkbox'
          id={id}
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
          className='hide'
        />
        <label htmlFor={id}>
          {label}
          {tooltip && (
            <span
              className={`${style.tooltip} ${isOpen ? style['-active'] : ''}`}
            >
              <button
                type='button'
                className={style.trigger}
                onClick={handleToggle}
              >
                <span className='hide'>툴팁</span>
              </button>
              {/* isOpen이 true일 때만 렌더링하거나, CSS 클래스로 display 제어 */}
              <span
                ref={panelRef}
                className={`${style.panel} ${isOpen ? style.show : ''}`}
              >
                <span>{tooltipText}</span>
                <button
                  type='button'
                  className={style.close}
                  onClick={handleClose}
                >
                  <span className='hide'>닫기</span>
                  <i className={style['icons-close']} aria-hidden='true'></i>
                </button>
              </span>
            </span>
          )}
        </label>
      </div>
      {id === 'textSwitchbox2' && checked && (
        <UiTextInputField
          type='text'
          id=''
          label=''
          value=''
          placeholder='직원을 검색하세요'
          title=''
          className={style.swithchInput}
        />
      )}
    </>
  );
};
