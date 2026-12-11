import { useId } from 'react';

interface RadioOption {
  value: string;
  label: string;
}

interface FwRadioGroupProps {
  name: string;
  options: RadioOption[];
  defaultValue?: string;
  itemsPerRow?: number;
  ariaLabel: string;
  onChange?: (value: string) => void;
}

export const FwRadioGroup = ({
  name,
  options,
  defaultValue,
  itemsPerRow = 2,
  ariaLabel,
  onChange,
}: FwRadioGroupProps) => {
  const rows = Array.from(
    { length: Math.ceil(options.length / itemsPerRow) },
    (_, index) => options.slice(index * itemsPerRow, (index + 1) * itemsPerRow)
  );

  return (
    <div className='field'>
      <div role='radiogroup' aria-label={ariaLabel}>
        {rows.map((row, rowIndex) => (
          <div className='box-radios' key={rowIndex}>
            {row.map((option) => {
              const id = useId();
              return (
                <div className='box-radio' key={option.value}>
                  <input
                    type='radio'
                    name={name}
                    id={id}
                    value={option.value}
                    defaultChecked={option.value === defaultValue}
                    onChange={() => onChange?.(option.value)}
                  />
                  <label htmlFor={id}>{option.label}</label>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FwRadioGroup;
