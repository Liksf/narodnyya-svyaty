(function () {
  const DICT = {
    ru: {
      'lang.label': 'Язык',
      'nav.menuLabel': 'Меню',
      'nav.home': 'Главная',
      'nav.photos': 'Ваши фото',
      'nav.news': 'Новости',
      'nav.menu': 'Меню',
      'nav.events': 'Запись на вечорки',
      'nav.qr': 'QR-код',
      'nav.accountShort': 'ЛК',
      'nav.accountTitle': 'Личный кабинет',
      'nav.logout': 'Выйти',

      'map.alt': 'Карта',
      'popup.close': 'Закрыть',
      'route.hide': 'Скрыть маршрут',
      'route.show': 'Показать маршрут',
      'route.tag': 'Маршрут',
      'route.error': 'Не удалось построить маршрут: {msg}',

      'pin.kupalle': 'Купалле',
      'pin.bagach': 'Багач',
      'pin.maslenitsa': 'Масленица',
      'pin.kalyady': 'Коляды',

      'loc.kupalle': 'Статуя Купалле',
      'loc.maslenitsa': 'Статуя Масленица',
      'loc.skatepark': 'Скейт-парк',
      'loc.bagach': 'Статуя Багач',
      'loc.kolyadovshchiki': 'Статуя Колядовщиков',
      'loc.sand-playground': 'Детская площадка',
      'loc.foodcourt': 'Фудкорт',
      'loc.stage': 'Центральная сцена',
      'loc.volleyball': 'Волейбольная площадка',
      'loc.workshop-1': 'Мастерская 1',
      'loc.workshop-2': 'Мастерская 2',
      'loc.workshop-3': 'Мастерская 3',
      'loc.workshop-4': 'Мастерская 4',
      'loc.workshop-5': 'Мастерская 5',
      'loc.workshop-6': 'Мастерская 6',
      'loc.workshop-7': 'Мастерская 7',

      'popup.kupalle.title': 'Купалле',
      'popup.kupalle.altCocoons': 'Купалле, коканы спокойствия',
      'popup.kupalle.text1': 'Композиция с женщиной, пускающей венок со свечой в реку, передаёт магию самой короткой ночи, идею очищения, любви и единения с природой. Это эмоциональный центр зоны: особенно выразительно скульптура смотрится на закате и при вечерней подсветке, становясь самой атмосферной фотолокацией летнего вечера.',
      'popup.kupalle.text2': 'Зона релаксации «Коканы спакою». Пространство рассчитано на тех, кто ищет уединение и тишину: сюда приходят пары, читатели, люди, работающие удалённо, чтобы отдохнуть от городской суеты. 24 кресла‑кокона у воды на пирсе дают каждому гостю личное пространство.',
      'popup.bagach.title': 'Багач',
      'popup.bagach.text1': 'Монументальный образ женщины с зерновым снопом и дарами природы — это благодарность земле, символ плодородия и достатка.',
      'popup.bagach.altFood': 'Фудкорт',
      'popup.bagach.text2': 'Здесь можно попробовать уличную еду и традиционные белорусские угощения из стилизованного фудтрака парка, посидеть за столиками с орнаментом, символизирующим богатство и урожай. Особенность пространства — формат аренды для владельцев фудтраков: это даёт разнообразие кухни в течение года.',
      'popup.bagach.gotoMenu': 'Перейти в меню',
      'popup.bagach.altGazebo': 'Беседки',
      'popup.bagach.text3': 'Три полуоткрытые беседки рассчитаны на компании от 4 до 12 человек, семьи с детьми и всех, кто хочет провести время в уединении. Камерная атмосфера создаётся за счёт рустикального стиля. Беседки доступны по часам или на день: их удобно бронировать для небольших праздников, дней рождения, спокойных встреч.',
      'popup.maslenitsa.title': 'Масленица',
      'popup.maslenitsa.text1': 'Образ гостеприимной хозяйки с угощением в руках задаёт тёплый, радостный тон всей зоне: это символ щедрости, встречи весны и обновления. Её образ поддерживает атмосферу веселья и объединяет пространство вокруг себя.',
      'popup.maslenitsa.altSkate': 'Скейт-парк',
      'popup.maslenitsa.text2': 'Зона создана для подростков и молодёжи, увлечённых скейтбордингом, роллерблейдингом и велотриалом: здесь найдут себе занятие и новички, и опытные райдеры благодаря разнообразию элементов (радиусы, фанбоксы, рейлы).',
      'popup.kalyady.title': 'Коляды',
      'popup.kalyady.text1': 'Это центральный акцент зимней зоны и самая выразительная фотолокация: фактурный бетон красиво смотрится со снегом, а динамичные силуэты колядовщиков создают ощущение движения и таинства.',
      'popup.kalyady.altPony': 'Детская площадка «Вянок радасці»',
      'popup.kalyady.text2': 'Детская площадка «Вянок радасці». Площадка рассчитана на семьи с детьми от 3 до 12 лет: здесь комфортно и малышам с родителями, и ребятам постарше. Пространство на безопасном резиновом покрытии соединяет игру с культурным кодом с помощью орнаментов в на горках.',
      'popup.workshop-1.title': 'Мастерская 1',
      'popup.workshop-1.text': 'Продажа изделий из глины, соломки и природных материалов. Гончарные изделия, керамическая посуда, декоративные обереги, соломенные композиции и сувениры с символикой богатства и урожая. Проведение мастер-классов по изготовлению соломенных оберегов.',
      'popup.workshop-2.title': 'Мастерская 2',
      'popup.workshop-2.text': 'Продажа изделий народного ткачества, вышивки и вязания: рушники, пояса, салфетки, тканевые куклы и декоративные панно. Проведение мастер-классов по традиционной вышивке и созданию народных кукол.',
      'popup.workshop-3.title': 'Мастерская 3',
      'popup.workshop-3.text': 'Продажа рождественских и новогодних украшений ручной работы: соломенные звёзды, ёлочные игрушки, венки, праздничные композиции и декоративные свечи. Проведение мастер-классов по изготовлению рождественских украшений.',
      'popup.workshop-4.title': 'Мастерская 4',
      'popup.workshop-4.text': 'Продажа традиционных масок для колядования, костюмных элементов, оберегов, сувениров и изделий из дерева. Проведение мастер-классов по созданию масок животных и атрибутов колядных обходов.',
      'popup.workshop-5.title': 'Мастерская 5',
      'popup.workshop-5.text': 'Продажа изделий из дерева, расписных ложек, глиняной посуды, традиционных кукол-маслениц, текстильных сувениров и праздничных оберегов. Проведение мастер-классов по изготовлению кукол-маслениц и народных украшений.',
      'popup.workshop-6.title': 'Мастерская 6',
      'popup.workshop-6.text': 'Продажа венков из сухоцветов и искусственных растений, плетёных украшений, цветочных аксессуаров, оберегов и сувениров с природными мотивами. Проведение мастер-классов по плетению традиционных купальских венков.',
      'popup.workshop-7.title': 'Мастерская 7',
      'popup.workshop-7.text': 'Продажа изделий из дерева, декоративных свечей, украшений с растительными орнаментами, изделий из бисера и природных материалов. Проведение мастер-классов по созданию свечей, плетению украшений и изготовлению купальских сувениров.',
      'popup.volleyball.title': 'Волейбольная площадка',
      'popup.volleyball.text': 'Локация для компаний и любителей командного спорта любого возраста и уровня подготовки: здесь легко собраться спонтанно и сыграть несколько партий.',

      'news.title': 'Новости',
      'news.add': 'Добавить новость',
      'news.featured': 'Выбрать главные новости',
      'news.homeEmpty': 'Главных новостей пока нет.',
      'news.addTitle': 'Добавить новость',
      'news.titlePh': 'Заголовок новости',
      'news.descPh': 'Описание',
      'news.featuredTitle': 'Главные новости',
      'news.featuredHint': 'Отметьте новости. Они появятся на Главной странице.',
      'news.featuredEmpty': 'Новостей пока нет.',
      'news.noTitle': 'Без названия',
      'news.needTitle': 'Введите заголовок новости.',
      'news.savedNoImage': 'Новость сохранена без картинки: в таблице news нет столбца image_url.',
      'news.saveError': 'Не удалось сохранить новость: {msg}',
      'news.deleteError': 'Не удалось удалить новость: {msg}',
      'news.confirmDelete': 'Удалить новость «{title}»?',
      'news.featuredError': 'Не удалось сохранить главные новости: {msg}',

      'menu.title': 'Меню',
      'menu.add': 'Добавить блюдо',
      'menu.addTitle': 'Добавить блюдо',
      'menu.titlePh': 'Название блюда',
      'menu.descPh': 'Описание',
      'menu.needTitle': 'Введите название блюда.',
      'menu.savedNoImage': 'Блюдо сохранено без картинки: в таблице menu нет столбца image_url.',
      'menu.saveError': 'Не удалось сохранить блюдо: {msg}',
      'menu.deleteError': 'Не удалось удалить блюдо: {msg}',
      'menu.confirmDelete': 'Удалить блюдо «{title}»?',

      'events.title': 'Запись на вечорки',
      'events.add': 'Добавить мероприятие',
      'events.editTitle': 'Редактировать мероприятие',
      'events.titlePh': 'Название мероприятия',
      'events.descPh': 'Описание',
      'events.start': 'Начало',
      'events.end': 'Конец',
      'events.seatsPh': 'Количество мест',
      'events.houseLabel': 'Номер домика для мастер-класса (обязательно)',
      'events.housePh': 'От 1 до 7',
      'events.empty': 'Здесь пока пусто.',
      'events.needHouse': 'Укажите номер домика для мастер-класса: целое число от 1 до 7.',
      'events.badHouse': 'Укажите номер домика: целое число от 1 до 7.',
      'events.needTitle': 'Введите название мероприятия.',
      'events.needStart': 'Укажите время начала.',
      'events.needEnd': 'Укажите время окончания.',
      'events.badTime': 'Время окончания должно быть позже начала.',
      'events.needSeats': 'Укажите количество мест: целое число от 1.',
      'events.saveError': 'Не удалось сохранить мероприятие: {msg}',
      'events.createError': 'Не удалось создать мероприятие: {msg}',
      'events.onlyModerator': 'Менять мероприятия может только модератор.',
      'events.notFound': 'Мероприятие не найдено. Обновите страницу.',
      'events.badSeats': 'Количество мест должно быть не меньше 1.',
      'events.tooMany': 'Нельзя поставить {seats} {word}: уже записались {taken} человек. Сначала освободите места.',
      'events.saveBadAnswer': 'Не удалось сохранить мероприятие: непонятный ответ базы.',
      'events.houseSaveError': 'Не удалось сохранить номер домика: {msg}',
      'events.house': 'Домик № {n}',
      'events.seatsLeft': 'Свободных мест: {left} из {total}',
      'events.signedUp': 'Вы записаны',
      'events.cancel': 'Отменить запись',
      'events.full': 'Места кончились',
      'events.signup': 'Записаться',
      'events.edit': 'Редактировать',
      'events.delete': 'Удалить',
      'events.confirmDelete': 'Удалить мероприятие «{title}»?',
      'events.deleteError': 'Не удалось удалить мероприятие: {msg}',
      'events.deleteDenied': 'Не удалось удалить мероприятие: база не разрешает удаление.',
      'events.peopleLoading': 'Загрузка списка…',
      'events.peopleError': 'Список записавшихся не загрузился.',
      'events.peopleEmpty': 'Пока никто не записался.',
      'events.peopleTitle': 'Записались: {n}',
      'events.signupError': 'Не удалось записаться: {msg}',
      'events.fullAlert': 'Места кончились.',
      'events.signupBadAnswer': 'Не удалось записаться: непонятный ответ базы.',
      'events.signupNeedAuth': 'Войдите в аккаунт, чтобы записаться.',
      'events.cancelError': 'Не удалось отменить запись: {msg}',
      'events.cancelDenied': 'Не удалось отменить запись: база не разрешает удаление.',

      'common.save': 'Сохранить',
      'common.cancel': 'Отмена',
      'common.needAuth': 'Войдите в аккаунт.',
      'common.open': 'Открыть',
      'common.delete': 'Удалить',
      'common.edit': 'Редактировать',

      'qr.title': 'QR-код',
      'qr.scannerTitle': 'Сканер QR-кодов',
      'qr.hint': 'Включите камеру или выберите фото из галереи. После сканирования статуи начисляются баллы, после сканирования видео появляется ролик.',
      'qr.camera': 'Открыть камеру',
      'qr.gallery': 'Выбрать из галереи',
      'qr.stop': 'Остановить камеру',
      'qr.openLink': 'Открыть ссылку',
      'qr.result': 'Результат: {text}',
      'qr.noCamera': 'Камера недоступна в этом браузере.',
      'qr.cameraError': 'Не удалось включить камеру. Разрешите доступ к камере.',
      'qr.noQr': 'QR-код на этом фото не найден.',
      'qr.needAuthStatue': 'Это статуя «{name}». Баллы начисляются в личном кабинете. Войдите в аккаунт.',
      'qr.pointsError': 'Не удалось сохранить баллы: {msg}',
      'qr.gotPoints': 'Статуя «{name}»: +{points} баллов. Баллы в личном кабинете.',
      'qr.already': 'За статую «{name}» баллы уже начислены.',
      'qr.limit': 'Набрано максимум баллов (20).',
      'qr.needAuth': 'Войдите в аккаунт, чтобы получить баллы.',
      'qr.badAnswer': 'Не удалось сохранить баллы: непонятный ответ базы.',

      'account.title': 'Личный кабинет',
      'account.pointsTitle': 'Мои баллы',
      'account.total': 'Всего баллов:',
      'account.pointsEmpty': 'Пока нет баллов. Сканируйте QR-коды на статуях.',
      'account.pointsError': 'Баллы не загрузились. Проверьте таблицу user_points в базе.',
      'account.pointsLine': '{name} — {points} {word}',
      'account.routesTitle': 'Мои маршруты',
      'account.routesEmpty': 'Пока нет сохранённых маршрутов.',
      'account.routeDefault': 'Маршрут',
      'account.upload': 'Загрузить фото',

      'photos.title': 'Ваши фото',
      'photos.empty': 'Пока нет фото.',
      'photos.guest': 'Гость',
      'photos.author': 'Автор: {author}',
      'photos.authorMe': 'Автор: {author} (вы)',
      'photos.alt': 'Фото',
      'photos.needAuth': 'Войдите в аккаунт, чтобы загрузить фото.',

      'auth.title': 'Вход / Регистрация',
      'auth.emailPh': 'Email',
      'auth.passPh': 'Пароль',
      'auth.login': 'Войти',
      'auth.register': 'Зарегистрироваться',
      'auth.hello': 'Привет, {nick}!',
      'auth.error': 'Ошибка: {msg}',
      'auth.registered': 'Успешно! Теперь войдите.',

      'footer.contact': 'Для связи напишите нам на почту:',
      'footer.helper': 'ИИ-помощник',
      'viewer.alt': 'Фото полностью',
      'viewer.delete': 'Удалить фото',

      'ai.title': 'ИИ-помощник',
      'ai.label': 'Опишите, что вам интересно',
      'ai.placeholder': 'Например: люблю природу, хочу спокойную прогулку',
      'ai.submit': 'Подобрать маршрут',
      'ai.hintsTitle': 'Подсказки',
      'ai.hint1': 'Сколько вам лет?',
      'ai.hint2': 'Чем вы увлекаетесь?',
      'ai.hint3': 'Чего хотите больше: движа или спокойствия?',
      'ai.hint4': 'Планируете ли посещение мастер-классов?',
      'ai.hint5': 'Есть ли у вас в компании дети?',

      'chat.title': 'Чат-помощник парка',
      'chat.welcome': 'Здравствуйте! Я отвечаю на вопросы о парке «Народныя святы Беларусі» и о белорусских народных праздниках. Напишите свой вопрос.',
      'chat.fallback': 'Не получилось ответить: ИИ сейчас недоступен. Попробуйте спросить ещё раз чуть позже.',
      'chat.open': 'Открыть чат',
      'chat.clear': 'Очистить',
      'chat.clearTitle': 'Очистить историю',
      'chat.close': 'Закрыть чат',
      'chat.placeholder': 'Введите вопрос...',
      'chat.send': 'Отправить',
      'chat.thinking': 'Думаю…'
    },
    be: {
      'lang.label': 'Мова',
      'nav.menuLabel': 'Меню',
      'nav.home': 'Галоўная',
      'nav.photos': 'Вашы фота',
      'nav.news': 'Навіны',
      'nav.menu': 'Меню',
      'nav.events': 'Запіс на вячоркі',
      'nav.qr': 'QR-код',
      'nav.accountShort': 'АК',
      'nav.accountTitle': 'Асабісты кабінет',
      'nav.logout': 'Выйсці',

      'map.alt': 'Карта',
      'popup.close': 'Закрыць',
      'route.hide': 'Схаваць маршрут',
      'route.show': 'Паказаць маршрут',
      'route.tag': 'Маршрут',
      'route.error': 'Не ўдалося пабудаваць маршрут: {msg}',

      'pin.kupalle': 'Купалле',
      'pin.bagach': 'Багач',
      'pin.maslenitsa': 'Масленіца',
      'pin.kalyady': 'Каляды',

      'loc.kupalle': 'Статуя Купалле',
      'loc.maslenitsa': 'Статуя Масленіца',
      'loc.skatepark': 'Скейт-парк',
      'loc.bagach': 'Статуя Багач',
      'loc.kolyadovshchiki': 'Статуя Калядоўшчыкаў',
      'loc.sand-playground': 'Дзіцячая пляцоўка',
      'loc.foodcourt': 'Фудкорт',
      'loc.stage': 'Цэнтральная сцэна',
      'loc.volleyball': 'Валейбольная пляцоўка',
      'loc.workshop-1': 'Майстэрня 1',
      'loc.workshop-2': 'Майстэрня 2',
      'loc.workshop-3': 'Майстэрня 3',
      'loc.workshop-4': 'Майстэрня 4',
      'loc.workshop-5': 'Майстэрня 5',
      'loc.workshop-6': 'Майстэрня 6',
      'loc.workshop-7': 'Майстэрня 7',

      'popup.kupalle.title': 'Купалле',
      'popup.kupalle.altCocoons': 'Купалле, коканы спакою',
      'popup.kupalle.text1': 'Кампазіцыя з жанчынай, якая пускае вянок са свечкай у раку, перадае магію самай кароткай ночы, ідэю ачышчэння, кахання і яднання з прыродай. Гэта эмацыйны цэнтр зоны: асабліва выразна скульптура выглядае на захадзе сонца і пры вячэрняй падсветцы, становячыся самай атмасфернай фоталакацыяй летняга вечара.',
      'popup.kupalle.text2': 'Зона рэлаксацыі «Коканы спакою». Прастора разлічана на тых, хто шукае уадзіноту і цішыню: сюды прыходзяць пары, чытачы, людзі, якія працуюць дыстанцыйна, каб адпачыць ад гарадской мітусні. 24 крэслы-кокана каля вады на пірсе даюць кожнаму госцю асабістую прастору.',
      'popup.bagach.title': 'Багач',
      'popup.bagach.text1': 'Манументальны вобраз жанчыны з зярнявым снапом і дарамі прыроды — гэта ўдзячнасць зямлі, сімвал урадлівасці і дастатку.',
      'popup.bagach.altFood': 'Фудкорт',
      'popup.bagach.text2': 'Тут можна пакаштаваць вулічную ежу і традыцыйныя беларускія частаванні са стылізаванага фудтрака парка, пасядзець за столікамі з арнаментам, які сімвалізуе багацце і ўраджай. Асаблівасць прасторы — фармат арэнды для ўладальнікаў фудтракаў: гэта дае разнастайнасць кухні на працягу года.',
      'popup.bagach.gotoMenu': 'Перайсці ў меню',
      'popup.bagach.altGazebo': 'Альтанкі',
      'popup.bagach.text3': 'Тры напаўадкрытыя альтанкі разлічаны на кампаніі ад 4 да 12 чалавек, сем’і з дзецьмі і ўсіх, хто хоча правесці час ва уадзіноце. Камерную атмасферу стварае рустыкальны стыль. Альтанкі даступныя па гадзінах або на дзень: іх зручна браніраваць для невялікіх святаў, дзён нараджэння, спакойных сустрэч.',
      'popup.maslenitsa.title': 'Масленіца',
      'popup.maslenitsa.text1': 'Вобраз гасціннай гаспадыні з частаваннем у руках задае цёплы, радасны тон усёй зоне: гэта сімвал шчодрасці, сустрэчы вясны і абнаўлення. Яе вобраз падтрымлівае атмасферу весялосці і аб’ядноўвае прастору вакол сябе.',
      'popup.maslenitsa.altSkate': 'Скейт-парк',
      'popup.maslenitsa.text2': 'Зона створана для падлеткаў і моладзі, захапленых скейтбордынгам, ролерблейдынгам і велатрыялам: тут знойдуць занятак і пачаткоўцы, і вопытныя райдары дзякуючы разнастайнасці элементаў (радыусы, фанбоксы, рэйлы).',
      'popup.kalyady.title': 'Каляды',
      'popup.kalyady.text1': 'Гэта цэнтральны акцэнт зімовай зоны і самая выразная фоталакацыя: фактурны бетон прыгожа выглядае са снегам, а дынамічныя сілуэты калядоўшчыкаў ствараюць адчуванне руху і таямніцы.',
      'popup.kalyady.altPony': 'Дзіцячая пляцоўка «Вянок радасці»',
      'popup.kalyady.text2': 'Дзіцячая пляцоўка «Вянок радасці». Пляцоўка разлічана на сем’і з дзецьмі ад 3 да 12 гадоў: тут камфортна і малечы з бацькамі, і дзецям пастарэйшым. Прастора на бяспечным гумовым пакрыцці злучае гульню з культурным кодам з дапамогай арнаментаў на горках.',
      'popup.workshop-1.title': 'Майстэрня 1',
      'popup.workshop-1.text': 'Продаж вырабаў з гліны, саломкі і прыродных матэрыялаў. Ганчарныя вырабы, керамічны посуд, дэкаратыўныя абярэгі, саламяныя кампазіцыі і сувеніры з сімволікай багацця і ўраджаю. Правядзенне майстар-класаў па вырабленні саламяных абярэгаў.',
      'popup.workshop-2.title': 'Майстэрня 2',
      'popup.workshop-2.text': 'Продаж вырабаў народнага ткацтва, вышыўкі і вязання: ручнікі, паясы, сурвэткі, тканыя лялькі і дэкаратыўныя пано. Правядзенне майстар-класаў па традыцыйнай вышыўцы і стварэнні народных лялек.',
      'popup.workshop-3.title': 'Майстэрня 3',
      'popup.workshop-3.text': 'Продаж калядных і навагодніх упрыгожанняў ручной работы: саламяныя зоркі, ёлачныя цацкі, вянкі, святочныя кампазіцыі і дэкаратыўныя свечкі. Правядзенне майстар-класаў па вырабленні калядных упрыгожанняў.',
      'popup.workshop-4.title': 'Майстэрня 4',
      'popup.workshop-4.text': 'Продаж традыцыйных масак для калядавання, касцюмных элементаў, абярэгаў, сувеніраў і вырабаў з дрэва. Правядзенне майстар-класаў па стварэнні масак жывёл і атрыбутаў калядных абыходаў.',
      'popup.workshop-5.title': 'Майстэрня 5',
      'popup.workshop-5.text': 'Продаж вырабаў з дрэва, распісных лыжак, глінянага посуду, традыцыйных лялек-масленіц, тэкстыльных сувеніраў і святочных абярэгаў. Правядзенне майстар-класаў па вырабленні лялек-масленіц і народных упрыгожанняў.',
      'popup.workshop-6.title': 'Майстэрня 6',
      'popup.workshop-6.text': 'Продаж вянкоў з сухакветаў і штучных раслін, плеценых упрыгожанняў, кветкавых аксесуараў, абярэгаў і сувеніраў з прыроднымі матывамі. Правядзенне майстар-класаў па пляценні традыцыйных купальскіх вянкоў.',
      'popup.workshop-7.title': 'Майстэрня 7',
      'popup.workshop-7.text': 'Продаж вырабаў з дрэва, дэкаратыўных свечак, упрыгожанняў з расліннымі арнаментамі, вырабаў з бісеру і прыродных матэрыялаў. Правядзенне майстар-класаў па стварэнні свечак, пляценні ўпрыгожанняў і вырабленні купальскіх сувеніраў.',
      'popup.volleyball.title': 'Валейбольная пляцоўка',
      'popup.volleyball.text': 'Лакацыя для кампаній і аматараў каманднага спорту любога ўзросту і ўзроўню падрыхтоўкі: тут лёгка сабрацца спантанна і згуляць некалькі партый.',

      'news.title': 'Навіны',
      'news.add': 'Дадаць навіну',
      'news.featured': 'Абраць галоўныя навіны',
      'news.homeEmpty': 'Галоўных навін пакуль няма.',
      'news.addTitle': 'Дадаць навіну',
      'news.titlePh': 'Загаловак навіны',
      'news.descPh': 'Апісанне',
      'news.featuredTitle': 'Галоўныя навіны',
      'news.featuredHint': 'Адзначце навіны. Яны з’явяцца на Галоўнай старонцы.',
      'news.featuredEmpty': 'Навін пакуль няма.',
      'news.noTitle': 'Без назвы',
      'news.needTitle': 'Увядзіце загаловак навіны.',
      'news.savedNoImage': 'Навіна захавана без малюнка: у табліцы news няма слупка image_url.',
      'news.saveError': 'Не ўдалося захаваць навіну: {msg}',
      'news.deleteError': 'Не ўдалося выдаліць навіну: {msg}',
      'news.confirmDelete': 'Выдаліць навіну «{title}»?',
      'news.featuredError': 'Не ўдалося захаваць галоўныя навіны: {msg}',

      'menu.title': 'Меню',
      'menu.add': 'Дадаць страву',
      'menu.addTitle': 'Дадаць страву',
      'menu.titlePh': 'Назва стравы',
      'menu.descPh': 'Апісанне',
      'menu.needTitle': 'Увядзіце назву стравы.',
      'menu.savedNoImage': 'Страва захавана без малюнка: у табліцы menu няма слупка image_url.',
      'menu.saveError': 'Не ўдалося захаваць страву: {msg}',
      'menu.deleteError': 'Не ўдалося выдаліць страву: {msg}',
      'menu.confirmDelete': 'Выдаліць страву «{title}»?',

      'events.title': 'Запіс на вячоркі',
      'events.add': 'Дадаць мерапрыемства',
      'events.editTitle': 'Рэдагаваць мерапрыемства',
      'events.titlePh': 'Назва мерапрыемства',
      'events.descPh': 'Апісанне',
      'events.start': 'Пачатак',
      'events.end': 'Канец',
      'events.seatsPh': 'Колькасць месцаў',
      'events.houseLabel': 'Нумар доміка для майстар-класа (абавязкова)',
      'events.housePh': 'Ад 1 да 7',
      'events.empty': 'Тут пакуль пуста.',
      'events.needHouse': 'Укажыце нумар доміка для майстар-класа: цэлы лік ад 1 да 7.',
      'events.badHouse': 'Укажыце нумар доміка: цэлы лік ад 1 да 7.',
      'events.needTitle': 'Увядзіце назву мерапрыемства.',
      'events.needStart': 'Укажыце час пачатку.',
      'events.needEnd': 'Укажыце час заканчэння.',
      'events.badTime': 'Час заканчэння павінен быць пазней за пачатак.',
      'events.needSeats': 'Укажыце колькасць месцаў: цэлы лік ад 1.',
      'events.saveError': 'Не ўдалося захаваць мерапрыемства: {msg}',
      'events.createError': 'Не ўдалося стварыць мерапрыемства: {msg}',
      'events.onlyModerator': 'Мяняць мерапрыемствы можа толькі мадэратар.',
      'events.notFound': 'Мерапрыемства не знойдзена. Абнавіце старонку.',
      'events.badSeats': 'Колькасць месцаў павінна быць не менш за 1.',
      'events.tooMany': 'Нельга паставіць {seats} {word}: ужо запісаліся {taken} чалавек. Спачатку вызваліце месцы.',
      'events.saveBadAnswer': 'Не ўдалося захаваць мерапрыемства: незразумелы адказ базы.',
      'events.houseSaveError': 'Не ўдалося захаваць нумар доміка: {msg}',
      'events.house': 'Домік № {n}',
      'events.seatsLeft': 'Вольных месцаў: {left} з {total}',
      'events.signedUp': 'Вы запісаны',
      'events.cancel': 'Адмяніць запіс',
      'events.full': 'Месцы скончыліся',
      'events.signup': 'Запісацца',
      'events.edit': 'Рэдагаваць',
      'events.delete': 'Выдаліць',
      'events.confirmDelete': 'Выдаліць мерапрыемства «{title}»?',
      'events.deleteError': 'Не ўдалося выдаліць мерапрыемства: {msg}',
      'events.deleteDenied': 'Не ўдалося выдаліць мерапрыемства: база не дазваляе выдаленне.',
      'events.peopleLoading': 'Загрузка спіса…',
      'events.peopleError': 'Спіс запісаных не загрузіўся.',
      'events.peopleEmpty': 'Пакуль ніхто не запісаўся.',
      'events.peopleTitle': 'Запісаліся: {n}',
      'events.signupError': 'Не ўдалося запісацца: {msg}',
      'events.fullAlert': 'Месцы скончыліся.',
      'events.signupBadAnswer': 'Не ўдалося запісацца: незразумелы адказ базы.',
      'events.signupNeedAuth': 'Увайдзіце ў акаўнт, каб запісацца.',
      'events.cancelError': 'Не ўдалося адмяніць запіс: {msg}',
      'events.cancelDenied': 'Не ўдалося адмяніць запіс: база не дазваляе выдаленне.',

      'common.save': 'Захаваць',
      'common.cancel': 'Адмена',
      'common.needAuth': 'Увайдзіце ў акаўнт.',
      'common.open': 'Адкрыць',
      'common.delete': 'Выдаліць',
      'common.edit': 'Рэдагаваць',

      'qr.title': 'QR-код',
      'qr.scannerTitle': 'Сканер QR-кодаў',
      'qr.hint': 'Уключыце камеру або выберыце фота з галерэі. Пасля сканавання статуі налічваюцца балы, пасля сканавання відэа з’яўляецца ролік.',
      'qr.camera': 'Адкрыць камеру',
      'qr.gallery': 'Выбраць з галерэі',
      'qr.stop': 'Спыніць камеру',
      'qr.openLink': 'Адкрыць спасылку',
      'qr.result': 'Вынік: {text}',
      'qr.noCamera': 'Камера недаступная ў гэтым браўзеры.',
      'qr.cameraError': 'Не ўдалося ўключыць камеру. Дазвольце доступ да камеры.',
      'qr.noQr': 'QR-код на гэтым фота не знойдзены.',
      'qr.needAuthStatue': 'Гэта статуя «{name}». Балы налічваюцца ў асабістым кабінеце. Увайдзіце ў акаўнт.',
      'qr.pointsError': 'Не ўдалося захаваць балы: {msg}',
      'qr.gotPoints': 'Статуя «{name}»: +{points} балаў. Балы ў асабістым кабінеце.',
      'qr.already': 'За статую «{name}» балы ўжо налічаны.',
      'qr.limit': 'Набрана максімум балаў (20).',
      'qr.needAuth': 'Увайдзіце ў акаўнт, каб атрымаць балы.',
      'qr.badAnswer': 'Не ўдалося захаваць балы: незразумелы адказ базы.',

      'account.title': 'Асабісты кабінет',
      'account.pointsTitle': 'Мае балы',
      'account.total': 'Усяго балаў:',
      'account.pointsEmpty': 'Пакуль няма балаў. Сканіруйце QR-коды на статуях.',
      'account.pointsError': 'Балы не загрузіліся. Праверце табліцу user_points у базе.',
      'account.pointsLine': '{name} — {points} {word}',
      'account.routesTitle': 'Мае маршруты',
      'account.routesEmpty': 'Пакуль няма захаваных маршрутаў.',
      'account.routeDefault': 'Маршрут',
      'account.upload': 'Загрузіць фота',

      'photos.title': 'Вашы фота',
      'photos.empty': 'Пакуль няма фота.',
      'photos.guest': 'Госць',
      'photos.author': 'Аўтар: {author}',
      'photos.authorMe': 'Аўтар: {author} (вы)',
      'photos.alt': 'Фота',
      'photos.needAuth': 'Увайдзіце ў акаўнт, каб загрузіць фота.',

      'auth.title': 'Уваход / Рэгістрацыя',
      'auth.emailPh': 'Email',
      'auth.passPh': 'Пароль',
      'auth.login': 'Увайсці',
      'auth.register': 'Зарэгістравацца',
      'auth.hello': 'Вітаю, {nick}!',
      'auth.error': 'Памылка: {msg}',
      'auth.registered': 'Поспех! Цяпер увайдзіце.',

      'footer.contact': 'Для сувязі напішыце нам на пошту:',
      'footer.helper': 'ШІ-памочнік',
      'viewer.alt': 'Фота цалкам',
      'viewer.delete': 'Выдаліць фота',

      'ai.title': 'ШІ-памочнік',
      'ai.label': 'Апішыце, што вам цікава',
      'ai.placeholder': 'Напрыклад: люблю прыроду, хачу спакойную прагулку',
      'ai.submit': 'Падабраць маршрут',
      'ai.hintsTitle': 'Падказкі',
      'ai.hint1': 'Колькі вам гадоў?',
      'ai.hint2': 'Чым вы захапляецеся?',
      'ai.hint3': 'Чаго хочаце больш: руху ці спакою?',
      'ai.hint4': 'Ці плануеце наведванне майстар-класаў?',
      'ai.hint5': 'Ці ёсць у вас у кампаніі дзеці?',

      'chat.title': 'Чат-памочнік парка',
      'chat.welcome': 'Вітаю! Я адказваю на пытанні пра парк «Народныя святы Беларусі» і пра беларускія народныя святы. Напішыце сваё пытанне.',
      'chat.fallback': 'Не атрымалася адказаць: ІІ цяпер недаступны. Паспрабуйце спытаць яшчэ раз крыху пазней.',
      'chat.open': 'Адкрыць чат',
      'chat.clear': 'Ачысціць',
      'chat.clearTitle': 'Ачысціць гісторыю',
      'chat.close': 'Закрыць чат',
      'chat.placeholder': 'Увядзіце пытанне...',
      'chat.send': 'Адправіць',
      'chat.thinking': 'Думаю…'
    },
    en: {
      'lang.label': 'Language',
      'nav.menuLabel': 'Menu',
      'nav.home': 'Home',
      'nav.photos': 'Your photos',
      'nav.news': 'News',
      'nav.menu': 'Menu',
      'nav.events': 'Event sign-up',
      'nav.qr': 'QR code',
      'nav.accountShort': 'AC',
      'nav.accountTitle': 'Account',
      'nav.logout': 'Log out',

      'map.alt': 'Map',
      'popup.close': 'Close',
      'route.hide': 'Hide route',
      'route.show': 'Show route',
      'route.tag': 'Route',
      'route.error': 'Could not build the route: {msg}',

      'pin.kupalle': 'Kupalle',
      'pin.bagach': 'Bahach',
      'pin.maslenitsa': 'Maslenitsa',
      'pin.kalyady': 'Kalyady',

      'loc.kupalle': 'Kupalle statue',
      'loc.maslenitsa': 'Maslenitsa statue',
      'loc.skatepark': 'Skate park',
      'loc.bagach': 'Bahach statue',
      'loc.kolyadovshchiki': 'Kalyady statue',
      'loc.sand-playground': 'Playground',
      'loc.foodcourt': 'Food court',
      'loc.stage': 'Main stage',
      'loc.volleyball': 'Volleyball court',
      'loc.workshop-1': 'Workshop 1',
      'loc.workshop-2': 'Workshop 2',
      'loc.workshop-3': 'Workshop 3',
      'loc.workshop-4': 'Workshop 4',
      'loc.workshop-5': 'Workshop 5',
      'loc.workshop-6': 'Workshop 6',
      'loc.workshop-7': 'Workshop 7',

      'popup.kupalle.title': 'Kupalle',
      'popup.kupalle.altCocoons': 'Kupalle, Cocoons relaxation zone',
      'popup.kupalle.text1': 'A composition with a woman letting a wreath with a candle float down the river conveys the magic of the shortest night, the idea of cleansing, love and unity with nature. It is the emotional centre of the zone: the sculpture looks especially impressive at sunset and in evening light, becoming the most atmospheric photo spot of a summer evening.',
      'popup.kupalle.text2': 'The “Kokany spakoyu” relaxation zone. The space is made for those who look for privacy and quiet: couples, readers and remote workers come here to rest from the city bustle. 24 cocoon chairs by the water on the pier give every guest personal space.',
      'popup.bagach.title': 'Bahach',
      'popup.bagach.text1': 'The monumental image of a woman with a sheaf of grain and gifts of nature is gratitude to the earth, a symbol of fertility and wealth.',
      'popup.bagach.altFood': 'Food court',
      'popup.bagach.text2': 'Here you can try street food and traditional Belarusian treats from the park’s styled food truck, and sit at tables with an ornament that stands for wealth and harvest. A special feature of the space is rent for food truck owners: this gives a variety of cuisine all year round.',
      'popup.bagach.gotoMenu': 'Go to menu',
      'popup.bagach.altGazebo': 'Gazebos',
      'popup.bagach.text3': 'Three semi-open gazebos are made for groups of 4 to 12 people, families with children and everyone who wants to spend time in privacy. The rustic style creates a cosy mood. The gazebos are available by the hour or for a day: they are easy to book for small parties, birthdays and quiet meetings.',
      'popup.maslenitsa.title': 'Maslenitsa',
      'popup.maslenitsa.text1': 'The image of a hospitable hostess with a treat in her hands sets a warm, joyful tone for the whole zone: it is a symbol of generosity, the meeting of spring and renewal. Her image keeps up the mood of fun and unites the space around it.',
      'popup.maslenitsa.altSkate': 'Skate park',
      'popup.maslenitsa.text2': 'The zone is made for teenagers and young people who love skateboarding, rollerblading and bike trials: beginners and experienced riders will find things to do here thanks to many elements (bowls, funboxes, rails).',
      'popup.kalyady.title': 'Kalyady',
      'popup.kalyady.text1': 'This is the central accent of the winter zone and the most expressive photo spot: textured concrete looks good with snow, and the dynamic silhouettes of the Kalyady mummers create a feeling of movement and mystery.',
      'popup.kalyady.altPony': '“Vianok radastsi” playground',
      'popup.kalyady.text2': 'The “Vianok radastsi” playground. The playground is made for families with children from 3 to 12 years old: it is comfortable for toddlers with parents and for older kids. The space on a safe rubber surface joins play with cultural code through ornaments on the slides.',
      'popup.workshop-1.title': 'Workshop 1',
      'popup.workshop-1.text': 'Sale of clay, straw and natural material products: pottery, ceramic tableware, decorative amulets, straw compositions and souvenirs with symbols of wealth and harvest. Workshops on making straw amulets.',
      'popup.workshop-2.title': 'Workshop 2',
      'popup.workshop-2.text': 'Sale of folk weaving, embroidery and knitting products: rushnyks, belts, napkins, cloth dolls and decorative panels. Workshops on traditional embroidery and making folk dolls.',
      'popup.workshop-3.title': 'Workshop 3',
      'popup.workshop-3.text': 'Sale of handmade Christmas and New Year decorations: straw stars, Christmas tree toys, wreaths, holiday compositions and decorative candles. Workshops on making Christmas decorations.',
      'popup.workshop-4.title': 'Workshop 4',
      'popup.workshop-4.text': 'Sale of traditional Kalyady masks, costume pieces, amulets, souvenirs and wooden products. Workshops on making animal masks and attributes for Kalyady rounds.',
      'popup.workshop-5.title': 'Workshop 5',
      'popup.workshop-5.text': 'Sale of wooden products, painted spoons, clay tableware, traditional Maslenitsa dolls, textile souvenirs and holiday amulets. Workshops on making Maslenitsa dolls and folk decorations.',
      'popup.workshop-6.title': 'Workshop 6',
      'popup.workshop-6.text': 'Sale of wreaths of dried and artificial flowers, woven decorations, flower accessories, amulets and souvenirs with natural motifs. Workshops on weaving traditional Kupalle wreaths.',
      'popup.workshop-7.title': 'Workshop 7',
      'popup.workshop-7.text': 'Sale of wooden products, decorative candles, jewellery with plant ornaments, beadwork and natural material products. Workshops on making candles, weaving jewellery and making Kupalle souvenirs.',
      'popup.volleyball.title': 'Volleyball court',
      'popup.volleyball.text': 'A place for groups and fans of team sports of any age and skill level: it is easy to gather here on the spot and play a few games.',

      'news.title': 'News',
      'news.add': 'Add news',
      'news.featured': 'Choose main news',
      'news.homeEmpty': 'No main news yet.',
      'news.addTitle': 'Add news',
      'news.titlePh': 'News title',
      'news.descPh': 'Description',
      'news.featuredTitle': 'Main news',
      'news.featuredHint': 'Tick the news. They will show on the Home page.',
      'news.featuredEmpty': 'No news yet.',
      'news.noTitle': 'No title',
      'news.needTitle': 'Enter the news title.',
      'news.savedNoImage': 'The news is saved without an image: the news table has no image_url column.',
      'news.saveError': 'Could not save the news: {msg}',
      'news.deleteError': 'Could not delete the news: {msg}',
      'news.confirmDelete': 'Delete the news “{title}”?',
      'news.featuredError': 'Could not save the main news: {msg}',

      'menu.title': 'Menu',
      'menu.add': 'Add dish',
      'menu.addTitle': 'Add dish',
      'menu.titlePh': 'Dish name',
      'menu.descPh': 'Description',
      'menu.needTitle': 'Enter the dish name.',
      'menu.savedNoImage': 'The dish is saved without an image: the menu table has no image_url column.',
      'menu.saveError': 'Could not save the dish: {msg}',
      'menu.deleteError': 'Could not delete the dish: {msg}',
      'menu.confirmDelete': 'Delete the dish “{title}”?',

      'events.title': 'Event sign-up',
      'events.add': 'Add event',
      'events.editTitle': 'Edit event',
      'events.titlePh': 'Event name',
      'events.descPh': 'Description',
      'events.start': 'Start',
      'events.end': 'End',
      'events.seatsPh': 'Number of seats',
      'events.houseLabel': 'Workshop house number (required)',
      'events.housePh': 'From 1 to 7',
      'events.empty': 'Nothing here yet.',
      'events.needHouse': 'Enter the workshop house number: a whole number from 1 to 7.',
      'events.badHouse': 'Enter the house number: a whole number from 1 to 7.',
      'events.needTitle': 'Enter the event name.',
      'events.needStart': 'Enter the start time.',
      'events.needEnd': 'Enter the end time.',
      'events.badTime': 'The end time must be later than the start time.',
      'events.needSeats': 'Enter the number of seats: a whole number from 1.',
      'events.saveError': 'Could not save the event: {msg}',
      'events.createError': 'Could not create the event: {msg}',
      'events.onlyModerator': 'Only a moderator can change events.',
      'events.notFound': 'Event not found. Refresh the page.',
      'events.badSeats': 'The number of seats must be at least 1.',
      'events.tooMany': 'You cannot set {seats} {word}: {taken} people already signed up. Free some seats first.',
      'events.saveBadAnswer': 'Could not save the event: unclear answer from the database.',
      'events.houseSaveError': 'Could not save the house number: {msg}',
      'events.house': 'House No. {n}',
      'events.seatsLeft': 'Free seats: {left} of {total}',
      'events.signedUp': 'You are signed up',
      'events.cancel': 'Cancel sign-up',
      'events.full': 'No seats left',
      'events.signup': 'Sign up',
      'events.edit': 'Edit',
      'events.delete': 'Delete',
      'events.confirmDelete': 'Delete the event “{title}”?',
      'events.deleteError': 'Could not delete the event: {msg}',
      'events.deleteDenied': 'Could not delete the event: the database does not allow deletion.',
      'events.peopleLoading': 'Loading the list…',
      'events.peopleError': 'The list of people did not load.',
      'events.peopleEmpty': 'No one has signed up yet.',
      'events.peopleTitle': 'Signed up: {n}',
      'events.signupError': 'Could not sign up: {msg}',
      'events.fullAlert': 'No seats left.',
      'events.signupBadAnswer': 'Could not sign up: unclear answer from the database.',
      'events.signupNeedAuth': 'Log in to sign up for the event.',
      'events.cancelError': 'Could not cancel the sign-up: {msg}',
      'events.cancelDenied': 'Could not cancel the sign-up: the database does not allow deletion.',

      'common.save': 'Save',
      'common.cancel': 'Cancel',
      'common.needAuth': 'Log in to your account.',
      'common.open': 'Open',
      'common.delete': 'Delete',
      'common.edit': 'Edit',

      'qr.title': 'QR code',
      'qr.scannerTitle': 'QR code scanner',
      'qr.hint': 'Turn on the camera or choose a photo from the gallery. Scanning a statue gives points. Scanning a video shows the video.',
      'qr.camera': 'Open camera',
      'qr.gallery': 'Choose from gallery',
      'qr.stop': 'Stop camera',
      'qr.openLink': 'Open link',
      'qr.result': 'Result: {text}',
      'qr.noCamera': 'The camera is not available in this browser.',
      'qr.cameraError': 'Could not turn on the camera. Allow camera access.',
      'qr.noQr': 'No QR code was found on this photo.',
      'qr.needAuthStatue': 'This is the “{name}” statue. Points go to your account. Log in.',
      'qr.pointsError': 'Could not save the points: {msg}',
      'qr.gotPoints': '“{name}” statue: +{points} points. The points are in your account.',
      'qr.already': 'You already have points for the “{name}” statue.',
      'qr.limit': 'You have the maximum number of points (20).',
      'qr.needAuth': 'Log in to get points.',
      'qr.badAnswer': 'Could not save the points: unclear answer from the database.',

      'account.title': 'Account',
      'account.pointsTitle': 'My points',
      'account.total': 'Total points:',
      'account.pointsEmpty': 'No points yet. Scan the QR codes on the statues.',
      'account.pointsError': 'The points did not load. Check the user_points table in the database.',
      'account.pointsLine': '{name} — {points} {word}',
      'account.routesTitle': 'My routes',
      'account.routesEmpty': 'No saved routes yet.',
      'account.routeDefault': 'Route',
      'account.upload': 'Upload photo',

      'photos.title': 'Your photos',
      'photos.empty': 'No photos yet.',
      'photos.guest': 'Guest',
      'photos.author': 'Author: {author}',
      'photos.authorMe': 'Author: {author} (you)',
      'photos.alt': 'Photo',
      'photos.needAuth': 'Log in to upload a photo.',

      'auth.title': 'Log in / Sign up',
      'auth.emailPh': 'Email',
      'auth.passPh': 'Password',
      'auth.login': 'Log in',
      'auth.register': 'Sign up',
      'auth.hello': 'Hello, {nick}!',
      'auth.error': 'Error: {msg}',
      'auth.registered': 'Success! Now log in.',

      'footer.contact': 'To contact us, write to:',
      'footer.helper': 'AI assistant',
      'viewer.alt': 'Full photo',
      'viewer.delete': 'Delete photo',

      'ai.title': 'AI assistant',
      'ai.label': 'Describe what you like',
      'ai.placeholder': 'For example: I like nature and want a quiet walk',
      'ai.submit': 'Plan a route',
      'ai.hintsTitle': 'Tips',
      'ai.hint1': 'How old are you?',
      'ai.hint2': 'What are your hobbies?',
      'ai.hint3': 'Do you want more action or more calm?',
      'ai.hint4': 'Do you plan to visit the workshops?',
      'ai.hint5': 'Are there children in your group?',

      'chat.title': 'Park chat assistant',
      'chat.welcome': 'Hello! I answer questions about the park “Народныя святы Беларусі” and Belarusian folk holidays. Ask your question.',
      'chat.fallback': 'I could not answer: the AI is unavailable now. Please try again a little later.',
      'chat.open': 'Open chat',
      'chat.clear': 'Clear',
      'chat.clearTitle': 'Clear history',
      'chat.close': 'Close chat',
      'chat.placeholder': 'Type a question...',
      'chat.send': 'Send',
      'chat.thinking': 'Thinking…'
    }
  };

  const LANGS = ['be', 'ru', 'en'];
  const STORAGE_KEY = 'park_lang';

  function getLang() {
    let lang = null;
    try { lang = localStorage.getItem(STORAGE_KEY); } catch (e) { }
    return LANGS.includes(lang) ? lang : 'ru';
  }

  function t(key, vars) {
    const lang = getLang();
    const dict = DICT[lang] || DICT.ru;
    let text = dict[key];
    if (text === undefined) text = DICT.ru[key];
    if (text === undefined) text = (vars && vars.fallback) || key;
    if (vars) {
      Object.keys(vars).forEach(name => {
        text = text.split('{' + name + '}').join(String(vars[name]));
      });
    }
    return text;
  }

  function langLocale() {
    const lang = getLang();
    if (lang === 'be') return 'be-BY';
    if (lang === 'en') return 'en-GB';
    return 'ru-RU';
  }

  function applyI18n() {
    const lang = getLang();
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.setAttribute('title', t(el.dataset.i18nTitle));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      el.setAttribute('alt', t(el.dataset.i18nAlt));
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    if (!LANGS.includes(lang)) return;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { }
    applyI18n();
    window.dispatchEvent(new CustomEvent('park:lang', { detail: { lang: lang } }));
  }

  // Перевод любых текстов (новости, меню, мероприятия, ответы чата).
  // Сервис MyMemory: бесплатный, без ключа. Перевод хранится в localStorage.
  const TR_CACHE_KEY = 'park_translate_v1';
  let trCache = null;
  let trQueue = Promise.resolve();

  function loadTrCache() {
    if (trCache) return trCache;
    try { trCache = JSON.parse(localStorage.getItem(TR_CACHE_KEY) || '{}'); } catch (e) { trCache = {}; }
    if (!trCache || typeof trCache !== 'object') trCache = {};
    return trCache;
  }

  function saveTrCache() {
    try { localStorage.setItem(TR_CACHE_KEY, JSON.stringify(trCache)); } catch (e) { }
  }

  function splitText(text, maxLen) {
    const parts = [];
    let rest = String(text);
    while (rest.length > maxLen) {
      let cut = rest.lastIndexOf(' ', maxLen);
      if (cut < maxLen * 0.3) cut = maxLen;
      parts.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    if (rest) parts.push(rest);
    return parts;
  }

  async function translateChunk(chunk, target) {
    const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(chunk) +
      '&langpair=' + encodeURIComponent('Autodetect|' + target);
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || String(data.responseStatus) !== '200' || data.quotaFinished) return null;
      const info = data.responseData || {};
      if (info.detectedLanguage && info.detectedLanguage === target) return chunk;
      const out = info.translatedText;
      if (!out || /MYMEMORY WARNING/i.test(out)) return null;
      return out;
    } catch (e) {
      return null;
    }
  }

  async function doTranslate(text) {
    const raw = String(text == null ? '' : text);
    const target = getLang();
    if (!raw.trim()) return raw;
    const cache = loadTrCache();
    const key = target + '|' + raw;
    if (cache[key]) return cache[key];

    const chunks = splitText(raw, 450);
    const out = [];
    let failed = false;
    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      if (!chunk.trim()) continue;
      const tr = await translateChunk(chunk, target);
      if (tr == null) failed = true;
      out.push(tr == null ? chunk : tr);
    }
    if (failed) return raw;
    const result = out.join(' ').replace(/\s+/g, ' ').trim();
    cache[key] = result;
    saveTrCache();
    return result;
  }

  function translateText(text) {
    trQueue = trQueue.then(() => doTranslate(text)).catch(() => String(text == null ? '' : text));
    return trQueue;
  }

  // Показать текст в текущем языке: сразу исходный, потом перевод.
  function setTranslated(el, text) {
    if (!el) return;
    const raw = text == null ? '' : String(text);
    el.dataset.trSource = raw;
    el.textContent = raw;
    if (!raw.trim()) return;
    translateText(raw).then(tr => {
      if (tr && el.isConnected && el.dataset.trSource === raw) el.textContent = tr;
    });
  }

  window.getLang = getLang;
  window.langLocale = langLocale;
  window.t = t;
  window.applyI18n = applyI18n;
  window.setLang = setLang;
  window.translateText = translateText;
  window.setTranslated = setTranslated;

  document.addEventListener('DOMContentLoaded', function () {
    applyI18n();
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.dataset.lang));
    });
  });
})();
