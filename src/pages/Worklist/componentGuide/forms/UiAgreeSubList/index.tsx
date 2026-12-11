import React, { useCallback, useEffect, useState } from 'react';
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
  const [internalValues, setInternalValues] = useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {};
      items.forEach((item) => {
        if (item.checked) {
          initial[item.id] = true;
        }
      });
      return initial;
    }
  );

  useEffect(() => {
    if (!values) return;
    setInternalValues((prev) => ({
      ...prev,
      ...values,
    }));
  }, [values]);

  const handleToggleItem = useCallback(
    (item: AgreeSubItemData, currentChecked: boolean) =>
      (nextChecked?: boolean) => {
        const resolvedChecked =
          typeof nextChecked === 'boolean' ? nextChecked : !currentChecked;

        setInternalValues((prev) => ({
          ...prev,
          [item.id]: resolvedChecked,
        }));
        onItemChange?.(item.id, resolvedChecked);
      },
    [onItemChange]
  );

  const handleMoreTrigger = useCallback(
    (item: AgreeSubItemData) => () => {
      onMoreClick?.(item);
    },
    [onMoreClick]
  );

  return (
    <>
      {text ? (
        <p className={style.p}>{text}</p>
      ) : (
        items.map((item) => {
          const isChecked =
            values?.[item.id] !== undefined
              ? Boolean(values[item.id])
              : internalValues[item.id] !== undefined
                ? Boolean(internalValues[item.id])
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
              onMoreClick={
                handleMoreTrigger ? () => handleMoreTrigger(item) : undefined
              }
            />
          );
        })
      )}
    </>
  );
};
