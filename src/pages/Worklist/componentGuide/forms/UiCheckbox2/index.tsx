import React, { useEffect, useId, useState } from 'react';
import { UiCheckbox } from '../../forms/UiCheckbox';
import style from './style.module.css';

export interface CheckOption {
  value: string;
  label: string;
}

export interface UiCheckboxProps {
  id: string;
  name: string;
  title?: string;
  titleInfo?: string;
  label?: string;
  text?: string;
  options?: CheckOption[];
  children?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onToggle?: (nextOpen: boolean) => void;
  className?: string;
  marker?: boolean;
  hasMarker?: boolean;
  panel?: boolean;
}

export const UiCheckbox2 = ({
  id,
  name,
  title,
  titleInfo,
  label,
  text,
  options = [],
  children,
  defaultOpen = false,
  open,
  onToggle,
  className = '',
  marker,
  hasMarker,
  panel = false,
}: UiCheckboxProps) => {
  const panelId = useId();
  const idPrefix = `${name}-${useId().replace(/:/g, '')}`;

  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [allChecked, setAllChecked] = useState(false);
  const [agreements, setAgreements] = useState<Record<string, boolean>>({});

  const isOpen = open ?? internalOpen;

  useEffect(() => {
    setInternalOpen(defaultOpen);
  }, [defaultOpen]);

  const handleToggle = () => {
    const nextOpen = !isOpen;
    if (open === undefined) {
      setInternalOpen(nextOpen);
    }
    onToggle?.(nextOpen);
  };

  const handleAllChange = (checked: boolean) => {
    setAllChecked(checked);
    const updated: Record<string, boolean> = {};
    options.forEach((opt) => {
      updated[opt.value] = checked;
    });
    setAgreements(updated);
  };

  const handleIndividualChange = (key: string) => (checked: boolean) => {
    const updated = { ...agreements, [key]: checked };
    setAgreements(updated);

    const allValues = options.map((opt) => !!updated[opt.value]);
    const isAllTrue = allValues.length > 0 && allValues.every(Boolean);
    setAllChecked(isAllTrue);
  };

  const customClass = className
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => style[token] ?? token)
    .join(' ');

  const containerClass = [
    style.agree,
    style.notice,
    customClass,
    isOpen ? style['-active'] : '',
  ]
    .filter(Boolean)
    .join(' ');

  const shouldRenderPanel = panel || Boolean(children) || Boolean(text);

  return (
    <div className={containerClass} data-role={hasMarker ? 'fold' : undefined}>
      {!titleInfo && (
        <div className={style.title}>
          <UiCheckbox
            id={id}
            checked={allChecked}
            onChange={handleAllChange}
            label={label ?? title}
            className='checkbox -sm total'
          />
          {marker && (
            <button
              type='button'
              className={style.marker}
              data-role='marker'
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={handleToggle}
            >
              <span className='hide'>
                {isOpen
                  ? `${label ?? title ?? '약관'} 접기`
                  : `${label ?? title ?? '약관'} 펼치기`}
              </span>
            </button>
          )}
        </div>
      )}

      {shouldRenderPanel && (
        <div
          id={panelId}
          className={style.panel}
          data-role={hasMarker ? 'hidden' : undefined}
          aria-hidden={!isOpen}
        >
          <div className={style.panelInner}>
            {options.length > 0 ? (
              titleInfo ? (
                <div className={style.checkboxeWrap}>
                  <p className={style.label} id='box-checkgroup'>
                    {titleInfo}
                  </p>
                  <div className={style.checkboxes}>
                    <UiCheckbox
                      id={`${idPrefix}-all`}
                      checked={allChecked}
                      onChange={handleAllChange}
                      label={label}
                      className={`-sm ${style.checkbox}`}
                    />
                    {options.map((option) => {
                      const optionId = `${idPrefix}-${option.value}`;

                      return (
                        <UiCheckbox
                          key={option.value}
                          id={optionId}
                          checked={!!agreements[option.value]}
                          onChange={handleIndividualChange(option.value)}
                          label={option.label}
                          className={`-sm ${style.checkbox}`}
                          more={false}
                        />
                      );
                    })}
                  </div>
                </div>
              ) : (
                options.map((option) => {
                  const optionId = `${idPrefix}-${option.value}`;

                  return (
                    <UiCheckbox
                      key={option.value}
                      id={optionId}
                      checked={!!agreements[option.value]}
                      onChange={handleIndividualChange(option.value)}
                      label={option.label}
                      className='checkbox -sm'
                      more={true}
                    />
                  );
                })
              )
            ) : null}

            {text && (
              <div
                className={style.panelContent}
                dangerouslySetInnerHTML={{ __html: text }}
              />
            )}

            {children}
          </div>
        </div>
      )}
    </div>
  );
};
