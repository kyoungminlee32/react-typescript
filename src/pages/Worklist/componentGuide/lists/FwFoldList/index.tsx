import { useState } from 'react';
import { UiDataList } from '../../lists/UiDataList';
import { UiButton } from '../../common/UiButton';
import style from './style.module.css';

type ListItem = { title: string; text: string };

interface UiFoldListProps {
  button?: boolean;
  DataList?: boolean;
}

export const UiFoldList = ({
  button = true,
  DataList = true,
}: UiFoldListProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const foldListClassNames = [style.dls, isExpanded ? style['-active'] : '']
    .filter(Boolean)
    .join(' ');

  const DatalistItems = [
    {
      depositInfo: {
        title: '입금정보',
        text: (
          <>
            우리 <span className='number'>1002157794403</span>
          </>
        ),
      },
      bankName: { title: '기관명', text: '체크페이' },
      date: {
        title: '접수일자',
        text: <span className='number'>2019.08.03</span>,
      },
    },
    // 필요한 만큼 추가...
  ];

  return (
    <>
      <div className={foldListClassNames} data-role='fold'>
        {DataList && <UiDataList items={DatalistItems} className='dl -lined' />}

        <div
          className={style.foldContent}
          data-role={isExpanded ? undefined : 'hidden'}
        >
          <UiDataList
            items={DatalistItems}
            className='dl -lined fold-lined-item'
          />
          {button && (
            <UiButton
              size='medium'
              variant='default'
              layout='block'
              text='버튼'
              className='mb-20'
            />
          )}
        </div>
        <button
          type='button'
          className={style.more}
          data-role='marker'
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((pre) => !pre)}
        >
          <span className='hide'>더보기</span>
        </button>
      </div>
    </>
  );
};
