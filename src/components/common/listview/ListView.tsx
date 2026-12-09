
import { useState } from "react";

interface ListMoreViewProps {
  children: React.ReactNode[];
  initialCount?: number;
  loadCount?: number;
  max?: number;
  renderButton?: (onClick: () => void) => React.ReactNode;
}

function ListMoreView({
  children,
  initialCount = 5,
  loadCount = 5,
  max = Infinity,
  renderButton,
}: ListMoreViewProps) {
  const [count, setCount] = useState(initialCount);

  const visibleCount = Math.min(count, max, children.length);

  const loadMore = () => {
    setCount(prev => prev + loadCount);
  };

  return (
    <>
      {children.slice(0, visibleCount)}

      {visibleCount < Math.min(max, children.length) &&
        (renderButton ? (
          renderButton(loadMore)
        ) : (
          <button onClick={loadMore}>더 보기</button>
        ))}
    </>
  );
}

export default ListMoreView;
{/*  
<ListMoreView
  initialCount={3}
  loadCount={2}
  max={8}
  renderButton={(onClick) => (
    <button
      onClick={onClick}
      className="my-custom-button"
    >
      게시글 더 보기 +
    </button>
  )}
>
  {list.map(item => (
    <div key={item.id}>{item.title}</div>
  ))}
</ListMoreView>
*/}

