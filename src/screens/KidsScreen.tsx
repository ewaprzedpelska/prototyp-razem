import { useState } from 'react';
import { content } from '../content';
import { Blob, Heading, Icon } from '../ui';
import type { ScreenProps } from '../Prototype';
import { Sheet } from './Sheet';

type Photo = { id: number; tone: number; by: 'me' | 'dad' };

// Initial album: 10 photos, 4 from me and 6 from dad, newest first.
const INITIAL: Photo[] = (['dad', 'dad', 'me', 'dad', 'me', 'dad', 'me', 'dad', 'me', 'dad'] as const).map(
  (by, i) => ({ id: i, tone: i % 6, by }),
);
const VISIBLE = 5;

export function KidsScreen({ notify }: ScreenProps) {
  const c = content.kids;
  const [childId, setChildId] = useState(c.children[0].id);
  const [photos, setPhotos] = useState<Photo[]>(INITIAL);
  const [albumOpen, setAlbumOpen] = useState(false);

  const child = c.children.find((k) => k.id === childId) ?? c.children[0];
  const mine = photos.filter((p) => p.by === 'me').length;
  const dads = photos.length - mine;
  // The "+N" tile stands in for the sixth photo, so it counts what is not shown.
  const hidden = Math.max(photos.length - VISIBLE - 1, 0);

  const addPhoto = () => {
    setPhotos((list) => [{ id: Date.now(), tone: (list.length + 2) % 6, by: 'me' }, ...list]);
    notify(c.addedToast);
  };

  return (
    <>
      <div className="rz-scroll">
        <header className="rz-top">
          <p className="rz-label">{c.header}</p>
          <div className="rz-segment" role="radiogroup" aria-label={c.switchLabel}>
            {c.children.map((k) => (
              <button
                key={k.id}
                type="button"
                role="radio"
                aria-checked={k.id === childId}
                className="rz-segment__opt"
                onClick={() => setChildId(k.id)}
              >
                {k.name}
              </button>
            ))}
          </div>
        </header>

        <div className="rz-hero">
          <Blob variant="hero" />
          <p className="rz-hero__tag">
            {child.name}, {child.age}
          </p>
        </div>

        <Heading title={c.title} />

        <div className="rz-album-head">
          <div>
            <p className="rz-strong" aria-live="polite">
              {c.eventLine(child.genitive)}
            </p>
            <p className="rz-muted rz-small" aria-live="polite">
              {c.stats(photos.length, mine, dads)}
            </p>
          </div>
          <button type="button" className="rz-fab" aria-label={c.add} onClick={addPhoto}>
            <Icon name="plus" size={28} />
          </button>
        </div>

        <ul className="rz-grid">
          {photos.slice(0, VISIBLE).map((p) => (
            <li key={p.id} className={`rz-tile rz-tone-${p.tone}`}>
              <span className="rz-tile__cap">{c.photo}</span>
              <span className="rz-sr">{c.photoBy[p.by]}</span>
            </li>
          ))}
          <li>
            <button type="button" className="rz-tile rz-tile--more" onClick={() => setAlbumOpen(true)}>
              <span className="rz-tile__num">{c.more(hidden)}</span>
              <span>{c.moreLabel}</span>
            </button>
          </li>
        </ul>
      </div>

      {albumOpen && (
        <Sheet labelledBy="rz-album-title" onClose={() => setAlbumOpen(false)} className="rz-sheet--full">
          <div className="rz-sheet__head">
            <div>
              <h2 className="rz-sheet__title" id="rz-album-title">
                {c.albumTitle}
              </h2>
              <p className="rz-muted rz-small">{c.albumCount(photos.length)}</p>
            </div>
            <button
              type="button"
              className="rz-iconbtn rz-iconbtn--outline"
              aria-label={content.ui.close}
              onClick={() => setAlbumOpen(false)}
            >
              <Icon name="close" />
            </button>
          </div>
          <ul className="rz-grid rz-grid--album">
            {photos.map((p) => (
              <li key={p.id} className={`rz-tile rz-tone-${p.tone}`}>
                <span className="rz-tile__cap">{c.photo}</span>
                <span className="rz-sr">{c.photoBy[p.by]}</span>
              </li>
            ))}
          </ul>
        </Sheet>
      )}
    </>
  );
}
