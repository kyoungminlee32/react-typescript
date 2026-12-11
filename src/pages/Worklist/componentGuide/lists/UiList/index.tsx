import style from './style.module.css';

type ListItem = string | { title: string; text: string };

interface UiListProps {
  type?: string;
  textType?: string;
  items: ListItem[];
  className?: string;
  title?: string;
  text?: string;
}

export const UiList = ({
  items,
  className = '',
  type = '',
  textType = '',
  title = '',
  text = '',
}: UiListProps) => {
  const classNames = className
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => style[name] ?? name)
    .join(' ');

  if (items.length === 0) {
    return null;
  }

  const normalizedDlItems: Array<{ title: string; text: string }> =
    items.length > 0
      ? typeof items[0] === 'string'
        ? (items as string[]).reduce<Array<{ title: string; text: string }>>(
            (acc, current, index) => {
              if (index % 2 === 0) {
                acc.push({
                  title: current,
                  text: (items[index + 1] as string) ?? '',
                });
              }
              return acc;
            },
            []
          )
        : (items as Array<{ title: string; text: string }>)
      : [{ title, text }];

  if (textType === 'dl') {
    return (
      <ol className={classNames}>
        {normalizedDlItems.map((item, index) => (
          <li key={`${item.title}-${item.text}-${index}`}>
            <dl>
              <dt>{item.title}</dt>
              <dd>{item.text}</dd>
            </dl>
          </li>
        ))}
      </ol>
    );
  }

  const listItems = items.map((item, index) => (
    <li key={`${typeof item === 'string' ? item : item.text}-${index}`}>
      {typeof item === 'string' ? item : item.text}
    </li>
  ));

  return type === 'ul' ? (
    <ul className={classNames}>{listItems}</ul>
  ) : type === 'ol' ? (
    <ol className={classNames}>{listItems}</ol>
  ) : null;
};
