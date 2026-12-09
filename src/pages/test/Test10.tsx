import React, { useState } from 'react';
import './Test10.scss';

const DynamicMasonry = () => {
  const [columnCount, setColumnCount] = useState(4);

  const [items, setItems] = useState([
    { id: '1', title: 'A', height: '180px', bgClass: 'bg-red' },
    { id: '2', title: 'B', height: '110px', bgClass: 'bg-blue' },
    { id: '3', title: 'C', height: '240px', bgClass: 'bg-green' },
    { id: '4', title: 'D', height: '150px', bgClass: 'bg-yellow' },
    { id: '5', title: 'E', height: '200px', bgClass: 'bg-purple' },
    { id: '6', title: 'F', height: '130px', bgClass: 'bg-pink' },
  ]);

  const handleShuffle = () => {
    setItems((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* 컨트롤 버튼부 */}
      <div className="controls">
        <button onClick={() => setColumnCount(prev => (prev === 4 ? 5 : 4))}>
          현재 컬럼 개수: {columnCount}개 (클릭해서 4/5 전환)
        </button>
        <button onClick={handleShuffle}>
          순서 섞기 (Shuffle)
        </button>
      </div>

      {/* Masonry 컨테이너 */}
      <div 
        className="masonry-container"
        style={{ columnCount: columnCount }}
      >
        {items.map((item, index) => (
          <div
            key={item.id} // 고유 key가 유지되면서 순서가 바뀔 때 리액트가 요소를 추적하여 애니메이션 적용
            className={`masonry-item ${item.bgClass}`}
            style={{ height: item.height }}
          >
            {item.title} ({index + 1})
          </div>
        ))}
      </div>
    </div>
  );
};

export default DynamicMasonry;