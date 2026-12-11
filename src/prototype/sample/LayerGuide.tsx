import { useCallback, useState } from 'react';
import { ThemeUtils } from '../../pages/Worklist/componentGuide/common/ThemeUtils';
import { UiLayer } from '../../pages/Worklist/componentGuide/common/UiLayer';
import { UiButton } from '../../pages/Worklist/componentGuide/common/UiButton';

export const LayerGuide = () => {
  // 가이드 페이지 진입 시 기본으로 열려 있도록 true로 설정(닫힌 상태로 시작하려면 false)
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleConfirm = useCallback(() => {
    // 확인 버튼 클릭 시 처리할 로직이 있다면 여기에 추가
    setIsOpen(false);
  }, []);

  return (
    <>
      <div className='page'>
        <UiButton
          layout='inline'
          size='small'
          variant='outlined'
          text='레이어 열기'
          onClick={handleOpen}
        />
        <ThemeUtils />
      </div>
      {isOpen && (
        <UiLayer
          open={isOpen}
          onClose={handleClose}
          onConfirm={handleConfirm}
          title='타이틀'
          cancelText='취소'
          confirmText='확인'
        >
          <p className='p left'>내용</p>
        </UiLayer>
      )}
    </>
  );
};
