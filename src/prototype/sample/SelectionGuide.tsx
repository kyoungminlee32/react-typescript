import { useCallback, useState } from 'react';
import { ThemeUtils } from '../../pages/Worklist/componentGuide/common/ThemeUtils';
import { UiLayer } from '../../pages/Worklist/componentGuide/common/UiLayer';
import { UiButton } from '../../pages/Worklist/componentGuide/common/UiButton';
import {
  SelectBottomSheet,
  SelectOption,
} from '../../pages/Worklist/componentGuide/common/SelectBottomSheet';

type OptionValue = '1' | '2' | '3' | '4';

const OPTIONS: SelectOption<OptionValue>[] = [
  { value: '1', label: '선택1', subText: '부가설명' },
  { value: '2', label: '선택2' },
  { value: '3', label: '선택3' },
  { value: '4', label: '선택4' },
];

export const SelectionGuide = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState<OptionValue | undefined>(
    '1'
  );

  const handleOpen = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleConfirm = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleSelect = useCallback((option: SelectOption<OptionValue>) => {
    setSelectedValue(option.value);
  }, []);

  const selectedLabel =
    OPTIONS.find((item) => item.value === selectedValue)?.label ??
    '선택해 주세요';

  return (
    <>
      <div className='page'>
        <UiButton
          layout='inline'
          size='small'
          variant='outlined'
          text={`레이어 열기 (${selectedLabel})`}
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
        >
          <SelectBottomSheet
            options={OPTIONS}
            selectedValue={selectedValue}
            onSelect={handleSelect}
            onClose={handleClose}
            isOpen={true}
          />
        </UiLayer>
      )}
    </>
  );
};
