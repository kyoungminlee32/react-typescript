import style from './style.module.css';

interface UiFieldMessageProps {
  id?: string;
  message?: string;
  messageClass?: string;

  // 링크 메시지 관련
  linkMessage?: string;
  onLinkClick?: () => void;

  // 계정/목록 메시지 배열 관련
  accountMessage?: string[];
  onAccountClick?: (msg: string, index: number) => void;

  // 버튼 메시지 관련
  btnMessage?: string;
  onBtnClick?: () => void;
}

export const UiFieldMessage = ({
  id,
  message = '',
  messageClass = '',
  linkMessage = '',
  onLinkClick,
  accountMessage = [],
  onAccountClick,
  btnMessage = '',
  onBtnClick,
}: UiFieldMessageProps) => {
  // 표시할 콘텐츠가 하나도 없으면 렌더링하지 않음 (불필요한 DOM 생성 방지)
  const hasContent =
    message ||
    linkMessage ||
    (accountMessage && accountMessage.length > 0) ||
    btnMessage;

  if (!hasContent) return null;

  return (
    <>
      {/* 1. 일반 안내 문구 */}
      {message && (
        <p className={`${style.info} ${messageClass}`.trim()}>{message}</p>
      )}

      {/* 2. 링크 메시지 */}
      {linkMessage && (
        <div className={`${style.info} ${messageClass}`.trim()}>
          <a
            href='#none'
            className={`${style.link} ${style['-arrow']}`}
            role='button'
            onClick={(e) => {
              e.preventDefault();
              onLinkClick?.();
            }}
          >
            {linkMessage}
          </a>
        </div>
      )}

      {/* 3. 문자열 배열 메시지 목록 (계정 등) */}
      {accountMessage && accountMessage.length > 0 && (
        <div
          className={`${style.info} ${style['sep-list']} ${messageClass}`.trim()}
        >
          {accountMessage.map((msg, index) => (
            <div key={index}>
              <button
                type='button'
                className={style.link}
                onClick={() => onAccountClick?.(msg, index)}
              >
                {msg}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 4. 단일 버튼 메시지 */}
      {btnMessage && (
        <div className={`${style.info} ${messageClass}`.trim()}>
          <button type='button' className={style.button} onClick={onBtnClick}>
            {btnMessage}
          </button>
        </div>
      )}
    </>
  );
};
