import React from 'react';
import style from './style.module.css';

export type DlEntry = {
  id?: string | number;
  title: string;
  text: string | React.ReactNode;
};

interface UiDataListProps {
  dlItems: DlEntry[];
  className?: string;
}

export const UiDataList = ({ dlItems, className = '' }: UiDataListProps) => {
  if (!dlItems || dlItems.length === 0) {
    return <p>데이터가 없습니다.</p>;
  }

  return (
    <dl className={`${style.dl} ${className}`}>
      {dlItems.map((item, idx) => (
        <div key={item.id ?? idx}>
          <dt>{item.title}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
};
