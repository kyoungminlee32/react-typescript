import style from './style.module.css';

// interface UiH3GroupProps {
//   title: string;
// }

export const UiH3Group = ({ title }: { title: string }) => {
  return (
    <div className={style['h3-group']}>
      <h2 className={style['h3']}>{title}</h2>
    </div>
  );
};

export default UiH3Group;
