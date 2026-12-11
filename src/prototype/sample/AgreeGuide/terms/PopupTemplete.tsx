import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { UiButton } from '../../../../pages/Worklist/componentGuide/common/UiButton';
import style from '../../../../pages/Worklist/componentGuide/common/UiPopup/style.module.css';

interface UiPopupProps {
  open: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title?: string;
  children?: React.ReactNode; // children 속성 추가
  cancelText?: string;
  confirmText?: string;
  id?: string;
  className?: string;
  closeOnEsc?: boolean;
}

export const UiPopup = ({
  open,
  onClose,
  onConfirm,
  title,
  children, // props에서 구조 분해 할당
  cancelText = '',
  confirmText = '',
  id,
  className,
  closeOnEsc = true,
}: UiPopupProps) => {
  const generatedId = useId();
  const layerId = id ?? generatedId;
  const titleId = `${layerId}-title`;
  const layerRef = useRef<HTMLDivElement>(null);
  const prevFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    prevFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    layerRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (closeOnEsc && e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocusedRef.current?.focus();
    };
  }, [open, onClose, closeOnEsc]);

  if (!open) return null;

  const popupClass = [style.popup, style['-active'], className]
    .filter(Boolean)
    .join(' ');

  return createPortal(
    <>
      <div
        ref={layerRef}
        id={layerId}
        role='dialog'
        aria-modal='true'
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={popupClass}
      >
        <div className={style.container}>
          <div className={style.header}>
            <div className={style.inner}>
              {title && (
                <h1 id={titleId} className={style.title}>
                  {title}
                </h1>
              )}
            </div>
          </div>
          <div className={style.contents}>
            <div className={style.content}>{children}</div>{' '}
            {/* children 렌더링 */}
            <div className={style.fixer}>
              <div className='buttons'>
                {cancelText && (
                  <UiButton
                    size='large'
                    variant='default'
                    text={cancelText}
                    onClick={onClose}
                  />
                )}
                {confirmText && (
                  <UiButton
                    size='large'
                    variant='contained'
                    text={confirmText}
                    onClick={onConfirm ?? onClose}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
};
