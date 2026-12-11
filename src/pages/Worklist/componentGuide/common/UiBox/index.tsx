import { useCallback, useState } from 'react';
import { UiTextPoint } from '../../typography/UiTextPoint';
import { UiList } from '../../lists/UiList';
import { UiCheckbox } from '../../forms/UiCheckbox';
import { UiAgreeSubList } from '../../forms/UiAgreeSubList';
import {
  INITIAL_CHECKBOXES,
  SUB_CHECK_ITEMS1,
} from '../../forms/UiAgreeSubList/guideData';
import style from './style.module.css';

type ListItem = string | { title: string; text: string };

type UiTextSegment = {
  text: string;
  point?: boolean;
};

interface UiBoxProps {
  id?: string;
  title?: string;
  isTitleCenter?: boolean;
  desc?: UiTextSegment[][];
  isTextCenter?: boolean;
  textClassNames?: string;
  type?: string;
  boxItems?: ListItem[];
  className?: string;
  titleClassName?: string;
  listClassName?: string;
}

export const UiBox = ({
  id = '',
  title,
  isTitleCenter,
  className,
  desc,
  isTextCenter,
  textClassNames,
  type = '',
  boxItems,
  titleClassName,
  listClassName,
}: UiBoxProps) => {
  const classNames =
    className
      ?.split(/\s+/)
      .filter(Boolean)
      .map((name) => style[name] ?? name)
      .join(' ') ?? '';

  const [checkboxes, setCheckboxes] =
    useState<Record<string, boolean>>(INITIAL_CHECKBOXES);

  const handleCheckboxChange = useCallback(
    (itemId: string, isChecked: boolean) => {
      setCheckboxes((prev) => ({
        ...prev,
        [itemId]: isChecked,
      }));
    },
    []
  );

  const handleGroupAllChange = useCallback((isChecked: boolean) => {
    setCheckboxes((prev) => {
      const next = { ...prev };
      SUB_CHECK_ITEMS1.forEach((item) => {
        next[item.id] = isChecked;
      });
      return next;
    });
  }, []);

  const isAllChecked =
    SUB_CHECK_ITEMS1.length > 0 &&
    SUB_CHECK_ITEMS1.every((item) => Boolean(checkboxes[item.id]));

  const handleAllCheckboxChange = useCallback(
    (nextChecked?: boolean | React.ChangeEvent<HTMLInputElement>) => {
      const resolvedChecked =
        typeof nextChecked === 'boolean'
          ? nextChecked
          : nextChecked && 'target' in nextChecked
            ? Boolean(nextChecked.target.checked)
            : !isAllChecked;
      handleGroupAllChange(resolvedChecked);
    },
    [handleGroupAllChange, isAllChecked]
  );

  return (
    <div className={`${style.box} ${classNames}`.trim()}>
      {title && (
        <div
          className={`${isTitleCenter ? 'center' : ''} ${titleClassName}`.trim()}
        >
          {title}
        </div>
      )}
      {desc ? (
        <UiTextPoint
          isCenter={isTextCenter}
          className={textClassNames}
          segments={desc}
        />
      ) : (
        <div className='checkboxes'>
          <UiCheckbox
            id={id}
            checked={isAllChecked}
            onChange={handleAllCheckboxChange}
            label='전체 동의'
            className='checkbox -sm'
          />
          <UiAgreeSubList
            items={SUB_CHECK_ITEMS1}
            onItemChange={handleCheckboxChange}
            values={checkboxes}
          />
        </div>
      )}
      {boxItems && (
        <UiList type={type} items={boxItems} className={listClassName} />
      )}
    </div>
  );
};
