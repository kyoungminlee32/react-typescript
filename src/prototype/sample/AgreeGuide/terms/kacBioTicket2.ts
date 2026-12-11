import type { AgreementSection, ThirdPartyAgreementData } from './types';

const bioTicketSections2: AgreementSection[] = [
  {
    id: 'personal-info-third-party-2',
    titleLines: ['서비스 제공을 위한 개인정보 제3자 제공 동의'],
    recipient: '한국공항공사',
    recipientSuffix: '귀중',
    recipientClassName: 'h5 mt-40',
    leadParagraph:
      '한국공항공사는 바이오항공권 서비스 제공을 위해 항공보안법 제15조 등에 따라 항공기에 탑승하는 사람의 본인 일치 여부 확인 등을 위하여 수집한 승객의 운송정보를 아래와 같이 제3자에게 제공하는 것에 대해 동의합니다.',
    tableCaption: '제공에 관한 사항',
    rows: [
      {
        label: '제공받는 자',
        thClassName: 'center',
        content: {
          kind: 'text',
          runs: [{ text: '금융결제원, 농협은행' }],
        },
      },
      {
        label: '제공 목적',
        thClassName: 'center',
        content: {
          kind: 'text',
          runs: [{ text: '바이오항공권 서비스 제공' }],
        },
      },
      {
        label: '제공 항목',
        thClassName: 'center',
        content: {
          kind: 'text',
          runs: [
            { text: '(개인정보) 성명, 생년월일, 휴대전화번호, 탑승권 정보' },
          ],
        },
      },
      {
        label: '보유 및 이용기간',
        thClassName: 'center',
        content: {
          kind: 'text',
          runs: [{ text: '서비스 해지 신청 시까지', tone: 'boldPoint' }],
        },
      },
    ],
    footerParagraph:
      '고객은 개인정보의 제3자 제공에 대한 동의를 거부할 권리가 있으며, 동의를 거부할 경우 받는 별도의 불이익은 없습니다. 단, 바이오항공권 이용이 불가능하거나, 서비스 이용 목적에 따른 서비스 제공에 제한이 따르게 됩니다.',
    footerClassName: 'p mt-25',
  },
];

export const kacBioTicket2: ThirdPartyAgreementData[] = [
  {
    id: 'kac-bio-ticket-agreement-2',
    agreeLabel: '바이오항공권 서비스 개인정보 제3자 제공 동의',
    titleLines: ['서비스 제공을 위한 개인정보 제3자 제공 동의'],
    recipient: '한국공항공사',
    recipientSuffix: '귀중',
    leadParagraph: bioTicketSections2[0].leadParagraph,
    summaryCaption: bioTicketSections2[0].tableCaption,
    summaryRows: bioTicketSections2[0].rows,
    itemsHeading: '개인정보 제3자 제공 동의',
    itemsCaption: bioTicketSections2[0].tableCaption,
    itemRows: bioTicketSections2[0].rows,
    sections: bioTicketSections2,
  },
];

export const KAC_BIO_TICKET_AGREEMENT_2 = kacBioTicket2[0];
