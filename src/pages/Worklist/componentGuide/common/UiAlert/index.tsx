import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { UiButton } from '../../common/UiButton';
import style from './style.module.css';

interface UiAlertProps {
  open: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title?: string;
  children?: React.ReactNode; // children 속성 추가
  cancelText?: string;
  confirmText?: string;
  id?: string;
  className?: string;
  titleClassName?: string;
  closeOnEsc?: boolean;
}

export const UiAlert = ({
  open,
  onClose,
  onConfirm,
  title,
  children, // props에서 구조 분해 할당
  cancelText = '',
  confirmText = '',
  id,
  className,
  titleClassName,
  closeOnEsc = true,
}: UiAlertProps) => {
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

  const dimClass = [style.dim, style['-active']].filter(Boolean).join(' ');
  const layerClass = [style.alert, style['-active'], className]
    .filter(Boolean)
    .join(' ');

  return createPortal(
    <>
      <div
        className={dimClass}
        data-id={layerId}
        aria-hidden='true'
        onClick={onClose}
      />

      <div
        ref={layerRef}
        id={layerId}
        role='dialog'
        aria-modal='true'
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={layerClass}
      >
        <div className={style.container}>
          <div className={style.header}>
            <div className={`${style.inner} ${titleClassName}`}>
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
            {(cancelText || confirmText) && (
              <div className={style.fixer}>
                <div className='buttons -half'>
                  {cancelText && (
                    <UiButton
                      size='medium'
                      variant='default'
                      text={cancelText}
                      onClick={onClose}
                    />
                  )}
                  {confirmText && (
                    <UiButton
                      size='medium'
                      variant='outlined'
                      text={confirmText}
                      onClick={onConfirm ?? onClose}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>,
    document.body
  );
};
