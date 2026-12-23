import { createRoot } from 'react-dom/client';
import '../royal/royal.css';
import { ROYAL_CONFIG } from '../royal/config';
import { RoyalShell } from '../royal/RoyalShell';
import { weddingAudio } from '../../utils/audio';
import { BookIntro } from './BookIntro';

function BookEdition() {
  return (
    <RoyalShell
      editionName="Royal 3D Book Invitation"
      playOpenSfx={() => weddingAudio.playPageRustle()}
      renderIntro={({ stage, onOpen }) => (
        <BookIntro
          monogram={ROYAL_CONFIG.monogram}
          groomFull={ROYAL_CONFIG.groomFull}
          brideFull={ROYAL_CONFIG.brideFull}
          blessingArabic={ROYAL_CONFIG.blessingArabic}
          blessingTransliteration={ROYAL_CONFIG.blessingTransliteration}
          weddingDateDisplay="23 August 2024"
          stage={stage}
          onOpen={onOpen}
        />
      )}
    />
  );
}

createRoot(document.getElementById('root')!).render(<BookEdition />);
