import { useState, type FormEvent } from 'react';
import { content } from '../content';
import { Avatar, Blob, Heading, Icon, Logo } from '../ui';
import type { ScreenProps } from '../Prototype';
import { useTimers } from './useTimers';

type Sent = { id: number; text: string; read: boolean };

export function ChatScreen(_props: ScreenProps) {
  const c = content.chat;
  const later = useTimers();
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState<Sent[]>([]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const id = Date.now();
    setSent((list) => [...list, { id, text, read: false }]);
    setDraft('');
    later(() => setSent((list) => list.map((m) => (m.id === id ? { ...m, read: true } : m))), 1500);
  };

  return (
    <div className="rz-scroll rz-scroll--chat">
      <Blob variant="chat" />
      <header className="rz-top">
        <div className="rz-person">
          <Avatar who="dad" size="lg" />
          <div>
            <p className="rz-person__name">{c.name}</p>
            <p className="rz-muted rz-small">{c.thread}</p>
          </div>
        </div>
        <Logo />
      </header>

      <p className="rz-chip rz-chip--soft">
        <Icon name="check" size={18} />
        {c.status}
      </p>
      <Heading title={c.title} />
      <p className="rz-sub">{c.subtitle}</p>

      <div className="rz-thread">
        <p className="rz-stamp">{c.stamp}</p>
        {c.messages.map((m, i) => (
          <div key={i} className={`rz-msg rz-msg--${m.from}`}>
            <p className="rz-bubble">{m.text}</p>
            {m.status && <p className="rz-msg__status">{m.status}</p>}
          </div>
        ))}

        <div className="rz-system">
          <span className="rz-system__icon">
            <Icon name="check" size={20} />
          </span>
          <div>
            <p className="rz-system__title">{c.system.title}</p>
            <p className="rz-muted">{c.system.text}</p>
          </div>
        </div>

        {sent.map((m) => (
          <div key={m.id} className="rz-msg rz-msg--me rz-msg--new">
            <p className="rz-bubble">{m.text}</p>
            <p className="rz-msg__status" aria-live="polite">
              {m.read ? c.read : c.sent}
            </p>
          </div>
        ))}
      </div>

      <form className="rz-composer" onSubmit={submit}>
        <label className="rz-sr" htmlFor="rz-chat-input">
          {c.inputLabel}
        </label>
        <input
          id="rz-chat-input"
          className="rz-composer__input"
          value={draft}
          placeholder={c.placeholder}
          onChange={(e) => setDraft(e.target.value)}
          autoComplete="off"
        />
        <button type="submit" className="rz-iconbtn rz-iconbtn--dark" aria-label={c.send}>
          <Icon name="arrowRight" />
        </button>
      </form>
    </div>
  );
}
