import React, { useEffect, useState } from 'react';
import style from './style.module.css'; // 기존 스타일 경로에 맞게 수정해주세요

export const ThemeUtils = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }

    return () => {
      document.body.classList.remove('dark-mode');
    };
  }, [isDark]);

  const toggleDarkMode = () => {
    setIsDark((prev) => !prev);
  };

  const [colorIndex, setColorIndex] = useState(1);

  useEffect(() => {
    document.body.id = `colour${colorIndex}`;

    return () => {
      document.body.removeAttribute('id');
    };
  }, [colorIndex]);

  const handlePointColor = () => {
    setColorIndex((prev) => (prev >= 8 ? 1 : prev + 1));
  };

  return (
    <div className={style.gh__utils}>
      <button
        type='button'
        data-color={colorIndex}
        className={`${style.gh__util} ${style['-point']}`}
        onClick={handlePointColor}
      >
        <span>포인트컬러</span>
      </button>
      <button
        type='button'
        className={`${style.gh__util} ${style['-dark']} ${isDark ? style['-active'] : ''}`}
        onClick={toggleDarkMode}
      >
        <span>다크모드</span>
      </button>
    </div>
  );
};
