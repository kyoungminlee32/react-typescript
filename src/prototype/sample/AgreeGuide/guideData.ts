export interface AgreeSubItem {
  id: string;
  label: string;
}

export const SUB_AGREE_ITEMS: AgreeSubItem[] = [
  { id: 'subCheckbox1', label: '이용약관' },
  {
    id: 'subCheckbox2',
    label: '[선택약관] 동의 개별약관 타이틀',
  },
];

export const SUB_AGREE_ITEMS2: AgreeSubItem[] = [
  { id: 'subCheckbox3', label: '이용약관' },
  {
    id: 'subCheckbox4',
    label: '[선택약관] 동의 개별약관 타이틀 2줄 노출',
  },
];

export const SUB_AGREE_ITEMS3: AgreeSubItem[] = [
  { id: 'subCheckbox5', label: '이용약관222' },
  {
    id: 'subCheckbox6',
    label: '[선택약관] 동의 개별약관 타이틀 2줄 노출',
  },
];

export const INITIAL_CHECKBOXES: Record<string, boolean> = {
  subCheckbox1: false,
  subCheckbox2: false,
  subCheckbox3: false,
  subCheckbox4: false,
  subCheckbox5: false,
  subCheckbox6: false,
};
