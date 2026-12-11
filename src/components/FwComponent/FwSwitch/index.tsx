import { ChangeEvent } from 'react';

interface FwSwitchProps {
  id?: string;
  className?: string;
  type?: string;
  checked?: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export const FwSwitch = ({
  id,
  className = '',
  type = 'checkbox',
  checked,
  onChange,
  label = '',
  disabled = false,
}: FwSwitchProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  return (
    <div className={`switch ${className}`.trim()}>
      <input
        id={id}
        type={type}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
      />
      <label htmlFor={id}>
        <span className='hide'>{label}</span>
      </label>
    </div>
  );
};

export default FwSwitch;
