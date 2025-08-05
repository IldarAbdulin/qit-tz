import { useRef } from 'react';
import { PANEL_STATES } from '../../shared/config/panel-state.config';

interface BottomPanelProps {
  state: string;
  onClick: () => void;
  onSwipeUp: () => void;
  onSwipeDown: () => void;
}

export const BottomPanel = ({
  state,
  onClick,
  onSwipeUp,
  onSwipeDown,
}: BottomPanelProps) => {
  const touchStartY = useRef<number | null>(null);
  const mouseStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;

    const endY = e.changedTouches[0].clientY;
    const deltaY = touchStartY.current - endY;

    handleSwipe(deltaY);
    touchStartY.current = null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    mouseStartY.current = e.clientY;

    const handleMouseUp = (upEvent: MouseEvent) => {
      if (mouseStartY.current === null) return;

      const deltaY = mouseStartY.current - upEvent.clientY;
      handleSwipe(deltaY);

      mouseStartY.current = null;
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleSwipe = (deltaY: number) => {
    if (deltaY > 30) {
      onSwipeUp();
    } else if (deltaY < -30) {
      onSwipeDown();
    }
  };

  const getHeight = () => {
    switch (state) {
      case PANEL_STATES.MIN:
        return '10vh';
      case PANEL_STATES.HALF:
        return '50vh';
      case PANEL_STATES.FULL:
        return '90vh';
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      className="panel"
      style={{
        height: getHeight(),
        cursor: state === PANEL_STATES.MIN ? 'pointer' : 'grab',
        userSelect: 'none',
      }}
    >
      <div style={{ padding: '8px', cursor: 'pointer' }} onClick={onClick}>
        <div className="identificator" />
      </div>

      <input type="text" placeholder="Поиск..." className="search-input" />

      {(state === PANEL_STATES.HALF || state === PANEL_STATES.FULL) && (
        <div className="grid">
          {[...Array(6)].map((_, idx) => (
            <div className="grid-item" key={idx} />
          ))}
        </div>
      )}

      {state === PANEL_STATES.FULL && (
        <p className="full-text">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur,
          eos laudantium ratione at ut mollitia deserunt commodi totam sequi
          dolor, ipsa veniam. Quae doloribus sunt, voluptas laborum rem
          laudantium necessitatibus eaque obcaecati aspernatur dolorum aut?
          Illum incidunt similique excepturi. Fuga rerum iure delectus ex est
          labore cumque, in error cupiditate, maiores ea mollitia alias repellat
          voluptates iste ratione unde minus, accusantium incidunt dolore. Earum
          libero sapiente eum eligendi harum deserunt veniam, modi temporibus
          laboriosam dignissimos eveniet voluptas nemo repudiandae soluta iure
          quaerat explicabo minima culpa laborum ipsa. Ab iste accusantium,
          nesciunt doloribus assumenda distinctio sint delectus praesentium
          aliquam, quaerat itaque modi, dignissimos amet voluptatum quidem ex
          doloremque? Repellat sit hic perspiciatis. Nihil quasi sed ipsum ad
          ullam, delectus voluptatibus placeat obcaecati facilis odio voluptatem
          commodi quis magnam accusamus asperiores nemo? Optio quidem inventore
          aliquid velit modi ex quos, totam harum unde voluptate accusamus
          libero commodi. Eum eveniet reiciendis praesentium! Repudiandae.
        </p>
      )}
    </div>
  );
};
