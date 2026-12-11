import React from 'react';
import { Link } from 'react-router-dom';
import styles from './worklist_asis.module.css';

interface WorklistRow {
  depth2: string;
  depth3: string;
  depth4: string;
  depth5: string;
  pageName: string;
  screenId: string;
  path: string;
  writer: string;
  rdate: string;
  mdate: string;
  etc: string;
}

const COLUMNS = [
  { key: 'num', label: 'No', width: '4%' },
  { key: 'depth2', label: 'Level2', width: '12%' },
  { key: 'depth3', label: 'Level3', width: '12%' },
  { key: 'depth4', label: 'depth4', width: '12%' },
  { key: 'depth5', label: 'depth5', width: '12%' },
  { key: 'PageName', label: 'PageName', width: '6%' },
  { key: 'id', label: '화면ID', width: '6%' },
  { key: 'path', label: 'path', width: '10%' },
  { key: 'writer', label: '작업자', width: '6%' },
  { key: 'rdate', label: '완료일', width: '6%' },
  { key: 'mdate', label: '수정일', width: '6%' },
  { key: 'etc', label: '비고', width: 'auto' },
] as const;

const LAYOUT_LIST: WorklistRow[] = [
  {
    depth2: 'Layout',
    depth3: '',
    depth4: '',
    depth5: '',
    pageName: '',
    screenId: '',
    path: '',
    writer: '홍길동',
    rdate: '-',
    mdate: '',
    etc: '',
  },
  {
    depth2: '',
    depth3: '',
    depth4: '',
    depth5: '',
    pageName: '',
    screenId: '',
    path: '',
    writer: '홍길동',
    rdate: '2050-09-01',
    mdate: '',
    etc: '',
  },
];

const NOMADE_LIST: WorklistRow[] = [
  {
    depth2: 'nomade',
    depth3: '',
    depth4: '',
    depth5: '',
    pageName: 'pageLayout',
    screenId: '',
    path: '/pages/Nomade/Pages/PageLayout',
    writer: '홍길동',
    rdate: '-',
    mdate: '',
    etc: '',
  },
  {
    depth2: '',
    depth3: '',
    depth4: '',
    depth5: '',
    pageName: '',
    screenId: '',
    path: '',
    writer: '홍길동',
    rdate: '2050-09-01',
    mdate: '',
    etc: '',
  },
];

