import type { ThirdPartyAgreementData } from './types';

export const nhDigitalBox: ThirdPartyAgreementData[] = [
  {
    id: 'nh-digital-third-party',
    agreeLabel:
      '개인(신용)정보 제3자 제공 동의서 (NH디지털박스 및 콘텐츠 서비스)',
    titleLines: [
      '개인(신용)정보 제3자 제공 동의서',
      '(NH디지털박스 및 콘텐츠 서비스)',
    ],
    recipient: '농협은행 주식회사',
    recipientSuffix: '귀중',
    leadParagraph:
      '귀 행과의 (금융)거래와 관련하여 귀 행이 본인의 개인(신용)정보를 제3자에게 제공하고자 하는 경우에는「신용정보의 이용 및 보호에 관한 법률」, 「개인정보보호법」등 관계 법령에 따라 본인의 동의가 필요합니다.',
    summaryCaption: '수집 이용에 관한 사항',
    summaryRows: [
      {
        label: '제공받는 자',
        content: {
          kind: 'text',
          runs: [{ text: '￭ 주식회사 엘지씨엔에스' }],
        },
      },
      {
        label: '제공받는자의 이용목적',
        content: {
          kind: 'lines',
          lines: [
            [{ text: '￭ 디지털자산 전자지갑 생성·이용', tone: 'boldPoint' }],
            [{ text: '￭ 디지털자산 콘텐츠 서비스 이용', tone: 'boldPoint' }],
          ],
        },
      },
      {
        label: ['보유 및', '이용기간'],
        content: {
          kind: 'retention',
          highlight: '￭ 서비스 종료일로부터 1년까지 보유',
          description:
            '위 보유 기간에서의 서비스 종료일이란 “서비스가 종료된 날”, “서비스를 해지 또는 탈퇴한 날“을 말합니다.',
          reference:
            '서비스 종료일 후에는 이용 목적과 관련된 분쟁 해결, 민원처리, 법령상 의무이행을 위한 목적으로만 보유·이용됩니다.',
        },
      },
      {
        label: ['거부 권리 및', '불이익'],
        content: {
          kind: 'text',
          runs: [
            {
              text: '귀하는 동의를 거부하실 수 있습니다. 다만, 위 개인(신용)정보 제공에 관한 동의는 “',
            },
            { text: 'NH디지털박스 서비스', tone: 'bold' },
            {
              text: ' 계약의 체결 및 이행을 위한” 필수적 사항이므로, 위 사항에 동의하셔야만 서비스 이용 및 유지가 가능합니다.',
            },
          ],
        },
      },
    ],
    itemsHeading: '제공 항목',
    itemsCaption: '제공 항목',
    itemRows: [
      {
        label: '개인(신용)정보',
        content: { kind: 'text', runs: [] },
      },
      {
        label: '└일반개인정보',
        content: { kind: 'text', runs: [{ text: 'CI값' }] },
        thClassName: 'bt-none',
        tdClassName: 'bt-none',
      },
      {
        label: '',
        content: {
          kind: 'text',
          runs: [
            { text: '위 개인(신용)정보 ' },
            { text: '제공', tone: 'underline' },
            { text: '에 동의합니다.' },
          ],
        },
        thClassName: 'bt-none',
      },
    ],
  },
];

export const NH_DIGITAL_BOX_AGREEMENT = nhDigitalBox[0];
