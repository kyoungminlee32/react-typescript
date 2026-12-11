import React from 'react';
import type {
  AgreementSection,
  CellContent,
  TextRun,
  ThirdPartyAgreementData,
} from './types';

export interface TermsAgreementContentProps {
  data: ThirdPartyAgreementData;
  className?: string;
}

const renderRuns = (runs: TextRun[]) =>
  runs.map((run, idx) => {
    const toneClass =
      run.tone === 'bold'
        ? 'bold'
        : run.tone === 'point'
          ? 'point'
          : run.tone === 'boldPoint'
            ? 'bold point'
            : run.tone === 'underline'
              ? 'bold underline'
              : '';

    return toneClass ? (
      <span key={idx} className={toneClass}>
        {run.text}
      </span>
    ) : (
      <React.Fragment key={idx}>{run.text}</React.Fragment>
    );
  });

const renderCellContent = (content: CellContent) => {
  if (content.kind === 'text') {
    return renderRuns(content.runs);
  }

  if (content.kind === 'lines') {
    return content.lines.map((lineRuns, lineIdx) => (
      <React.Fragment key={lineIdx}>
        {lineIdx > 0 && <br />}
        {renderRuns(lineRuns)}
      </React.Fragment>
    ));
  }

  return (
    <>
      {content.highlight && (
        <span className='bold point'>{content.highlight}</span>
      )}
      {content.description && <p className='p'>{content.description}</p>}
      {content.reference && <p className='ref'>{content.reference}</p>}
    </>
  );
};

const renderLabel = (label: string | string[]) =>
  Array.isArray(label)
    ? label.map((part, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && <br />}
          {part}
        </React.Fragment>
      ))
    : label;

const renderSection = (section: AgreementSection) => (
  <div
    key={section.id}
    className={['content', section.sectionClassName].filter(Boolean).join(' ')}
  >
    {section.divider && <hr className='hr' aria-hidden='true' tabIndex={-1} />}

    <h2 className={section.titleClassName ?? 'h3'}>
      {section.titleLines.map((line, index) => (
        <React.Fragment key={`${section.id}-title-${index}`}>
          {index > 0 && <br />}
          {line}
        </React.Fragment>
      ))}
    </h2>

    {section.recipient && (
      <h4 className={section.recipientClassName ?? 'h5 mt-40'}>
        {section.recipient}{' '}
        {section.recipientSuffix && (
          <span className='fs-13'>{section.recipientSuffix}</span>
        )}
      </h4>
    )}

    <p className={section.leadClassName ?? 'p'}>{section.leadParagraph}</p>

    <div className='table -x'>
      <table>
        <caption>
          <span className='hide'>{section.tableCaption}</span>
        </caption>
        <colgroup>
          <col style={{ width: '30%' }} />
          <col />
        </colgroup>
        <tbody>
          {section.rows.map((row, index) => (
            <tr key={index}>
              <th scope='row' className={row.thClassName}>
                {renderLabel(row.label)}
              </th>
              <td className={row.tdClassName}>
                {renderCellContent(row.content)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {section.footerParagraph && (
      <p className={section.footerClassName ?? 'p mt-25'}>
        {section.footerParagraph}
      </p>
    )}
  </div>
);

export const TermsAgreementContent = ({
  data,
  className = '',
}: TermsAgreementContentProps) => {
  return (
    <div className={['agreement-doc', className].filter(Boolean).join(' ')}>
      {data.sections && data.sections.length > 0 ? (
        <div className='contents'>{data.sections.map(renderSection)}</div>
      ) : (
        <>
          <h2 className='h3'>
            {data.titleLines.map((line, index) => (
              <React.Fragment key={`${index}-${line}`}>
                {index > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </h2>

          <h3 className='h4'>
            {data.recipient}{' '}
            <span className='fs-15'>{data.recipientSuffix}</span>
          </h3>

          <p className='p'>{data.leadParagraph}</p>

          <div className='table -x'>
            <table>
              <caption>
                <span className='hide'>{data.summaryCaption}</span>
              </caption>
              <colgroup>
                <col style={{ width: '30%' }} />
                <col />
              </colgroup>
              <tbody>
                {data.summaryRows.map((row, index) => (
                  <tr key={index}>
                    <th scope='row' className={row.thClassName}>
                      {renderLabel(row.label)}
                    </th>
                    <td className={row.tdClassName}>
                      {renderCellContent(row.content)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4 className='h5'>{data.itemsHeading}</h4>

          <div className='table -x'>
            <table>
              <caption>
                <span className='hide'>{data.itemsCaption}</span>
              </caption>
              <colgroup>
                <col style={{ width: '30%' }} />
                <col />
              </colgroup>
              <tbody>
                {data.itemRows.map((row, index) => (
                  <tr key={index}>
                    <th scope='row' className={row.thClassName}>
                      {renderLabel(row.label)}
                    </th>
                    <td className={row.tdClassName}>
                      {renderCellContent(row.content)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
