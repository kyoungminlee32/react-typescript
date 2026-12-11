import style from './style.module.css';

interface ButtonsProps {
  layout?: 'inline' | 'block';
  size?: 'xsmall' | 'small' | 'medium' | 'large';
  variant?: 'contained' | 'outlined' | 'default' | 'text';
  disabled?: boolean;
  text?: string;
  className?: string;
  onCancel?: () => void;
  onConfirm?: () => void;
  onClick?: () => void;
}

export const UiButton = ({
  layout = 'block',
  size = 'medium',
  variant = 'default',
  disabled = false,
  text = '',
  className = '',
  onCancel,
  onConfirm,
  onClick,
}: ButtonsProps) => {
  // 1. variant(형태)에 따른 스타일 클래스 매핑
  const variantStyles = {
    contained: style['-contained'], // 채워진 배경
    outlined: style['-outlined'], // 테두리만 있는 형태
    default: style['-default'], // 기본 형태
    text: style['-text'], // 글자만 있는 형태
  };

  // 2. size(크기)에 따른 스타일 클래스 매핑
  const sizeStyles = {
    xsmall: style['-xsmall'],
    small: style['-small'],
    medium: style['-medium'],
    large: style['-large'],
  };
  // 3. layout(배치 형태) 매핑
  const layoutStyles = {
    inline: style['-inline'],
    block: style['-block'],
  };

  const classNames = className
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => style[name] ?? name)
    .join(' ');

  return (
    <button
      type='button'
      className={`${style.button} ${variantStyles[variant]} ${sizeStyles[size]} ${layoutStyles[layout]} ${disabled ? style['-disabled'] : ''} ${classNames}`}
      disabled={disabled}
      onClick={onClick}
    >
      {text}
    </button>
  );
};
