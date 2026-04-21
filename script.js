// ============================================================
//  МИРОВЫЕ ДЕРЖАВЫ — script.js
//  Полная политическая стратегия 1914 — наши дни
// ============================================================

// ===================== DATA =====================

const COUNTRY_DATA = {
  germany: {
    name: 'Германия',
    flag: '🇩🇪',
    startMoney: 30,
    startPop: 67,
    startStability: 60,
    stats: { industry: 65, army: 40, happiness: 50, stability: 60, reputation: 40, education: 55 },
    mil: { size: 500, equip: 40, morale: 60, planes: 0, ships: 12, subs: 5, tech: 20, nuclear: false },
    eco: { gdp: 120, industry: 65, inflation: 5, unemployment: 10, agriculture: 50 },
    dom: { living: 45, propaganda: 20, repression: 5, corruption: 50, education: 55, freedom: 55, rights: 40, gov: 'Кайзерство' },
    leaders: [
      { name: 'Кайзер Вильгельм II', years: [1914, 1918], desc: 'Последний германский кайзер. Амбициозен, упрям, жаждет мировой гегемонии.' },
      { name: 'Фридрих Эберт', years: [1919, 1925], desc: 'Первый президент Веймарской республики. Пытается удержать страну от хаоса.' },
      { name: 'Пауль фон Гинденбург', years: [1925, 1934], desc: 'Ветеран войны, консерватор. Не доверяет радикалам, но вынужден с ними считаться.' },
      { name: 'Адольф Гитлер', years: [1933, 1945], desc: 'Фюрер III Рейха. Националист, харизматичен, опасен. Ставит всё на военную мощь.' },
      { name: 'Конрад Аденауэр', years: [1949, 1963], desc: 'Первый канцлер ФРГ. Строит демократию на руинах войны, сближается с Западом.' },
      { name: 'Вилли Брандт', years: [1969, 1974], desc: 'Политик разрядки. Знаменитое коленопреклонение в Варшаве. Восточная политика.' },
      { name: 'Гельмут Коль', years: [1982, 1998], desc: 'Архитектор объединения Германии. Главное достижение — воссоединение в 1990 году.' },
      { name: 'Ангела Меркель', years: [2005, 2021], desc: 'Канцлер четырёх сроков. Стабильность, прагматизм, влияние на всю Европу.' },
    ]
  },
  ussr: {
    name: 'СССР',
    flag: '☭',
    startMoney: 40,
    startPop: 150,
    startStability: 45,
    stats: { industry: 30, army: 55, happiness: 35, stability: 45, reputation: 50, education: 40 },
    mil: { size: 800, equip: 35, morale: 50, planes: 0, ships: 5, subs: 2, tech: 15, nuclear: false },
    eco: { gdp: 90, industry: 30, inflation: 10, unemployment: 5, agriculture: 60 },
    dom: { living: 30, propaganda: 50, repression: 30, corruption: 35, education: 40, freedom: 25, rights: 20, gov: 'Советская республика' },
    leaders: [
      { name: 'Владимир Ленин', years: [1917, 1924], desc: 'Вождь революции. Строит первое в мире социалистическое государство на развалинах империи.' },
      { name: 'Иосиф Сталин', years: [1924, 1953], desc: 'Генералиссимус. Индустриализация, ГУЛАГ, победа в войне. Жестокий и эффективный.' },
      { name: 'Никита Хрущёв', years: [1953, 1964], desc: 'Оттепель, освоение космоса, Карибский кризис. Непредсказуем, но по-своему человечен.' },
      { name: 'Леонид Брежнев', years: [1964, 1982], desc: 'Эпоха застоя. Холодная война в разгаре. Афганская авантюра на горизонте.' },
      { name: 'Юрий Андропов', years: [1982, 1984], desc: 'Бывший шеф КГБ. Пытается реформировать систему, но здоровье подводит.' },
      { name: 'Михаил Горбачёв', years: [1985, 1991], desc: 'Гласность и перестройка. Пытается спасти СССР, но система рушится.' },
    ]
  },
  usa: {
    name: 'США',
    flag: '🇺🇸',
    startMoney: 70,
    startPop: 98,
    startStability: 80,
    stats: { industry: 80, army: 50, happiness: 70, stability: 80, reputation: 65, education: 70 },
    mil: { size: 300, equip: 55, morale: 75, planes: 0, ships: 25, subs: 8, tech: 30, nuclear: false },
    eco: { gdp: 500, industry: 80, inflation: 3, unemployment: 8, agriculture: 65 },
    dom: { living: 70, propaganda: 25, repression: 5, corruption: 25, education: 70, freedom: 80, rights: 45, gov: 'Федеральная республика' },
    leaders: [
      { name: 'Вудро Вильсон', years: [1913, 1921], desc: 'Идеалист. Создаёт Лигу Наций, хочет "сделать мир безопасным для демократии".' },
      { name: 'Ф. Д. Рузвельт', years: [1933, 1945], desc: 'Новый курс против Великой депрессии. Лидер союзников во Второй мировой.' },
      { name: 'Гарри Трумэн', years: [1945, 1953], desc: 'Принял решение о ядерной бомбардировке Японии. Начало холодной войны.' },
      { name: 'Дуайт Эйзенхауэр', years: [1953, 1961], desc: 'Генерал-победитель стал президентом. Предупреждает о военно-промышленном комплексе.' },
      { name: 'Джон Кеннеди', years: [1961, 1963], desc: 'Молодой, харизматичный. Карибский кризис. Убит в Далласе в 1963 году.' },
      { name: 'Ричард Никсон', years: [1969, 1974], desc: 'Разрядка с СССР, открытие Китая. Уотергейтский скандал — первая отставка президента.' },
      { name: 'Рональд Рейган', years: [1981, 1989], desc: 'Рейганомика, гонка вооружений. "Империя зла". Способствовал краху СССР.' },
      { name: 'Билл Клинтон', years: [1993, 2001], desc: 'Экономический бум 90-х. Расширение НАТО. Левинский — личный скандал президента.' },
      { name: 'Джордж Буш мл.', years: [2001, 2009], desc: '11 сентября, война в Афганистане и Ираке. "Война с терроризмом" меняет мир.' },
      { name: 'Барак Обама', years: [2009, 2017], desc: 'Первый афроамериканский президент. Нобелевская премия мира. Выход из кризиса 2008.' },
    ]
  }
};

