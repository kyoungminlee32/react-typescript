export interface AgreeSubItem {
  id: string;
  label: string;
}

export const SUB_CHECK_ITEMS1: AgreeSubItem[] = [
  {
    id: 'subCheck1',
    label: '전화',
  },
  {
    id: 'subCheck2',
    label: '우편물',
  },
  {
    id: 'subCheck3',
    label: '문자메시지',
  },
  {
    id: 'subCheck4',
    label: '이메일',
  },
];

export const INITIAL_CHECKBOXES: Record<string, boolean> = {
  subCheck1: false,
  subCheck2: false,
  subCheck3: false,
  subCheck4: false,
  subCheck5: false,
};
