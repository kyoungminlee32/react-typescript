export type TextTone = 'default' | 'bold' | 'point' | 'boldPoint' | 'underline';

export interface TextRun {
  text: string;
  tone?: TextTone;
}

export type CellContent =
  | { kind: 'text'; runs: TextRun[] }
  | { kind: 'lines'; lines: TextRun[][] }
  | {
      kind: 'retention';
      highlight: string;
      description: string;
      reference: string;
    };

export interface AgreementRow {
  label: string | string[];
  content: CellContent;
  thClassName?: string;
  tdClassName?: string;
}

export interface AgreementSection {
  id: string;
  titleLines: string[];
  titleClassName?: string;
  recipient?: string;
  recipientSuffix?: string;
  recipientClassName?: string;
  leadParagraph: string;
  leadClassName?: string;
  tableCaption: string;
  rows: AgreementRow[];
  footerParagraph?: string;
  footerClassName?: string;
  divider?: boolean;
  sectionClassName?: string;
}

export interface ThirdPartyAgreementData {
  id: string;
  agreeLabel: string;
  titleLines: string[];
  recipient: string;
  recipientSuffix: string;
  leadParagraph: string;
  summaryCaption: string;
  summaryRows: AgreementRow[];
  itemsHeading: string;
  itemsCaption: string;
  itemRows: AgreementRow[];
  sections?: AgreementSection[];
}