// Политики для визуальной новеллы
const DIPLOMATS = [
  {
    id: 'kaiser',
    name: 'Кайзер Вильгельм II',
    title: 'Германский Кайзер',
    country: 'germany',
    countryName: 'Германия',
    flag: '🇩🇪',
    avatar: '👑',
    bg: '🏰',
    years: [1914, 1918],
    startRel: 50,
    intro: 'Ваше присутствие здесь весьма своевременно. Германия стоит на пороге своего величия. Европа слишком долго игнорировала нашу мощь.',
    dialogues: [
      {
        trigger: 'greeting',
        text: 'Приветствую вас в Берлине. Чем я могу быть полезен сегодня?',
        choices: [
          { text: '«Кайзер, наше военное сотрудничество может принести выгоду обеим странам.»', rel: +15, type: 'good', response: 'Превосходно! Германская военная машина нуждается в союзниках. Мы рассмотрим условия.' },
          { text: '«Ваша агрессивная политика угрожает стабильности Европы.»', rel: -20, type: 'bad', response: 'Как смеете вы! Германия лишь требует место под солнцем, которого заслуживает!' },
          { text: '«Хотел бы обсудить торговое соглашение между нашими странами.»', rel: +8, type: 'neutral', response: 'Торговля... Что ж, экономические связи могут быть полезны, пока не мешают нашим стратегическим интересам.' }
        ]
      },
      {
        trigger: 'war',
        text: 'Война неизбежна. Австрия требует поддержки, Сербия должна быть проучена. Вы с нами?',
        choices: [
          { text: '«Германия может рассчитывать на наш нейтралитет.»', rel: -5, type: 'neutral', response: 'Нейтралитет... Жаль. Но мы справимся и без вас.' },
          { text: '«Мы поддержим вас в этом конфликте.»', rel: +20, type: 'good', response: 'Отлично! Это решение вы не пожалеете. Победа будет молниеносной!' },
          { text: '«Война — безумие. Дипломатия ещё не исчерпала себя.»', rel: -15, type: 'bad', response: 'Дипломатия? Нас унижали годами! Только сила говорит на языке, понятном нашим врагам.' }
        ]
      }
    ]
  },
  {
    id: 'stalin',
    name: 'Иосиф Сталин',
    title: 'Генеральный секретарь ЦК ВКП(б)',
    country: 'ussr',
    countryName: 'СССР',
    flag: '☭',
    avatar: '⚙',
    bg: '🏛',
    years: [1924, 1953],
    startRel: 40,
    intro: 'Товарищ... или не товарищ? Посмотрим. В этом кабинете все в итоге говорят правду.',
    dialogues: [
      {
        trigger: 'greeting',
        text: 'Я слышал о ваших действиях. Слова — ничто. Интересуют меня только дела.',
        choices: [
          { text: '«СССР и наша страна должны вместе противостоять капитализму.»', rel: +18, type: 'good', response: 'Хм. Пролетарская солидарность — это хорошо. Но посмотрим, как это выглядит на практике.' },
          { text: '«Ваша политика коллективизации привела к голоду миллионов людей.»', rel: -30, type: 'bad', response: '*пауза* Это... враждебная пропаганда. Прошу вас не повторять подобных... заблуждений.' },
          { text: '«Предлагаю взаимовыгодное экономическое соглашение.»', rel: +10, type: 'neutral', response: 'Экономика — это хорошо. Советскому Союзу нужны технологии. Что именно вы предлагаете?' }
        ]
      },
      {
        trigger: 'military',
        text: 'Германия перевооружается. Я вижу это. Вы видите это. Что мы будем делать?',
        choices: [
          { text: '«Давайте заключим военный пакт против Гитлера.»', rel: +22, type: 'good', response: 'Разумно. Мы можем рассмотреть такой вариант. Хотя... я никому не доверяю полностью.' },
          { text: '«Это не наше дело. Пусть европейцы разбираются сами.»', rel: -10, type: 'neutral', response: 'Изоляционизм? Глупость. История не прощает тех, кто смотрит в сторону.' },
          { text: '«Мы готовы продать СССР оружие и технологии.»', rel: +15, type: 'good', response: 'Оружие и технологии... Да. Это разговор по делу. Цена?' }
        ]
      }
    ]
  },
  {
    id: 'hitler',
    name: 'Адольф Гитлер',
    title: 'Фюрер Германского Рейха',
    country: 'germany',
    countryName: 'Германия',
    flag: '🇩🇪',
    avatar: '🎖',
    bg: '🦅',
    years: [1933, 1945],
    startRel: 30,
    intro: 'Версальский мир — это оскорбление немецкого народа! Германия унижена, но мы возродимся. Что привело вас ко мне?',
    dialogues: [
      {
        trigger: 'greeting',
        text: 'Германский народ устал от несправедливости. Мы требуем пространства, ресурсов, достоинства!',
        choices: [
          { text: '«Ваши претензии на Рейнланд законны. Мы не будем противостоять.»', rel: +25, type: 'good', response: 'Превосходно! Наконец-то разумный человек. Германия помнит своих друзей.' },
          { text: '«Аннексия территорий нарушает международное право.»', rel: -20, type: 'bad', response: 'Международное право?! Закон сильного — вот истинный закон! Слабые не диктуют правила!' },
          { text: '«Давайте найдём дипломатическое решение, устраивающее всех.»', rel: +5, type: 'neutral', response: 'Дипломатия... Мюнхен показал: Запад уступает. Мы будем продолжать требовать.' }
        ]
      },
      {
        trigger: 'war_threat',
        text: 'Польша — искусственное государство. Данциг должен быть возвращён Рейху. Это моё последнее требование.',
        choices: [
          { text: '«Мы гарантируем Польше нашу защиту.»', rel: -35, type: 'bad', response: 'Вы выбрали сторону. Запомните этот день. Война будет.' },
          { text: '«Данциг — ваш. Но дальше — граница.»', rel: +15, type: 'neutral', response: 'Мудрое решение. Пока мудрое...' },
          { text: '«Мы поддержим ваши претензии в Лиге Наций.»', rel: +10, type: 'good', response: 'Лига Наций... Клуб побеждённых. Но ваша поддержка приятна.' }
        ]
      }
    ]
  },
  {
    id: 'roosevelt',
    name: 'Франклин Рузвельт',
    title: 'Президент Соединённых Штатов',
    country: 'usa',
    countryName: 'США',
    flag: '🇺🇸',
    avatar: '🎩',
    bg: '🗽',
    years: [1933, 1945],
    startRel: 60,
    intro: 'The only thing we have to fear... Ну, вы знаете. Присаживайтесь, у меня есть несколько идей насчёт будущего.',
    dialogues: [
      {
        trigger: 'greeting',
        text: 'Хорошо, что вы здесь. Мировая депрессия — вызов для всех нас. Как ваша экономика?',
        choices: [
          { text: '«Мы проводим реформы по типу вашего Нового Курса.»', rel: +20, type: 'good', response: 'Отличная идея! Правительство должно действовать решительно. Что конкретно вы планируете?' },
          { text: '«Наша экономика справится без вмешательства государства.»', rel: -5, type: 'neutral', response: 'Я так думал в 1929-м... Рынок сам себя не спасает. Поверьте опыту.' },
          { text: '«Нам нужна американская инвестиционная помощь.»', rel: +8, type: 'good', response: 'Мы изучим возможности. Ленд-лиз, займы... Союзникам мы помогаем.' }
        ]
      },
      {
        trigger: 'war_alliance',
        text: 'Японцы атаковали Пёрл-Харбор. Мы вступаем в войну. Антигитлеровская коалиция должна быть монолитной.',
        choices: [
          { text: '«США и мы вместе победим фашизм. Полная поддержка!»', rel: +30, type: 'good', response: 'Вот это слова союзника! Вместе мы непобедимы. Координируем действия немедленно.' },
          { text: '«Мы поддержим вас, но хотим послевоенных торговых привилегий.»', rel: +10, type: 'neutral', response: 'Деловой подход. Хорошо. После победы обсудим детали.' },
          { text: '«Это ваша война. Мы сохраним нейтралитет.»', rel: -25, type: 'bad', response: 'Нейтралитет... В войне против Гитлера нейтральных нет. Это вы ещё поймёте.' }
        ]
      }
    ]
  },
  {
    id: 'churchill',
    name: 'Уинстон Черчилль',
    title: 'Премьер-министр Великобритании',
    country: 'gb',
    countryName: 'Великобритания',
    flag: '🇬🇧',
    avatar: '🎩',
    bg: '🏰',
    years: [1940, 1955],
    startRel: 55,
    intro: 'We shall fight on the beaches... Но сегодня я предпочту коньяк. Чем обязан вашим визитом?',
    dialogues: [
      {
        trigger: 'greeting',
        text: 'Британия стоит одна против нацистского зверя. Но мы не сломимся. А вы — на чьей стороне?',
        choices: [
          { text: '«На стороне свободы и демократии, разумеется.»', rel: +22, type: 'good', response: 'Вот это я слышать рад! Свободные народы должны держаться вместе. Добро пожаловать в наш лагерь.' },
          { text: '«Мы хотели бы сохранить нейтралитет, но симпатизируем вам.»', rel: -5, type: 'neutral', response: 'Симпатии хороши, но танки важнее. Думайте быстрее — время работает на Гитлера.' },
          { text: '«Нам нужна ваша помощь в других регионах взамен на поддержку.»', rel: +10, type: 'neutral', response: 'Торговля интересами? Что ж, это честная политика. Говорите.' }
        ]
      }
    ]
  },
  {
    id: 'khrushchev',
    name: 'Никита Хрущёв',
    title: 'Первый секретарь ЦК КПСС',
    country: 'ussr',
    countryName: 'СССР',
    flag: '☭',
    avatar: '☭',
    bg: '🚀',
    years: [1953, 1964],
    startRel: 45,
    intro: 'Мы вас похороним! Нет-нет, не в буквальном смысле... В экономическом! Мы уже в космосе, а вы ещё нет!',
    dialogues: [
      {
        trigger: 'greeting',
        text: 'Советский Союз строит коммунизм! Следующее поколение советских людей будет жить при коммунизме!',
        choices: [
          { text: '«Впечатляющие достижения СССР неоспоримы.»', rel: +15, type: 'good', response: 'Наконец-то трезвый взгляд! Спутник, Гагарин — это только начало!' },
          { text: '«Ваши ракеты на Кубе — прямая угроза миру.»', rel: -25, type: 'bad', response: 'А ваши ракеты в Турции — не угроза?! Не указывайте нам, что делать!' },
          { text: '«Предлагаю переговоры о разоружении.»', rel: +18, type: 'good', response: 'Разоружение? Мы готовы говорить, если это честный разговор, без двойных стандартов.' }
        ]
      }
    ]
  },
  {
    id: 'kennedy',
    name: 'Джон Кеннеди',
    title: 'Президент Соединённых Штатов',
    country: 'usa',
    countryName: 'США',
    flag: '🇺🇸',
    avatar: '🎖',
    bg: '🌙',
    years: [1961, 1963],
    startRel: 60,
    intro: 'Ask not what your country can do for you... Но сейчас важно — что МЫ можем сделать для мира. У нас серьёзная ситуация.',
    dialogues: [
      {
        trigger: 'cuba',
        text: 'Советские ракеты на Кубе — 90 миль от Флориды. Это неприемлемо. Мы готовы к любому развитию событий.',
        choices: [
          { text: '«Поддерживаем вашу позицию. Советы нарушают баланс.»', rel: +20, type: 'good', response: 'Спасибо. Солидарность демократий в этот момент критична. Мы не отступим.' },
          { text: '«Предлагаем посредничество между США и СССР.»', rel: +5, type: 'neutral', response: 'Посредничество... Интересно. Хотя время на исходе. Но попробуем.' },
          { text: '«США сами спровоцировали кризис ракетами в Турции.»', rel: -20, type: 'bad', response: 'Это не оправдывает советский шаг. Мы защищаем свою безопасность.' }
        ]
      }
    ]
  },
  {
    id: 'mao',
    name: 'Мао Цзэдун',
    title: 'Председатель КНР',
    country: 'china',
    countryName: 'Китай',
    flag: '🇨🇳',
    avatar: '⭐',
    bg: '🏯',
    years: [1949, 1976],
    startRel: 35,
    intro: 'Революция — не обед с друзьями. Китай восстал! Вековое унижение закончилось. Что вы хотите от нового Китая?',
    dialogues: [
      {
        trigger: 'greeting',
        text: 'Китай — великая держава с пятитысячелетней историей. Мы больше не будем терпеть диктат Запада.',
        choices: [
          { text: '«Мы уважаем суверенитет Китая и хотим сотрудничать.»', rel: +18, type: 'good', response: 'Уважение — это хорошее начало. Китай открыт для тех, кто относится к нам как к равным.' },
          { text: '«Ваши территориальные претензии в регионе нас беспокоят.»', rel: -15, type: 'bad', response: 'Это НАШИ исконные территории! Не смейте нас учить!' },
          { text: '«Предлагаем торговое соглашение и технологии.»', rel: +12, type: 'neutral', response: 'Технологии... Да. Китаю нужна индустриализация. Говорите детальнее.' }
        ]
      }
    ]
  }
];

