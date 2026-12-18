import { useState } from 'react';
import { content } from '../content';
import { Avatar, Blob, Heading, Icon, Logo } from '../ui';
import type { ScreenProps } from '../Prototype';
import { Sheet } from './Sheet';

export function ExpensesScreen(_props: ScreenProps) {
  const c = content.expenses;
  const [split, setSplit] = useState<[number, number]>(c.splits[0]);
  const [showSplits, setShowSplits] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const mine = Math.round((c.total * split[0]) / 100);
  const dads = c.total - mine;

  return (
    <>
      <div className="rz-scroll">
        <Blob variant="money" />
        <header className="rz-top">
          <p className="rz-label">{c.header}</p>
          <Logo />
        </header>

        <p className="rz-chip">
          <Avatar who="dad" size="sm" />
          {c.addedBy}
        </p>
        <Heading title={c.title} />

        <p className="rz-amount">
          {c.total}
          <span className="rz-amount__cur">{c.currency}</span>
        </p>

        <div className="rz-shares" aria-live="polite">
          <div className="rz-share rz-share--me">
            <span className="rz-share__who">{c.share(c.you, split[0])}</span>
            <span className="rz-share__amt">{c.money(mine)}</span>
          </div>
          <div className="rz-share rz-share--dad">
            <span className="rz-share__who">{c.share(c.dad, split[1])}</span>
            <span className="rz-share__amt">{c.money(dads)}</span>
          </div>
        </div>

        <div className="rz-receipt-row">
          <Icon name="receipt" />
          <div className="rz-receipt-row__text">
            <p className="rz-strong">{c.receipt.title}</p>
            <p className="rz-muted rz-small">{c.receipt.meta}</p>
          </div>
          <button
            type="button"
            className="rz-link"
            aria-label={c.receipt.openLabel}
            onClick={() => setReceiptOpen(true)}
          >
            {c.receipt.open}
          </button>
        </div>

        <section className="rz-card rz-ask" aria-live="polite">
          {accepted ? (
            <>
              <span className="rz-system__icon rz-system__icon--lg">
                <Icon name="check" size={24} />
              </span>
              <p className="rz-ask__done">{c.settled}</p>
              <p className="rz-chip rz-chip--soft">{c.balance}</p>
            </>
          ) : (
            <>
              <h2 className="rz-ask__title">{c.ask.title}</h2>
              <p className="rz-muted rz-body">{c.ask.text(mine)}</p>
              {showSplits && (
                <div className="rz-chips" role="radiogroup" aria-label={c.ask.splitsLabel}>
                  {c.splits.map(([a, b]) => (
                    <button
                      key={a}
                      type="button"
                      role="radio"
                      aria-checked={split[0] === a}
                      className="rz-chipbtn"
                      onClick={() => setSplit([a, b])}
                    >
                      {c.splitLabel(a, b)}
                    </button>
                  ))}
                </div>
              )}
              <div className="rz-btnrow">
                <button type="button" className="rz-btn rz-btn--dark" onClick={() => setAccepted(true)}>
                  {c.ask.accept}
                </button>
                <button
                  type="button"
                  className="rz-btn rz-btn--ghost"
                  aria-expanded={showSplits}
                  onClick={() => setShowSplits((v) => !v)}
                >
                  {c.ask.other}
                </button>
              </div>
            </>
          )}
        </section>
      </div>

      {receiptOpen && (
        <Sheet labelledBy="rz-receipt-title" onClose={() => setReceiptOpen(false)}>
          <div className="rz-sheet__head">
            <h2 className="rz-sheet__title" id="rz-receipt-title">
              {c.receipt.title}
            </h2>
            <button
              type="button"
              className="rz-iconbtn rz-iconbtn--outline"
              aria-label={content.ui.close}
              onClick={() => setReceiptOpen(false)}
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="rz-paper">
            <p className="rz-strong">{c.receipt.shop}</p>
            <p className="rz-muted rz-small">{c.receipt.date}</p>
            <ul className="rz-paper__lines">
              {c.receipt.lines.map((l) => (
                <li key={l.label}>
                  <span>{l.label}</span>
                  <span>{c.money(l.amount)}</span>
                </li>
              ))}
            </ul>
            <p className="rz-paper__sum">
              <span>{c.receipt.sum}</span>
              <span>{c.money(c.total)}</span>
            </p>
          </div>
        </Sheet>
      )}
    </>
  );
}
