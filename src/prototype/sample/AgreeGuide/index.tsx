import { useCallback, useMemo, useState } from 'react';
import { ThemeUtils } from '../../../pages/Worklist/componentGuide/common/ThemeUtils';
import { UiHeader } from '../../../pages/Worklist/componentGuide/common/UiHeader';
import { UiNotice } from '../../../pages/Worklist/componentGuide/common/UiNotice';
import { UiList } from '../../../pages/Worklist/componentGuide/lists/UiList';
import { UiTextPoint } from '../../../pages/Worklist/componentGuide/typography/UiTextPoint';
import { UiAgreeCheck } from '../../../pages/Worklist/componentGuide/forms/UiAgreeCheck';
import { UiBox } from '../../../pages/Worklist/componentGuide/common/UiBox';
import {
  AgreeSubItemData,
  UiAgreeSubList,
} from '../../../pages/Worklist/componentGuide/forms/UiAgreeSubList';
import { UiAgreeSlide } from '../../../pages/Worklist/componentGuide/forms/UiAgreeSlide';
import { NH_DIGITAL_BOX_AGREEMENT } from './terms/nhDigitalBox';
import { KAC_BIO_TICKET_AGREEMENT } from './terms/kacBioTicket';
import { KAC_BIO_TICKET_AGREEMENT_2 } from './terms/kacBioTicket2';
import type { ThirdPartyAgreementData } from './terms/types';
import { UiPopup } from './terms/PopupTemplete';
import { TermsAgreementContent } from './terms/TermsAgreementContent';
import { UiButton } from '../../../pages/Worklist/componentGuide/common/UiButton';
import {
  AgreeSubItem,
  INITIAL_CHECKBOXES,
  SUB_AGREE_ITEMS,
  SUB_AGREE_ITEMS2,
  SUB_AGREE_ITEMS3,
} from './guideData';

type PopupAgreementId = 'nh' | 'kac' | 'kac2';

interface PopupTargetConfig {
  popupId: PopupAgreementId;
  checkboxId?: string;
  data: ThirdPartyAgreementData;
}

const KEY_TO_POPUP_CONFIG: Record<string, PopupTargetConfig> = {
  Check1: {
    popupId: 'nh',
    checkboxId: 'Check1',
    data: NH_DIGITAL_BOX_AGREEMENT,
  },
  [NH_DIGITAL_BOX_AGREEMENT.id]: {
    popupId: 'nh',
    checkboxId: 'Check1',
    data: NH_DIGITAL_BOX_AGREEMENT,
  },
  subCheckbox5: {
    popupId: 'kac',
    checkboxId: 'subCheckbox5',
    data: KAC_BIO_TICKET_AGREEMENT,
  },
  [KAC_BIO_TICKET_AGREEMENT.id]: {
    popupId: 'kac',
    checkboxId: 'subCheckbox5',
    data: KAC_BIO_TICKET_AGREEMENT,
  },
  subCheckbox6: {
    popupId: 'kac2',
    checkboxId: 'subCheckbox6',
    data: KAC_BIO_TICKET_AGREEMENT_2,
  },
  [KAC_BIO_TICKET_AGREEMENT_2.id]: {
    popupId: 'kac2',
    checkboxId: 'subCheckbox6',
    data: KAC_BIO_TICKET_AGREEMENT_2,
  },
};

const POPUP_TRIGGER_IDS = new Set(['subCheckbox5', 'subCheckbox6']);