const WORLD_COUNTRIES = [
  { id: 'uk', name: 'Великобритания', flag: '🇬🇧', startRel: { germany: 20, ussr: 40, usa: 75 } },
  { id: 'france', name: 'Франция', flag: '🇫🇷', startRel: { germany: 15, ussr: 35, usa: 70 } },
  { id: 'austria', name: 'Австро-Венгрия', flag: '🇦🇹', startRel: { germany: 85, ussr: 20, usa: 30 } },
  { id: 'russia', name: 'Россия / СССР', flag: '🇷🇺', startRel: { germany: 30, ussr: 100, usa: 40 } },
  { id: 'italy', name: 'Италия', flag: '🇮🇹', startRel: { germany: 45, ussr: 25, usa: 50 } },
  { id: 'japan', name: 'Япония', flag: '🇯🇵', startRel: { germany: 50, ussr: 20, usa: 30 } },
  { id: 'china', name: 'Китай', flag: '🇨🇳', startRel: { germany: 35, ussr: 30, usa: 45 } },
  { id: 'poland', name: 'Польша', flag: '🇵🇱', startRel: { germany: 20, ussr: 15, usa: 55 } },
  { id: 'turkey', name: 'Турция', flag: '🇹🇷', startRel: { germany: 60, ussr: 25, usa: 40 } },
];

const ERAS = [
  { name: 'Первая Мировая Война', start: 1914, end: 1918, desc: 'Великие державы сошлись в кровопролитном противостоянии. Окопная война, газовые атаки, миллионы жертв.' },
  { name: 'Межвоенный период', start: 1919, end: 1938, desc: 'Мир перекраивается. Версальский договор, экономические кризисы, рост тоталитаризма.' },
  { name: 'Вторая Мировая Война', start: 1939, end: 1945, desc: 'Крупнейший вооружённый конфликт в истории человечества. Холокост, атомная бомба, 70 млн жертв.' },
  { name: 'Ранняя холодная война', start: 1946, end: 1962, desc: 'Два блока делят мир. Ядерная гонка, Корея, Куба. Мир балансирует на грани третьей мировой.' },
  { name: 'Холодная война', start: 1963, end: 1979, desc: 'Разрядка сменяется новой напряжённостью. Вьетнам, Ближний Восток, космическая гонка.' },
  { name: 'Поздняя холодная война', start: 1980, end: 1991, desc: 'Горбачёв меняет правила игры. Берлинская стена падает. СССР распадается.' },
  { name: 'Постбиполярный мир', start: 1992, end: 2009, desc: 'США — единственная сверхдержава. Конфликты на Балканах, 11 сентября, война в Ираке.' },
  { name: 'Многополярный мир', start: 2010, end: 2030, desc: 'Китай восходит. Россия возвращается. Европа ищет свой путь. Мир становится сложнее.' },
];

