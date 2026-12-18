import { content } from '../content';
import { Blob, Heading, Logo } from '../ui';
import type { ScreenProps } from '../Prototype';

export function EndScreen({ go }: ScreenProps) {
  const c = content.end;
  return (
    <div className="rz-scroll rz-scroll--end">
      <Blob variant="end" />
      <Logo />
      <div className="rz-end">
        <Heading title={c.title} className="rz-h1--xl" />
        <p className="rz-lead">{c.text}</p>
        <button type="button" className="rz-btn rz-btn--dark rz-btn--block" onClick={() => go('plan')}>
          {c.restart}
        </button>
      </div>
    </div>
  );
}
