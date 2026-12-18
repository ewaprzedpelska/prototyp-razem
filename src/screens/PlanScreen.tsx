import { useEffect, useState } from 'react';
import { content } from '../content';
import { AvatarPair, Blob, Heading, Icon, Logo } from '../ui';
import type { ScreenProps } from '../Prototype';

export function PlanScreen(_props: ScreenProps) {
  const c = content.plan;
  const [day, setDay] = useState(c.eventDay);
  const [seen, setSeen] = useState(false);

  // Simulates sync: the event is sent, then dad's device confirms it was seen.
  useEffect(() => {
    const t = window.setTimeout(() => setSeen(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  const selected = c.days.find((d) => d.num === day) ?? c.days[0];
  const hasEvent = day === c.eventDay;

  return (
    <div className="rz-scroll">
      <Blob variant="plan" />
      <header className="rz-top">
        <Logo />
        <AvatarPair size="lg" />
      </header>

      <p className="rz-chip">{c.today}</p>
      <Heading title={c.title} />
      <p className="rz-lead">{c.lead}</p>

      <div className="rz-week" role="group" aria-label={c.weekLabel}>
        {c.days.map((d) => {
          const cls = [
            'rz-week__day',
            d.num === c.todayNum && 'is-today',
            d.struck && 'is-struck',
            d.num === day && 'is-selected',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <button
              key={d.num}
              type="button"
              className={cls}
              aria-pressed={d.num === day}
              onClick={() => setDay(d.num)}
            >
              <span className="rz-week__d">{d.short}</span>
              <span className="rz-week__n">{d.num}</span>
              {d.struck && <span className="rz-sr">{c.movedFromHint}</span>}
              {d.num === c.todayNum && <span className="rz-sr">{c.todayHint}</span>}
            </button>
          );
        })}
      </div>

      {hasEvent ? (
        <article className="rz-card rz-event" aria-live="polite">
          <div className="rz-event__row">
            <span className="rz-event__date">{selected.full}</span>
            <span className="rz-badge">{c.event.badge}</span>
          </div>
          <p className="rz-event__time">{c.event.time}</p>
          <h2 className="rz-event__name">{c.event.name}</h2>
          <p className="rz-muted">{c.event.place}</p>
          <p className="rz-muted rz-event__old">
            <span className="rz-sr">{c.event.oldDateHint} </span>
            <s>{c.event.oldDate}</s>
          </p>
          <div className="rz-event__foot">
            <span className="rz-event__seen">
              <AvatarPair size="sm" />
              {c.event.seenBy}
            </span>
            <span className={`rz-status${seen ? ' is-done' : ''}`} role="status">
              {seen && <Icon name="check" size={18} />}
              {seen ? c.event.seen : c.event.sending}
            </span>
          </div>
        </article>
      ) : (
        <article className="rz-card rz-empty" aria-live="polite">
          <span className="rz-event__date">{selected.full}</span>
          <h2 className="rz-empty__title">{c.empty.title}</h2>
          <p className="rz-muted">{c.empty.hint}</p>
          <button type="button" className="rz-btn rz-btn--ghost" onClick={() => setDay(c.eventDay)}>
            {c.empty.back}
          </button>
        </article>
      )}
    </div>
  );
}