const HISTORICAL_EVENTS = {
  1914: { text: 'Убийство эрцгерцога Франца Фердинанда в Сараево. Начало Первой мировой войны.', type: 'critical' },
  1917: { text: 'Революция в России. США вступают в войну.', type: 'critical' },
  1918: { text: 'Перемирие. Конец Первой мировой. Германия капитулирует. Революция в Берлине.', type: 'critical' },
  1919: { text: 'Версальский договор. Германия теряет территории и обязана выплатить репарации.', type: 'warn' },
  1922: { text: 'Образование СССР. Муссолини захватывает власть в Италии.', type: 'warn' },
  1929: { text: 'Великая депрессия начинается с краха Уолл-стрит.', type: 'critical' },
  1933: { text: 'Гитлер становится канцлером Германии. Начало III Рейха.', type: 'critical' },
  1936: { text: 'Ремилитаризация Рейнланда. Гражданская война в Испании. Ось Рим-Берлин.', type: 'warn' },
  1938: { text: 'Аншлюс Австрии. Мюнхенское соглашение. Судеты переходят к Германии.', type: 'critical' },
  1939: { text: 'Германия нападает на Польшу. Начало Второй мировой войны.', type: 'critical' },
  1941: { text: 'Германия нападает на СССР. Япония атакует Пёрл-Харбор. США вступают в войну.', type: 'critical' },
  1942: { text: 'Сталинградская битва. Перелом в войне.', type: 'warn' },
  1944: { text: 'Высадка в Нормандии. Союзники открывают Второй фронт.', type: 'warn' },
  1945: { text: 'Победа над Германией и Японией. Ядерная бомбардировка Хиросимы и Нагасаки.', type: 'critical' },
  1947: { text: 'Начало холодной войны. Доктрина Трумэна. План Маршалла.', type: 'warn' },
  1949: { text: 'СССР испытывает первую атомную бомбу. Образование КНР.', type: 'warn' },
  1950: { text: 'Начало Корейской войны.', type: 'warn' },
  1957: { text: 'СССР запускает первый искусственный спутник Земли.', type: 'good' },
  1961: { text: 'Юрий Гагарин — первый человек в космосе. Строительство Берлинской стены.', type: 'warn' },
  1962: { text: 'Карибский ракетный кризис. Мир на грани ядерной войны.', type: 'critical' },
  1969: { text: 'Нил Армстронг высаживается на Луне. США побеждают в лунной гонке.', type: 'good' },
  1973: { text: 'Нефтяной кризис ОПЕК. Война Судного дня на Ближнем Востоке.', type: 'warn' },
  1979: { text: 'СССР вторгается в Афганистан. Исламская революция в Иране.', type: 'critical' },
  1986: { text: 'Чернобыльская катастрофа. Горбачёв объявляет гласность и перестройку.', type: 'critical' },
  1989: { text: 'Падение Берлинской стены. Революции в Восточной Европе.', type: 'critical' },
  1991: { text: 'Распад СССР. Операция «Буря в пустыне». Конец холодной войны.', type: 'critical' },
  2001: { text: 'Теракты 11 сентября. Начало «войны с терроризмом». Вторжение в Афганистан.', type: 'critical' },
  2008: { text: 'Мировой финансовый кризис. Война в Грузии.', type: 'warn' },
  2014: { text: 'Украинский кризис. Присоединение Крыма к России.', type: 'critical' },
};

// ===================== GAME STATE =====================

let G = {}; // game state

function initGame(countryId) {
  const cd = COUNTRY_DATA[countryId];
  G = {
    country: countryId,
    countryName: cd.name,
    flag: cd.flag,
    year: 1914,
    turn: 1,
    money: cd.startMoney,
    pop: cd.startPop,
    stability: cd.startStability,
    stats: { ...cd.stats },
    mil: { ...cd.mil },
    eco: { ...cd.eco },
    dom: { ...cd.dom },
    relations: {},
    diplomatRels: {},
    events: [],
    notifications: [],
    achievements: [],
    atWar: false,
    warWith: [],
    currentLeader: null,
  };

  // Init world relations
  WORLD_COUNTRIES.forEach(wc => {
    G.relations[wc.id] = wc.startRel[countryId] || 50;
  });

  // Init diplomat relations
  DIPLOMATS.forEach(d => {
    G.diplomatRels[d.id] = d.startRel;
  });

  updateLeader();
  addEvent('Игра начата. Ваша держава вступает в эпоху величайших потрясений в истории человечества.', 'neutral');
  showScreen('screen-game');
  renderAll();
}

function updateLeader() {
  const cd = COUNTRY_DATA[G.country];
  let leader = cd.leaders[0];
  for (const l of cd.leaders) {
    if (G.year >= l.years[0]) leader = l;
  }
  G.currentLeader = leader;
}

// ===================== SCREEN MANAGEMENT =====================

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'screen-game') {
    setTimeout(renderAll, 50);
  }
}

function showTab(id) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  event.target.classList.add('active');

  if (id === 'tab-foreign') renderRelations();
  if (id === 'tab-diplomats') renderDiplomats();
  if (id === 'tab-overview') renderOverview();
  if (id === 'tab-events') renderEvents();
}

function selectCountry(id) {
  initGame(id);
}

// ===================== RENDER =====================

function renderAll() {
  renderTopBar();
  renderRightPanel();
  renderOverview();
  renderDomesticValues();
  renderMilitary();
  renderEconomy();
  renderRelations();
  renderDiplomats();
  checkNuclearBtn();
}

function renderTopBar() {
  document.getElementById('tb-flag').textContent = G.flag;
  document.getElementById('tb-country').textContent = G.countryName.toUpperCase();
  document.getElementById('tb-year').textContent = '📅 ' + G.year;
  const era = getEra();
  document.getElementById('tb-era').textContent = era ? era.name : '';
  document.getElementById('stat-money').textContent = G.money;
  document.getElementById('stat-pop').textContent = G.pop;
  document.getElementById('stat-stab').textContent = G.stability + '%';
  document.getElementById('turn-num').textContent = G.turn;
}

function renderOverview() {
  const era = getEra();
  document.getElementById('ov-era-desc').textContent = era ? era.desc : '';
  document.getElementById('ov-leader').textContent = G.currentLeader ? G.currentLeader.name : '—';
  document.getElementById('ov-leader-desc').textContent = G.currentLeader ? G.currentLeader.desc : '';

  const bars = document.getElementById('stats-bars');
  const stats = [
    ['🏭 Промышленность', G.stats.industry],
    ['⚔ Армия', G.stats.army],
    ['😊 Народное счастье', G.stats.happiness],
    ['⚖ Стабильность', G.stats.stability],
    ['🌍 Репутация', G.stats.reputation],
    ['📚 Образование', G.stats.education],
  ];
  bars.innerHTML = stats.map(([label, val]) => `
    <div class="sb-row">
      <span class="sb-label">${label}</span>
      <div class="sb-bar"><div class="sb-fill" style="width:${clamp(val,0,100)}%"></div></div>
      <span class="sb-val">${val}</span>
    </div>
  `).join('');

  // Crises
  const crises = getCrises();
  const cl = document.getElementById('crises-list');
  cl.innerHTML = crises.length ? crises.map(c => `<li>⚠ ${c}</li>`).join('') : '<li>Нет активных кризисов</li>';

  // Allies
  const allies = getAllies();
  const al = document.getElementById('allies-list');
  al.innerHTML = allies.length ? allies.map(a => `<li>🤝 ${a}</li>`).join('') : '<li>Нет союзников</li>';
}

function renderRightPanel() {
  const items = [
    ['rs-industry', 'rsv-industry', G.stats.industry],
    ['rs-army', 'rsv-army', G.stats.army],
    ['rs-happiness', 'rsv-happiness', G.stats.happiness],
    ['rs-stability', 'rsv-stability', G.stats.stability],
    ['rs-reputation', 'rsv-reputation', G.stats.reputation],
    ['rs-education', 'rsv-education', G.stats.education],
  ];
  items.forEach(([barId, valId, val]) => {
    const bar = document.getElementById(barId);
    const vEl = document.getElementById(valId);
    if (bar) bar.style.width = clamp(val, 0, 100) + '%';
    if (vEl) vEl.textContent = val;
  });

  // notifications
  const notifEl = document.getElementById('notifications');
  notifEl.innerHTML = G.notifications.slice(-5).map(n =>
    `<div class="notif ${n.type === 'warn' ? 'notif-warn' : n.type === 'good' ? 'notif-good' : ''}">${n.text}</div>`
  ).join('') || '<div class="notif">Нет уведомлений</div>';

  // achievements
  const achEl = document.getElementById('achievements');
  achEl.innerHTML = G.achievements.length
    ? G.achievements.map(a => `<div class="achievement">🏅 ${a}</div>`).join('')
    : '<div style="font-size:0.8rem;color:var(--text-muted);font-style:italic">Нет достижений</div>';
}

