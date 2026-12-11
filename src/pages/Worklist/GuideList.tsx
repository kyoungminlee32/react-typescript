import { useState, useEffect } from 'react';

import { Link } from 'react-router-dom';
import { ThemeUtils } from './componentGuide/common/ThemeUtils';
import { UiH2Group } from './componentGuide/typography/UiH2Group';
import { UiTextPoint } from './componentGuide/typography/UiTextPoint';
import { UiButton } from './componentGuide/common/UiButton';
import { UiTextInputField } from './componentGuide/forms/UiTextInputField';
import { UiDateRangeField } from './componentGuide/forms/UiDateRangeField';
import { UiAddressField } from './componentGuide/forms/UiAddressField';
import { UiFieldMessage } from './componentGuide/forms/UiFieldMessage';
import { UiTextField } from './componentGuide/forms/UiTextField';
import { UiSelect } from './componentGuide/forms/UiSelect';
import { UiCheckbox } from './componentGuide/forms/UiCheckbox';
import { UiCheckbox2 } from './componentGuide/forms/UiCheckbox2';
import { UiAgreeCheck } from './componentGuide/forms/UiAgreeCheck';
import { UiRadiobox } from './componentGuide/forms/UiRadiobox';
import { UiSwitchbox } from './componentGuide/forms/UiSwitchbox';
import { UiHeader } from './componentGuide/common/UiHeader';
import { UiList } from './componentGuide/lists/UiList';
import { UiDataList } from './componentGuide/lists/UiDataList';
import { UiFoldList } from './componentGuide/lists/UiFoldList';
import { UiBox } from './componentGuide/common/UiBox';
import { UiIcon } from './componentGuide/common/UiIcon';

import style from './guide.module.css';
import {
  RADIO_GROUPS,
  bankCodeList,
  bankCodeList2,
  bankCodeList3,
  bankCodeList4,
  bankCodeList5,
  INITIAL_CHECKBOXES,
} from './guideData';

const DatalistItems = [
  {
    depositInfo: {
      title: '입금정보',
      text: (
        <>
          우리 <span className='number'>1002157794403</span>
        </>
      ),
    },
    bankName: { title: '기관명', text: '체크페이' },
    date: {
      title: '접수일자',
      text: <span className='number'>2019.08.03</span>,
    },
  },
];

