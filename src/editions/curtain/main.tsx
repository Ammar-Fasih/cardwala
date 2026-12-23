import { createRoot } from 'react-dom/client';
import '../royal/royal.css';
import { ROYAL_CONFIG } from '../royal/config';
import { RoyalShell } from '../royal/RoyalShell';
import { weddingAudio } from '../../utils/audio';
import { CurtainPullIntro } from './CurtainPullIntro';

function CurtainEdition() {
  return (
    <RoyalShell
      editionName="Royal Curtain Invitation"
      playOpenSfx={() => weddingAudio.playCurtainWhoosh()}
      renderIntro={({ stage, onOpen }) => (
        <CurtainPullIntro
          monogram={ROYAL_CONFIG.monogram}
          groomFull={ROYAL_CONFIG.groomFull}
          brideFull={ROYAL_CONFIG.brideFull}
          blessingTransliteration={ROYAL_CONFIG.blessingTransliteration}
          weddingDateDisplay="23 August 2024"
          stage={stage}
          onOpen={onOpen}
        />
      )}
    />
  );
}

createRoot(document.getElementById('root')!).render(<CurtainEdition />);