function renderDomesticValues() {
  const map = {
    'dom-living': G.dom.living + '%',
    'dom-propaganda': G.dom.propaganda + '%',
    'dom-repression': G.dom.repression + '%',
    'dom-gov': G.dom.gov,
    'dom-corruption': G.dom.corruption + '%',
    'dom-education': G.dom.education + '%',
    'dom-freedom': G.dom.freedom + '%',
    'dom-rights': G.dom.rights + '%',
  };
  for (const [id, val] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }
}

function renderMilitary() {
  document.getElementById('mil-size').textContent = G.mil.size + 'К';
  document.getElementById('mil-equip').textContent = G.mil.equip + '%';
  document.getElementById('mil-morale').textContent = G.mil.morale + '%';
  document.getElementById('mil-planes').textContent = G.mil.planes;
  document.getElementById('mil-avtech').textContent = G.mil.avtech + '%';
  document.getElementById('mil-ships').textContent = G.mil.ships;
  document.getElementById('mil-subs').textContent = G.mil.subs;
  document.getElementById('mil-tech').textContent = G.mil.tech + '%';
  document.getElementById('mil-nuclear').textContent = G.mil.nuclear ? '✅ Есть' : '❌ Нет';

  // War status
  document.getElementById('war-info').textContent = G.atWar
    ? '⚔ Вы в состоянии войны с: ' + G.warWith.join(', ')
    : 'Вы не участвуете в войне.';

  const wo = document.getElementById('war-options');
  if (G.atWar) {
    wo.innerHTML = `
      <button class="btn-sm btn-bad" onclick="warAction('attack')">⚔ Наступление (-20💰)</button>
      <button class="btn-sm btn-neutral" onclick="warAction('defend')">🛡 Оборона (-10💰)</button>
      <button class="btn-sm btn-good" onclick="warAction('peace')">🕊 Запросить мир</button>
    `;
  } else {
    wo.innerHTML = `<button class="btn-sm btn-bad" onclick="declareWar()">⚔ Объявить войну...</button>`;
  }
}

function renderEconomy() {
  document.getElementById('eco-money').textContent = G.money + 'B';
  document.getElementById('eco-gdp').textContent = G.eco.gdp + 'B';
  document.getElementById('eco-industry').textContent = G.eco.industry + '%';
  document.getElementById('eco-inflation').textContent = G.eco.inflation + '%';
  document.getElementById('eco-unemployment').textContent = G.eco.unemployment + '%';
  document.getElementById('eco-agriculture').textContent = G.eco.agriculture + '%';
}

function renderRelations() {
  const grid = document.getElementById('relations-grid');
  grid.innerHTML = WORLD_COUNTRIES.map(wc => {
    const rel = G.relations[wc.id] || 50;
    const color = rel >= 70 ? '#27ae60' : rel >= 40 ? '#e8c76a' : '#c0392b';
    const status = rel >= 70 ? '🤝 Союзник' : rel >= 50 ? '😐 Нейтрален' : rel >= 30 ? '⚠ Напряжённость' : '❌ Враждебен';
    return `
      <div class="rel-card">
        <div class="rel-card-top">
          <span class="rel-flag">${wc.flag}</span>
          <div>
            <div class="rel-name">${wc.name}</div>
            <div class="rel-status">${status}</div>
          </div>
        </div>
        <div class="rel-bar-wrap">
          <span>${rel}</span>
          <div class="rel-bar"><div class="rel-fill-bar" style="width:${rel}%;background:${color}"></div></div>
        </div>
        <div class="rel-actions">
          <button class="btn-sm btn-good" onclick="changeRelation('${wc.id}',15,'Дипломатическая нота (+15 Отн.)')">+ Улучшить (-5💰)</button>
          <button class="btn-sm btn-bad" onclick="changeRelation('${wc.id}',-20,'Санкции и провокации (-20 Отн.)')">- Ухудшить</button>
          <button class="btn-sm btn-neutral" onclick="tradeAgreement('${wc.id}')">🚢 Торговля</button>
        </div>
      </div>
    `;
  }).join('');
}

function renderDiplomats() {
  const list = document.getElementById('diplomat-list');
  const available = DIPLOMATS.filter(d => {
    return G.year >= d.years[0] && G.year <= (d.years[1] || 2030);
  });
  if (available.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);font-style:italic">Нет доступных политиков в эту эпоху.</p>';
    return;
  }
  list.innerHTML = available.map(d => {
    const rel = G.diplomatRels[d.id] || d.startRel;
    const relColor = rel >= 60 ? '#27ae60' : rel >= 40 ? '#e8c76a' : '#c0392b';
    return `
      <div class="dipl-card" onclick="openDiplomat('${d.id}')">
        <div class="dipl-avatar">${d.avatar}</div>
        <div class="dipl-name">${d.name}</div>
        <div class="dipl-title">${d.title}</div>
        <div class="dipl-country">${d.flag} ${d.countryName}</div>
        <div class="dipl-rel" style="color:${relColor}">Отношения: ${rel}/100</div>
      </div>
    `;
  }).join('');
}

function renderEvents() {
  const list = document.getElementById('events-list');
  list.innerHTML = [...G.events].reverse().map(e =>
    `<div class="event-entry ${e.type === 'critical' ? 'ev-critical' : e.type === 'good' ? 'ev-good' : ''}">
      <span class="ev-year">${e.year}</span>
      <span class="ev-text">${e.text}</span>
    </div>`
  ).join('');
}

function checkNuclearBtn() {
  const btn = document.getElementById('btn-nuclear');
  if (btn) btn.style.display = (G.mil.tech >= 50 && G.year >= 1939 && !G.mil.nuclear) ? 'block' : 'none';
}

// ===================== DOMESTIC ACTIONS =====================

function domAction(stat, delta, cost, logText) {
  if (cost > 0 && G.money < cost) { showToast('❌ Недостаточно средств!', 'bad'); return; }
  G.money = Math.max(0, G.money - cost);

  if (stat === 'living') {
    G.dom.living = clamp(G.dom.living + delta, 0, 100);
    G.stats.happiness = clamp(G.stats.happiness + Math.round(delta * 0.6), 0, 100);
  } else if (stat === 'propaganda') {
    G.dom.propaganda = clamp(G.dom.propaganda + delta, 0, 100);
    G.stability = clamp(G.stability + Math.round(delta * 0.5), 0, 100);
    G.stats.stability = G.stability;
  } else if (stat === 'repression') {
    G.dom.repression = clamp(G.dom.repression + delta, 0, 100);
    if (delta > 0) { G.stats.happiness = clamp(G.stats.happiness - 8, 0, 100); G.stability = clamp(G.stability + 10, 0, 100); }
    else { G.stats.happiness = clamp(G.stats.happiness + 5, 0, 100); G.stability = clamp(G.stability - 5, 0, 100); }
    G.stats.stability = G.stability;
  } else if (stat === 'corruption') {
    G.dom.corruption = clamp(G.dom.corruption + delta, 0, 100);
    if (delta < 0) G.stats.reputation = clamp(G.stats.reputation + 5, 0, 100);
    else G.money += cost; // illegal income
  } else if (stat === 'education') {
    G.dom.education = clamp(G.dom.education + delta, 0, 100);
    G.stats.education = clamp(G.stats.education + Math.round(delta * 0.8), 0, 100);
  } else if (stat === 'freedom') {
    G.dom.freedom = clamp(G.dom.freedom + delta, 0, 100);
    G.stats.reputation = clamp(G.stats.reputation + Math.round(delta * 0.5), 0, 100);
    if (delta < 0) G.stability = clamp(G.stability + 5, 0, 100);
    G.stats.stability = G.stability;
  } else if (stat === 'rights') {
    G.dom.rights = clamp(G.dom.rights + delta, 0, 100);
    G.stats.reputation = clamp(G.stats.reputation + Math.round(delta * 0.6), 0, 100);
    if (delta < 0) { G.stats.happiness = clamp(G.stats.happiness - 10, 0, 100); addNotif('⚠ Нарушение прав меньшинств вызвало протесты', 'warn'); }
  }

  logAction('domestic-log', logText);
  addNotif('✅ ' + logText.split('(')[0].trim());
  showToast(logText, 'good');
  renderAll();
}

