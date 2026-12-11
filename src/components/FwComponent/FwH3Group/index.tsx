import style from './style.module.css';

// interface FwH3GroupProps {
//   title: string;
// }

export const FwH3Group = ({ title }: { title: string }) => {
  return (
    <div className={style['h3-group']}>
      <h2 className={style['h3']}>{title}</h2>
    </div>
  );
};

export default FwH3Group;