const Worklist_asis = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderRows = (rows: WorklistRow[]) =>
    rows.map((item, index) => (
      <tr key={`${item.pageName}-${item.rdate}-${index}`}>
        <td className={styles.num}>{index + 1}</td>
        <td className={styles.depth2}>{item.depth2}</td>
        <td className={styles.depth3}>{item.depth3}</td>
        <td className={styles.depth4}>{item.depth4}</td>
        <td className={styles.depth5}>{item.depth5}</td>
        <td className={styles.PageName}>{item.pageName}</td>
        <td className={styles.id}>{item.screenId}</td>
        <td className={styles.path}>
          {item.path ? (
            <Link to={item.path} target='_blank'>
              {item.pageName || item.path}
            </Link>
          ) : null}
        </td>
        <td className={styles.writer}>{item.writer}</td>
        <td className={styles.rdate}>{item.rdate}</td>
        <td className={styles.mdate}>{item.mdate}</td>
        <td className={styles.etc}>{item.etc}</td>
      </tr>
    ));

  return (
    <div id='wrap' className={styles.wrap}>
      <h1>
        REACT <small />
      </h1>

      <div className={styles.header}>
        <div className={styles.tab_nav}>
          <h2>IA.</h2>
          <ul>
            <li>
              <Link to='#menu0' onClick={(e) => handleScroll(e, 'menu0')}>
                Layout Page
              </Link>
            </li>
            <li>
              <Link to='#menu1' onClick={(e) => handleScroll(e, 'menu1')}>
                공통
              </Link>
            </li>
            <li>
              <Link to='#menu2' onClick={(e) => handleScroll(e, 'menu2')}>
                nomade
              </Link>
            </li>
            <li>
              <Link to='#all'>전체</Link>
            </li>
            <li>
              <Link to='/pages/Worklist/GuideList' target='_blank'>
                GuideList
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.info_section}>
          <div className={styles.info_box}>
            <h2>Publishing info.</h2>
            <table>
              <caption>작업 리스트</caption>
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '110px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '200px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th scope='row'>Encoding</th>
                  <td>UTF-8</td>
                  <th scope='row'>DTD</th>
                  <td>HTML5</td>
                </tr>
                <tr>
                  <th scope='row'>Cross Browsing</th>
                  <td colSpan={3}>IE10, Chrome, Android 4.5</td>
                </tr>
                <tr>
                  <th scope='row'>History</th>
                  <td colSpan={3}>
                    <textarea className={styles.history_area} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div id='content' className={styles.content}>
        <div className={styles.tab_contents_wrap} id='menu0'>
          <h3>Layout Page</h3>
          <table className={styles.table} style={{ width: '100%' }}>
            <caption>작업 리스트</caption>
            <colgroup>
              {COLUMNS.map((col) => (
                <col
                  key={col.key}
                  className={styles[col.key] ?? col.key}
                  style={{ width: col.width }}
                />
              ))}
            </colgroup>
            <thead>
              <tr>
                {COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    scope='col'
                    className={styles[col.key] ?? col.key}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>{renderRows(LAYOUT_LIST)}</tbody>
          </table>
        </div>

        <div className={styles.tab_contents_wrap} id='menu1'>
          <h3>공통</h3>
          <table className={styles.table} style={{ width: '100%' }}>
            <caption>작업 리스트</caption>
            <colgroup>
              {COLUMNS.map((col) => (
                <col
                  key={col.key}
                  className={styles[col.key] ?? col.key}
                  style={{ width: col.width }}
                />
              ))}
            </colgroup>
            <thead>
              <tr>
                {COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    scope='col'
                    className={styles[col.key] ?? col.key}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.num}>2</td>
                <td className={styles.depth2} />
                <td className={styles.depth3} />
                <td className={styles.depth4} />
                <td className={styles.depth5} />
                <td className={styles.PageName} />
                <td className={styles.id} />
                <td className={styles.path}>
                  <Link to='/prototype/A-type/html/A-type' target='_blank'>
                    A타입인터렉션 샘플
                  </Link>
                </td>
                <td className={styles.writer} />
                <td className={styles.rdate}>-</td>
                <td className={styles.mdate} />
                <td className={styles.etc} />
              </tr>
              <tr>
                <td className={styles.num}>3</td>
                <td className={styles.depth2} />
                <td className={styles.depth3} />
                <td className={styles.depth4} />
                <td className={styles.depth5} />
                <td className={styles.PageName} />
                <td className={styles.id} />
                <td className={styles.path}>
                  <Link to='/prototype/A-type/html/A-type-2' target='_blank'>
                    A타입인터렉션 샘플2
                  </Link>
                </td>
                <td className={styles.writer} />
                <td className={styles.rdate}>-</td>
                <td className={styles.mdate} />
                <td className={styles.etc} />
              </tr>
              <tr>
                <td className={styles.num}>4</td>
                <td className={styles.depth2} />
                <td className={styles.depth3} />
                <td className={styles.depth4} />
                <td className={styles.depth5} />
                <td className={styles.PageName} />
                <td className={styles.id} />
                <td className={styles.path}>
                  <Link to='/prototype/B-type/html/B-type' target='_blank'>
                    B타입인터렉션 샘플
                  </Link>
                </td>
                <td className={styles.writer} />
                <td className={styles.rdate}>-</td>
                <td className={styles.mdate} />
                <td className={styles.etc} />
              </tr>
              <tr>
                <td className={styles.num}>5</td>
                <td className={styles.depth2}>새로고침</td>
                <td className={styles.depth3} />
                <td className={styles.depth4} />
                <td className={styles.depth5} />
                <td className={styles.PageName} />
                <td className={styles.id} />
                <td className={styles.path}>
                  <Link to='../common/Refresh.html' target='_blank'>
                    common/Refresh
                  </Link>
                </td>
                <td className={styles.writer} />
                <td className={styles.rdate}>-</td>
                <td className={styles.mdate} />
                <td className={styles.etc} />
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.tab_contents_wrap} id='menu2'>
          <h3>nomade</h3>
          <table className={styles.table} style={{ width: '100%' }}>
            <caption>작업 리스트</caption>
            <colgroup>
              {COLUMNS.map((col) => (
                <col
                  key={col.key}
                  className={styles[col.key] ?? col.key}
                  style={{ width: col.width }}
                />
              ))}
            </colgroup>
            <thead>
              <tr>
                {COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    scope='col'
                    className={styles[col.key] ?? col.key}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>{renderRows(NOMADE_LIST)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Worklist_asis;
