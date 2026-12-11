import { useCallback, useState } from 'react';
import { ThemeUtils } from '../../pages/Worklist/componentGuide/common/ThemeUtils';
import { UiAlert } from '../../pages/Worklist/componentGuide/common/UiAlert';
import {
  UiNestedList,
  type GuideListItem,
} from '../../pages/Worklist/componentGuide/lists/UiNestedList';
import { UiButton } from '../../pages/Worklist/componentGuide/common/UiButton';

const GUIDE_ITEMS: GuideListItem[] = [
  {
    content: <span className='bold'>상세 안내 목록</span>,
    subItems: ['상세 안내', '상세 안내'],
  },
  {
    content: (
      <>
        상세 <span className='bold'>안내</span> 목록
      </>
    ),
  },
];

export const AlertListGuide = () => {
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
        <UiAlert
          open={isOpen}
          onClose={handleClose}
          onConfirm={handleConfirm}
          title='안내'
          titleClassName='justify-start'
          confirmText='확인'
        >
          <UiNestedList items={GUIDE_ITEMS} />
        </UiAlert>
      )}
    </>
  );
};
