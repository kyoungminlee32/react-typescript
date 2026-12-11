import React, { useCallback } from 'react';
import { UiCheckbox } from '../../forms/UiCheckbox';
import style from './style.module.css';

export interface AgreeSubItemData {
  id: string;
  label: string;
  checked?: boolean;
}

export interface UiAgreeSubListProps {
  items: AgreeSubItemData[];
  values?: Record<string, boolean>;
  onItemChange?: (id: string, checked: boolean) => void;
  onMoreClick?: (item: AgreeSubItemData) => void;
  more?: boolean;
  text?: string;
}

export const UiAgreeSubList = ({
  items,
  values,
  onItemChange,
  onMoreClick,
  more = false,
  text,
}: UiAgreeSubListProps) => {
  const handleToggleItem = useCallback(
    (item: AgreeSubItemData, currentChecked: boolean) =>
      (nextChecked?: boolean) => {
        const resolvedChecked =
          typeof nextChecked === 'boolean' ? nextChecked : !currentChecked;

        onItemChange?.(item.id, resolvedChecked);
      },
    [onItemChange]
  );

  if (text) {
    return <p className={style.p}>{text}</p>;
  }

  return (
    <>
      {items.map((item) => {
        const isChecked =
          values?.[item.id] !== undefined
            ? Boolean(values[item.id])
            : Boolean(item.checked);

        return (
          <UiCheckbox
            key={item.id}
            id={item.id}
            checked={isChecked}
            onChange={handleToggleItem(item, isChecked)}
            label={item.label}
            className='checkbox -sm'
            more={more}
            onMoreClick={onMoreClick ? () => onMoreClick(item) : undefined}
          />
        );
      })}
    </>
  );
};