function changeGov() {
  const options = ['Республика', 'Монархия', 'Диктатура', 'Советская республика', 'Федерация', 'Теократия'];
  showModal('Смена формы правления',
    'Выберите новую форму государственного устройства. Смена правления вызовет нестабильность.',
    options.map(o => ({
      text: o,
      action: () => {
        G.dom.gov = o;
        G.stability = clamp(G.stability - 15, 0, 100);
        G.stats.stability = G.stability;
        addEvent(`Форма правления изменена на: ${o}. Политический кризис.`, 'warn');
        showToast('Форма правления изменена: ' + o, 'warn');
        renderAll();
      }
    }))
  );
}

// ===================== FOREIGN POLICY =====================

function changeRelation(countryId, delta, logText) {
  const cost = delta > 0 ? 5 : 0;
  if (cost > 0 && G.money < cost) { showToast('❌ Недостаточно средств!', 'bad'); return; }
  G.money -= cost;
  G.relations[countryId] = clamp((G.relations[countryId] || 50) + delta, 0, 100);
  logAction('foreign-log', logText);
  showToast(logText, delta > 0 ? 'good' : 'bad');
  renderRelations();
  renderTopBar();

  // Check achievements
  const highRel = Object.values(G.relations).filter(r => r >= 80).length;
  if (highRel >= 3 && !G.achievements.includes('Дипломат')) {
    G.achievements.push('Дипломат');
    showToast('🏅 Достижение: Дипломат!', 'good');
  }
}

function tradeAgreement(countryId) {
  const wc = WORLD_COUNTRIES.find(w => w.id === countryId);
  const rel = G.relations[countryId] || 50;
  if (rel < 30) { showToast('❌ Отношения слишком враждебны для торговли.', 'bad'); return; }
  const gain = Math.round(rel / 10) + 5;
  G.money += gain;
  G.relations[countryId] = clamp(rel + 5, 0, 100);
  G.eco.gdp = Math.round(G.eco.gdp * 1.02);
  showToast(`🚢 Торговля с ${wc.name}: +${gain}B в казну`, 'good');
  logAction('foreign-log', `Торговое соглашение с ${wc.name}: +${gain}B`);
  renderRelations();
  renderEconomy();
  renderTopBar();
}

// ===================== MILITARY ACTIONS =====================

function milAction(branch, action) {
  const costs = { 'army_recruit': 10, 'army_equip': 15, 'army_demobilize': 0, 'air_build': 20, 'air_tech': 15, 'navy_ships': 25, 'navy_subs': 18, 'tech_research': 20, 'tech_nuclear': 50 };
  const key = branch + '_' + action;
  const cost = costs[key] || 0;

  if (action !== 'demobilize' && G.money < cost) { showToast('❌ Недостаточно средств!', 'bad'); return; }
  G.money -= cost;

  if (branch === 'army') {
    if (action === 'recruit') { G.mil.size += 100; G.stats.army = clamp(G.stats.army + 8, 0, 100); showToast('Призвано +100К солдат', 'good'); }
    if (action === 'equip') { G.mil.equip = clamp(G.mil.equip + 10, 0, 100); G.stats.army = clamp(G.stats.army + 5, 0, 100); showToast('Вооружение улучшено', 'good'); }
    if (action === 'demobilize') { G.mil.size = Math.max(50, G.mil.size - 200); G.money += 5; G.stats.army = clamp(G.stats.army - 10, 0, 100); showToast('Армия демобилизована', 'warn'); }
  } else if (branch === 'air') {
    if (action === 'build') { G.mil.planes += 50; showToast('+50 самолётов построено', 'good'); }
    if (action === 'tech') { G.mil.avtech = clamp(G.mil.avtech + 15, 0, 100); G.mil.tech = clamp(G.mil.tech + 3, 0, 100); showToast('Авиационные технологии улучшены', 'good'); }
  } else if (branch === 'navy') {
    if (action === 'ships') { G.mil.ships += 5; showToast('+5 кораблей построено', 'good'); }
    if (action === 'subs') { G.mil.subs += 3; showToast('+3 подводные лодки', 'good'); }
  } else if (branch === 'tech') {
    if (action === 'research') { G.mil.tech = clamp(G.mil.tech + 8, 0, 100); showToast('Военные технологии +8%', 'good'); }
    if (action === 'nuclear') {
      if (G.year < 1939) { showToast('❌ Ядерная физика ещё не достаточно развита.', 'bad'); G.money += cost; return; }
      G.mil.nuclear = true;
      addEvent('Успешное испытание ядерного оружия! Мир содрогнулся.', 'critical');
      showToast('☢ Ядерное оружие создано! Вы теперь ядерная держава.', 'good');
      if (!G.achievements.includes('Ядерная держава')) G.achievements.push('Ядерная держава');
    }
  }

  logAction('military-log', `${branch}/${action} — стоимость ${cost}B`);
  renderMilitary();
  renderRightPanel();
  renderTopBar();
  checkNuclearBtn();
}

function warAction(action) {
  if (action === 'attack') {
    if (G.money < 20) { showToast('❌ Недостаточно средств для наступления!', 'bad'); return; }
    G.money -= 20;
    const roll = Math.random();
    const power = (G.stats.army + G.mil.equip + G.mil.morale) / 3;
    if (roll < power / 100) {
      G.stats.reputation = clamp(G.stats.reputation + 5, 0, 100);
      showToast('⚔ Успешное наступление! Враг отступает.', 'good');
      addEvent('Успешная военная операция. Противник понёс потери.', 'good');
    } else {
      G.mil.morale = clamp(G.mil.morale - 10, 0, 100);
      G.mil.size = Math.max(50, G.mil.size - 50);
      showToast('⚔ Наступление захлебнулось. Потери.', 'bad');
    }
  } else if (action === 'defend') {
    G.money -= 10;
    G.mil.morale = clamp(G.mil.morale + 5, 0, 100);
    showToast('🛡 Оборона укреплена.', 'warn');
  } else if (action === 'peace') {
    showModal('Запрос мира', 'Вы хотите прекратить военные действия? Мирный договор может потребовать уступок.', [
      { text: 'Капитулировать (потерять репутацию)', action: () => endWar(true) },
      { text: 'Договориться о перемирии (нейтральный исход)', action: () => endWar(false) },
      { text: 'Продолжать воевать', action: () => {} },
    ]);
  }
  renderMilitary();
  renderTopBar();
}

function endWar(surrender) {
  G.atWar = false;
  G.warWith = [];
  if (surrender) {
    G.stats.reputation = clamp(G.stats.reputation - 20, 0, 100);
    G.money = Math.max(0, G.money - 15);
    addEvent('Капитуляция. Мирный договор подписан на невыгодных условиях.', 'critical');
    showToast('⚠ Капитуляция. Репутация упала.', 'bad');
  } else {
    addEvent('Перемирие. Военные действия прекращены.', 'warn');
    showToast('🕊 Перемирие заключено.', 'warn');
  }
  renderAll();
}

