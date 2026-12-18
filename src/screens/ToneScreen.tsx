import { useEffect, useRef, useState } from 'react';
import { content } from '../content';
import { Heading, Icon } from '../ui';
import type { ScreenProps } from '../Prototype';
import { Sheet } from './Sheet';

type Mode = 'draft' | 'editing' | 'sent';

export function ToneScreen({ go }: ScreenProps) {
  const c = content.tone;
  const original = c.draft.map((p) => p.text).join('');
  const [sheetOpen, setSheetOpen] = useState(true);
  const [mode, setMode] = useState<Mode>('draft');
  const [text, setText] = useState(original);
  const [sent, setSent] = useState<string | null>(null);
  const editor = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (mode === 'editing') editor.current?.focus();
  }, [mode]);

  const send = (message: string) => {
    if (!message.trim()) return;
    setSent(message.trim());
    setMode('sent');
    setSheetOpen(false);
  };

  return (
    <>
      <div className="rz-scroll">
        <header className="rz-bar rz-bar--start">
          <button type="button" className="rz-iconbtn" aria-label={c.backLabel} onClick={() => go('chat')}>
            <Icon name="arrowLeft" />
          </button>
          <p className="rz-person__name">{c.back}</p>
        </header>

        <div className="rz-thread rz-thread--tight">
          <div className="rz-msg rz-msg--dad">
            <p className="rz-bubble">{c.dadMessage}</p>
          </div>

          {mode === 'draft' && (
            <div className="rz-msg rz-msg--me">
              <p className="rz-label rz-draft__label">{c.draftLabel}</p>
              <p className="rz-bubble rz-bubble--draft">
                {c.draft.map((part, i) =>
                  part.flag ? (
                    <mark key={i} className="rz-flag">
                      {part.text}
                      <span className="rz-sr"> ({c.flagHint})</span>
                    </mark>
                  ) : (
                    <span key={i}>{part.text}</span>
                  ),
                )}
              </p>
              {!sheetOpen && (
                <button type="button" className="rz-link" onClick={() => setSheetOpen(true)}>
                  {c.reopen}
                </button>
              )}
            </div>
          )}

          {mode === 'editing' && (
            <form
              className="rz-msg rz-msg--me rz-editor"
              onSubmit={(e) => {
                e.preventDefault();
                send(text);
              }}
            >
              <label className="rz-label rz-draft__label" htmlFor="rz-tone-editor">
                {c.editLabel}
              </label>
              <textarea
                id="rz-tone-editor"
                ref={editor}
                className="rz-bubble rz-bubble--draft rz-editor__input"
                value={text}
                rows={4}
                onChange={(e) => setText(e.target.value)}
              />
              <button type="submit" className="rz-btn rz-btn--dark rz-btn--sm">
                {c.send}
                <Icon name="arrowRight" size={20} />
              </button>
            </form>
          )}

          {mode === 'sent' && sent && (
            <div className="rz-msg rz-msg--me rz-msg--new">
              <p className="rz-bubble">{sent}</p>
              <p className="rz-msg__status">{c.sent}</p>
            </div>
          )}
        </div>
      </div>

      {sheetOpen && (
        <Sheet labelledBy="rz-tone-title" onClose={() => setSheetOpen(false)} className="rz-sheet--tone">
          <Blob />
          <p className="rz-label rz-kicker">
            <Icon name="wave" size={20} />
            {c.sheet.kicker}
          </p>
          <Heading title={c.sheet.title} as="h2" id="rz-tone-title" className="rz-h1--sheet" />
          <p className="rz-body">{c.sheet.question}</p>
          <div className="rz-calm">
            <p className="rz-label">{c.sheet.calmLabel}</p>
            <p className="rz-body">{c.sheet.calm}</p>
          </div>
          <button type="button" className="rz-btn rz-btn--dark rz-btn--block" onClick={() => send(c.sheet.calm)}>
            {c.sheet.use}
          </button>
          <div className="rz-btnrow rz-btnrow--split">
            <button
              type="button"
              className="rz-btn rz-btn--ghost"
              onClick={() => {
                setText(original);
                setMode('editing');
                setSheetOpen(false);
              }}
            >
              {c.sheet.edit}
            </button>
            <button type="button" className="rz-link" onClick={() => send(original)}>
              {c.sheet.sendAsIs}
            </button>
          </div>
        </Sheet>
      )}
    </>
  );
}

function Blob() {
  return <span className="rz-blob rz-blob--sheet" aria-hidden="true" />;
}
