import { useState } from 'react';
import { ThemeUtils } from '../../../pages/Worklist/componentGuide/common/ThemeUtils';
import {
  UiDataList,
  DlEntry,
} from '../../../pages/Worklist/componentGuide/lists/UiDataList';
import { UiNotice } from '../../../pages/Worklist/componentGuide/common/UiNotice';
import { UiList } from '../../../pages/Worklist/componentGuide/lists/UiList';
import { UiTextPoint } from '../../../pages/Worklist/componentGuide/typography/UiTextPoint';
import { UiButton } from '../../../pages/Worklist/componentGuide/common/UiButton';
import style from './style.module.css';

const DEFAULT_ITEMS: DlEntry[] = [
  { id: 1, title: '제목', text: '내용' },
  { id: 2, title: '제목', text: '내용' },
  { id: 3, title: '제목', text: '내용' },
];

const MORE_ITEMS: DlEntry[] = [
  {
    id: 4,
    title: '제목',
    text: (
      <>
        텍스트 <span className='number'>1002157794403</span>
      </>
    ),
  },
  { id: 5, title: '제목', text: '텍스트' },
  {
    id: 6,
    title: '제목',
    text: <span className='number'>2019.08.03</span>,
  },
];

interface CompletePageGuideProps {
  defaultExpanded?: boolean;
}

export const CompletePageGuide = ({
  defaultExpanded = false,
}: CompletePageGuideProps) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const foldListClassNames = [style.dls, isExpanded ? style['-active'] : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className='page'>
      <ThemeUtils />
      <div className='container'>
        <div className='contents'>
          <div className='content'>
            <div className={`${style.messages} ${style['-success']}`}>
              <p className={style.message}>회원가입이 완료되었습니다.</p>
              <p className={style.desc}>
                올원뱅크는 다양한 방식으로
                <br />
                로그인 할 수 있습니다
              </p>
              <UiButton
                size='small'
                variant='outlined'
                text='로그인 방식 변경하기'
                layout='inline'
                className='mt-20'
              />
            </div>

            <div className={foldListClassNames} data-role='fold'>
              {/* 기본 노출 dl */}
              <UiDataList dlItems={DEFAULT_ITEMS} className='-lined' />

              {/* 더보기 클릭 시 추가되는 dl */}
              {MORE_ITEMS.length > 0 && (
                <div
                  className={style.foldContent}
                  data-role={isExpanded ? undefined : 'hidden'}
                  hidden={!isExpanded}
                >
                  <UiDataList dlItems={MORE_ITEMS} />
                </div>
              )}

              {MORE_ITEMS.length > 0 && (
                <button
                  type='button'
                  className={style.more}
                  data-role='marker'
                  aria-expanded={isExpanded}
                  onClick={() => setIsExpanded((prev) => !prev)}
                >
                  <span className='hide'>{isExpanded ? '접기' : '더보기'}</span>
                </button>
              )}
            </div>
          </div>

          <UiNotice title='알아두세요' defaultOpen={true}>
            <UiList
              type='ul'
              className='ul -bullet'
              items={['텍스트', '텍스트']}
            />
            <UiTextPoint
              segments={[
                [
                  {
                    text: '텍스트',
                  },
                ],
              ]}
            />
          </UiNotice>

          <div className='buttons'>
            <UiButton size='large' variant='default' text='취소' />
            <UiButton size='large' variant='contained' text='확인' />
          </div>
        </div>
      </div>
    </div>
  );
};