function declareWar() {
  const enemies = WORLD_COUNTRIES.filter(wc => G.relations[wc.id] < 35);
  if (enemies.length === 0) {
    showModal('Объявить войну', 'Нет стран с достаточно враждебными отношениями для объявления войны. Ухудшите отношения сначала.', []);
    return;
  }
  showModal('Объявить войну', 'Выберите страну для объявления войны. Это серьёзный шаг с далеко идущими последствиями.',
    enemies.map(e => ({
      text: e.flag + ' ' + e.name + ` (отношения: ${G.relations[e.id]})`,
      action: () => {
        G.atWar = true;
        G.warWith.push(e.name);
        G.relations[e.id] = 0;
        G.stats.reputation = clamp(G.stats.reputation - 10, 0, 100);
        addEvent(`Война объявлена! Конфликт с ${e.name} начался.`, 'critical');
        showToast(`⚔ Война с ${e.name} началась!`, 'bad');
        renderAll();
      }
    }))
  );
}

// ===================== ECONOMY =====================

function ecoAction(action) {
  const actions = {
    industry: { cost: 15, fn: () => { G.eco.industry = clamp(G.eco.industry + 10, 0, 100); G.stats.industry = clamp(G.stats.industry + 8, 0, 100); G.eco.unemployment = Math.max(0, G.eco.unemployment - 2); showToast('🏭 Промышленность развита (+10%)', 'good'); } },
    tax_high: { cost: 0, fn: () => { G.money += 15; G.stats.happiness = clamp(G.stats.happiness - 8, 0, 100); G.eco.inflation = clamp(G.eco.inflation + 2, 0, 50); showToast('💸 Налоги повышены (+15B, -Нар.)', 'warn'); } },
    tax_low: { cost: 10, fn: () => { G.money -= 10; G.stats.happiness = clamp(G.stats.happiness + 10, 0, 100); showToast('💎 Налоги снижены (-10B, +Нар.)', 'good'); } },
    agriculture: { cost: 12, fn: () => { G.eco.agriculture = clamp(G.eco.agriculture + 12, 0, 100); G.stats.happiness = clamp(G.stats.happiness + 5, 0, 100); showToast('🌾 Аграрная реформа проведена', 'good'); } },
    trade: { cost: 0, fn: () => { const gain = Math.round(20 + Math.random() * 15); G.money += gain; G.eco.gdp = Math.round(G.eco.gdp * 1.03); showToast(`🚢 Торговые договоры: +${gain}B`, 'good'); } },
    print_money: { cost: 0, fn: () => { G.money += 30; G.eco.inflation = clamp(G.eco.inflation + 8, 0, 80); G.stats.happiness = clamp(G.stats.happiness - 5, 0, 100); showToast('🖨 Деньги напечатаны. Инфляция растёт!', 'warn'); } },
    privatize: { cost: 0, fn: () => { G.money += 25; G.eco.unemployment = clamp(G.eco.unemployment + 3, 0, 40); showToast('🏢 Приватизация: +25B, но безработица выросла.', 'warn'); } },
    nationalize: { cost: 20, fn: () => { G.eco.industry = clamp(G.eco.industry + 5, 0, 100); G.stats.happiness = clamp(G.stats.happiness + 8, 0, 100); showToast('🏛 Национализация проведена.', 'good'); } },
  };

  const a = actions[action];
  if (!a) return;
  if (a.cost && G.money < a.cost) { showToast('❌ Недостаточно средств!', 'bad'); return; }
  a.fn();
  G.eco.gdp = Math.max(10, Math.round(G.eco.gdp + (G.eco.industry - 50) * 0.5));
  logAction('economy-log', action);
  renderEconomy();
  renderRightPanel();
  renderTopBar();
}

// ===================== VISUAL NOVEL =====================

let currentDiplomat = null;
let currentDialogIdx = 0;

function openDiplomat(id) {
  const d = DIPLOMATS.find(x => x.id === id);
  if (!d) return;
  currentDiplomat = d;
  currentDialogIdx = 0;

  document.getElementById('diplomat-select').style.display = 'none';
  const scene = document.getElementById('vn-scene');
  scene.style.display = 'flex';

  document.getElementById('vn-bg').textContent = d.bg;
  document.getElementById('vn-portrait').textContent = d.avatar;
  document.getElementById('vn-name-tag').textContent = d.name;
  document.getElementById('vn-speaker').textContent = d.name + ' (' + d.countryName + ')';
  document.getElementById('vn-text').textContent = d.intro;

  updateVNRelBar();
  showVNChoices(d.dialogues[0]);
}

function showVNChoices(dialogue) {
  const choicesEl = document.getElementById('vn-choices');
  if (!dialogue) {
    choicesEl.innerHTML = `<button class="vn-choice neutral-choice" onclick="closeVN()">← Завершить встречу</button>`;
    return;
  }
  document.getElementById('vn-speaker').textContent = currentDiplomat.name;
  document.getElementById('vn-text').textContent = dialogue.text;
  choicesEl.innerHTML = dialogue.choices.map((c, i) =>
    `<button class="vn-choice ${c.type}-choice" onclick="vnChoice(${i})">${c.text}</button>`
  ).join('');
}

function vnChoice(idx) {
  const d = currentDiplomat;
  const dialogue = d.dialogues[currentDialogIdx];
  const choice = dialogue.choices[idx];

  // Show response
  document.getElementById('vn-speaker').textContent = d.name + ' отвечает:';
  document.getElementById('vn-text').textContent = choice.response;

  // Update relation
  G.diplomatRels[d.id] = clamp((G.diplomatRels[d.id] || d.startRel) + choice.rel, 0, 100);
  updateVNRelBar();

  // Also update world relations
  const countryId = d.country;
  if (G.relations[countryId] !== undefined) {
    G.relations[countryId] = clamp(G.relations[countryId] + Math.round(choice.rel / 2), 0, 100);
  }

  const relChange = choice.rel > 0 ? `+${choice.rel}` : `${choice.rel}`;
  showToast(`${d.name}: ${relChange} к отношениям`, choice.rel > 0 ? 'good' : 'bad');
  addEvent(`Встреча с ${d.name}. Ваши отношения изменились на ${relChange}.`, choice.rel > 0 ? 'good' : 'warn');

  // Next dialogue or end
  currentDialogIdx++;
  const next = d.dialogues[currentDialogIdx];

  const choicesEl = document.getElementById('vn-choices');
  setTimeout(() => {
    if (next) {
      showVNChoices(next);
    } else {
      choicesEl.innerHTML = `
        <button class="vn-choice good-choice" onclick="closeVN()">✅ Завершить встречу</button>
        <button class="vn-choice neutral-choice" onclick="restartDiplomat()">🔄 Начать снова</button>
      `;
      document.getElementById('vn-speaker').textContent = 'Встреча завершена';
      document.getElementById('vn-text').textContent = 'Вы завершили разговор с ' + d.name + '.';
    }
  }, 1500);
}

function restartDiplomat() {
  currentDialogIdx = 0;
  const d = currentDiplomat;
  document.getElementById('vn-text').textContent = d.intro;
  showVNChoices(d.dialogues[0]);
  updateVNRelBar();
}

function updateVNRelBar() {
  const d = currentDiplomat;
  const rel = G.diplomatRels[d.id] || d.startRel;
  document.getElementById('vn-rel-fill').style.width = rel + '%';
  document.getElementById('vn-rel-val').textContent = rel;
}

function closeVN() {
  document.getElementById('vn-scene').style.display = 'none';
  document.getElementById('diplomat-select').style.display = 'block';
  renderDiplomats();
}

// ===================== TURN / YEAR ADVANCE =====================

