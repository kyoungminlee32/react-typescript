import styles from './style.module.css';
import Tutorial from '../../../components/FwComponent/FwSwiper/TutorialSwiper';

interface FullPopupProps {
  popup: boolean;
  setPopup: (value: boolean) => void;
}

const FullPopup = (props: FullPopupProps) => {
  const PopupHide = () => {
    props.setPopup(false);
    document.body.className = '';
  };
  return (
    <>
      <div
        className={
          props.popup
            ? `${styles.modalWrap} ${styles.full} ${styles.show}`
            : `${styles.modalWrap} ${styles.full}`
        }
        id='modalFull'
      >
        <div className={`${styles.modalFull} ${styles.tutorialPop}`}>
          <div className={styles.header}>
            <button
              type='button'
              className={`${styles.btn} ${styles.closeBtn}`}
              id='fullClose'
              onClick={PopupHide}
            >
              <span className={styles.hide}>닫기</span>
            </button>
          </div>
          <div className={styles['modal-contents']} data-role='content'>
            {/* tutorial 슬라이드 */}
            <Tutorial />
          </div>
        </div>
      </div>
    </>
  );
};

export default FullPopup;
