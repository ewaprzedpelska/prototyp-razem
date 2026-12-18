// All user-facing copy lives here. Components must not hardcode Polish text.
// Rule: no en dashes or em dashes anywhere, use commas and colons instead.

export type StageId = 'plan' | 'chat' | 'task' | 'tone' | 'kids' | 'expenses';
export type TabId = 'plan' | 'chat' | 'tasks' | 'expenses' | 'kids';
export type Title = { main: string; em?: string };

const photoWord = (n: number) => {
  const lastTwo = n % 100;
  const last = n % 10;
  if (n === 1) return 'zdjęcie';
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return 'zdjęcia';
  return 'zdjęć';
};

export const content = {
  brand: { name: 'Razem', mark: '®' },

  people: {
    me: { initial: 'I', name: 'Ida' },
    dad: { initial: 'T', name: 'Tata' },
  },

  stages: [
    { id: 'plan', tab: 'plan', label: 'Zmiana terminu' },
    { id: 'chat', tab: 'chat', label: 'Potwierdzenie odbioru' },
    { id: 'task', tab: 'tasks', label: 'Zadanie dla taty' },
    { id: 'tone', tab: 'chat', label: 'Filtr tonu' },
    { id: 'kids', tab: 'kids', label: 'Wspólne zdjęcia' },
    { id: 'expenses', tab: 'expenses', label: 'Podział wydatku' },
  ] as { id: StageId; tab: TabId; label: string }[],

  tabs: [
    { id: 'plan', label: 'Plan', stage: 'plan' },
    { id: 'chat', label: 'Czat', stage: 'chat' },
    { id: 'tasks', label: 'Zadania', stage: 'task' },
    { id: 'expenses', label: 'Wydatki', stage: 'expenses' },
    { id: 'kids', label: 'Dzieci', stage: 'kids' },
  ] as { id: TabId; label: string; stage: StageId }[],

  ui: {
    stageWord: 'Etap',
    guide: (n: number, total: number) => `Etap ${n} z ${total}`,
    next: 'Dalej',
    navLabel: 'Nawigacja aplikacji',
    stagesLabel: 'Etapy Customer Journey',
    sideKicker: 'Prototyp aplikacji',
    sideTitle: 'Customer Journey',
    sideIntro: 'Sześć etapów jednego tygodnia. Kliknij etap albo użyj przycisku Dalej w telefonie.',
    sideEnd: 'Podsumowanie',
    close: 'Zamknij',
    bothAvatars: 'Ida i tata',
  },

  plan: {
    today: 'Wtorek, 15 grudnia',
    title: { main: 'Koncert przeniesiony', em: 'na piątek' } as Title,
    lead: 'Szkoła przesunęła koncert. Dodajesz raz, tata widzi od razu.',
    weekLabel: 'Tydzień od 15 do 21 grudnia',
    todayNum: 15,
    eventDay: 19,
    movedFromHint: 'poprzedni termin',
    todayHint: 'dziś',
    days: [
      { short: 'Pn', num: 15, full: 'Pn, 15 grudnia' },
      { short: 'Wt', num: 16, full: 'Wt, 16 grudnia' },
      { short: 'Śr', num: 17, full: 'Śr, 17 grudnia' },
      { short: 'Cz', num: 18, full: 'Cz, 18 grudnia', struck: true },
      { short: 'Pt', num: 19, full: 'Pt, 19 grudnia' },
      { short: 'So', num: 20, full: 'So, 20 grudnia' },
      { short: 'Nd', num: 21, full: 'Nd, 21 grudnia' },
    ] as { short: string; num: number; full: string; struck?: boolean }[],
    event: {
      badge: 'Termin zmieniony',
      time: '17:30',
      name: 'Koncert świąteczny',
      place: 'Szkoła muzyczna, sala kameralna',
      oldDateHint: 'Poprzedni termin:',
      oldDate: 'czw. 18.12, 18:00',
      seenBy: 'Widzicie oboje',
      sending: 'Wysyłanie…',
      seen: 'Tata zobaczył · 14:02',
    },
    empty: {
      title: 'Brak wydarzeń',
      hint: 'Tego dnia nic nie macie w planie.',
      back: 'Pokaż koncert',
    },
  },

  chat: {
    name: 'Tata',
    thread: 'Wątek: koncert',
    status: 'Status: potwierdzone',
    title: { main: 'Tata potwierdził' } as Title,
    subtitle: 'odbiera młodszą córkę przed koncertem.',
    stamp: 'Dziś, 13:48',
    messages: [
      {
        from: 'me',
        text: 'Koncert jest w piątek o 17:30. Możesz odebrać Alę ze szkoły o 16:30?',
        status: 'Przeczytane 13:51',
      },
      { from: 'dad', text: 'Tak, odbiorę Alę i przyjedziemy razem na koncert.' },
    ] as { from: 'me' | 'dad'; text: string; status?: string }[],
    system: {
      title: 'Tata odbiera Alę · pt, 16:30',
      text: 'Szkoła → koncert. Dodane do planu.',
    },
    placeholder: 'Napisz do taty…',
    inputLabel: 'Wiadomość do taty',
    send: 'Wyślij',
    sent: 'Wysłane',
    read: 'Przeczytane',
  },

  tone: {
    back: 'Tata',
    backLabel: 'Wróć do czatu z tatą',
    dadMessage: 'Nie zdążę dziś do lutnika, zawiozę skrzypce jutro rano.',
    draftLabel: 'Szkic · niewysłane',
    draft: [
      { text: 'Znowu', flag: true },
      { text: ' w ostatniej chwili. ' },
      { text: 'Zawsze', flag: true },
      { text: ' ' },
      { text: 'wszystko', flag: true },
      { text: ' muszę pilnować sama.' },
    ] as { text: string; flag?: boolean }[],
    flagHint: 'może zabrzmieć ostro',
    reopen: 'Pokaż filtr tonu',
    editLabel: 'Popraw szkic wiadomości',
    send: 'Wyślij',
    sent: 'Wysłane',
    sheet: {
      kicker: 'Filtr tonu',
      title: { main: 'Ta wiadomość może zabrzmieć', em: 'ostro.' } as Title,
      question: 'Chcesz ją napisać spokojniej?',
      calmLabel: 'Spokojniejsza wersja',
      calm: 'Okej, dzięki, że dajesz znać. Napisz proszę, jak zawieziesz. Koncert jest w piątek, więc ważne, żeby skrzypce zdążyły wrócić.',
      use: 'Użyj tej wersji',
      edit: 'Popraw sama',
      sendAsIs: 'Wyślij bez zmian',
    },
  },

  task: {
    back: 'Wróć do planu',
    header: 'Zadanie',
    edit: 'Edytuj zadanie',
    editToast: 'Edycja zadania będzie w pełnej wersji',
    title: { main: 'Zawieź skrzypce do lutnika' } as Title,
    owner: 'Odpowiada',
    ownerName: 'tata',
    day: '18',
    dueLabel: 'Termin',
    month: 'grudnia',
    weekday: 'Czwartek',
    time: 'do 18:00',
    reminder: 'przypomnienie dzień wcześniej',
    accepted: 'Tata przyjął zadanie',
    done: 'Zrobione',
    note: 'Koncert jest w piątek: skrzypce muszą wrócić od lutnika na czas.',
    checklistLabel: 'Lista rzeczy do zabrania',
    checklist: [
      { label: 'Skrzypce w futerale', checked: true },
      { label: 'Smyczek i kalafonia', checked: false },
    ],
    doneButton: 'Zrobione',
    remind: 'Przypomnij tacie',
    remindToast: 'Przypomnienie wysłane',
  },

  kids: {
    header: 'Nasze dziecko',
    switchLabel: 'Wybierz dziecko',
    children: [
      { id: 'zosia', name: 'Zosia', genitive: 'Zosi', age: '10 lat' },
      { id: 'ala', name: 'Ala', genitive: 'Ali', age: '8 lat' },
    ],
    title: { main: 'Dzielimy się zdjęciami', em: 'z koncertu' } as Title,
    eventLine: (genitive: string) => `Koncert świąteczny ${genitive} · pt 19.12`,
    stats: (total: number, me: number, dad: number) =>
      `${total} ${photoWord(total)} · Ty ${me} · Tata ${dad} · nowe od taty`,
    add: 'Dodaj zdjęcie',
    addedToast: 'Zdjęcie dodane do albumu',
    photo: 'Zdjęcie',
    photoBy: { me: 'od ciebie', dad: 'od taty' },
    more: (n: number) => `+${n}`,
    moreLabel: 'cały album',
    albumTitle: 'Cały album',
    albumCount: (n: number) => `${n} ${photoWord(n)}`,
  },

  expenses: {
    header: 'Rozliczenia',
    addedBy: 'Tata dodał wydatek · sob 20.12',
    title: { main: 'Naprawa skrzypiec,', em: 'po połowie.' } as Title,
    total: 240,
    currency: 'zł',
    you: 'Ty',
    dad: 'Tata',
    share: (who: string, pct: number) => `${who} · ${pct}%`,
    money: (n: number) => `${n} zł`,
    receipt: {
      title: 'Paragon',
      meta: 'Pracownia lutnicza · 18.12',
      open: 'Zobacz',
      openLabel: 'Zobacz paragon',
      shop: 'Pracownia lutnicza',
      date: '18.12.2026, 17:42',
      lines: [
        { label: 'Wymiana strun', amount: 90 },
        { label: 'Regulacja mostka', amount: 110 },
        { label: 'Kalafonia', amount: 40 },
      ],
      sum: 'Suma',
    },
    ask: {
      title: 'Akceptujesz?',
      text: (amount: number) =>
        `Po akceptacji oddajesz tacie ${amount} zł. Saldo zaktualizuje się u was obojga.`,
      accept: 'Akceptuję',
      other: 'Inny podział',
      splitsLabel: 'Wybierz podział: ty, tata',
    },
    splits: [
      [50, 50],
      [60, 40],
      [70, 30],
    ] as [number, number][],
    splitLabel: (a: number, b: number) => `${a}/${b}`,
    settled: 'Rozliczone. Saldo zaktualizowane u was obojga.',
    balance: 'Do rozliczenia: 0 zł',
  },

  end: {
    title: { main: 'Jedno miejsce.', em: 'Dwie spokojne głowy.' } as Title,
    text: 'Termin, odbiór, zadanie, rozmowa, zdjęcia i rozliczenie. Jeden tydzień, dwa domy, zero chaosu.',
    restart: 'Zacznij od początku',
  },
};
