import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react';
import './styles.css';
import { content, type StageId } from './content';
import { Icon, Logo } from './ui';
import { PlanScreen } from './screens/PlanScreen';
import { ChatScreen } from './screens/ChatScreen';
import { TaskScreen } from './screens/TaskScreen';
import { ToneScreen } from './screens/ToneScreen';
import { KidsScreen } from './screens/KidsScreen';
import { ExpensesScreen } from './screens/ExpensesScreen';
import { EndScreen } from './screens/EndScreen';

export type Screen = StageId | 'end';
export type ScreenProps = {
  go: (screen: Screen) => void;
  notify: (message: string) => void;
};

export type PrototypeProps = {
  /** Phone only, transparent background. Defaults to the `?embed=1` URL param. */
  embed?: boolean;
  /** Show the "Stage n of 6, Next" pill. Defaults to true unless `?guide=0`. */
  guide?: boolean;
  /** Screen to start on. */
  initialScreen?: Screen;
};

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:ital,wght@0,500;0,800;0,900;1,500&display=swap';

function readParam(name: string): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(name);
}

// Makes the component self-sufficient when dropped into another project.
function useFont() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_HREF;
    document.head.appendChild(link);
  }, []);
}

export default function Prototype({ embed, guide, initialScreen = 'plan' }: PrototypeProps) {
  useFont();
  const isEmbed = embed ?? readParam('embed') === '1';
  const showGuide = guide ?? readParam('guide') !== '0';

  const [screen, setScreen] = useState<Screen>(initialScreen);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const stages = content.stages;
  const stageIndex = stages.findIndex((s) => s.id === screen);
  const activeTab = stageIndex >= 0 ? stages[stageIndex].tab : null;

  const go = useCallback((next: Screen) => {
    setToast(null);
    setScreen(next);
  }, []);

  const notify = useCallback((text: string) => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), text });
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const goNext = () => {
    if (stageIndex < 0) return;
    go(stageIndex === stages.length - 1 ? 'end' : stages[stageIndex + 1].id);
  };

  const props: ScreenProps = { go, notify };
  const screens: Record<Screen, ReactElement> = {
    plan: <PlanScreen {...props} />,
    chat: <ChatScreen {...props} />,
    task: <TaskScreen {...props} />,
    tone: <ToneScreen {...props} />,
    kids: <KidsScreen {...props} />,
    expenses: <ExpensesScreen {...props} />,
    end: <EndScreen {...props} />,
  };

  return (
    <div className={`rz-root${isEmbed ? ' rz-root--embed' : ''}`} lang="pl">
      {!isEmbed && (
        <aside className="rz-side">
          <p className="rz-side__kicker">
            <Logo /> · {content.ui.sideKicker}
          </p>
          <h2 className="rz-side__title">{content.ui.sideTitle}</h2>
          <p className="rz-side__intro">{content.ui.sideIntro}</p>
          <ol className="rz-side__list" aria-label={content.ui.stagesLabel}>
            {stages.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  className="rz-side__item"
                  aria-current={screen === s.id ? 'step' : undefined}
                  onClick={() => go(s.id)}
                >
                  <span className="rz-side__num">
                    {content.ui.stageWord} {i + 1}
                  </span>
                  <span className="rz-side__name">{s.label}</span>
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="rz-side__item rz-side__item--end"
                aria-current={screen === 'end' ? 'step' : undefined}
                onClick={() => go('end')}
              >
                <span className="rz-side__name">{content.ui.sideEnd}</span>
              </button>
            </li>
          </ol>
        </aside>
      )}

      <div className="rz-phone">
        <div className="rz-app">
          <div className="rz-screen" key={screen}>
            {screens[screen]}
          </div>

          {showGuide && stageIndex >= 0 && (
            <button type="button" className="rz-guide" onClick={goNext}>
              <span>
                {content.ui.guide(stageIndex + 1, stages.length)} · {content.ui.next}
              </span>
              <Icon name="arrowRight" size={18} />
            </button>
          )}

          {activeTab && (
            <nav className="rz-nav" aria-label={content.ui.navLabel}>
              {content.tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="rz-nav__tab"
                  aria-current={activeTab === t.id ? 'page' : undefined}
                  onClick={() => go(t.stage)}
                >
                  {t.label}
                </button>
              ))}
            </nav>
          )}

          <div className="rz-toast-region" role="status" aria-live="polite">
            {toast && (
              <div className="rz-toast" key={toast.id}>
                <Icon name="check" size={18} />
                {toast.text}
              </div>
            )}
          </div>

          <div className="rz-grain" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
