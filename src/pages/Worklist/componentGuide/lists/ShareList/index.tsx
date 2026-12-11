import { useCallback, useState } from 'react';
import style from './style.module.css';

export type ShareChannel =
  'kakao' | 'share' | 'facebook' | 'twitter' | 'kakaostory' | 'clipboard';

export interface ShareItem {
  channel: ShareChannel;
  label: string;
  modifierClass: string;
  disabled?: boolean;
}

export interface ShareListProps {
  items: ShareItem[];
  onShare: (channel: ShareChannel) => void;
}

const resolveModuleClasses = (...classNames: Array<string | undefined>) => {
  return classNames
    .filter(Boolean)
    .flatMap((name) => name!.trim().split(/\s+/))
    .map((token) => style[token] ?? token)
    .join(' ');
};

export const ShareList = ({ items, onShare }: ShareListProps) => {
  if (!items.length) return null;

  const listClass = resolveModuleClasses('shares');

  return (
    <ul className={listClass}>
      {items.map((item) => {
        const buttonClass = resolveModuleClasses('share', item.modifierClass);

        return (
          <li key={item.channel}>
            <button
              type='button'
              className={buttonClass}
              disabled={item.disabled}
              onClick={() => onShare(item.channel)}
            >
              <span>{item.label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
};
