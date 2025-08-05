import { useState } from 'react';
import { MapView } from '../../widgets/map-view';
import { BottomPanel } from '../../widgets/bottom-panel';
import { PANEL_STATES } from '../../shared/config/panel-state.config';

const MainPage = () => {
  const [panelState, setPanelState] = useState(PANEL_STATES.HALF);

  const handleMapInteraction = () => {
    if (panelState !== PANEL_STATES.MIN) setPanelState(PANEL_STATES.MIN);
  };

  const handlePanelClick = () => {
    setPanelState(PANEL_STATES.HALF);
  };

  const handleSwipeUp = () => {
    if (panelState === PANEL_STATES.MIN) setPanelState(PANEL_STATES.HALF);
    else if (panelState === PANEL_STATES.HALF) setPanelState(PANEL_STATES.FULL);
  };

  const handleSwipeDown = () => {
    if (panelState === PANEL_STATES.FULL) setPanelState(PANEL_STATES.HALF);
    else if (panelState === PANEL_STATES.HALF) setPanelState(PANEL_STATES.MIN);
  };

  return (
    <div style={{ height: '100vh', position: 'relative' }}>
      <MapView
        onMapMove={handleMapInteraction}
        onMapClick={handleMapInteraction}
      />
      <BottomPanel
        state={panelState}
        onClick={handlePanelClick}
        onSwipeUp={handleSwipeUp}
        onSwipeDown={handleSwipeDown}
      />
    </div>
  );
};

export default MainPage;
