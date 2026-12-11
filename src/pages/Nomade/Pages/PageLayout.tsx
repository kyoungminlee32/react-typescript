import { useState } from 'react';
import FullPopup from '../Popup/FullPopup';
import pageLayoutStyles from './PageLayout.module.css';
import { ProductActionButtons } from '../../../components/FwComponent/ProductActionButtons';

const PageLayout = () => {
  const [buttonPopup, setButtonPopup] = useState(false);
  const FullPopupOpen = () => {
    setButtonPopup(!buttonPopup);
    document.getElementById('wrap')!.className = 'noScroll';
  };
  return (
    <>
      <div id='wrap'>
        {/* <Header /> */}
        <div id='container'>
          <div className='content' data-role='content'>
            <section className={pageLayoutStyles.withFixedBtn}>
              <div style={{ width: '100%', height: '100%' }}></div>
            </section>
            {/* 하단 다음 버튼 */}
            <ProductActionButtons
              rootClass='b_page5'
              active={true}
              showCancel={false}
              showConfirm={true}
              confirmLabel='Full팝업 열기'
              onConfirm={FullPopupOpen}
            />
          </div>
        </div>
      </div>
      <FullPopup popup={buttonPopup} setPopup={setButtonPopup} />
    </>
  );
};

export default PageLayout;
