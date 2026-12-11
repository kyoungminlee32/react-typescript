import React, { useEffect, useId, useState } from 'react';
import style from './style.module.css';

export interface UiNoticeProps {
  title?: string;
  children?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onToggle?: (nextOpen: boolean) => void;
  className?: string;
}

export const UiNotice = ({
  title = '',
  children,
  defaultOpen = false,
  open,
  onToggle,
  className,
}: UiNoticeProps) => {
  const panelId = useId();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;

  useEffect(() => {
    setInternalOpen(defaultOpen);
  }, [defaultOpen]);

  const handleToggle = () => {
    if (open === undefined) setInternalOpen(!isOpen);
    onToggle?.(!isOpen);
  };

  const stickerClass = [style.sticker, className].filter(Boolean).join(' ');
  const noticeClass = [style.notice, isOpen ? style['-active'] : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={stickerClass}>
      <div className={noticeClass} data-role='fold'>
        <button
          type='button'
          className={style.title}
          data-role='marker'
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={handleToggle}
        >
          {title}
        </button>

        <div
          id={panelId}
          className={style.panel}
          data-role='hidden'
          aria-hidden={!isOpen}
        >
          <div className={style.panelInner}>{children}</div>
        </div>
      </div>
    </div>
  );
};