function nextTurn() {
  G.year++;
  G.turn++;

  // Income
  const incomeBase = Math.round((G.eco.industry + G.eco.gdp / 20) / 5) + 5;
  const taxIncome = Math.round(incomeBase * (1 - G.dom.corruption / 200));
  const expenses = Math.round(G.mil.size / 50 + (G.atWar ? 15 : 0));
  const inflPenalty = Math.round(G.eco.inflation / 10);

  G.money = Math.max(0, G.money + taxIncome - expenses - inflPenalty);

  // Natural changes
  G.eco.gdp = Math.max(10, Math.round(G.eco.gdp * (1 + (G.eco.industry - 50) / 500)));
  G.eco.inflation = Math.max(0, G.eco.inflation - 1 + (G.money > 100 ? 1 : 0));
  G.eco.unemployment = clamp(G.eco.unemployment + Math.round((50 - G.eco.industry) / 20), 0, 40);

  // Stability drift
  if (G.stats.happiness < 30) G.stability = clamp(G.stability - 5, 0, 100);
  if (G.stats.happiness > 70) G.stability = clamp(G.stability + 2, 0, 100);
  if (G.dom.repression > 50) G.stability = clamp(G.stability + 3, 0, 100);
  G.stats.stability = G.stability;

  // Population growth
  if (G.year % 5 === 0) G.pop = Math.round(G.pop * 1.01);

  // Update leader
  updateLeader();

  // Historical event
  const evt = HISTORICAL_EVENTS[G.year];
  if (evt) {
    addEvent(evt.text, evt.type);
    addNotif('📰 ' + evt.text.substring(0, 60) + '...', evt.type === 'critical' ? 'warn' : 'neutral');
    showModal('📰 Историческое событие — ' + G.year, evt.text, [{ text: 'Принято к сведению', action: () => {} }]);
  }

  // Random events
  randomEvent();

  // Check game over / special conditions
  checkConditions();

  addEvent(`Год ${G.year}. Доход: +${taxIncome}B, Расходы: -${expenses}B`, 'neutral');
  renderAll();
  showToast(`📅 ${G.year} год. +${taxIncome}B дохода.`, 'warn');
}

function randomEvent() {
  if (Math.random() < 0.3) {
    const events = [
      { text: 'Хороший урожай! Народ доволен.', fn: () => { G.stats.happiness = clamp(G.stats.happiness + 5, 0, 100); G.money += 5; }, type: 'good' },
      { text: 'Забастовка рабочих! Производство упало.', fn: () => { G.eco.industry = clamp(G.eco.industry - 5, 0, 100); G.stats.happiness = clamp(G.stats.happiness - 5, 0, 100); }, type: 'warn' },
      { text: 'Коррупционный скандал раскрыт! Репутация пострадала.', fn: () => { G.stats.reputation = clamp(G.stats.reputation - 8, 0, 100); G.dom.corruption = clamp(G.dom.corruption + 5, 0, 100); }, type: 'warn' },
      { text: 'Военный прорыв! Новые технологии открыты.', fn: () => { G.mil.tech = clamp(G.mil.tech + 5, 0, 100); }, type: 'good' },
      { text: 'Экономический подъём! ВВП вырос.', fn: () => { G.eco.gdp = Math.round(G.eco.gdp * 1.05); G.money += 8; }, type: 'good' },
      { text: 'Засуха! Сельское хозяйство пострадало.', fn: () => { G.eco.agriculture = clamp(G.eco.agriculture - 8, 0, 100); G.stats.happiness = clamp(G.stats.happiness - 3, 0, 100); }, type: 'warn' },
      { text: 'Дипломатический успех! Отношения с рядом стран улучшились.', fn: () => { Object.keys(G.relations).forEach(k => { G.relations[k] = clamp(G.relations[k] + 3, 0, 100); }); G.stats.reputation = clamp(G.stats.reputation + 5, 0, 100); }, type: 'good' },
      { text: 'Эпидемия! Потери среди населения.', fn: () => { G.pop = Math.max(1, Math.round(G.pop * 0.98)); G.stats.happiness = clamp(G.stats.happiness - 8, 0, 100); }, type: 'critical' },
    ];
    const e = events[Math.floor(Math.random() * events.length)];
    e.fn();
    addEvent('Случайное событие: ' + e.text, e.type);
    addNotif('🎲 ' + e.text, e.type === 'good' ? 'good' : 'warn');
  }
}

function checkConditions() {
  if (G.stability < 10) {
    addEvent('КРИЗИС! Стабильность на нуле. Страна на грани революции!', 'critical');
    addNotif('🔴 КРИТИЧЕСКИЙ КРИЗИС! Стабильность < 10%', 'warn');
    if (!G.achievements.includes('Выживание')) {} // could trigger game over
  }
  if (G.money <= 0) {
    addNotif('⚠ Казна пуста! Срочно нужны доходы.', 'warn');
    G.stats.happiness = clamp(G.stats.happiness - 5, 0, 100);
  }
  if (G.stats.happiness < 20) {
    addNotif('😡 Народ недоволен! Революция возможна.', 'warn');
    G.stability = clamp(G.stability - 8, 0, 100);
  }
  if (G.stats.reputation >= 90 && !G.achievements.includes('Мировой лидер')) {
    G.achievements.push('Мировой лидер');
    showToast('🏅 Достижение: Мировой лидер!', 'good');
  }
  if (G.money >= 200 && !G.achievements.includes('Экономическая сверхдержава')) {
    G.achievements.push('Экономическая сверхдержава');
    showToast('🏅 Достижение: Экономическая сверхдержава!', 'good');
  }
  if (G.mil.nuclear && !G.achievements.includes('Ядерная держава')) {
    G.achievements.push('Ядерная держава');
  }
}

// ===================== HELPERS =====================

function getEra() {
  return ERAS.find(e => G.year >= e.start && G.year <= e.end) || ERAS[ERAS.length - 1];
}

function getCrises() {
  const c = [];
  if (G.stability < 30) c.push('Политическая нестабильность');
  if (G.eco.inflation > 20) c.push('Высокая инфляция (' + G.eco.inflation + '%)');
  if (G.eco.unemployment > 20) c.push('Высокая безработица (' + G.eco.unemployment + '%)');
  if (G.stats.happiness < 25) c.push('Народное недовольство');
  if (G.money < 5) c.push('Бюджетный кризис');
  if (G.atWar) c.push('Война: ' + G.warWith.join(', '));
  return c;
}

function getAllies() {
  return WORLD_COUNTRIES.filter(wc => G.relations[wc.id] >= 70).map(wc => wc.flag + ' ' + wc.name);
}

function clamp(val, min, max) { return Math.min(max, Math.max(min, val)); }

function addEvent(text, type = 'neutral') {
  G.events.push({ year: G.year, text, type });
  if (G.events.length > 100) G.events.shift();
}

function addNotif(text, type = 'neutral') {
  G.notifications.push({ text, type });
  if (G.notifications.length > 20) G.notifications.shift();
}

function logAction(logId, text) {
  const log = document.getElementById(logId);
  if (!log) return;
  const entry = document.createElement('div');
  entry.className = 'log-entry';
  entry.textContent = `[${G.year}] ${text}`;
  log.insertBefore(entry, log.firstChild);
  if (log.children.length > 15) log.removeChild(log.lastChild);
}

// ===================== MODAL =====================

function showModal(title, body, choices) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').textContent = body;
  const mc = document.getElementById('modal-choices');
  mc.innerHTML = choices.map((c, i) =>
    `<button class="modal-choice" onclick="modalChoice(${i})">${c.text}</button>`
  ).join('');
  window._modalChoices = choices;
  document.getElementById('modal-overlay').style.display = 'flex';
}

function modalChoice(idx) {
  closeModal();
  if (window._modalChoices && window._modalChoices[idx]) {
    window._modalChoices[idx].action();
  }
}

function closeModal() {
  document.getElementById('modal-overlay').style.display = 'none';
}

// ===================== TOAST =====================

let toastTimer = null;
function showToast(msg, type = 'neutral') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show' + (type === 'good' ? ' toast-good' : type === 'bad' ? ' toast-bad' : ' toast-warn');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = 'toast'; }, 3000);
}