export const AgreeGuide = () => {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [checkboxes, setCheckboxes] =
    useState<Record<string, boolean>>(INITIAL_CHECKBOXES);

  const activeConfig = useMemo(
    () => (activeKey ? KEY_TO_POPUP_CONFIG[activeKey] : undefined),
    [activeKey]
  );

  const handleOpenByKey = useCallback((keyOrId: string) => {
    if (KEY_TO_POPUP_CONFIG[keyOrId]) {
      setActiveKey(keyOrId);
    }
  }, []);

  // const handleOpenSubItemMore = useCallback(
  //   (item: AgreeSubItemData) => {
  //     if (!POPUP_TRIGGER_IDS.has(item.id)) return;
  //     handleOpenByKey(item.id);
  //   },
  //   [handleOpenByKey]
  // );
  const handleOpenSubItemMore = useCallback(
    (item: AgreeSubItemData) => {
      console.log('더보기 클릭 item:', item);
      handleOpenByKey(item.id);
    },
    [handleOpenByKey]
  );

  const handleClose = useCallback(() => {
    setActiveKey(null);
  }, []);

  const handleConfirm = useCallback(() => {
    if (activeConfig?.checkboxId) {
      setCheckboxes((prev) => ({
        ...prev,
        [activeConfig.checkboxId!]: true,
      }));
    }
    setActiveKey(null);
  }, [activeConfig]);

  const isGroupAllChecked = useCallback(
    (items: AgreeSubItem[]) =>
      items.length > 0 && items.every((item) => Boolean(checkboxes[item.id])),
    [checkboxes]
  );

  const handleCheckboxChange = useCallback((id: string, isChecked: boolean) => {
    setCheckboxes((prev) => ({
      ...prev,
      [id]: isChecked,
    }));
  }, []);

  const handleGroupAllChange = useCallback(
    (items: AgreeSubItem[]) => (isChecked: boolean) => {
      setCheckboxes((prev) => {
        const next = { ...prev };
        items.forEach((item) => {
          next[item.id] = isChecked;
        });
        return next;
      });
    },
    []
  );

  return (
    <>
      <div className='page'>
        <ThemeUtils />
        <div className='container'>
          <UiHeader title='Header Title' showBack={true} />
          <div className='contents'>
            <div className='content'>
              <UiAgreeCheck
                id='Check1'
                checked={Boolean(checkboxes.Check1)}
                onChange={(nextChecked) =>
                  handleCheckboxChange('Check1', nextChecked)
                }
                label={NH_DIGITAL_BOX_AGREEMENT.agreeLabel}
                className='-sm'
                more={true}
                onMoreClick={() => handleOpenByKey('Check1')}
              />

              <UiAgreeCheck
                id='totalCheck'
                label='필수 전체 동의1'
                className='-sm -active'
                checked={isGroupAllChecked(SUB_AGREE_ITEMS)}
                onChange={handleGroupAllChange(SUB_AGREE_ITEMS)}
              >
                <UiAgreeSubList
                  items={SUB_AGREE_ITEMS}
                  values={checkboxes}
                  onItemChange={handleCheckboxChange}
                  more={false}
                />
              </UiAgreeCheck>

              <UiAgreeCheck
                id='totalCheck2'
                label='필수 전체 동의2'
                className='-sm -active'
                checked={isGroupAllChecked(SUB_AGREE_ITEMS2)}
                onChange={handleGroupAllChange(SUB_AGREE_ITEMS2)}
              >
                <UiAgreeSubList
                  items={SUB_AGREE_ITEMS2}
                  values={checkboxes}
                  onItemChange={handleCheckboxChange}
                  more={false}
                />
              </UiAgreeCheck>

              <UiAgreeSlide
                id='totalCheck3'
                label='필수 전체 동의3'
                defaultOpen={true}
                checked={isGroupAllChecked(SUB_AGREE_ITEMS3)}
                onChange={handleGroupAllChange(SUB_AGREE_ITEMS3)}
              >
                <UiAgreeSubList
                  items={SUB_AGREE_ITEMS3}
                  values={checkboxes}
                  onItemChange={handleCheckboxChange}
                  more={true}
                  onMoreClick={handleOpenSubItemMore}
                />
              </UiAgreeSlide>

              <UiAgreeSlide
                id='slideCheck1'
                label='약관 동의'
                defaultOpen={true}
              >
                <UiAgreeSubList items={[]} text='약관동의1' />
              </UiAgreeSlide>

              <UiAgreeSlide
                id='slide1'
                label='제목'
                showCheckbox={false}
                defaultOpen={true}
              >
                <UiAgreeSubList items={[]} text='내용' />
              </UiAgreeSlide>

              <UiBox
                id='all-check'
                title='타이틀'
                titleClassName='h5'
                className='line-box mt-16'
              />

              <UiTextPoint
                segments={[
                  [
                    {
                      text: '모든 동의사항을 읽고 충분히 이해하였으며 이에 동의 합니다.',
                    },
                  ],
                ]}
                isCenter={true}
              />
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

            <div className='fixer'>
              <div className='buttons'>
                <UiButton size='large' variant='default' text='취소' />
                <UiButton size='large' variant='contained' text='확인' />
              </div>
            </div>
          </div>
        </div>
      </div>

      <UiPopup
        open={activeConfig?.popupId === 'nh'}
        onClose={handleClose}
        onConfirm={handleConfirm}
        title='개인정보 제3자 제공 동의'
        confirmText='확인 및 동의'
      >
        <TermsAgreementContent data={NH_DIGITAL_BOX_AGREEMENT} />
      </UiPopup>

      <UiPopup
        open={activeConfig?.popupId === 'kac'}
        onClose={handleClose}
        onConfirm={handleConfirm}
        title='전체동의서'
        confirmText='확인 및 동의'
      >
        <TermsAgreementContent data={KAC_BIO_TICKET_AGREEMENT} />
      </UiPopup>

      <UiPopup
        open={activeConfig?.popupId === 'kac2'}
        onClose={handleClose}
        onConfirm={handleConfirm}
        title='전체동의서'
        confirmText='확인 및 동의'
      >
        <TermsAgreementContent data={KAC_BIO_TICKET_AGREEMENT_2} />
      </UiPopup>
    </>
  );
};
