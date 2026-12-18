import { useState } from 'react';
import { content } from '../content';
import { Avatar, Heading, Icon } from '../ui';
import type { ScreenProps } from '../Prototype';

export function TaskScreen({ go, notify }: ScreenProps) {
  const c = content.task;
  const [checked, setChecked] = useState(c.checklist.map((i) => i.checked));
  const [done, setDone] = useState(false);

  const toggle = (index: number) =>
    setChecked((list) => list.map((v, i) => (i === index ? !v : v)));

  const markDone = () => {
    setChecked((list) => list.map(() => true));
    setDone(true);
  };

  return (
    <div className="rz-scroll">
      <header className="rz-bar">
        <button type="button" className="rz-iconbtn" aria-label={c.back} onClick={() => go('plan')}>
          <Icon name="arrowLeft" />
        </button>
        <p className="rz-label">{c.header}</p>
        <button type="button" className="rz-iconbtn" aria-label={c.edit} onClick={() => notify(c.editToast)}>
          <Icon name="pencil" />
        </button>
      </header>

      <Heading title={c.title} />

      <div className="rz-owner">
        <span className="rz-label">{c.owner}</span>
        <span className="rz-owner__line" aria-hidden="true" />
        <Avatar who="dad" />
        <em className="rz-owner__name">{c.ownerName}</em>
      </div>

      <div className="rz-due">
        <span className="rz-due__day">{c.day}</span>
        <span className="rz-due__meta">
          <span className="rz-label">{c.dueLabel}</span>
          <span>{c.month}</span>
        </span>
      </div>
      <p className="rz-due__weekday">{c.weekday}</p>
      <p className="rz-muted rz-due__time">
        <span>{c.time}</span>
        <span className="rz-divider" aria-hidden="true" />
        <span>{c.reminder}</span>
      </p>

      <section className="rz-card rz-taskcard">
        <p className={`rz-chip rz-chip--soft${done ? ' rz-chip--done' : ''}`} role="status">
          <Icon name="check" size={18} />
          {done ? c.done : c.accepted}
        </p>
        <p className="rz-body">{c.note}</p>
        <ul className="rz-checklist" aria-label={c.checklistLabel}>
          {c.checklist.map((item, i) => (
            <li key={item.label}>
              <label className="rz-check">
                <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} />
                <span className="rz-check__box" aria-hidden="true">
                  <Icon name="check" size={18} />
                </span>
                <span>{item.label}</span>
              </label>
            </li>
          ))}
        </ul>
        <div className="rz-btnrow">
          <button type="button" className="rz-btn rz-btn--dark" onClick={markDone} aria-pressed={done}>
            {done && <Icon name="check" size={20} />}
            {c.doneButton}
          </button>
          <button type="button" className="rz-btn rz-btn--ghost" onClick={() => notify(c.remindToast)}>
            {c.remind}
          </button>
        </div>
      </section>
    </div>
  );
}
