import { ThemeUtils } from '../../../pages/Worklist/componentGuide/common/ThemeUtils';
import { UiHeader } from '../../../pages/Worklist/componentGuide/common/UiHeader';
import { UiNotice } from '../../../pages/Worklist/componentGuide/common/UiNotice';
import { UiList } from '../../../pages/Worklist/componentGuide/lists/UiList';
import { UiTextPoint } from '../../../pages/Worklist/componentGuide/typography/UiTextPoint';
import { UiButton } from '../../../pages/Worklist/componentGuide/common/UiButton';

export const SubPageGuide = () => {
  console.log('test');
  return (
    <div className='page'>
      <ThemeUtils />
      <div className='container'>
        <UiHeader
          title='Header Title'
          showBack={true}
          // showHome={true}
          // showMenu={true}
          rightText='취소'
        />
        <div className='contents'>
          <div className='content'>컨텐츠 영역</div>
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
