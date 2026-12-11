import { KeyboardEvent, useState } from 'react';
// 1.공통 헤더 컴포넌트
import { FwHeader } from '../../../components/FwComponent/FwHeader';
// 2.프로그레스 컴포넌트
import { FwProgress } from '../../../components/FwComponent/FwProgress';
// 3.타이틀 그룹 컴포넌트
import { FwH2Group } from '../../../components/FwComponent/FwH2Group';
// 4.라디오 그룹 컴포넌트
import { FwRadioGroup } from '../../../components/FwComponent/FwRadioGroup';

// 6.툴팁 컴포넌트
import { FwTooltip } from '../../../components/FwComponent/FwTooltip';
// 7.스위치 컴포넌트
import { FwSwitch } from '../../../components/FwComponent/FwSwitch';
// 8.상품 액션 버튼 컴포넌트
import { ProductActionButtons } from '../../../components/FwComponent/ProductActionButtons';
// 9.탭 컴포넌트
import { FwSegments } from '../../../components/FwComponent/FwSegments';
// 10.금액 필드 컴포넌트
import { FwAmountField } from '../../../components/FwComponent/FwAmountField';
// 최대 단계 수
const MAX_STEP = 12;
// 단계별 클래스 이름 생성 함수
const stepClassName = (step: number, currentStep: number) =>
  `step-area${currentStep === step ? ' -show' : ''}`;

