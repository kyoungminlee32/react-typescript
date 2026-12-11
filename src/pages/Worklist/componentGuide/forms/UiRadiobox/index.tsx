import { ChangeEvent } from 'react';
import style from './style.module.css';

interface UiCheckboxProps {
  id: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
  label?: React.ReactNode;
  className: string;
  more?: boolean;
}

export const UiRadiobox = ({
  id,
  checked,
  disabled = false,
  onChange,
  label,
  className,
  more,
}: UiCheckboxProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  const classNames = className
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => style[name] ?? name)
    .join(' ');

  return (
    <div className={`${classNames}`}>
      <input
        type='radio'
        id={id}
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
};
