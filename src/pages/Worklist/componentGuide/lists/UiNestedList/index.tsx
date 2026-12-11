import React from 'react';
import style from './style.module.css';

export interface GuideListItem {
  id?: string | number;
  content: React.ReactNode;
  subItems?: React.ReactNode[];
  subListClassName?: string;
}

export interface UiNestedListProps {
  items: GuideListItem[];
  className?: string;
  subListClassName?: string;
}

// "ul -bullet" 같은 공백 구분 클래스 문자열을 CSS Module 클래스로 매핑
const resolveModuleClasses = (className?: string) => {
  if (!className) return '';
  return className
    .trim()
    .split(/\s+/)
    .map((token) => style[token] ?? token)
    .join(' ');
};

export const UiNestedList = ({
  items,
  className = 'ul -bullet',
  subListClassName = 'ul -dash',
}: UiNestedListProps) => {
  if (!items.length) return null;

  const listClass = resolveModuleClasses(className);

  return (
    <ul className={listClass}>
      {items.map((item, index) => {
        const key = item.id ?? index;
        const nestedClass = resolveModuleClasses(
          item.subListClassName ?? subListClassName
        );

        return (
          <li key={key}>
            {item.content}
            {item.subItems && item.subItems.length > 0 && (
              <ul className={nestedClass}>
                {item.subItems.map((subItem, subIndex) => (
                  <li key={`${key}-sub-${subIndex}`}>{subItem}</li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
};
