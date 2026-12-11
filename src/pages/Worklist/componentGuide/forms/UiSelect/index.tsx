import style from './style.module.css';

interface UiSelectProps {
  half?: boolean;
  id: string;
  label?: string;
  text?: string;
  text2?: string;
  subText?: string;
  title?: string;
  disabled?: boolean;
  readOnly?: boolean;
  className?: string;
  message?: string;
  messageClass?: string;
}

export const UiSelect = ({
  half = false,
  id,
  label = 'Default',
  text = '',
  text2 = '',
  subText = '',
  title = '',
  disabled = false,
  className = '',
  message = '',
  messageClass = '',
}: UiSelectProps) => {
  const classNames = className
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => style[name] ?? name)
    .join(' ');

  const groupLabelId = `${id}-group-label`;

  return half ? (
    <div
      className={`${style.field} ${classNames}`.trim()}
      role='group'
      aria-labelledby={groupLabelId}
    >
      <label id={groupLabelId} className={style.label}>
        {label}
      </label>
      <div className={`${style.selectGroup}`}>
        <div className={style.select}>
          <label htmlFor='selectgroup1' className='hide'>
            셀렉트1
          </label>
          <button type='button' id='selectgroup1' className=''>
            <span className={`btnValue selectSetText`}>{text}</span>
          </button>
        </div>
        <div className={style.select}>
          <label htmlFor='selectgroup2' className='hide'>
            셀렉트2
          </label>
          <button type='button' id='selectgroup2' className=''>
            <span className={`btnValue selectSetText`}>{text2}</span>
          </button>
        </div>
      </div>
    </div>
  ) : (
    <div className={`${style.field} ${classNames}`.trim()}>
      <label htmlFor={id} className={style.label}>
        {label}
      </label>
      <div className={`${style.select}`}>
        <button type='button' id={id} title={title} disabled={disabled}>
          <span className={style.selectSetText}>
            {text}
            {subText ? <span className={style.sub}>{subText}</span> : null}
          </span>
        </button>

        {/* 인풋 필드에 대한 안내 문구를 표시하는 컴포넌트 */}
        {message && <p className={messageClass}>{message}</p>}
      </div>
    </div>
  );
};
