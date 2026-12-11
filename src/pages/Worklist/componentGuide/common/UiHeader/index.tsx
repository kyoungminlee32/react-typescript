import { ReactNode } from 'react';
import style from './style.module.css';

interface UiHeaderProps {
  className?: string;
  title?: string;
  centered?: boolean;
  showBack?: boolean;
  showHome?: boolean;
  showMenu?: boolean;
  showClose?: boolean;
  rightText?: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  onBack?: () => void;
  onHome?: () => void;
  onMenu?: () => void;
  onClose?: () => void;
  onAction?: () => void;
}

export const UiHeader = ({
  className = '',
  title = '',
  centered = false,
  showBack = false,
  showHome = false,
  showMenu = false,
  showClose = false,
  rightText = '',
  leftSlot,
  rightSlot,
  onBack,
  onHome,
  onMenu,
  onClose,
  onAction,
}: UiHeaderProps) => {
  const classNames = className
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => style[name] ?? name)
    .join(' ');

  const showLeft = showBack || Boolean(leftSlot);
  const showRight =
    showHome ||
    showMenu ||
    showClose ||
    Boolean(rightText) ||
    Boolean(rightSlot);

  return (
    <div className={`header ${classNames}`}>
      <div className={`${style.inner} inner ${centered ? style.center : ''}`}>
        {showLeft ? (
          <div className={style.funcs}>
            {showBack ? (
              <button
                type='button'
                className={`${style.func} ${style['-back']}`}
                onClick={onBack}
              >
                <span className={`hide`}>뒤로가기</span>
              </button>
            ) : null}
            {leftSlot}
          </div>
        ) : null}

        <h1 className={style.title}>{title}</h1>

        {showRight ? (
          <div className={style.funcs}>
            {showHome ? (
              <button
                type='button'
                className={`${style.func} ${style['-home']}`}
                onClick={onHome}
              >
                <span className={`hide`}>홈</span>
              </button>
            ) : null}
            {showMenu ? (
              <button
                type='button'
                className={`${style.func} ${style['-menu']}`}
                onClick={onMenu}
              >
                <span className={`hide`}>전체메뉴</span>
              </button>
            ) : null}
            {showClose ? (
              <button
                type='button'
                className={`${style.func} ${style['-close']}`}
                onClick={onClose}
              >
                <span className={`hide`}>닫기</span>
              </button>
            ) : null}
            {rightText ? (
              <button
                type='button'
                className={`${style.func}`}
                onClick={onAction}
              >
                {rightText}
              </button>
            ) : null}
            {rightSlot}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// export default UiHeader;
