import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { UiButton } from '../../common/UiButton';
import style from './style.module.css';

interface UiLayerProps {
  open: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title?: string;
  children?: React.ReactNode;
  cancelText?: string;
  confirmText?: string;
  id?: string;
  className?: string;
  closeOnEsc?: boolean;
}

const ANIMATION_DURATION = 400; // CSS transition 0.4s와 일치

export const UiLayer = ({
  open,
  onClose,
  onConfirm,
  title,
  children,
  cancelText = '',
  confirmText = '',
  id,
  className,
  closeOnEsc = true,
}: UiLayerProps) => {
  const generatedId = useId();
  const layerId = id ?? generatedId;
  const titleId = `${layerId}-title`;
  const layerRef = useRef<HTMLDivElement>(null);
  const prevFocusedRef = useRef<HTMLElement | null>(null);

  const [isMounted, setIsMounted] = useState(open);
  const [isEntered, setIsEntered] = useState(false);

  // 열기/닫기 애니메이션 상태 제어
  useEffect(() => {
    let rafId: number | undefined;
    let timerId: number | undefined;

    if (open) {
      setIsMounted(true);
      rafId = requestAnimationFrame(() => {
        rafId = requestAnimationFrame(() => {
          setIsEntered(true);
        });
      });
    } else {
      setIsEntered(false);
      timerId = window.setTimeout(() => {
        setIsMounted(false);
      }, ANIMATION_DURATION);
    }

    return () => {
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [open]);

  // ESC 키 및 스크롤 잠금/포커스 복원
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

  if (!isMounted) return null;

  const activeClass = isEntered ? style['-active'] : '';
  const dimClass = [style.dim, activeClass].filter(Boolean).join(' ');
  const layerClass = [style.layer, activeClass, className]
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
            <div className={style.inner}>
              {title && (
                <h1 id={titleId} className={style.title}>
                  {title}
                </h1>
              )}
            </div>
          </div>

          <div className={style.contents}>
            <div className='content'>{children}</div>
            {(cancelText || confirmText) && (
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
            )}
          </div>
        </div>
      </div>
    </>,
    document.body
  );
};
