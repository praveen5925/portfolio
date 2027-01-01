import { Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function TopBar({ onDownloadCV }) {
  return (
    <header className="top-bar">
      <div className="status-badge" aria-label={`Status: ${PROFILE.availability}`}>
        <span className="status-dot" aria-hidden="true" />
        <span>{PROFILE.availability}</span>
      </div>

      <a
        id="download-cv-btn"
        className="cv-button"
        href={PROFILE.cvUrl}
        download={PROFILE.cvFilename}
        onClick={onDownloadCV}
      >
        <Download size={15} strokeWidth={2.4} aria-hidden="true" />
        <span>Download CV</span>
      </a>
    </header>
  );
}