export const AType = () => {
  // 현재 단계 상태
  const [currentStep, setCurrentStep] = useState(1);
  // 만기알림 정보 수신 여부 스위치 상태
  const [switchMaturityOn, setSwitchMaturityOn] = useState(true);
  // 쿠폰 정보 수신 여부 스위치 상태
  const [switchCouponOn, setSwitchCouponOn] = useState(true);
  // NH포인트 정보 수신 여부 스위치 상태
  const [switchNhPointOn, setSwitchNhPointOn] = useState(true);
  // 지점 직원 정보 수신 여부 스위치 상태
  const [switchBranchStaffOn, setSwitchBranchStaffOn] = useState(true);
  // 계약서류 받는 방법 탭 상태
  const [tabValue, setTabValue] = useState('email');

  const goToStep = (step: number) => {
    const safeStep = Math.min(Math.max(step, 1), MAX_STEP);
    setCurrentStep(safeStep);
  };
  // 다음 단계 버튼 클릭 핸들러
  const nextStep = () => goToStep(currentStep + 1);
  // 뒤로 가기 버튼 클릭 핸들러
  const goBack = () => window.history.back();
  // 취소 버튼 클릭 핸들러
  const onCancel = () => {
    goToStep(1);
  };
  // 인풋입력 다음 단계  핸들러
  const handleEnterGoToStep =
    (step: number) => (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        goToStep(step);
      }
    };

  return (
    <div className='page'>
      <div className='container'>
        {/* 헤더 영역 */}
        <FwHeader
          title='타이틀'
          showBack={true}
          showHome={false}
          rightText='취소'
          onBack={goBack}
          onAction={onCancel}
          leftSlot={
            <button type='button' className='func -home'>
              <span className='hide'>홈</span>
            </button>
          }
          rightSlot={
            <button type='button' className='func -menu'>
              <span className='hide'>전체메뉴</span>
            </button>
          }
        />

        <main className='contents'>
          <div className='content progress-layout'>
            {/* 프로그레스 */}
            <FwProgress current={currentStep} max={MAX_STEP} />

            <div className='show-wrap'>
              <div id='page1' className={stepClassName(1, currentStep)}>
                {/* 타이틀 */}
                <FwH2Group lines={['첫번째 줄', '두번째 줄']} />
                <FwRadioGroup
                  name='period'
                  options={[
                    { value: '1개월', label: '1개월' },
                    { value: '2개월', label: '2개월' },
                    { value: '3개월', label: '3개월' },
                    { value: '4개월', label: '4개월' },
                  ]}
                  defaultValue='1개월'
                  itemsPerRow={4}
                  ariaLabel='기간 선택'
                  onChange={(value) => goToStep(2)}
                />
                <div className='mt-10'>
                  <FwAmountField
                    mode='input'
                    showLabel={false}
                    type='text'
                    placeholder='직접입력'
                    onKeyDown={handleEnterGoToStep(4)}
                  />
                </div>
              </div>

              <div id='page2' className={stepClassName(2, currentStep)}>
                {/* 타이틀 */}
                <FwH2Group lines={['첫번째 줄']} />
                <div className='box-radios -half'>
                  <div className='box-radio' id='b_page2'>
                    <input
                      type='radio'
                      name='period-point-color'
                      id='box-radio1-point-color-1'
                      onChange={() => goToStep(3)}
                    />
                    <label htmlFor='box-radio1-point-color-1'>만기</label>
                  </div>
                  <div className='box-radio'>
                    <input
                      type='radio'
                      name='period-point-color'
                      id='box-radio1-point-color-2'
                      onChange={() => goToStep(3)}
                    />
                    <label htmlFor='box-radio1-point-color-2'>매월</label>
                  </div>
                </div>
              </div>

              <div id='page3' className={stepClassName(3, currentStep)}>
                {/* 타이틀 */}
                <FwH2Group lines={['첫번째 줄']} />
                <div id='b_page3'>
                  <FwAmountField
                    mode='input'
                    showLabel={false}
                    type='tel'
                    onKeyDown={handleEnterGoToStep(4)}
                    showClearButton={false}
                    infoText='10만원~10억 입력가능'
                  />
                </div>
              </div>

              <div id='page4' className={stepClassName(4, currentStep)}>
                {/* 타이틀 */}
                <FwH2Group lines={['첫번째 줄']} />
                <div className='box-radios -half'>
                  <div className='box-radio'>
                    <input
                      type='radio'
                      className='p4-op1'
                      name='period-point-color'
                      id='box-radio1-point-color-14442'
                      onChange={() => goToStep(5)}
                    />
                    <label htmlFor='box-radio1-point-color-14442'>신청</label>
                  </div>
                  <div className='box-radio'>
                    <input
                      type='radio'
                      name='period-point-color'
                      id='box-radio1-point-color-12122'
                      onChange={() => goToStep(5)}
                    />
                    <label htmlFor='box-radio1-point-color-12122'>미신청</label>
                  </div>
                </div>
              </div>

              <div id='page5' className={stepClassName(5, currentStep)}>
                {/* 타이틀 */}
                <FwH2Group lines={['첫번째 줄']} />
                <div className='account'>
                  <button
                    type='button'
                    data-bankcode='011'
                    className='info'
                    onClick={() => goToStep(7)}
                  >
                    <span className='name'>
                      <span>NH페이모아통장</span>
                    </span>
                    <span className='account-number'>
                      <span>NH농협</span>
                      <span className='number'>111-1234-5678-99</span>
                    </span>
                  </button>
                </div>
                <div className='account'>
                  <button
                    type='button'
                    data-bankcode='011'
                    className='info'
                    onClick={() => goToStep(7)}
                  >
                    <span className='name'>
                      <span>NH페이모아통장</span>
                    </span>
                    <span className='account-number'>
                      <span>NH농협</span>
                      <span className='number'>111-1234-5678-99</span>
                    </span>
                  </button>
                </div>
              </div>

              <div id='page7' className={stepClassName(7, currentStep)}>
                {/* 타이틀 */}
                <FwH2Group lines={['첫번째 줄']} />
                <div className='field'>
                  <div className='title-group'>
                    <div className='inner'>
                      <span className='title'>만기알림신청이란</span>
                      {/* 툴팁 */}
                      <FwTooltip
                        triggerText='도움말'
                        title='만기알림신청이란'
                        items={[
                          '만기알림신청이란',
                          '만기알림신청이란',
                          '만기알림신청이란',
                        ]}
                        onOpen={() => console.log('열림')}
                        onClose={() => console.log('닫힘')}
                        onPanelClick={() => console.log('패널 클릭')}
                      />
                    </div>
                    {/* 스위치 */}
                    <FwSwitch
                      id='switch2'
                      className='-sm'
                      checked={switchMaturityOn}
                      onChange={setSwitchMaturityOn}
                      label='만기알림신청'
                    />
                  </div>
                </div>
                <div className='field'>
                  <label htmlFor='mobile-number' className='label'>
                    휴대폰 번호
                  </label>
                  <div className='text'>
                    <input
                      type='text'
                      id='mobile-number'
                      defaultValue='010-5000-1234'
                      placeholder='입력하세요'
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div id='page8' className={stepClassName(8, currentStep)}>
                {/* 타이틀 */}
                <FwH2Group lines={['첫번째 줄']} />
                <div className='field'>
                  <label htmlFor='email' className='label'>
                    계약서류 받는 방법
                  </label>
                  {/* 탭 */}
                  <FwSegments
                    value={tabValue}
                    onChange={setTabValue}
                    tabs={[
                      {
                        value: 'email',
                        label: '이메일',
                        panel: (
                          <div className='field'>
                            <label htmlFor='email' className='label -textless'>
                              이메일
                            </label>
                            <div className='mix'>
                              <div
                                className='text -textless'
                                data-clear='false'
                              >
                                <input
                                  type='text'
                                  id='email'
                                  title='이메일 아이디'
                                />
                              </div>
                              <div className='at'>@</div>
                              <div className='select'>
                                <button type='button'>gmail.com</button>
                              </div>
                            </div>
                          </div>
                        ),
                      },
                      {
                        value: 'sms',
                        label: '문자메시지',
                        panel: (
                          <div className='field'>
                            <label htmlFor='smsName' className='label'>
                              문자메시지
                            </label>
                            <div className='text -textless'>
                              <input
                                type='text'
                                id='smsName'
                                placeholder='이름을 입력하세요'
                              />
                            </div>
                          </div>
                        ),
                      },
                    ]}
                  />
                </div>
              </div>

              <div id='page9' className={stepClassName(9, currentStep)}>
                {/* 타이틀 */}
                <FwH2Group lines={['첫번째 줄']} />
                <div className='title-group'>
                  <div className='inner'>
                    <span className='title'>우대 금리 쿠폰</span>
                  </div>
                  {/* 스위치 */}
                  <FwSwitch
                    id='switch-coupon'
                    checked={switchCouponOn}
                    onChange={setSwitchCouponOn}
                    label='우대 금리 쿠폰'
                  />
                </div>
                <div className='title-group'>
                  <div className='inner'>
                    <span className='title'>NH포인트 사용</span>
                    {/* 툴팁 */}
                    <FwTooltip
                      triggerText='도움말'
                      title='타이틀'
                      items={[
                        '텍스트텍스트텍스트텍스트\n텍스트텍스트텍스트텍스트텍스트텍스트1',
                        '텍스트텍스트텍스트텍스트텍\n스트텍스트텍스트텍스트텍스트텍스트2',
                      ]}
                      onOpen={() => console.log('열림')}
                      onClose={() => console.log('닫힘')}
                      onPanelClick={() => console.log('패널 클릭')}
                    />
                  </div>
                  {/* 스위치 */}
                  <FwSwitch
                    id='switch-nh-point'
                    checked={switchNhPointOn}
                    onChange={setSwitchNhPointOn}
                    label='NH포인트 사용'
                  />
                </div>
                <div className='title-group'>
                  <div className='inner'>
                    <span className='title'>관리점 및 권유직원</span>
                  </div>
                  {/* 스위치 */}
                  <FwSwitch
                    id='switch-branch-staff'
                    checked={switchBranchStaffOn}
                    onChange={setSwitchBranchStaffOn}
                    label='관리점 및 권유직원'
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 하단 다음 버튼 */}
          <ProductActionButtons
            rootClass='b_page5'
            active={true}
            showCancel={false}
            showConfirm={true}
            confirmLabel='다음'
            onConfirm={nextStep}
          />
        </main>
      </div>
    </div>
  );
};