const GuideList = () => {
  const scrollToSection =
    (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const targetElement = document.getElementById(id);

      if (targetElement) {
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - 60;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    };

  const [checkboxes, setCheckboxes] =
    useState<Record<string, boolean>>(INITIAL_CHECKBOXES);

  const handleCheckboxChange = (id: string, isChecked: boolean) => {
    setCheckboxes((prev) => {
      const targetGroup = RADIO_GROUPS.find((group) => group.includes(id));

      if (targetGroup) {
        const nextGroupState = targetGroup.reduce<Record<string, boolean>>(
          (acc, itemId) => {
            acc[itemId] = itemId === id ? isChecked : false;
            return acc;
          },
          {}
        );

        return {
          ...prev,
          ...nextGroupState,
        };
      }

      return {
        ...prev,
        [id]: isChecked,
      };
    });
  };

  const [startDate, setStartDate] = useState('2022.07.04');
  const [endDate, setEndDate] = useState('2022.07.04');
  const [dong, setDong] = useState('');
  const [ho, setHo] = useState('');

  const [form, setForm] = useState({
    text1: '',
    text2: '',
    text3: '',
    text4: '1234',
    text5: '텍스트',
    singleText1: '텍스트',
    listText2: '텍스트',
    listText3: '',
    listText4: '텍스트',
    listText5: '텍스트',
    listText6: '텍스트',
    success1: '텍스트',
    error1: '텍스트',
    won1: '',
    won2: '',
    won3: '',
    search1: '',
    calendar1: '',
    textarea1: '',
    textarea2: '텍스트',
    textarea3: '텍스트',
    textarea4: '텍스트',
    textarea5: '텍스트',
    textarea6: '텍스트',
    textarea7: '텍스트',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  return (
    <div>
      <div className={style.gh}>
        <div className={style.gh__title}>logo</div>

        <div className={style.gh__nav}>
          <Link to='' target='_blank'>
            통합 워크 리스트
          </Link>
          <Link to='GuideList' className={style['-active']}>
            퍼블리싱 가이드
          </Link>
          <Link to=''>퍼블리싱 유형</Link>
          <Link to='' target='_blank'>
            컨벤션
          </Link>
        </div>
        {/* 컬러,다크모드 */}
        <ThemeUtils />
      </div>
      <div className={style.gn}>
        <div className={`${style.gn__group} ${style['-active']}`}>
          <ul>
            <li>
              <Link to='#target-template'>Template</Link>
            </li>
          </ul>
        </div>
        <div className={`${style.gn__group} ${style['-active']}`}>
          <button type='button'>FORMS</button>
          <ul>
            <li>
              <a
                href='#target-button'
                onClick={scrollToSection('target-button')}
              >
                버튼
              </a>
            </li>
            <li>
              <a href='#target-text' onClick={scrollToSection('target-text')}>
                텍스트필드
              </a>
            </li>
            <li>
              <a
                href='#target-textarea'
                onClick={scrollToSection('target-textarea')}
              >
                다중 텍스트필드
              </a>
            </li>
            <li>
              <a
                href='#target-select'
                onClick={scrollToSection('target-select')}
              >
                셀렉트
              </a>
            </li>
            <li>
              <a
                href='#target-checkbox'
                onClick={scrollToSection('target-checkbox')}
              >
                체크박스
              </a>
            </li>
            <li>
              <a href='#target-radio' onClick={scrollToSection('target-radio')}>
                라디오
              </a>
            </li>
            <li>
              <a
                href='#target-switch'
                onClick={scrollToSection('target-switch')}
              >
                스위치
              </a>
            </li>
            <li>
              <a href='#target-field'>필드/조합</a>
            </li>
          </ul>
        </div>
        <div className={`${style.gn__group} ${style['-active']}`}>
          <button type='button'>COMPONENTS</button>
          <ul>
            <li>
              <a
                href='#target-header'
                onClick={scrollToSection('target-header')}
              >
                Header
              </a>
            </li>
            <li>
              <a href='#target-menu-tab'>메뉴/탭</a>
            </li>
            <li>
              <a href='#target-accordion'>아코디언</a>
            </li>
            <li>
              <a href='#target-box' onClick={scrollToSection('target-box')}>
                박스
              </a>
            </li>
            <li>
              <a href='#target-account'>계좌 선택/목록</a>
            </li>
            <li>
              <a href='#target-sliders'>Sliders</a>
            </li>
          </ul>
        </div>
        <div className={`${style.gn__group} ${style['-active']}`}>
          <button type='button'>TYPOGRAPHY</button>
          <ul>
            <li>
              <a
                href='#target-Contents'
                onClick={scrollToSection('target-Contents')}
              >
                Contents
              </a>
            </li>
            <li>
              <a href='#target-Lists' onClick={scrollToSection('target-Lists')}>
                Lists
              </a>
            </li>
            <li>
              <a href='#target-table'>Tables</a>
            </li>
            <li>
              <a href='#target-hr'>Gutters</a>
            </li>
          </ul>
        </div>
        <div className={`${style.gn__group} ${style['-active']}`}>
          <button type='button'>MESSAGES</button>
          <ul>
            <li>
              <a href='#target-messages'>메시지</a>
            </li>
          </ul>
        </div>
        <div className={`${style.gn__group} ${style['-active']}`}>
          <button type='button'>ICONS</button>
          <ul>
            <li>
              <a href='#target-icon' onClick={scrollToSection('target-icon')}>
                은행
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={style.gc}>
        <div className={style.gt}>
          <div className={style.gt__section}>
            <div id='target-template' className={style.gt__heading}>
              템플릿
            </div>
            <div className={style.gt__group}>
              <div className={style.gt__title}>페이지</div>
              <ul>
                <li>
                  <Link
                    to='/prototype/sample/SubPageGuide'
                    className='linked'
                    target='_blank'
                  >
                    페이지 (기본)
                  </Link>
                </li>
                <li>
                  <Link
                    to='/prototype/sample/CompletePageGuide'
                    className='linked'
                    target='_blank'
                  >
                    완료
                  </Link>
                </li>
                <li>
                  <Link
                    to='/prototype/sample/AgreeGuide'
                    className='linked'
                    target='_blank'
                  >
                    약관
                  </Link>
                </li>
                <li>
                  <a target='_blank' href='../worklist/samples/board-list.html'>
                    게시판 목록
                  </a>
                </li>
                <li>
                  <a
                    target='_blank'
                    href='../worklist/samples/thumbnail-list.html'
                  >
                    썸네일 목록
                  </a>
                </li>
                <li>
                  <a
                    target='_blank'
                    href='../worklist/samples/detail-view.html'
                  >
                    게시판 상세
                  </a>
                </li>
                <li>
                  <a target='_blank' href='../worklist/samples/accounts.html'>
                    전계좌조회
                  </a>
                </li>
                <li>
                  <a
                    target='_blank'
                    href='../worklist/samples/account-list.html'
                  >
                    계좌정보 리스트
                  </a>
                </li>
                <li>
                  <a
                    target='_blank'
                    href='../worklist/samples/prod-infographic.html'
                  >
                    상품용 인포그래픽
                  </a>
                </li>
                <li>
                  <a
                    target='_blank'
                    href='../worklist/samples/landing-page.html'
                  >
                    랜딩 텍스트 페이지 전체화면용
                  </a>
                </li>
              </ul>
            </div>
            <div className={style.gt__group}>
              <div className={style.gt__title}>팝업</div>
              <ul>
                <li>
                  <Link
                    to='/prototype/sample/PopupGuide'
                    className='linked'
                    target='_blank'
                  >
                    팝업 (기본)
                  </Link>
                </li>
                <li>
                  <Link
                    to='/prototype/sample/TermsAgreementGuide'
                    className='linked'
                    target='_blank'
                  >
                    약관동의
                  </Link>
                </li>
                <li>
                  <Link
                    to='/prototype/sample/TermsAgreeAllGuide'
                    className='linked'
                    target='_blank'
                  >
                    전체약관동의
                  </Link>
                </li>
                <li>
                  <a
                    target='_blank'
                    href='../worklist/samples/docs-viewer.html'
                  >
                    문서 미리보기
                  </a>
                </li>
                <li>
                  <a
                    target='_blank'
                    href='../worklist/samples/detail-view-iframe.html'
                  >
                    게시판 상세 (아이프레임)
                  </a>
                </li>
              </ul>
            </div>
            <div className={style.gt__group}>
              <div className={style.gt__title}>레이어</div>
              <ul>
                <li>
                  <Link
                    to='/prototype/sample/LayerGuide'
                    className='linked'
                    target='_blank'
                  >
                    레이어 (기본)
                  </Link>
                </li>
                <li>
                  <Link
                    to='/prototype/sample/SelectionGuide'
                    className='linked'
                    target='_blank'
                  >
                    선택 목록
                  </Link>
                </li>
                <li>
                  <a target='_blank' href='../worklist/samples/auth-layer.html'>
                    전자서명
                  </a>
                </li>
                <li>
                  <a
                    target='_blank'
                    href='../worklist/samples/confirm-layer.html'
                  >
                    컨펌
                  </a>
                </li>
                <li>
                  <Link
                    to='/prototype/sample/ShareGuide'
                    className='linked'
                    target='_blank'
                  >
                    공유하기
                  </Link>
                </li>
              </ul>
            </div>
            <div className={style.gt__group}>
              <div className={style.gt__title}>얼럿</div>
              <ul>
                <li>
                  <Link
                    to='/prototype/sample/AlertGuide'
                    className='linked'
                    target='_blank'
                  >
                    안내 (기본)
                  </Link>
                </li>
                <li>
                  <Link
                    to='/prototype/sample/AlertListGuide'
                    className='linked'
                    target='_blank'
                  >
                    안내 (리스트)
                  </Link>
                </li>
                <li>
                  <Link to='../worklist/samples/alert-dl.html' target='_blank'>
                    안내 (데이터리스트)
                  </Link>
                </li>
              </ul>
            </div>
            <div className={style.gt__group}>
              <div className={style.gt__title}>컴포넌트</div>
              <ul>
                <li>
                  <Link to='../worklist/samples/sliders.html' target='_blank'>
                    Sliders
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className={style.gl}>
          {/* title 제목 */}
          <div id='' className={style.gc__heading}>
            제목
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='제목1 : Size 2.8rem'
          >
            <div className={style.gl__preview}>
              <h1 className={style.h1}>H1</h1>
            </div>
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='제목2 : Size 2.2rem'
          >
            <div className={style.gl__preview}>
              <h2 className={style.h2}>H2</h2>
            </div>
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='제목3 : Size 2rem'
          >
            <div className={style.gl__preview}>
              <h3 className={style.h3}>H3</h3>
            </div>
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='제목4 : Size 1.7rem'
          >
            <div className={style.gl__preview}>
              <h4 className={style.h4}>H4</h4>
            </div>
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='제목5 : Size 1.6rem'
          >
            <div className={style.gl__preview}>
              <h5 className={style.h5}>H5</h5>
            </div>
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='제목6 : Size 1.4rem'
          >
            <div className={style.gl__preview}>
              <h6 className={style.h6}>H6</h6>
            </div>
          </div>

          {/* title Buttons */}
          <div id='target-button' className={style.gc__heading}>
            Buttons(UiButton)
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='블럭 버튼'
          >
            <div className={`${style['gl__preview']}`}>
              <h3 className='mb-20'>블럭 버튼</h3>
              <div className={style.buttons}>
                <UiButton
                  size='large'
                  variant='contained'
                  layout='block'
                  text='확인'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='large'
                  variant='default'
                  layout='block'
                  text='확인'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='large'
                  variant='contained'
                  layout='block'
                  disabled={true}
                  text='확인'
                />
              </div>
              <h4>Secondary 버튼</h4>
              <div className={style.buttons}>
                <UiButton
                  size='medium'
                  variant='outlined'
                  layout='block'
                  text='확인'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='medium'
                  variant='default'
                  layout='block'
                  text='확인'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='medium'
                  variant='default'
                  layout='block'
                  text='확인'
                  disabled={true}
                />
              </div>
              <h4>버튼그룹</h4>
              <div className={style.buttons}>
                <UiButton size='large' variant='default' text='취소' />
                <UiButton size='large' variant='contained' text='확인' />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='medium'
                  variant='default'
                  disabled={true}
                  text='취소'
                />
                <UiButton size='medium' variant='outlined' text='확인' />
              </div>
              <div className={`${style.buttons} ${style.quarter}`}>
                <UiButton
                  size='medium'
                  variant='default'
                  className='-custom'
                  text='+ 10만원'
                />
                <UiButton
                  size='medium'
                  variant='default'
                  className='-custom'
                  text='+ 50만원'
                />
                <UiButton
                  size='medium'
                  variant='default'
                  className='-custom'
                  text='+ 100만원'
                />
                <UiButton
                  size='medium'
                  variant='default'
                  className='-custom'
                  text='+ 1000만원'
                />
              </div>
            </div>
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='인라인 버튼'
          >
            <div className={`${style['gl__preview']}`}>
              <h3 className='mb-20'>인라인 버튼</h3>
              <h4>xsmall 버튼</h4>
              <div className={style.buttons}>
                <UiButton
                  size='xsmall'
                  variant='default'
                  layout='inline'
                  text='xsmall default'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='xsmall'
                  variant='contained'
                  layout='inline'
                  text='xsmall contained'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='xsmall'
                  variant='contained'
                  disabled={true}
                  layout='inline'
                  text='xsmall disabled'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='xsmall'
                  variant='outlined'
                  layout='inline'
                  text='xsmall outlined'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='xsmall'
                  variant='default'
                  disabled={true}
                  layout='inline'
                  text='xsmall disabled'
                />
              </div>
              <h4>small 버튼</h4>
              <div className={style.buttons}>
                <UiButton
                  size='small'
                  variant='default'
                  layout='inline'
                  text='small default'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='small'
                  variant='contained'
                  layout='inline'
                  text='small contained'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='small'
                  variant='contained'
                  disabled={true}
                  layout='inline'
                  text='small contained disabled'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='small'
                  variant='outlined'
                  layout='inline'
                  text='small outlined'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='small'
                  variant='default'
                  disabled={true}
                  layout='inline'
                  text='small disabled'
                />
              </div>
            </div>
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='더보기,기타 버튼'
          >
            <div className={`${style['gl__preview']}`}>
              <h3 className='mb-20'>더보기,기타 버튼</h3>
              <div className={style.buttons}>
                <UiButton
                  size='large'
                  variant='text'
                  layout='block'
                  text='더보기'
                  className='more-button'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='large'
                  variant='text'
                  layout='block'
                  text='더보기'
                  className='goto-button'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='medium'
                  variant='text'
                  layout='block'
                  text='추가'
                  className='add-button'
                />
              </div>
              <div className={style.buttons}>
                <UiButton
                  size='medium'
                  variant='text'
                  layout='block'
                  text='PDF보기'
                  className='download-button'
                />
              </div>
            </div>
          </div>

          {/* title 텍스트필드 */}
          <div id='target-text' className={style.gc__heading}>
            텍스트필드(UiTextInputField)
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='텍스트필드'
          >
            <div className={style.gl__preview}>
              <UiTextInputField
                type='text'
                id='text1'
                label='Default'
                value={form.text1}
                placeholder='입력해 주세요.'
                title=''
                onChange={handleChange}
              />
              <UiTextInputField
                type='text'
                id='text2'
                label='Read Only'
                value={form.text2}
                placeholder='입력해 주세요.'
                title=''
                readonly={true}
              />
              <UiTextInputField
                type='text'
                id='text3'
                label='Disabled'
                value={form.text3}
                placeholder='입력해 주세요.'
                title=''
                className='-disabled'
                disabled={true}
                onChange={handleChange}
              />
              <UiTextInputField
                type='password'
                id='text4'
                label='비밀번호'
                value={form.text4}
                placeholder='입력해 주세요.'
                title='비밀번호 입력'
                maxLength={4}
                setDeleteButton={false}
                onChange={handleChange}
              />
              <UiTextInputField
                type='text'
                id='text5'
                label='글자수 체크'
                value={form.text5}
                placeholder='입력해 주세요.'
                title=''
                lengthCount={true}
                maxLength={50}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* 텍스트필드 + 안내문구 타입 */}
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='텍스트필드 + 안내문구 타입'
          >
            <div className={style.gl__preview}>
              <UiTextInputField
                type='text'
                id='singleText1'
                label='단일안내문구 타입'
                value={form.singleText1}
                placeholder=''
                title=''
                className=''
                onChange={handleChange}
              />
              <div className='inputListWrap'>
                <UiTextInputField
                  id='listText2'
                  label='리스트 안내문구 타입'
                  value={form.listText2}
                  placeholder=''
                  onChange={handleChange}
                />
                <UiList
                  type='ul'
                  items={['내용', '내용', '내용']}
                  className='ul -dash'
                />
              </div>
              <UiTextInputField
                id='listText3'
                label='체크박스 타입'
                value={form.listText3}
                placeholder=''
                onChange={handleChange}
              />
              <UiCheckbox
                id='textinputfieldcheckbox1'
                checked={checkboxes['textinputfieldcheckbox1']}
                onChange={(isChecked) =>
                  handleCheckboxChange('textinputfieldcheckbox1', isChecked)
                }
                label='Default'
                className='checkbox -sm -custom'
              />

              <UiTextInputField
                type='text'
                id='listText4'
                label='하단버튼 타입1'
                value={form.listText4}
                placeholder=''
                title=''
                className=''
                setDeleteButton={false}
                onChange={handleChange}
              />
              <UiFieldMessage
                messageClass='right'
                linkMessage='최근 신청 영업점 불러오기'
              />

              <UiTextInputField
                type='text'
                id='listText5'
                label='하단버튼 타입2'
                value={form.listText5}
                placeholder=''
                title=''
                className=''
                setDeleteButton={false}
                onChange={handleChange}
              />
              <UiFieldMessage
                messageClass='right'
                accountMessage={['내계좌', '최근송금']}
              />

              <UiTextInputField
                type='text'
                id='listText6'
                label='하단버튼 타입3'
                value={form.listText6}
                placeholder=''
                title=''
                className=''
                setDeleteButton={false}
                onChange={handleChange}
              />
              <UiFieldMessage
                messageClass='right'
                btnMessage='비대면입출금 계좌 확인'
              />
            </div>
          </div>

          {/* 텍스트필드 + 성공,에러 메시지 타입 */}
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='텍스트필드 + 성공,에러 메시지 타입'
          >
            <div className={style.gl__preview}>
              <UiTextInputField
                type='text'
                id='success1'
                label='성공메시지 타입'
                value={form.success1}
                placeholder=''
                title=''
                className='-success'
                message='성공메시지'
                onChange={handleChange}
              />
              <UiTextInputField
                type='text'
                id='error1'
                label='에러메시지 타입'
                value={form.error1}
                placeholder=''
                title=''
                className='-error'
                message='에러메시지'
                onChange={handleChange}
              />
            </div>
          </div>

          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='텍스트필드 + 금액 입력 및 다중 입력 필드'
          >
            <div className={style.gl__preview}>
              <UiTextInputField
                type='tel'
                id='won1'
                label='Default'
                value={form.won1}
                placeholder='금액을 입력하세요'
                title=''
                className='right'
                displayType='price'
                onChange={handleChange}
              />
              <UiTextInputField
                type='tel'
                id='won2'
                label='ReadOnly'
                value={form.won2}
                placeholder=''
                title=''
                className='right'
                displayType='price'
                readonly={true}
              />
              <UiTextInputField
                type='tel'
                id='won3'
                label='Disabled'
                value={form.won3}
                placeholder=''
                title=''
                className='-disabled right'
                displayType='price'
                disabled={true}
              />
            </div>
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='텍스트필드 + 검색 및 기간선택'
          >
            <div className={style.gl__preview}>
              <UiTextInputField
                type='text'
                id='search1'
                label='검색'
                value={form.search1}
                placeholder=''
                title=''
                className=''
                displayType='search'
                onChange={handleChange}
              />
              <UiTextInputField
                type='text'
                id='calendar1'
                label='날짜'
                value={form.calendar1}
                placeholder='날짜를 입력하세요'
                title=''
                className=''
                displayType='calendar'
                readonly={true}
              />
              <UiDateRangeField
                startDate={startDate}
                endDate={endDate}
                onStartDateChange={(e) => setStartDate(e.target.value)}
                onEndDateChange={(e) => setEndDate(e.target.value)}
              />
              <UiAddressField
                dongValue={dong}
                hoValue={ho}
                onDongChange={(e) => setDong(e.target.value)}
                onHoChange={(e) => setHo(e.target.value)}
              />
            </div>
          </div>

          {/* title 다중 텍스트필드 */}
          <div id='target-textarea' className={style.gc__heading}>
            다중 텍스트필드(UiTextField)
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <UiTextField
                id='textarea1'
                label='Default'
                value={form.textarea1}
                placeholder='입력해 주세요.'
                title=''
                className=''
                onChange={handleChange}
              />
              <UiTextField
                id='textarea2'
                label='readonly'
                value={form.textarea2}
                placeholder='입력해 주세요.'
                readonly={true}
                title=''
                className=''
              />
              <UiTextField
                id='textarea3'
                label='disabled'
                value={form.textarea3}
                placeholder='입력해 주세요.'
                disabled={true}
                title=''
                className=''
                onChange={handleChange}
              />
              <UiTextField
                id='textarea4'
                label='Length Check'
                value={form.textarea4}
                placeholder='입력해 주세요.'
                title=''
                maxLength={150}
                className=''
                lengthCount={true}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <UiTextField
                id='textarea5'
                label='기본메시지 타입'
                value={form.textarea5}
                placeholder='입력해 주세요.'
                title=''
                className=''
                message='기본 메시지입니다.'
                messageClass=''
                onChange={handleChange}
              />
              <UiTextField
                id='textarea6'
                label='성공메시지 타입'
                value={form.textarea6}
                placeholder='입력해 주세요.'
                title=''
                className='-success'
                message='성공 메시지입니다.'
                onChange={handleChange}
              />
              <UiTextField
                id='textarea7'
                label='에러메시지 타입'
                value={form.textarea7}
                placeholder='입력해 주세요.'
                title=''
                className='-error'
                message='에러 메시지입니다.'
                onChange={handleChange}
              />
            </div>
          </div>

          {/* title 셀렉트 */}
          <div id='target-select' className={style.gc__heading}>
            셀렉트(UiSelect)
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <UiSelect
                id='select1'
                label='Default'
                text='텍스트'
                className=''
                disabled={false}
              />
              <UiSelect
                id='select2'
                label='Disabled'
                text='텍스트'
                className=''
                disabled={true}
              />
              <UiSelect
                id='select3'
                label='기본메시지 타입'
                text='텍스트'
                className=''
                message='안내문구'
                messageClass=''
              />
              <UiSelect
                id='select4'
                label='성공메시지 타입'
                text='텍스트'
                className='-success'
                message='안내문구'
              />
              <UiSelect
                id='select5'
                label='에러메시지 타입'
                text='텍스트'
                className='-error'
                message='에러메시지'
              />
              <UiSelect
                id='select6'
                label='두줄 셀렉트 타입'
                text='메인 텍스트메인 텍스트메인 텍스트메인 텍스트'
                className=''
                subText='서브텍스트 -> 서브텍스트'
              />
              <UiSelect
                id='select7'
                label='셀렉트그룹 타입'
                text='메인 텍스트1'
                text2='메인 텍스트2'
                className='half'
                half={true}
              />
            </div>
          </div>

          {/* title 체크박스 */}
          <div id='target-checkbox' className={style.gc__heading}>
            체크박스(UiCheckbox)
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={`${style.gl__preview}`}>
              <div className={style.gapGroup}>
                <UiCheckbox
                  id='checkbox1'
                  checked={checkboxes['checkbox1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('checkbox1', isChecked)
                  }
                  label='Default'
                  className='checkbox -basic'
                />
                <UiCheckbox
                  id='checkbox2'
                  checked={checkboxes['checkbox2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('checkbox2', isChecked)
                  }
                  label='Disabled'
                  className='checkbox -basic'
                  disabled={true}
                />
                <UiCheckbox
                  id='checkbox3'
                  checked={checkboxes['checkbox3']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('checkbox3', isChecked)
                  }
                  label='Disabled checked'
                  className='checkbox -basic'
                  disabled={true}
                />
                <UiCheckbox
                  id='checkbox4'
                  checked={checkboxes['checkbox4']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('checkbox4', isChecked)
                  }
                  label='Default'
                  className='checkbox -basic'
                />
                <UiCheckbox
                  id='checkbox-smc1'
                  checked={checkboxes['checkbox-smc1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('checkbox-smc1', isChecked)
                  }
                  label='Default'
                  className='checkbox -basic -sm'
                />
                <UiCheckbox
                  id='checkbox-smc2'
                  checked={checkboxes['checkbox-smc2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('checkbox-smc2', isChecked)
                  }
                  label='Disabled'
                  className='checkbox -basic -sm'
                  disabled={true}
                />
                <UiCheckbox
                  id='checkbox-smc3'
                  checked={checkboxes['checkbox-smc3']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('checkbox-smc3', isChecked)
                  }
                  label='Disabled checked'
                  className='checkbox -basic -sm'
                  disabled={true}
                />
                <UiCheckbox
                  id='checkbox-smc4'
                  checked={checkboxes['checkbox-smc4']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('checkbox-smc4', isChecked)
                  }
                  label='Default'
                  className='checkbox -basic -sm'
                />
              </div>
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={`${style.gl__preview} ${style.center}`}>
              <h3 className='mb-20'>이용동의(UiCheckbox2)</h3>
              <UiAgreeCheck
                id='totalCheck'
                label='필수 이용 동의'
                className=''
              />
              <UiCheckbox2
                id='totalCheck2'
                name='totalCheck2'
                options={[
                  { value: 'required1', label: '이용약관' },
                  {
                    value: 'required2',
                    label: '[선택약관] 동의 개별약관 타이틀 2줄 노출',
                  },
                ]}
                panel={true}
                label='전체 동의'
                className=''
              />
              <UiCheckbox2
                id='totalCheck3'
                name='totalCheck3'
                text={`본인은 한도제한 해제를 신청하기 위해 국민건강보험공단 정보(건강보험 자격 득실확인서, 납부확인서)를 <span class="point">공공마이데이터 연동방식</span>으로 조회, 제출하는 것에 대해 충분히 이해하였으며, <span class="point">한도제한 해제 신청에 이용하는 것에 동의</span>합니다.`}
                marker={true}
                hasMarker={true}
                label='이용동의 슬라이드'
                className=''
                panel={false}
              />
              <UiCheckbox2
                id='totalCheck4'
                name='totalCheck4'
                className='checkboxGroup'
                titleInfo='상품서비스 안내'
                label='전체'
                panel={true}
                options={[
                  {
                    value: 'send1',
                    label: '전화',
                  },
                  {
                    value: 'send2',
                    label: '우편물',
                  },
                  {
                    value: 'send3',
                    label: '문자메시지',
                  },
                  {
                    value: 'send4',
                    label: '이메일',
                  },
                ]}
              />
            </div>
          </div>

          {/* title 라디오박스 */}
          <div id='target-radio' className={style.gc__heading}>
            라디오박스(UiRadiobox)
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={`${style.gl__preview}`}>
              <div className={style.gapGroup}>
                <UiRadiobox
                  id='radiobox1'
                  checked={checkboxes['radiobox1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox1', isChecked)
                  }
                  label='Default'
                  className='radio -basic'
                />
                <UiRadiobox
                  id='radiobox2'
                  checked={checkboxes['radiobox2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox2', isChecked)
                  }
                  label='Checked'
                  className='radio -basic'
                />
                <UiRadiobox
                  id='radiobox3'
                  checked={checkboxes['radiobox3']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox3', isChecked)
                  }
                  label='Disabled'
                  className='radio -basic'
                  disabled={true}
                />
                <UiRadiobox
                  id='radiobox4'
                  checked={checkboxes['radiobox4']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox4', isChecked)
                  }
                  label='Disabled Default'
                  className='radio -basic'
                  disabled={true}
                />
                <UiRadiobox
                  id='radiobox1-sm'
                  checked={checkboxes['radiobox1-sm']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox1-sm', isChecked)
                  }
                  label='Default'
                  className='radio -sm'
                />
                <UiRadiobox
                  id='radiobox2-sm'
                  checked={checkboxes['radiobox2-sm']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox2-sm', isChecked)
                  }
                  label='Checked'
                  className='radio -sm'
                />
                <UiRadiobox
                  id='radiobox3-sm'
                  checked={checkboxes['radiobox3-sm']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox3-sm', isChecked)
                  }
                  label='Disabled'
                  className='radio -sm'
                  disabled={true}
                />
                <UiRadiobox
                  id='radiobox4-sm'
                  checked={checkboxes['radiobox4-sm']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox4-sm', isChecked)
                  }
                  label='Disabled Default'
                  className='radio -sm'
                  disabled={true}
                />
              </div>
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={`${style.gl__preview}`}>
              <h3 id='radio-group-column' className='mb-20'>
                Column
              </h3>
              <div
                className={style.radios}
                role='radiogroup'
                aria-labelledby='radio-group-column'
              >
                <UiRadiobox
                  id='radiobox-c1'
                  checked={checkboxes['radiobox-c1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox-c1', isChecked)
                  }
                  label='주민등록증/운전면허증'
                  className='radio -basic -custom'
                />
                <UiRadiobox
                  id='radiobox-c2'
                  checked={checkboxes['radiobox-c2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox-c2', isChecked)
                  }
                  label='모바일 운전면허증'
                  className='radio -basic -custom'
                />
              </div>
              <h3 id='radio-group-bordered' className='mt-30 mb-20'>
                Bordered
              </h3>
              <div
                className={`${style.radios} ${style['-full']}`}
                role='radiogroup'
                aria-labelledby='radio-group-bordered'
              >
                <UiRadiobox
                  id='radiobox-br1'
                  checked={checkboxes['radiobox-br1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox-br1', isChecked)
                  }
                  label='네, 본인명의입니다.'
                  className='radio -bordered'
                />
                <UiRadiobox
                  id='radiobox-br2'
                  checked={checkboxes['radiobox-br2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox-br2', isChecked)
                  }
                  label='아니오, 본인명의 휴대폰이 아닙니다.'
                  className='radio -bordered'
                />
              </div>
              <h3 id='radio-group-inline' className='mt-30 mb-20'>
                Inline
              </h3>
              <div
                className={`${style.radios} ${style['-half']}`}
                role='radiogroup'
                aria-labelledby='radio-group-inline'
              >
                <UiRadiobox
                  id='radiobox-inline1'
                  checked={checkboxes['radiobox-inline1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox-inline1', isChecked)
                  }
                  label={
                    <>
                      수도권 <br />
                      (서울/경기/인천)
                    </>
                  }
                  className='radio -basic -custom'
                />
                <UiRadiobox
                  id='radiobox-inline2'
                  checked={checkboxes['radiobox-inline2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox-inline2', isChecked)
                  }
                  label='수도권 외'
                  className='radio -basic -custom'
                />
                <UiRadiobox
                  id='radiobox-inline3'
                  checked={checkboxes['radiobox-inline3']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox-inline3', isChecked)
                  }
                  label='수도권 외'
                  className='radio -basic -custom'
                />
                <UiRadiobox
                  id='radiobox-inline4'
                  checked={checkboxes['radiobox-inline4']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('radiobox-inline4', isChecked)
                  }
                  label='수도권 외'
                  className='radio -basic -custom'
                />
              </div>
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={`${style.gl__preview}`}>
              <h3 id='radio-group-box' className='mb-20'>
                Box Button Radio
              </h3>
              <div
                className={`${style['box-btn-radios']} ${style['-half']}`}
                role='radiogroup'
                aria-labelledby='radio-group-box'
              >
                <UiRadiobox
                  id='boxbuttonradio1'
                  checked={checkboxes['boxbuttonradio1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('boxbuttonradio1', isChecked)
                  }
                  label='옵션명'
                  className='box-btn-radio -basic -custom'
                />
                <UiRadiobox
                  id='boxbuttonradio2'
                  checked={checkboxes['boxbuttonradio2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('boxbuttonradio2', isChecked)
                  }
                  label='옵션명'
                  className='box-btn-radio -basic -custom'
                />
              </div>
              <h3 id='radio-group-box-sm' className='mb-20'>
                Box Button Radio small
              </h3>
              <div
                className={`${style['box-btn-radios']} ${style['-half']}`}
                role='radiogroup'
                aria-labelledby='radio-group-box-sm'
              >
                <UiRadiobox
                  id='boxbuttonradio1-sm'
                  checked={checkboxes['boxbuttonradio1-sm']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('boxbuttonradio1-sm', isChecked)
                  }
                  label='옵션명'
                  className='box-btn-radio -basic -sm -custom'
                />
                <UiRadiobox
                  id='boxbuttonradio2-sm'
                  checked={checkboxes['boxbuttonradio2-sm']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('boxbuttonradio2-sm', isChecked)
                  }
                  label='옵션명'
                  className='box-btn-radio -basic -sm -custom'
                />
                <UiRadiobox
                  id='boxbuttonradio3-sm'
                  checked={checkboxes['boxbuttonradio3-sm']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('boxbuttonradio3-sm', isChecked)
                  }
                  label='옵션명'
                  className='box-btn-radio -basic -sm -custom'
                />
                <UiRadiobox
                  id='boxbuttonradio4-sm'
                  checked={checkboxes['boxbuttonradio4-sm']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('boxbuttonradio4-sm', isChecked)
                  }
                  label='옵션명'
                  className='box-btn-radio -basic -sm -custom'
                />
              </div>
              <h3 id='radio-group-box-line2' className='mb-20'>
                Box Button Radio 다중옵션
              </h3>
              <div
                className={`${style['box-btn-radios']} ${style['-half']}`}
                role='radiogroup'
                aria-labelledby='radio-group-box-line2'
              >
                <UiRadiobox
                  id='boxbuttonradio1-line2'
                  checked={checkboxes['boxbuttonradio1-line2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('boxbuttonradio1-line2', isChecked)
                  }
                  label='텍스트 2줄인 경우 텍스트 2줄인 경우'
                  className='box-btn-radio -basic -custom'
                />
                <UiRadiobox
                  id='boxbuttonradio2-line2'
                  checked={checkboxes['boxbuttonradio2-line2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('boxbuttonradio2-line2', isChecked)
                  }
                  label='텍스트 2줄인 경우 텍스트 2줄인 경우'
                  className='box-btn-radio -basic -custom'
                />
              </div>
              <h3 id='radio-group-box-full' className='mb-20'>
                Box Button Radio Full width
              </h3>
              <div
                className={`${style['box-btn-radios']} ${style['-full']}`}
                role='radiogroup'
                aria-labelledby='radio-group-box-full'
              >
                <UiRadiobox
                  id='boxbuttonradio1-full'
                  checked={checkboxes['boxbuttonradio1-full']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('boxbuttonradio1-full', isChecked)
                  }
                  label={
                    <>
                      나눠서 갚기<span>분할상한대출</span>
                    </>
                  }
                  className='box-btn-radio -basic -custom'
                />
                <UiRadiobox
                  id='boxbuttonradio2-full'
                  checked={checkboxes['boxbuttonradio2-full']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('boxbuttonradio2-full', isChecked)
                  }
                  label={
                    <>
                      수시로 갚기<span>분할상한대출</span>
                    </>
                  }
                  className='box-btn-radio -basic -custom'
                />
              </div>
            </div>
          </div>

          {/* title 스위치 */}
          <div id='target-switch' className={style.gc__heading}>
            스위치(UiSwitchbox)
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={`${style.gl__preview}`}>
              <div className={style.gapGroup}>
                <UiSwitchbox
                  id='switchbox1'
                  checked={checkboxes['switchbox1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('switchbox1', isChecked)
                  }
                  label='Default'
                  className=''
                />
                <UiSwitchbox
                  id='switchbox2'
                  checked={checkboxes['switchbox2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('switchbox2', isChecked)
                  }
                  label='Checked'
                  className=''
                />
                <UiSwitchbox
                  id='switchbox3'
                  checked={checkboxes['switchbox3']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('switchbox3', isChecked)
                  }
                  label='Disabled'
                  className=''
                  disabled={true}
                />
                <UiSwitchbox
                  id='switchbox4'
                  checked={checkboxes['switchbox4']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('switchbox4', isChecked)
                  }
                  label='Checked Disabled'
                  className=''
                  disabled={true}
                />
                <UiSwitchbox
                  id='switchbox-sm1'
                  checked={checkboxes['switchbox-sm1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('switchbox-sm1', isChecked)
                  }
                  label='Default'
                  className='-sm'
                />
                <UiSwitchbox
                  id='switchbox-sm2'
                  checked={checkboxes['switchbox-sm2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('switchbox-sm2', isChecked)
                  }
                  label='Checked'
                  className='-sm'
                />
                <UiSwitchbox
                  id='switchbox-sm3'
                  checked={checkboxes['switchbox-sm3']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('switchbox-sm3', isChecked)
                  }
                  label='Disabled'
                  className='-sm'
                  disabled={true}
                />
                <UiSwitchbox
                  id='switchbox-sm4'
                  checked={checkboxes['switchbox-sm4']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('switchbox-sm4', isChecked)
                  }
                  label='Checked Disabled'
                  className='-sm'
                  disabled={true}
                />
                <UiSwitchbox
                  id='reverseSwitchbox1'
                  checked={checkboxes['reverseSwitchbox1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('reverseSwitchbox1', isChecked)
                  }
                  label='Reversed Default'
                  className='-reverse'
                />
                <UiSwitchbox
                  id='reverseSwitchbox2'
                  checked={checkboxes['reverseSwitchbox2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('reverseSwitchbox2', isChecked)
                  }
                  label='Reversed Checked'
                  className='-reverse'
                />
                <UiSwitchbox
                  id='reverseSwitchbox3'
                  checked={checkboxes['reverseSwitchbox3']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('reverseSwitchbox3', isChecked)
                  }
                  label='Reversed Disabled'
                  className='-reverse'
                  disabled={true}
                />
                <UiSwitchbox
                  id='reverseSwitchbox4'
                  checked={checkboxes['reverseSwitchbox4']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('reverseSwitchbox4', isChecked)
                  }
                  label='Reversed Checked Disabled'
                  className='-reverse'
                  disabled={true}
                />
                <UiSwitchbox
                  id='textSwitchbox1'
                  checked={checkboxes['textSwitchbox1']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('textSwitchbox1', isChecked)
                  }
                  label='레이블 텍스트'
                  className='-reverse label-group -sm'
                />
                <UiSwitchbox
                  id='textSwitchbox2'
                  checked={checkboxes['textSwitchbox2']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('textSwitchbox2', isChecked)
                  }
                  label='ON/OFF 컨텐츠'
                  className='-reverse label-group -sm'
                  tooltip={true}
                  tooltipText='스위치 ON/OFF 여부에 따른 다른 옵션 컨텐츠 노출 시'
                />
                <UiSwitchbox
                  id='textSwitchbox3'
                  checked={checkboxes['textSwitchbox3']}
                  onChange={(isChecked) =>
                    handleCheckboxChange('textSwitchbox3', isChecked)
                  }
                  label='텍스트'
                  className='-reverse label-group -sm'
                  tooltip={true}
                  tooltipText={
                    <span>
                      <span className='bold'>텍스트</span>
                      <br />
                      출금계좌 영업점으로 자동처리되므로, 관리영업점 변경이
                      필요하신 고객님만 이용하시기 바랍니다.
                    </span>
                  }
                />
              </div>
            </div>
          </div>

          {/* title 헤더 */}
          <div id='target-header' className={style.gc__heading}>
            Header(UiHeader)
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-20'>바닥화면 기본</h3>
              <UiHeader
                title='Header Title'
                showBack={true}
                showHome={true}
                showMenu={true}
                className={style.guideHader}
              />
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-20'>바닥화면 프로세스</h3>
              <UiHeader
                title='Header Title'
                showBack={true}
                rightText='취소'
                className={style.guideHader}
              />
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-20'>풀팝업</h3>
              <UiHeader
                title='Header Title'
                showClose={true}
                className={style.guideHader}
              />
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-20'>웹뷰 바닥</h3>
              <UiHeader
                title='Header Title'
                showBack={true}
                showHome={true}
                className={style.guideHader}
              />
            </div>
          </div>

          {/* title 제목 그룹 */}
          <div id='target-Contents' className={style.gc__heading}>
            Contents
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='제목1 그룹'
          >
            <div className={style.gl__preview}>
              <h3 className='mb-50'>제목</h3>
              <h4 className={`${style.h1} ${['center']}`}>H1</h4>
              <h4 className={`${style.h2} ${['center']}`}>H2</h4>
              <h4 className={`${style.h3} ${['center']}`}>H3</h4>
              <h4 className={`${style.h4} ${['center']}`}>H4</h4>
              <h4 className={`${style.h5} ${['center']}`}>H5</h4>
              <h4 className={`${style.h6} ${['center']}`}>H6</h4>
            </div>
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='제목1 그룹 Highlight'
          >
            <div className={style.gl__preview}>
              <h3 className='mb-50'>제목 그룹(UiH2Group)</h3>
              <h2 className={style.h1}>
                <span className={style.highlight}>첫번째 줄</span>,
                <br />
                두번째 줄
              </h2>
              <p className={style.desc}>보조메세지</p>
              <UiH2Group
                sub='보조메시지'
                segments={[[{ text: '첫번째 줄' }], [{ text: '두번째 줄' }]]}
                desc={[[{ text: '텍스트' }], [{ text: '텍스트', point: true }]]}
              />
              <UiH2Group
                sub={'서브메시지'}
                segments={[
                  [{ text: '텍스트', highlight: true }, { text: ',' }],
                  [{ text: '텍스트' }],
                ]}
                desc={[[{ text: '텍스트' }], [{ text: '텍스트', point: true }]]}
              />
            </div>
          </div>
          <div
            className={`${style.gl__item} ${style['-x2']}`}
            data-title='제목1 그룹 Highlight'
          >
            <div className={style.gl__preview}>
              <h3 className='mb-50'>텍스트(UiTextPoint)</h3>
              <UiTextPoint segments={[[{ text: '텍스트' }]]} />
              <UiTextPoint
                segments={[
                  [{ text: '텍스트 ' }],
                  [{ text: '텍스트', point: true }],
                ]}
              />
              <UiTextPoint segments={[[{ text: '텍스트' }]]} className='fc-4' />
              <UiTextPoint
                segments={[[{ text: '텍스트' }]]}
                className='caption'
              />
              <UiTextPoint segments={[[{ text: '텍스트' }]]} className='ref' />
            </div>
          </div>

          {/* title Lists */}
          <div id='target-Lists' className={style.gc__heading}>
            Lists
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-10'>Order List(UiList)</h3>
              <div className={style.gapGroup}>
                <UiList
                  type='ol'
                  items={['내용', '내용', '내용']}
                  className='ol'
                />
                <UiList
                  type='ol'
                  items={['내용', '내용', '내용']}
                  className='ol -number'
                />
                <UiList
                  type='ol'
                  items={['내용', '내용', '내용']}
                  className='ol -circle'
                />
                <UiList
                  type='ol'
                  items={['내용', '내용', '내용']}
                  className='ol -circle -lg'
                />
                <UiList
                  type='ol'
                  items={['내용', '내용2', '내용3']}
                  className='ol -step'
                />
                <UiList
                  type='ol'
                  items={[
                    { title: 'title1', text: '' },
                    { title: 'title2', text: '내용2' },
                    { title: 'title3', text: '내용3' },
                  ]}
                  className='ol -type2'
                  textType='dl'
                />
                <UiList
                  type='ol'
                  items={[
                    { title: 'title1', text: '내용1' },
                    { title: 'title2', text: '내용2' },
                    { title: 'title3', text: '내용3' },
                  ]}
                  className='ol -type3'
                  textType='dl'
                />
                <UiList
                  type='ol'
                  items={[
                    { title: 'title1', text: '내용1' },
                    { title: 'title2', text: '내용2' },
                    { title: 'title3', text: '내용3' },
                  ]}
                  className='ol procedure-counter'
                  textType='dl'
                />
              </div>
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-20'>UnOrder List(UiList)</h3>
              <div className={style.gapGroup}>
                <UiList
                  type='ul'
                  items={['내용', '내용', '내용']}
                  className='ul'
                />
                <UiList
                  type='ul'
                  items={['내용', '내용', '내용']}
                  className='ul -bullet'
                />
                <UiList
                  type='ul'
                  items={['내용', '내용', '내용']}
                  className='ul -dash'
                />
                <UiList
                  type='ul'
                  items={['내용', '내용', '내용']}
                  className='ul -star'
                />
              </div>
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              {/* <h3 className='mb-20'>Data List(UiDataList)</h3>
              <h4>Default</h4>
              <UiDataList items={DatalistItems} className='dl' />
              <h4>Line Type</h4>
              <UiDataList items={DatalistItems} className='dl -lined -thin' />
              <h4>Box Type</h4>
              <UiDataList items={DatalistItems} className='dl -box' />
              <h4>RoundBox Type</h4>
              <UiDataList items={DatalistItems} className='dl -roudbox' />
              <h4>RoundBox Type sm</h4>
              <UiDataList items={DatalistItems} className='dl -roudbox -sm' />
              <h4>RoundBox Type xs</h4>
              <UiDataList items={DatalistItems} className='dl -roudbox -xs' />
              <h4>linebox Type</h4>
              <UiDataList items={DatalistItems} className='dl -linebox' />
              <UiDataList items={DatalistItems} className='dl -linebox' />
              <h4>line Type DL Group</h4>
              <div className={style.dls}>
                <UiDataList items={DatalistItems} className='dl -lined' />
                <UiDataList items={DatalistItems} className='dl -lined' />
              </div> */}
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              {/* <h3 className='mb-20'>Fold List(UiFoldList)</h3>
              <h4>item Folding</h4>
              <UiFoldList DataList={true} button={false} />
              <h4>item button Folding</h4>
              <UiFoldList DataList={false} button={true} /> */}
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              {/* <h3 className='mb-20'>Data List2(UiDataList)</h3>
              <UiDataList
                items={DatalistItems}
                className='mt-30'
                checkboxOption={true}
              /> */}
            </div>
          </div>

          {/* title Box */}
          <div id='target-box' className={style.gc__heading}>
            박스(UiBox)
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={`${style.gl__preview}`}>
              <div className={style.gapGroup}>
                <UiBox
                  desc={[
                    [
                      {
                        text: '텍스트 ',
                      },
                    ],
                    [{ text: '텍스트', point: true }],
                    [
                      {
                        text: '텍스트',
                      },
                    ],
                  ]}
                />
                <UiBox
                  title='타이틀'
                  desc={[
                    [
                      {
                        text: '텍스트 ',
                      },
                    ],
                    [{ text: '텍스트', point: true }],
                    [
                      {
                        text: '텍스트',
                      },
                    ],
                  ]}
                />
                <UiBox
                  title='타이틀'
                  type='ul'
                  boxItems={['내용', '내용', '내용']}
                  listClassName='ul -bullet'
                />
                <UiBox
                  isTextCenter={true}
                  desc={[
                    [
                      {
                        text: '텍스트',
                      },
                    ],
                  ]}
                  textClassNames='fc-3'
                  className='-sm'
                />
              </div>
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={`${style.gl__preview}`}>
              <div className={style.gapGroup}>
                <UiBox
                  desc={[
                    [
                      {
                        text: '텍스트 ',
                      },
                    ],
                    [{ text: '텍스트', point: true }],
                    [
                      {
                        text: '텍스트',
                      },
                    ],
                  ]}
                  className='line-box'
                />
                <UiBox
                  title='타이틀'
                  isTitleCenter={true}
                  desc={[
                    [
                      {
                        text: '텍스트 ',
                      },
                    ],
                    [{ text: '텍스트', point: true }],
                    [
                      {
                        text: '텍스트',
                      },
                    ],
                  ]}
                  className='line-box'
                />
                <UiBox
                  title='타이틀'
                  isTitleCenter={true}
                  type='ul'
                  boxItems={['텍스트', '텍스트']}
                  listClassName='ul -bullet'
                  className='line-box'
                />
                <UiBox
                  isTextCenter={true}
                  desc={[
                    [
                      {
                        text: '텍스트',
                      },
                    ],
                  ]}
                  textClassNames='fc-3'
                  className='line-box -xs'
                />
              </div>
            </div>
          </div>

          {/* title icon */}
          <div id='target-icon' className={style.gc__heading}>
            icon(UiIcon)
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-20'>은행</h3>
              <div className={style.iconBox}>
                {bankCodeList.map((code) => (
                  <UiIcon key={code} bankCode={code} />
                ))}
              </div>
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-20'>증권</h3>
              <div className={style.iconBox}>
                {bankCodeList2.map((code) => (
                  <UiIcon key={code} bankCode={code} />
                ))}
              </div>
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-20'>보험</h3>
              <div className={style.iconBox}>
                {bankCodeList3.map((code) => (
                  <UiIcon key={code} bankCode={code} />
                ))}
              </div>
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-20'>카드사</h3>
              <div className={style.iconBox}>
                {bankCodeList4.map((code) => (
                  <UiIcon key={code} bankCode={code} />
                ))}
              </div>
            </div>
          </div>
          <div className={`${style.gl__item} ${style['-x2']}`}>
            <div className={style.gl__preview}>
              <h3 className='mb-20'>캐피탈</h3>
              <div className={style.iconBox}>
                {bankCodeList5.map((code) => (
                  <UiIcon key={code} bankCode={code} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuideList;
