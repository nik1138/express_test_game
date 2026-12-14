// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Что возвращает вызов express()?",
    "options": [
      "Функцию приложения с методами маршрутизации и middleware",
      "Слушающий HTTP-сервер",
      "Router, уже смонтированный по пути /api",
      "Middleware для разбора JSON-тела"
    ],
    "correctIndex": 0,
    "explanation": "Фабрика express() создаёт приложение Express — функцию, которая также предоставляет методы get, use, set и listen.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Что делает app.listen(3000)?",
    "options": [
      "Создаёт новый экземпляр Router",
      "Только задаёт настройку порта приложения",
      "Привязывается и начинает слушать порт 3000, возвращая HTTP-сервер",
      "Сразу же закрывает сервер"
    ],
    "correctIndex": 2,
    "explanation": "app.listen привязывает приложение к порту и возвращает экземпляр http.Server, который можно использовать для дальнейшей настройки или остановки.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Какой метод задаёт настройку приложения, например окружение?",
    "options": [
      "app.enable()",
      "app.locals()",
      "app.param()",
      "app.set()"
    ],
    "correctIndex": 3,
    "explanation": "app.set(name, value) присваивает настройку приложения; app.enable и app.disable — это сокращённые формы для булевых настроек.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Для чего используется app.locals?",
    "options": [
      "Для регистрации error middleware",
      "Для хранения постоянных локальных переменных, доступных во всём приложении и в представлениях",
      "Для разбора тел запросов",
      "Для настройки кэширования статических файлов"
    ],
    "correctIndex": 1,
    "explanation": "Свойства, присвоенные app.locals, сохраняются на время жизни приложения и объединяются с res.locals, поэтому доступны в шаблонах.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "locals"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Каков эффект от app.disable(\"x-powered-by\")?",
    "options": [
      "Отключает всё middleware",
      "Отключает маршрутизацию",
      "Удаляет заголовок ответа X-Powered-By",
      "Отключает разбор cookie"
    ],
    "correctIndex": 2,
    "explanation": "Express по умолчанию отправляет заголовок X-Powered-By; отключение настройки x-powered-by убирает его из ответов.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "security"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Для подприложения Express, смонтированного через app.use(\"/admin\", admin), что содержит admin.mountpath?",
    "options": [
      "Полный URL запроса",
      "Путь или пути, по которым смонтировано подприложение",
      "Всегда корневой путь /",
      "Номер порта"
    ],
    "correctIndex": 1,
    "explanation": "app.mountpath хранит путь или пути монтирования подприложения, а req.baseUrl показывает совпавший путь в запросе.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Какова сигнатура обычной функции middleware в Express?",
    "options": [
      "(req, res, next)",
      "(err, req, res, next)",
      "(req, res)",
      "(app, req, res)"
    ],
    "correctIndex": 0,
    "explanation": "Обычное middleware принимает запрос, ответ и next; функция с четырьмя аргументами распознаётся именно как middleware обработки ошибок.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Что делает вызов next() внутри middleware?",
    "options": [
      "Немедленно завершает ответ",
      "Перезапускает приложение",
      "Выбрасывает ошибку",
      "Передаёт управление следующему подходящему middleware или маршруту"
    ],
    "correctIndex": 3,
    "explanation": "next() продолжает цепочку middleware; передача ошибки в next пропускает оставшееся обычное middleware и переходит к обработке ошибок.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "В каком порядке выполняются функции middleware в Express?",
    "options": [
      "По алфавиту имени",
      "В обратном порядке регистрации",
      "Случайно для каждого запроса",
      "В порядке их регистрации"
    ],
    "correctIndex": 3,
    "explanation": "Middleware выполняется последовательно в порядке регистрации, поэтому размещение до или после маршрутов определяет, выполнится ли обработчик.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Какие запросы сопоставляет app.use(\"/api\", fn)?",
    "options": [
      "Все HTTP-методы, путь которых начинается с /api",
      "Только GET /api",
      "Только запросы с JSON-телом",
      "Только ответы с ошибками"
    ],
    "correctIndex": 0,
    "explanation": "app.use с путём сопоставляет любой HTTP-метод и любой путь с этим префиксом, а путь монтирования удаляется из req.url внутри обратного вызова.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Как Express определяет middleware обработки ошибок?",
    "options": [
      "По имени, начинающемуся с error",
      "По функции с четырьмя параметрами (err, req, res, next)",
      "По регистрации через app.error()",
      "По HTTP-коду состояния, который она возвращает"
    ],
    "correctIndex": 1,
    "explanation": "Express отличает error middleware по арности: функция должна объявлять четыре параметра, даже если next не используется.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Что из перечисленного является встроенным middleware в Express?",
    "options": [
      "morgan()",
      "helmet()",
      "express.json()",
      "multer()"
    ],
    "correctIndex": 2,
    "explanation": "Встроены express.json, express.urlencoded, express.static и express.Router; morgan, helmet и multer — это отдельные пакеты.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "body-parsers"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Какой метод регистрирует обработчик для GET-запросов по пути?",
    "options": [
      "app.post()",
      "app.get()",
      "app.use()",
      "app.all()"
    ],
    "correctIndex": 1,
    "explanation": "app.get сопоставляет GET-запросы по заданному пути одной или нескольким функциям-обработчикам.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Что делает app.all(\"/secret\", fn)?",
    "options": [
      "Сопоставляет только агрегированные запросы ALL",
      "Сопоставляет только аутентифицированных пользователей",
      "Регистрирует запасной обработчик 404",
      "Сопоставляет любой HTTP-метод для /secret"
    ],
    "correctIndex": 3,
    "explanation": "app.all применяет обработчик ко всем HTTP-глаголам для пути, что полезно для общих проверок или middleware на маршруте.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Что предоставляет app.route(\"/book\")?",
    "options": [
      "Новое подприложение",
      "Каталог статических файлов",
      "Цепочечный объект маршрута для нескольких методов по одному пути",
      "Фабрику обработчиков ошибок"
    ],
    "correctIndex": 2,
    "explanation": "app.route возвращает один экземпляр маршрута с поддержкой цепочечных методов, таких как .get() и .post(), что сокращает дублирование объявления пути.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Чем путь маршрута, объявленный через app.get, отличается от префикса, объявленного через app.use?",
    "options": [
      "Путь маршрута должен совпадать целиком, а app.use сопоставляет префикс начального сегмента",
      "Они ведут себя одинаково",
      "app.use обрабатывает только POST",
      "app.get обрабатывает только ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Пути маршрутов сопоставляются с полным путём, тогда как app.use трактует путь как префикс монтирования и удаляет его из req.url.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "mounting"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Как в Express 5 нужно записывать маршрут с подстановкой (wildcard)?",
    "options": [
      "app.get(\"*\", fn)",
      "app.get(\"**\", fn)",
      "app.get(\"/*splat\", fn)",
      "app.get(\"\", fn)"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 использует path-to-regexp v8, где подстановки должны быть именованными, например /*splat или /{*splat}; форма с голым * больше не допустима.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Что содержит req.params в обработчике маршрута?",
    "options": [
      "Значения строки запроса",
      "Именованные параметры маршрута, захваченные из пути",
      "Заголовки запроса",
      "Разобранные cookie"
    ],
    "correctIndex": 1,
    "explanation": "req.params — это объект, ключами которого являются именованные сегменты, такие как :id, объявленные в совпавшем пути маршрута.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Когда выполняется обратный вызов app.param(\"id\", fn)?",
    "options": [
      "Только когда ни один маршрут не совпадёт",
      "Только один раз при запуске приложения",
      "После отправки ответа",
      "Перед обработчиком маршрута для пути с :id, каждый раз, когда параметр присутствует"
    ],
    "correctIndex": 3,
    "explanation": "Обратный вызов param выполняется всякий раз, когда маршрут совпадает с путём, содержащим этот параметр, перед обработчиками маршрута, позволяя выполнять проверку или загрузку данных.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Что происходит со значением, захваченным в req.params, когда URL содержит процентное кодирование?",
    "options": [
      "Оно декодируется автоматически",
      "Оно остаётся с процентным кодированием",
      "Оно преобразуется в число",
      "Оно отбрасывается"
    ],
    "correctIndex": 0,
    "explanation": "Express декодирует параметры пути автоматически, поэтому сегмент вида a%20b доступен в req.params как строка a b.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Какое свойство даёт разобранную строку запроса?",
    "options": [
      "req.query",
      "req.params",
      "req.body",
      "req.headers"
    ],
    "correctIndex": 0,
    "explanation": "req.query содержит разобранные параметры строки запроса; Express разбирает её с помощью настроенного парсера запросов.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Что верно для req.query в Express 5?",
    "options": [
      "Это записываемое свойство, которое можно заменить",
      "Оно существует только для POST-запросов",
      "Это геттер, и присваивания ему игнорируются или вызывают ошибку в строгом режиме",
      "Оно всегда возвращает массив"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 определяет req.query как геттер, поэтому значения разбираются при обращении, и код должен читать из него, а не присваивать ему.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Что заполняет req.body в приложении Express?",
    "options": [
      "Путь маршрута",
      "Строка запроса",
      "Объект ответа",
      "Middleware разбора тела, например express.json()"
    ],
    "correctIndex": 3,
    "explanation": "Express по умолчанию не разбирает тела; middleware, такое как express.json и express.urlencoded, читает поток и заполняет req.body.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Как хранятся ключи в req.headers?",
    "options": [
      "В исходном смешанном регистре, как отправил клиент",
      "В нижнем регистре",
      "В верхнем регистре",
      "Как массив необработанных строк заголовков"
    ],
    "correctIndex": 1,
    "explanation": "Express предоставляет заголовки запроса как объект с ключами в нижнем регистре, а req.get может искать их без учёта регистра.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Какой метод запроса читает заголовок без учёта регистра?",
    "options": [
      "Только req.header()",
      "req.headers.get()",
      "req.get()",
      "req.readHeader()"
    ],
    "correctIndex": 2,
    "explanation": "req.get(field), также доступный как req.header(field), возвращает именованный заголовок независимо от регистра букв.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Внутри роутера, смонтированного по пути /admin, что возвращает req.path для GET /admin/users?",
    "options": [
      "/admin/users",
      "/users",
      "admin/users",
      "Полный абсолютный URL"
    ],
    "correctIndex": 1,
    "explanation": "req.path отражает обрезанный req.url внутри смонтированного обработчика, а req.originalUrl сохраняет исходное значение /admin/users.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Какое свойство запроса содержит путь монтирования middleware или роутера?",
    "options": [
      "req.baseUrl",
      "req.path",
      "req.originalUrl",
      "req.route"
    ],
    "correctIndex": 0,
    "explanation": "req.baseUrl — это путь, по которому был смонтирован роутер или middleware, при этом совпавший путь маршрута удалён из req.url.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Что требуется, чтобы req.ip отражал адрес клиента из заголовка X-Forwarded-For?",
    "options": [
      "Ничего, он используется всегда",
      "Добавить парсер cookie",
      "Задать json spaces",
      "Включить настройку trust proxy"
    ],
    "correctIndex": 3,
    "explanation": "Express доверяет заголовкам прокси только при настроенной настройке trust proxy; в противном случае req.ip — это прямой адрес сокета.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Какой Content-Type по умолчанию задаёт res.send(\"hello\")?",
    "options": [
      "application/json",
      "text/plain",
      "application/octet-stream",
      "text/html"
    ],
    "correctIndex": 3,
    "explanation": "Если передана строка, res.send по умолчанию использует text/html; передача Buffer или объекта приводит к другим типам содержимого.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Что делает res.json({ ok: true })?",
    "options": [
      "Отправляет JSON-строку с типом содержимого application/json",
      "Перенаправляет на /ok",
      "Устанавливает JSON-cookie",
      "Разбирает тело запроса как JSON"
    ],
    "correctIndex": 0,
    "explanation": "res.json сериализует значение через JSON.stringify и задаёт заголовок Content-Type равным application/json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Какой метод ответа задаёт HTTP-код состояния перед отправкой?",
    "options": [
      "res.code()",
      "res.status()",
      "res.httpStatus()",
      "res.header()"
    ],
    "correctIndex": 1,
    "explanation": "res.status(code) задаёт код состояния и возвращает объект ответа, позволяя цепочки вида res.status(404).send().",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Какой код состояния по умолчанию использует res.redirect(\"/login\")?",
    "options": [
      "200",
      "301",
      "302",
      "404"
    ],
    "correctIndex": 2,
    "explanation": "res.redirect по умолчанию использует 302 Found; другой код состояния можно указать первым аргументом.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Какое требование к пути предъявляется к res.sendFile()?",
    "options": [
      "Это должен быть URL-путь",
      "Это должен быть абсолютный путь, если не задана опция root",
      "Он должен заканчиваться на .html",
      "Он должен находиться внутри public/"
    ],
    "correctIndex": 1,
    "explanation": "res.sendFile требует абсолютный путь или опцию root для разрешения относительного пути и передаёт файл клиенту потоком.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Что делает res.type(\"json\")?",
    "options": [
      "Разбирает JSON из запроса",
      "Отправляет ответ JSONP",
      "Меняет код состояния ответа",
      "Задаёт Content-Type равным application/json"
    ],
    "correctIndex": 3,
    "explanation": "res.type задаёт заголовок Content-Type по MIME-типу или расширению, поэтому json соответствует application/json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Что делает res.end()?",
    "options": [
      "Закрывает HTTP-сервер",
      "Завершает цепочку middleware с ошибкой",
      "Завершает отправку ответа, при желании с небольшим телом",
      "Сбрасывает только заголовки запроса"
    ],
    "correctIndex": 2,
    "explanation": "res.end — это низкоуровневый метод ответа Node, используемый для завершения ответа; большинство обработчиков предпочитают res.send или res.json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Что создаёт express.Router()?",
    "options": [
      "Мини-приложение с собственным middleware и маршрутами",
      "Автономный HTTP-сервер",
      "Парсер тела",
      "Шаблонный движок"
    ],
    "correctIndex": 0,
    "explanation": "Router — это изолированный стек middleware и маршрутов, который можно смонтировать в приложение или другой роутер.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Как интерпретируется путь, переданный в router.use?",
    "options": [
      "Как полный маршрут, который должен совпадать с URL целиком",
      "Только как регулярное выражение",
      "Как префикс монтирования относительно того, где смонтирован роутер",
      "Как фильтр заголовков ответа"
    ],
    "correctIndex": 2,
    "explanation": "Пути router.use относительны точке монтирования роутера и действуют как префиксы для всех методов.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Зачем создавать роутер с express.Router({ mergeParams: true })?",
    "options": [
      "Чтобы отключить middleware в дочернем роутере",
      "Чтобы передать параметры родительского роутера дочернему роутеру",
      "Чтобы объединить несколько тел запросов",
      "Чтобы автоматически включить CORS"
    ],
    "correctIndex": 1,
    "explanation": "По умолчанию вложенный роутер не видит параметры своего родителя; mergeParams копирует эти значения в дочерний req.params.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "На что влияет router.param(\"id\", fn)?",
    "options": [
      "На все приложения в процессе",
      "Только на запросы статических файлов",
      "Только на ответы с ошибками",
      "Только на маршруты, определённые на этом роутере и содержащие :id"
    ],
    "correctIndex": 3,
    "explanation": "Обратные вызовы param ограничены роутером, на котором они зарегистрированы, в отличие от app.param, который применяется ко всему приложению.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Что выполняет app.use(\"/api\", router)?",
    "options": [
      "Монтирует роутер так, что его маршруты доступны под префиксом /api",
      "Удаляет роутер",
      "Преобразует роутер в middleware только для обработки ошибок",
      "Отправляет все запросы на /api"
    ],
    "correctIndex": 0,
    "explanation": "Монтирование роутера по пути /api делает его пути относительными этому префиксу и задаёт req.baseUrl равным /api внутри роутера.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "app",
      "mounting"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Что происходит, когда обработчик вызывает next(new Error(\"boom\"))?",
    "options": [
      "Express переходит к middleware обработки ошибок",
      "Выполняется следующее обычное middleware",
      "Запрос повторяется",
      "Сервер аварийно завершается"
    ],
    "correctIndex": 0,
    "explanation": "Передача в next любого значения, кроме \"route\", переводит стек в режим ошибки и ищет error middleware с четырьмя аргументами.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Где следует регистрировать middleware обработки ошибок?",
    "options": [
      "Перед всеми маршрутами",
      "Только внутри первого маршрута",
      "После всех маршрутов и прочего middleware",
      "В отдельном приложении Express"
    ],
    "correctIndex": 2,
    "explanation": "Error middleware нужно размещать после маршрутов, которые оно защищает, иначе ошибки этих маршрутов не смогут до него дойти.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Как Express 5 обрабатывает асинхронный обработчик, который отклоняется (reject)?",
    "options": [
      "Игнорирует отклонение",
      "Всегда отправляет ответ 200",
      "По проекту требует try/catch в каждом обработчике",
      "Автоматически передаёт отклонение в цепочку обработки ошибок"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 обнаруживает отклонённые промисы, возвращённые обработчиками, и передаёт ошибку в next, поэтому явный try/catch больше не требуется.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Что отправляет встроенный обработчик ошибок Express, когда ошибка не обрабатывается пользовательским error middleware?",
    "options": [
      "Страницу 404",
      "Ответ 500, с трассировкой стека только в режиме разработки",
      "Пустой ответ 200",
      "Перенаправление на /error"
    ],
    "correctIndex": 1,
    "explanation": "Финальный обработчик по умолчанию использует статус 500 и записывает стек в режиме разработки, скрывая его в рабочей среде.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Какой статус возвращает Express, когда ни один маршрут не отвечает на запрос и универсального обработчика не существует?",
    "options": [
      "200",
      "302",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Финальный обработчик отвечает 404 Not Found, когда ни middleware, ни маршрут не отправили ответ.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Что делает app.use(express.static(\"public\"))?",
    "options": [
      "Разбирает JSON-тела",
      "Отдаёт файлы из каталога public",
      "Рендерит шаблоны из public",
      "Задаёт порт public"
    ],
    "correctIndex": 1,
    "explanation": "express.static раздаёт статические ресурсы из именованного каталога и позволяет запросам вида /style.css сопоставляться файлам на диске.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Каково поведение express.static по умолчанию для запроса к каталогу?",
    "options": [
      "Пытается отдать index.html каталога, когда включена опция index",
      "Всегда возвращает 403",
      "Передаёт поток с листингом каталога",
      "Перенаправляет на корень приложения"
    ],
    "correctIndex": 0,
    "explanation": "По умолчанию опция index равна index.html, поэтому запросы к каталогам пробуют этот файл; её можно отключить или изменить через опции.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Какой Content-Type по умолчанию разбирает express.json()?",
    "options": [
      "text/plain",
      "multipart/form-data",
      "application/x-www-form-urlencoded",
      "application/json"
    ],
    "correctIndex": 3,
    "explanation": "express.json разбирает только тела, чей Content-Type совпадает с application/json; другие типы остаются другим парсерам, или req.body остаётся undefined.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Что контролирует настройка приложения json spaces?",
    "options": [
      "Число повторных попыток разбора JSON",
      "Максимальный размер тела",
      "Код состояния ответа с JSON",
      "Отступ JSON, создаваемого res.json"
    ],
    "correctIndex": 3,
    "explanation": "Если задано число, json spaces печатает JSON-ответы в читаемом виде, отступая вложенные значения на это количество пробелов.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response",
      "app"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "В чём разница между extended true и false для express.urlencoded?",
    "options": [
      "Extended true использует qs и поддерживает вложенные объекты; false использует библиотеку querystring и плоские значения",
      "Разницы нет",
      "False полностью отключает разбор тела",
      "True принимает только JSON-полезные нагрузки"
    ],
    "correctIndex": 0,
    "explanation": "Опция extended выбирает библиотеку qs для богатого синтаксиса вложенных объектов, а false использует разбор querystring из Node с обычными строковыми значениями.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Что делает этот код?\n\n```\nconst express = require(\"express\");\nconst app = express();\napp.listen(3000);\n```",
    "options": [
      "Создаёт, но не запускает сервер",
      "Запускает HTTP-сервер, слушающий порт 3000",
      "Монтирует роутер по пути /3000",
      "Отправляет ответ на каждый запрос"
    ],
    "correctIndex": 1,
    "explanation": "app.listen создаёт и возвращает http.Server, привязанный к порту 3000, готовый обрабатывать входящие запросы.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Какого заголовка нет в ответах при такой настройке?\n\n```\nconst app = express();\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "Отключение настройки x-powered-by убирает заголовок X-Powered-By, который Express обычно добавляет.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "security"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Что возвращает req.ip для запроса с X-Forwarded-For, когда задано следующее?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "Всегда прямой адрес сокета",
      "Адрес клиента из доверенного заголовка прокси",
      "Пустую строку",
      "Порт сервера"
    ],
    "correctIndex": 1,
    "explanation": "Доверие одному переходу прокси заставляет Express читать X-Forwarded-For и сообщать пересланный адрес клиента в req.ip.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "request",
      "proxy"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Какой обработчик отвечает на GET /user?\n\n```\napp.get(\"/user\", (req, res) => res.send(\"get\"));\napp.post(\"/user\", (req, res) => res.send(\"post\"));\n```",
    "options": [
      "Обработчик post",
      "Оба обработчика по порядку",
      "Ни один, отправляется 404",
      "Обработчик get"
    ],
    "correctIndex": 3,
    "explanation": "Метод запроса выбирает подходящий маршрут, поэтому GET попадает в обработчик app.get, а тело равно \"get\".",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Какой ответ на DELETE /secret?\n\n```\napp.all(\"/secret\", (req, res) => {\n  res.send(\"locked\");\n});\n```",
    "options": [
      "404 Not Found",
      "405 Method Not Allowed",
      "200 с телом locked",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "app.all сопоставляет любой HTTP-метод для пути, поэтому DELETE обрабатывается и получает тело locked со статусом 200.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Что получает GET /book?\n\n```\napp.route(\"/book\")\n  .get((req, res) => res.send(\"read\"))\n  .post((req, res) => res.send(\"write\"));\n```",
    "options": [
      "read",
      "write",
      "404",
      "Пустой ответ"
    ],
    "correctIndex": 0,
    "explanation": "app.route выстраивает в цепочку обработчики для одного пути; GET-запрос обслуживает обработчик .get с телом read.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Что такое req.params.splat для GET /a/b/c?\n\n```\napp.get(\"/a/*splat\", (req, res) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "b",
      "undefined",
      "b/c",
      "a/b/c"
    ],
    "correctIndex": 2,
    "explanation": "Именованная подстановка в Express 5 захватывает оставшиеся сегменты пути, поэтому splat равен b/c для /a/b/c.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "С чем отвечает GET /user/42?\n\n```\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id);\n});\n```",
    "options": [
      "undefined",
      "42",
      "/user/42",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Сегмент :id захватывает 42 как строку в req.params, а res.send записывает это значение в ответ.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "С чем отвечает GET /u/7?\n\n```\napp.param(\"id\", (req, res, next, val) => {\n  req.num = Number(val);\n  next();\n});\napp.get(\"/u/:id\", (req, res) => res.json(req.num));\n```",
    "options": [
      "\"7\"",
      "null",
      "NaN",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Обратный вызов param выполняется перед обработчиком маршрута и сохраняет числовое 7, которое res.json сериализует как JSON-число.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Что такое req.params.id для GET /f/a%20b?\n\n```\napp.get(\"/f/:id\", (req, res) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "a b",
      "a%20b",
      "a+b",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Express декодирует параметры пути, поэтому закодированный пробел в процентах становится обычным пробелом в захваченном значении.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Что кодируется в JSON в ответе на GET /s?tag=js&tag=node?\n\n```\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});\n```",
    "options": [
      "[\"js\", \"node\"]",
      "\"js\"",
      "\"js,node\"",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Повторяющиеся ключи строки запроса разбираются в массив, поэтому tag равен [\"js\", \"node\"], и res.json отправляет этот массив.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Что отправляется для GET /q?page=2?\n\n```\napp.get(\"/q\", (req, res) => {\n  res.send(typeof req.query.page);\n});\n```",
    "options": [
      "number",
      "object",
      "string",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Значения строки запроса являются строками, если пользовательский парсер их не преобразует, поэтому typeof req.query.page равен string.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Каково тело ответа для GET /h с заголовком X-Token: abc?\n\n```\napp.get(\"/h\", (req, res) => {\n  res.send(req.get(\"x-token\"));\n});\n```",
    "options": [
      "undefined",
      "x-token",
      "Полный объект заголовков",
      "abc"
    ],
    "correctIndex": 3,
    "explanation": "req.get не учитывает регистр, поэтому поиск в нижнем регистре всё равно находит значение заголовка X-Token — abc.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Что печатает res.send для GET /admin/users?\n\n```\nconst r = express.Router();\nr.get(\"/users\", (req, res) => res.send(req.originalUrl));\napp.use(\"/admin\", r);\n```",
    "options": [
      "/users",
      "/admin/users",
      "admin",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "req.originalUrl сохраняет полный URL до того, как путь монтирования роутера был удалён из req.url.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Что такое req.path для GET /p?x=1?\n\n```\napp.get(\"/p\", (req, res) => {\n  res.send(req.path);\n});\n```",
    "options": [
      "/p?x=1",
      "?x=1",
      "/p",
      "x=1"
    ],
    "correctIndex": 2,
    "explanation": "req.path содержит только компонент пути URL и исключает строку запроса.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Что получает этот эндпоинт для запроса с Cookie: theme=dark?\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});\n```",
    "options": [
      "{}",
      "{\"theme\":\"dark\"}",
      "undefined",
      "\"theme=dark\""
    ],
    "correctIndex": 1,
    "explanation": "cookie-parser разбирает заголовок Cookie и заполняет req.cookies ключом theme со значением dark.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "request",
      "middleware"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Какой статус и тело отправляет этот код?\n\n```\napp.post(\"/item\", (req, res) => {\n  res.status(201).json({ ok: true });\n});\n```",
    "options": [
      "201 с {\"ok\":true}",
      "200 с {\"ok\":true}",
      "404 с пустым телом",
      "201 с текстом ok"
    ],
    "correctIndex": 0,
    "explanation": "res.status задаёт 201, а res.json сериализует объект как JSON с типом содержимого application/json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Что получает GET /old?\n\n```\napp.get(\"/old\", (req, res) => {\n  res.redirect(301, \"/new\");\n});\n```",
    "options": [
      "302 с Location /new",
      "301 только с телом /new",
      "404",
      "301 с Location /new"
    ],
    "correctIndex": 3,
    "explanation": "Если первым аргументом указать 301, он переопределяет 302 по умолчанию, а Location устанавливается в /new.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Какой тип содержимого отправляется здесь?\n\n```\napp.get(\"/html\", (req, res) => {\n  res.type(\"html\").send(\"<b>hi</b>\");\n});\n```",
    "options": [
      "text/plain",
      "application/json",
      "application/xml",
      "text/html"
    ],
    "correctIndex": 3,
    "explanation": "res.type(\"html\") задаёт Content-Type равным text/html перед отправкой строкового тела.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Почему этот обработчик завершается с ошибкой?\n\n```\napp.get(\"/file\", (req, res) => {\n  res.sendFile(\"report.pdf\");\n});\n```",
    "options": [
      "Требуется абсолютный путь или опция root",
      "sendFile принимает только URL",
      "sendFile не может отдавать PDF",
      "Метод маршрута должен быть post"
    ],
    "correctIndex": 0,
    "explanation": "sendFile требует абсолютный путь или опцию root, относительно которой разрешается относительный путь.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Что получает клиент?\n\n```\napp.get(\"/head\", (req, res) => {\n  res.set(\"X-A\", \"1\");\n  res.end();\n});\n```",
    "options": [
      "Тело \"X-A: 1\"",
      "Заголовок X-A: 1 с пустым телом",
      "Ответ 404",
      "JSON-объект"
    ],
    "correctIndex": 1,
    "explanation": "res.set записывает заголовок, а res.end завершает ответ без тела, оставляя статус 200.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Что выводится в лог при запросе GET /?\n\n```\napp.use((req, res, next) => {\n  console.log(\"before\");\n  next();\n});\napp.get(\"/\", (req, res) => {\n  console.log(\"route\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "route, затем before",
      "только route",
      "before, затем route",
      "только before"
    ],
    "correctIndex": 2,
    "explanation": "Middleware app.use зарегистрировано первым, поэтому оно выводит лог перед вызовом next и передачей управления маршруту.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Каков ответ на GET /x?\n\n```\napp.use((req, res, next) => {\n  res.send(\"stop\");\n});\napp.get(\"/x\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "route",
      "stop",
      "сначала stop, затем route",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Middleware отправляет ответ, не вызывая next, поэтому цепочка останавливается, и маршрут никогда не достигается.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Какие запросы запускают эту функцию?\n\n```\napp.use(\"/api\", (req, res, next) => {\n  console.log(\"api\");\n  next();\n});\n```",
    "options": [
      "Только GET /api",
      "Только POST /api",
      "Только запросы с JSON-телами",
      "Все методы для путей, начинающихся с /api"
    ],
    "correctIndex": 3,
    "explanation": "app.use с путём сопоставляет любой метод и любой префикс пути, поэтому /api/users также запускает это middleware.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Что происходит при POST / с телом { bad json?\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body));\n```",
    "options": [
      "req.body — это необработанная строка",
      "Пустой ответ 200",
      "Ответ 400 через обработчик ошибок или обработчик по умолчанию",
      "Сервер перезапускается"
    ],
    "correctIndex": 2,
    "explanation": "express.json отклоняет некорректный JSON с SyntaxError, несущим статус 400, который передаётся в цепочку обработки ошибок.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json",
      "error-handling"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "С чем отвечает GET /api/x?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"ok\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "ok",
      "404",
      "Cannot GET /x",
      "Перенаправлением на /api"
    ],
    "correctIndex": 0,
    "explanation": "Путь роутера /x относителен точке монтирования /api, поэтому маршрут совпадает с GET /api/x и отправляет ok.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Когда выполняется это логгирующее middleware?\n\n```\nconst r = express.Router();\nr.use((req, res, next) => {\n  console.log(\"hit\");\n  next();\n});\nr.get(\"/a\", (req, res) => res.send(\"a\"));\napp.use(\"/r\", r);\n```",
    "options": [
      "Только для GET /r/a",
      "Только для ошибок",
      "Для любого запроса под /r, перед обработчиками маршрутов",
      "После отправки ответа"
    ],
    "correctIndex": 2,
    "explanation": "router.use без пути выполняется для каждого запроса, входящего в роутер, перед его маршрутами, независимо от HTTP-метода.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Какой ключ req.params отсутствует в дочернем обработчике?\n\n```\nconst r = express.Router();\nr.get(\"/:tab\", (req, res) => res.json(req.params));\napp.use(\"/u/:id\", r);\n```",
    "options": [
      "tab",
      "id",
      "Ни одного",
      "Оба"
    ],
    "correctIndex": 1,
    "explanation": "Без mergeParams дочерний роутер не наследует значение :id родителя, поэтому в req.params появляется только tab.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Что получает PUT /item?\n\n```\nconst r = express.Router();\nr.route(\"/item\")\n  .get((req, res) => res.send(\"get\"))\n  .put((req, res) => res.send(\"put\"));\napp.use(r);\n```",
    "options": [
      "get",
      "404",
      "Ошибка",
      "put"
    ],
    "correctIndex": 3,
    "explanation": "Цепочечный маршрут регистрирует отдельные обработчики по методам, поэтому PUT отвечает обработчик put.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Каков ответ на GET /boom?\n\n```\napp.get(\"/boom\", () => {\n  throw new Error(\"x\");\n});\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});\n```",
    "options": [
      "500 с телом x",
      "404",
      "200 с телом x",
      "Трассировка стека в рабочей среде"
    ],
    "correctIndex": 0,
    "explanation": "Выброшенная ошибка попадает в error middleware с четырьмя аргументами, которое отправляет статус 500 с сообщением в качестве тела.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Как Express 5 трактует этот обработчик?\n\n```\napp.get(\"/async\", async (req, res) => {\n  throw new Error(\"fail\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "Отклонение передаётся в error middleware",
      "Отклонение игнорируется, и запрос зависает",
      "Автоматически отправляется 200",
      "Требуется вручную писать next(err)"
    ],
    "correctIndex": 0,
    "explanation": "Express 5 передаёт отклонённые промисы от обработчиков в цепочку обработки ошибок, поэтому middleware отвечает 500 и fail.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Какая функция выполняется после next(err)?\n\n```\napp.get(\"/a\", (req, res, next) => next(new Error(\"bad\")));\napp.use((req, res) => res.send(\"normal\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "Обычный обработчик app.use",
      "Оба",
      "Обработчик ошибок с четырьмя аргументами",
      "Ни один"
    ],
    "correctIndex": 2,
    "explanation": "next с ошибкой пропускает обычное middleware и входит в error middleware, которое отвечает 400 и bad.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Что возвращается для GET /missing?\n\n```\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\napp.use((req, res) => res.status(404).send(\"nope\"));\n```",
    "options": [
      "ok",
      "500",
      "Перенаправление 302",
      "404 с телом nope"
    ],
    "correctIndex": 3,
    "explanation": "Универсальное middleware, помещённое последним, обрабатывает несовпавшие пути и явно отправляет ответ 404.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Что возвращает GET /style.css?\n\n```\napp.use(express.static(\"public\"));\n\n// public/style.css exists\n```",
    "options": [
      "404",
      "Содержимое public/style.css",
      "JSON-объект",
      "Файл index.html"
    ],
    "correctIndex": 1,
    "explanation": "express.static сопоставляет путь URL файлу в каталоге public и передаёт этот файл клиенту потоком.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Что отдаётся для GET /, когда существует public/index.html?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "404",
      "Листинг каталога",
      "public/index.html",
      "Пустой ответ 200"
    ],
    "correctIndex": 2,
    "explanation": "Статическое middleware использует index.html в качестве индекса каталога по умолчанию, поэтому корневой URL отдаёт этот файл.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Какая директива Cache-Control задаётся для статических файлов?\n\n```\napp.use(express.static(\"public\", { maxAge: \"1d\" }));\n```",
    "options": [
      "no-cache",
      "max-age=86400",
      "max-age=1",
      "must-revalidate"
    ],
    "correctIndex": 1,
    "explanation": "Опция maxAge преобразуется в секунды, поэтому один день становится max-age=86400 в заголовке Cache-Control.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Что такое req.body.a для JSON POST с телом {\"a\":1}?\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body.a));\n```",
    "options": [
      "1",
      "undefined",
      "\"1\"",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "express.json разбирает полезную нагрузку application/json и помещает объект в req.body, поэтому числовое свойство a равно 1.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Что происходит с POST с Content-Type text/plain?\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body ?? null));\n```",
    "options": [
      "Текст разбирается в req.body",
      "Всегда отправляется ошибка 400",
      "Текст преобразуется в JSON",
      "Это middleware не задаёт req.body, поэтому отправляется null"
    ],
    "correctIndex": 3,
    "explanation": "express.json пропускает запросы, чей Content-Type не совпадает с application/json, оставляя здесь req.body незаданным.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Что отправляет GET /data?\n\n```\napp.get(\"/data\", (req, res) => {\n  res.json({ a: 1 });\n});\n```",
    "options": [
      "Текст a: 1 с text/html",
      "Пустой ответ 200",
      "Ошибку 500",
      "JSON-тело {\"a\":1} с application/json"
    ],
    "correctIndex": 3,
    "explanation": "res.json сериализует объект и задаёт тип содержимого application/json, создавая тело {\"a\":1}.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Как форматируется тело ответа?\n\n```\napp.set(\"json spaces\", 2);\napp.get(\"/x\", (req, res) => res.json({ a: 1 }));\n```",
    "options": [
      "С pretty-print отступом в два пробела",
      "Минифицировано {\"a\":1}",
      "Закодировано в URL",
      "Обычная строка"
    ],
    "correctIndex": 0,
    "explanation": "Настройка json spaces передаётся в JSON.stringify как аргумент отступа, поэтому вложенный JSON печатается в читаемом виде.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "app"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Что такое req.body.a.b для POST a[b]=c?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/\", (req, res) => res.send(req.body.a.b));\n```",
    "options": [
      "undefined",
      "c",
      "a[b]",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "При extended true парсер qs интерпретирует скобочную нотацию и создаёт вложенный объект a со свойством b, равным c.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Какой ключ существует в req.body для POST a[b]=c?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/\", (req, res) => res.json(Object.keys(req.body)));\n```",
    "options": [
      "a",
      "b",
      "a[b]",
      "Нет ключей"
    ],
    "correctIndex": 2,
    "explanation": "При extended false парсер querystring не раскрывает скобки, поэтому буквальный ключ a[b] хранит значение c.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Какое свойство хранит загруженный файл?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/up\", upload.single(\"avatar\"), (req, res) => {\n  res.json({ name: req.file.originalname });\n});\n```",
    "options": [
      "req.files[0]",
      "req.file",
      "req.body.avatar",
      "req.upload"
    ],
    "correctIndex": 1,
    "explanation": "multer single помещает один загруженный файл в req.file, включая originalname и сохранённый путь.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Что такое req.files.length для двух фото?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/photos\", upload.array(\"photos\", 2), (req, res) => {\n  res.json(req.files.length);\n});\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "multer array собирает все файлы, отправленные под заданным именем поля, в req.files, поэтому две загрузки дают длину 2.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Что требуется, чтобы res.render нашёл index?\n\n```\napp.set(\"view engine\", \"ejs\");\napp.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Hi\" });\n});\n```",
    "options": [
      "Парсер JSON-тела",
      "Статическое middleware",
      "Файл index.ejs в каталоге представлений",
      "Роутер с именем index"
    ],
    "correctIndex": 2,
    "explanation": "res.render разрешает имя представления в настроенном каталоге представлений с помощью выбранного шаблонного движка, здесь views/index.ejs.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Где site доступен в шаблоне?\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.render(\"page\");\n});\n```",
    "options": [
      "В отрисованном представлении как локальная переменная",
      "Только в req.params",
      "Только в заголовке ответа",
      "В строке запроса"
    ],
    "correctIndex": 0,
    "explanation": "Значения app.locals объединяются с res.locals и предоставляются шаблонам, отрисованным через res.render.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Какой заголовок добавляет к ответам эта настройка?\n\n```\nconst cors = require(\"cors\");\napp.use(cors());\n```",
    "options": [
      "Content-Security-Policy",
      "X-Frame-Options",
      "Access-Control-Allow-Origin: *",
      "Cache-Control: no-store"
    ],
    "correctIndex": 2,
    "explanation": "Middleware cors с опциями по умолчанию задаёт Access-Control-Allow-Origin равным подстановочному значению (*).",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Что добавляет это middleware?\n\n```\nconst helmet = require(\"helmet\");\napp.use(helmet());\n```",
    "options": [
      "Логгирование запросов",
      "Несколько HTTP-заголовков, связанных с безопасностью",
      "Разбор JSON-тела",
      "Хранилище сессий"
    ],
    "correctIndex": 1,
    "explanation": "Helmet задаёт в ответах несколько заголовков безопасности, таких как X-Content-Type-Options и X-Frame-Options.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Что даёт эта настройка для каждого запроса?\n\n```\nconst morgan = require(\"morgan\");\napp.use(morgan(\"combined\"));\n```",
    "options": [
      "Комбинированное JSON-тело",
      "Автоматический 404",
      "Сжатый ответ",
      "Отформатированную строку лога доступа"
    ],
    "correctIndex": 3,
    "explanation": "morgan — это middleware-логгер HTTP-запросов, а предопределённый формат combined записывает строку лога доступа в стиле Apache.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Что предоставляет это сессионное middleware?\n\n```\nconst session = require(\"express-session\");\napp.use(session({ secret: \"key\", resave: false, saveUninitialized: false }));\napp.get(\"/\", (req, res) => {\n  res.send(typeof req.session);\n});\n```",
    "options": [
      "\"object\"",
      "\"undefined\"",
      "\"string\"",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "express-session создаёт объект сессии на req для каждого запроса, поэтому typeof req.session равен object.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "middleware"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Где Express перечисляет стороннее middleware, такое как express-validator для проверки запросов?",
    "options": [
      "Только в ядре пакета Express 5",
      "На странице ресурсов middleware Express",
      "Внутри исходного кода body-parser",
      "В объекте app.locals"
    ],
    "correctIndex": 1,
    "explanation": "Страница middleware Express каталогизирует сторонние пакеты, включая express-validator, который не входит в ядро фреймворка.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "В express-validator что создаёт body(\"email\").isEmail()?",
    "options": [
      "Middleware разбора cookie",
      "Маршрут, который отправляет пользователю email",
      "Установщик заголовков ответа",
      "Цепочку проверки, проверяющую поле email в теле запроса"
    ],
    "correctIndex": 3,
    "explanation": "body() создаёт цепочку проверки, нацеленную на поле тела, а isEmail() добавляет валидатор, который цепочка выполняет перед обработчиком маршрута.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Какая функция express-validator собирает результаты всех цепочек проверки для запроса?",
    "options": [
      "validationResult(req)",
      "req.validate()",
      "res.validate()",
      "app.validator()"
    ],
    "correctIndex": 0,
    "explanation": "validationResult(req) собирает ошибки, созданные уже выполнившимися цепочками, предоставляя isEmpty() и array() для их обработки.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Что делают санитизаторы express-validator, такие как trim() и escape()?",
    "options": [
      "Удаляют поле из req.body",
      "Изменяют значение, чтобы последующие обработчики получали очищенную версию",
      "Автоматически отправляют ответ 400",
      "Шифруют тело запроса"
    ],
    "correctIndex": 1,
    "explanation": "Санитизаторы преобразуют значения на месте в запросе, поэтому обработчик маршрута видит нормализованные данные, а не необработанный ввод.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Какова цель опции limit в express.json({ limit: \"1mb\" })?",
    "options": [
      "Задать размер кэша ответа",
      "Отклонять тела запросов больше настроенного размера",
      "Ограничить число ключей JSON одним",
      "Задержать разбор на один мегабайт"
    ],
    "correctIndex": 1,
    "explanation": "Опция limit контролирует максимальный допустимый размер полезной нагрузки; тела, превышающие его, вызывают ошибку, попадающую в middleware обработки ошибок.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Что cookie-parser добавляет в объект запроса?",
    "options": [
      "Только req.headers",
      "res.locals со значениями cookie",
      "Экземпляр хранилища сессий",
      "req.cookies с разобранными парами имя-значение cookie"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser читает заголовок Cookie и заполняет req.cookies, а также req.signedCookies, когда настроен секрет подписи.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Что требуется, чтобы прочитать cookie, заданную через res.cookie(\"theme\", \"dark\", { signed: true })?",
    "options": [
      "Сначала должен выполниться express.json()",
      "Cookie должна быть HTTP-only",
      "Должно быть настроено хранилище сессий",
      "cookieParser должен быть инициализирован с тем же секретом"
    ],
    "correctIndex": 3,
    "explanation": "Подписанные cookie проверяются с помощью секрета, переданного в cookieParser, а их проверенные значения появляются в req.signedCookies.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Какая опция cookie не даёт клиентскому JavaScript читать cookie?",
    "options": [
      "secure",
      "httpOnly",
      "sameSite",
      "path"
    ],
    "correctIndex": 1,
    "explanation": "Флаг httpOnly сообщает браузеру не предоставлять cookie через document.cookie, при этом всё равно отправляя её с HTTP-запросами.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Где express-session по умолчанию хранит данные сессии?",
    "options": [
      "Внутри cookie сессии на клиенте",
      "В памяти на сервере",
      "В req.query",
      "В res.locals"
    ],
    "correctIndex": 1,
    "explanation": "Хранилище MemoryStore по умолчанию держит данные сессии в памяти сервера и отправляет браузеру только cookie с идентификатором сессии; оно не подходит для рабочей среды.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Что делает saveUninitialized: false в express-session?",
    "options": [
      "Не даёт использовать какую-либо сессию",
      "Удаляет все cookie при каждом ответе",
      "Позволяет избежать сохранения немодифицированных сессий",
      "Отключает секрет сессии"
    ],
    "correctIndex": 2,
    "explanation": "При saveUninitialized false сессия сохраняется только после изменения, что сокращает использование хранилища и помогает соблюдать правила согласия на cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Что требуется для работы app.set(\"view engine\", \"pug\") при рендеринге?",
    "options": [
      "Скрипт Pug с CDN в браузере",
      "Маршрут с именем /pug",
      "Только middleware express.static",
      "Установленный пакет Pug и файл Pug в каталоге представлений"
    ],
    "correctIndex": 3,
    "explanation": "Express разрешает шаблонный движок, запрашивая соответствующий пакет, а затем использует его для представлений с соответствующим расширением.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Какая настройка меняет каталог, в котором res.render ищет шаблоны?",
    "options": [
      "app.set(\"view engine\", dir)",
      "app.set(\"views\", dir)",
      "app.use(\"views\", dir)",
      "res.set(\"views\", dir)"
    ],
    "correctIndex": 1,
    "explanation": "Настройка views хранит путь к каталогу шаблонов; настройка view engine выбирает, какой движок рендерит файлы из него.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Что происходит, когда вызывается res.render(\"index\") при настроенном движке представлений?",
    "options": [
      "Возвращается JSON-объект",
      "Браузер перенаправляется на /index",
      "Файл с именем index и расширением движка компилируется и отправляется как HTML",
      "Статический файл передаётся потоком без шаблонизации"
    ],
    "correctIndex": 2,
    "explanation": "res.render читает представление, компилирует его настроенным движком, объединяет локальные переменные и отправляет полученный HTML.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Какую сигнатуру обратного вызова модуль шаблонного движка должен предоставлять Express?",
    "options": [
      "(path, options, callback)",
      "(req, res, next)",
      "(err, req, res, next)",
      "(app, path, settings)"
    ],
    "correctIndex": 0,
    "explanation": "Express вызывает движок с путём к файлу шаблона, объектом опций, включающим локальные переменные, и обратным вызовом, получающим отрисованную строку или ошибку.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Какой метод регистрирует пользовательскую функцию движка для файлов с заданным расширением?",
    "options": [
      "app.engine(\"ext\", fn)",
      "app.view(\"ext\", fn)",
      "res.engine(\"ext\", fn)",
      "app.set(\"ext\", fn)"
    ],
    "correctIndex": 0,
    "explanation": "app.engine сопоставляет расширение с обратным вызовом рендеринга, позволяя использовать с res.render любой шаблонный движок.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Чем app.locals и res.locals различаются по времени жизни?",
    "options": [
      "Оба сбрасываются при каждом запросе",
      "res.locals сохраняется на время приложения, а app.locals — на один запрос",
      "Ни один не виден в шаблонах",
      "app.locals сохраняется на время приложения, а res.locals ограничен одним ответом"
    ],
    "correctIndex": 3,
    "explanation": "app.locals живёт всё время жизни приложения, а res.locals хранит значения для одного цикла запрос-ответ; оба объединяются при рендеринге шаблонов.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Какая опция serve-static задаёт значение max-age в Cache-Control для ресурсов?",
    "options": [
      "etag",
      "dotfiles",
      "maxAge",
      "index"
    ],
    "correctIndex": 2,
    "explanation": "maxAge выражается в миллисекундах и управляет директивой max-age в заголовке Cache-Control для статических файлов.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Почему регистрацию статического middleware обычно помещают перед обработчиками маршрутов?",
    "options": [
      "Статические файлы можно регистрировать только после listen()",
      "Маршруты вообще не могут отправлять файлы",
      "Более раннее middleware может ответить на запрос до запуска более поздних маршрутов",
      "Более позднее middleware в Express всегда выполняется первым"
    ],
    "correctIndex": 2,
    "explanation": "Middleware выполняется в порядке регистрации, поэтому совпадающий статический запрос обслуживается сразу, а не проваливается к более поздним обработчикам.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "middleware"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Какая практика рекомендуется для обработки паролей пользователей в потоке аутентификации Express?",
    "options": [
      "Хэшировать пароли специальной медленной хэш-функцией, такой как bcrypt или scrypt",
      "Хранить пароли в открытом тексте для лёгкого восстановления",
      "Отправлять пароли в строках запроса",
      "Использовать хэши MD5 ради скорости"
    ],
    "correctIndex": 0,
    "explanation": "Рекомендации Express по безопасности советуют использовать стойкие адаптивные хэши для учётных данных и избегать быстрых универсальных хэшей, таких как MD5.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Какое middleware должно выполниться перед использованием методов запроса Passport, таких как req.login?",
    "options": [
      "express.json()",
      "cookieParser()",
      "passport.initialize()",
      "serve-static()"
    ],
    "correctIndex": 2,
    "explanation": "passport.initialize() настраивает Passport на каждый запрос; для входа на основе сессии дополнительно требуется passport.session() после сессионного middleware.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "На что опирается passport.session() для восстановления вошедшего пользователя?",
    "options": [
      "Только на строку запроса",
      "На кэш статических файлов",
      "На настройку движка представлений",
      "На сессионное middleware, размещённое перед ним"
    ],
    "correctIndex": 3,
    "explanation": "passport.session() читает идентификатор пользователя из сессии, созданной express-session, и десериализует пользователя в req.user.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Какой заголовок middleware cors использует, чтобы сообщить браузерам о разрешении междоменного ответа?",
    "options": [
      "Content-Security-Policy",
      "X-Frame-Options",
      "Access-Control-Allow-Origin",
      "Set-Cookie"
    ],
    "correctIndex": 2,
    "explanation": "Middleware cors задаёт Access-Control-Allow-Origin и связанные заголовки CORS, чтобы браузеры могли предоставить ответ вызывающему домену.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Что делает app.use(cors({ origin: \"https://client.example\" }))?",
    "options": [
      "Разрешает любой домен с шаблоном",
      "Блокирует все междоменные запросы без заголовков",
      "Разрешает только указанный домен в заголовке ответа CORS",
      "Устанавливает cookie для домена клиента"
    ],
    "correctIndex": 2,
    "explanation": "Опция origin настраивает, какой домен отражается в Access-Control-Allow-Origin вместо разрешительного шаблона по умолчанию.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Какой заголовок безопасности задаёт helmet, чтобы браузеры не сниффили MIME-типы?",
    "options": [
      "X-Powered-By",
      "Content-Length",
      "Server",
      "X-Content-Type-Options: nosniff"
    ],
    "correctIndex": 3,
    "explanation": "Helmet применяет несколько защитных заголовков, включая X-Content-Type-Options со значением nosniff.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Какова главная цель express-rate-limit в приложении Express?",
    "options": [
      "Отклонять клиентов, отправляющих слишком много запросов в окне времени",
      "Сжимать ответы",
      "Разбирать cookie",
      "Ускорять рендеринг шаблонов"
    ],
    "correctIndex": 0,
    "explanation": "Ограничение скорости отслеживает запросы по клиентам и возвращает ошибочный статус, обычно 429, при превышении настроенного порога.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Какая рекомендация по безопасности Express касается зависимостей?",
    "options": [
      "Не фиксировать версии и никогда не обновлять",
      "Держать Express и другие пакеты обновлёнными до пропатченных версий",
      "Удалить всё middleware",
      "Отключить HTTPS в рабочей среде"
    ],
    "correctIndex": 1,
    "explanation": "Лучшие практики безопасности подчёркивают необходимость оставаться на поддерживаемых версиях и применение патчей во избежание известных уязвимостей.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Почему настройку trust proxy следует настраивать осторожно?",
    "options": [
      "Она меняет шаблонный движок",
      "Она заставляет Express доверять заголовкам пересылки от клиента, которые можно подделать",
      "Она отключает все cookie",
      "Она останавливает выполнение middleware"
    ],
    "correctIndex": 1,
    "explanation": "Доверие заголовкам прокси позволяет клиентам влиять на значения, такие как req.ip и req.secure, поэтому считать следует только доверенные переходы.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Как Express 5 трактует отклонённый промис, возвращённый из обработчика маршрута?",
    "options": [
      "Передаёт отклонение в middleware обработки ошибок",
      "Игнорирует отклонение",
      "Перезапускает обработчик",
      "Преобразует отклонение в 404"
    ],
    "correctIndex": 0,
    "explanation": "Express 5 поддерживает обработчики, возвращающие промисы, и автоматически передаёт отклонённые промисы в next, поэтому явные обёртки try/catch не нужны.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Какое свойство ошибки встроенный обработчик ошибок Express может использовать как код состояния ответа?",
    "options": [
      "Только err.code",
      "err.status или err.statusCode",
      "Всегда err.name",
      "Только err.stack"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик по умолчанию использует err.status или err.statusCode, когда они в допустимом диапазоне, иначе возвращается к 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Какая пара методов ответа может передавать тело несколькими фрагментами?",
    "options": [
      "res.write и res.end",
      "res.json и res.send",
      "res.redirect и res.sendFile",
      "res.status и res.type"
    ],
    "correctIndex": 0,
    "explanation": "res.write отправляет отдельные фрагменты в том же ответе, а res.end завершает поток; res.send закрывает ответ одним вызовом.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Какая настройка сообщает Express, сколько переходов прокси стоит между ним и клиентом?",
    "options": [
      "app.set(\"proxy\", n)",
      "app.enable(\"forwarded\")",
      "res.set(\"X-Forwarded-For\", n)",
      "app.set(\"trust proxy\", n)"
    ],
    "correctIndex": 3,
    "explanation": "Настройка trust proxy принимает число переходов, булевы значения или списки IP и контролирует, как интерпретируются заголовки пересылки.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Какой подход к производительности руководство Express рекомендует для CPU-ёмких нагрузок по нескольким ядрам?",
    "options": [
      "Отключить всё логгирование",
      "Использовать только синхронное middleware",
      "Увеличить размер кэша шаблонов до нуля",
      "Запускать один процесс на ядро с кластеризацией или менеджером процессов"
    ],
    "correctIndex": 3,
    "explanation": "Руководство по производительности предлагает кластеризовать приложение для использования нескольких ядер CPU, а не полагаться на один процесс Node.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Что должна делать корректная остановка, когда HTTP-сервер Node больше не нужен?",
    "options": [
      "Сразу же вызывать process.exit",
      "Закрывать только поток логгирования",
      "Перестать принимать новые соединения и дать выполняющимся запросам завершиться перед выходом",
      "Перенаправлять весь трафик на /health"
    ],
    "correctIndex": 2,
    "explanation": "Корректная остановка закрывает сервер, чтобы новые соединения больше не поступали, пока существующие запросы могут завершиться.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Что создаёт генератор приложений Express?",
    "options": [
      "Только скомпилированный бинарный файл",
      "Схему базы данных",
      "Стартовый каркас с маршрутами, представлениями и скриптом запуска bin/www",
      "Только набор юнит-тестов"
    ],
    "correctIndex": 2,
    "explanation": "express-generator создаёт обычный скелет проекта, включая модуль приложения, файлы роутеров, представления и скрипт запуска сервера.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Что позволяет экспорт приложения Express при тестировании библиотекой, такой как supertest?",
    "options": [
      "Тестировать можно только статические ресурсы",
      "Приложение всегда должно слушать порт 3000",
      "Тесты не могут проверять заголовки ответа",
      "Приложение можно передать напрямую как обработчик запросов без запуска слушающего порта"
    ],
    "correctIndex": 3,
    "explanation": "Приложение Express — это функция обработки запросов, поэтому HTTP-тестовые клиенты могут подавать его напрямую и управлять сервером внутри.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Какую переменную окружения следует задать в production для развёрнутых приложений Express?",
    "options": [
      "PORT",
      "NODE_ENV",
      "VIEW_CACHE",
      "EXPRESS_MODE"
    ],
    "correctIndex": 1,
    "explanation": "Задание NODE_ENV равным production включает оптимизации, такие как кэширование представлений, и избегает многословного отладочного поведения.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Для чего morgan обычно используется в приложении Express?",
    "options": [
      "Для логгирования HTTP-запросов",
      "Для рендеринга шаблонов",
      "Для разбора cookie",
      "Для сжатия ответов"
    ],
    "correctIndex": 0,
    "explanation": "morgan — это middleware-логгер HTTP-запросов, который записывает метод, URL, статус и информацию о времени для каждого запроса.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Какой пакет предоставляет определения типов TypeScript для Express?",
    "options": [
      "express-types",
      "type-express",
      "@types/express",
      "ts-express-core"
    ],
    "correctIndex": 2,
    "explanation": "Пакет DefinitelyTyped @types/express предоставляет типы для JavaScript API Express, когда сам пакет их не поставляет.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Что делает router.use(\"/users\", fn) внутри роутера Express?",
    "options": [
      "Сопоставляет только точный путь /users",
      "Отправляет перенаправление на /users",
      "Удаляет роутер из приложения",
      "Монтирует fn для путей, начинающихся с /users, и удаляет этот префикс из req.path"
    ],
    "correctIndex": 3,
    "explanation": "router.use трактует путь как префикс, поэтому middleware выполняется для вложенных путей, а req.baseUrl записывает совпадающий путь монтирования.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Какой тип имеют значения, читаемые из req.params?",
    "options": [
      "Всегда числа",
      "Булевы значения",
      "Строки, даже когда сегмент URL выглядит числовым",
      "Объекты со свойством value"
    ],
    "correctIndex": 2,
    "explanation": "Параметры маршрута извлекаются из URL как строки, поэтому числовые значения при необходимости нужно преобразовывать явно.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Какое свойство запроса в Express 5 предоставляет разобранную строку запроса?",
    "options": [
      "req.params",
      "req.body",
      "req.cookies",
      "req.query"
    ],
    "correctIndex": 3,
    "explanation": "req.query хранит разобранные параметры строки запроса; в Express 5 это геттер, и присваивание ему не работает.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Какой метод читает заголовок запроса без учёта регистра?",
    "options": [
      "req.headers.ACCEPT",
      "req.getHeader(\"Accept\")",
      "res.header(\"Accept\")",
      "req.header(\"Accept\")"
    ],
    "correctIndex": 3,
    "explanation": "req.get и его псевдоним req.header ищут заголовки независимо от регистра букв, тогда как прямой доступ к свойствам req.headers чувствителен к регистру.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Что отправляет res.status(201).json({ id: 7 })?",
    "options": [
      "Текстовый ответ 200",
      "Ответ 201 с JSON-телом",
      "Перенаправление 201 на /7",
      "Ответ 404 с JSON-телом"
    ],
    "correctIndex": 1,
    "explanation": "res.status задаёт код состояния, а res.json отправляет JSON-тело с подходящим Content-Type.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Что делает app.use(fn) без пути?",
    "options": [
      "Выполняет fn только для корневого пути",
      "Регистрирует обработчик ошибок",
      "Выполняет fn для каждого запроса в приложении",
      "Создаёт сервер статических файлов"
    ],
    "correctIndex": 2,
    "explanation": "Когда путь не задан, app.use трактует путь монтирования как корень, поэтому middleware выполняется для всех входящих запросов.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Что предоставляет app.use(express.static(\"public\"))?",
    "options": [
      "Файлы из public под корнем сайта",
      "Только файлы с именем index.html",
      "Исходный код app.js",
      "JSON API листингов каталогов"
    ],
    "correctIndex": 0,
    "explanation": "Статическое middleware раздаёт файлы из заданного каталога по корневому пути URL, проваливаясь дальше, если файл не совпал.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Какое свойство смонтированное подприложение предоставляет, чтобы описать, где оно смонтировано?",
    "options": [
      "req.path",
      "res.baseUrl",
      "app.parent",
      "app.mountpath"
    ],
    "correctIndex": 3,
    "explanation": "app.mountpath хранит путь или пути, по которым смонтировано подприложение, тогда как req.baseUrl задаётся на объекте запроса.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Для подприложения, смонтированного по пути /admin, что содержит req.baseUrl внутри этого подприложения?",
    "options": [
      "Полный URL вместе со строкой запроса",
      "Всегда пустую строку",
      "/admin",
      "Номер порта"
    ],
    "correctIndex": 2,
    "explanation": "req.baseUrl — это совпадающий путь монтирования, а req.path — это остаток URL внутри смонтированного роутера или приложения.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "request"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Какой объект должен хранить общесайтовое значение, нужное шаблонам на каждой странице?",
    "options": [
      "req.query",
      "app.locals",
      "req.body",
      "res.status"
    ],
    "correctIndex": 1,
    "explanation": "Значения app.locals объединяются с опциями рендеринга для каждого представления, что делает их идеальными для постоянных общесайтовых данных.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Что делает res.clearCookie(\"theme\")?",
    "options": [
      "Отправляет заголовок Set-Cookie с истёкшим сроком действия указанной cookie",
      "Удаляет cookie только из хранилища сервера",
      "Шифрует значение cookie",
      "Задаёт req.cookies равным пустому объекту"
    ],
    "correctIndex": 0,
    "explanation": "res.clearCookie выдаёт заголовок Set-Cookie с истёкшей датой, чтобы браузер удалил cookie на клиенте.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Почему express-session следует настраивать с секретом?",
    "options": [
      "Чтобы шифровать файлы шаблонов",
      "Чтобы подписывать cookie с идентификатором сессии и обнаруживать подделку",
      "Чтобы увеличить максимальный размер запроса",
      "Чтобы включить предзапросы CORS"
    ],
    "correctIndex": 1,
    "explanation": "Секрет подписывает cookie сессии, чтобы изменения идентификатора сессии можно было обнаружить до загрузки сессии.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "security"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Какой статус получит недопустимый адрес электронной почты?\n\n```\nconst { body, validationResult } = require(\"express-validator\");\napp.post(\"/signup\", body(\"email\").isEmail(), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"invalid\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "200 с телом ok",
      "404 Not Found",
      "500 Internal Server Error",
      "400 с телом invalid"
    ],
    "correctIndex": 3,
    "explanation": "Цепочка проверки помечает запрос как недействительный, validationResult сообщает об ошибке, и обработчик отвечает со статусом 400.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Что происходит при POST /age с JSON-телом {\"age\":17}?\n\n```\napp.use(express.json());\napp.post(\"/age\", check(\"age\").isInt({ min: 18 }), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(422).json({ ok: false });\n  res.json({ ok: true });\n});\n```",
    "options": [
      "200 с {\"ok\":true}",
      "400, поскольку не удаётся разобрать JSON",
      "500, поскольку check не определён",
      "422 с {\"ok\":false}"
    ],
    "correctIndex": 3,
    "explanation": "JSON разбирается корректно, но возраст 17 не проходит проверку минимума, поэтому обработчик возвращает статус 422 со значением ok false.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Что такое req.body.name в обработчике?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/name\", body(\"name\").trim().escape(), (req, res) => {\n  res.send(req.body.name);\n});\n```",
    "options": [
      "Обрезанное по краям значение с экранированными HTML-символами",
      "Исходное значение без изменений",
      "Пустая строка",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Санитайзеры выполняются в составе цепочки и записывают очищенное значение обратно в req.body до того, как обработчик его отправит.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "urlencoded"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Что возвращает GET /c при запросе с заголовком Cookie: theme=dark?\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});\n```",
    "options": [
      "{}",
      "Ошибка от cookieParser",
      "Полный заголовок Cookie в виде строки",
      "{\"theme\":\"dark\"}"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser разбирает заголовок Cookie в объект, ключами которого являются имена cookie, поэтому theme соответствует значению dark.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Что содержит req.signedCookies для действующей подписанной cookie?\n\n```\napp.use(cookieParser(\"secret\"));\napp.get(\"/set\", (req, res) => res.cookie(\"role\", \"admin\", { signed: true }).send(\"set\"));\napp.get(\"/get\", (req, res) => res.json(req.signedCookies));\n```",
    "options": [
      "Пустой объект, поскольку подписанные cookie не поддерживаются",
      "{\"role\":\"s:admin\"} с префиксом подписи",
      "Секрет для подписи",
      "{\"role\":\"admin\"} после перехода на /set"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser проверяет подписанные cookie с помощью секрета и помещает в req.signedCookies обычные проверенные значения без префикса подписи.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Какой заголовок создаёт вызов res.clearCookie(\"token\")?\n\n```\napp.get(\"/logout\", (req, res) => {\n  res.clearCookie(\"token\");\n  res.send(\"bye\");\n});\n```",
    "options": [
      "Set-Cookie с истёкшей cookie token",
      "Content-Type: application/json",
      "Location: /logout",
      "Только Cache-Control: no-store"
    ],
    "correctIndex": 0,
    "explanation": "clearCookie отправляет заголовок Set-Cookie с датой истечения в прошлом, чтобы клиент удалил указанную cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Какое тело вернётся на третий запрос к /count от того же клиента?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/count\", (req, res) => {\n  req.session.views = (req.session.views || 0) + 1;\n  res.send(String(req.session.views));\n});\n```",
    "options": [
      "1",
      "3",
      "2",
      "Ошибка, поскольку views не определено"
    ],
    "correctIndex": 1,
    "explanation": "Сессия сохраняет значение views между запросами одного и того же клиента, поэтому счётчики будут 1, 2, а затем 3.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Что меняется здесь при saveUninitialized: false?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\napp.get(\"/plain\", (req, res) => res.send(\"hi\"));\napp.get(\"/set\", (req, res) => { req.session.user = \"a\"; res.send(\"ok\"); });\n```",
    "options": [
      "Для /plain cookie сессии не сохраняется, пока сессия не будет изменена",
      "Сессии отключаются для /set",
      "Ответы от /plain становятся 500",
      "Cookie шифруются"
    ],
    "correctIndex": 0,
    "explanation": "Неизменённые сессии не сохраняются, поэтому посещение /plain не создаёт сохраняемую сессию, а /set создаёт.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Что делает маршрут /out?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/out\", (req, res) => {\n  req.session.destroy(() => res.redirect(\"/\"));\n});\n```",
    "options": [
      "Удаляет данные сессии, а затем выполняет перенаправление",
      "Удаляет только cookie, но сохраняет данные сессии",
      "Создаёт новую сессию со старым ID",
      "Выбрасывает ошибку, поскольку destroy не нужен обратный вызов"
    ],
    "correctIndex": 0,
    "explanation": "req.session.destroy удаляет сессию на стороне сервера, а обратный вызов выполняет перенаправление после завершения этой работы.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "response"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Какой файл будет отрисован при GET /?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"./templates\");\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"Hi\" }));\n```",
    "options": [
      "./templates/home.pug",
      "./views/home.pug",
      "./templates/index.html",
      "./public/home.pug"
    ],
    "correctIndex": 0,
    "explanation": "Express соединяет настроенный каталог представлений с именем представления и расширением, связанным с движком pug.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Что позволяет эта регистрация движка?\n\n```\napp.engine(\"tpl\", (file, options, callback) => {\n  callback(null, \"<h1>\" + options.title + \"</h1>\");\n});\napp.set(\"view engine\", \"tpl\");\n```",
    "options": [
      "Отрисовывать можно только файлы .pug",
      "res.render(\"page\", { title: \"Hi\" }) использует пользовательский отрисовщик",
      "Статические файлы сжимаются",
      "app.listen вызывается автоматически"
    ],
    "correctIndex": 1,
    "explanation": "app.engine связывает расширение tpl с обратным вызовом, а установка его в качестве движка представлений по умолчанию заставляет res.render использовать этот обратный вызов.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Где доступна переменная user в отрисованном шаблоне?\n\n```\napp.get(\"/dash\", (req, res) => {\n  res.locals.user = \"Ada\";\n  res.render(\"dash\");\n});\n```",
    "options": [
      "Только внутри обработчика маршрута",
      "Автоматически в req.query",
      "Только в app.settings",
      "Как шаблонная переменная с именем user во время отрисовки"
    ],
    "correctIndex": 3,
    "explanation": "Значения из res.locals объединяются с параметрами отрисовки, поэтому шаблон может напрямую ссылаться на user.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Какую директиву Cache-Control отправляет эта статическая настройка для /app.css?\n\n```\napp.use(express.static(\"public\", { maxAge: 3600000 }));\n```",
    "options": [
      "no-cache",
      "private",
      "must-revalidate",
      "max-age=3600"
    ],
    "correctIndex": 3,
    "explanation": "maxAge задаётся в миллисекундах, поэтому serve-static выдаёт директиву max-age, равную 3600 секундам.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Какой будет ответ на GET /.env?\n\n```\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\napp.get(\"*\", (req, res) => res.send(\"fallback\"));\n```",
    "options": [
      "Содержимое .env",
      "Тело fallback",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 1,
    "explanation": "При dotfiles: \"ignore\" serve-static пропускает файл и вызывает next, позволяя более позднему маршруту-заглушке ответить.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "security"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Что делает эта проверка пароля?\n\n```\napp.post(\"/login\", async (req, res) => {\n  const ok = await bcrypt.compare(req.body.password, user.hash);\n  res.send(ok ? \"welcome\" : \"denied\");\n});\n```",
    "options": [
      "Сравнивает хеш с отправленным паролем и отвечает соответственно",
      "Сохраняет пароль в cookie",
      "Безусловно выполняет перенаправление",
      "Снова хеширует хеш"
    ],
    "correctIndex": 0,
    "explanation": "bcrypt.compare проверяет открытый пароль по сохранённому хешу и возвращает логическое значение, используемое для формирования ответа.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Что нужно зарегистрировать перед этим маршрутом, чтобы заполнялось свойство req.user?\n\n```\napp.get(\"/me\", (req, res) => {\n  res.json({ user: req.user || null });\n});\n```",
    "options": [
      "Только express.static",
      "Только cors()",
      "Только helmet()",
      "express-session и passport.session()"
    ],
    "correctIndex": 3,
    "explanation": "Middleware сессий создаёт сессию, а passport.session() десериализует пользователя в req.user для последующих обработчиков.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Куда ведёт неудачный локальный вход?\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", {\n  failureRedirect: \"/login\",\n  successRedirect: \"/dash\"\n}));\n```",
    "options": [
      "/dash",
      "/login",
      "Страница ошибки 500",
      "Снова тот же обработчик /login"
    ],
    "correctIndex": 1,
    "explanation": "Passport перенаправляет неудачные попытки аутентификации на failureRedirect, а успешные — на successRedirect.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Что видит браузер при запросе с другого источника?\n\n```\napp.use(cors({ origin: \"https://client.example\" }));\napp.get(\"/data\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "Access-Control-Allow-Origin, установленный в *",
      "Вообще никаких заголовков CORS",
      "Access-Control-Allow-Origin, установленный в https://client.example",
      "Статус 403 для каждого источника"
    ],
    "correctIndex": 2,
    "explanation": "Настроенное значение параметра origin выводится в Access-Control-Allow-Origin вместо используемого по умолчанию подстановочного значения.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Что middleware cors() по умолчанию отправляет для перекрёстных запросов?\n\n```\napp.use(cors());\napp.get(\"/api\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "Access-Control-Allow-Origin: *",
      "Access-Control-Allow-Origin: null",
      "Предварительный ответ 204 для каждого запроса",
      "Заголовок Set-Cookie"
    ],
    "correctIndex": 0,
    "explanation": "Без параметров middleware cors использует разрешающее подстановочное значение источника для Access-Control-Allow-Origin.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Какой заголовок ответа добавляет эта настройка?\n\n```\nconst helmet = require(\"helmet\");\napp.use(helmet());\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "X-Powered-By: Express",
      "X-Content-Type-Options: nosniff",
      "Location: /",
      "Только Transfer-Encoding: chunked"
    ],
    "correctIndex": 1,
    "explanation": "Helmet устанавливает несколько заголовков безопасности, включая X-Content-Type-Options со значением nosniff; X-Powered-By к ним не относится.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Какой заголовок контролирует эта конфигурация Helmet?\n\n```\napp.use(helmet.contentSecurityPolicy({\n  directives: { defaultSrc: ['self'] }\n}));\n```",
    "options": [
      "Set-Cookie",
      "Allow",
      "Content-Security-Policy",
      "X-Powered-By"
    ],
    "correctIndex": 2,
    "explanation": "Вспомогательная функция contentSecurityPolicy формирует заголовок Content-Security-Policy из переданных директив.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Какой статус получит 101-й запрос за 15 минут?\n\n```\nconst limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });\napp.use(\"/api\", limiter);\napp.get(\"/api/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "200 с телом ok",
      "403 Forbidden",
      "429 Too Many Requests",
      "404 Not Found"
    ],
    "correctIndex": 2,
    "explanation": "После превышения настроенного максимума за интервал времени express-rate-limit по умолчанию отклоняет запросы со статусом 429.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Что отправляет этот ограничитель после исчерпания квоты?\n\n```\napp.use(rateLimit({\n  windowMs: 60000,\n  max: 5,\n  message: \"slow down\"\n}));\n```",
    "options": [
      "Ответ 429 с телом slow down",
      "Ответ 200 с пустым телом",
      "Перенаправление на /",
      "Ошибку 500"
    ],
    "correctIndex": 0,
    "explanation": "Параметр message используется как тело ответа об отклонении, который по умолчанию по-прежнему имеет статус 429.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Какой заголовок отсутствует в этом ответе?\n\n```\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "Отключение настройки x-powered-by удаляет заголовок X-Powered-By, который Express обычно добавляет.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "app"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Что такое req.protocol за одним доверенным прокси с TLS?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n```",
    "options": [
      "https",
      "http",
      "Пустая строка",
      "Порт прокси"
    ],
    "correctIndex": 0,
    "explanation": "При одном доверенном прокси Express считывает X-Forwarded-Proto и сообщает переданный протокол https.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Какое тело возвращает GET /boom?\n\n```\napp.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});\n```",
    "options": [
      "boom со статусом 500",
      "HTML-трассировка стека по умолчанию",
      "404 Not Found",
      "Пустой ответ 200"
    ],
    "correctIndex": 0,
    "explanation": "next передаёт ошибку обработчику с четырьмя аргументами, который отправляет сообщение об ошибке со статусом 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Что происходит в Express 5 при GET /fail?\n\n```\napp.get(\"/fail\", async (req, res) => {\n  throw new Error(\"nope\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "Процесс завершается аварийно",
      "Отправляется 404",
      "Ошибка доходит до обработчика ошибок, а тело равно nope",
      "Отклонение промиса игнорируется"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 передаёт в middleware обработки ошибок отклонённые промисы и выброшенные ошибки из асинхронных обработчиков; это middleware отвечает текстом nope.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Какой статус отправляет GET /missing?\n\n```\napp.get(\"/missing\", (req, res, next) => {\n  const err = new Error(\"missing\");\n  err.status = 404;\n  next(err);\n});\n```",
    "options": [
      "200",
      "500",
      "302",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик ошибок по умолчанию учитывает err.status, если это допустимый HTTP-статус, и выдаёт ответ 404.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "В каком свойстве находится загруженный файл?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/avatar\", upload.single(\"avatar\"), (req, res) => {\n  res.send(req.file.filename);\n});\n```",
    "options": [
      "req.files[0]",
      "req.body.avatar",
      "req.upload",
      "req.file"
    ],
    "correctIndex": 3,
    "explanation": "multer методом single() помещает единственный загруженный файл в req.file, тогда как array() и fields() заполняют req.files.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Что происходит при POST /data с телом { bad json?\n\n```\napp.use(express.json());\napp.post(\"/data\", (req, res) => res.json(req.body));\napp.use((err, req, res, next) => res.status(400).send(\"bad json\"));\n```",
    "options": [
      "Обработчик отправляет пустой объект",
      "Обработчик ошибок отправляет 400 с bad json",
      "Запрос достигает ответа 404",
      "Express повторяет разбор"
    ],
    "correctIndex": 1,
    "explanation": "Некорректный JSON заставляет express.json передать ошибку разбора в middleware обработки ошибок, которое отвечает статусом 400.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json",
      "error-handling"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Что такое req.body.a.b при POST a[b]=c?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.json(req.body));\n```",
    "options": [
      "\"c\"",
      "Массив из одного элемента",
      "undefined, поскольку вложенность в скобках не разбирается",
      "Выбрасывается ошибка"
    ],
    "correctIndex": 2,
    "explanation": "При extended: false библиотека querystring не разбирает скобочную нотацию, поэтому используется буквальный ключ a[b] вместо вложенных объектов.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Что такое req.body при POST /raw с Content-Type text/plain?\n\n```\napp.use(express.json());\napp.post(\"/raw\", (req, res) => res.json(req.body || null));\n```",
    "options": [
      "Разобранный текст",
      "Массив",
      "null",
      "Ответ 415"
    ],
    "correctIndex": 2,
    "explanation": "express.json разбирает только тела с соответствующим типом JSON, поэтому тело text/plain игнорируется, а req.body остаётся неопределённым.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Что отправляет GET /user/42?\n\n```\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id + 1);\n});\n```",
    "options": [
      "43",
      "421",
      "42",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "req.params.id — это строка \"42\", поэтому прибавление числа 1 приводит к конкатенации и даёт строку \"421\".",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Что отправляется для GET /s?tag=js&tag=node?\n\n```\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});\n```",
    "options": [
      "[\"js\",\"node\"]",
      "\"js\"",
      "\"node\"",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Повторяющиеся ключи запроса разбираются в массив, поэтому ответом будет JSON-массив с обоими значениями.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Какой обработчик выполняется для GET /admin?\n\n```\napp.get(\"/admin\", (req, res, next) => {\n  next(\"route\");\n  res.send(\"first\");\n});\napp.get(\"/admin\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "second",
      "first",
      "Оба",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "next(\"route\") пропускает оставшиеся обработчики текущего маршрута и переходит к следующему совпадающему маршруту, который отправляет second.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Что такое req.params.id внутри дочернего роутера?\n\n```\nconst r = express.Router({ mergeParams: true });\nr.get(\"/:id\", (req, res) => res.send(req.params.id));\napp.use(\"/org/:id\", r);\n```",
    "options": [
      "undefined",
      "Буквальная строка :id",
      "id, захваченный родительским путём монтирования",
      "Пустой объект"
    ],
    "correctIndex": 2,
    "explanation": "mergeParams копирует параметры из родительского маршрута в дочерний роутер, поэтому id из пути монтирования доступен.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Что возвращает req.ip без этой настройки?\n\n```\napp.set(\"trust proxy\", false);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "Подделанное значение X-Forwarded-For",
      "Всегда 127.0.0.1",
      "Прямой адрес удалённого сокета",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Когда доверие к прокси отключено, Express игнорирует переданные заголовки и использует адрес прямого соединения.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Какое тело ответа у GET /stream?\n\n```\napp.get(\"/stream\", (req, res) => {\n  res.write(\"a\");\n  res.write(\"b\");\n  res.end(\"c\");\n});\n```",
    "options": [
      "a",
      "abc",
      "ab",
      "Пустое тело"
    ],
    "correctIndex": 1,
    "explanation": "Все записи добавляются в один и тот же поток ответа, а res.end завершает его, в итоге получается тело abc.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Что предоставляет это middleware?\n\n```\napp.use(morgan(\"tiny\"));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Компактную строку журнала HTTP-запроса на каждый запрос",
      "Разобранное тело запроса",
      "Подписанную cookie",
      "Сжатый ответ"
    ],
    "correctIndex": 0,
    "explanation": "Предопределённый формат tiny в morgan записывает короткую строку журнала с методом, URL, статусом и размером ответа для каждого запроса.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Что нужно этому тесту?\n\n```\nconst request = require(\"supertest\");\nconst app = require(\"../app\");\ntest(\"ok\", async () => {\n  const res = await request(app).get(\"/\");\n  expect(res.status).toBe(200);\n});\n```",
    "options": [
      "Сначала app должен начать слушать порт 3000",
      "Логгер morgan",
      "Движок представлений должен быть Pug",
      "app должен экспортировать приложение Express"
    ],
    "correctIndex": 3,
    "explanation": "supertest принимает функцию приложения Express напрямую и внутри запускает временный сервер, поэтому модуль должен экспортировать приложение.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Какой файл в сгенерированном приложении bin/www использует для запуска сервера?\n\n```\nconst app = require(\"../app\");\nconst server = app.listen(app.get(\"port\"));\n```",
    "options": [
      "Только статический каталог",
      "Экспортируемый модуль приложения и app.listen",
      "Файл блокировки пакета",
      "Обратный вызов движка шаблонов"
    ],
    "correctIndex": 1,
    "explanation": "Сгенерированный стартовый скрипт импортирует модуль приложения и вызывает app.listen с настроенным портом для создания HTTP-сервера.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Что делает этот обработчик завершения работы?\n\n```\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n});\n```",
    "options": [
      "Завершает работу немедленно, не дожидаясь",
      "Перезапускает сервер на другом порту",
      "Прекращает новые соединения и завершает работу после завершения существующих",
      "Закрывает только базу данных"
    ],
    "correctIndex": 2,
    "explanation": "server.close перестаёт принимать новые соединения, а его обратный вызов выполняется, когда все незавершённые запросы завершены, что делает выход корректным.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Какова цель этого шаблона?\n\n```\nconst cluster = require(\"cluster\");\nif (cluster.isMaster) {\n  for (let i = 0; i < 4; i++) cluster.fork();\n} else { require(\"./app\").listen(3000); }\n```",
    "options": [
      "Только главный процесс обрабатывает запросы",
      "Четыре рабочих процесса разделяют между собой порт прослушивания",
      "Каждый запрос отправляется в другую базу данных",
      "Приложение работает в однопользовательском режиме"
    ],
    "correctIndex": 1,
    "explanation": "Кластеризация создаёт рабочие процессы, разделяющие порт сервера, чтобы запросы могли обрабатываться на нескольких ядрах CPU.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Что здесь меняет NODE_ENV=production?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"./views\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "Маршрут удаляется",
      "Представления кэшируются вместо повторной компиляции при каждой отрисовке",
      "Cookie отключаются",
      "Статические файлы сжимаются"
    ],
    "correctIndex": 1,
    "explanation": "В production Express кэширует шаблоны представлений, поэтому повторные вызовы res.render повторно используют скомпилированный шаблон, а не перечитывают файл.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "views"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Какой импорт даёт типы для этого обработчика на TypeScript?\n\n```\nimport type { Request, Response } from \"express\";\nfunction home(req: Request, res: Response) {\n  res.send(req.path);\n}\n```",
    "options": [
      "Модуль fs в Node",
      "Журналирование morgan",
      "Определения типов пакета express",
      "Пакет body-parser"
    ],
    "correctIndex": 2,
    "explanation": "Определения типов Express объявляют интерфейсы Request и Response, которые обычно предоставляет пакет @types/express.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Что делает вторая отрисовка?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/a\", (req, res) => res.render(\"page\"));\napp.get(\"/b\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "Завершается с ошибкой, поскольку представление уже использовалось",
      "Перенаправляет на /a",
      "Снова отрисовывает тот же шаблон для нового ответа",
      "Возвращает кэшированный HTML из первого запроса"
    ],
    "correctIndex": 2,
    "explanation": "Каждый запрос получает собственный вызов отрисовки; кэширование сохраняет скомпилированный шаблон, а не выходной HTML, поэтому представление отрисовывается снова.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Что будет напечатано в шаблоне для этого маршрута?\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.locals.page = \"Home\";\n  res.render(\"index\");\n});\n```",
    "options": [
      "И site, и page как локальные переменные",
      "Только page",
      "Только site",
      "Ни одна из переменных"
    ],
    "correctIndex": 0,
    "explanation": "app.locals и res.locals объединяются для отрисовки, поэтому шаблон видит и общесайтовое значение, и значение для конкретного запроса.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Что отдаётся для GET / здесь?\n\n```\napp.use(express.static(\"public\", { index: \"home.html\" }));\n```",
    "options": [
      "public/index.html",
      "public/home.html",
      "Список каталога",
      "404 Not Found"
    ],
    "correctIndex": 1,
    "explanation": "Параметр index меняет имя файла, используемое, когда запрос указывает на каталог, поэтому отдаётся home.html.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Чем следует заменить TODO, чтобы защитить эту cookie в production?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"sid\", value, { httpOnly: true,\n    secure: true, sameSite: \"strict\" });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "Ничем, эти флаги уже защищают cookie",
      "Убрать httpOnly",
      "Установить secure в false",
      "Использовать подстановочный домен"
    ],
    "correctIndex": 0,
    "explanation": "httpOnly блокирует доступ из скриптов, secure ограничивает передачу протоколом HTTPS, а sameSite ограничивает отправку cookie между сайтами.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Почему эта cookie сессии может не отправляться после развёртывания?\n\n```\napp.set(\"trust proxy\", 1);\napp.use(session({ secret: \"s\", resave: false,\n  saveUninitialized: false,\n  cookie: { secure: true } }));\n```",
    "options": [
      "saveUninitialized: false удаляет все сессии",
      "Секрет должен быть числовым",
      "resave: false запрещает сохранять cookie",
      "Защищённые cookie требуют HTTPS-запроса, поэтому доверие к прокси должно быть настроено корректно"
    ],
    "correctIndex": 3,
    "explanation": "Secure-cookie отправляется только по HTTPS, поэтому Express должен корректно распознавать проксированное защищённое соединение через настройку trust proxy.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "proxy"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Что такое подприложение Express?",
    "options": [
      "Экземпляр express(), смонтированный на другом приложении через app.use",
      "Роутер, созданный через express.Router",
      "Второй HTTP-сервер, привязанный к тому же порту",
      "Экземпляр движка шаблонов"
    ],
    "correctIndex": 0,
    "explanation": "Подприложение создаётся через express() и может монтироваться на родительское приложение с помощью app.use. У него есть собственные middleware и маршруты, но сервер у него общий с родителем.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "В каком свойстве хранится путь, на котором смонтировано подприложение?",
    "options": [
      "req.baseUrl",
      "app.mountpath",
      "app.path",
      "req.originalUrl"
    ],
    "correctIndex": 1,
    "explanation": "app.mountpath содержит путь монтирования подприложения, тогда как req.baseUrl в запросе даёт совпавшую часть URL.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "request"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Когда middleware монтируется через app.use(\"/admin\", fn), что происходит с req.url внутри fn?",
    "options": [
      "Он остаётся полным URL запроса",
      "Из него вырезается путь монтирования",
      "Он становится пустой строкой",
      "Он заменяется на req.originalUrl"
    ],
    "correctIndex": 1,
    "explanation": "Express удаляет совпавший путь монтирования из req.url внутри смонтированного обратного вызова. Исходный URL остаётся доступным как req.originalUrl.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware",
      "request"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Что делает app.use(fn) без аргумента пути?",
    "options": [
      "Совпадает только с корневым путём /",
      "Пропускает все GET-запросы",
      "Выполняет fn для каждого пути запроса",
      "Выбрасывает ошибку маршрутизации"
    ],
    "correctIndex": 2,
    "explanation": "Когда путь не указан, app.use совпадает с каждым путём, и middleware выполняется на каждом запросе в порядке регистрации.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Как Express 5 обрабатывает отклонённый промис от асинхронного обработчика маршрута?",
    "options": [
      "Он игнорирует это отклонение",
      "Он всегда отправляет 404",
      "Он перезапускает процесс",
      "Он передаёт ошибку в middleware обработки ошибок"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 обнаруживает отклонённые промисы, возвращаемые асинхронными обработчиками, и автоматически передаёт их в next, чтобы middleware обработки ошибок могло ответить.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Почему асинхронный обработчик в Express 4 часто оборачивают?",
    "options": [
      "Чтобы перехватывать отклонённые промисы и вызывать next(err)",
      "Чтобы изменить метод HTTP",
      "Чтобы включить кэширование представлений",
      "Чтобы разбирать JSON-тела"
    ],
    "correctIndex": 0,
    "explanation": "Express 4 не перехватывает отклонения промисов, поэтому для передачи ошибок нужна обёртка с try/catch или .catch(next).",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Что даёт многократный вызов res.write() перед res.end()?",
    "options": [
      "Только последний фрагмент",
      "JSON-массив фрагментов",
      "Фрагменты, передаваемые клиенту потоком, обычно с чанковой передачей",
      "Автоматическую ошибку 500"
    ],
    "correctIndex": 2,
    "explanation": "res.write отправляет фрагменты ответа постепенно, а res.end завершает сообщение. Без Content-Length Node использует чанковую передачу.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Что получается при перенаправлении читаемого потока в res в Express?",
    "options": [
      "Весь файл буферизуется перед отправкой",
      "Данные отправляются клиенту по фрагментам по мере их выдачи потоком",
      "Ответ всегда пуст",
      "Express выбрасывает ошибку, поскольку res не записываем"
    ],
    "correctIndex": 1,
    "explanation": "res — это записываемый поток, поэтому перенаправление в него читаемого потока передаёт данные постепенно без буферизации всего полезного груза.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Что включает настройка trust proxy?",
    "options": [
      "Доверие Express к заголовкам X-Forwarded-* от прокси",
      "Автоматические сертификаты TLS",
      "Сжатие ответов",
      "Шифрование сессий"
    ],
    "correctIndex": 0,
    "explanation": "По умолчанию Express игнорирует переданные заголовки. Включение trust proxy позволяет req.ip, req.protocol и req.secure отражать значения от доверенного прокси.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "При включённом trust proxy какой заголовок может определять req.protocol?",
    "options": [
      "Content-Type",
      "Accept-Encoding",
      "Authorization",
      "X-Forwarded-Proto"
    ],
    "correctIndex": 3,
    "explanation": "Когда прокси является доверенным, Express считывает X-Forwarded-Proto для установки req.protocol, что полезно, когда TLS завершается на прокси.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Как Express по умолчанию относится к X-Forwarded-For?",
    "options": [
      "Он всегда доверяет самому левому адресу",
      "Он игнорирует переданные заголовки, пока не настроен trust proxy",
      "Он считает все запросы HTTPS",
      "Он отклоняет запрос со статусом 403"
    ],
    "correctIndex": 1,
    "explanation": "trust proxy по умолчанию равен false в целях безопасности, поэтому переданные заголовки игнорируются, пока настройка явно не включена.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "В чём главная идея кластеризации приложения Express?",
    "options": [
      "Использовать один процесс для всех запросов",
      "Отдавать статические файлы из памяти",
      "Запускать несколько рабочих процессов, разделяющих один и тот же порт",
      "Удалять всё middleware"
    ],
    "correctIndex": 2,
    "explanation": "Модуль cluster в Node позволяет нескольким рабочим процессам обрабатывать запросы на одном порту, используя несколько ядер CPU для пропускной способности.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Что делает для приложения Express кластерный режим PM2?",
    "options": [
      "Запускает несколько экземпляров на доступных ядрах CPU",
      "Преобразует маршруты в статические файлы",
      "Отключает цикл событий",
      "Устанавливает NODE_ENV в test"
    ],
    "correctIndex": 0,
    "explanation": "Кластерный режим PM2 запускает несколько экземпляров приложения за балансировщиком нагрузки, повышая пропускную способность на многоядерных машинах.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Что делает корректное завершение работы?",
    "options": [
      "Немедленно прерывает все активные запросы",
      "Прекращает приём новой работы и даёт выполняющимся запросам завершиться",
      "Автоматически перезапускает приложение",
      "Удаляет данные сессий"
    ],
    "correctIndex": 1,
    "explanation": "Корректное завершение прекращает новый трафик, дожидается завершения текущих запросов, а затем аккуратно закрывает сервер и ресурсы.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Что делает вызов server.close() на сервере Express?",
    "options": [
      "Запускает второй сервер",
      "Меняет порт прослушивания",
      "Принудительно сбрасывает все сокеты",
      "Прекращает приём новых соединений и закрывается после завершения существующих"
    ],
    "correctIndex": 3,
    "explanation": "server.close прекращает новые соединения и вызывает обратный вызов, когда все существующие соединения завершены, что поддерживает корректное завершение.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "app"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Что предоставляет express-generator?",
    "options": [
      "Производственный балансировщик нагрузки",
      "Встроенную базу данных",
      "Каркас приложения Express с маршрутами и представлениями",
      "Компилятор TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Генератор создаёт стартовый проект с app.js, стартовым скриптом bin/www и каталогами маршрутов и представлений.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Какой файл в сгенерированном приложении Express запускает HTTP-сервер?",
    "options": [
      "bin/www",
      "package-lock.json",
      "views/index",
      "routes/users"
    ],
    "correctIndex": 0,
    "explanation": "Сгенерированный скрипт bin/www создаёт сервер, устанавливает порт из окружения и вызывает app.listen.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Для чего в основном используется supertest с Express?",
    "options": [
      "Для компиляции шаблонов",
      "Для выполнения HTTP-запросов к приложению без запуска прослушивателя",
      "Для генерации маршрутов",
      "Для управления сессиями в production"
    ],
    "correctIndex": 1,
    "explanation": "Supertest может принимать функцию приложения Express напрямую и выполнять запросы в тестах, поэтому отдельно прослушивающий сервер не требуется.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Какое значение можно передать напрямую в request() из supertest?",
    "options": [
      "Путь к файлу представления",
      "Только роутер",
      "Функцию приложения Express",
      "Строку подключения к базе данных"
    ],
    "correctIndex": 2,
    "explanation": "Supertest принимает функцию приложения Express и внутри создаёт эфемерный сервер для каждого тестового запроса.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Зачем устанавливать NODE_ENV=production для развёрнутого приложения Express?",
    "options": [
      "Это отключает всю маршрутизацию",
      "Это меняет порт по умолчанию на 443",
      "Это устанавливает зависимости",
      "Это включает оптимизации, такие как кэширование представлений и меньшее число деталей ошибок"
    ],
    "correctIndex": 3,
    "explanation": "Express проверяет окружение, чтобы включить производственное поведение, включая кэширование шаблонов и менее подробный вывод ошибок.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Какая распространённая причина ставить Express за обратный прокси?",
    "options": [
      "Завершать TLS и пересылать запросы приложению",
      "Убрать необходимость в маршрутах",
      "Увеличить число движков представлений",
      "Полностью отключить HTTP"
    ],
    "correctIndex": 0,
    "explanation": "Обратный прокси обрабатывает TLS, статические ресурсы и балансировку нагрузки, пересылая запросы приложения в Express на внутреннем порту.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "proxy"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Что делает middleware morgan?",
    "options": [
      "Разбирает JSON-тела",
      "Отдаёт статические файлы",
      "Журналирует HTTP-запросы",
      "Шифрует cookie"
    ],
    "correctIndex": 2,
    "explanation": "Morgan — это журналист HTTP-запросов, который записывает строку журнала для каждого запроса, как правило, в stdout.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Какой формат morgan похож на комбинированные журналы Apache?",
    "options": [
      "tiny",
      "combined",
      "dev",
      "short"
    ],
    "correctIndex": 1,
    "explanation": "Формат combined создаёт записи в стиле комбинированного журнала Apache с удалённым адресом, пользователем, датой, запросом, статусом и источником перехода.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Что middleware compression добавляет в ответы?",
    "options": [
      "Тела, сжатые в gzip или deflate",
      "Дополнительные параметры маршрутов",
      "Cookie сессии",
      "Только ETag"
    ],
    "correctIndex": 0,
    "explanation": "Compression уменьшает размер ответа с помощью gzip или deflate, улучшая время передачи ценой некоторой работы CPU.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Что кэшируется при включённом кэшировании представлений в production?",
    "options": [
      "Отрисованный HTML для каждого пользователя",
      "Тело запроса",
      "Подключение к базе данных",
      "Скомпилированные шаблоны"
    ],
    "correctIndex": 3,
    "explanation": "Express кэширует скомпилированные шаблоны представлений, а не отрисованный результат, поэтому каждый запрос по-прежнему отрисовывается со своими локальными переменными.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "views"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Какой пакет предоставляет объявления типов TypeScript для Express?",
    "options": [
      "morgan",
      "@types/express",
      "multer",
      "body-parser"
    ],
    "correctIndex": 1,
    "explanation": "Определения типов для Express публикуются как @types/express и объявляют такие типы, как Request, Response и NextFunction.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Как обычно типизируют параметры обработчиков в Express с TypeScript?",
    "options": [
      "Как строковые значения",
      "Только через any и unknown",
      "Как Request и Response, импортированные из express",
      "Типами Buffer"
    ],
    "correctIndex": 2,
    "explanation": "Аннотация req как Request и res как Response даёт IntelliSense и проверку типов для API Express.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "В каком порядке выполняются middleware в Express?",
    "options": [
      "В порядке их регистрации",
      "По алфавиту по имени функции",
      "В обратном порядке",
      "Случайно"
    ],
    "correctIndex": 0,
    "explanation": "Middleware выполняются последовательно в порядке регистрации, и каждое может завершить ответ или вызвать next для продолжения.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "app"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Какова сигнатура middleware обработки ошибок в Express?",
    "options": [
      "(req, res)",
      "(req, res, next)",
      "(err, req, res, next)",
      "(err, req, next)"
    ],
    "correctIndex": 2,
    "explanation": "Middleware обработки ошибок определяется четырьмя параметрами: err, req, res и next, именно в этом порядке.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Дочерний роутер, смонтированный на /users/:userId, должен читать параметр userId из пути монтирования. Как это включить?",
    "options": [
      "Передать { mergeParams: true } при создании роутера",
      "Вызвать app.use() дважды",
      "Вручную присваивать req.params в middleware",
      "С роутерами это невозможно"
    ],
    "correctIndex": 0,
    "explanation": "mergeParams объединяет параметры пути монтирования родителя в req.params дочернего роутера (при совпадении имён побеждает дочерний).",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Что захватывает шаблон маршрута /users/:id?",
    "options": [
      "Только строку запроса",
      "Метод запроса",
      "Статус ответа",
      "Сегмент пути, сохраняемый в req.params.id"
    ],
    "correctIndex": 3,
    "explanation": "Сегменты с префиксом двоеточия — это параметры маршрутов; их совпавшие значения доступны в req.params.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Какая цепочка методов устанавливает код состояния перед отправкой тела?",
    "options": [
      "res.status(404).send(\"not found\")",
      "res.code(404).send(\"not found\")",
      "res.sendStatus(404, \"not found\")",
      "res.http(404, \"not found\")"
    ],
    "correctIndex": 0,
    "explanation": "res.status устанавливает код HTTP-статуса и возвращает res, позволяя вызывать цепочкой методы, такие как send или json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "В каком свойстве хранятся разобранные значения строки запроса?",
    "options": [
      "req.body",
      "req.params",
      "req.query",
      "req.headers"
    ],
    "correctIndex": 2,
    "explanation": "req.query предоставляет разобранные параметры строки запроса из URL запроса.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Что делает express.json()?",
    "options": [
      "Разбирает строки запроса",
      "Разбирает JSON-тела запросов в req.body",
      "Отдаёт статические файлы",
      "Журналирует запросы"
    ],
    "correctIndex": 1,
    "explanation": "Встроенный парсер JSON-тел считывает тело запроса с типом application/json и присваивает результат в req.body.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Какое middleware обрабатывает загрузки файлов multipart/form-data?",
    "options": [
      "express.json",
      "express.static",
      "morgan",
      "multer"
    ],
    "correctIndex": 3,
    "explanation": "Express не разбирает multipart-тела нативно; multer — это обычно используемое middleware для загрузки файлов.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "В каком хранилище по умолчанию размещает данные сессии express-session?",
    "options": [
      "В памяти сервера по ключу cookie с id",
      "Только в localStorage браузера",
      "В шаблоне представления",
      "В заголовках ответа"
    ],
    "correctIndex": 0,
    "explanation": "MemoryStore по умолчанию хранит данные сессии на сервере и отправляет клиенту только cookie с идентификатором сессии. Производственным приложениям следует использовать сохраняемое хранилище.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Какой заголовок устанавливает middleware cors для разрешения перекрёстного доступа?",
    "options": [
      "Content-Encoding",
      "Cache-Control",
      "Access-Control-Allow-Origin",
      "X-Frame-Options"
    ],
    "correctIndex": 2,
    "explanation": "Middleware CORS устанавливает Access-Control-Allow-Origin и связанные заголовки, чтобы браузеры разрешали перекрёстные запросы.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Какова главная цель helmet?",
    "options": [
      "Разбор тел форм",
      "Установка заголовков HTTP-ответов, связанных с безопасностью",
      "Кэширование шаблонов",
      "Маршрутизация запросов"
    ],
    "correctIndex": 1,
    "explanation": "Helmet устанавливает такие заголовки, как X-Content-Type-Options и Strict-Transport-Security, чтобы уменьшить распространённые веб-уязвимости.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Что делает express.static(\"public\")?",
    "options": [
      "Отдаёт файлы из каталога public",
      "Отрисовывает шаблоны из public",
      "Разбирает JSON-тела",
      "Включает HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "Встроенное статическое middleware отдаёт файлы из заданного каталога и обрабатывает индексные файлы и заголовки кэширования.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Что делает res.render(\"index\")?",
    "options": [
      "Перенаправляет на /index",
      "Отдаёт index.html статически",
      "Разбирает тело запроса",
      "Отрисовывает шаблон представления и отправляет полученный HTML"
    ],
    "correctIndex": 3,
    "explanation": "res.render компилирует именованный шаблон настроенным движком и отправляет отрисованный HTML-ответ.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Что предотвращает флаг httpOnly на cookie?",
    "options": [
      "Отправку cookie по HTTPS",
      "Чтение cookie клиентским JavaScript",
      "Установку cookie сервером",
      "Истечение срока cookie"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly ограничивает cookie HTTP-запросами, уменьшая последствия атак межсайтового скриптинга.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Какую проблему в основном решает ограничение частоты запросов?",
    "options": [
      "Медленную отрисовку шаблонов",
      "Отсутствие заголовков CORS",
      "Злоупотребление или чрезмерное число запросов от клиента",
      "Неразобранные тела запросов"
    ],
    "correctIndex": 2,
    "explanation": "Ограничение частоты ограничивает число запросов, которые клиент может выполнить за интервал, помогая защищаться от перебора и отказа в обслуживании.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Что проверяет аутентификация?",
    "options": [
      "Идентичность пользователя или клиента",
      "Синтаксис тела запроса",
      "Наличие движка представлений",
      "Код статуса ответа"
    ],
    "correctIndex": 0,
    "explanation": "Аутентификация устанавливает, кто выполняет запрос, тогда как авторизация решает, что этот идентификатор может делать.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "В Passport что делает стратегия?",
    "options": [
      "Отрисовывает представления",
      "Отдаёт статические файлы",
      "Сжимает ответы",
      "Аутентифицирует запросы с помощью определённого механизма"
    ],
    "correctIndex": 3,
    "explanation": "Стратегии Passport, такие как LocalStrategy или OAuth, реализуют конкретный способ проверки учётных данных.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Какую функцию должен экспортировать пользовательский движок шаблонов Express?",
    "options": [
      "render",
      "compile",
      "__express",
      "engine"
    ],
    "correctIndex": 2,
    "explanation": "Express ищет экспортируемую функцию __express(path, options, callback) при загрузке пользовательского движка шаблонов.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Чем отличаются app.locals и res.locals?",
    "options": [
      "Это одинаковые псевдонимы",
      "app.locals сохраняются на уровне всего приложения, а res.locals — на уровне запроса",
      "res.locals сохраняются на уровне всего приложения, а app.locals — на уровне запроса",
      "Ни то ни другое не видно в представлениях"
    ],
    "correctIndex": 1,
    "explanation": "В app.locals хранятся значения на время жизни приложения; res.locals ограничены одним ответом. Оба доступны шаблонам.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Что представляет req.baseUrl?",
    "options": [
      "Путь, на котором был смонтирован роутер или подприложение",
      "Строку запроса",
      "Статус ответа",
      "Удалённый IP-адрес"
    ],
    "correctIndex": 0,
    "explanation": "req.baseUrl — это совпавший путь монтирования, тогда как req.path содержит оставшийся путь внутри смонтированного роутера.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "mounting",
      "router"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Какой метод настраивает параметр приложения, такой как движок представлений?",
    "options": [
      "app.param()",
      "app.locals()",
      "app.use()",
      "app.set()"
    ],
    "correctIndex": 3,
    "explanation": "app.set присваивает параметры приложения; app.enable и app.disable — это сокращения для логических настроек.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Что делает app.param(\"id\", fn)?",
    "options": [
      "Удаляет параметр id",
      "Устанавливает статус ответа по умолчанию",
      "Выполняет fn, когда маршрут содержит именованный параметр id",
      "Создаёт новый роутер"
    ],
    "correctIndex": 2,
    "explanation": "app.param регистрирует логику обратного вызова для именованных параметров маршрутов и выполняется перед обработчиком совпавшего маршрута.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing",
      "app"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "В чём польза ETag для статических ресурсов?",
    "options": [
      "Они автоматически сжимают ответы",
      "Они позволяют браузерам повторно проверять кэшированные файлы условными запросами",
      "Они переименовывают файлы",
      "Они полностью отключают кэширование"
    ],
    "correctIndex": 1,
    "explanation": "serve-static генерирует ETag, чтобы клиенты могли отправлять If-None-Match и получать ответы 304, когда файл не изменился.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Какое утверждение верно?\n\n```\nconst admin = express();\nadmin.get(\"/users\", (req, res) => res.send(\"admin\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "GET /admin/users обрабатывается admin с req.baseUrl \"/admin\"",
      "GET /users обрабатывается admin",
      "GET /admin/users всегда возвращает 404",
      "admin должен отдельно вызывать listen()"
    ],
    "correctIndex": 0,
    "explanation": "Монтирование подприложения на /admin делает его маршрут /users доступным по адресу /admin/users и устанавливает req.baseUrl в /admin.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Что отправляется для GET /admin/panel?\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(admin.mountpath));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "/admin/panel",
      "/panel",
      "/admin",
      "Пустая строка"
    ],
    "correctIndex": 2,
    "explanation": "app.mountpath — это путь, на котором было смонтировано подприложение, поэтому он равен /admin независимо от внутреннего маршрута.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Что будет выведено в журнал для GET /api/items?\n\n```\napp.use(\"/api\", (req, res, next) => {\n  console.log(req.url);\n  next();\n});\n```",
    "options": [
      "/api/items",
      "/items",
      "undefined",
      "/api"
    ],
    "correctIndex": 1,
    "explanation": "Внутри смонтированного обратного вызова путь монтирования удаляется из req.url, остаётся /items.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "request"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Что отправляется для GET /secret?\n\n```\napp.use((req, res) => res.send(\"first\"));\napp.get(\"/secret\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "route",
      "404 Not Found",
      "500 Internal Server Error",
      "first"
    ],
    "correctIndex": 3,
    "explanation": "Middleware app.use зарегистрировано первым и никогда не вызывает next, поэтому оно завершает ответ до запуска маршрута.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Что происходит, когда этот маршрут отклоняется?\n\n```\napp.get(\"/x\", async (req, res) => {\n  throw new Error(\"boom\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "Процесс аварийно завершается из-за необработанного отклонения",
      "Возвращается 404",
      "Middleware обработки ошибок отправляет 500 с boom",
      "Ответ зависает навсегда"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 передаёт отклонённый промис в middleware обработки ошибок, которое отправляет сообщение об ошибке со статусом 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Какая обёртка нужна в Express 4?\n\n```\napp.get(\"/x\", wrap(async (req, res) => {\n  await Promise.reject(new Error(\"boom\"));\n}));\n```",
    "options": [
      "Обёртка, которая перехватывает отклонения и вызывает next(err)",
      "Обёртка, которая игнорирует промис",
      "Обёртка, которая устанавливает кэш представлений",
      "Обёртка не нужна"
    ],
    "correctIndex": 0,
    "explanation": "Express 4 не обрабатывает отклонения промисов, поэтому обёртка должна их перехватывать и передавать ошибку в next.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Какое тело отправляет этот маршрут?\n\n```\napp.get(\"/stream\", (req, res) => {\n  res.write(\"a\");\n  res.write(\"b\");\n  res.end();\n});\n```",
    "options": [
      "Только a",
      "ab",
      "Только b",
      "Пустое тело"
    ],
    "correctIndex": 1,
    "explanation": "Каждый вызов res.write добавляет фрагмент, а res.end завершает ответ, поэтому клиент получает ab.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Как доставляется ответ?\n\n```\napp.get(\"/file\", (req, res) => {\n  fs.createReadStream(\"big.txt\").pipe(res);\n});\n```",
    "options": [
      "Весь файл сначала буферизуется",
      "Отправляется только первый фрагмент",
      "Express выбрасывает TypeError",
      "Фрагменты отправляются по мере их чтения потоком"
    ],
    "correctIndex": 3,
    "explanation": "Перенаправление читаемого потока в res записывает каждый фрагмент в ответ по мере его поступления.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Что возвращает req.ip?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n// X-Forwarded-For: 203.0.113.9\n```",
    "options": [
      "203.0.113.9",
      "Адрес сокета прокси",
      "Пустая строка",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Доверие к одному прокси заставляет Express использовать X-Forwarded-For, поэтому req.ip равен переданному адресу клиента.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Что такое req.protocol?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n// X-Forwarded-Proto: https\n```",
    "options": [
      "http",
      "ws",
      "https",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "При доверенном прокси Express считывает X-Forwarded-Proto и устанавливает req.protocol в https.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Какая команда запускает четыре экземпляра Express?\n\n```\n// app.js exports the Express app\npm2 start app.js -i 4\n```",
    "options": [
      "node app.js -i 4",
      "pm2 start app.js -i 4",
      "pm2 start app.js --workers 4",
      "npm cluster app.js 4"
    ],
    "correctIndex": 1,
    "explanation": "Флаг -i сообщает PM2, сколько экземпляров нужно запустить, распределяя запросы между ними.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Что делает этот обработчик?\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => server.close());\n```",
    "options": [
      "Немедленно прерывает активные запросы",
      "Перезапускает сервер на другом порту",
      "Удаляет все сессии",
      "Прекращает новые соединения и закрывается после завершения активных"
    ],
    "correctIndex": 3,
    "explanation": "server.close прекращает приём новых соединений и дожидается завершения существующих перед закрытием, что позволяет выполнить корректное завершение.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "app"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Какое изменение сообщает о дренировании во время завершения?\n\n```\nlet ready = true;\napp.get(\"/health\", (req, res) =>\n  res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));\n```",
    "options": [
      "Установить ready в false перед закрытием сервера",
      "Всегда продолжать возвращать 200",
      "Удалить маршрут проверки здоровья",
      "Немедленно вызвать process.exit"
    ],
    "correctIndex": 0,
    "explanation": "Переключение ready в false заставляет конечную точку проверки здоровья возвращать 503, чтобы балансировщики нагрузки перестали отправлять новый трафик.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Какие файлы создаёт генератор?\n\n```\n// express myapp\n// cd myapp && npm install\n```",
    "options": [
      "Только index.js и package.json",
      "app.js, bin/www, routes/ и views/",
      "Только Dockerfile",
      "Только схему базы данных и маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Сгенерированный каркас включает app.js, запускатель bin/www, каталоги routes и views.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Какая команда использует шаблоны EJS?\n\n```\nexpress --view=ejs myapp\n```",
    "options": [
      "express myapp ejs",
      "express -ejs myapp",
      "express --view=ejs myapp",
      "express --engine=ejs myapp"
    ],
    "correctIndex": 2,
    "explanation": "Параметр --view выбирает движок шаблонов, используемый сгенерированным приложением.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Какая строка выполняет запрос?\n\n```\nconst request = require(\"supertest\");\nrequest(app).get(\"/\").expect(200, done);\n```",
    "options": [
      "request(app).get(\"/\")",
      "app.listen(3000)",
      "http.createServer(app)",
      "express.Router()"
    ],
    "correctIndex": 0,
    "explanation": "Supertest принимает функцию приложения и строит запрос для заданного пути и метода.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Что проверяет это утверждение?\n\n```\nrequest(app).post(\"/echo\").send({ a: 1 })\n  .expect(200)\n  .expect({ a: 1 }, done);\n```",
    "options": [
      "Только код статуса",
      "Только заголовок Content-Type",
      "Что маршрут отсутствует",
      "Статус 200 и JSON-тело { a: 1 }"
    ],
    "correctIndex": 3,
    "explanation": "Первый expect проверяет статус, а второй сравнивает разобранное тело ответа с заданным объектом.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "json"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Как следует запускать это приложение в production?\n\n```\n// app.js reads process.env.PORT\napp.listen(process.env.PORT || 3000);\n```",
    "options": [
      "node --inspect app.js",
      "NODE_ENV=production node app.js",
      "npm install production",
      "NODE_ENV=test node app.js"
    ],
    "correctIndex": 1,
    "explanation": "Установка NODE_ENV в production включает оптимизации Express, такие как кэширование шаблонов и менее подробные ошибки.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Что даёт эта настройка за Nginx?\n\n```\napp.set(\"trust proxy\", 1);\napp.listen(3000);\n```",
    "options": [
      "Она отключает прокси",
      "Она меняет порт на 80",
      "Она позволяет Express учитывать переданный адрес клиента",
      "Она сжимает ответы"
    ],
    "correctIndex": 2,
    "explanation": "Trust proxy позволяет свойствам запроса отражать исходную информацию о клиенте, переданную обратным прокси.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "proxy"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Какой формат даёт журналы в стиле Apache?\n\n```\napp.use(morgan(\"combined\"));\n```",
    "options": [
      "combined",
      "tiny",
      "short",
      "dev"
    ],
    "correctIndex": 0,
    "explanation": "Предустановка combined журналирует запросы в комбинированном формате журналов Apache.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Куда morgan пишет по умолчанию?\n\n```\napp.use(morgan(\"tiny\"));\n```",
    "options": [
      "В тело ответа",
      "В файл с именем access.log",
      "stderr",
      "stdout"
    ],
    "correctIndex": 3,
    "explanation": "Morgan по умолчанию пишет в process.stdout, хотя можно указать пользовательский поток.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Что делает это middleware?\n\n```\napp.use(compression());\napp.get(\"/data\", (req, res) => res.json(bigObject));\n```",
    "options": [
      "Шифрует ответ",
      "Сжимает тело ответа",
      "Кэширует результат маршрута",
      "Ограничивает размер запроса"
    ],
    "correctIndex": 1,
    "explanation": "Compression сжимает тела ответов gzip, когда клиент это поддерживает, уменьшая размер полезного груза.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Какая строка кэширует скомпилированные шаблоны?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"view cache\", true);\n```",
    "options": [
      "app.set(\"etag\", false)",
      "app.use(express.static(\"views\"))",
      "app.set(\"view cache\", true)",
      "app.disable(\"view cache\")"
    ],
    "correctIndex": 2,
    "explanation": "Включение кэша представлений сохраняет скомпилированные шаблоны, чтобы их не приходилось перекомпилировать на каждый запрос.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "views"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Какой импорт типизирует обработчик ниже?\n\n```\nimport { Request, Response } from \"express\";\napp.get(\"/\", (req: Request, res: Response) => {\n  res.send(\"ok\");\n});\n```",
    "options": [
      "Request и Response из express",
      "fs и path",
      "string и number",
      "any и void"
    ],
    "correctIndex": 0,
    "explanation": "Объявления типов Express предоставляют интерфейсы Request и Response для типизированных обработчиков маршрутов.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Какой пакет устанавливает определения типов?\\nnpm install --save-dev @types/express",
    "options": [
      "express-types",
      "typescript-express",
      "@types/express",
      "@express/types"
    ],
    "correctIndex": 2,
    "explanation": "Пакет @types/express из DefinitelyTyped предоставляет объявления TypeScript для Express.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Что будет выведено в журнал для GET /a?\n\n```\napp.use((req, res, next) => { console.log(\"one\"); next(); });\napp.get(\"/a\", (req, res) => { console.log(\"two\"); res.send(\"ok\"); });\n```",
    "options": [
      "Сначала two, затем one",
      "Только two",
      "Только one",
      "Сначала one, затем two"
    ],
    "correctIndex": 3,
    "explanation": "Middleware выполняются в порядке регистрации, поэтому журнал сначала печатает one, а затем маршрут печатает two.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Какой обработчик перехватывает ошибку?\n\n```\napp.get(\"/bad\", (req, res, next) => next(new Error(\"bad\")));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "Сам обработчик маршрута",
      "Middleware с четырьмя аргументами",
      "express.static",
      "Движок шаблонов"
    ],
    "correctIndex": 1,
    "explanation": "Вызов next с ошибкой Error пропускает обычное middleware и доходит до обработчика ошибок с четырьмя аргументами.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Что возвращает GET /api/users?\n\n```\nconst router = express.Router();\nrouter.get(\"/users\", (req, res) => res.json([]));\napp.use(\"/api\", router);\n```",
    "options": [
      "Пустой JSON-массив",
      "404 Not Found",
      "Строку api",
      "Ошибку 500"
    ],
    "correctIndex": 0,
    "explanation": "Маршрут роутера смонтирован под /api, поэтому GET /api/users запускает обработчик и возвращает пустой массив.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Что отправляется для GET /users/42?\n\n```\napp.get(\"/users/:id\", (req, res) => res.send(req.params.id));\n```",
    "options": [
      ":id",
      "undefined",
      "42",
      "404 Not Found"
    ],
    "correctIndex": 2,
    "explanation": "Сегмент :id захватывает значение 42, которое считывается из req.params.id.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing",
      "request"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Что отправляется для GET /search?q=node?\n\n```\napp.get(\"/search\", (req, res) => res.send(req.query.q));\n```",
    "options": [
      "?q=node",
      "node",
      "undefined",
      "Ошибка 500"
    ],
    "correctIndex": 1,
    "explanation": "req.query.q содержит разобранное значение строки запроса — node.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Что содержит req.body при JSON POST?\n\n```\napp.use(express.json());\napp.post(\"/echo\", (req, res) => res.json(req.body));\n// body: { \"x\": 1 }\n```",
    "options": [
      "Пустой объект",
      "undefined",
      "Сырую строку",
      "Объект со свойством x, равным 1"
    ],
    "correctIndex": 3,
    "explanation": "express.json разбирает JSON-тело в req.body, поэтому ответ повторяет этот объект.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Какое middleware разбирает POST-запросы HTML-форм?\n\n```\napp.use(express.urlencoded({ extended: true }));\n```",
    "options": [
      "express.urlencoded",
      "express.json",
      "express.static",
      "morgan"
    ],
    "correctIndex": 0,
    "explanation": "Парсер urlencoded обрабатывает тела application/x-www-form-urlencoded и заполняет req.body.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Какой вариант принимает один загружаемый файл с именем avatar?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/upload\", upload.single(\"avatar\"), (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "upload.none()",
      "upload.array(\"avatar\")",
      "upload.single(\"avatar\")",
      "upload.fields(\"avatar\")"
    ],
    "correctIndex": 2,
    "explanation": "single() принимает ровно одно поле файла и предоставляет его как req.file.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Что это middleware добавляет в запрос?\n\n```\napp.use(session({ secret: \"s\", resave: false,\n  saveUninitialized: false }));\n```",
    "options": [
      "req.cookies",
      "req.session",
      "req.user",
      "req.body"
    ],
    "correctIndex": 1,
    "explanation": "express-session создаёт req.session, чтобы обработчики могли читать и писать данные сессии конкретного пользователя.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Какой заголовок добавляется по умолчанию?\n\n```\napp.use(cors());\n```",
    "options": [
      "Content-Encoding: gzip",
      "X-Powered-By: Express",
      "Set-Cookie: sid",
      "Access-Control-Allow-Origin: *"
    ],
    "correctIndex": 3,
    "explanation": "Middleware cors по умолчанию разрешает все источники, устанавливая Access-Control-Allow-Origin в *.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Какой заголовок может установить helmet?\n\n```\napp.use(helmet());\n```",
    "options": [
      "X-Content-Type-Options: nosniff",
      "X-Powered-By: Express",
      "Server: nginx",
      "Allow: GET"
    ],
    "correctIndex": 0,
    "explanation": "Helmet устанавливает X-Content-Type-Options в nosniff вместе с другими защитными заголовками.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Что отдаётся для GET /style.css?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "views/style.css",
      "404 Not Found",
      "public/style.css",
      "Ответ корневого маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Статическое middleware отображает путь URL на файл в настроенном каталоге.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Какой движок отрисовывает представление?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "ejs",
      "pug",
      "handlebars",
      "mustache"
    ],
    "correctIndex": 1,
    "explanation": "Настройка view engine выбирает pug для вызовов res.render без явного расширения.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Какую cookie не может прочитать клиентский JavaScript?\n\n```\nres.cookie(\"sid\", \"abc\", { httpOnly: true });\n```",
    "options": [
      "Никакую",
      "Все cookie",
      "Только secure-cookie",
      "sid"
    ],
    "correctIndex": 3,
    "explanation": "Флаг httpOnly ограничивает cookie sid HTTP-запросами, скрывая её от document.cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Что ограничивает этот вызов?\n\n```\napp.use(rateLimit({ windowMs: 60000, max: 5 }));\n```",
    "options": [
      "Пять запросов в минуту на клиента",
      "Пять запросов в секунду глобально",
      "Шестьдесят запросов в минуту",
      "Только неудачные входы"
    ],
    "correctIndex": 0,
    "explanation": "windowMs равен 60000 миллисекундам, а max равен 5, поэтому каждый клиент может отправлять пять запросов в минуту.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Какой статус отправляет этот маршрут при неудаче?\n\n```\napp.post(\"/login\", (req, res) => {\n  if (!valid(req.body)) return res.status(401).send(\"no\");\n  res.send(\"yes\");\n});\n```",
    "options": [
      "200 OK",
      "301 Moved",
      "401 Unauthorized",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "Статус 401 означает, что аутентификация требуется или завершилась неудачей.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Что регистрирует passport.use?\n\n```\npassport.use(new LocalStrategy(verify));\n```",
    "options": [
      "Движок представлений",
      "Стратегию",
      "Статический каталог",
      "Журналирование запросов"
    ],
    "correctIndex": 1,
    "explanation": "passport.use регистрирует стратегию аутентификации, которая проверяет учётные данные для запросов.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Какой экспорт предоставляет пользовательский движок?\n\n```\n// my-engine.js\nexports.__express = function (path, options, cb) {\n  cb(null, \"<h1>ok</h1>\");\n};\n```",
    "options": [
      "render",
      "compile",
      "engine",
      "__express"
    ],
    "correctIndex": 3,
    "explanation": "Express загружает пользовательские движки через их экспортируемую функцию __express с сигнатурой обратного вызова.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Какая переменная видна в шаблоне?\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "site",
      "Никакая",
      "Только встроенные локальные переменные",
      "Только req"
    ],
    "correctIndex": 0,
    "explanation": "Значения из app.locals объединяются с локальными переменными шаблона, поэтому site доступна во время отрисовки.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Что отправляется для GET /a/b?\n\n```\napp.get(\"/a/b\", (req, res) => res.send(req.path));\n```",
    "options": [
      "/b",
      "a/b",
      "/a/b",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "req.path — это часть пути URL запроса без строки запроса, поэтому это /a/b.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Что определяет эта строка?\n\n```\napp.set(\"port\", process.env.PORT || 3000);\n```",
    "options": [
      "Параметр маршрута",
      "Параметр приложения с именем port",
      "Заголовок ответа",
      "Параметр cookie"
    ],
    "correctIndex": 1,
    "explanation": "app.set сохраняет именованную настройку в приложении, которую другой код может прочитать через app.get.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Какой статус отправляется?\n\n```\napp.get(\"/missing\", (req, res) => res.status(404).send(\"gone\"));\n```",
    "options": [
      "200",
      "302",
      "500",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "res.status устанавливает код состояния в 404 до того, как send запишет тело.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Что отправляется для GET /err?\n\n```\napp.get(\"/err\", (req, res, next) => next(\"oops\"));\napp.use((err, req, res, next) => res.status(500).send(String(err)));\n```",
    "options": [
      "500 с oops",
      "404 Not Found",
      "200 с oops",
      "Неперехваченное исключение"
    ],
    "correctIndex": 0,
    "explanation": "Передача значения в next вызывает middleware обработки ошибок, которое отправляет строку как тело ответа 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Какой заголовок удаляется?\n\n```\napp.disable(\"x-powered-by\");\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "Отключение настройки x-powered-by прекращает добавление Express заголовка ответа X-Powered-By.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "app"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Что предоставляет эта конечная точка?\n\n```\napp.get(\"/healthz\", (req, res) => res.status(200).send(\"ok\"));\n```",
    "options": [
      "Обработчик 404",
      "Ответ живучести со статусом 200",
      "Перенаправление на /",
      "Сигнал завершения работы"
    ],
    "correctIndex": 1,
    "explanation": "Конечная точка проверки здоровья, возвращающая 200, сообщает оркестраторам, что процесс жив и готов обслуживать трафик.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Как app.get различает чтение настройки и регистрацию маршрута?",
    "options": [
      "Один аргумент читает настройку; путь и обработчик регистрируют маршрут GET",
      "Число аргументов никогда не имеет значения, оба варианта регистрируют маршруты",
      "Настройка читается только когда обработчик является строкой",
      "app.get всегда регистрирует маршрут, а настройки используют только app.set"
    ],
    "correctIndex": 0,
    "explanation": "app.get(name) с одним аргументом возвращает настройку приложения, а app.get(path, handler) регистрирует маршрут GET. Какое поведение применяется, решает количество аргументов вызова.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Что происходит после app.set(\"case sensitive routing\", true)?",
    "options": [
      "Все маршруты удаляются и их нужно зарегистрировать заново",
      "Пути /Users и /users рассматриваются как разные маршруты",
      "Строки запроса становятся чувствительными к регистру",
      "Продолжают работать только маршруты POST"
    ],
    "correctIndex": 1,
    "explanation": "Включение маршрутизации, чувствительной к регистру, заставляет Express сравнивать сегменты пути с учётом регистра. По умолчанию маршрутизация нечувствительна к регистру, поэтому различия в регистре пути игнорируются.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Что делает next(\"route\") внутри обработчика маршрута?",
    "options": [
      "Перезапускает весь стек middleware с первого слоя",
      "Сразу отправляет ответ обработчика совпавшего маршрута",
      "Пропускает оставшиеся обработчики текущего маршрута и продолжает со следующим совпадающим маршрутом",
      "Выбрасывает ошибку, обрабатываемую как ответ 500"
    ],
    "correctIndex": 2,
    "explanation": "Передача строки \"route\" в next пропускает остальные колбэки текущего маршрута для этого запроса. Затем Express ищет следующий совпадающий маршрут вместо следующего middleware.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Откуда берётся req.hostname в развёртывании за прокси?",
    "options": [
      "Всегда из адреса собеседника TCP-соединения",
      "Только из поля тела с именем host",
      "Из сегмента пути запроса перед первым слэшем",
      "Из заголовка Host или из X-Forwarded-Host, когда его учитывает trust proxy"
    ],
    "correctIndex": 3,
    "explanation": "req.hostname разбирается из заголовка Host. Когда включён trust proxy, Express вместо этого доверяет X-Forwarded-Host, поэтому значение отражает имя хоста, которое видели клиенты.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Какое тело отправляет res.sendStatus(200)?",
    "options": [
      "Обычный текст причины OK со статусом 200",
      "Пустое тело со статусом 200",
      "JSON-объект, описывающий статус",
      "Путь запроса со статусом 200"
    ],
    "correctIndex": 0,
    "explanation": "sendStatus задаёт код состояния и отправляет стандартную фразу причины в качестве тела, поэтому 200 даёт текст OK. Это сокращённая форма установки статуса и отправки этой фразы.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Почему Router можно напрямую передать в app.use(\"/api\", router)?",
    "options": [
      "app.use автоматически преобразует обычные объекты в роутеры",
      "Router сам является функцией middleware с сигнатурой (req, res, next)",
      "Роутеры работают только после вызова app.listen",
      "app.use регистрирует отдельный HTTP-сервер для роутера"
    ],
    "correctIndex": 1,
    "explanation": "express.Router() возвращает функцию middleware, которая внутренне управляет собственным стеком маршрутов. Поскольку у неё сигнатура middleware, app.use может смонтировать её как любое другое middleware.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Что по-другому делает стандартный обработчик ошибок, когда NODE_ENV равен production?",
    "options": [
      "Возвращает статус 200 для каждой ошибки",
      "Отключает всё middleware обработки ошибок",
      "Не включает трассировку стека в HTML-ответ с ошибкой",
      "Автоматически повторяет неудавшийся обработчик"
    ],
    "correctIndex": 2,
    "explanation": "Встроенный финальный обработчик скрывает трассировку стека в production, чтобы внутренняя информация не попадала клиентам. При разработке он включает стек, чтобы облегчить отладку.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "deployment"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Что идёт не так, если статическая папка указана простым относительным именем вроде \"public\"?",
    "options": [
      "Она всегда разрешается относительно файла, вызывающего express.static",
      "Express полностью запрещает относительные пути",
      "Сначала она ищет в папке node_modules",
      "Она разрешается относительно process.cwd(), поэтому рабочим каталогом должен быть корень проекта"
    ],
    "correctIndex": 3,
    "explanation": "express.static разрешает относительный корень относительно текущего рабочего каталога, а не места расположения исходного файла. Поэтому приложения обычно строят абсолютный путь через path.join(__dirname, \"public\"), чтобы не зависеть от каталога запуска.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Что захватывает именованный параметр, такой как :id, в /user/:id?",
    "options": [
      "Ровно один сегмент пути, до следующего слэша",
      "Всё после /user/, включая слэши",
      "Всю строку запроса",
      "Только числовой текст, никогда слова"
    ],
    "correctIndex": 0,
    "explanation": "Именованный параметр маршрута совпадает с одним сегментом пути и останавливается на следующем слэше. Чтобы захватить остаток, включая слэши, нужен вместо этого шаблон с подстановкой.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Что меняет app.set(\"query parser\", \"simple\")?",
    "options": [
      "Полностью отключает параметры маршрутов",
      "Разбор запроса использует плоский модуль querystring вместо вложенного разбора через qs",
      "Кодирует значения запроса перед тем, как их увидят обработчики",
      "Перемещает значения запроса в req.params"
    ],
    "correctIndex": 1,
    "explanation": "Простой парсер использует Node querystring и даёт плоские ключи. Расширенный парсер по умолчанию использует qs, который понимает вложенный синтаксис со скобками, например a[b]=1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Какой встроенный парсер тела оставляет тело как Buffer?",
    "options": [
      "express.json()",
      "express.urlencoded()",
      "express.raw()",
      "express.text()"
    ],
    "correctIndex": 2,
    "explanation": "express.raw() собирает тело без его декодирования и предоставляет req.body как Buffer. express.text() вместо этого декодирует его в строку.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Что отклоняет опция strict у express.json() (значение по умолчанию)?",
    "options": [
      "Любое JSON-тело больше 100kb",
      "JSON, отправленный без charset",
      "Дублирующиеся ключи в JSON-объекте",
      "Примитивы верхнего уровня, такие как 42 или \"text\"; разрешены только объекты и массивы"
    ],
    "correctIndex": 3,
    "explanation": "При включённом strict JSON-парсер принимает только массивы и объекты верхнего уровня. Простое тело-примитив отклоняется как недопустимый JSON для этого парсера.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Что контролирует опция parameterLimit у express.urlencoded()?",
    "options": [
      "Максимальное число пар ключ=значение, принимаемых в одном теле",
      "Длину самого длинного отдельного значения",
      "Сколько маршрутов может читать тело",
      "Максимальный размер загружаемого файла"
    ],
    "correctIndex": 0,
    "explanation": "parameterLimit ограничивает, сколько параметров парсер urlencoded обработает из одного тела. Тела, превышающие этот лимит, отклоняются, что ограничивает злоупотребления огромными отправками форм.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Что хранит для загруженного файла хранилище multer в памяти (memory storage)?",
    "options": [
      "Только исходное имя файла",
      "Содержимое файла в req.file.buffer, хранящееся в памяти",
      "Временный путь на диске",
      "Уменьшенное изображение-миниатюру"
    ],
    "correctIndex": 1,
    "explanation": "При хранении в памяти multer сохраняет загруженные байты в req.file.buffer вместо записи на диск. Это подходит конвейерам, которые обрабатывают или пересылают файл, не сохраняя его.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "В express-validator что возвращает matchedData(req)?",
    "options": [
      "Каждый заголовок, отправленный с запросом",
      "Исходное неразобранное тело запроса",
      "Только поля, охваченные цепочками валидации, после выполнения санитайзеров",
      "Список записей базы данных, совпадающих с запросом"
    ],
    "correctIndex": 2,
    "explanation": "matchedData извлекает поля, которые фактически обрабатывали цепочки валидации, с применёнными санитайзерами. Непроверенные дополнительные поля от клиента опускаются.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "request"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Что появляется в req.signedCookies, когда подписанный cookie не проходит проверку?",
    "options": [
      "Декодированное значение, как будто оно неподписанное",
      "Cookie безмолвно перемещается в req.cookies",
      "Для всего запроса выбрасывается исключение",
      "Ключ со значением false, помечающий подпись как недопустимую"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser проверяет подписанные cookie и сообщает о сбоях, устанавливая этот ключ в false в req.signedCookies. Обработчики могут использовать это, чтобы отклонять подделанные cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Что может содержать настройка views помимо одной строки каталога?",
    "options": [
      "Массив каталогов, в которых шаблон ищется по порядку",
      "Номер порта для сервера шаблонов",
      "Только URL, указывающий на CDN",
      "Функцию, которая сама рендерит шаблоны"
    ],
    "correctIndex": 0,
    "explanation": "Настройка views принимает массив папок, и Express ищет в них по порядку при разрешении имени представления. Это позволяет накладывать шаблоны темы поверх шаблонов приложения.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Как Express находит движок для res.render(\"index\"), когда для расширения не был зарегистрирован движок?",
    "options": [
      "Использует встроенный рендерер HTML",
      "Требует модуль, названный настройкой view engine, и использует его экспорт __express",
      "Скачивает движок во время выполнения",
      "Рассматривает шаблон как обычный неизменённый текст"
    ],
    "correctIndex": 1,
    "explanation": "Для незарегистрированного расширения Express загружает пакет, названный настройкой view engine, например pug, и вызывает его функцию __express. Регистрация через app.engine переопределяет этот поиск.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Зачем устанавливать значения в res.locals внутри middleware, зарегистрированного перед маршрутами?",
    "options": [
      "Они разделяются со всеми последующими запросами",
      "Express записывает их в базу данных",
      "Они становятся доступными шаблонам, рендерящимся позже в том же запросе",
      "Они заменяют заголовки запроса"
    ],
    "correctIndex": 2,
    "explanation": "res.locals ограничен одним циклом ответа, поэтому middleware может заполнить значения, которые затем читают обработчики маршрутов и их шаблоны в ходе того же запроса.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "middleware"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Чего достигает установка опции index у express.static в false?",
    "options": [
      "Отключает всё статическое middleware",
      "Запрещает файлы index.html где угодно",
      "Останавливает генерацию ETag",
      "Запрос каталога больше не обслуживает индексный файл и проходит дальше или получает 403"
    ],
    "correctIndex": 3,
    "explanation": "По умолчанию serve-static обслуживает index.html для запросов каталогов. Установка index в false отключает это поведение, чтобы запросы каталогов не отвечали индексным файлом.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Зачем перегенерировать идентификатор сессии при входе пользователя?",
    "options": [
      "Чтобы защититься от фиксации сессии с идентификатором до входа",
      "Чтобы автоматически менять схему базы данных",
      "Чтобы cookie стали больше и их было труднее украсть",
      "Чтобы устранить необходимость в секрете сессии"
    ],
    "correctIndex": 0,
    "explanation": "Перегенерация id сессии при входе не даёт злоумышленнику, зафиксировавшему более ранний анонимный идентификатор, повторно использовать его после аутентификации. Аутентифицированная сессия получает новый идентификатор.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Что решает passport.serializeUser?",
    "options": [
      "Какие области OAuth запрашивать",
      "Какое минимальное значение хранить в сессии, чтобы позже идентифицировать пользователя",
      "Алгоритм хеширования паролей",
      "Какие маршруты требуют входа"
    ],
    "correctIndex": 1,
    "explanation": "serializeUser выбирает значение, обычно id пользователя, записываемое в сессию. При последующих запросах deserializeUser превращает это сохранённое значение обратно в объект пользователя.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Когда истекает сессионный cookie без явного maxAge?",
    "options": [
      "Ровно через 24 часа",
      "При перезапуске сервера",
      "Когда браузер закрывается, как cookie браузерной сессии",
      "Никогда: HTTP-cookie без maxAge постоянны"
    ],
    "correctIndex": 2,
    "explanation": "Без Expires или Max-Age cookie является сессионным и хранится только пока работает браузер. Хранилище сессий может дольше хранить серверные данные, но браузер отбрасывает cookie при закрытии.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Почему межсайтовый запрос с учётными данными не работает при origin в cors, равном подстановочному знаку?",
    "options": [
      "Браузеры полностью игнорируют CORS для запросов с учётными данными",
      "Пакет cors отказывается запускаться с подстановочным знаком",
      "Ответы с учётными данными должны иметь тела JSON",
      "Браузеры отклоняют Access-Control-Allow-Origin * вместе с учётными данными, поэтому нужно отражать конкретный origin"
    ],
    "correctIndex": 3,
    "explanation": "Для запросов с учётными данными браузеры не примут подстановочный разрешённый origin. Сервер должен вернуть один конкретный доверенный origin и отправить заголовок, разрешающий учётные данные.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "От чего защищает helmet frameguard (X-Frame-Options)?",
    "options": [
      "От кликджекинга страницами, помещающими этот сайт в iframe",
      "От SQL-инъекций в обработчиках маршрутов",
      "От попыток перебора при входе",
      "От удержания соединений в стиле slow loris"
    ],
    "correctIndex": 0,
    "explanation": "X-Frame-Options сообщает браузерам, может ли страница помещаться во фрейм. Запрет фрейминга предотвращает атаки кликджекинга, которые накладывают настоящую страницу внутри фрейма злоумышленника.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Что опция standardHeaders у express-rate-limit добавляет в ответы?",
    "options": [
      "Бесплатный уровень дополнительных запросов",
      "Заголовки RateLimit, описывающие лимит, оставшееся число и время сброса",
      "Автоматический ответ 200 после достижения лимита",
      "Сессионные cookie для ограниченных клиентов"
    ],
    "correctIndex": 1,
    "explanation": "При включённых standardHeaders ограничитель отправляет заголовки RateLimit-Limit, RateLimit-Remaining и RateLimit-Reset. Клиенты могут адаптироваться до ограничения вместо того, чтобы узнавать о лимите только из 429.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Где обычно терминируется TLS для развёрнутого приложения Express?",
    "options": [
      "Внутри каждого обработчика маршрута",
      "Установкой сертификатов в опциях express.json",
      "На обратном прокси перед приложением, который пересылает обычный HTTP в Express",
      "Движком представлений перед рендером"
    ],
    "correctIndex": 2,
    "explanation": "Обратный прокси, такой как Nginx или облачный балансировщик нагрузки, обычно терминирует TLS и пересылает HTTP в Express на приватном порту. Затем Express работает как обычно, не управляя сертификатами сам.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Когда подприложение смонтировано через app.use(\"/admin\", admin), что происходит с родительским middleware, зарегистрированным после этого монтирования?",
    "options": [
      "Оно всегда выполняется перед подприложением",
      "Оно навсегда копируется в подприложение",
      "Express отклоняет middleware после монтирования подприложения",
      "Оно выполняется только если подприложение вернёт управление, вызвав next наружу в родителя"
    ],
    "correctIndex": 3,
    "explanation": "Порядок регистрации по-прежнему определяет выполнение через границу монтирования. Middleware после монтирования выполняется только когда подприложение не отвечает и передаёт запрос обратно наружу.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Какие пути может охватить один вызов app.use, передающий массив путей монтирования?",
    "options": [
      "Несколько префиксов сразу, например [\"/a\", \"/b\"], для одного и того же middleware или роутера",
      "Только пути, содержащие фрагмент URL",
      "Пути в полностью другом приложении",
      "Только точный повтор корневого пути"
    ],
    "correctIndex": 0,
    "explanation": "app.use принимает массив путей и монтирует middleware или роутер на каждый из них. Граница сегмента пути при этом по-прежнему применяется, поэтому \"/a\" совпадает с \"/a\" и \"/a/...\", но не с \"/ab\".",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "В Express 5 распространяется ли автоматическая обработка отклонения промисов также на async-middleware, переданные в app.use?",
    "options": [
      "Нет, async-middleware безмолвно игнорируется",
      "Да, отклонённое async-middleware пересылается обработчикам ошибок подобно обработчикам маршрутов",
      "Только когда middleware зарегистрировано через app.get",
      "Только в производственном режиме"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 пересылает отклонённые промисы от слоёв в целом, включая async-middleware, зарегистрированное через app.use. Затем ошибка идёт к следующему middleware обработки ошибок.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "middleware"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Когда res.write(chunk) при потоковой передаче большого ответа возвращает false, что должен делать отправитель?",
    "options": [
      "Сразу вызвать res.end(), чтобы сбросить",
      "Повторять записи быстрее, игнорируя возвращаемое значение",
      "Приостановить запись до события drain, соблюдая обратное давление",
      "Преобразовать поток в один вызов res.send"
    ],
    "correctIndex": 2,
    "explanation": "Возврат false из write сигнализирует, что внутренний буфер выше своей высокой отметки. Ожидание drain не даёт поместить весь полезный груз в память в буфер.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Какие предопределённые имена подсетей может принимать trust proxy в виде строк?",
    "options": [
      "\"internal\", \"external\" и \"cloud\"",
      "\"local\", \"remote\" и \"global\"",
      "Только \"private\" и \"public\"",
      "\"loopback\", \"linklocal\" и \"uniquelocal\""
    ],
    "correctIndex": 3,
    "explanation": "Помимо явных адресов Express принимает предопределённые имена loopback, linklocal и uniquelocal для доверенных диапазонов прокси. Они покрывают соответственно 127.0.0.0/8, link-local и приватные блоки адресов.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "В современном Node какое свойство cluster сообщает, является ли текущий процесс основным процессом, порождающим воркеры?",
    "options": [
      "cluster.isPrimary (cluster.isMaster — его более старый псевдоним)",
      "cluster.isWorkerOnly",
      "cluster.isLeader",
      "process.isPrimary"
    ],
    "correctIndex": 0,
    "explanation": "cluster.isPrimary — текущее имя для порождающего процесса, при этом isMaster сохранён как псевдоним. Воркеры проверяют противоположное условие и приступают к выполнению приложения.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Как должны различаться проверки готовности и живучести во время завершения работы процесса Express?",
    "options": [
      "Обе должны падать сразу после любого сигнала",
      "Готовность должна падать, чтобы балансировщики нагрузки перестали посылать трафик, а живучесть оставалась здоровой до выхода",
      "Живучесть должна падать рано, а готовность оставаться здоровой",
      "Ни одна конечная точка во время завершения не имеет значения"
    ],
    "correctIndex": 1,
    "explanation": "Во время отвода трафика пробы готовности должны начать падать, чтобы новый трафик не поступал, а живучесть остаётся в рабочем состоянии до фактического выхода процесса. Их смешение вызывает преждевременные перезапуски или трафик на умирающий экземпляр.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "В сгенерированном приложении Express, где точка входа bin/www помещает код прослушивания?",
    "options": [
      "Внутри шаблона представления",
      "В каждом файле роутера",
      "В самом bin/www, который требует приложение и запускает HTTP-сервер",
      "Только в скриптах package.json"
    ],
    "correctIndex": 2,
    "explanation": "Генератор помещает запуск сервера в bin/www: он требует приложение, нормализует порт, создаёт HTTP-сервер и вызывает listen. Сам модуль приложения остаётся без listen и пригодным для тестирования.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Зачем отделять модуль приложения Express от вызова listen при использовании supertest?",
    "options": [
      "supertest сначала требует подключения к базе данных",
      "Это заставляет каждый тест выполняться в производственном режиме",
      "Это нужно для рендера представлений в тестах",
      "Тесты могут привязать эфемерный порт через экспортированное приложение и избежать конфликтов портов"
    ],
    "correctIndex": 3,
    "explanation": "Экспортированное приложение без вызова listen позволяет supertest управлять им внутри процесса на эфемерном порту. Фиксированные порты в тестах вызывают коллизии и нестабильные параллельные запуски.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Почему развёрнутое приложение Express должно читать свой порт из process.env.PORT?",
    "options": [
      "Хостинговые платформы динамически назначают порт и ожидают, что приложение его привяжет",
      "Express запрещает буквальные порты выше 1024",
      "Переменная PORT автоматически включает HTTPS",
      "Она переключает приложение в кластерный режим"
    ],
    "correctIndex": 0,
    "explanation": "Платформы, такие как провайдеры PaaS, передают выбранный порт через PORT и направляют на него трафик. Жёсткое указание 3000 означает, что платформа не сможет достичь процесс.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Что сообщает токен morgan :response-time?",
    "options": [
      "Время с момента запуска сервера",
      "Сколько времени заняла генерация ответа, в миллисекундах",
      "TTL сессионного cookie",
      "Оставшееся окно ограничения скорости"
    ],
    "correctIndex": 1,
    "explanation": "Токен :response-time измеряет прошедшее время обработки запроса. Включение его в пользовательскую строку формата помогает заметить медленные конечные точки в журналах.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Почему статическим активам с отпечатками подходят очень длинные сроки Cache-Control?",
    "options": [
      "Длинные сроки автоматически отключают ETag",
      "Браузеры отказываются кэшировать файлы без хэша в имени",
      "Новый деплой меняет имя файла, поэтому кэшированные копии под старыми именами просто больше никогда не запрашиваются",
      "Express требует длинных сроков в production"
    ],
    "correctIndex": 2,
    "explanation": "Когда хэш содержимого является частью имени файла, изменившееся содержимое получает новый URL. Старые кэшированные копии становятся недостижимыми по имени, поэтому активы могут безопасно использовать неизменяемое долгое кэширование.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "static-assets"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Для Response<T> в типах Express для TypeScript что описывает первый аргумент типа?",
    "options": [
      "Форму строки запроса",
      "Объединение HTTP-методов",
      "Имена параметров маршрута",
      "Тип тела ответа"
    ],
    "correctIndex": 3,
    "explanation": "Обобщения Response упорядочены как ResBody, ReqBody, ReqParams и Query. Первый аргумент поэтому типизирует то, что будет отправлено через res.json и связанные методы.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "response"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Какое значение возвращает app.get(\"env\"), когда NODE_ENV не задан?",
    "options": [
      "\"development\"",
      "\"production\"",
      "\"test\"",
      "undefined во всех случаях"
    ],
    "correctIndex": 0,
    "explanation": "Настройка env по умолчанию равна переменной окружения NODE_ENV с откатом к development. Многие поведения, такие как кэширование представлений и стеки ошибок, ветвятся по этому значению.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Как по умолчанию обрабатываются конечные слэши в маршрутизации Express?",
    "options": [
      "/users/ всегда возвращает 404",
      "Конечный слэш игнорируется, если не включена строгая маршрутизация",
      "Он постоянно перенаправляет на путь без слэша",
      "Он сохраняется как пустой параметр маршрута"
    ],
    "correctIndex": 1,
    "explanation": "Нестрогая маршрутизация рассматривает /users и /users/ как эквивалентные. Включение строгой маршрутизации делает конечный слэш значимым, и два пути становятся различными.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Что происходит с обычным (не ошибочным) middleware после вызова next(err)?",
    "options": [
      "Оно всё равно выполняется перед обработчиком ошибок",
      "Оно повторно выполняется с первого слоя",
      "Оно пропускается до совпадения middleware обработки ошибок",
      "Оно автоматически превращается обратно в обработчик ошибок"
    ],
    "correctIndex": 2,
    "explanation": "Когда ошибка находится в полёте, Express пропускает обычные слои и ищет middleware обработки ошибок с четырьмя аргументами. Обычное middleware возобновляется только если обработчик ошибок вызовет next() без ошибки.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Что делает req.accepts(\"json\")?",
    "options": [
      "Разбирает JSON-тело запроса",
      "Сразу отправляет JSON-ответ",
      "Проверяет тип содержимого сессии",
      "Проверяет заголовок Accept и сообщает, приемлем ли JSON, возвращая совпавший тип или false"
    ],
    "correctIndex": 3,
    "explanation": "req.accepts выполняет управляемое сервером согласование содержимого по заголовку Accept. Обработчики могут ветвиться между представлениями на основе его результата.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Что делает res.location(\"/users/7\") само по себе?",
    "options": [
      "Устанавливает заголовок Location без отправки ответа-перенаправления",
      "Сразу перенаправляет клиента на этот путь",
      "Сохраняет путь в cookie",
      "Переписывает URL запроса для последующего middleware"
    ],
    "correctIndex": 0,
    "explanation": "location() только устанавливает заголовок Location. В сочетании со статусом 201 это стандартный способ указать на только что созданный ресурс, при этом всё же отправляя тело.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Что меняет express.Router({ strict: true }) для маршрутов внутри этого роутера?",
    "options": [
      "Объединяет параметры родительских маршрутов",
      "Конечные слэши становятся значимыми для путей роутера",
      "Отключает разбор запроса в роутере",
      "Требует абсолютный путь монтирования"
    ],
    "correctIndex": 1,
    "explanation": "Опции роутера применяются к маршрутам, объявленным на этом роутере. При включённом strict пути /items и /items/ внутри роутера различны.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Что происходит, когда middleware обработки ошибок вызывает next() без аргумента?",
    "options": [
      "Процесс завершается с ошибкой",
      "Исходная ошибка повторно выбрасывается клиенту",
      "Обычное middleware, зарегистрированное после него, возобновляется для этого запроса",
      "Express автоматически отправляет ответ 500"
    ],
    "correctIndex": 2,
    "explanation": "Вызов next() без ошибки сбрасывает состояние ошибки. Затем обработка продолжается обычным middleware и маршрутами, зарегистрированными после обработчика ошибок.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "При поведении fallthrough по умолчанию что делает express.static, когда ни один файл не совпадает?",
    "options": [
      "Сам отправляет ответ 404",
      "Выбрасывает непойманное исключение",
      "Обслуживает листинг каталога",
      "Вызывает next(), позволяя последующему middleware или маршрутам обработать запрос"
    ],
    "correctIndex": 3,
    "explanation": "serve-static по умолчанию пропускает дальше, когда файла нет. Это позволяет приложению разместить статическую раздачу перед маршрутами и при этом запустить собственную обработку 404 для отсутствующих файлов.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Если для одного имени зарегистрировано два колбэка app.param, в каком порядке они выполняются?",
    "options": [
      "В порядке регистрации, один раз на запрос, включающий параметр",
      "В обратном порядке регистрации",
      "Выполняется только последний зарегистрированный колбэк",
      "В алфавитном порядке по имени функции колбэка"
    ],
    "correctIndex": 0,
    "explanation": "Колбэки параметров для имени выполняются в порядке их определения, каждый получает захваченное значение. Они выполняются, когда совпадает маршрут, содержащий этот параметр.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "params",
      "app"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Что происходит, когда настройка парсера запроса отключается через app.set(\"query parser\", false)?",
    "options": [
      "Все значения запроса объединяются в req.params",
      "req.query остаётся пустым объектом, потому что разбор пропускается",
      "Сервер отклоняет запросы со строками запроса",
      "Значения запроса вместо этого разбираются из тела запроса"
    ],
    "correctIndex": 1,
    "explanation": "Отключение парсера запроса останавливает заполнение Express поля req.query, оставляя пустой объект. Приложениям, которым нужна ручная обработка необработанного запроса, затем можно самим разбирать req.url.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Что отправляется для POST с телом abc, обработанного так?\n\n```\napp.use(express.raw());\napp.post(\"/raw\", (req, res) => res.send(Buffer.isBuffer(req.body)));\n```",
    "options": [
      "false, потому что сырые тела остаются строками",
      "Ошибка 415, поскольку нет типа содержимого",
      "true, потому что req.body — это Buffer, содержащий байты",
      "Строка abc без изменений"
    ],
    "correctIndex": 2,
    "explanation": "express.raw() собирает поток запроса в Buffer без декодирования. Поэтому Buffer.isBuffer(req.body) равен true, и байты доступны для ручного разбора.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Каков typeof req.body для POST, чьё JSON-тело равно 42, при такой настройке?\n\n```\napp.use(express.json({ strict: false }));\napp.post(\"/n\", (req, res) => res.send(typeof req.body));\n```",
    "options": [
      "\"string\"",
      "\"object\"",
      "SyntaxError достигает обработчика ошибок",
      "\"number\", потому что strict false разрешает примитивы верхнего уровня"
    ],
    "correctIndex": 3,
    "explanation": "Отключение strict позволяет JSON-парсеру принимать примитивы на верхнем уровне. Тело 42 разбирается в число 42, поэтому typeof сообщает number.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Что даёт здесь POST user[name]=Ada&tags[]=a&tags[]=b?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body));\n```",
    "options": [
      "{\"user\":{\"name\":\"Ada\"},\"tags\":[\"a\",\"b\"]}",
      "{\"user[name]\":\"Ada\",\"tags[]\":[\"a\",\"b\"]}",
      "{\"user\":\"Ada\",\"tags\":\"a\"} с перезаписью более ранних значений дублирующимися ключами",
      "Ошибка парсера, отправленная в middleware обработки ошибок"
    ],
    "correctIndex": 0,
    "explanation": "Расширенный разбор использует qs, поэтому скобочная нотация строит вложенные объекты и массивы. Имя попадает под user.name, а два значения тега образуют массив.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Что может прочитать обработчик из загруженного файла при хранении в памяти?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/up\", upload.single(\"doc\"), (req, res) => {\n  res.send(req.file.buffer.length > 0);\n});\n```",
    "options": [
      "Только временный путь файла на диске",
      "Байты в req.file.buffer, хранящиеся в памяти",
      "URL на сервере статических файлов",
      "Ничего, пока файл не будет перемещён вручную"
    ],
    "correctIndex": 1,
    "explanation": "Хранение в памяти держит загруженные байты в Buffer, доступном как req.file.buffer. Обработчик проверяет его длину напрямую, не прикасаясь к файловой системе.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Что отправляется для JSON POST {\"age\":\"41\"} при такой цепочке?\n\n```\napp.use(express.json());\napp.post(\"/age\", body(\"age\").toInt(), (req, res) => {\n  res.json({ value: req.body.age, type: typeof req.body.age });\n});\n```",
    "options": [
      "{\"value\":\"41\",\"type\":\"string\"}",
      "Ответ с ошибкой валидации 400",
      "{\"value\":41,\"type\":\"number\"}",
      "Значение удаляется из тела"
    ],
    "correctIndex": 2,
    "explanation": "Санитайзер toInt преобразует отправленную строку \"41\" в число 41 на месте. Поэтому обработчик сообщает числовое значение с typeof number.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Что GET /c отправляет, когда клиент отправляет неподписанный cookie theme=dark?\n\n```\napp.use(cookieParser(\"s3cret\"));\napp.get(\"/c\", (req, res) => res.json(req.signedCookies));\n```",
    "options": [
      "{\"theme\":\"dark\"}",
      "{\"theme\":false}",
      "Ошибка 500 от парсера",
      "Пустой объект, потому что неподписанные cookie не входят в signedCookies"
    ],
    "correctIndex": 3,
    "explanation": "signedCookies содержит только cookie, установленные как подписанные и прошедшие проверку. Неподписанный cookie вместо этого появляется в req.cookies, оставляя signedCookies пустым.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Какой файл рендерится, когда home существует только во втором каталоге представлений?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", [\"./theme\", \"./views\"]);\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "./views/home.pug, после того как ./theme/home.pug не найден",
      "./theme/home.pug, созданный автоматически",
      "Ошибка 500, потому что views должен быть одним каталогом",
      "Первый файл в алфавитном порядке в любом из каталогов"
    ],
    "correctIndex": 0,
    "explanation": "При массиве каталогов представлений Express пробует каждый по порядку. Поскольку home отсутствует в ./theme, он разрешается в ./views/home.pug.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "На что GET / полагается для файлов с расширением .hbs?\n\n```\napp.engine(\"hbs\", hbsEngine);\napp.set(\"view engine\", \"hbs\");\napp.get(\"/\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "На встроенный HTML-движок Express",
      "На пользовательский hbsEngine, зарегистрированный для этого расширения",
      "На модуль с именем page, установленный из npm",
      "Express отклоняет неизвестные расширения"
    ],
    "correctIndex": 1,
    "explanation": "app.engine регистрирует hbsEngine для расширения hbs, а настройка view engine делает его используемым по умолчанию. Рендер page поэтому ищет page.hbs через этот пользовательский движок.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Какой заголовок использует шаблон для /a?\n\n```\napp.locals.title = \"Site\";\napp.get(\"/a\", (req, res) => res.render(\"page\", { title: \"Page A\" }));\napp.get(\"/b\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "\"Site\" для обоих маршрутов",
      "\"Page A\" для обоих маршрутов",
      "\"Page A\" для /a, а /b откатывается к заголовку app.locals \"Site\"",
      "Ошибка, поскольку locals и опции не могут разделять ключ"
    ],
    "correctIndex": 2,
    "explanation": "Опции, переданные в res.render, переопределяют значения app.locals для этого рендера. Маршрут /b не передаёт title, поэтому наследует значение Site из app.locals.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Какой Cache-Control отправляет такая статическая настройка для /app.css?\n\n```\napp.use(express.static(\"public\", { maxAge: \"7d\", immutable: true }));\n```",
    "options": [
      "no-store",
      "max-age=0, must-revalidate",
      "private, no-cache",
      "public, max-age=604800, immutable"
    ],
    "correctIndex": 3,
    "explanation": "maxAge в 7d становится 604800 секунд, а immutable помечает ответ как пригодный для повторного использования без повторной проверки. serve-static объединяет это в публичную неизменяемую директиву кэширования.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Что происходит с идентификатором сессии в этом обработчике входа?\n\n```\napp.post(\"/login\", (req, res) => {\n  req.session.regenerate(() => {\n    req.session.userId = 7;\n    res.send(\"in\");\n  });\n});\n```",
    "options": [
      "Выдаётся новый id сессии, и пользователь сохраняется в свежей сессии",
      "Доидентификационный id намеренно сохраняется",
      "Сессия уничтожается без замены",
      "Id пользователя вместо этого записывается в cookie"
    ],
    "correctIndex": 0,
    "explanation": "regenerate отбрасывает старые данные сессии и id, затем колбэк сохраняет id пользователя в новой сессии. Это предотвращает фиксацию анонимного допроверочного идентификатора.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Что получает клиент, когда колбэк verify вызывает done(null, false) без настроенного перенаправления при неудаче?\n\n```\npassport.use(new LocalStrategy((u, p, done) => done(null, false)));\napp.post(\"/login\", passport.authenticate(\"local\"));\n```",
    "options": [
      "Перенаправление на / с сессией",
      "401 Unauthorized от обработки неудачи по умолчанию",
      "Ответ с трассировкой стека 500",
      "Запрос продолжается с req.user, равным false"
    ],
    "correctIndex": 1,
    "explanation": "Ложный пользователь от стратегии — это неудача аутентификации. Без перенаправлений при успехе или неудаче Passport завершает ответ статусом 401 Unauthorized.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Устанавливает ли первый ответ GET /count здесь сессионный cookie?\n\n```\napp.use(session({ secret: \"s\", saveUninitialized: false, resave: false }));\napp.get(\"/count\", (req, res) => {\n  req.session.views = (req.session.views || 0) + 1;\n  res.send(String(req.session.views));\n});\n```",
    "options": [
      "Нет, saveUninitialized false никогда не устанавливает cookie",
      "Нет, cookie устанавливается только на второй запрос",
      "Да, потому что модификация req.session делает сессию инициализированной и достойной сохранения",
      "Только если обработчик также вручную вызовет res.cookie"
    ],
    "correctIndex": 2,
    "explanation": "saveUninitialized false пропускает совершенно новые нетронутые сессии, но присваивание req.session.views модифицирует сессию. Поэтому express-session сохраняет её и отправляет cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Что происходит с preflight для POST с https://a.example при такой настройке CORS?\n\n```\napp.use(cors({ origin: \"https://a.example\", methods: [\"GET\"] }));\n```",
    "options": [
      "Preflight разрешает POST, потому что origin совпал",
      "Все методы разрешены, как только origin совпал",
      "Браузер отправляет POST без preflight",
      "POST отсутствует в Access-Control-Allow-Methods, поэтому браузер блокирует фактический запрос"
    ],
    "correctIndex": 3,
    "explanation": "Origin совпадает, но в настроенном списке методов только GET. Preflight, запрашивающий POST, поэтому не проходит, и браузер никогда не отправляет настоящий запрос.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Чего не хватает в ответах при такой конфигурации Helmet?\n\n```\napp.use(helmet({ contentSecurityPolicy: false }));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Заголовка Content-Security-Policy, а остальные заголовки Helmet остаются",
      "Каждого защитного заголовка, который устанавливает Helmet",
      "Только заголовка X-Powered-By",
      "Ничего не меняется, опция игнорируется"
    ],
    "correctIndex": 0,
    "explanation": "Отключение подмодуля contentSecurityPolicy убирает только этот заголовок. Остающиеся защитные механизмы Helmet по умолчанию, такие как nosniff и frameguard, по-прежнему применяются.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "При max 2 и skipSuccessfulRequests true что происходит на третьем успешном GET /ok?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, max: 2, skipSuccessfulRequests: true });\napp.use(limiter);\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Он отклоняется с 429, как любой третий запрос",
      "Он по-прежнему проходит, потому что успешные запросы не подсчитывались",
      "Он проходит только ещё дважды в минуту",
      "Ограничитель сбрасывается после второго успеха"
    ],
    "correctIndex": 1,
    "explanation": "skipSuccessfulRequests исключает из счётчика ответы ниже порога ошибок. Поэтому повторяющиеся ответы 200 никогда не расходуют квоту.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "middleware"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Что происходит с этим cookie, когда сайт обслуживается по обычному HTTP в production?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"sid\", \"abc\", { httpOnly: true, secure: true });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "Браузеры отправляют его и по HTTP, и по HTTPS",
      "Express автоматически снимает флаг secure",
      "Браузеры отказываются отправлять его обратно по HTTP, поэтому он ходит только по HTTPS",
      "Cookie отклоняется сервером на следующем запросе"
    ],
    "correctIndex": 2,
    "explanation": "Атрибут Secure ограничивает cookie передачей по HTTPS. По обычному HTTP соответствующий браузер удерживает его, поэтому нужно обеспечить терминацию HTTPS.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "cookies"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Что GET /admin/panel отправляет здесь?\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(req.user || \"anon\"));\napp.use((req, res, next) => { req.user = \"root\"; next(); });\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"anon\", потому что подприложения не видят родительское middleware",
      "404, поскольку middleware перед монтированием пропускается",
      "Путь монтирования \"/admin\"",
      "root, потому что родительское middleware выполнилось перед обработкой запроса подприложением"
    ],
    "correctIndex": 3,
    "explanation": "Middleware, зарегистрированное в родителе перед монтированием, выполняется первым и аннотирует запрос. Когда подприложение затем обрабатывает /panel, req.user от родителя виден.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Что отвечает на GET /apix при таком монтировании?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"in\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "Ни один маршрут роутера, потому что /api совпадает только на границе сегмента, и запрос проходит дальше",
      "Маршрут роутера \"in\", поскольку /api является префиксом /apix",
      "Перенаправление на /api/x",
      "Роутер с req.url, равным x"
    ],
    "correctIndex": 0,
    "explanation": "Пути монтирования совпадают с целыми сегментами пути, а не с сырыми строковыми префиксами. /apix принадлежит другому сегменту, чем /api, поэтому роутер никогда не входи́тся.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "router"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Какой статус и тело даёт GET /down в Express 5?\n\n```\napp.get(\"/down\", async (req, res) => {\n  const err = new Error(\"down\");\n  err.status = 503;\n  throw err;\n});\napp.use((err, req, res, next) => res.status(err.status || 500).send(err.message));\n```",
    "options": [
      "200 с пустым телом",
      "503 с телом down",
      "500 с телом down, статус игнорируется",
      "Запрос зависает до тайм-аута"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 пересылает отклонённый async-обработчик в middleware обработки ошибок. Оно читает err.status 503 и отправляет этот статус с сообщением down.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Какое тело получает клиент от этого потокового обработчика?\n\n```\napp.get(\"/s\", async (req, res) => {\n  for (const part of [\"a\", \"b\", \"c\"]) {\n    res.write(part);\n    await delay(10);\n  }\n  res.end();\n});\n```",
    "options": [
      "Только c, финальный чанк",
      "Ничего до перенаправления",
      "abc, доставленный последовательными чанками",
      "JSON-массив из трёх частей"
    ],
    "correctIndex": 2,
    "explanation": "Каждый res.write добавляет в поток ответа в порядке вызовов, а res.end его завершает. Поэтому клиент собирает конкатенированное тело abc.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Каков req.ip при X-Forwarded-For: 203.0.113.9, 10.0.0.1 при такой настройке?\n\n```\napp.set(\"trust proxy\", [\"10.0.0.1\"]);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "10.0.0.1, ближайший адрес прокси",
      "Пустая строка, потому что прокси доверяют",
      "Собственный адрес сервера",
      "203.0.113.9, потому что 10.0.0.1 — единственный доверенный переход, раскрывающий клиента"
    ],
    "correctIndex": 3,
    "explanation": "Доверие только 10.0.0.1 означает, что Express проходит цепочку пересылки мимо этого доверенного перехода до первого недоверенного адреса. Это даёт исходного клиента 203.0.113.9.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "При двух кластерных воркерах, оба вызывающих listen(3000), кто принимает входящее соединение?\n\n```\nif (cluster.isPrimary) {\n  cluster.fork();\n  cluster.fork();\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "Тот воркер, которому операционная система передаст общий слушающий сокет",
      "Всегда первый порождённый воркер",
      "Только основной процесс, воркеры простаивают",
      "Отдельный процесс балансировщика нагрузки, создаваемый Express"
    ],
    "correctIndex": 0,
    "explanation": "Кластерные воркеры разделяют один и тот же дескриптор сервера, поэтому операционная система распределяет принятые соединения между ними. Это распределяет обработку запросов, ограниченную CPU, по ядрам.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Что происходит, если keep-alive соединение остаётся открытым дольше принудительного тайм-аута здесь?\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n  setTimeout(() => process.exit(0), 5000).unref();\n});\n```",
    "options": [
      "server.close мгновенно принудительно закрывает простаивающие сокеты",
      "Процесс завершается по тайм-ауту, когда сработает запасной таймер",
      "Завершение отменяется, и SIGTERM игнорируется",
      "Порт перепривязывается для скользящего перезапуска"
    ],
    "correctIndex": 1,
    "explanation": "server.close перестаёт принимать новые соединения, но ждёт существующие. Таймер с unref гарантирует, что процесс всё равно завершится через пять секунд, даже если соединение задержится.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Что запускает npm start в приложении, произведённом генератором Express?\n\n```\n// package.json generated by express-generator\n\"scripts\": { \"start\": \"node ./bin/www\" }\n```",
    "options": [
      "Только тестовый набор",
      "Сервер разработки webpack",
      "bin/www, который требует приложение и запускает HTTP-сервер",
      "Снова генератор с теми же флагами"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированный скрипт start запускает bin/www. Этот файл создаёт HTTP-сервер из экспортированного приложения и начинает слушать, оставляя app.js без вызовов listen.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Какой исход имеет этот случай supertest?\n\n```\nconst request = require(\"supertest\");\napp.post(\"/echo\", (req, res) => res.json(req.body));\ntest(\"echo\", async () => {\n  await request(app).post(\"/echo\").send({ a: 1 }).expect(200).expect({ a: 1 });\n});\n```",
    "options": [
      "Он падает, потому что supertest не может делать POST",
      "Он падает, потому что сервер не слушал",
      "Он падает, потому что JSON-телам нужен вручную установленный заголовок",
      "Он проходит, эхо-JSON совпадает с ожиданием"
    ],
    "correctIndex": 3,
    "explanation": "supertest управляет экспортированным приложением внутри процесса и отправляет JSON-тело. Маршрут эха возвращает тот же объект, поэтому ожидания статуса и тела оба проходят.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "json"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Какой порт привязывает этот процесс на платформе, задающей PORT=8080?\n\n```\napp.listen(process.env.PORT || 3000);\n```",
    "options": [
      "8080, взятый из окружения",
      "3000 всегда, потому что выигрывает запасное значение",
      "Случайный свободный порт",
      "Он отказывается запускаться без буквального порта"
    ],
    "correctIndex": 0,
    "explanation": "process.env.PORT на этой платформе равен 8080, поэтому слушатель привязывается к 8080. Запасное значение 3000 применяется только когда переменная не задана.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Какую строку журнала даёт GET /x при таком формате morgan?\n\n```\napp.use(morgan(\":method :url :status :response-time ms\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Только слово ok",
      "Строку вида GET /x 200 с последующим миллисекундным значением ms",
      "Полные заголовки запроса",
      "Ничего, пользовательские форматы не поддерживаются"
    ],
    "correctIndex": 1,
    "explanation": "Morgan заменяет каждый токен для завершённого запроса: метод, url, статус и прошедшее время. Поэтому строка начинается с GET /x 200 и заканчивается измеренными миллисекундами.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Что gzip-способный клиент получает для GET /data при включённом compression?\n\n```\napp.use(compression());\napp.get(\"/data\", (req, res) => res.json(bigPayload));\n```",
    "options": [
      "Несжатое тело без дополнительных заголовков",
      "Ответ 406 с запросом identity-кодирования",
      "Сжатое gzip тело с Content-Encoding gzip, когда это принято",
      "Только заголовки ответа, без тела"
    ],
    "correctIndex": 2,
    "explanation": "Middleware compression сжимает gzip подходящие ответы, когда клиент отправляет Accept-Encoding gzip. Полезный груз приходит меньше с заголовком Content-Encoding gzip.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Какой тип имеет req.params.id в этом обработчике TypeScript?\n\n```\nimport type { Request } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res) => {\n  res.send(req.params.id);\n});\n```",
    "options": [
      "number",
      "string[]",
      "unknown",
      "string, соответствующий объявленной форме params"
    ],
    "correctIndex": 3,
    "explanation": "Обобщение объявляет params объектом с id типа string. Параметры маршрута во время выполнения являются строками, и аннотация сообщает компилятору то же самое.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Что GET /p отправляет при X-Forwarded-Proto https, когда это задано?\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n```",
    "options": [
      "https, взятый из доверенного пересылаемого заголовка",
      "http, всегда схема прямого соединения",
      "Значение app.get(\"trust proxy\")",
      "Ошибка, потому что enable нужно числовое значение"
    ],
    "correctIndex": 0,
    "explanation": "Включение trust proxy заставляет Express учитывать X-Forwarded-Proto при вычислении req.protocol. За прокси, терминирующим TLS, обработчик поэтому видит https.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "proxy"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Что отвечает на GET /Users при такой конфигурации?\n\n```\napp.set(\"case sensitive routing\", true);\napp.get(\"/users\", (req, res) => res.send(\"list\"));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "list, потому что маршрутизация остаётся нечувствительной к регистру",
      "Пользовательский обработчик 404, потому что /Users отличается от /users",
      "Перенаправление на /users со статусом 301",
      "Ошибка 500 от роутера"
    ],
    "correctIndex": 1,
    "explanation": "При включённой маршрутизации, чувствительной к регистру, путь с заглавной буквы больше не совпадает с маршрутом строчными буквами. Запрос проходит дальше к обработчику 404.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "В каком порядке это записывается в журнал для GET /api/x?\n\n```\napp.use((req, res, next) => { console.log(\"one\"); next(); });\nconst r = express.Router();\nr.use((req, res, next) => { console.log(\"two\"); next(); });\nr.get(\"/x\", (req, res) => { console.log(\"three\"); res.send(\"ok\"); });\napp.use(\"/api\", r);\n```",
    "options": [
      "three, two, one",
      "one, three, two",
      "one, two, three",
      "two, one, three"
    ],
    "correctIndex": 2,
    "explanation": "Выполнение следует порядку регистрации вниз по стеку: сначала журнал приложения, затем журнал роутера, затем обработчик маршрута. Каждый по очереди вызывает next или отвечает.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "router"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Что отправляется для JSON POST, обработанного так?\n\n```\napp.post(\"/ct\", (req, res) => res.send(req.get(\"content-type\")));\n```",
    "options": [
      "text/html",
      "undefined, потому что заголовки нельзя прочитать",
      "application/x-www-form-urlencoded",
      "application/json"
    ],
    "correctIndex": 3,
    "explanation": "req.get читает заголовки запроса без учёта регистра. JSON-клиент отправляет Content-Type application/json, и это значение возвращается в качестве тела.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "json"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Какой ответ даёт этот обработчик?\n\n```\napp.post(\"/jobs\", (req, res) => {\n  res.status(202).location(\"/jobs/1\").send(\"queued\");\n});\n```",
    "options": [
      "Статус 202, заголовок Location /jobs/1 и тело queued",
      "Перенаправление 302 на /jobs/1 без тела",
      "Статус 201 без заголовка Location",
      "Статус 202 с эхом тела запроса"
    ],
    "correctIndex": 0,
    "explanation": "status задаёт 202, location только устанавливает заголовок Location, а send отправляет тело. Клиент получает принятый ответ, указывающий на ресурс задачи.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Что отправляется для GET /org/9/items без mergeParams?\n\n```\nconst r = express.Router();\nr.get(\"/items\", (req, res) => res.send(String(req.params.id)));\napp.use(\"/org/:id\", r);\n```",
    "options": [
      "9, объединённый из пути монтирования",
      "undefined, потому что родительские параметры по умолчанию не объединяются",
      "Весь путь /org/9/items",
      "Выбрасывается ошибка маршрутизации"
    ],
    "correctIndex": 1,
    "explanation": "Дочерний роутер видит только параметры, объявленные в его собственных маршрутах, если не включён mergeParams. Поэтому id из пути монтирования внутри обработчика равен undefined.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Что отвечает на GET /boom, когда обработчик ошибок зарегистрирован первым?\n\n```\napp.use((err, req, res, next) => res.status(500).send(\"custom\"));\napp.get(\"/boom\", () => { throw new Error(\"x\"); });\n```",
    "options": [
      "Пользовательский обработчик отправляет custom",
      "Запрос зависает, потому что никакой обработчик не совпадает",
      "Стандартный обработчик ошибок Express, поскольку пользовательский находится перед выбрасывающим маршрутом",
      "Результат обработчика маршрута отправляется со статусом 500"
    ],
    "correctIndex": 2,
    "explanation": "Поток ошибок движется вперёд по слоям после выбрасывающего маршрута. Обработчик ошибок, зарегистрированный раньше, находится позади маршрута в стеке, поэтому отвечает стандартный финальный обработчик.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Что отвечает на GET /missing.css при отключённом fallthrough?\n\n```\napp.use(express.static(\"public\", { fallthrough: false }));\napp.use((req, res) => res.status(404).send(\"app404\"));\n```",
    "options": [
      "app404 от обработчика приложения",
      "Индекс каталога public",
      "Перенаправление на /missing.css",
      "404, сгенерированный самим serve-static"
    ],
    "correctIndex": 3,
    "explanation": "При fallthrough false serve-static завершает запрос собственным 404, когда файла нет. Последующее middleware приложения для этого пути никогда не выполняется.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Какой JSON отправляется для GET /user/4/book/9?\n\n```\napp.get(\"/user/:uid/book/:bid\", (req, res) => res.json(req.params));\n```",
    "options": [
      "{\"uid\":\"4\",\"bid\":\"9\"}",
      "{\"0\":\"user\",\"1\":\"4\"}",
      "{\"uid\":4,\"bid\":9} числами",
      "Только {\"bid\":\"9\"}, более ранние параметры перезаписаны"
    ],
    "correctIndex": 0,
    "explanation": "Каждый именованный сегмент захватывается под своим объявленным именем. Значения остаются строками, поэтому JSON показывает uid 4 и bid 9 как закавыченный текст.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Что отправляется для GET /s?q=node&q=express?\n\n```\napp.get(\"/s\", (req, res) => res.json(req.query.q));\n```",
    "options": [
      "Единая строка node",
      "Массив [\"node\",\"express\"]",
      "Единая строка express",
      "undefined, потому что дублирующиеся ключи отклоняются"
    ],
    "correctIndex": 1,
    "explanation": "Расширенный парсер запроса собирает повторяющиеся ключи в массив. Оба значения q сохраняются по порядку как node и express.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Что получает POST /f, когда отправляется тело формы, но зарегистрирован только JSON-парсер?\n\n```\napp.use(express.json());\napp.post(\"/f\", (req, res) => res.json(req.body || {}));\n// Content-Type: application/x-www-form-urlencoded, body a=1\n```",
    "options": [
      "{\"a\":\"1\"}, разобранный из формы",
      "Ошибка 415 от express.json",
      "Пустой объект, потому что JSON-парсер пропускает этот тип содержимого",
      "Исходная строка a=1"
    ],
    "correctIndex": 2,
    "explanation": "express.json разбирает только запросы, чей Content-Type совпадает с JSON. Тело urlencoded проходит неразобранным, поэтому req.body для этого обработчика пуст.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "urlencoded"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Что происходит, когда JSON-тело на 2kb отправляется с лимитом 1kb?\n\n```\napp.use(express.json({ limit: \"1kb\" }));\napp.post(\"/big\", (req, res) => res.json(req.body));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"err\"));\n```",
    "options": [
      "Тело безмолвно обрезается до 1kb",
      "Маршрут выполняется с частичным объектом",
      "Express автоматически повышает лимит",
      "Парсер ошибается со статусом 413, и обработчик ошибок отправляет 413"
    ],
    "correctIndex": 3,
    "explanation": "Превышение настроенного лимита заставляет body-parser отклониться с ошибкой payload-too-large и статусом 413. Эта ошибка достигает middleware обработки ошибок, которое отправляет 413.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers",
      "error-handling"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Каков req.body.a для POST a=1&a=2 при плоском разборе urlencoded?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.json(req.body.a));\n```",
    "options": [
      "Массив [\"1\",\"2\"]",
      "Только строка 1",
      "Только строка 2",
      "Объект { \"0\": \"1\", \"1\": \"2\" }"
    ],
    "correctIndex": 0,
    "explanation": "Плоский парсер querystring превращает повторяющиеся ключи в массив их значений. Поэтому req.body.a содержит оба отправленных значения по порядку.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Где находится файл аватара после multipart POST с настройкой fields?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/p\", upload.fields([{ name: \"avatar\", maxCount: 1 }, { name: \"cover\", maxCount: 1 }]), (req, res) => {\n  res.send(req.files.avatar[0].originalname);\n});\n```",
    "options": [
      "В req.file, как при одиночной загрузке",
      "В req.files.avatar[0], с ключом по имени поля",
      "В req.body под именем поля",
      "Нигде, загрузки fields отбрасываются"
    ],
    "correctIndex": 1,
    "explanation": "upload.fields группирует файлы по имени поля в req.files. Запись avatar — это массив, чей первый элемент описывает загруженный файл аватара.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Какой статус получает POST /opt с пустым JSON-телом?\n\n```\napp.use(express.json());\napp.post(\"/opt\", body(\"email\").optional().isEmail(), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"bad\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "400 bad, потому что email отсутствует",
      "500, потому что optional выбрасывает",
      "200 ok, потому что отсутствующее необязательное поле пропускает свои валидаторы",
      "422 со списком ошибок валидации"
    ],
    "correctIndex": 2,
    "explanation": "optional() сообщает цепочке пропускать её валидаторы, когда поле отсутствует. Поэтому пустое тело проходит проверку чисто, и обработчик отправляет ok.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Что содержит заголовок Set-Cookie для этого cookie?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"theme\", \"dark\", { maxAge: 60000, path: \"/prefs\" });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "theme=dark без атрибутов",
      "theme=dark; только Expires, никогда Max-Age",
      "Подписанное значение, потому что секрет подразумевается",
      "theme=dark с Max-Age=60 и Path=/prefs"
    ],
    "correctIndex": 3,
    "explanation": "maxAge задаётся в миллисекундах, поэтому 60000 становится Max-Age 60 секунд в заголовке. Опция path добавляет Path=/prefs рядом со значением.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Какой файл шаблона обслуживает GET /card в этой настройке?\n\n```\napp.set(\"views\", \"./v\");\napp.set(\"view engine\", \"ejs\");\napp.get(\"/card\", (req, res) => res.render(\"card\", { item: 1 }));\n```",
    "options": [
      "./v/card.ejs",
      "./views/card.ejs под корнем проекта",
      "./v/card.html",
      "Файл с именем card без расширения"
    ],
    "correctIndex": 0,
    "explanation": "Express соединяет каталог представлений, имя представления и настроенное расширение движка. Рендер card поэтому разрешается в ./v/card.ejs.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Что происходит, когда пользовательский движок сообщает об ошибке через свой колбэк?\n\n```\napp.engine(\"tpl\", (file, options, cb) => cb(new Error(\"bad tpl\")));\napp.set(\"view engine\", \"tpl\");\napp.get(\"/\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "Шаблон всё равно отправляется с пустым содержимым",
      "Ошибка пересылается в middleware обработки ошибок",
      "Express повторяет со стандартным движком",
      "Процесс сервера сразу падает"
    ],
    "correctIndex": 1,
    "explanation": "Движок шаблонов сигнализирует о неудаче, вызывая свой колбэк с ошибкой. Express пересылает эту ошибку как любой next(err), поэтому отвечает middleware обработки ошибок или стандартный обработчик.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "error-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Что печатает шаблон для запроса с заголовком x-user: Ada?\n\n```\napp.use((req, res, next) => { res.locals.user = req.get(\"x-user\"); next(); });\napp.get(\"/\", (req, res) => res.render(\"page\"));\n// page template prints <%= user %>\n```",
    "options": [
      "ReferenceError, потому что locals — не переменные шаблона",
      "Значение user из app.locals",
      "Ada из res.locals, заполненного для этого запроса",
      "Пустая строка, потому что заголовки не могут питать locals"
    ],
    "correctIndex": 2,
    "explanation": "Middleware копирует заголовок в res.locals перед рендером маршрута. Locals объединяются с данными шаблона, поэтому шаблон печатает Ada только для этого запроса.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "request"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Что получает условный GET с совпадающим If-None-Match здесь?\n\n```\napp.use(express.static(\"public\"));\n// client sends If-None-Match with the current ETag for /app.css\n```",
    "options": [
      "200 с полным телом CSS",
      "404 от статического middleware",
      "Перенаправление на /app.css",
      "304 Not Modified без тела"
    ],
    "correctIndex": 3,
    "explanation": "serve-static по умолчанию генерирует ETag и учитывает условные запросы. Совпадающий If-None-Match даёт 304, поэтому клиент повторно использует свою кэшированную копию.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "API возвращает 401 при отсутствующем токене, но 403 при действительном токене без разрешения. Почему разные коды?",
    "options": [
      "401 означает неаутентифицирован, а 403 — аутентифицирован, но запрещено",
      "401 — для истёкших сессий, а 403 — для истёкших паролей",
      "403 всегда является ошибкой конфигурации сервера",
      "Оба кода означают одно и то же и взаимозаменяемы"
    ],
    "correctIndex": 0,
    "explanation": "401 сигнализирует, что клиент не аутентифицировался, поэтому нужны учётные данные. 403 означает, что личность известна, но ресурс по-прежнему недоступен.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Что меняет опция session: false у passport.authenticate?",
    "options": [
      "Отключает стратегию и всегда завершается неудачей",
      "Аутентифицирует без создания или использования сессии входа, что подходит API без состояния",
      "Принудительно перенаправляет после входа",
      "Сохраняет пароль в сессии"
    ],
    "correctIndex": 1,
    "explanation": "При session false Passport проверяет учётные данные только для этого запроса и не входит пользователю в сессию. API на токенах используют этот режим без состояния.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Почему стандартное MemoryStore непригодно для express-session в production?",
    "options": [
      "Для работы ему требуется TLS",
      "Оно хранит данные только в cookie",
      "Оно течёт памятью, теряет сессии при перезапуске и не может разделяться между экземплярами",
      "Оно не поддерживает подписанные cookie"
    ],
    "correctIndex": 2,
    "explanation": "Хранилище в памяти держит сессии в процессе, поэтому перезапуски их отбрасывают, а несколько экземпляров расходятся. Производственные приложения используют разделяемое хранилище, такое как Redis или хранилище на базе данных.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "deployment"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Что такое предварительный запрос CORS (preflight)?",
    "options": [
      "GET-запрос, отправляемый перед настоящим запросом для получения сессии",
      "Сервер, запрашивающий у браузера разрешение на ведение журнала",
      "Запрос, который клиент отправляет только после ответа 401",
      "Запрос OPTIONS, который браузер сначала отправляет с Access-Control-Request-Method, чтобы проверить разрешение"
    ],
    "correctIndex": 3,
    "explanation": "Для не простых запросов браузер сначала отправляет предварительный OPTIONS с описанием метода и заголовков. Только подходящий ответ с разрешением позволяет продолжить настоящий запрос.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Что контролирует referrerPolicy у helmet?",
    "options": [
      "Сколько информации Referer страницы отправляют другим origin",
      "Какие маршруты требуют проверки referrer",
      "Порядок выполнения middleware",
      "Сроки жизни сессионных cookie"
    ],
    "correctIndex": 0,
    "explanation": "Заголовок Referrer-Policy определяет, включается ли заголовок Referer в исходящие запросы и как именно. Строгие политики уменьшают утечку чувствительных путей URL третьим сторонам.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "По умолчанию по какому ключу express-rate-limit группирует клиентов?",
    "options": [
      "Только по строке user agent",
      "По IP-адресу клиента из req.ip",
      "По случайному идентификатору сессии",
      "По полному URL запроса"
    ],
    "correctIndex": 1,
    "explanation": "Стандартный генератор ключей группирует по IP, поэтому у каждого исходного адреса собственная квота. Пользовательские функции keyGenerator вместо этого могут ключовать по id пользователя или ключу API.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "request"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Какую атаку Content Security Policy в основном призвана смягчить?",
    "options": [
      "Перебор паролей",
      "Подмену DNS сервера",
      "Межсайтовый скриптинг через внедрённые скрипты",
      "Атаки медленных заголовков запроса"
    ],
    "correctIndex": 2,
    "explanation": "CSP ограничивает, какие origins скриптов, стилей и ресурсов страница может загружать или выполнять. Это ограничивает воздействие внедрённой разметки, пытающейся запустить скрипты злоумышленника.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "helmet"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Если у смонтированного подприложения нет собственного middleware обработки ошибок, куда уходит ошибка из его маршрута?",
    "options": [
      "Она проглатывается, и запрос зависает",
      "Она всегда роняет родительский процесс",
      "Она автоматически преобразуется в 404",
      "Она распространяется наружу в middleware обработки ошибок родительского приложения"
    ],
    "correctIndex": 3,
    "explanation": "Смонтированное приложение участвует в родительской цепочке middleware, поэтому необработанная ошибка, вызывающая next(err), выходит из подприложения. Затем может ответить родительское middleware обработки ошибок, зарегистрированное после монтирования.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "error-handling"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Роутер смонтирован в /api, а внутри него подроутер в /v1. Каков req.baseUrl в самом внутреннем обработчике?",
    "options": [
      "/api/v1, накапливающий каждый префикс монтирования",
      "Только /v1, самое внутреннее монтирование",
      "Весь исходный URL включая маршрут",
      "Всегда пустая строка внутри роутеров"
    ],
    "correctIndex": 0,
    "explanation": "baseUrl накапливает совпавший путь монтирования на каждом уровне вложенности. Вложенные монтирования поэтому дают объединённый префикс до текущего роутера.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "mounting",
      "router",
      "request"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "В Express 4 и 5 одинаково нужно ли синхронный бросок внутри обычного (не async) обработчика оборачивать вручную, чтобы достичь middleware обработки ошибок?",
    "options": [
      "Да, Express никогда не ловит синхронные броски",
      "Нет, фреймворк сам ловит синхронные броски; обёртки нужны только для отклонений промисов в Express 4",
      "Только если обработчик зарегистрирован через app.use",
      "Только в производственном режиме"
    ],
    "correctIndex": 1,
    "explanation": "Express всегда ловил синхронные исключения, выбрасываемые обработчиками, и пересылал их middleware обработки ошибок. Ручной перехват нужен для асинхронных сбоев, которые Express 4 не мог видеть.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Когда читаемый поток перенаправляется (pipe) в res, что завершает ответ?",
    "options": [
      "Всегда требуется ручной вызов res.end",
      "Завершение парсера JSON тела",
      "Нормальное окончание исходного потока, которое завершает целевой ответ",
      "Тайм-аут после последнего чанка"
    ],
    "correctIndex": 2,
    "explanation": "pipe по умолчанию завершает целевой записываемый поток, когда источник завершается. Перенаправление потока чтения файла в res поэтому передаёт файл потоком и автоматически завершает ответ.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Почему trust proxy true опасно, когда порт Express напрямую доступен из интернета?",
    "options": [
      "Оно полностью отключает HTTPS",
      "Оно делает маршрутизацию чувствительной к регистру",
      "Оно разбирает JSON-тела дважды",
      "Клиенты могут подделывать значения X-Forwarded-For и подменять свой видимый IP и протокол"
    ],
    "correctIndex": 3,
    "explanation": "При включённом trust proxy Express верит пересылаемым заголовкам от любого собеседника. Прямо экспонированные приложения должны доверять только конкретным адресам прокси, чтобы клиенты не могли подделать свой origin.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Почему сессии в памяти ломаются, когда сервер Express работает как несколько кластерных воркеров?",
    "options": [
      "Каждый воркер держит собственную копию сессии, поэтому запросы, сбалансированные в другое место, теряют состояние входа",
      "Воркеры не могут разделять один слушающий порт",
      "Сессиям нужен один движок представлений",
      "Кластеризация отключает cookie в воркерах"
    ],
    "correctIndex": 0,
    "explanation": "Кластерные воркеры — отдельные процессы с отдельными кучами. Сессия, созданная в одном воркере, невидима другому, поэтому требуется разделяемое внешнее хранилище сессий.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "sessions"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Какой сигнал оркестраторы обычно отправляют первым при остановке контейнера, который слушает обработчик корректного завершения?",
    "options": [
      "SIGKILL, который нельзя обработать",
      "SIGTERM, а затем SIGKILL после льготного периода, если процесс задерживается",
      "Только SIGHUP",
      "SIGPIPE"
    ],
    "correctIndex": 1,
    "explanation": "Платформы отправляют SIGTERM, чтобы попросить упорядоченную остановку, и после тайм-аута эскалируют к SIGKILL. Обработка SIGTERM позволяет серверу закрыть слушатели и завершить текущую работу.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Что флаг генератора --view=pug устраивает в только что созданном приложении?",
    "options": [
      "Устанавливает Pug и отключает маршрутизацию",
      "Удаляет папку public",
      "Создаёт шаблоны Pug и перечисляет pug как зависимость сгенерированного приложения",
      "Запускает сервер разработки Pug"
    ],
    "correctIndex": 2,
    "explanation": "Флаг представления выбирает движок шаблонов во время генерации. Pug — стандарт генератора, и его пакет плюс представления записываются в каркас.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Как supertest поддерживает асинхронный тестовый код без колбэков?",
    "options": [
      "Требует работающий внешний сервер",
      "Поддерживает только синхронные утверждения",
      "Запускает браузер на каждый тест",
      "Его объект запроса является thenable, поэтому тесты могут напрямую await-ить ответ"
    ],
    "correctIndex": 3,
    "explanation": "Цепочка supertest реализует then, делая её ожидаемой (awaitable) в async-тестах. Утверждения в expect по-прежнему выполняются, а сбои отклоняют ожидаемый промис.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "async-handlers"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Для горизонтального масштабирования приложения Express что должно выехать из памяти процесса?",
    "options": [
      "Данные сессии и загруженные файлы в разделяемое хранилище и объектное хранилище",
      "Определения маршрутов",
      "Шаблоны",
      "Зависимости пакета"
    ],
    "correctIndex": 0,
    "explanation": "Взаимозаменяемые экземпляры не могут полагаться на память отдельного процесса для состояния. Сессии идут в разделяемое хранилище, а загрузки — в разделяемое хранилище, чтобы любой экземпляр мог обслужить любой запрос.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "sessions"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Для чего используется опция skip у morgan?",
    "options": [
      "Пропускать выполнение middleware при ошибках",
      "Условно опускать строку журнала, например из-за шума проверок здоровья",
      "Пропускать аутентификацию на маршруте",
      "Пропускать парсер JSON-тела"
    ],
    "correctIndex": 1,
    "explanation": "Функция skip получает req и res и может подавлять ведение журнала по запросу. Команды часто используют её, чтобы частые пробы проверки здоровья не попадали в журналы доступа.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Почему обработчикам запросов следует избегать долгой синхронной работы на CPU или блокирующих файловых API?",
    "options": [
      "Они заставляют Express использовать только HTTP/2",
      "Они отключают кэш представлений",
      "Они блокируют цикл событий, останавливая каждый другой запрос на процессе",
      "Они требуют дополнительной регистрации маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Node выполняет обработчики в одном потоке цикла событий на процесс. Блокирующий вызов замораживает все одновременные запросы до своего возврата, поэтому тяжёлая работа принадлежит воркерам или асинхронным API.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Для Request<Params, ResBody, ReqBody> в TypeScript что описывает третье обобщение?",
    "options": [
      "Форму строки запроса",
      "Тип объекта сессии",
      "Объединение HTTP-методов",
      "Тип тела запроса"
    ],
    "correctIndex": 3,
    "explanation": "Обобщения Request упорядочены как Params, ResBody, ReqBody и Query. Третий аргумент поэтому типизирует req.body для обработчиков, чьи тела нужно проверять.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Какую форму ETag Express генерирует для ответов по умолчанию?",
    "options": [
      "Слабый валидатор ETag",
      "Никакого ETag, если явно не включён",
      "Сильный ETag, производный от хэша тела",
      "Текущую метку времени в качестве валидатора"
    ],
    "correctIndex": 0,
    "explanation": "Настройка etag по умолчанию равна weak, поэтому res.send генерирует слабый валидатор для тела. Условные запросы с этим значением могут получить ответ 304, когда данные свежи.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Что даёт передача массива обработчиков в app.get(path, [fn1, fn2])?",
    "options": [
      "Параллельное выполнение всех обработчиков",
      "Цепочку, выполняемую по порядку, каждый вызывает next, чтобы достичь следующего, или завершает ответом",
      "Сохраняется только последний обработчик",
      "Ошибку во время регистрации"
    ],
    "correctIndex": 1,
    "explanation": "Массивы обработчиков расплющиваются в стек маршрута для этого пути. Каждая функция должна вызвать next, чтобы передать управление дальше, или отправить ответ, чтобы остановить цепочку.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Чем middleware уровня приложения и уровня роутера различаются в Express?",
    "options": [
      "Middleware роутера не может вызывать next",
      "Middleware приложения выполняется только для POST",
      "Они используют один механизм, но middleware роутера ограничено стеком этого роутера и его путём монтирования",
      "Middleware роутера сначала требует аутентификации"
    ],
    "correctIndex": 2,
    "explanation": "Оба — обычные функции middleware. Регистрация на уровне роутера ограничивает выполнение запросами, входящими в этот роутер, а middleware уровня приложения применяется с точки регистрации в приложении.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "router"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Что сообщает req.fresh для условного запроса?",
    "options": [
      "Была ли сессия только что создана",
      "Прошло ли тело валидацию",
      "Прошёл ли клиент ограничение скорости",
      "Означают ли валидаторы в запросе, что кэшированный ответ по-прежнему свеж"
    ],
    "correctIndex": 3,
    "explanation": "req.fresh сравнивает If-None-Match и If-Modified-Since с уже установленными валидаторами ответа. Обработчики могут использовать его, чтобы отвечать 304 вместо повторной отправки тела.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Чем res.append отличается от res.set для такого заголовка, как Link?",
    "options": [
      "append добавляет значение, сохраняя более ранние значения того же заголовка",
      "append можно использовать только до запуска express()",
      "set ограничен только Content-Type",
      "append удаляет заголовок после его установки"
    ],
    "correctIndex": 0,
    "explanation": "append добавляет к существующим значениям заголовка вместо их замены, что подходит многозначным заголовкам, таким как Link или Set-Cookie. set перезаписывает предыдущее значение.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Где применяется middleware обработки ошибок, зарегистрированное на Router?",
    "options": [
      "На каждый маршрут во всём родительском приложении",
      "Только на запросы, проходящие через этот роутер после его точки регистрации",
      "Только на маршруты, зарегистрированные раньше него на том же роутере с GET",
      "Оно автоматически повышается до уровня приложения"
    ],
    "correctIndex": 1,
    "explanation": "Middleware обработки ошибок роутера живёт в стеке роутера, поэтому оно видит ошибки маршрутов этого роутера, достигнутых через его монтирование. Маршруты родительского приложения вне роутера не затрагиваются.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "router",
      "error-handling"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Какие свойства ошибки смотрит стандартный обработчик Express, чтобы выбрать статус?",
    "options": [
      "Только err.code и err.message",
      "Только err.stack",
      "err.status или err.statusCode, когда они являются допустимыми HTTP-кодами",
      "err.name, отображаемый через фиксированную таблицу"
    ],
    "correctIndex": 2,
    "explanation": "Финальный обработчик выводит статус ответа из err.status или err.statusCode с откатом к 500. Установка любого из этих свойств позволяет ошибкам нести намеренные HTTP-статусы.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Что делает опция dotfiles у serve-static, заданная в deny, для /.git/config?",
    "options": [
      "Обслуживает файл как обычно",
      "Проходит дальше к следующему middleware",
      "Перенаправляет на индекс каталога",
      "Отвечает 403 вместо обслуживания или пропуска"
    ],
    "correctIndex": 3,
    "explanation": "Настройка deny активно запрещает dotfiles ответом 403. Ignore вместо этого безмолвно пропускает дальше, поэтому deny подходит для защиты чувствительных папок.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Для RegExp-маршрута вроде app.get(/\\/ab(cd)?e/, handler) где появляются захваченные группы?",
    "options": [
      "Как пронумерованные записи в req.params, например req.params[0]",
      "Только в req.query",
      "Отбрасываются, RegExp-маршруты ничего не захватывают",
      "В заголовке с именем X-Capture"
    ],
    "correctIndex": 0,
    "explanation": "Express предоставляет группы захвата RegExp через числовые ключи req.params. Первая группа доступна как req.params[0] внутри обработчика.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Какое значение получает флаг запроса в /search?flag в req.query?",
    "options": [
      "Строку \"flag\"",
      "Пустую строку, поскольку после ключа нет значения",
      "Булево true",
      "undefined, ключ отбрасывается"
    ],
    "correctIndex": 1,
    "explanation": "Ключ запроса, записанный без знака равенства, разбирается в пустую строку значения. Обработчики могут обнаружить его присутствие, проверив, существует ли ключ в req.query.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Что принимает опция type у парсера тела, чтобы решить, какие запросы разбирать?",
    "options": [
      "Только номер порта",
      "Имя движка представлений",
      "Строку, массив типов содержимого или функцию(req), возвращающую, разбирать ли",
      "Секрет сессии"
    ],
    "correctIndex": 2,
    "explanation": "Опция type выбирает запросы по Content-Type или через функцию-предикат. Это позволяет одному парсеру обрабатывать пользовательские медиа-типы без отдельного стека middleware.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Для чего нужна опция verify у express.json()?",
    "options": [
      "Проверять пароли пользователей перед разбором",
      "Проверять версии движков представлений",
      "Проверять подписи сессий",
      "Осматривать или отклонять необработанные байты тела перед их разбором"
    ],
    "correctIndex": 3,
    "explanation": "verify получает необработанный буфер и кодировку до разбора, поэтому обработчики могут захватить сырые байты для проверок подписи или рано отклонить подозрительные полезные грузы.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "При расширенном разборе urlencoded какой ключ получается из имени поля a.b?",
    "options": [
      "Плоский ключ \"a.b\", потому что точки по умолчанию не являются синтаксисом вложенности",
      "Вложенный объект a внутри b",
      "Массив с именем a",
      "Ключ отклоняется как недопустимый"
    ],
    "correctIndex": 0,
    "explanation": "qs строит вложенность из синтаксиса скобок, а не точек, если не включён allowDots. Поэтому поле с именем a.b остаётся одним плоским ключом в req.body.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Что идёт не так, когда загрузка превышает настройку multer limits fileSize, и никакая обработка ошибок её не ловит?",
    "options": [
      "Файл безмолвно обрезается",
      "MulterError LIMIT_FILE_SIZE передаётся в middleware обработки ошибок или стандартный обработчик",
      "Express автоматически сжимает файл",
      "Запрос повторяется с большим лимитом"
    ],
    "correctIndex": 1,
    "explanation": "Превышение лимитов заставляет multer передать дальше ошибку с кодом. Без обработчика ошибок стандартный ответ заменяет дружелюбный отказ, который намеревался маршрут.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Что делает bail() в цепочке express-validator?",
    "options": [
      "Пропускает весь маршрут",
      "Останавливает валидацию всех оставшихся полей",
      "Завершает цепочку при первой неудаче вместо сбора последующих ошибок для этого поля",
      "Автоматически санитизирует проходящие значения"
    ],
    "correctIndex": 2,
    "explanation": "Без bail цепочка продолжает выполняться и накапливать ошибки. С bail первая неудача завершает эту цепочку, что избегает каскадных сообщений об одном плохом поле.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Когда браузер удерживает cookie с sameSite lax?",
    "options": [
      "На каждый HTTPS-запрос",
      "Когда значение содержит пробелы",
      "Когда его читает JavaScript",
      "На межсайтовых POST-запросах, хотя переходы верхнего уровня GET по-прежнему его отправляют"
    ],
    "correctIndex": 3,
    "explanation": "Lax отправляет cookie на внутрисайтовых запросах и межсайтовых GET-навигациях верхнего уровня, но не на межсайтовых POST. Это смягчает CSRF, сохраняя обычный вход по ссылкам.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Что происходит, когда res.render получает явное расширение, такое как page.ejs?",
    "options": [
      "Разрешает именно этот файл, используя движок, зарегистрированный для .ejs",
      "Express всё равно дописывает расширение по умолчанию",
      "Игнорирует каталог представлений",
      "Всегда выбрасывает ошибку конфигурации"
    ],
    "correctIndex": 0,
    "explanation": "Явное расширение напрямую выбирает совпадающий движок вместо дописывания расширения view engine. Затем файл разрешается внутри каталога представлений точно под этим именем.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "При включённом кэшировании представлений как часто движок шаблонов вызывается для одного и того же файла?",
    "options": [
      "На каждый запрос, кэширование влияет только на сам Express",
      "Один раз на файл до перезапуска процесса, после чего скомпилированный вывод повторно используется",
      "Только в режиме разработки",
      "Дважды на рендер в качестве проверки безопасности"
    ],
    "correctIndex": 1,
    "explanation": "Кэширование представлений хранит скомпилированную функцию шаблона с ключом по разрешённому файлу. Последующие рендеры повторно используют её без перечитывания или перекомпиляции, поэтому правки шаблонов требуют перезапуска при включённом кэшировании.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "performance"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "В каком порядке приоритета res.render объединяет значения шаблона?",
    "options": [
      "Только app.locals, опции рендера игнорируются",
      "Сначала опции рендера, затем app.locals, затем res.locals",
      "Выигрывают опции рендера, затем res.locals, затем app.locals",
      "Все три должны быть идентичны, иначе рендер не проходит"
    ],
    "correctIndex": 2,
    "explanation": "Express объединяет app.locals, затем res.locals, затем объект опций рендера, при этом более поздние источники выигрывают по ключу. Опция отдельного рендера поэтому переопределяет значения по умолчанию запроса и приложения.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Что делает опция redirect у serve-static (по умолчанию true) для запроса каталога без конечного слэша?",
    "options": [
      "Обслуживает листинг каталога встроенно",
      "Удаляет индексный файл",
      "Проходит дальше к маршрутам",
      "Перенаправляет на тот же путь с добавленным конечным слэшем"
    ],
    "correctIndex": 3,
    "explanation": "Перенаправление на URL, заканчивающийся слэшем, позволяет относительным ссылкам внутри каталога разрешаться корректно. Отключение его оставляет запрос на пути без слэша для последующей обработки.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Почему неудавшийся вход должен возвращать одно общее сообщение и для неизвестного пользователя, и для неверного пароля?",
    "options": [
      "Чтобы не раскрывать, существует ли учётная запись",
      "Чтобы перебор паролей происходил быстрее",
      "Потому что разные сообщения ломают сессии",
      "Потому что хэши паролей нельзя сравнивать"
    ],
    "correctIndex": 0,
    "explanation": "Разные сообщения позволяют злоумышленникам перечислять действительные имена пользователей до подбора паролей. Единый ответ о недопустимых учётных данных убирает этот оракул.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Что даёт передача пользовательского колбэка в passport.authenticate?",
    "options": [
      "Прямое хранение паролей",
      "Обработку успеха, неудачи и ошибок в коде маршрута, например для API на токенах",
      "Автоматический рендер представлений",
      "Обход каждой стратегии"
    ],
    "correctIndex": 1,
    "explanation": "Форма с колбэком даёт маршруту err, user и info напрямую вместо стандартного поведения перенаправления или 401. Обработчики API используют её, чтобы выдавать токены или пользовательские тела ошибок.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Чего достигает req.session.touch()?",
    "options": [
      "Сразу уничтожает сессию",
      "Ротирует секрет сессии",
      "Обновляет срок хранения сохранённой сессии без изменения её данных",
      "Копирует сессию в cookie"
    ],
    "correctIndex": 2,
    "explanation": "touch помечает сессию как активную, чтобы её запись в хранилище продлила срок действия. При отключённом resave это сохраняет неактивных, но присутствующих пользователей вошедшими без переписывания данных.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Что делает возможной опция exposedHeaders у cors?",
    "options": [
      "Отправку cookie между origin",
      "Разрешение каждого origin",
      "Пропуск проверок preflight",
      "Позволяет JavaScript браузера читать пользовательские заголовки ответа, такие как Link или total-count"
    ],
    "correctIndex": 3,
    "explanation": "Межсайтовые скрипты по умолчанию могут читать только заголовки, безопасные для CORS. exposedHeaders разрешает дополнительные заголовки ответа через Access-Control-Expose-Headers.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Что делает helmet hsts там, где его уважают браузеры?",
    "options": [
      "Сообщает браузерам обращаться к сайту по HTTPS в течение настроенного периода",
      "Хеширует сессионные cookie",
      "Ограничивает попытки входа по скорости",
      "Отключает HTTP keep-alive"
    ],
    "correctIndex": 0,
    "explanation": "Strict-Transport-Security инструктирует браузеры обновлять будущие визиты до HTTPS на max-age секунд. Это предотвращает перехват с понижением после первого безопасного визита.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "За обратным прокси без заданного trust proxy как формируются корзины ограничения скорости?",
    "options": [
      "Одна корзина на user agent",
      "Каждый клиент разделяет корзину IP прокси, поэтому один тяжёлый клиент может исчерпать квоту для всех",
      "Корзины корректно ключуются по сессионному cookie",
      "Ограничение скорости автоматически отключается"
    ],
    "correctIndex": 1,
    "explanation": "Без доверия прокси req.ip — это адрес прокси, который видит сервер. Все проксируемые клиенты затем разделяют одну корзину, если не настроены ключи или trust proxy.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "rate-limiting",
      "proxy"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Где следует хранить загрузки пользователей, чтобы вредоносный файл не мог быть выполнен веб-сервером?",
    "options": [
      "Внутри папки представлений",
      "В res.locals запроса",
      "Вне корня веба, с принуждением лимитов размера и типа",
      "В той же папке, что и обработчики маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Хранение загрузок вне обслуживаемого дерева и проверка типа и размера не дают загруженному содержимому быть достигнутым или выполненным как код. Приложение явно возвращает проверенные файлы потоком.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "file-upload"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Какое утверждение о смонтированном подприложении истинно?",
    "options": [
      "Подприложения не могут определять собственные маршруты",
      "Монтирование подприложения занимает второй порт",
      "У подприложений нет поддержки middleware",
      "Подприложение — это полноценное приложение Express, которое также может слушать автономно, а также монтироваться"
    ],
    "correctIndex": 3,
    "explanation": "express() создаёт приложение того же вида, независимо от того, смонтировано оно в итоге или слушает. Поэтому экземпляр можно монтировать в родителя при разработке и запускать автономно в собственном развёртывании.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Помимо строк, какое значение может принимать app.use в качестве пути монтирования?",
    "options": [
      "Регулярное выражение, сопоставляемое с путём запроса",
      "Номер порта",
      "Промис, разрешающийся в путь",
      "Buffer байтов пути"
    ],
    "correctIndex": 0,
    "explanation": "Пути монтирования могут быть строками, массивами строк или регулярными выражениями. Монтирование RegExp позволяет middleware выполняться для путей, совпадающих с шаблоном, а не с фиксированным префиксом.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "В Express 5 какие сбои обработчика достигают middleware обработки ошибок без ручных вызовов next(err)?",
    "options": [
      "Только ошибки подключения к базе данных",
      "И синхронные броски, и отклонённые промисы от async-обработчиков",
      "Только ошибки со свойством status",
      "Сбои после уже выполненного вызова res.send"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 единообразно трактует синхронный бросок и отклонённый возвращаемый промис, пересылая их middleware обработки ошибок. Express 4 нуждался в ручном перехвате только для случая с промисом.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Что GET /f отправляет, когда потоковый файл отсутствует?\n\n```\napp.get(\"/f\", (req, res) => {\n  const stream = fs.createReadStream(\"no.txt\");\n  stream.on(\"error\", () => res.status(500).send(\"read fail\"));\n  stream.pipe(res);\n});\n```",
    "options": [
      "Пустой ответ 200",
      "Зависшее соединение без ответа",
      "500 с телом read fail от обработчика ошибки потока",
      "404 от статического middleware"
    ],
    "correctIndex": 2,
    "explanation": "Поток чтения испускает событие error, которое pipe не пересылает. Зарегистрированный обработчик отвечает 500 до записи каких-либо байтов файла в ответ.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Каков req.ip, когда прямой собеседник — loopback, а пересылаемый клиент публичный?\n\n```\napp.set(\"trust proxy\", \"loopback\");\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n// X-Forwarded-For: 203.0.113.9, peer 127.0.0.1\n```",
    "options": [
      "127.0.0.1, прямой собеседник",
      "Пустая строка",
      "Само имя loopback",
      "203.0.113.9, потому что loopback-собеседнику доверяют сообщать его"
    ],
    "correctIndex": 3,
    "explanation": "Доверие loopback позволяет Express пройти мимо локального адреса прокси в цепочке пересылки. Первый недоверенный адрес, публичный клиент, становится req.ip.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Что делает основной процесс, когда воркер завершается в этой настройке?\n\n```\nif (cluster.isPrimary) {\n  cluster.fork();\n  cluster.on(\"exit\", () => cluster.fork());\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "Порождает заменяющего воркера, чтобы продолжать обслуживание",
      "Завершается вместе с воркером",
      "Ждёт завершения обоих воркеров",
      "Перезапускает всю машину"
    ],
    "correctIndex": 0,
    "explanation": "Слушатель exit выполняется в основном процессе, когда умирает любой воркер. Повторное порождение заменяет его, восстанавливая число воркеров без перезапуска выживших воркеров.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Что GET /health отвечает после начала отвода при SIGTERM?\n\n```\nlet ready = true;\nprocess.on(\"SIGTERM\", () => { ready = false; server.close(); });\napp.get(\"/health\", (req, res) => res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));\n```",
    "options": [
      "200 ok, потому что проверки здоровья игнорируют готовность",
      "503 draining, чтобы балансировщики перестали направлять новый трафик",
      "Перенаправление на /",
      "Отказ в соединении от самого Express без выполнения обработчика"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик сигнала переворачивает ready до закрытия слушателя. Запросы здоровья во время отвода поэтому получают 503, сигнализируя балансировщикам перестать посылать новую работу.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Что обслуживается в / свежесгенерированным приложением после npm start?\n\n```\n// generated routes/index.js\nrouter.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Express\" });\n});\n```",
    "options": [
      "404, потому что сгенерированные приложения не поставляют маршруты",
      "Только слово Express обычным текстом",
      "Сгенерированный шаблон index, отрендеренный с title Express",
      "JSON-объект { \"title\": \"Express\" }"
    ],
    "correctIndex": 2,
    "explanation": "Каркас регистрирует роутер index, чей GET-обработчик рендерит представление index. Запуск через bin/www поэтому обслуживает сгенерированную главную страницу в корне.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Какой исход имеет этот случай supertest, когда определён только GET /?\n\n```\ntest(\"missing gives 404\", async () => {\n  await request(app).get(\"/missing\").expect(404);\n});\n```",
    "options": [
      "Он падает, потому что app никогда не слушал",
      "Он уходит в тайм-аут, ожидая порт",
      "Он отправляет 500 от стандартного обработчика",
      "Он проходит, потому что никакой маршрут не совпадает с /missing"
    ],
    "correctIndex": 3,
    "explanation": "supertest предоставляет собственный эфемерный транспорт для экспортированного приложения. Несовпавший путь даёт 404, ровно как требует ожидание.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "routing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Что меняется для второго рендера, когда NODE_ENV=production задан перед запуском?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "Скомпилированные шаблоны кэшируются, поэтому последующие рендеры повторно используют первую компиляцию",
      "Шаблоны рендерятся как обычный текст",
      "Каталог представлений становится ./templates",
      "Рендер отключается в production"
    ],
    "correctIndex": 0,
    "explanation": "Производственный режим по умолчанию включает кэш представлений. Первый рендер компилирует index.pug, а последующие запросы повторно используют скомпилированную функцию до перезапуска.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "views"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Что появляется в терминале на каждый запрос при таком журнале?\n\n```\napp.use(morgan(\"dev\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Полные заголовки запроса и ответа",
      "Цветная строка с методом, путём, статусом и временем ответа",
      "Ничего, формат dev молчит",
      "Только ошибки выше статуса 500"
    ],
    "correctIndex": 1,
    "explanation": "Формат dev печатает компактную цветную строку на запрос, окрашивая по классу статуса на поддерживающих терминалах. Он нацелен на локальную разработку, а не на производственную агрегацию.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Что получает повторный GET /x с возвращённым сильным ETag?\n\n```\napp.set(\"etag\", \"strong\");\napp.get(\"/x\", (req, res) => res.send(\"hi\"));\n// request sends If-None-Match with the strong ETag from the first response\n```",
    "options": [
      "200 с телом hi снова",
      "404, потому что ETag мгновенно истекают",
      "304 Not Modified без тела",
      "500 от генерации ETag"
    ],
    "correctIndex": 2,
    "explanation": "Сильный ETag, точно совпадающий с If-None-Match, сообщает Express, что кэшированное тело актуально. Он отвечает 304, чтобы клиент повторно использовал свою копию вместо повторной загрузки hi.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "performance",
      "response"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Каков тип req.query.q в этом обработчике?\n\n```\nimport type { RequestHandler } from \"express\";\nconst handler: RequestHandler<{}, {}, {}, { q: string }> = (req, res) => {\n  res.send(req.query.q);\n};\n```",
    "options": [
      "unknown во время компиляции",
      "string[] всегда",
      "number, приведённый обобщением",
      "string, из объявленной формы запроса"
    ],
    "correctIndex": 3,
    "explanation": "Четвёртое обобщение RequestHandler типизирует объект запроса. При объявленном { q: string } req.query.q является строкой для компилятора.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "query"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Что получает условный повторный запрос, когда etags отключены?\n\n```\napp.disable(\"etag\");\napp.get(\"/x\", (req, res) => res.send(\"hi\"));\n// repeat request sends If-None-Match: \"abc\"\n```",
    "options": [
      "200 с полным телом hi, поскольку никакой ETag не генерируется для совпадения",
      "304, потому что отключение etag форсирует успешную ревалидацию",
      "404 от помощника send",
      "Сильный ETag всё равно по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "Отключение настройки etag останавливает генерацию Express валидаторов для ответов send. Без текущего ETag для сравнения условный запрос получает полное тело 200.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Что отвечает на GET /users/ при включённой строгой маршрутизации?\n\n```\napp.set(\"strict routing\", true);\napp.get(\"/users\", (req, res) => res.send(\"list\"));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "list, конечный слэш по-прежнему игнорируется",
      "Пользовательский 404, потому что /users/ отличается от /users при строгой маршрутизации",
      "Перенаправление на /users",
      "500 от конечного слэша"
    ],
    "correctIndex": 1,
    "explanation": "Строгая маршрутизация делает конечный слэш значимым. Путь /users/ больше не совпадает с маршрутом /users и проходит дальше к обработчику 404.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Что GET /a отправляет здесь?\n\n```\napp.get(\"/a\", (req, res, next) => next(\"route\"), (req, res) => res.send(\"first\"));\napp.get(\"/a\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "first, от пропущенного соседнего обработчика",
      "Ничего, next(\"route\") завершает запрос",
      "second, от следующего совпадающего маршрута",
      "Ответ с ошибкой 500"
    ],
    "correctIndex": 2,
    "explanation": "next(\"route\") пропускает оставшиеся обработчики, прикреплённые к текущему маршруту. Затем Express продолжает совпадение и достигает второго обработчика GET /a.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Что отправляется для запроса с Accept: text/html и этим обработчиком?\n\n```\napp.get(\"/negotiate\", (req, res) => {\n  res.send(req.accepts([\"json\", \"html\"]) || \"none\");\n});\n```",
    "options": [
      "json, первый перечисленный тип",
      "application/json, первый перечисленный тип",
      "none",
      "html, тип, совпадающий с заголовком Accept"
    ],
    "correctIndex": 3,
    "explanation": "req.accepts проверяет предлагаемые типы по заголовку Accept и возвращает совпадающий. text/html совпадает с предложенной записью html, поэтому отправляется html.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Какая ветвь выполняется для запроса с Accept: application/json?\n\n```\napp.get(\"/doc\", (req, res) => {\n  res.format({\n    \"text/plain\": () => res.send(\"plain\"),\n    \"application/json\": () => res.json({ ok: true })\n  });\n});\n```",
    "options": [
      "Ветвь application/json, отправляющая {\"ok\":true}",
      "Ветвь text/plain по умолчанию",
      "Ответ 406, format никогда не совпадает",
      "Обе ветви в порядке регистрации"
    ],
    "correctIndex": 0,
    "explanation": "res.format выполняет согласование содержимого по предоставленным ключам и вызывает совпадающий колбэк. Accept application/json поэтому один раз запускает JSON-ветвь.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Что GET /api/v1/x отправляет из самого внутреннего роутера?\n\n```\nconst inner = express.Router();\ninner.get(\"/x\", (req, res) => res.send(req.baseUrl));\nconst outer = express.Router();\nouter.use(\"/v1\", inner);\napp.use(\"/api\", outer);\n```",
    "options": [
      "Только /v1, от самого внутреннего монтирования",
      "/api/v1, накопленный из обоих монтирований",
      "Полный путь /api/v1/x",
      "Пустая строка"
    ],
    "correctIndex": 1,
    "explanation": "baseUrl накапливает каждый префикс монтирования по мере спуска управления через вложенные роутеры. Внутри внутреннего обработчика он поэтому равен /api/v1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Что GET /a отправляет, когда обработчик ошибок восстанавливается голым next()?\n\n```\napp.get(\"/a\", (req, res, next) => next(new Error(\"x\")));\napp.use((err, req, res, next) => next());\napp.use((req, res) => res.send(\"resumed\"));\n```",
    "options": [
      "500 с телом x",
      "Ничего, голый next() в обработчике ошибок зависает",
      "resumed, от обычного middleware после обработчика ошибок",
      "custom из тела обработчика ошибок"
    ],
    "correctIndex": 2,
    "explanation": "Вызов next() без аргумента сбрасывает состояние ошибки и возобновляет обычные слои после обработчика. Следующее обычное middleware затем отправляет resumed.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Что отвечает на GET /.hidden.txt при запрещённых dotfiles?\n\n```\napp.use(express.static(\"public\", { dotfiles: \"deny\" }));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "Содержимое файла из public",
      "nf от запасного обработчика",
      "Перенаправление на /",
      "403 от serve-static"
    ],
    "correctIndex": 3,
    "explanation": "Настройка deny заставляет serve-static прямо отказывать в dotfiles статусом 403. Последующий запасной обработчик для этого пути никогда не достигается.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Что отправляется для GET /w/abc при таком колбэке param?\n\n```\napp.param(\"word\", (req, res, next, val) => {\n  req.checkedWord = val.toUpperCase();\n  next();\n});\napp.get(\"/w/:word\", (req, res) => res.send(req.checkedWord));\n```",
    "options": [
      "ABC, переведённый в верхний регистр колбэком param перед обработчиком",
      "abc, колбэки param не могут изменять данные",
      "500, потому что app.param выполняется после обработчиков",
      "undefined, колбэк выполняется только для POST"
    ],
    "correctIndex": 0,
    "explanation": "Колбэки param выполняются при совпадении маршрута, перед обработчиком, с захваченной строкой в val. Сохранение значения в верхнем регистре позволяет обработчику отправить ABC.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "params",
      "app"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Какой JSON отправляется для GET /s?a[b]=1 при простом парсере запроса?\n\n```\napp.set(\"query parser\", \"simple\");\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "{\"a\":{\"b\":\"1\"}}, вложенный разбором скобок",
      "{\"a[b]\":\"1\"}, сохранённый как плоский ключ",
      "Пустой объект, потому что простой разбор не проходит",
      "{\"b\":\"1\"} с отброшенным префиксом"
    ],
    "correctIndex": 1,
    "explanation": "Простой парсер использует плоскую семантику querystring, поэтому скобки не несут вложенного значения. Весь текст a[b] остаётся ключом со значением 1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Каков req.body для POST text/csv при таком парсере?\n\n```\napp.use(express.text({ type: \"text/csv\" }));\napp.post(\"/csv\", (req, res) => res.send(String(req.body)));\n```",
    "options": [
      "{\"a\":\"b\"}, разобранный как JSON",
      "Пустой объект",
      "Исходный текст CSV в виде строки",
      "undefined, текстовый парсер не может выполняться"
    ],
    "correctIndex": 2,
    "explanation": "Опция type направляет запросы text/csv в текстовый парсер, который декодирует поток в строку. Обработчик поэтому получает полезный груз CSV без изменений.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Какую точную строку GET /raw-echo возвращает после POST с JSON с пробелами?\n\n```\napp.use(express.json({\n  verify: (req, res, buf) => { req.rawBody = buf.toString(); }\n}));\napp.post(\"/raw-echo\", (req, res) => res.send(req.rawBody));\n// body bytes: {  \"a\": 1 }\n```",
    "options": [
      "{\"a\":1}, повторно сериализованный без пробелов",
      "undefined, потому что verify выполняется слишком поздно",
      "Ошибка парсера, отправленная в middleware обработки ошибок",
      "Исходные байты {  \"a\": 1 } с сохранёнными пробелами"
    ],
    "correctIndex": 3,
    "explanation": "verify выполняется на нетронутом буфере до разбора JSON, поэтому rawBody сохраняет точные отправленные байты. Его эхо возвращает JSON с пробелами дословно.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Каков req.body.items для POST items[]=x&items[]=y при расширенном разборе?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body.items));\n```",
    "options": [
      "Массив [\"x\",\"y\"]",
      "Только строка y",
      "Объект {\"0\":\"x\",\"1\":\"y\"}",
      "undefined, пустые скобки недопустимы"
    ],
    "correctIndex": 0,
    "explanation": "qs при расширенном разборе трактует пустые скобки как синтаксис добавления в массив. Оба отправленных значения собираются в items в порядке отправки.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Что этот маршрут отвечает, когда три файла отправляются при лимите в два файла?\n\n```\nconst upload = multer({ dest: \"uploads/\", limits: { files: 2 } });\napp.post(\"/many\", upload.array(\"photos\"), (req, res) => res.send(\"ok\"));\napp.use((err, req, res, next) => res.status(400).send(err.code));\n```",
    "options": [
      "ok, лишние файлы безмолвно отбрасываются",
      "400 с LIMIT_FILE_COUNT от ошибки multer",
      "500 от непойманной ошибки токена",
      "201 created со всеми тремя файлами"
    ],
    "correctIndex": 1,
    "explanation": "Multer принуждает лимит files во время потоковой передачи и передаёт дальше закодированную MulterError. Middleware обработки ошибок поэтому отвечает 400 с LIMIT_FILE_COUNT в качестве тела.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Какой статус и тело получаются из POST /opt с пустым JSON-телом?\n\n```\napp.use(express.json());\napp.post(\"/opt\", body(\"q\").isLength({ min: 1 }).withMessage(\"q required\"), (req, res) => {\n  const errors = validationResult(req);\n  if (!errors.isEmpty()) return res.status(422).json({ msg: errors.array()[0].msg });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "200 ok, отсутствующие поля всегда проходят",
      "500 от validationResult",
      "422 с {\"msg\":\"q required\"}",
      "400 с пустым телом"
    ],
    "correctIndex": 2,
    "explanation": "Отсутствующий q не проходит проверку минимальной длины и записывает пользовательское сообщение. Обработчик видит непустой результат и отвечает 422 с этим сообщением.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Что document.cookie содержит после этого ответа на странице, которая его установила?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"pref\", \"dark\", { httpOnly: true });\n  res.send(\"ok\");\n});\n// page script then reads document.cookie\n```",
    "options": [
      "pref=dark включён, потому что cookie только что установлен",
      "Полный текст заголовка Set-Cookie",
      "Ошибка, выбрасываемая при чтении document.cookie",
      "Не включает pref=dark, потому что httpOnly скрывает его от JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "httpOnly-cookie браузер по-прежнему отправляет серверу, но клиентский JavaScript не может прочитать его через document.cookie. Скрипты страницы поэтому никогда не видят значение pref.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Что отвечает на GET /, когда файл представления не существует?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"missing\"));\napp.use((err, req, res, next) => res.status(500).send(\"render fail\"));\n```",
    "options": [
      "500 с телом render fail от обработчика ошибок",
      "200 с пустой страницей",
      "404 с телом render fail",
      "Стандартная страница ошибок Express со стеком"
    ],
    "correctIndex": 0,
    "explanation": "Неудачный поиск шаблона заставляет res.render передать ошибку дальше, как будто был вызван next(err). Middleware обработки ошибок, зарегистрированное после маршрута, получает её и отправляет ответ 500.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Что второй GET /count отправляет?\n\n```\napp.locals.count = 0;\napp.get(\"/count\", (req, res) => {\n  app.locals.count += 1;\n  res.send(String(app.locals.count));\n});\n```",
    "options": [
      "\"0\" на каждый запрос, потому что locals сбрасываются на запрос",
      "\"2\", потому что app.locals разделяется между запросами",
      "\"1\" также на второй запрос",
      "500, потому что app.locals только для чтения"
    ],
    "correctIndex": 1,
    "explanation": "app.locals — единственный объект, живущий на приложении, поэтому каждый обработчик мутирует один и тот же count. Первый запрос отправляет 1, а второй — 2.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Что отвечает на GET /, когда public/index.html существует, но опция index отключена?\n\n```\napp.use(express.static(\"public\", { index: false }));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "public/index.html, обслуженный serve-static",
      "Перенаправление на /index.html",
      "404 с телом nf от обработчика fallthrough",
      "403 от serve-static"
    ],
    "correctIndex": 2,
    "explanation": "Установка index в false останавливает поиск serve-static индексного файла каталога. Запрос проходит дальше к последующему обработчику, который отвечает 404.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Какой статус POST /admin получает от вошедшего редактора?\n\n```\napp.post(\"/admin\", (req, res) => {\n  if (!req.user) return res.status(401).send(\"login\");\n  if (req.user.role !== \"admin\") return res.status(403).send(\"forbidden\");\n  res.send(\"panel\");\n});\n// req.user is { role: \"editor\" }\n```",
    "options": [
      "200 с телом panel",
      "401 с телом login",
      "404, потому что /admin не настоящий ресурс",
      "403 с телом forbidden, потому что редактор аутентифицирован, но не авторизован"
    ],
    "correctIndex": 3,
    "explanation": "req.user присутствует, поэтому проверка аутентификации проходит. Затем проверка роли не проходит для редактора, и обработчик отвечает 403.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Что этот обработчик отправляет после действительных локальных учётных данных?\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", { session: false }), (req, res) => {\n  res.send(String(req.user.id));\n});\n// strategy calls done(null, { id: 8 })\n```",
    "options": [
      "\"8\" из req.user, установленного для этого запроса даже без сессии",
      "\"undefined\", потому что session false оставляет req.user пустым",
      "Перенаправление на /login",
      "401 с пустым телом"
    ],
    "correctIndex": 0,
    "explanation": "Успешная аутентификация заполняет req.user до запуска следующего обработчика, какую бы опцию сессии ни использовали. session false только пропускает сохранение сессии входа, поэтому id здесь по-прежнему доступен.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Что GET /out отправляет после уничтожения сессии?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/out\", (req, res) => {\n  req.session.destroy(() => res.send(req.session === undefined ? \"gone\" : \"present\"));\n});\n```",
    "options": [
      "\"present\", потому что destroy только очищает сохранённые данные",
      "\"gone\", потому что destroy снимает req.session",
      "500 от уничтожения неопределённой сессии",
      "Перенаправление 302, выданное express-session"
    ],
    "correctIndex": 1,
    "explanation": "req.session.destroy() удаляет сессию и снимает req.session с запроса. Внутри его колбэка сессия поэтому равна undefined, и обработчик отправляет gone.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Какие заголовки сопровождают простой GET с https://app.example?\n\n```\napp.use(cors({ origin: \"https://app.example\", credentials: true }));\napp.get(\"/me\", (req, res) => res.json({ ok: true }));\n// Origin: https://app.example\n```",
    "options": [
      "Access-Control-Allow-Origin: * вместе с разрешёнными учётными данными",
      "Никаких заголовков CORS, потому что credentials отключает cors middleware",
      "Access-Control-Allow-Origin: https://app.example и Access-Control-Allow-Credentials: true",
      "Только Access-Control-Allow-Methods, без заголовка origin"
    ],
    "correctIndex": 2,
    "explanation": "При настроенном конкретном origin cors возвращает этот origin вместо подстановочного знака. credentials true добавляет заголовок allow-credentials, который требуют браузерные запросы с учётными данными.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Какой заголовок GET / несёт при такой настройке?\n\n```\napp.use(helmet.frameguard({ action: \"deny\" }));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "X-Frame-Options: SAMEORIGIN",
      "Content-Security-Policy: frame-ancestors none",
      "X-Content-Type-Options: nosniff",
      "X-Frame-Options: DENY"
    ],
    "correctIndex": 3,
    "explanation": "helmet.frameguard — автономное middleware для защиты от кликджекинга, а действие deny запрещает фрейминг любым origin. Оно устанавливает X-Frame-Options в DENY в ответе.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Что запрос с x-api-key k2 получает после того, как k1 использовал квоту?\n\n```\nconst limiter = rateLimit({\n  windowMs: 60000,\n  max: 1,\n  keyGenerator: (req) => req.get(\"x-api-key\") || req.ip\n});\napp.use(limiter);\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n// k1 already made one successful request in this window\n```",
    "options": [
      "200 ok, потому что у k2 собственная корзина",
      "429, потому что max 1 глобален для всех ключей",
      "401, потому что ограничитель отклоняет ключи API",
      "500, потому что req.get нельзя использовать в keyGenerator"
    ],
    "correctIndex": 0,
    "explanation": "keyGenerator заменяет стандартный ключ на базе IP значением заголовка ключа API. Каждый отдельный ключ получает собственный счётчик, поэтому k2 не затронут уже сделанным запросом k1.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "middleware"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Куда GET /go?next=https://evil.example отправляет браузер?\n\n```\napp.get(\"/go\", (req, res) => {\n  const next = req.query.next || \"/\";\n  if (!next.startsWith(\"/\")) return res.redirect(\"/\");\n  res.redirect(next);\n});\n```",
    "options": [
      "На https://evil.example, потому что next учитывается как задан",
      "На \"/\", потому что абсолютные внешние цели откатываются к главной странице",
      "Нигде, он отвечает 500, потому что startsWith не работает на строке запроса",
      "На сам /go, вызывая цикл перенаправлений"
    ],
    "correctIndex": 1,
    "explanation": "Защита отклоняет любое значение next, не начинающееся со слэша, что блокирует абсолютные внешние URL. Такие запросы вместо этого перенаправляются на главную страницу.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "request"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Что отвечает на GET /admin/boom?\n\n```\nconst admin = express();\nadmin.get(\"/boom\", () => { throw new Error(\"x\"); });\napp.use(\"/admin\", admin);\napp.use((err, req, res, next) => res.status(500).send(\"parent-err\"));\n```",
    "options": [
      "500 с телом x от стандартного обработчика подприложения",
      "404 nf от fallthrough родителя",
      "500 с телом parent-err от родительского обработчика ошибок",
      "200 ok, потому что бросок проглатывается монтированием"
    ],
    "correctIndex": 2,
    "explanation": "Подприложение не регистрирует собственного middleware обработки ошибок, поэтому выброшенная ошибка распространяется наружу из монтирования. Затем отвечает middleware обработки ошибок, зарегистрированное в родителе после монтирования.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Что GET /dogs отправляет?\n\n```\napp.use([\"/cats\", \"/dogs\"], (req, res, next) => { req.animal = true; next(); });\napp.get(\"/dogs\", (req, res) => res.send(String(req.animal)));\n```",
    "options": [
      "\"undefined\", потому что массивы работают только на маршрутах",
      "\"false\", потому что middleware выполняется после маршрута",
      "404, потому что монтирование в /dogs срезает путь маршрута",
      "\"true\", потому что запись монтирования /dogs совпала и установила флаг"
    ],
    "correctIndex": 3,
    "explanation": "app.use принимает массив путей монтирования, и /dogs включает запрошенный путь. Поэтому middleware выполняется перед маршрутом и устанавливает req.animal в true.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Что отвечает на GET /api/x в Express 5?\n\n```\napp.use(\"/api\", async (req, res, next) => {\n  await Promise.reject(new Error(\"mw fail\"));\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "500 с телом mw fail от обработчика ошибок",
      "Запрос зависает до тайм-аута",
      "500 от стандартного обработчика с трассировкой стека",
      "200 ok, потому что отклонения в middleware игнорируются"
    ],
    "correctIndex": 0,
    "explanation": "В Express 5 отклонённый промис от middleware пересылается middleware обработки ошибок точно как отклонение маршрута. Зарегистрированный после этого пользовательский обработчик поэтому отправляет ответ 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Какое тело получает клиент?\n\n```\napp.get(\"/lines\", (req, res) => {\n  for (const n of [1, 2]) res.write(`id:${n}\\n`);\n  res.end();\n});\n```",
    "options": [
      "id:1id:2 без разделителей между чанками",
      "Две строки, \"id:1\" и \"id:2\", каждая завершена переводом строки",
      "{\"id\":1}{\"id\":2} как JSON-объекты",
      "undefined, потому что res.write после цикла недопустим"
    ],
    "correctIndex": 1,
    "explanation": "Каждый res.write добавляет свой чанк в потоковое тело, а шаблонный литерал добавляет перевод строки после каждого id. Затем res.end() завершает ответ после обеих строк.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Что GET /h отправляет при X-Forwarded-Host: example.org?\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/h\", (req, res) => res.send(req.hostname));\n// Host: internal.local\n```",
    "options": [
      "internal.local, взятый из заголовка Host",
      "example.org:443, включая пересылаемый порт",
      "example.org, взятый из X-Forwarded-Host",
      "undefined, потому что hostname игнорирует пересылаемые заголовки"
    ],
    "correctIndex": 2,
    "explanation": "Когда включён trust proxy, Express выводит req.hostname из X-Forwarded-Host, когда этот заголовок присутствует. Внутренний заголовок Host поэтому не используется.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Сколько процессов выполняют ветвь listen в этой настройке?\n\n```\nif (cluster.isPrimary) {\n  for (let i = 0; i < 4; i++) cluster.fork();\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "1, слушает только первый воркер",
      "5, включая основной процесс",
      "0, потому что воркеры не могут разделять порт",
      "Слушают 4 воркера, а основной процесс сам не слушает"
    ],
    "correctIndex": 3,
    "explanation": "Основной процесс только порождает воркеры и никогда не входит в ветвь listen. Каждый из четырёх порождённых воркеров выполняет ветвь else и привязывается к общему порту.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Что происходит с простаивающими keep-alive сокетами при приходе SIGTERM?\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => {\n  server.close();\n  server.closeIdleConnections();\n});\n```",
    "options": [
      "Простаивающие сокеты закрываются сразу, а выполняющиеся запросы могут завершиться",
      "Каждый сокет, активный или простаивающий, уничтожается немедленно",
      "Сервер продолжает принимать новые соединения бесконечно",
      "Процесс мгновенно убивается SIGKILL"
    ],
    "correctIndex": 0,
    "explanation": "server.close() останавливает новые соединения, а closeIdleConnections() завершает keep-alive сокеты без активного запроса. Уже выполняющиеся запросы оставляют завершаться нормально.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Что GET /users отправляет в свежесгенерированном приложении?\n\n```\n// generated routes/users.js\nrouter.get(\"/\", (req, res) => {\n  res.send(\"respond with a resource\");\n});\n```",
    "options": [
      "Заголовок главной страницы Express",
      "\"respond with a resource\" из сгенерированного маршрута users",
      "404, потому что сгенерированные приложения не поставляют маршрут users",
      "Статический файл index.html из public"
    ],
    "correctIndex": 1,
    "explanation": "Генератор создаёт роутер users и монтирует его в /users. Его индексный маршрут отвечает стандартным текстом respond with a resource.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "router"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Какой исход имеет этот случай supertest?\n\n```\nconst request = require(\"supertest\");\ntest(\"home is 200\", async () => {\n  await request(app).get(\"/missing\").expect(200);\n});\n// only GET / is defined\n```",
    "options": [
      "Он проходит, потому что 404 удовлетворяет любому ожиданию статуса",
      "Он проходит, с неявно утверждённым 404",
      "Он падает, потому что ответ 404, а тест ожидает 200",
      "Он зависает в ожидании колбэка done"
    ],
    "correctIndex": 2,
    "explanation": "supertest expect(status) выбрасывает ошибку утверждения, когда фактический статус отличается. Определён только GET /, поэтому /missing отвечает 404, и ожидаемый await отклоняется.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Что GET /ready отправляет до того, как база данных испустит open?\n\n```\nlet ready = false;\nmongoose.connection.once(\"open\", () => { ready = true; });\napp.get(\"/ready\", (req, res) => res.status(ready ? 200 : 503).send(ready ? \"ready\" : \"not ready\"));\n```",
    "options": [
      "200 ready, потому что готовность предполагается при запуске",
      "404, потому что /ready не маршрут",
      "500 db error, потому что соединение ещё не открыто",
      "503 not ready, потому что флаг ready по-прежнему false"
    ],
    "correctIndex": 3,
    "explanation": "Пока соединение не испустит open, флаг остаётся false, и обработчик идёт ветвью 503. Оркестратор поэтому удерживает трафик в стороне, пока база данных не станет действительно пригодной.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Какой вывод журнала GET /x даёт при таком журнале?\n\n```\napp.use(morgan(\":res[content-length]\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Строку, содержащую 2, длину тела ok",
      "Строку, содержащую ok",
      "Никакой строки журнала, потому что токен выбирает заголовок запроса",
      "Строку, содержащую GET /x 200"
    ],
    "correctIndex": 0,
    "explanation": "Токен :res[content-length] читает заголовок Content-Length ответа, который res.send устанавливает в 2 для тела ok. Morgan поэтому записывает это число для запроса.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Что gzip-способный клиент получает для GET /small при такой настройке?\n\n```\napp.use(compression({ threshold: 0 }));\napp.get(\"/small\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Обычный ok без заголовка кодирования, потому что тело ниже любого порога",
      "Сжатый gzip ok с Content-Encoding gzip, потому что порог 0 позволяет сжимать крошечные тела",
      "406, потому что compression отклоняет крошечные тела",
      "500, потому что порог должен быть не меньше 1024"
    ],
    "correctIndex": 1,
    "explanation": "Опция threshold — это минимальный размер тела, достойный сжатия, поэтому 0 отключает этот минимум. Даже двухбайтное тело ok поэтому сжимается gzip для клиента, принимающего gzip.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Какое JSON-тело GET /u/9 отправляет?\n\n```\nimport type { Request, Response } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res: Response<{ id: string }>) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "{\"id\":9} с числовым id",
      "{\"name\":\"9\"} под другим ключом",
      "{\"id\":\"9\"} с захватом маршрута как строкой",
      "undefined, потому что типизированные параметры стираются во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Параметры маршрута захватываются из URL как строки, что ровно и объявляет обобщение { id: string }. res.json поэтому отправляет id как строку \"9\".",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Что GET /env отправляет, когда NODE_ENV=test задан перед запуском?\n\n```\napp.get(\"/env\", (req, res) => res.send(app.get(\"env\")));\n```",
    "options": [
      "\"development\", фиксированное стандартное значение Express",
      "\"production\", потому что тестовый режим трактуется как production",
      "undefined, потому что env не читаемая настройка",
      "\"test\", потому что app.get(\"env\") читает NODE_ENV"
    ],
    "correctIndex": 3,
    "explanation": "Express инициализирует настройку env из NODE_ENV с откатом к development, когда он не задан. При NODE_ENV=test обработчик поэтому отправляет test.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Что делает app.enable(\"case sensitive routing\") по сравнению с app.set(\"case sensitive routing\", true)?",
    "options": [
      "Это сокращённая форма, которая записывает ту же булеву настройку в true",
      "Она работает только для роутеров, но не для приложения",
      "Вместо этого она включает чувствительный к регистру разбор JSON",
      "Она монтирует приложение по пути с учётом регистра"
    ],
    "correctIndex": 0,
    "explanation": "enable() — это удобная форма записи set(name, true), а disable() соответствует set(name, false). Обе формы меняют одну и ту же настройку, которую Express проверяет при компиляции маршрутов.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "routing"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Что возвращает app.path(), если вызвать его внутри приложения, смонтированного как подприложение?",
    "options": [
      "Полный URL текущего запроса",
      "Путь, по которому это приложение смонтировано в родителе, или пустую строку на верхнем уровне",
      "Первый зарегистрированный путь маршрута",
      "Значение настройки views"
    ],
    "correctIndex": 1,
    "explanation": "app.path() показывает, где само приложение смонтировано. У приложения верхнего уровня точки монтирования нет, поэтому оно возвращает пустую строку, а не URL запроса.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Чем app.render(view, options, callback) отличается от res.render(view, options)?",
    "options": [
      "app.render пишет результат прямо в ответ",
      "app.render работает только с JSON-представлениями",
      "app.render формирует HTML из представления и передаёт его в обратный вызов, ничего не отправляя клиенту",
      "app.render полностью игнорирует объект options"
    ],
    "correctIndex": 2,
    "explanation": "app.render — более низкоуровневый API: он собирает HTML из шаблона и передаёт получившуюся строку в обратный вызов. res.render внутри пользуется им и затем отправляет результат клиенту.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "views"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Что меняется в req.subdomains, когда настройка \"subdomain offset\" равна 2?",
    "options": [
      "Разрешаются ещё два поддомена в cookie",
      "Путь укорачивается на два сегмента",
      "Смещение начинает применяться только к хостам IPv4",
      "Перед перечислением поддоменов из имени хоста отбрасываются две метки публичного суффикса"
    ],
    "correctIndex": 3,
    "explanation": "Смещение задаёт, сколько меток справа нужно пропустить при разбиении имени хоста. Это важно, когда публичный суффикс состоит из нескольких частей, например co.uk.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "request"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Когда выполняется обратный вызов, переданный последним аргументом в app.listen(port, callback)?",
    "options": [
      "Когда сервер начал слушать порт и готов принимать соединения",
      "После обработки первого запроса",
      "Сразу же, ещё до привязки к порту",
      "Только если порт уже занят"
    ],
    "correctIndex": 0,
    "explanation": "Обратный вызов привязан к событию listening, поэтому он выполняется только после успешной привязки к порту. Работу по подготовке к работе стоит помещать именно туда, а не на этапе загрузки модуля.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Какое событие подприложение порождает на самом себе, когда его монтируют в родителя вызовом app.use(path, subApp)?",
    "options": [
      "Событие \"ready\" с номером порта",
      "Событие \"mount\" с родительским приложением",
      "Событие \"route\" для каждого запроса",
      "Никакого события: монтирование происходит молча"
    ],
    "correctIndex": 1,
    "explanation": "При монтировании на подприложении возникает событие mount, и ему передаётся родитель. Подприложения используют его в момент монтирования, чтобы унаследовать настройки и мидлвары родителя.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Что возвращает app.enabled(\"trust proxy\") после вызова app.enable(\"trust proxy\")?",
    "options": [
      "Строку с описанием подсети прокси",
      "false — до первого входящего запроса",
      "true, поскольку булева настройка теперь включена",
      "undefined, потому что enable влияет только на маршрутизацию"
    ],
    "correctIndex": 2,
    "explanation": "enabled() читает настройку обратно как булево значение. После enable() оно равно true, поэтому enabled() возвращает true, а не исходное значение настройки.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "proxy"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Какая настройка определяет имя параметра обратного вызова для res.jsonp() и каково её значение по умолчанию?",
    "options": [
      "\"json spaces\", по умолчанию 2",
      "\"query parser\", по умолчанию extended",
      "\"etag\", по умолчанию weak",
      "\"jsonp callback name\", по умолчанию \"callback\""
    ],
    "correctIndex": 3,
    "explanation": "res.jsonp ищет параметр обратного вызова в строке запроса, используя настройку jsonp callback name, значение которой по умолчанию — callback. Поэтому при ?callback=fn JSON оборачивается в вызов функции.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response",
      "json"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Как через настройки приложения задать собственную функцию генерации ETag?",
    "options": [
      "app.set(\"etag fn\", fn), где fn получает тело ответа и возвращает тег",
      "app.set(\"etag\", \"strong\") с функцией вторым аргументом у app.get",
      "app.engine(\"etag\", fn) — она регистрируется как движок шаблонов",
      "Генерацию ETag изменить нельзя"
    ],
    "correctIndex": 0,
    "explanation": "Настройка etag fn заменяет встроенный генератор — слабый или сильный. Функция получает тело ответа и возвращает то значение ETag, которое нужно отправить и сравнивать при последующих запросах.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response",
      "performance"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Что само по себе даёт запись числового порта через app.set(\"port\", 3000)?",
    "options": [
      "Сервер автоматически начинает слушать порт",
      "Ничего не привязывается, пока этот порт не передадут в app.listen()",
      "Она влияет только на раздачу статических файлов",
      "Порт 3000 сразу открывается на всех интерфейсах"
    ],
    "correctIndex": 1,
    "explanation": "app.set лишь сохраняет значение. В распространённом приёме app.listen(app.get(\"port\")) оно читается при запуске, поэтому одна лишь запись порта сокет сама по себе не открывает.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Что даёт цепочка вызовов на app.route(\"/book\").get(fn).post(fn2)?",
    "options": [
      "Один обработчик, который выполняется для обоих методов",
      "Роутер, смонтированный по пути /book",
      "Отдельные обработчики для разных методов на одном и том же пути через один объект маршрута",
      "Маршрут, который всегда отклоняет второй метод"
    ],
    "correctIndex": 2,
    "explanation": "app.route возвращает объект маршрута, и его методы для глаголов HTTP регистрируют обработчики для этого одного пути. Вызовы get и post на нём привязывают оба метода без повторения пути.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Как Express обрабатывает запрос HEAD, если для пути задан только обработчик GET?",
    "options": [
      "Возвращает 404, потому что маршрут HEAD не объявлен",
      "Выполняет обработчик GET и всё равно отправляет тело целиком",
      "Перенаправляет этот запрос в запрос GET",
      "Выполняет обработчик GET, но отбрасывает тело, сохраняя заголовки"
    ],
    "correctIndex": 3,
    "explanation": "Express при отсутствии обработчика HEAD обращается к обработчику GET, а HTTP-слой подавляет тело ответа. Клиент всё равно получает заголовки, такие как Content-Length, но без байтов полезной нагрузки.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Что регистрирует вызов app.get([\"/one\", \"/two\"], fn)?",
    "options": [
      "Один маршрут, совпадающий с любым из этих путей, который обслуживает один и тот же обработчик",
      "Два роутера — по одному на каждый путь",
      "Перенаправление с /one на /two",
      "Один маршрут, совпадающий только с буквальной строкой /one"
    ],
    "correctIndex": 0,
    "explanation": "Путь маршрута может быть массивом шаблонов. Express регистрирует обработчик для каждой записи, поэтому запрос по любому из путей выполняет одну и ту же функцию.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Что, кроме строк, можно передать в качестве аргумента пути в app.get?",
    "options": [
      "Только массивы строк",
      "Регулярное выражение, которое проверяется по пути запроса",
      "Функцию, возвращающую строку пути",
      "Объект настроек со свойством path"
    ],
    "correctIndex": 1,
    "explanation": "Аргумент пути принимает не только строки и массивы, но и RegExp. Express проверяет выражение по имени пути, решая, совпал ли слой маршрута.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Как ограничить именованный параметр в шаблоне маршрута только цифрами?",
    "options": [
      "Записать после сегмента :id<number>",
      "Обернуть сегмент в литерал RegExp",
      "Дописать (\\d+) после имени параметра, как в /user/:id(\\d+)",
      "В путях Express такие ограничения невозможны"
    ],
    "correctIndex": 2,
    "explanation": "Параметру можно приписать встроенное регулярное выражение. В /user/:id(\\d+) захватываются только сегменты из цифр, остальные значения просто не совпадают с маршрутом.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Как в Express 5 записывают необязательный сегмент пути, например идентификатор, при работе с path-to-regexp v8?",
    "options": [
      "/user/:id?",
      "Префикс «?» перед всем шаблоном",
      "Обязательна старая форма :id?, а фигурные скобки недопустимы",
      "Группа сегмента в фигурных скобках, как в /user/{:id}"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 использует path-to-regexp v8, где необязательность выражается группировкой: /user/{:id} совпадает и с сегментом, и без него. Старая форма с суффиксом относится к прежним версиям.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Зарегистрированы два одинаковых маршрута GET, и первый обработчик завершает ответ. Что происходит со вторым?",
    "options": [
      "Второй не выполнится, если только первый не вызовет next()",
      "Второй заменяет первый в момент регистрации",
      "Выполнятся оба, а их тела склеиваются",
      "Express при запуске выбрасывает ошибку дублирующегося маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Маршруты перебираются в порядке регистрации, и работа останавливается, как только обработчик отправляет ответ. До позднего дубликата дело дойдёт, только если первый обработчик передаст управление дальше через next().",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Что содержится в req.route внутри обработчика совпавшего маршрута?",
    "options": [
      "Объект со всеми заголовками запроса",
      "Информация о совпавшем маршруте, включая его шаблон пути",
      "Настройки родительского приложения",
      "Список всех зарегистрированных маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Express привязывает маршрут совпавшего слоя к свойству req.route и открывает объявленный шаблон пути. Обработчики могут использовать его, например, для журналирования обобщённых сведений о маршруте.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Что app.all(\"/thing\", fn) совпадает принимать, чего не делает app.get(\"/thing\", fn)?",
    "options": [
      "Только запросы с телом в формате JSON",
      "Запросы к любому подпути /thing",
      "Любой метод HTTP, включая POST, PUT и DELETE",
      "Только запросы без строки запроса"
    ],
    "correctIndex": 2,
    "explanation": "app.all регистрирует обработчик для всех глаголов на этом пути. Это удобно для конечных точек-ловушек, где метод не должен влиять на совпадение.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Почему подстановочному маршруту в Express 5 требуется имя, например *splat?",
    "options": [
      "Безымянные подстановки трактуются как регулярные выражения",
      "Имя становится самим путём маршрута",
      "Подстановки без имени совпадают только с корневым путём",
      "Именованные подстановки сохраняют захваченный остаток пути под этим именем параметра в req.params"
    ],
    "correctIndex": 3,
    "explanation": "В Express 5 подстановка захватывает остаток пути под объявленным именем, доступным как req.params.splat. Голые шаблоны со звёздочкой из Express 4 больше не компилируются.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Как Express определяет, что функция, переданная в app.use, относится к обработке ошибок?",
    "options": [
      "По числу объявленных параметров — их должно быть четыре",
      "По свойству, установленному на объекте функции",
      "По имени её первого параметра",
      "По тому, зарегистрирована ли она через app.error, а не через app.use"
    ],
    "correctIndex": 0,
    "explanation": "Express проверяет длину функции. Обработчик с четырьмя параметрами получает ошибки, а функция с тремя параметрами считается обычным мидлваром независимо от имён параметров.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Зачем пакеты открывают мидлвары через фабрики вида cors() или express.json()?",
    "options": [
      "Вызов сам монтирует мидлвар автоматически",
      "Фабрика один раз проверяет опции и возвращает настроенную функцию мидлвара",
      "Фабрики обязательны для асинхронных мидлваров",
      "Они позволяют одним вызовом зарегистрировать несколько именованных маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Фабрика захватывает опции в замыкание и возвращает настроенную с их помощью функцию мидлвара. Опции разбираются один раз, а возвращённая функция выполняется при каждом запросе.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "body-parsers",
      "cors"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Что происходит с req.url внутри мидлвара, смонтированного через app.use(\"/api\", fn)?",
    "options": [
      "Сохраняется полный путь /api/items",
      "Он становится шаблоном совпавшего маршрута",
      "Префикс монтирования отрезается, остаётся /items, а req.baseUrl запоминает /api",
      "Он опустошается до конца ответа"
    ],
    "correctIndex": 2,
    "explanation": "Мидлвар, смонтированный по пути, видит остаток URL после этого префикса. Отрезанную часть сохраняет req.baseUrl, чтобы обработчики могли восстановить полный путь.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting",
      "request"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Что происходит в Express 5, когда асинхронная функция мидлвара отклоняется (reject)?",
    "options": [
      "Отклонение игнорируется, и запрос зависает",
      "Express 5 падает, а отклонения пробрасывает только Express 4",
      "Отклонение превращается в ответ 404",
      "Express пробрасывает его в цепочку обработки ошибок, как вызов next(err)"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 перехватывает промисы, возвращаемые обработчиками и мидлварами, и передаёт отклонения дальше по цепочке ошибок. Поэтому ручной try/catch с next(err) для асинхронных сбоев больше не требуется.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Что происходит с последующими мидлварами, если ранний мидлвар завершает ответ, не вызвав next()?",
    "options": [
      "Цепочка останавливается, и последующие мидлвары и маршруты пропускаются для этого запроса",
      "Поздние мидлвары всё равно выполняются, но писать уже не могут",
      "Express автоматически вызывает next() после отправки",
      "Поздние мидлвары выполняются параллельно с отправкой ответа"
    ],
    "correctIndex": 0,
    "explanation": "Выполнение мидлваров движется только через вызовы next(). Если ответ завершён без продвижения цепочки, управление так и не доходит до следующих слоёв, хотя они зарегистрированы.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "response"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Как мидлвары обычно передают вычисленные данные, например авторизованного пользователя, обработчикам маршрутов?",
    "options": [
      "Только записью в res.locals",
      "Прикреплением свойств к req, которые читают нижележащие слои",
      "Возвратом значений из next()",
      "Сохранением данных в настройках приложения на каждый запрос"
    ],
    "correctIndex": 1,
    "explanation": "Один и тот же объект req проходит всю цепочку, поэтому мидлвар может добавить к нему поля вроде req.user. Обработчики маршрутов затем читают эти поля из запроса.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "request",
      "authentication"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Что регистрирует app.use(fn1, fn2) с двумя функциями?",
    "options": [
      "Только fn2, потому что поздние аргументы перезаписывают ранние",
      "Маршрут с двумя обработчиками, а не мидлвары",
      "Обе функции в заданном порядке для совпадающих запросов",
      "Ошибку, если функции не обёрнуты в массив"
    ],
    "correctIndex": 2,
    "explanation": "app.use принимает несколько функций мидлвара и регистрирует их по порядку. Каждая выполняется, когда предыдущая вызовет next(), — точно так же, как если бы их зарегистрировали по отдельности.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Почему обычный мидлвар, зарегистрированный после маршрута, не выполняется, если этот маршрут уже отправил ответ?",
    "options": [
      "Мидлвары после маршрута удаляются при запуске",
      "Порядок мидлваров после маршрута обратный",
      "Express буферизует ответы, пока не закончат все мидлвары",
      "Отправка ответа без next() останавливает цепочку до поздних слоёв"
    ],
    "correctIndex": 3,
    "explanation": "Слои выполняются только по вызовам next(). Отвечающий маршрут, который не вызывает next(), не даёт выполниться ни одному позднему слою, в том числе мидлварам, зарегистрированным после него.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Какова область действия вызова next(\"route\") из обработчика маршрута?",
    "options": [
      "Пропускаются только оставшиеся обработчики текущего маршрута, после чего поиск продолжается",
      "Пропускаются все оставшиеся мидлвары приложения",
      "Ответ завершается ошибкой 500",
      "Поиск начинается заново с первого мидлвара"
    ],
    "correctIndex": 0,
    "explanation": "Сигнал route отбрасывает остаток текущего слоя маршрута. Последующие слои, включая другие маршруты для того же пути, при этом по-прежнему рассматриваются.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Какой ещё из перечисленных мидлваров для разбора тела входит в поставку Express 5?",
    "options": [
      "express.multipart() — для загрузки файлов",
      "express.text() и express.raw() — наряду с json() и urlencoded()",
      "express.post() — для обработки форм",
      "Кроме json(), встроенных разборщиков нет"
    ],
    "correctIndex": 1,
    "explanation": "Express поставляет разборщики text и raw рядом с json и urlencoded. Обработку multipart по-прежнему делегируют сторонним мидлварам, таким как multer.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "body-parsers"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Чем req.originalUrl отличается от req.url внутри мидлвара, смонтированного по пути?",
    "options": [
      "originalUrl отбрасывает строку запроса",
      "originalUrl задаётся только на первом мидлваре",
      "originalUrl сохраняет полный URL с префиксом монтирования, а url урезается",
      "originalUrl не включает метод HTTP"
    ],
    "correctIndex": 2,
    "explanation": "Express сохраняет входящий URL в originalUrl на весь запрос. req.url меняется по мере того, как слои отрезают префиксы монтирования, поэтому для журналирования настоящего пути нужен originalUrl.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Что содержит req.ips, когда включён trust proxy и в X-Forwarded-For перечислено несколько переходов?",
    "options": [
      "Только адрес прямого TCP-пира",
      "Записи заголовка Host",
      "Пустой массив, пока не запустится разборщик тела",
      "Адреса из X-Forwarded-For, начиная с ближайшего прокси"
    ],
    "correctIndex": 3,
    "explanation": "При включённом trust proxy Express разбирает цепочку перенаправлений в req.ips. Ближайший прокси стоит первым, и req.ip — первая запись этого списка, когда доверие применяется.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Что говорит обработчику вызов req.is(\"application/json\")?",
    "options": [
      "Совпадает ли Content-Type запроса с заданным типом или типами",
      "Может ли ответ быть в формате JSON",
      "Доверенный ли IP-адрес клиента",
      "Разобрано ли уже тело запроса"
    ],
    "correctIndex": 0,
    "explanation": "req.is проверяет заголовок Content-Type по переданным типам и возвращает совпавший тип либо false. Он смотрит только заголовки и никогда не разбирает тело.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Что возвращает req.acceptsLanguages([\"en\", \"fr\"]) для заголовка Accept-Language: fr, en?",
    "options": [
      "Полную строку заголовка без изменений",
      "Лучше всего подходящий язык из предложенного списка — здесь fr",
      "false всякий раз, когда предлагается больше одного языка",
      "Язык сервера по умолчанию, en"
    ],
    "correctIndex": 1,
    "explanation": "acceptsLanguages ведёт переговоры о языке по клиентским весам качества и возвращает предпочтительный поддерживаемый язык. Сортировка по качеству отдаёт приоритет fr перед en в этом заголовке.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Почему req.get(\"Referrer\") работает, хотя заголовок HTTP пишется как Referer?",
    "options": [
      "Обе формы записи хранятся отдельно, и выигрывает Referrer",
      "Метод дописывает опечатки в объект заголовков",
      "Express считает Referer и Referrer одним и тем же именем заголовка",
      "Поддержка Referrer существует только за прокси"
    ],
    "correctIndex": 2,
    "explanation": "Исторически верное написание заголовка — ошибочное Referer, но req.get специально обрабатывает правильное написание Referrer, чтобы вызывающий код мог безопасно использовать любую форму.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Когда req.secure равен true для запроса, пришедшего по обычному HTTP через прокси, завершающий TLS?",
    "options": [
      "Только при прямых TLS-соединениях",
      "Всегда, когда NODE_ENV равен production",
      "Когда заголовок Host использует порт 443",
      "Когда соединение идёт по TLS или trust proxy видит X-Forwarded-Proto https"
    ],
    "correctIndex": 3,
    "explanation": "req.secure отражает действующий протокол. Прямое TLS-соединение устанавливает его, а за доверенным прокси вместо локального сокета его определяет проброшенный заголовок proto.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Что возвращает req.hostname для заголовка Host: example.com:8443?",
    "options": [
      "example.com — порт отброшен",
      "example.com:8443 вместе с портом",
      "Только порт — 8443",
      "Первую запись X-Forwarded-Host как есть"
    ],
    "correctIndex": 0,
    "explanation": "hostname выводится из заголовка Host, а за доверенным прокси — из X-Forwarded-Host, при этом любой порт отрезается. Литералы IPv6 сохраняют квадратные скобки без порта.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Что содержит req.path для GET /a/b?x=1 внутри глубоко смонтированного роутера?",
    "options": [
      "Полный URL со строкой запроса",
      "Только имя пути относительно текущей точки монтирования",
      "originalUrl с подставленным хостом",
      "Только последний сегмент пути"
    ],
    "correctIndex": 1,
    "explanation": "req.path — это разобранное имя пути текущего (уже урезанного префиксом монтирования) URL, поэтому строка запроса исключена. Внутри роутера он отражает остаток ниже префикса монтирования.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router",
      "mounting"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Чем req.socket.remoteAddress отличается от req.ip за доверенным прокси?",
    "options": [
      "Они всегда одинаковы",
      "remoteAddress вместо этого использует X-Forwarded-For",
      "remoteAddress — прямой TCP-пир, а req.ip следует цепочке перенаправлений",
      "remoteAddress доступен только на защищённых соединениях"
    ],
    "correctIndex": 2,
    "explanation": "Сокет всегда сообщает, кто фактически подключился, — обычно это прокси. req.ip применяет правила trust proxy и показывает исходный адрес клиента.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Что возвращает req.get(\"x-missing\"), если клиент такого заголовка не прислал?",
    "options": [
      "Пустую строку",
      "null, который затем ломает сравнение строк",
      "Строку \"undefined\"",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Поиск заголовка для отсутствующих заголовков возвращает undefined — так же, как обычный доступ к свойству приведённого к нижнему регистру объекта headers. Обработчикам нужно проверять значение на undefined, прежде чем его использовать.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Чем res.send({ ok: true }) отличается от res.send(\"ok\")?",
    "options": [
      "Делегирует работу res.json и отправляет application/json",
      "Выбрасывает ошибку, потому что send принимает только строки",
      "Отправляет объект в виде текста с его описанием",
      "Устанавливает статус 201 для тел-объектов"
    ],
    "correctIndex": 0,
    "explanation": "Когда аргумент — объект или массив, res.send ведёт себя как res.json: он сериализует значение и перед отправкой задаёт тип содержимого JSON.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Какой Content-Type выбирает res.send(buffer) для аргумента Buffer?",
    "options": [
      "text/html, как для строк",
      "application/octet-stream",
      "application/json",
      "Никакого заголовка Content-Type"
    ],
    "correctIndex": 1,
    "explanation": "Буферы трактуются как бинарные данные. Express по умолчанию ставит им тип содержимого application/octet-stream, если обработчик заранее не задал другой тип.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Что добавляет res.jsonp({ ok: true }), когда строка запроса содержит ?callback=fn?",
    "options": [
      "Перенаправление на URL обратного вызова",
      "Страницу HTML со встроенным JSON",
      "Обёртку в виде JS-вызова вида fn({...}) с типом содержимого JavaScript",
      "Ничего: jsonp полностью совпадает с json"
    ],
    "correctIndex": 2,
    "explanation": "jsonp оборачивает полезную нагрузку JSON в вызов функции с именем из параметра callback, чтобы устаревшие междоменные теги script могли потребить данные.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json",
      "query"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Чем res.download(path) отличается от res.sendFile(path)?",
    "options": [
      "download всегда перенаправляет на URL файла",
      "download работает только для файлов .zip",
      "download сжимает файл перед отправкой",
      "download задаёт Content-Disposition attachment, чтобы браузер сохранил файл, а не показал его"
    ],
    "correctIndex": 3,
    "explanation": "Оба метода передают файл с диска, но download добавляет заголовок вложения с именем файла. Браузеры тогда предлагают сохранить файл, а не отображать его прямо в странице.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "На основе чего res.format(map) делает выбор?",
    "options": [
      "На основе заголовка Accept, выбирая совпадающий обработчик из map",
      "На основе метода запроса",
      "Только по параметру format в строке запроса",
      "По роли авторизованного пользователя"
    ],
    "correctIndex": 0,
    "explanation": "res.format ведёт переговоры о содержимом: он сверяет Accept с предложенными типами и запускает соответствующий обратный вызов, а если совпадений нет — обработчик по умолчанию.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Что возвращает res.get(\"X-Token\") внутри обработчика?",
    "options": [
      "Заголовок запроса с таким именем",
      "Заголовок ответа, ранее установленный под этим именем",
      "Настройку приложения с таким именем",
      "undefined, если заголовок также не прислал клиент"
    ],
    "correctIndex": 1,
    "explanation": "res.get читает заголовки, сохранённые в исходящем ответе, без учёта регистра. Это пара для res.set, и входящие заголовки запроса она не просматривает.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Зачем в мидлваре использовать res.vary(\"Accept-Encoding\") вместо res.set(\"Vary\", \"Accept-Encoding\")?",
    "options": [
      "set() не умеет писать заголовок Vary",
      "vary() дополнительно сжимает ответ",
      "vary() дополняет заголовок, не дублируя уже присутствующие значения",
      "set() перезаписал бы значения, добавленные другими мидлварами"
    ],
    "correctIndex": 2,
    "explanation": "vary обращается с заголовком как с множеством: добавляет поле, если его нет, и оставляет существующие записи как есть. Запись через set в каждом мидлваре могла бы затереть ранние значения vary.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "middleware",
      "performance"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Что сообщает res.headersSent после вызова res.send()?",
    "options": [
      "false, пока клиент не прочитает тело",
      "Вместо этого — значение Content-Length",
      "Остаётся undefined для потоковых ответов",
      "true, как только заголовки записаны в сокет"
    ],
    "correctIndex": 3,
    "explanation": "headersSent становится true, когда блок заголовков отправлен клиенту. Обработчики ошибок проверяют его, чтобы решить, можно ли ещё сменить статус или нужно просто закрыть соединение.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "error-handling"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Куда перенаправляет res.redirect(\"back\")?",
    "options": [
      "На URL из Referer, если он есть, иначе на запасной путь /",
      "На предыдущий зарегистрированный в приложении маршрут",
      "На путь запроса без строки запроса",
      "Всегда на /login"
    ],
    "correctIndex": 0,
    "explanation": "Специальная цель back разрешается через заголовок Referer. Без реферера Express откатывается к /, если только второй аргумент не задаёт другой запасной вариант.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Какое тело отправляет res.sendStatus(404)?",
    "options": [
      "Пустое тело",
      "Стандартную фразу статуса Not Found обычным текстом",
      "Объект ошибки в формате JSON",
      "То же тело, что произвёл бы res.json"
    ],
    "correctIndex": 1,
    "explanation": "sendStatus устанавливает код состояния и отправляет стандартную фразу этого статуса в качестве тела. Для 404 такой текст — Not Found, с текстовым типом содержимого.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Что происходит, когда один и тот же экземпляр Router смонтирован и в /a, и в /b через app.use?",
    "options": [
      "Второй монтаж выбрасывает ошибку дублирующегося роутера",
      "Работает только первый префикс, второй игнорируется",
      "Оба префикса диспетчеризуются в один и тот же роутер и его маршруты",
      "Роутер копирует сам себя при каждом монтировании с отдельным состоянием"
    ],
    "correctIndex": 2,
    "explanation": "Монтирование роутер не клонирует: app.use просто регистрирует его как мидлвар на каждом префиксе. Запросы к любому из префиксов попадают в один и тот же общий стек маршрутов.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Что продолжается после того, как смонтированный роутер не находит совпадающий маршрут для запроса?",
    "options": [
      "Express немедленно возвращает 404",
      "Первый маршрут роутера обрабатывает его как ловушку всех путей",
      "Ошибка передаётся в мидлвар обработки ошибок",
      "Управление проваливается к слоям приложения, зарегистрированным после точки монтирования"
    ],
    "correctIndex": 3,
    "explanation": "Роутер — это мидлвар: при несовпадении он вызывает свой внешний next() и выполнение возобновляется в стеке приложения. Слои после монтирования всё ещё могут ответить или породить конечный 404.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Как router.route(\"/users\") помогает организовать несколько глаголов?",
    "options": [
      "Создаёт один объект маршрута, на котором можно цепочкой вызывать get, post и другие глаголы",
      "Сливает все глаголы в один обработчик",
      "Вместо этого требует отдельный роутер на каждый глагол",
      "Превращает роутер в приложение"
    ],
    "correctIndex": 0,
    "explanation": "route() возвращает Route для пути, а методы глаголов на нём регистрируют обработчики для того же шаблона. Это держит одно определение пути рядом со всеми его обработчиками по методам.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Какие значения по умолчанию у express.Router() без опций?",
    "options": [
      "caseSensitive true, strict true, mergeParams true",
      "caseSensitive false, strict false, mergeParams false",
      "Все опции динамически наследуются от смонтировавшего приложения",
      "Опции получают значения только в момент монтирования роутера"
    ],
    "correctIndex": 1,
    "explanation": "Обычный роутер не различает регистр букв, нестрог к завершающему слэшу и не сливает параметры родителя. Каждое такое поведение нужно явно включать через опции.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing",
      "params"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Где срабатывает обратный вызов, зарегистрированный через router.param(\"id\", fn)?",
    "options": [
      "Для каждого маршрута приложения, содержащего :id",
      "В момент монтирования, один раз при регистрации",
      "Только перед маршрутами внутри этого роутера, чей путь содержит :id",
      "Только когда обработчик вызовет next(\"route\")"
    ],
    "correctIndex": 2,
    "explanation": "Обратные вызовы param ограничены роутером, который их зарегистрировал, и его маршрутами с этим параметром. Маршруты приложения в других местах этот обратный вызов роутера никогда не запускают.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Как обработчик роутера получает доступ к настройкам приложения, если у роутеров собственных настроек нет?",
    "options": [
      "Через router.get(name), как через app.get",
      "Настройки внутри роутеров недоступны",
      "Через глобальный объект настроек Express",
      "Через req.app.get(name) — приложение, смонтировавшее роутер"
    ],
    "correctIndex": 3,
    "explanation": "Запросы несут ссылку на смонтировавшее приложение в виде req.app. Обработчики роутера читают настройки оттуда, и конфигурация остаётся сосредоточенной на приложении.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "app",
      "request"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Зачем в более крупных приложениях разбивать маршруты на отдельные экземпляры Router по ресурсам?",
    "options": [
      "Каждый модуль владеет своими путями, мидлварами и обратными вызовами param за одним префиксом монтирования",
      "Роутеры ограничивают число маршрутов в файле",
      "Приложения вообще не умеют регистрировать маршруты напрямую",
      "Отдельные роутеры обходят цепочку мидлваров"
    ],
    "correctIndex": 0,
    "explanation": "Роутер на ресурс локализует функциональность за префиксом вроде /users. Его мидлвары и логика параметров перемещаются вместе с модулем, когда приложение его монтирует.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Что совпадает внутри роутера router.all(\"/ping\", fn)?",
    "options": [
      "Только запросы GET после первого запроса",
      "Любой метод HTTP для этого пути внутри роутера",
      "Все пути ниже /ping",
      "Только методы без зарегистрированного обработчика глагола"
    ],
    "correctIndex": 1,
    "explanation": "all регистрирует обработчик для каждого глагола на пути, но только для запросов, вошедших именно в этот роутер. Его используют для не зависящих от метода конечных точек, например проверки готовности.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Маршрут роутера вызывает next(err), а мидлвара обработки ошибок в роутере нет. Куда уходит ошибка?",
    "options": [
      "Она проглатывается, и роутер возвращает 404",
      "Express падает, потому что роутеры не умеют пробрасывать ошибки",
      "Она выходит наружу в мидлвары обработки ошибок, зарегистрированные на приложении",
      "Она повторно запускает тот же обработчик маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Необработанные ошибки роутера выходят через смонтированный слой в окружающую цепочку ошибок приложения. Обработчики уровня приложения после монтирования получают их как обычно.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "error-handling"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Что монтирует app.use(router) без префикса пути?",
    "options": [
      "Ничего, потому что роутерам нужен префикс",
      "Роутер в /router по умолчанию",
      "Ошибку, если не был включён mergeParams",
      "Роутер в корне: его маршруты сверяются с полными путями запросов"
    ],
    "correctIndex": 3,
    "explanation": "Отсутствие пути означает монтирование в /, поэтому маршруты роутера видят полные пути. Это подходит приложениям, использующим роутер как всю таблицу маршрутов верхнего уровня.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Как несколько мидлваров обработки ошибок взаимодействуют при одной ошибке?",
    "options": [
      "Каждый может обработать её или вызвать next(err), чтобы передать следующему обработчику ошибок",
      "Выполняется только первый зарегистрированный",
      "Они выполняются параллельно и соревнуются за ответ",
      "Обработчики ошибок нужно слить в одну функцию"
    ],
    "correctIndex": 0,
    "explanation": "Мидлвары обработки ошибок образуют собственную цепочку после возникновения ошибки. Обработчик, вызывающий next(err), делегирует работу дальше, позволяя специализированным обработчикам уступить финальному запасному варианту.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Что происходит, если мидлвар обработки ошибок сам выбрасывает ошибку во время обработки другой ошибки?",
    "options": [
      "Express повторно запускает исходный обработчик маршрута",
      "Новая ошибка заменяет обработку и уходит к следующему обработчику ошибок или обработчику по умолчанию",
      "Уже отправленный ответ отзывается",
      "Процесс всегда завершается немедленно"
    ],
    "correctIndex": 1,
    "explanation": "Сбои внутри обработчиков ошибок трактуются как свежие ошибки в этой точке цепочки. Управление переходит к следующему обработчику ошибок, а последним запасным вариантом остаётся встроенный обработчик.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Как код приложения может задать статус, который встроенный обработчик ошибок отправит для пользовательской ошибки?",
    "options": [
      "Назвать класс ошибки Error404",
      "Встроенный обработчик всегда отправляет 500 независимо ни от чего",
      "Установить err.status или err.statusCode перед передачей ошибки дальше",
      "Вернуть статус из next()"
    ],
    "correctIndex": 2,
    "explanation": "Финальный обработчик, к которому обращается Express, читает данные о статусе из объекта ошибки. Прикрепление status или statusCode позволяет предметным ошибкам порождать осознанные коды, например 403.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Когда обработчику ошибок стоит писать в журнал перед ответом, а не просто отвечать?",
    "options": [
      "Никогда: журналирование ошибок навсегда замедляет ответы",
      "Только когда err.status равен 404",
      "Журналирование принадлежит исключительно обработчикам маршрутов",
      "Чтобы фиксировать неожиданные сбои для диагностики, пока клиент всё равно получит безопасный ответ"
    ],
    "correctIndex": 3,
    "explanation": "Ответ завершает запрос, поэтому обработчик ошибок — последнее надёжное место, где можно записать контекст. Предварительное журналирование сохраняет диагностику и не раскрывает внутренности клиенту.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "logging"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Где должен стоять мидлвар-ловушка 404 относительно финального мидлвара ошибок?",
    "options": [
      "Перед мидлваром ошибок — как обычный мидлвар, вызывающий next с ошибкой 404 или отвечающий самому",
      "После мидлвара ошибок, чтобы ошибки превращались в 404",
      "Полностью вместо мидлвара обработки ошибок",
      "Его позиция не имеет значения при существующих маршрутах"
    ],
    "correctIndex": 0,
    "explanation": "Ловушка 404 — обычный мидлвар с тремя параметрами, поставленный после маршрутов. Он либо отвечает сам, либо пробрасывает ошибку 404 в финальный обработчик ошибок после него.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Что делает встроенный обработчик, когда заголовки уже отправлены, а приходит ещё одна ошибка?",
    "options": [
      "Всё равно пытается установить новый статус",
      "Делегирует работу обработке ошибок по умолчанию — обычно закрывает соединение без нового ответа",
      "Буферизует второй ответ после первого",
      "Превращает ошибку в перенаправление"
    ],
    "correctIndex": 1,
    "explanation": "Как только заголовки отправлены, статус и заголовки изменить уже нельзя. Express оставляет такие ошибки финальной обработке по умолчанию, которая закрывает сокет, вместо того чтобы испортить вывод.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Зачем прикреплять к предметным ошибкам устойчивое свойство-код до того, как они дойдут до обработчика ошибок?",
    "options": [
      "Коды автоматически отправляются как заголовки HTTP",
      "Express требует коды, чтобы узнавать ошибки",
      "Обработчики могут надёжно ветвиться по коду, а не разбирать текст сообщения",
      "Коды делают выброшенные значения сериализуемыми через res.json"
    ],
    "correctIndex": 2,
    "explanation": "Сообщения об ошибках адресованы людям и могут менять формулировку. Машиночитаемый код даёт цепочке ошибок устойчивый ключ переключения для сопоставления сбоев с ответами.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Что происходит в Express 5, когда асинхронный мидлвар обработки ошибок отклоняется?",
    "options": [
      "Отклонение игнорируется, потому что обработчики ошибок по контракту синхронны",
      "Оно становится телом ответа как есть",
      "Исходная ошибка всегда повторно отправляется клиенту",
      "Отклонение пробрасывается дальше, как и другие асинхронные сбои"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 применяет проброс промисов к асинхронным слоям в общем случае. Отклоняющийся обработчик ошибок продвигает цепочку с новой причиной отклонения.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Как обработчикам отличать ожидаемые клиентские ошибки от неожиданных серверных сбоев перед вызовом next(err)?",
    "options": [
      "По диапазону HTTP-статуса и коду, а не по разбору стековых трасс",
      "Ожидаемые ошибки никогда не должны доходить до мидлваров обработки ошибок",
      "Статус могут нести только неожиданные ошибки",
      "В Express такое различие невозможно"
    ],
    "correctIndex": 0,
    "explanation": "Ожидаемым сбоям присваивают осознанные статусы 4xx и коды, а неожиданные сбои превращают в обобщённые 500. Закодировав это намерение в объекте ошибки, один обработчик может отвечать соответственно.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Почему мидлвар обработки ошибок, отправляющий ответ, не должен после этого также вызывать next(err)?",
    "options": [
      "Это безвредно и всегда игнорируется",
      "Вызов next(err) после ответа пробрасывает запрос к поздним обработчикам, которые могут попытаться записать второй ответ",
      "Он удаляет уже отправленный ответ",
      "next(err) разрешён только до запуска маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Как только обработчик завершил ответ, продвижение цепочки с ошибкой ведёт запрос по оставшейся цепочке ошибок. Поздние обработчики могут попытаться выполнить недопустимую запись в завершённый ответ.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware",
      "response"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Какой файл находится для GET /assets/style.css, когда статика смонтирована в /assets?",
    "options": [
      "public/assets/style.css — префикс сохраняется на диске",
      "/assets/style.css в корне приложения как шаблон маршрута",
      "public/style.css, потому что перед поиском префикс монтирования отрезается",
      "Ничего: смонтированная статика отдаёт только сам путь монтирования"
    ],
    "correctIndex": 2,
    "explanation": "Мидлвар, смонтированный по пути, получает урезанный остаток URL. Поэтому serve-static ищет style.css внутри настроенного корневого каталога.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "mounting",
      "static-assets"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Что делает опция extensions у express.static?",
    "options": [
      "Переименовывает файлы на диске при отдаче",
      "Ограничивает отдачу файлами с уже присутствующими в URL расширениями",
      "Добавляет скачиваемые расширения в Content-Disposition",
      "Дописывает перечисленные расширения, когда точного файла нет, — например, отдаёт page.html для /page"
    ],
    "correctIndex": 3,
    "explanation": "extensions задаёт запасные суффиксы для путей без расширения. При extensions: html путь /page может разрешиться в page.html внутри статического корня.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Чем dotfiles: \"ignore\" отличается от dotfiles: \"deny\"?",
    "options": [
      "ignore проваливается дальше, будто файла нет, а deny активно отклоняет с кодом 403",
      "ignore отдаёт файл, deny прячет его из списков",
      "deny проваливается дальше, а ignore отклоняет с кодом 403",
      "Обе опции удаляют точечные файлы с диска"
    ],
    "correctIndex": 0,
    "explanation": "ignore заставляет serve-static вести себя так, будто точечного файла не существует, и ответ может дать поздний мидлвар. deny вместо этого сразу отказывает в запросе.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "security",
      "static-assets"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Для чего нужен обратный вызов setHeaders у express.static?",
    "options": [
      "Полностью заменить serve-static собственной логикой",
      "Добавлять или корректировать заголовки ответа для каждого отдаваемого файла",
      "Устанавливать заголовки запроса перед маршрутизацией",
      "Настраивать корневой каталог на каждый запрос"
    ],
    "correctIndex": 1,
    "explanation": "setHeaders выполняется для каждого файла с объектом ответа, поэтому приложение может добавлять заголовки вроде X-Content-Type-Options, сохраняя стандартную обработку статики.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets",
      "response"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Что меняет etag: false для файлов, отдаваемых express.static?",
    "options": [
      "Полностью отключает заголовки кэширования",
      "Принудительно ставит слабые ETag вместо сильных",
      "Прекращает генерацию валидаторов ETag, поэтому условные запросы полагаются на другие заголовки или заново запрашивают данные",
      "Убирает расширение файла при отдаче"
    ],
    "correctIndex": 2,
    "explanation": "Опция etag управляет генерацией валидаторов для статических ответов. Её отключение убирает заголовки ETag, хотя файлы по-прежнему отдаются обычным образом.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets",
      "performance"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "На какие методы отвечает express.static и что происходит с запросами POST?",
    "options": [
      "Все методы обслуживаются с диска",
      "POST внутри преобразуется в GET",
      "Статическая отдача доступна только для HEAD",
      "Обслуживаются только GET и HEAD, остальные методы проваливаются дальше"
    ],
    "correctIndex": 3,
    "explanation": "serve-static пропускает запросы, не являющиеся GET или HEAD, поскольку получение статики — операция чтения. Маршрут POST позже в стеке всё ещё может обрабатывать загрузки по тому же пути.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "routing"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Что maxAge: 0 даёт в Cache-Control для статических файлов?",
    "options": [
      "max-age=0, заставляющий повторно проверять актуальность перед использованием",
      "Вечно кэшируемый ответ",
      "Полное отсутствие заголовка Cache-Control",
      "Неизменяемый ответ, который никогда не истекает"
    ],
    "correctIndex": 0,
    "explanation": "maxAge превращается в директиву max-age. Нулевое значение говорит кэшам, что ответ сразу устарел, поэтому перед повторной отдачей они обязаны перепроверить его актуальность.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets",
      "performance"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "К чему по умолчанию равна опция index для запросов к каталогам?",
    "options": [
      "false — каталоги всегда проваливаются дальше",
      "index.html, который отдаётся, когда запрос нацелен на каталог",
      "Страница с листингом каталога",
      "Первый по алфавиту файл в каталоге"
    ],
    "correctIndex": 1,
    "explanation": "По умолчанию serve-static пробует index.html внутри запрошенного каталога. Отключение опции index вместо этого заставляет такие запросы проваливаться дальше.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Почему статический мидлвар, зарегистрированный до маршрутов, может затенять маршрут для того же пути?",
    "options": [
      "Маршруты удаляются, когда существует файл с тем же именем",
      "Статика выполняется после маршрутов независимо от порядка регистрации",
      "Если файл совпал, статика завершает ответ, и поздние слои маршрутов так и не выполняются",
      "Затенение происходит только для запросов POST"
    ],
    "correctIndex": 2,
    "explanation": "Мидлвары выполняются в порядке регистрации, и статика сразу отправляет совпадающие файлы. Маршрут, объявленный позже для того же пути, недостижим, пока файл существует.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Как следует выражать статический корень, чтобы он не зависел от рабочего каталога?",
    "options": [
      "Голым относительным именем вроде public",
      "Строкой URL, начинающейся с https",
      "Относительные имена всегда разрешаются от файла приложения",
      "Абсолютным путём, построенным от места модуля, например path.join(__dirname, \"public\")"
    ],
    "correctIndex": 3,
    "explanation": "Относительные корни разрешаются от process.cwd(), который меняется в зависимости от каталога запуска. Привязка пути к исходному файлу сохраняет стабильную отдачу везде.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "deployment"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "Какой тип JavaScript имеют захваченные параметры маршрута, когда обработчик их читает?",
    "options": [
      "Всегда строки; для численного использования нужно явное преобразование",
      "Числа, когда захваченный текст числовой",
      "Разбираются согласно настройке разборщика строки запроса",
      "Булевы значения для сегментов, похожих на флаги"
    ],
    "correctIndex": 0,
    "explanation": "Сегменты пути приходят текстом, поэтому Express хранит в req.params строки даже для идентификаторов, похожих на числа. Обработчики перед числовыми сравнениями преобразуют их через Number или parseInt.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "request"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Какова сигнатура обратного вызова app.param(\"id\", fn)?",
    "options": [
      "Только (value), возвращающая преобразованное значение",
      "(req, res, next, value, name), где захваченное значение — четвёртый аргумент",
      "(req, res) без возможности продолжить цепочку",
      "Та же, что у мидлвара обработки ошибок с четырьмя параметрами ответа"
    ],
    "correctIndex": 1,
    "explanation": "Обратные вызовы param получают запрос, ответ и next, а также захваченное значение и имя параметра. Вызов next продолжает выполнение к обработчику, а отправка ответа завершает запрос.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "middleware"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Как несколько именованных параметров выглядят при одном совпадении маршрута?",
    "options": [
      "Сохраняется только последний захваченный параметр",
      "Массивом в порядке объявления и без ключей",
      "Отдельными ключами в req.params — по одному на каждое объявленное имя",
      "Сливаются в одну склеенную строку"
    ],
    "correctIndex": 2,
    "explanation": "Каждый именованный сегмент становится отдельным свойством. Маршрут вида /org/:orgId/book/:bookId даёт в req.params записи и для orgId, и для bookId.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Что такое req.params.id, когда необязательный сегмент Express 5 в группе /user/{:id} совпадает без идентификатора?",
    "options": [
      "Всегда пустая строка",
      "null, который JSON кодирует как null в параметрах",
      "Буквальный текст {undefined}",
      "undefined, потому что сегмент не участвовал в захвате"
    ],
    "correctIndex": 3,
    "explanation": "Неучаствующие необязательные сегменты оставляют параметр равным undefined, а не выдумывают значение. Обработчики при построении ответов обычно подставляют запасное значение через оператор ||.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Что именованный подстановочный параметр захватывает из остатка пути?",
    "options": [
      "Весь оставшийся остаток целиком, включая слэши, под своим именем",
      "Только финальный сегмент после последнего слэша",
      "Ничего, если только путь не заканчивается расширением файла",
      "Каждый сегмент отдельным массивом с числовыми ключами"
    ],
    "correctIndex": 0,
    "explanation": "Подстановка вроде *splat поглощает всё оставшееся в имени пути одной строкой. Когда обработчику нужны отдельные сегменты, он сам разрезает её.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Как параметры маршрута соотносятся со значениями строки запроса с тем же именем, например ?id=9 на /user/7?",
    "options": [
      "Значения строки запроса перезаписывают params с тем же ключом",
      "Они живут в разных объектах: req.params.id равен 7, а req.query.id — 9",
      "Express сливает оба источника в req.params",
      "Значение строки запроса отбрасывается при столкновении имён"
    ],
    "correctIndex": 1,
    "explanation": "Параметры берутся из шаблона пути, а строка запроса — из части URL после знака вопроса, и хранятся в разных свойствах запроса. Столкнувшиеся имена сосуществуют, не перезаписывая друг друга.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "query",
      "request"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Какую роль обратный вызов param может играть для маршрутов, загружающих сущности?",
    "options": [
      "Он только журналирует и никогда не может повлиять на ответ",
      "Он полностью заменяет обработчик маршрута",
      "Он может заранее получить сущность и завершить ответ 404, если её нет, ещё до запуска обработчика",
      "Он выполняется после отправки ответа"
    ],
    "correctIndex": 2,
    "explanation": "Поскольку обратные вызовы param выполняются до совпавшего обработчика, это естественное место для загрузки сущности по идентификатору. Отсутствующие сущности там можно отклонить ответом 404.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Как знак плюс внутри сегмента пути трактуется в req.params?",
    "options": [
      "Декодируется в пробел, как в строках запроса",
      "Отклоняется как недопустимый символ",
      "Превращается в разделитель слэша",
      "Сохраняется буквальным плюсом, потому что декодирование пути отличается от декодирования форм"
    ],
    "correctIndex": 3,
    "explanation": "Правило «плюс — это пробел» относится к кодированию строки запроса и форм, а не пути. В сегменте имени пути Express сохраняет символ плюса в захваченном значении.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "request",
      "query"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Почему обработчик может не получить req.params от родительского монтирования при mergeParams: false?",
    "options": [
      "Не получит: без mergeParams дочерний слой видит только собственные параметры своих маршрутов",
      "Параметры родителя всегда протекают в дочерние роутеры",
      "mergeParams влияет только на слияние строки запроса",
      "Параметры родителя появляются только в обработчиках ошибок"
    ],
    "correctIndex": 0,
    "explanation": "По умолчанию каждый слой роутера изолирован: параметры берутся из совпавшего маршрута именно в этом роутере. Внутрь значения родителя переносит только явное включение mergeParams.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "router"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Что происходит, если обратный вызов param отправляет ответ и никогда не вызывает next()?",
    "options": [
      "Обработчик всё равно выполняется после ответа",
      "Цепочка останавливается, и обработчик маршрута не выполняется",
      "Express в следующем тике всё равно вызывает обработчик",
      "Обратный вызов повторяется, пока не вызовет next"
    ],
    "correctIndex": 1,
    "explanation": "Обратные вызовы param управляют обработчиком через next(). Завершение ответа внутри такого вызова, например ответ 404 для отсутствующей сущности, не даёт обработчику выполниться.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "middleware",
      "response"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Какой разборщик строки запроса Express использует по умолчанию при расширенной настройке?",
    "options": [
      "Node querystring, дающий только плоские ключи",
      "URLSearchParams с ручной вложенностью",
      "Библиотеку qs, разбирающую скобочную нотацию во вложенные объекты и массивы",
      "Никакого разборщика, пока его не установят отдельно"
    ],
    "correctIndex": 2,
    "explanation": "Расширенный режим по умолчанию делегирует работу библиотеке qs, поэтому ключи вида a[b]=1 и tags[]=x строят вложенные структуры. Альтернативой ему выступает простой режим на базе querystring.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Что меняет простая настройка разборщика строки запроса в отношении скобочных ключей?",
    "options": [
      "Скобочные ключи становятся глубоко вложенными объектами",
      "Скобочные ключи отклоняются с кодом 400",
      "Скобочные ключи превращаются только в массивы",
      "Скобочные ключи остаются буквальными плоскими именами, например \"a[b]\""
    ],
    "correctIndex": 3,
    "explanation": "Простой разбор использует Node querystring, который трактует весь ключ как одно плоское имя. Поведение со вложенностью присуще исключительно расширенному разборщику на базе qs.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Как приложение может задать полностью собственный разборщик строки запроса?",
    "options": [
      "app.set(\"query parser\", fn) — функцией, получающей сырую строку запроса",
      "app.use(express.query(fn)) в Express 5",
      "Присваиванием req.query внутри мидлвара",
      "Пользовательские разборщики вообще не поддерживаются"
    ],
    "correctIndex": 0,
    "explanation": "Настройка query parser принимает функцию, которая получает сырую строку запроса и возвращает объект, доступный как req.query. Это и есть точка расширения для особенных форматов.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Почему обработчикам нужно считать значение строки запроса строкой-или-массивом, а не всегда строкой?",
    "options": [
      "Разборщики в случайном порядке приводят одиночные значения к массивам",
      "Повторение ключа собирает его значения в массив, а одиночный ключ остаётся строкой",
      "Значения строки запроса меняют тип от запроса к запросу",
      "Массивы появляются только при запуске разборщика тела"
    ],
    "correctIndex": 1,
    "explanation": "Один и тот же ключ даёт скаляр один раз и массив при повторении. Осторожные обработчики нормализуют значение через Array.isArray, прежде чем предположить, что строковые операции безопасны.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Что такое req.query для запроса, URL которого не содержит строки запроса?",
    "options": [
      "undefined",
      "Пустая строка",
      "Пустой объект {}",
      "null, который нужно защищать перед доступом"
    ],
    "correctIndex": 2,
    "explanation": "Express всегда отдаёт объект для разобранной строки запроса — пустой, когда после знака ? ничего нет. Обработчики могут деструктурировать его без проверки наличия.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Какую форму даёт ?tags[]=a&tags[]=b при расширенном разборщике?",
    "options": [
      "{\"tags[]\":\"b\"} — сохраняется только последнее значение",
      "Два отдельных ключа tags_0 и tags_1",
      "Соединённую запятыми строку a,b",
      "{\"tags\":[\"a\",\"b\"]} — собраны по порядку"
    ],
    "correctIndex": 3,
    "explanation": "Пустые скобки — это синтаксис массива в qs. Оба значения собираются под ключом tags в порядке отправки, в отличие от повторённого обычного ключа, который тоже даёт массив, но читается в коде иначе.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "Как представляются числоподобные значения строки запроса, например ?page=2?",
    "options": [
      "Строкой \"2\", пока обработчик сам её не преобразует",
      "Автоматически числом 2",
      "Булевыми значениями, когда они чисто разбираются",
      "Сохраняются сырыми только при простом разборщике"
    ],
    "correctIndex": 0,
    "explanation": "Разбор строки запроса работает с текстом и никогда не угадывает типы. Преобразование в число — обязанность обработчика, поэтому сравнения нестрогими операторами часто удивляют новичков.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Что даёт расширенный разборщик для глубоко вложенного ?a[b][c]=1?",
    "options": [
      "Плоский ключ \"a[b][c]\"",
      "{\"a\":{\"b\":{\"c\":\"1\"}}} — вложенные объекты",
      "Ошибку, потому что глубина вложенности не поддерживается",
      "Массив, содержащий строку 1"
    ],
    "correctIndex": 1,
    "explanation": "Библиотека qs трактует каждую пару скобок как ещё один уровень вложенности. Результат повторяет скобочную структуру, а строковое значение оказывается в самом глубоком листе.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Почему доверие произвольным вложенным ключам строки запроса опасно при расширенном разборщике?",
    "options": [
      "Вложенные ключи всегда уплощаются до того, как их видят обработчики",
      "Библиотека qs выполняет выражения ключей как код",
      "Скобочные ключи под контролем пользователя формируют структуру объектов и требуют белого списка перед слиянием с моделями",
      "Ключи строки запроса могут напрямую задавать заголовки HTTP-ответа"
    ],
    "correctIndex": 2,
    "explanation": "Скобочная нотация позволяет клиенту диктовать форму объекта. Приложениям следует выбирать известные поля, а не сливать req.query целиком в объекты или фильтры базы данных.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "security",
      "validation"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Появляется ли ключ тела JSON-запроса POST в req.query, когда URL также содержит строку запроса?",
    "options": [
      "Да, ключи тела автоматически сливаются в req.query",
      "Только если разборщик тела не зарегистрирован",
      "Только для тел urlencoded",
      "Нет: req.query отражает только строку запроса URL, данные тела живут в req.body"
    ],
    "correctIndex": 3,
    "explanation": "Источники запроса остаются отдельными: разбор строки запроса читает URL после знака ?, а разборщики тела читают полезную нагрузку. Обработчики выбирают свойство, соответствующее нужным им данным.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Почему мидлвары разбора тела нужно регистрировать до маршрутов, читающих req.body?",
    "options": [
      "Мидлвары выполняются по порядку, поэтому маршрут, зарегистрированный раньше, ответит прежде, чем разборщик заполнит тело",
      "Разборщики активизируются только после ответа первого маршрута",
      "Express загружает разборщики лениво при перезапуске",
      "Маршруты копируют req.body в момент регистрации"
    ],
    "correctIndex": 0,
    "explanation": "Цепочка выполняется в порядке регистрации, и отвечающий маршрут её останавливает. Регистрация разборщиков первой гарантирует, что req.body заполнен до того, как обработчики начнут его проверять.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Что управляет опция inflate у разборщика тела?",
    "options": [
      "Будут ли ответы сжиматься gzip",
      "Будут ли сжатые тела запросов, например gzip, распаковываться перед разбором",
      "Будут ли большие тела потоково записываться на диск",
      "Будет ли JSON красиво печататься"
    ],
    "correctIndex": 1,
    "explanation": "При включённой опции inflate body-parser проверяет Content-Encoding и распаковывает полезные нагрузки gzip или deflate перед разбором. Поэтому клиенты могут безопасно отправлять сжатые тела.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "performance"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Когда выполняется обратный вызов verify у express.json()?",
    "options": [
      "После завершения обработчика маршрута",
      "Только при сбое разбора",
      "После чтения полного сырого тела, но до разбора; получает буфер",
      "При запуске приложения для проверки опций"
    ],
    "correctIndex": 2,
    "explanation": "verify получает сырой буфер и кодировку до запуска JSON.parse. Приложения используют его, чтобы хешировать полезные нагрузки для подписей или заранее отклонять тела выбрасыванием ошибки.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json",
      "security"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Какие формы может принимать опция type у разборщика тела, чтобы решить, что разбирать?",
    "options": [
      "Только точную строку application/json",
      "Регулярное выражение по содержимому тела",
      "Булево значение, включающее или отключающее разбор",
      "Строку, массив типов или функцию-сопоставитель"
    ],
    "correctIndex": 3,
    "explanation": "Сопоставитель может быть одним медиа-типом, несколькими типами в массиве или функцией от запроса. Такая гибкость покрывает вендорные типы JSON и пользовательские условия.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "Какой статус ошибки выдаёт разборщик тела, когда полезная нагрузка превышает его лимит?",
    "options": [
      "413 Payload Too Large, пробрасываемый в обработку ошибок",
      "400 Bad Request для любого слишком большого тела",
      "500, потому что лимиты — это серверные сбои",
      "Никакой ошибки: тело молча обрезается"
    ],
    "correctIndex": 0,
    "explanation": "Превышение настроенного лимита прерывает разбор с ошибкой 413 entity-too-large. Мидлвары обработки ошибок могут сопоставить этот статус ответу для клиента.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "error-handling"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Что происходит, когда express.json() получает некорректный JSON?",
    "options": [
      "Оставляет req.body пустым и продолжает выполнение к маршруту",
      "Пробрасывает синтаксическую ошибку со статусом 400 в обработку ошибок",
      "Автоматически чинит распространённые ошибки JSON",
      "Сам отправляет ответ 413"
    ],
    "correctIndex": 1,
    "explanation": "Сбои JSON.parse оборачиваются и передаются дальше как ошибка 400. Без мидлваров обработки ошибок клиенты видят встроенный ответ об ошибке вместо маршрута.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json",
      "error-handling"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Как несколько разборщиков тела сосуществуют для разных типов содержимого?",
    "options": [
      "Выполняется только первый зарегистрированный разборщик",
      "Типы нужно слить в один вызов разборщика",
      "Каждый разборщик пропускает типы содержимого, которые не совпадают, позволяя поздним разборщикам обработать свои типы",
      "Express автоматически маршрутизирует тела по пути"
    ],
    "correctIndex": 2,
    "explanation": "Сопоставление идёт по Content-Type, поэтому несовпавшие разборщики вызывают next(), не потребляя поток. JSON-разборщик и текстовый разборщик поэтому могут обслуживать одно приложение.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Что получает опция reviver у express.json() во время разбора?",
    "options": [
      "Сырой поток запроса",
      "Объект ответа для форматирования",
      "Заголовки HTTP, управляющие оживлением значений",
      "Каждый ключ и значение во время JSON.parse, позволяя преобразовывать разобранные значения"
    ],
    "correctIndex": 3,
    "explanation": "reviver пробрасывается в JSON.parse как его функция-оживитель. Она может преобразовывать строковые даты, приводить поля к верхнему регистру или отбрасывать ненужные ключи по мере построения объекта.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json",
      "validation"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Какое поведение памяти защищает приложение, использующее разборщики тела по умолчанию с лимитом?",
    "options": [
      "Разборщик буферизует всё совпавшее тело в памяти объёмом до лимита перед разбором",
      "Тела потоково идут прямо в маршруты без буферизации",
      "Тела автоматически сохраняются на диск",
      "Расход памяти не связан с размером тела"
    ],
    "correctIndex": 0,
    "explanation": "Встроенные разборщики накапливают полезную нагрузку, чтобы разобрать и проверить её. Опция limit — это предохранитель, ограничивающий объём, который один запрос может буферизовать.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "security",
      "performance"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Почему запрос GET обычно проходит через express.json() без ошибки, хотя тела у него нет?",
    "options": [
      "Разборщик выдумывает пустое JSON-тело для маршрутов скачивания",
      "Нет полезной нагрузки, которую нужно читать или разбирать, поэтому синтаксическая ошибка не возникает",
      "Запросы GET разборщики отклоняют кодом 405",
      "Разборщик выполняется только на маршрутах POST явно"
    ],
    "correctIndex": 1,
    "explanation": "Разборщики тела читают поток запроса, когда тело присутствует. GET без тела просто продолжает цепочку вместо того, чтобы упасть на разборе JSON.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json",
      "request"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "При строгом режиме express.json() по умолчанию какие значения верхнего уровня JSON принимаются?",
    "options": [
      "Любое значение JSON, включая голые числа и строки",
      "Только объекты, никогда массивы",
      "Только объекты и массивы; примитивы отклоняются",
      "Только массивы, никогда объекты"
    ],
    "correctIndex": 2,
    "explanation": "Строгий режим защищает от примитивных полезных нагрузок верхнего уровня, требуя объект или массив. Голые числа и строки должны явно отключать его через strict: false.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Совпадает ли Content-Type application/json; charset=utf-8 с разборщиком express.json() по умолчанию?",
    "options": [
      "Нет, параметры ломают совпадение типа",
      "Только при заданном reviver",
      "Только для тел больше минимального размера",
      "Да, сопоставление игнорирует параметры charset"
    ],
    "correctIndex": 3,
    "explanation": "Сопоставление медиа-типов сравнивает суть заголовка, поэтому параметры charset не блокируют разбор. Обычные клиенты, отправляющие кодировку, всё равно получают разобранные тела.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Что происходит, когда res.json() передают циклический граф объектов?",
    "options": [
      "JSON.stringify выбрасывает TypeError, который синхронная обработка пробрасывает в мидлвары ошибок",
      "Express обнаруживает циклы и автоматически их разрывает",
      "Циклические ключи молча отбрасываются",
      "Express отправляет обрезанное тело с кодом 200"
    ],
    "correctIndex": 0,
    "explanation": "res.json опирается на JSON.stringify, который не умеет сериализовать циклы. Выброшенный внутри обработчика TypeError перехватывает обработка ошибок Express.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response",
      "error-handling"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Как разбор JSON разрешает дублирующиеся имена членов в одном объекте, например {\"a\":1,\"a\":2}?",
    "options": [
      "Выигрывает первое значение, поздние игнорируются",
      "Выигрывает последнее значение, как велит стандартная семантика JSON.parse",
      "Разбор падает с ошибкой дублирующегося ключа",
      "Оба значения образуют массив под этим ключом"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse присваивает члены по порядку, поэтому повторённое имя перезаписывает раннее значение. Обработчики для таких полезных нагрузок видят поэтому только финальную двойку.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Что делает JSON-разборщик тела с ведущим маркером порядка байтов в полезной нагрузке?",
    "options": [
      "Отклоняет тело как некорректное",
      "Сохраняет BOM как часть первого ключа",
      "Снимает BOM перед разбором, чтобы JSON всё равно разобрался",
      "Пробрасывает BOM обработчикам маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "body-parser убирает ведущий BOM из буферизованного текста перед JSON.parse. Поэтому файлы, сохранённые с BOM, разбираются как обычный JSON.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Как res.json() взаимодействует с пользовательским методом toJSON на отправляемом значении?",
    "options": [
      "toJSON игнорируется в пользу собственных перечислимых ключей",
      "toJSON выполняется только для объектов Date",
      "Express выбрасывает ошибку при наличии toJSON",
      "JSON.stringify чтит toJSON, поэтому сериализуется его возвращённое значение"
    ],
    "correctIndex": 3,
    "explanation": "Поскольку res.json делегирует работу JSON.stringify, применяются стандартные перехватчики toJSON. Объекты поэтому могут управлять своим представлением на проводе точно так же, как при обычном stringify.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Помимо строгого правила верхнего уровня, как express.json() трактует массивы?",
    "options": [
      "Массивы принимаются как допустимые тела верхнего уровня",
      "Массивы отклоняются как примитивы",
      "Массивы преобразуются в объекты с числовыми ключами",
      "Массивам вместо этого нужен разборщик urlencoded"
    ],
    "correctIndex": 0,
    "explanation": "Строгий режим разрешает обе формы контейнеров. Массив JSON верхнего уровня приходит в req.body настоящим массивом, который обработчики могут перебирать напрямую.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Мешают ли пробелы вокруг полезной нагрузки JSON её разбору?",
    "options": [
      "Из-за пробелов полезная нагрузка считается некорректной",
      "JSON.parse терпит окружающие пробелы, поэтому дополненные полезности разбираются обычным образом",
      "Терпится только завершающий пробельный материал",
      "Пробелы копируются в первое строковое значение"
    ],
    "correctIndex": 1,
    "explanation": "Грамматика JSON разрешает незначимые пробелы вокруг значения. Разборщики поэтому принимают дополненные полезности, не меняя полученные данные.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Как сопоставление медиа-типов обрабатывает регистр в значениях Content-Type для JSON-разборщика?",
    "options": [
      "Типы в верхнем регистре никогда не совпадают с разборщиком",
      "Регистр важен только для вендорных суффиксов",
      "Сопоставление типов для медиа-типа не различает регистр",
      "Значение заголовка сравнивается побайтно"
    ],
    "correctIndex": 2,
    "explanation": "Сути MIME не различают регистр, и type-is нормализует значение перед сравнением. Application/JSON поэтому совпадает с JSON-разборщиком точно так же, как строчная форма.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Почему очень большие целые числа в теле JSON могут терять точность в обработчике?",
    "options": [
      "Express округляет все числа в телах",
      "Разборщик по умолчанию хранит числа строками",
      "Потеря точности происходит только в ответах",
      "JSON.parse преобразует числа в double, поэтому целые числа за пределами безопасного диапазона теряют точность"
    ],
    "correctIndex": 3,
    "explanation": "Числа JavaScript — это IEEE double, поэтому целые числа за пределами 2^53 не все представимы точно. API, которым нужны большие идентификаторы, следует отправлять их строками.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers",
      "validation"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Какой Content-Type разбирает express.urlencoded() по умолчанию?",
    "options": [
      "application/x-www-form-urlencoded",
      "application/json",
      "multipart/form-data",
      "text/plain"
    ],
    "correctIndex": 0,
    "explanation": "Разборщик urlencoded совпадает с отправками форм, закодированными парами имя=значение. Прочие медиа-типы он пропускает, оставляя их специализированным разборщикам.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Что использует в качестве движка разбора режим extended: true в express.urlencoded()?",
    "options": [
      "Node querystring с плоскими ключами",
      "Библиотеку qs, включающую вложенные объекты и массивы из скобок",
      "Рукописный цикл с разрезанием по точке с запятой",
      "JSON-разборщик как запасной вариант"
    ],
    "correctIndex": 1,
    "explanation": "Расширенный режим повторно использует qs — тот же движок, что стоит за расширенным разборщиком строки запроса. Скобочная нотация поэтому строит вложенные структуры из плоских полей формы.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers",
      "query"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Какая ошибка возникает, когда форма превышает parameterLimit у express.urlencoded()?",
    "options": [
      "400 Bad Request из-за слишком большого числа параметров",
      "Молчаливое обрезание лишних параметров",
      "413 Payload Too Large, пробрасываемый в обработку ошибок",
      "500, потому что лимиты настроены неверно"
    ],
    "correctIndex": 2,
    "explanation": "Превышение parameterLimit прерывает разбор ошибкой в стиле entity-too-large. Мидлвары обработки ошибок обычно сопоставляют её с кодом 413, чтобы клиент понял, что форма отклонена целиком.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers",
      "error-handling"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "Что определяет опция charset у express.urlencoded()?",
    "options": [
      "Кодировку ответа, которую Express отправляет обратно",
      "Какие типы содержимого принимает разборщик",
      "Максимальное число символов в поле",
      "Как процентно-кодированные байты полей декодируются в строки"
    ],
    "correctIndex": 3,
    "explanation": "Процентно-кодированные байты нужно декодировать с помощью набора символов. Опция charset задаёт это декодирование, по умолчанию — utf-8 для современных отправок форм.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Как декодируется знак плюс в значении формы urlencoded?",
    "options": [
      "В пробел — по правилам кодирования форм",
      "Сохраняется буквальным символом плюса",
      "Отклоняется как недопустимое значение",
      "Превращается в перевод строки"
    ],
    "correctIndex": 0,
    "explanation": "Формат urlencoded резервирует плюс под пробелы в полевых данных. Именно поэтому имена, отправленные из HTML-форм, приходят с плюсом, превращённым обратно в пробелы.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Какое значение получает голое поле формы без знака равенства, как в flag&x=1?",
    "options": [
      "undefined, а ключ опускается",
      "Пустую строку для этого ключа",
      "Буквальный текст flag",
      "Булево true как флаг"
    ],
    "correctIndex": 1,
    "explanation": "Имя поля без знака равенства всё равно регистрируется и держит пустую строку. Проверки наличия поэтому работают, а проверки содержимого видят пустое значение.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Какую форму принимают индексированные ключи вида a[0]=x&a[1]=y при расширенном разборе?",
    "options": [
      "Плоский ключ с буквальным именем a[0]",
      "Отдельные ключи верхнего уровня 0 и 1",
      "Массив под ключом a в порядке индексов",
      "Вложенный объект только со строковыми числовыми ключами"
    ],
    "correctIndex": 2,
    "explanation": "Библиотека qs трактует числовые скобки как индексы массива. Разобранное тело поэтому даёт под ключом a настоящий массив, который обработчики могут перебирать позиционно.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Почему глубоко скобочные поля формы могут быть уязвимостью в расширенном режиме?",
    "options": [
      "Скобки заставляют ответы сериализоваться в XML",
      "Библиотека qs выполняет содержимое скобок как код JavaScript",
      "Вложенные формы вообще нельзя проверять",
      "Клиенты диктуют формы вложенных объектов, поэтому обработчикам следует пропускать поля через белый список, прежде чем им доверять"
    ],
    "correctIndex": 3,
    "explanation": "Расширенный разбор превращает контролируемую атакующим структуру ключей во вложенные объекты. Безопасные обработчики извлекают известные поля, а не сливают req.body в модели целиком.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers",
      "security"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Что использует extended: false вместо qs для тел форм?",
    "options": [
      "Node querystring, оставляющий скобочные ключи буквальными плоскими именами",
      "JSON-разборщик с запасным вариантом для форм",
      "URLSearchParams с ручной вложенностью",
      "Никакого разборщика: extended: false отключает разбор"
    ],
    "correctIndex": 0,
    "explanation": "Не расширенный режим разбирает через querystring, который скобки никогда не интерпретирует. Имена полей приходят ровно в отправленном виде, включая скобки.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Какой выбор разборщика подходит классической HTML-форме, отправляющей только плоские поля?",
    "options": [
      "express.json() с strict: false",
      "express.urlencoded({ extended: false }) для плоского разбора через querystring",
      "express.raw() плюс ручное разрезание",
      "Для отправок форм разборщик не нужен"
    ],
    "correctIndex": 1,
    "explanation": "Классические формы отправляют плоские пары имя=значение, которые querystring обрабатывает напрямую. Расширенный режим добавляет мощность вложенности, не нужную таким формам.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers",
      "views"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Что заполняет upload.single(\"avatar\") в запросе?",
    "options": [
      "req.files — массив всех файлов",
      "req.body.avatar с байтами файла",
      "req.file — единственный файл, отправленный в поле avatar",
      "Объект с ключами по именам полей"
    ],
    "correctIndex": 2,
    "explanation": "Метод single ожидает ровно один файл под указанным полем и отдаёт его как req.file. Дополнительные файлы под другими именами в этот контракт не входят.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Чем upload.array(\"photos\", 4) отличается от upload.single при поступлении файлов?",
    "options": [
      "Хранит файлы под четырьмя разными именами полей",
      "Создаёт по одному req.file на каждый сегмент запроса",
      "Потоково отправляет файлы прямо в ответ",
      "Собирает до четырёх файлов из одного поля в массив req.files"
    ],
    "correctIndex": 3,
    "explanation": "Метод array собирает повторные загрузки из одного поля в один список с необязательным пределом по числу. Обработчики перебирают req.files для каждого загруженного файла.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Какую форму принимает req.files после upload.fields([{ name: \"avatar\" }, { name: \"cover\", maxCount: 2 }])?",
    "options": [
      "Объект с ключами по именам полей, где каждое значение — массив файлов этого поля",
      "Плоский массив всех файлов",
      "Один req.file только для первого поля",
      "Записи req.body с именами avatar и cover"
    ],
    "correctIndex": 0,
    "explanation": "Метод fields группирует загрузки по объявленным именам. Код обращается, например, к файлам обложки как req.files.cover, не смешивая поля друг с другом.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Для чего нужен multer upload.none()?",
    "options": [
      "Полностью отключить multer для маршрута",
      "Разбирать текстовые поля multipart, когда файлы не ожидаются",
      "Отклонять каждый запрос multipart кодом 400",
      "Удалять загруженные файлы после обработки"
    ],
    "correctIndex": 1,
    "explanation": "Метод none запускает разборщик multipart только для текстовых полей и заполняет req.body. Маршруты, принимающие формы с полями, но без вложений, используют его вместо общего разборщика.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Что управляют обратные вызовы destination и filename у diskStorage?",
    "options": [
      "Заголовки ответа для скачивания",
      "К каким маршрутам применяется multer",
      "Каталог записи файлов и имя сохраняемого файла, генерируемое для каждой загрузки",
      "Строку-границу multipart"
    ],
    "correctIndex": 2,
    "explanation": "diskStorage делегирует эти решения обратным вызовам, получающим запрос и файл. Вместе они определяют, куда попадает каждая загрузка и под каким именем.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "deployment"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Как fileFilter может наотрез отклонить загрузку в multer?",
    "options": [
      "Возвратом false из обработчика маршрута",
      "Установкой req.file в null после этого",
      "Выбрасыванием ошибки внутри маршрута после разбора",
      "Вызовом обратного вызова с ошибкой, которая входит в обработку ошибок"
    ],
    "correctIndex": 3,
    "explanation": "fileFilter получает обратный вызов: значение ошибки пробрасывается через мидлвары обработки ошибок Express, а false молча пропускает файл. Возвращаемые значения решение не определяют.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling",
      "validation"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Как мидлвар обработки ошибок отличает отклонение по размеру файла от других сбоев загрузки?",
    "options": [
      "Проверкой значений error.code вроде LIMIT_FILE_SIZE у MulterError",
      "Сравнением текста сообщения ошибки",
      "Осмотром req.file.size после этого",
      "Ошибки разного рода неотличимы"
    ],
    "correctIndex": 0,
    "explanation": "MulterError несёт устойчивый код для каждого вида лимита. Обработчики ветвятся по коду, например LIMIT_FILE_SIZE, а не по хрупкому сопоставлению сообщений.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Что на самом деле гарантирует req.file.mimetype об загруженном файле?",
    "options": [
      "Multer определяет его по байтам файла",
      "Это объявленный клиентом тип части, который может лгать и требует независимой проверки",
      "Он всегда равен расширению сохраняемого файла",
      "Он генерируется Express из имени файла"
    ],
    "correctIndex": 1,
    "explanation": "Multer копирует mimetype, объявленный в заголовках части multipart. Поскольку это объявление контролирует клиент, проверки безопасности должны осматривать ещё и реальное содержимое.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "security",
      "validation"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "В чём главное эксплуатационное предупреждение о memoryStorage для загрузок?",
    "options": [
      "Файлы сами сохраняются между перезапусками",
      "Multer не умеет обрабатывать изображения из памяти",
      "Целые файлы буферизуются в RAM, поэтому лимиты размера необходимы",
      "Хранение в памяти пропускает обратные вызовы fileFilter"
    ],
    "correctIndex": 2,
    "explanation": "Хранение в памяти держит буфер каждого файла в памяти процесса, пока обработчик его не потребит. Без жёстких лимитов размера большие загрузки могут исчерпать RAM.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "performance",
      "security"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Откуда multipart-разборщик получает границу, нужную для разрезания частей формы?",
    "options": [
      "Из параметра строки запроса с именем boundary",
      "Генерируется multer заново на каждый запрос",
      "Из имени первого поля файла",
      "Из заголовка Content-Type запроса"
    ],
    "correctIndex": 3,
    "explanation": "Браузеры помещают токен границы в заголовок multipart Content-Type. Разборщик использует его, чтобы разделять поля и файлы внутри потока тела.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Какие места запроса, кроме тела, могут адресовать цепочки express-validator?",
    "options": [
      "Строку запроса, параметры маршрута и заголовки через query(), param() и header()",
      "Только cookie, потому что остальные места уже разобраны",
      "Только объект ответа",
      "Любое место после запуска разборщика тела"
    ],
    "correctIndex": 0,
    "explanation": "Цепочки явным образом выбирают место: body(), query(), param(), header() и cookie(). Это позволяет проверять идентификаторы в пути и фильтры в строке запроса.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "request",
      "query"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Что описывает каждый объект ошибки внутри validationResult(req).array()?",
    "options": [
      "Только строку сообщения без контекста",
      "Путь неудавшегося поля, его значение, место и сообщение",
      "Стековую трассу для обработчика",
      "Все заголовки запроса"
    ],
    "correctIndex": 1,
    "explanation": "Собранные ошибки несут структурированный контекст: откуда пришло значение, какое поле не прошло проверку, что было отправлено и почему оно не прошло. Клиенты могут сопоставлять сообщения по полям.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "error-handling"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Как пользовательский валидатор custom() в express-validator сигнализирует о неудаче?",
    "options": [
      "Самостоятельным вызовом res.status()",
      "Установкой req.invalid = true",
      "Возвратом false или выбрасыванием/отклонением с сообщением",
      "Пользовательские валидаторы не умеют проваливать цепочку"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательская логика сообщает о результате возвращённым значением или выброшенной ошибкой, которую цепочка превращает в ошибку проверки. Возврат true принимает значение.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Что требует oneOf([chainA, chainB]) для прохождения запроса?",
    "options": [
      "Обе цепочки должны пройти полностью",
      "Ровно первая цепочка должна присутствовать",
      "Ни одна цепочка не может запускать санитайзеры",
      "Должна пройти хотя бы одна из альтернативных цепочек"
    ],
    "correctIndex": 3,
    "explanation": "oneOf выражает требования вида «то или другое», например контактные данные — email или телефон. Неудача каждой альтернативы порождает сгруппированные ошибки проверки.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Что даёт пользователям express-validator функция checkSchema(schemaObject)?",
    "options": [
      "Декларативный объект, описывающий поля и их валидаторы и санитайзеры",
      "Генерацию схемы базы данных из маршрутов",
      "Автоматическую отрисовку HTML-форм",
      "Генерацию документа OpenAPI"
    ],
    "correctIndex": 0,
    "explanation": "checkSchema строит цепочки из обычного объектного отображения правил полей. Это удобно, когда весь контракт полезной нагрузки нужно держать читаемым в одной декларативной структуре.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Почему порядок цепочки между trim() и валидатором длины имеет значение?",
    "options": [
      "Валидаторы всегда выполняются до санитайзеров независимо от порядка",
      "Шаги идут слева направо, поэтому обрезка первой проверяет уже обрезанное значение",
      "Санитайзеры собираются и применяются после всей проверки",
      "Порядок в express-validator никогда не важен"
    ],
    "correctIndex": 1,
    "explanation": "Цепочка — это конвейер, исполняемый в порядке объявления. Постановка trim перед isLength измеряет очищенную строку, а обратный порядок измеряет сырую.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Как body(\"age\").isInt({ min: 18 }) трактует строку \"41\" из JSON или форм?",
    "options": [
      "Не проходит, потому что age должен быть числом JSON",
      "Автоматически преобразует и сохраняет число",
      "Проходит, потому что проверка целого числа принимает числовые строки в допустимом диапазоне",
      "Проверяет только настоящие целые числа, а не строки"
    ],
    "correctIndex": 2,
    "explanation": "Проверки целого числа в Validator.js работают со строковой формой, поэтому \"41\" удовлетворяет проверке диапазона. Преобразование в число остаётся отдельным шагом санитайзера toInt.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Что optional() делает с остатком цепочки, когда поле равно undefined?",
    "options": [
      "Проваливает поле как отсутствующее обязательное",
      "Заменяет значение пустой строкой",
      "Останавливает всю цепочку мидлваров",
      "Пропускает оставшиеся валидаторы и санитайзеры для этого поля"
    ],
    "correctIndex": 3,
    "explanation": "optional помечает поле как допустимо отсутствующее. Отсутствующие значения обходят следующие шаги вместо того, чтобы порождать ошибки, а присутствующие по-прежнему проверяются.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Отвечают ли цепочки проверки клиенту автоматически при неудачном значении?",
    "options": [
      "Нет, они записывают ошибки, которые обработчик должен осмотреть через validationResult",
      "Да, они сразу отправляют 400 со всеми ошибками",
      "Только в производственном режиме",
      "Только при наличии bail()"
    ],
    "correctIndex": 0,
    "explanation": "Цепочки — обычные мидлвары, собирающие неудачи на запросе. Отправка ответа остаётся за кодом приложения после проверки validationResult(req).",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Какова роль matchedData(req) после успешной проверки в обработчике?",
    "options": [
      "Возвращает всё тело запроса без фильтрации",
      "Возвращает только поля, охваченные цепочками, очищенные и готовые к доверию",
      "Повторно запускает все валидаторы и сообщает об ошибках",
      "Сериализует ошибки для ответа"
    ],
    "correctIndex": 1,
    "explanation": "matchedData извлекает объявленные поля после запуска санитайзеров. Обработчики могут сохранять это подмножество, не принимая непроверенных лишних свойств.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Что такое req.cookies, когда мидлвар cookie-parser так и не зарегистрировали?",
    "options": [
      "Пустой объект, разобранный самим Express",
      "Сырая строка всех cookie",
      "undefined, потому что ядро Express не разбирает заголовки Cookie в объект",
      "Cookie из app.locals по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "Разбор cookie — работа мидлвара, а не поведение ядра Express. Без cookie-parser обработчикам приходится читать сырой заголовок через req.get(\"cookie\") самостоятельно.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "middleware",
      "request"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Какой Path по умолчанию res.cookie даёт cookie, когда опция path не задана?",
    "options": [
      "Только текущий путь маршрута",
      "Никакого атрибута Path — только для документа задавшей страницы",
      "Значение app.locals.path",
      "Корневой путь /, чтобы она отправлялась для совпадающих путей по всему сайту"
    ],
    "correctIndex": 3,
    "explanation": "Express по умолчанию ставит путь cookie равным /. Браузеры поэтому прикладывают cookie к запросам по всему сайту, а не только ниже отвечающего маршрута.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Почему res.clearCookie должен повторять исходную опцию path, чтобы удалить cookie?",
    "options": [
      "Браузеры ключуют cookie по имени, пути и домену, поэтому несовпадающие атрибуты создают другую cookie вместо удаления",
      "Очистка вообще игнорирует опции",
      "clearCookie работает только в том же обработчике маршрута",
      "Path нужна, чтобы подписать удаление"
    ],
    "correctIndex": 0,
    "explanation": "Удаление — это само по себе Set-Cookie с истёкшей датой для конкретной тройки имя-путь-домен. Другой путь мимо сохранённой cookie её не задевает, и она остаётся живой.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Когда браузеры удерживают cookie SameSite=Strict?",
    "options": [
      "Только на междоменных запросах POST",
      "На междоменных запросах в общем случае, включая переходы верхнего уровня с другого сайта",
      "Только когда cookie подписана",
      "Никогда: Strict ведёт себя как Lax с лишними флагами"
    ],
    "correctIndex": 1,
    "explanation": "Strict запрещает междоменную отправку практически во всех контекстах, поэтому классический первый визит по ссылке из письма приходит без cookie. Lax — вариант, разрешающий безопасные GET верхнего уровня.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Что должно сопровождать SameSite=None, чтобы современные браузеры приняли cookie?",
    "options": [
      "httpOnly должен быть false",
      "Подписанное значение",
      "Атрибут Secure, чтобы cookie путешествовала только по HTTPS",
      "Max-Age меньше одного часа"
    ],
    "correctIndex": 2,
    "explanation": "None зарезервирован для междоменных контекстов вроде встраиваний и требует Secure. Cookie None без Secure современные браузеры отклоняют наотрез.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security",
      "response"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Как Express трактует опцию maxAge cookie?",
    "options": [
      "В секундах, как значение заголовка Max-Age",
      "Как абсолютную метку времени Unix",
      "Игнорирует, если не задан expires",
      "В миллисекундах, преобразуя в дату Expires и секунды Max-Age"
    ],
    "correctIndex": 3,
    "explanation": "Express принимает maxAge в миллисекундах и выводит для заголовка Set-Cookie и Expires, и Max-Age. Значение вроде 60000 поэтому означает одну минуту, а не часы.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Как обрабатываются значения cookie с пробелами или точками с запятой в res.cookie?",
    "options": [
      "Процентно кодируются при установке и декодируются обратно cookie-parser при чтении",
      "Отправляются сырыми, ломая разбор заголовка",
      "Отклоняются с TypeError",
      "Автоматически разрезаются на несколько cookie"
    ],
    "correctIndex": 0,
    "explanation": "Express кодирует значения для безопасной передачи в заголовке. cookie-parser обращает кодирование вспять, поэтому обработчики видят исходный текст с пробелами как есть.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response",
      "request"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Каким условиям должна удовлетворять cookie с префиксом __Host-, чтобы браузеры её приняли?",
    "options": [
      "Подписанное значение и SameSite Lax",
      "Задан Secure, Path=/ и нет атрибута Domain",
      "httpOnly равен false и короткий Max-Age",
      "Значение Domain для поддомена"
    ],
    "correctIndex": 1,
    "explanation": "Префикс — это контракт, навязываемый браузером: только HTTPS, привязка к точному хосту-отправителю и отправка везде на этом хосте. Серверы так защищают cookie от подделки с других поддоменов.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security",
      "response"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Как подписанная cookie защищает своё значение от подделки?",
    "options": [
      "Шифрованием значения секретом",
      "Хранением значения на стороне сервера",
      "Добавлением подписи, которая не проходит проверку при изменении значения; значение при этом остаётся читаемым",
      "Хешированием имени cookie"
    ],
    "correctIndex": 2,
    "explanation": "Подпись даёт целостность, а не конфиденциальность: значение может прочитать любой, но изменённые копии не проходят проверку. Чувствительным данным по-прежнему место на стороне сервера за непрозрачным идентификатором.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security",
      "sessions"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Чем постоянная cookie отличается от сессионной в опциях res.cookie?",
    "options": [
      "Постоянные cookie всегда подписаны",
      "Сессионные cookie живут в памяти сервера",
      "Постоянность определяет только имя cookie",
      "Expires или Max-Age за пределами закрытия браузера делают её постоянной; пропуск обоих делает cookie сессионной"
    ],
    "correctIndex": 3,
    "explanation": "Без атрибутов срока браузер выбрасывает cookie в конце сессии. Установка Max-Age или Expires продлевает срок её жизни за пределы перезапусков.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "sessions",
      "response"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Как res.render(\"users/list\") находит свой файл шаблона?",
    "options": [
      "Разрешает users/list внутри каталогов views и дописывает расширение движка",
      "Ищет по сегментам пути запроса",
      "Спрашивает роутер о совпадающем маршруте",
      "Загружает файл из app.locals.views"
    ],
    "correctIndex": 0,
    "explanation": "Имена представлений — это пути файлов относительно настроенных мест views. Подкаталоги сохраняются, а зарегистрированное расширение движка дописывается, когда его опустили.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Какая ошибка возникает у res.render(\"index\"), когда движок представлений по умолчанию не задан, а имя не имеет расширения?",
    "options": [
      "Express автоматически сформирует ответ в формате JSON",
      "Не указан движок по умолчанию и не предоставлено расширение",
      "404 от движка шаблонов",
      "Процесс завершается при запуске"
    ],
    "correctIndex": 1,
    "explanation": "Без расширения Express не может вывести движок, а без настройки view engine значения по умолчанию нет. Отрисовка не пройдёт, пока не зададут хотя бы одно из двух.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines",
      "error-handling"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Что меняется, когда res.render получает обратный вызов третьим аргументом?",
    "options": [
      "Обратный вызов заменяет движок шаблонов",
      "Отрисовка становится асинхронной в другом потоке",
      "Express передаёт готовый HTML или ошибку в обратный вызов вместо автоматической отправки",
      "Слияние данных полностью обходится"
    ],
    "correctIndex": 2,
    "explanation": "Форма с обратным вызовом — ручной режим: после получения разметки вызывающий код сам решает статус, заголовки и отправку. Его отсутствие восстанавливает автоматическую отправку у res.render.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "В каком порядке ищутся каталоги, когда настройка views — массив?",
    "options": [
      "В обратном порядке регистрации",
      "Параллельный поиск, выигрывает новейший файл",
      "Ищется только последний каталог",
      "В порядке массива: используется первый каталог, содержащий представление"
    ],
    "correctIndex": 3,
    "explanation": "Express пробует каждый каталог views в заданном порядке и использует первое совпадение. Ранние записи поэтому затеняют одноимённые шаблоны в поздних.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "app"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Почему имена представлений в res.render должны идти из серверного кода, а не из сырого пользовательского ввода?",
    "options": [
      "Имена разрешаются как пути файлов, поэтому сегменты ../ могут выйти за пределы области views и отрисовать непреднамеренные шаблоны",
      "Пользовательский ввод движки всегда экранируют как HTML",
      "Express отклоняет все пользовательские имена представлений при разборе",
      "Отрисовка пользовательских имён влияет только на заголовок"
    ],
    "correctIndex": 0,
    "explanation": "Имя представления становится файловым путём под каталогами views. Недоверенный ввод с ../ может указать за их пределы, поэтому нужны имена шаблонов из белого списка.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "security"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Кто предоставляет макеты и фрагменты в настройке представлений Express?",
    "options": [
      "Ядро Express автоматически сливает файлы макетов",
      "Синтаксис движка шаблонов, например extends и include, собирает их из шаблонов",
      "app.locals определяет файлы макетов",
      "Роутер поставляет родительские шаблоны"
    ],
    "correctIndex": 1,
    "explanation": "Express только находит и отрисовывает названный шаблон. Возможности композиции вроде наследования и включений принадлежат языку движка, на котором написан шаблон.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "В какой форме записывается значение настройки view engine?",
    "options": [
      "Полный путь модуля с именем пакета",
      "Имя файла вместе с расширением",
      "Расширение без ведущей точки, например pug",
      "URL на документацию движка"
    ],
    "correctIndex": 2,
    "explanation": "Настройка держит одно лишь расширение, которое Express должен дописывать и сопоставлять. Оно использует эту строку, чтобы найти или загрузить движок для имён представлений без расширения.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines",
      "app"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Какой Content-Type несёт успешный ответ res.render?",
    "options": [
      "application/json независимо от вывода шаблона",
      "Никакого типа содержимого, оставляя клиентам угадывать",
      "Расширение файла шаблона в качестве типа",
      "text/html; charset=utf-8, записанный перед разметкой"
    ],
    "correctIndex": 3,
    "explanation": "Отрисованные представления — HTML-документы, поэтому Express по умолчанию ставит ответу тип text/html с кодировкой utf-8. Обработчики, переопределяющие его, должны делать это осознанно.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Как каталог views соотносится с рабочим каталогом процесса, когда задан относительным путём?",
    "options": [
      "Относительное значение разрешается от process.cwd(), как и прочие относительные пути",
      "Оно автоматически разрешается относительно входного файла приложения",
      "Оно разрешается от первого файла маршрута",
      "Относительные настройки views отклоняются"
    ],
    "correctIndex": 0,
    "explanation": "Относительные файловые настройки в Express привязаны к текущему рабочему каталогу. Развёртывания поэтому предпочитают абсолютные соединения, чтобы избежать сюрпризов с cwd.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "deployment",
      "app"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Что делает отрисовка представления в отношении значений, отсутствующих во всех слоях locals?",
    "options": [
      "Express автоматически вставляет объекты запроса и ответа",
      "Неопределённые переменные — ошибки движка или пустой вывод в зависимости от движка, а не поставка Express",
      "Отсутствующие значения по умолчанию берутся из параметров маршрута",
      "Express читает их из параметров строки запроса"
    ],
    "correctIndex": 1,
    "explanation": "Express передаёт слитые locals, но ничего больше не выдумывает. Ошибка ли это из-за отсутствующего имени или пустой вывод — решает семантика движка шаблонов.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "locals",
      "template-engines"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Какое свойство Express ищет в модуле движка шаблонов, чтобы использовать его как функцию отрисовки?",
    "options": [
      "renderFile",
      "engine",
      "__express",
      "compile"
    ],
    "correctIndex": 2,
    "explanation": "Модули движков выставляют свою функцию отрисовки файлов как __express. Express вызывает это свойство с путём, опциями и обратным вызовом при отрисовке файлов с его расширением.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Что является первым аргументом, передаваемым пользовательской функции движка?",
    "options": [
      "Строка исходника шаблона",
      "Объект запроса",
      "Объект ответа",
      "Абсолютный путь к разрешённому файлу шаблона"
    ],
    "correctIndex": 3,
    "explanation": "Express передаёт движкам путь к файлу, а не его содержимое. Движок сам читает и компилирует файл, прежде чем вызвать обратный вызов с результатом.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Как пользовательский движок сообщает об успешной отрисовке через свой обратный вызов?",
    "options": [
      "Вызовом callback(null, html) по завершении отрисовки",
      "Синхронным возвратом строки HTML",
      "Прямой записью в res",
      "Установкой options.output"
    ],
    "correctIndex": 0,
    "explanation": "Контракт обратного вызова — (err, renderedString). Движки при необходимости вызывают его асинхронно и предоставляют Express отправить результат или пробросить его дальше соответственно.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views",
      "response"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Что происходит при отрисовке файла .pug, когда движок не зарегистрирован, но пакет pug установлен?",
    "options": [
      "Express отказывает, пока не вызовут app.engine",
      "Express требует модуль с именем расширения и использует его __express",
      "Express откатывается к отрисовке обычным текстом",
      "Express сам скачивает движок из npm"
    ],
    "correctIndex": 1,
    "explanation": "Незарегистрированные расширения разрешаются требованием пакета с именем расширения. Установленные движки вроде pug или ejs поэтому работают без явной регистрации.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Какая часть имени файла шаблона выбирает движок при res.render?",
    "options": [
      "Имя каталога views",
      "Маршрут, который его отрисовывает",
      "Расширение файла с откатом к движку представлений по умолчанию",
      "Первый ключ locals"
    ],
    "correctIndex": 2,
    "explanation": "Поиск движка зависит от расширения разрешённого файла. Явное расширение в имени представления перекрывает настройку движка по умолчанию.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Какие дополнительные данные движки получают внутри аргумента options от Express?",
    "options": [
      "Только локальные переменные шаблона",
      "Заголовки HTTP запроса",
      "Весь стек мидлваров",
      "Настройки, включая views и view engine, плюс сведения о кэше и _locals"
    ],
    "correctIndex": 3,
    "explanation": "Express дополняет options настройками приложения и метаданными отрисовки перед вызовом движка. Движки могут чтить settings.cache, решая, повторно ли использовать скомпилированные шаблоны.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views",
      "app"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Какую проблему библиотека consolidate.js решает для движков шаблонов Express?",
    "options": [
      "Оборачивает множество движков в единый согласованный интерфейс в стиле __express",
      "Заменяет роутер Express",
      "Компилирует маршруты в шаблоны",
      "Раздаёт статические каталоги views"
    ],
    "correctIndex": 0,
    "explanation": "Разные движки выставляют разные API. Consolidate нормализует их, чтобы app.engine одним единообразным контрактом регистрировал любой поддерживаемый движок.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "Как движок, выполняющий асинхронное чтение файлов, должен завершать свою работу?",
    "options": [
      "Возвратом промиса, который Express ждёт во всех версиях",
      "Вызовом своего обратного вызова ровно один раз по завершении чтения",
      "Записью в stdout для перехвата Express",
      "Вызовом next() на запросе"
    ],
    "correctIndex": 1,
    "explanation": "Контракт движка основан на обратном вызове. По завершении асинхронной работы движок один раз вызывает обратный вызов с ошибкой либо с отрисованной строкой.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "async-handlers"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Как Express сигнализирует движку ожидания кэширования шаблонов в production?",
    "options": [
      "Специальным заголовком окружения в ответах",
      "Он никогда не информирует движки о кэшировании",
      "Флагом cache в опциях движка при включённом кэшировании представлений",
      "Установкой NODE_ENV только внутри options"
    ],
    "correctIndex": 2,
    "explanation": "Когда кэширование представлений включено, Express передаёт этот факт в опциях, чтобы движки могли повторно использовать скомпилированные шаблоны. При разработке локально флаг обычно выключен.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views",
      "performance"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Куда попадает ошибка, переданная в обратный вызов движка, при обычном вызове res.render?",
    "options": [
      "Печатается, и отрисовка продолжается с пустым HTML",
      "Становится телом ответа со статусом 200",
      "Проглатывается, если шаблон частично отрисовался",
      "Пробрасывается в обработку ошибок вместо отправки ответа"
    ],
    "correctIndex": 3,
    "explanation": "Ошибки обратного вызова движка прерывают отрисовку и уходят в обработку ошибок Express. Клиенты поэтому получают ответ с ошибкой, а не частичную разметку.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views",
      "error-handling"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Каков срок жизни значений, сохранённых в res.locals?",
    "options": [
      "Один цикл запрос–ответ, затем отбрасываются",
      "Время жизни процесса, общие для всех посетителей",
      "До перезапуска сервера",
      "Автоматически сохраняются в cookie браузера"
    ],
    "correctIndex": 0,
    "explanation": "Каждый ответ получает свежий объект locals для своего цикла отрисовки. Значения, установленные для одного посетителя, никогда не протекают в запрос другого посетителя.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "response",
      "views"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Почему изменение app.locals из обработчиков запросов опасно?",
    "options": [
      "app.locals замораживается после запуска",
      "app.locals общий для всего процесса, поэтому одно изменение в запросе влияет на каждый следующий запрос",
      "Изменения выбрасывают ошибку в строгом режиме",
      "app.locals принимает только строки"
    ],
    "correctIndex": 1,
    "explanation": "Локальные переменные приложения живут на долгоживущем объекте приложения. Запись туда данных на каждый запрос создаёт гонки между параллельными пользователями и загрязняет поздние отрисовки.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "app",
      "security"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Когда один и тот же ключ есть в app.locals, res.locals и опциях отрисовки, какое значение выигрывает в шаблоне?",
    "options": [
      "app.locals как самое старое значение",
      "res.locals всегда выигрывает у опций отрисовки",
      "Опции вызова отрисовки, наложенные последними поверх остальных",
      "Первый вставленный ключ в порядке объекта по всем слоям"
    ],
    "correctIndex": 2,
    "explanation": "Express сливает сначала локальные переменные приложения, затем ответа, затем явные опции отрисовки. Поздние слои перекрывают ранние для дублирующихся ключей.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Как можно поделиться вспомогательными функциями шаблонов со всеми представлениями?",
    "options": [
      "Вспомогательные функции нужно встраивать в каждый шаблон",
      "Express даёт вспомогательные функции через res.locals только на маршрут",
      "Вспомогательные функции регистрируются в стеке роутера",
      "Прикреплением функций к app.locals"
    ],
    "correctIndex": 3,
    "explanation": "Locals — обычные значения, включая функции. Помещение форматтера в app.locals делает его вызываемым из всех шаблонов на всё время жизни приложения.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views",
      "app"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Какой приём поставляет текущего пользователя всем шаблонам после мидлвара аутентификации?",
    "options": [
      "Установка res.locals.currentUser в мидлваре до маршрутов",
      "Сохранение пользователей в app.locals при входе",
      "Передача locals через строку запроса",
      "Чтение сессий внутри шаблонов"
    ],
    "correctIndex": 0,
    "explanation": "Мидлвар аутентификации может один раз на запрос скопировать пользователя в res.locals. Каждая следующая отрисовка затем видит currentUser без прокладки через каждый обработчик.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "authentication",
      "middleware"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Что происходит с изменениями app.locals, внесёнными после начала обработки запросов сервером?",
    "options": [
      "Поздние отрисовки не задеваются, потому что locals снимается при запуске",
      "Последующие отрисовки видят новые значения, потому что тот же объект сливается каждый раз",
      "Изменения требуют перезапуска для регистрации",
      "app.locals становится доступным только для чтения после listen"
    ],
    "correctIndex": 1,
    "explanation": "Express читает живой объект app.locals при каждом слиянии перед отрисовкой. Изменения поэтому вступают в силу для следующих запросов без всякого перезапуска.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "app",
      "views"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Появляются ли значения res.locals где-нибудь в обычном ответе res.send(\"text\")?",
    "options": [
      "Да, Express добавляет диагностику locals",
      "Только если текст совпадает с именем представления",
      "Нет, locals питают только слияние при отрисовке шаблонов",
      "Locals также сериализуются в JSON-ответы"
    ],
    "correctIndex": 2,
    "explanation": "Locals существуют ради конвейера отрисовки. Отправка буквальной строки полностью обходит шаблоны, поэтому сохранённые locals на это тело не влияют.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "response",
      "views"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Какой слой locals подходит разовому заголовку страницы, передаваемому одним обработчиком?",
    "options": [
      "app.locals.title, меняемый на каждый обработчик",
      "Настройки res.render на приложении",
      "Параметры строки запроса с именем title",
      "Аргумент options именно этого вызова res.render"
    ],
    "correctIndex": 3,
    "explanation": "Опции отрисовки ограничены одним вызовом шаблона и выигрывают по приоритету. Они — подходящий носитель для значений, уникальных для отрисовки этой страницы.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Как Express комбинирует app.locals, когда подприложение отрисовывает через своего родителя?",
    "options": [
      "Locals отрисовывающего приложения участвуют в слитых значениях по умолчанию для его представлений",
      "Locals подприложения полностью заменяют locals родителя, включая настройки",
      "Locals родителя недоступны внутри подприложений",
      "Locals сливаются только на первом запросе"
    ],
    "correctIndex": 0,
    "explanation": "Отрисовка сливает locals приложения, выполняющего отрисовку. Подприложения дают свои значения по умолчанию, а слои родителя всё ещё могут выравнивать значения области запроса.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "sub-apps",
      "views"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Что происходит, если res.locals присваивают не объект, например строку, в мидлваре?",
    "options": [
      "Express автоматически преобразует его в объект",
      "Слияние ожидает объект, поэтому шаблоны могут упасть или вести себя непредсказуемо",
      "Присвоения молча игнорируются",
      "Он становится app.locals для всех запросов"
    ],
    "correctIndex": 1,
    "explanation": "res.locals создаётся объектом, чьи свойства становятся переменными шаблона. Замена его целиком ломает основанный на свойствах контракт, на который опирается Express.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "middleware",
      "views"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Почему хешированные имена статических файлов хорошо сочетаются с очень долгими сроками кэширования?",
    "options": [
      "Хеши сжимаются лучше обычных имён",
      "Хешированные файлы обходят статический мидлвар",
      "Изменение содержимого даёт новое имя файла, поэтому кэшированные копии под старым именем никогда не устаревают для новых развёртываний",
      "Только хешированные файлы могут нести ETag"
    ],
    "correctIndex": 2,
    "explanation": "Фингерпринтинг заставляет URL меняться ровно тогда, когда меняется содержимое. Кэши поэтому могут держать ресурс год, не отдавая устаревших байтов после развёртывания.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "deployment"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Как опция maxAge, передаваемая express.static, соотносится с заголовком Cache-Control?",
    "options": [
      "Выдаётся как есть в секундах",
      "Задаёт только дату заголовка Expires",
      "Отключает кэширование при ненулевом значении",
      "Миллисекунды на входе, секунды на выходе в max-age"
    ],
    "correctIndex": 3,
    "explanation": "serve-static принимает maxAge в миллисекундах ради удобства в JavaScript. Выдаваемая директива Cache-Control max-age преобразуется в целые секунды.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files",
      "performance"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "Что валидаторы ETag и Last-Modified дают повторному запросу статического ресурса?",
    "options": [
      "Недорогой ответ 304, когда кэшированная копия ещё актуальна, без повторной загрузки",
      "Автоматическое сжатие файла",
      "Отрисовку ресурса на стороне сервера",
      "Постоянное хранение в браузере"
    ],
    "correctIndex": 0,
    "explanation": "Валидаторы позволяют кэшам спросить, свежа ли их копия. Совпавшие валидаторы дают безтелесный ответ 304, экономя передачу при сохранении проверки свежести.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "request"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Каков риск годового Cache-Control на нехешированном имени таблицы стилей?",
    "options": [
      "Браузеры отклоняют сроки дольше дня",
      "После развёртывания пользователи сохраняют устаревшую кэшированную таблицу стилей, потому что URL никогда не менялся",
      "Сервер больше не может журналировать хиты",
      "Express удаляет файл через год"
    ],
    "correctIndex": 1,
    "explanation": "Долгие сроки доверяют тому, что URL версионирован. Без отпечатка развёртывания не могут заставить клиентов быстро перечитать изменённый файл.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "deployment"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Почему директивы кэширования публичных и приватных ресурсов должны различаться?",
    "options": [
      "Приватные ресурсы нельзя сжимать",
      "CDN кэшируют только приватные ответы",
      "Общие кэши могут хранить публичные ответы для всех, а пользовательским ресурсам нужна приватная обработка или no-store",
      "Публичные ресурсы всегда должны иметь отпечаток"
    ],
    "correctIndex": 2,
    "explanation": "Видимость в Cache-Control говорит посредникам, что им разрешено хранить. Пометка персонализированных ресурсов как публичных рискует утечкой ресурса одного пользователя другому через общий кэш.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "security",
      "performance"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Что на самом деле разрешает кэшам Cache-Control: no-cache?",
    "options": [
      "Никогда ничего не хранить",
      "Пропускать сохранение только изображений",
      "Вечно отдавать устаревшие копии",
      "Хранить ответ, но перепроверять перед повторным использованием"
    ],
    "correctIndex": 3,
    "explanation": "no-cache — директива повторной проверки в отличие от no-store, запрещающего хранение. Сохранённые копии остаются пригодны после успешной проверки свежести у источника.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Переговаривает ли express.static автоматически предварительно сжатого соседа .gz при Accept-Encoding: gzip?",
    "options": [
      "Нет, статическая отдача отправляет файл как есть; сжатие требует другой обработки",
      "Да, отдаёт filename.gz при его наличии",
      "Только для файлов .js",
      "Только когда задан maxAge"
    ],
    "correctIndex": 0,
    "explanation": "У serve-static переговоров о вариантах кодирования содержимого нет. Предварительно сжатым соседям нужен мидлвар сжатия или правила CDN перед Express.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "static-files"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Какую возможность ответы статических файлов дают медиаклиентам, ищущим позицию перемотки?",
    "options": [
      "Только загрузки целых файлов по GET",
      "Поддержку запросов Range с возвратом части содержимого кодом 206",
      "Транскодирование на стороне сервера на лету",
      "Автоматическую потоковую передачу чанками каждого файла"
    ],
    "correctIndex": 1,
    "explanation": "Нижележащий отправитель чтит заголовки Range, возвращая диапазоны байтов с Content-Range. Медиаплееры используют это, чтобы перематывать без загрузки целых файлов.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "streaming",
      "request"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Почему секреты и исходники следует держать вне корневого каталога статики?",
    "options": [
      "Статические корни медленнее при большом числе файлов",
      "Express загружает статические корни в реестры npm",
      "Всё помещённое туда становится доступно для скачивания из интернета методом угадывания URL",
      "Секреты замедляют сжатие ресурсов"
    ],
    "correctIndex": 2,
    "explanation": "Статический корень — граница публикации: его содержимое отдаётся как есть. Конфигурации и деревья исходников принадлежат другому месту, чтобы они никогда не были достижимы из веба.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "security",
      "static-files"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Как приём сброса кэша строкой запроса вроде /app.css?v=2 соотносится с хешированными именами файлов?",
    "options": [
      "Они идентичны и взаимозаменяемы",
      "Приёмы со строкой запроса игнорируются всеми кэшами",
      "Хешированные файлы вообще нельзя кэшировать надолго",
      "Оба меняют URL при изменении содержимого, но хешированные имена также несут идентичность содержимого в самом пути"
    ],
    "correctIndex": 3,
    "explanation": "Оба приёма версионируют URL, но отпечатки привязывают имя к самим байтам и переживают прокси, срезающие строку запроса. Оба целятся в то, чтобы при развёртывании выбыли устаревшие кэшированные копии.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "deployment"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "В чём разница между аутентификацией и авторизацией в API Express?",
    "options": [
      "Аутентификация удостоверяет личность; авторизация решает, что этой личности дозволено",
      "Это синонимы с разным написанием",
      "Авторизация проверяет пароли, а аутентификация назначает роли",
      "Ни то ни другое не принадлежит мидлварам"
    ],
    "correctIndex": 0,
    "explanation": "Аутентификация отвечает на вопрос «кто вы», порождая статусы вроде 401 при её отсутствии. Авторизация отвечает, вправе ли эта личность действовать, порождая 403 при нехватке прав.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "Почему адаптивные хеши паролей вроде bcrypt или argon2 предпочтительнее быстрых хешей вроде SHA-256?",
    "options": [
      "Быстрые хеши длиннее и их труднее хранить",
      "Адаптивные хеши можно намеренно сделать дорогими, замедляя офлайн-подбор после утечки",
      "Они обратимо шифруют пароли для восстановления",
      "Они полностью устраняют нужду в солях"
    ],
    "correctIndex": 1,
    "explanation": "Стоимость хеширования пароля настраиваема, поэтому каждая попытка угадывания дорогая. Быстрые универсальные хеши позволяют атакующим проверять миллиарды вариантов в секунду по украденной базе.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "Почему пароли нельзя хранить открытым текстом или обратимо зашифрованными?",
    "options": [
      "Открытый текст слишком длинный для баз данных",
      "Шифрование незаконно для хранения паролей",
      "Утечка базы тогда напрямую открывает все учётные данные и даёт немедленный захват аккаунтов",
      "Открытые пароли ломают сессии"
    ],
    "correctIndex": 2,
    "explanation": "Утечки не должны вручать атакующим пригодные пароли. Одностороннее адаптивное хеширование означает, что утёкшая база даёт лишь дорогую работу подбора, а не мгновенные входы.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "Почему процедуры проверки пароля избегают сравнения секретов со строковым выходом на первом несовпадении?",
    "options": [
      "Ранний выход измеримо медленнее в JavaScript",
      "Сравнение строк меняет значения хешей",
      "Ранний выход портит сохранённый хеш",
      "Экономия по времени короткого замыкания может выдать, сколько секрета совпало, поэтому сравнения используют операции с постоянным временем"
    ],
    "correctIndex": 3,
    "explanation": "Разницы во времени посимвольного сравнения можно измерить за много попыток. Сравнение за постоянное время и библиотечные функции compare закрывают атакующим этот побочный канал.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "Что происходит с введённым паролем при проверке входа по хешу bcrypt?",
    "options": [
      "Он хешируется с сохранёнными параметрами соли и сравнивается с сохранённым хешем",
      "Он расшифровывается и сравнивается как текст",
      "Он сохраняется в сессии для последующих проверок",
      "Он отправляется в базу для сопоставления на равенство"
    ],
    "correctIndex": 0,
    "explanation": "Проверка пересчитывает хеш кандидата, используя параметры, встроенные в сохранённый хеш. Равенство хешей доказывает знание пароля, никогда его не раскрывая.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security",
      "sessions"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "Что должен делать мидлвар-сторож маршрута при отсутствующих или неверных учётных данных?",
    "options": [
      "Вызвать next() и оставить решение обработчикам",
      "Завершить ответ кодом 401 до запуска защищённых обработчиков",
      "Перенаправлять на страницу входа каждого API-клиента",
      "Установить cookie и продолжить"
    ],
    "correctIndex": 1,
    "explanation": "Сторожа останавливают неаутентифицированные запросы на короткой дистанции, чтобы защищённый код никогда не выполнялся. API отвечают 401, а браузерные приложения вместо этого могут перенаправлять, но обработчик всё равно не должен запускаться.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "middleware",
      "security"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "Почему токены доступа обычно короткоживущие рядом с отдельным механизмом обновления?",
    "options": [
      "Короткие токены меньше передавать",
      "Refresh-токенам хранение никогда не нужно",
      "Окно компрометации сужается: украденный доступ быстро истекает, а обновление выдаётся под контролем",
      "Истечение устраняет нужду в проверках авторизации"
    ],
    "correctIndex": 2,
    "explanation": "Bearer-токены действуют как пароли до истечения срока. Короткое время жизни доступа ограничивает ущерб от утечки, а потоки обновления позволяют законным пользователям молча продлевать доступ.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security",
      "sessions"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "Что добавляет второй фактор после правильного пароля в потоках входа?",
    "options": [
      "Второй пароль, сохранённый в том же поле",
      "Автоматическое повышение роли",
      "Шифрование cookie сессии",
      "Независимое доказательство, например код из приложения-аутентификатора, чтобы одного украденного пароля было недостаточно"
    ],
    "correctIndex": 3,
    "explanation": "Многофакторная аутентификация сочетает знание с владением или неотъемлемой чертой. Взлом одного фактора всё равно оставляет атакующего заблокированным на второй проверке.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "В логине OAuth или OpenID Connect где на самом деле удостоверяется личность?",
    "options": [
      "Внешним поставщиком идентичности, чьи токены или обратные вызовы приложение доверяет",
      "Приложением Express сравнением локального пароля",
      "Одной лишь cookie браузера без проверок",
      "Раздачей статических файлов"
    ],
    "correctIndex": 0,
    "explanation": "Делегированный вход отдаёт обработку учётных данных поставщику. Express получает аутентифицированные утверждения и сопоставляет их локальным пользователям или сессиям.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "passport",
      "security"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "Почему одинаковые пароли двух пользователей дают разные сохранённые хеши bcrypt?",
    "options": [
      "Хеши автоматически включают имя пользователя",
      "Bcrypt включает уникальную случайную соль на каждый хеш, поэтому выходы различаются даже при одинаковых паролях",
      "Bcrypt дописывает к выходам метки времени",
      "Выходы случаенны из-за сессий Express"
    ],
    "correctIndex": 1,
    "explanation": "Соли на пароль побеждают радужные таблицы и скрывают повторное использование пароля между аккаунтами. Два пользователя с одинаковым паролем поэтому хранят несвязанные хеши.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "Что добавляет passport.initialize() в конвейер запросов Express?",
    "options": [
      "Разбирает cookie ради сессий",
      "Автоматически регистрирует все стратегии",
      "Устанавливает на запрос методы Passport вроде req.login и req.logout",
      "Начинает слушать обратные вызовы OAuth"
    ],
    "correctIndex": 2,
    "explanation": "initialize прикрепляет вспомогательные методы Passport для запросов и состояние аутентификации на запрос. Выполнение стратегий и восстановление сессий — отдельные шаги мидлваров поверх него.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "Что делает passport.session() на каждый запрос после входа?",
    "options": [
      "Повторно проверяет пароль каждый раз",
      "Обновляет access-токен стратегии",
      "Снова сериализует пользователя для хранения",
      "Восстанавливает req.user из сериализованного идентификатора, сохранённого в сессии"
    ],
    "correctIndex": 3,
    "explanation": "Вход сохраняет компактный идентификатор пользователя в сессии. Мидлвар session() обменивает этот идентификатор обратно на полный req.user через зарегистрированный десериализатор.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "Что инкапсулирует стратегия Passport?",
    "options": [
      "Один механизм аутентификации, например локальные пароли или OAuth-токены",
      "Маршрутизацию Express и отрисовку представлений",
      "Подпись cookie сессии",
      "Раздачу статических файлов"
    ],
    "correctIndex": 0,
    "explanation": "Каждая стратегия знает, как извлечь учётные данные и проверить их по одной схеме. Passport единообразно оркеструет стратегии за методом authenticate().",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "Когда в логине по паролю выполняется passport.serializeUser?",
    "options": [
      "На каждый входящий запрос",
      "При входе, чтобы выбрать значение, сохраняемое в сессии",
      "Только при выходе",
      "При запуске приложения для всех пользователей"
    ],
    "correctIndex": 1,
    "explanation": "Сериализация происходит один раз при создании сессии. Её выход, обычно идентификатор пользователя, — это то, что поздние запросы десериализуют обратно в req.user.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "Что получает deserializeUser на последующих запросах?",
    "options": [
      "Сырой пароль",
      "Полную cookie сессии",
      "Сериализованный идентификатор, ранее сохранённый в сессии",
      "Access-токен стратегии"
    ],
    "correctIndex": 2,
    "explanation": "Passport связывает две функции в пару: serialize выбирает сохраняемый ключ при входе, deserialize разрешает этот ключ в пользователя на каждом позднем запросе.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "Что настраивает passport.authenticate(\"local\", { successRedirect, failureRedirect })?",
    "options": [
      "Только JSON-ответ API, никогда перенаправления",
      "Кэширование статических ресурсов для страниц входа",
      "Значение секрета сессии",
      "Названия страниц для успешных и неудачных локальных входов"
    ],
    "correctIndex": 3,
    "explanation": "Опции позволяют мидлвару самому завершать браузерные потоки: успехи идут одним путём, неудачи — другим. API-потоки обычно опускают перенаправления и обрабатывают исходы вручную.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication",
      "response"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "Что содержит объект информации об успехе и неудаче в пользовательском обратном вызове authenticate?",
    "options": [
      "Аутентифицированного пользователя или детали неудачи вроде сообщений info",
      "Только заголовки HTTP",
      "Внутренности слоёв роутера",
      "Метаданные статических файлов"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательские обратные вызовы получают аргументы err, user и info. Приложения используют их, чтобы формировать ошибки, аудировать неудачи или возвращать токены без перенаправлений.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Почему passport.session() бесполезен без мидлвара сессий, зарегистрированного до него?",
    "options": [
      "Стратегии отказываются выполняться глобально",
      "Он читает состояние входа из req.session, которое даёт только мидлвар сессий",
      "Разбор cookie полностью заменяет сессии",
      "Express монтирует сессии автоматически в production"
    ],
    "correctIndex": 1,
    "explanation": "Passport хранит сериализованного пользователя внутри сессии. Без вышестоящей сессии, дающей req.session, этому состоянию негде жить.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions",
      "middleware"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "Что делает req.logout() в сессионном потоке Passport?",
    "options": [
      "Удаляет аккаунт пользователя",
      "Истекает все статические ресурсы",
      "Очищает состояние входа Passport из сессии, обычно оставляя req.user незаданным",
      "Ротирует секрет приложения"
    ],
    "correctIndex": 2,
    "explanation": "Выход завершает аутентифицированную связь для этой сессии. Нижележащая сессия может сохраниться, но Passport больше не восстанавливает из неё пользователя.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "Чем OAuth-стратегии в Passport отличаются от локальной стратегии на этапе проверки?",
    "options": [
      "Проверяют сохранённые хеши паролей",
      "Полностью пропускают подтверждение обратного вызова",
      "Хранят пароли поставщика локально",
      "Обмениваются кодами или токенами с поставщиком и проверяют возвращённые утверждения профиля"
    ],
    "correctIndex": 3,
    "explanation": "OAuth-стратегии делегируют доказательство учётных данных рукопожатию поставщика. Их обратные вызовы проверки получают данные профиля вместо локально проверяемого пароля.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "Что делает опция resave у express-session при значении true?",
    "options": [
      "Принудительно сохраняет сессию обратно в хранилище на каждый запрос, даже неизменённую",
      "Переотправляет cookie на каждый статический ресурс",
      "Заново генерирует идентификатор сессии на каждый запрос",
      "Отключает хранилище в памяти"
    ],
    "correctIndex": 0,
    "explanation": "resave: true переписывает данные сессии каждый раз, что может не дать хранилищам с TTL истекать записям. Современные хранилища обычно предпочитают false и пишут только изменения.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "middleware"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "Что меняет rolling: true в истечении cookie сессии?",
    "options": [
      "Удаляет cookie после одного запроса",
      "Сбрасывает maxAge cookie на каждый ответ, продлевая активные сессии",
      "Делает сессии постоянными",
      "Ежедневно прокручивает значения секретов"
    ],
    "correctIndex": 1,
    "explanation": "Rolling перевыпускает cookie со свежим окном истечения, пока пользователь активен. Простаивающие сессии всё равно истекают, но активных пользователей не обрывает посреди работы.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "Что открывает req.sessionID, чего не открывает req.session?",
    "options": [
      "Сериализованный объект данных сессии",
      "Сведения о подключении хранилища",
      "Строку текущего идентификатора сессии для этого запроса",
      "Хеш пароля вошедшего пользователя"
    ],
    "correctIndex": 2,
    "explanation": "req.session — это мешок данных, а req.sessionID — его ключ. Журналирование и отладка обычно печатают идентификатор рядом со значениями данных.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "request"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "Каково поведение httpOnly cookie express-session по умолчанию?",
    "options": [
      "httpOnly равен false, скрипты могут читать идентификатор",
      "httpOnly не поддерживается в cookie сессий",
      "Оно следует только за SameSite",
      "httpOnly равен true по умолчанию, скрывая идентификатор сессии от клиентского JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "Cookie сессий по умолчанию имеют HttpOnly, чтобы скрипты страниц не могли украсть идентификатор. Это ограничивает масштаб ущерба, если на страницу попадёт вредоносный скрипт.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies",
      "security"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "Зачем вызывать req.session.save(callback) перед отправкой перенаправления после изменения сессии?",
    "options": [
      "Это гарантирует, что запись в хранилище завершится до того, как следующий запрос после перенаправления её прочитает",
      "save() шифрует данные сессии",
      "save() подписывает cookie вторым секретом",
      "Это требуется перед любыми записями сессии через res.send"
    ],
    "correctIndex": 0,
    "explanation": "Записи в хранилище асинхронны, поэтому изменение и немедленное перенаправление могут обогнать последующий запрос. Явный save детерминированно закрывает этот зазор.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "response",
      "async-handlers"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "Что управляет опция unset со значением \"destroy\" в express-session?",
    "options": [
      "Будут ли удаляться статические файлы",
      "Будет ли удаление данных сессии удалять запись хранилища, когда сессия опустеет",
      "Как ротируются секреты",
      "Область пути cookie"
    ],
    "correctIndex": 1,
    "explanation": "Когда код запроса удаляет свойства, пока сессия не опустеет, unset решает, уничтожается ли запись хранилища целиком. Альтернатива лишь удаляет ключи из сохранённого объекта.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "Как можно ротировать секреты express-session, не выгоняя всех пользователей?",
    "options": [
      "Секреты нельзя менять безопасно",
      "Хранить старые секреты в cookie",
      "Передавать массив секретов: новые cookie подписываются первым, а старые всё ещё проверяются",
      "Перед развёртыванием заново генерировать каждую сессию"
    ],
    "correctIndex": 2,
    "explanation": "Массивный параметр перебирается по порядку при проверке, а подпись идёт текущим секретом. Такая поэтапность ротирует ключи, не обесценивая живые сессии.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "security",
      "cookies"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "Какова цель безопасности вызова req.session.regenerate() при входе?",
    "options": [
      "Продлевает время жизни cookie",
      "Автоматически копирует данные анонимной корзины",
      "Подписывает сессию новым хранилищем",
      "Выдаёт свежий идентификатор сессии, чтобы посаженный до входа идентификатор фиксации не стал аутентифицированной сессией"
    ],
    "correctIndex": 3,
    "explanation": "Атакующие, посадившие перед входом известный идентификатор сессии, теряют это преимущество при ротации идентификатора. Смена привилегий заслуживает нового идентификатора.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "security",
      "authentication"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "Что определяет TTL серверного хранилища сессий, чего cookie не может?",
    "options": [
      "Как долго сохранённая запись сессии живёт на сервере",
      "Как долго браузер хранит cookie сессии",
      "Тайм-ауты TCP keep-alive",
      "Сроки кэширования статических ресурсов"
    ],
    "correctIndex": 0,
    "explanation": "Хранилища истекают записи независимо от cookie браузера. Долгоживущая cookie, указывающая на истёкшую запись, просто начнёт свежую пустую сессию.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "deployment",
      "cookies"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "Почему защищённая cookie сессии может как будто исчезать за прокси, завершающим HTTPS?",
    "options": [
      "Прокси автоматически срезают Secure",
      "Приложение считает запрос HTTP, если не задан trust proxy, поэтому защищённые cookie и перенаправления могут вести себя неверно",
      "Хранилища сессий отклоняют проксированные идентификаторы",
      "Cookie истекают на границах прокси"
    ],
    "correctIndex": 1,
    "explanation": "Защищённым cookie нужно знать внешний протокол. Без trust proxy Express видит обычный сокет прокси, и логика, учитывающая Secure, ориентируется на неверный протокол.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies",
      "proxy"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "Что рекламирует Access-Control-Allow-Methods во время предварительного запроса CORS?",
    "options": [
      "Методы, которые сервер только что использовал",
      "Только GET по спецификации",
      "Методы HTTP, которые источнику разрешено использовать в междоменных запросах",
      "Методы, запрещённые браузером"
    ],
    "correctIndex": 2,
    "explanation": "Ответы на предварительные запросы перечисляют разрешённые глаголы, чтобы браузеры знали, можно ли продолжать DELETE или PUT. Мидлвар cors выводит список из значений своей опции methods по умолчанию.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "Какую роль играет Access-Control-Request-Headers в переговорах предварительного запроса?",
    "options": [
      "Перечисляет заголовки ответа для открытия",
      "Несёт источник страницы",
      "Устанавливает cookie для цели",
      "Браузер объявляет в нём не простые заголовки запроса, которые намерен отправить"
    ],
    "correctIndex": 3,
    "explanation": "Перед отправкой пользовательских заголовков браузеры объявляют их в предварительном запросе. Сервер отвечает Access-Control-Allow-Headers, покрывающим то, что он принимает.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "Зачем мидлвар cors добавляет Vary: Origin к своим ответам?",
    "options": [
      "Чтобы кэши ключировали ответы по Origin и никогда не отдавали разрешение одного источника другому",
      "Чтобы сжимать значения источника",
      "Чтобы блокировать заголовок Origin на прокси",
      "Чтобы предварительные запросы перенаправлялись"
    ],
    "correctIndex": 0,
    "explanation": "Когда разрешённые источники меняются от запроса к запросу, общие кэши должны разделяться по Origin. Vary предписывает им именно это вместо повторного использования допуска для всех.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "performance",
      "response"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "Что добавляет credentials: true для разрешённых междоменных запросов?",
    "options": [
      "Автоматический источник-подстановку",
      "Access-Control-Allow-Credentials: true, чтобы cookie и заголовки аутентификации могли раскрываться",
      "Запросы базовой аутентификации",
      "Более долгие сроки кэширования"
    ],
    "correctIndex": 1,
    "explanation": "Запросам браузера с учётными данными нужно явное разрешение и на источник, и на учётные данные. В сочетании с конкретным разрешённым источником cookie могут ездить в междоменных fetch-запросах.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "cookies",
      "security"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "Что управляет опция maxAge у cors?",
    "options": [
      "Время жизни cookie сессии",
      "Срок токена",
      "Насколько долго браузеры могут кэшировать результат предварительного запроса через Access-Control-Max-Age",
      "Кэширование статических ресурсов"
    ],
    "correctIndex": 2,
    "explanation": "Кэширование предварительных запросов сокращает лишние обращения при повторных междоменных вызовах. maxAge задаёт это время жизни на стороне браузера в секундах.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "performance"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "Как cors может принимать решения о источнике на каждый запрос?",
    "options": [
      "Поддерживаются только статичные строки",
      "Решения читаются из параметров строки запроса",
      "Для логики на каждый запрос нужны отдельные приложения",
      "Функция origin получает источник запроса и решает через обратный вызов"
    ],
    "correctIndex": 3,
    "explanation": "Опция origin может быть функцией, осматривающей входящий Origin и другое. Списки разрешённых из базы данных и шаблоны поддоменов используют этот перехват.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request",
      "security"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "Что настраивает optionsSuccessStatus у cors?",
    "options": [
      "Код статуса для ответов на предварительные запросы OPTIONS, по умолчанию 204",
      "Статус для успешных маршрутов входа",
      "Коды успешных статических файлов",
      "Цели перенаправления после предварительного запроса"
    ],
    "correctIndex": 0,
    "explanation": "Некоторые устаревшие клиенты неверно обрабатывали ответы предварительных запросов с кодом 204, поэтому статус настраивается. Современные значения по умолчанию сохраняют обычный 204 No Content.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "От чего CORS не защищает?",
    "options": [
      "От чтения междоменных ответов JavaScript браузера",
      "От небраузерных клиентов, отправляющих запросы напрямую через curl или серверы",
      "От открытия пользовательских заголовков ответа",
      "От междоменного использования cookie с учётными данными"
    ],
    "correctIndex": 1,
    "explanation": "CORS — политика чтения в браузере, а не аутентификация запросов. Клиенты командной строки её игнорируют, поэтому авторизацию всё равно нужно обеспечивать на сервере.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security",
      "authentication"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "Какие формы опции origin поддерживают сопоставление шире одной точной строки?",
    "options": [
      "Только булева подстановка true",
      "Объекты — единственная поддерживаемая форма",
      "Строки, регулярные выражения, массивы того и другого и обратные вызовы-функции",
      "Сопоставление источников настраивать нельзя"
    ],
    "correctIndex": 2,
    "explanation": "Опция cors принимает несколько форм для одного решения. Регулярные выражения и массивы покрывают семейства поддоменов, а обратные вызовы обрабатывают динамические списки разрешённых.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "Что опция exposedHeaders у cors открывает для JavaScript браузера?",
    "options": [
      "Отправку cookie запроса междоменно",
      "Кэширование ответов предварительных запросов",
      "Полный обход проверок источника",
      "Чтение пользовательских заголовков ответа вроде X-Request-Id из результатов fetch"
    ],
    "correctIndex": 3,
    "explanation": "Междоменные скрипты видят только простые заголовки ответа, если остальные не открыты. exposedHeaders записывает пользовательские заголовки в белый список для чтения.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response",
      "request"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "Что заголовок Content-Security-Policy в первую очередь ограничивает?",
    "options": [
      "Какие источники и встроенные формы могут загружать скрипты, стили и прочие ресурсы на странице",
      "Размеры файлов статических ресурсов",
      "Формы запросов к базе данных",
      "Только центры сертификации TLS"
    ],
    "correctIndex": 0,
    "explanation": "CSP — это список разрешённых, доставляемый браузерам для загрузки ресурсов. Жёсткие политики script-src притупляют внедрённый скрипт, даже когда происходит внедрение разметки.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "Чего достигает Strict-Transport-Security с длинным max-age после первого визита по HTTPS?",
    "options": [
      "Шифрует тела ответов",
      "Говорит браузерам обращаться к хосту только по HTTPS на протяжении окна",
      "Отключает HTTP/2",
      "Автоматически подписывает cookie"
    ],
    "correctIndex": 1,
    "explanation": "HSTS прибивает будущие визиты к TLS и побеждает приёмы понижения протокола. Браузеры запоминают политику локально на max-age секунд.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "deployment"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "Как защиты фреймов в Helmet противодействуют кликджекингу?",
    "options": [
      "Изменением размера встроенных iframe",
      "Блокировкой всех форм POST",
      "Запретом или ограничением same-origin фреймов через X-Frame-Options или CSP frame-ancestors",
      "Установкой cookie HttpOnly"
    ],
    "correctIndex": 2,
    "explanation": "Кликджекинг прячет доверенную страницу в обманчивый фрейм. Политики фреймов отказывают во встраивании, кроме явно разрешённых мест.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "Какую форму атаки предотвращает X-Content-Type-Options: nosniff?",
    "options": [
      "SQL-инъекцию через загрузки",
      "Кражу cookie через XSS",
      "DNS-ребайндинг",
      "Браузер угадывает объявленному безопасному типу другое назначение и исполняет загруженное содержимое как скрипт"
    ],
    "correctIndex": 3,
    "explanation": "Без nosniff браузеры могут вынюхать загруженный текстовый файл как HTML или скрипт. Заголовок приказывает им строго чтить объявленный тип.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "file-upload"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "Какую утечку приватности Referrer-Policy уменьшает при исходящей навигации?",
    "options": [
      "Полных URL с чувствительными путём и строкой запроса, утекающих сторонним реферерам",
      "Открытия заголовков ответа прокси",
      "Размеров cookie в запросах",
      "Журналов прозрачности сертификатов"
    ],
    "correctIndex": 0,
    "explanation": "Рефереры могут унести токены и приватные пути на сайты назначения. Политики вроде no-referrer или strict-origin урезают то, что браузеры раскрывают.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "proxy"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "Чего достигает Cross-Origin-Opener-Policy: same-origin для отдаваемой страницы?",
    "options": [
      "Позволяет любому окну скриптовать её",
      "Разрывает связь window.opener с междоменными документами, включая изоляцию",
      "Сжимает ответы",
      "Задаёт область cookie сессии"
    ],
    "correctIndex": 1,
    "explanation": "COOP не даёт междоменным документам удерживать дескрипторы opener в страницу. В паре с COEP она включает возможности междоменной изоляции.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "Что Cross-Origin-Embedder-Policy требует для междоменных подресурсов?",
    "options": [
      "Доставки по обычному HTTP",
      "Полного отсутствия cookie",
      "Отправки ими разрешающих заголовков CORP или CORS",
      "Только встроенной отрисовки"
    ],
    "correctIndex": 2,
    "explanation": "COEP блокирует встраивание междоменных ресурсов no-cors, если те не согласились заголовками CORP или CORS. Это предотвращает эксфильтрацию данных через поддельные встраивания.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "cors"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "Что управляет заголовок X-DNS-Prefetch-Control, которым ведает Helmet?",
    "options": [
      "Публикацию DNS-записей",
      "Истечение статических ресурсов",
      "Правила перенаправления источников",
      "Могут ли браузеры делать предвыборку DNS для ссылок на странице — по умолчанию Helmet выключает её"
    ],
    "correctIndex": 3,
    "explanation": "Предвыборки могут утекать активность страницы резолверам ещё до щелчков. Helmet может по умолчанию полностью отключить эту возможность.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "Зачем помещать заголовки за один вызов мидлвара helmet()?",
    "options": [
      "Проверенный набор согласованно устанавливает множество укрепляющих заголовков до ответа маршрутов",
      "Один вызов может задать только CSP",
      "Helmet устраняет нужду в HTTPS",
      "Он заменяет мидлвары аутентификации"
    ],
    "correctIndex": 0,
    "explanation": "Укрепляющие заголовки легко пропустить по отдельности. Helmet применяет свои разумные значения по умолчанию одним ранним слоем, чтобы маршруты их унаследовали.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "middleware",
      "security"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "Как отдельную защиту Helmet отключить или настроить?",
    "options": [
      "Правкой значений по умолчанию в node_modules",
      "Через объект опций helmet, например contentSecurityPolicy: false или пользовательские директивы",
      "Только переменной окружения",
      "Защиты нельзя менять после включения"
    ],
    "correctIndex": 1,
    "explanation": "Каждая защита принимает false для отключения или объект опций для настройки. Так приложения настраивают директивы CSP и окна HSTS.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "app"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "Какой статус и поведение по умолчанию выдаёт express-rate-limit, когда клиент превышает лимит?",
    "options": [
      "Перенаправление на страницу тарифов",
      "Молчаливое отбрасывание соединения с определённой ошибкой",
      "429 Too Many Requests, и обработчик не запускается",
      "503 от слоя балансировщика нагрузки"
    ],
    "correctIndex": 2,
    "explanation": "Превысившие лимит клиенты получают 429 ещё до выполнения защищённого обработчика. Сообщение по умолчанию объясняет, что запросов сделано слишком много.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security",
      "middleware"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "Как счётчики фиксированного окна в express-rate-limit сбрасываются?",
    "options": [
      "Скользящим истечением каждого хита на запрос",
      "Только при перезапуске сервера",
      "Когда успешно отвечает сервер",
      "В конце настроенного периода windowMs для этого ключа счётчика"
    ],
    "correctIndex": 3,
    "explanation": "Счётчик каждого ключа живёт внутри временного окна и очищается, когда окно истекает. Всплески, пересекающие границу, могут ненадолго удвоить действующий лимит.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "performance"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "Что решает опция keyGenerator у express-rate-limit?",
    "options": [
      "Какое значение помещает клиента в собственный счётчик — по умолчанию IP",
      "Длину окна на клиента",
      "Тело ответа 429",
      "Какие маршруты пропускают ограничение"
    ],
    "correctIndex": 0,
    "explanation": "Разделение по умолчанию ключуется IP-адресом клиента. Пользовательские генераторы ключуются идентификаторами пользователей, ключами API или составными значениями ради более честных лимитов на аккаунт.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "Что меняет skipSuccessfulRequests: true в подсчёте?",
    "options": [
      "Успешные ответы полностью обходят ограничитель до обработчиков",
      "Ответы 2xx не считаются в лимит",
      "Успешные клиенты получают более высокие лимиты",
      "Неудачные запросы перестают журналироваться"
    ],
    "correctIndex": 1,
    "explanation": "При включённой опции квоту потребляют только неуспешные исходы. Ограничители входа обычно считают неудачи, наслаждаясь бесплатными успешными входами.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "authentication"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "Что меняет skipFailedRequests: true в подсчёте?",
    "options": [
      "Ошибки никогда не доходят до обработчиков",
      "Неудачные клиенты никогда не ограничиваются",
      "Ответы со статусом ошибки не потребляют квоту",
      "Счётчики сбрасываются после каждой ошибки"
    ],
    "correctIndex": 2,
    "explanation": "Зеркальная опция исключает неудачи из подсчёта. Она подходит для защиты успешных операций, когда серверные ошибки не должны наказывать клиентов.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "error-handling"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "Какие заголовки добавляет standardHeaders: true к ограниченным ответам?",
    "options": [
      "Только таймер Retry-After",
      "Заголовки истечения сессии",
      "Директивы статического кэширования",
      "Поля в стиле RateLimit-Limit, RateLimit-Remaining и RateLimit-Reset"
    ],
    "correctIndex": 3,
    "explanation": "Стандартные заголовки сообщают клиентам их бюджет и время сброса в полосе ответа. Это позволяет аккуратным клиентам отступать ещё до получения 429.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "Почему горизонтально масштабируемые развёртывания переносят счётчики ограничения в общее хранилище?",
    "options": [
      "Счётчики на процесс умножают действующий лимит на число экземпляров",
      "Хранилища в памяти не умеют считать запросы",
      "Общие хранилища сжимают ответы",
      "Redis устраняет нужду в лимитах"
    ],
    "correctIndex": 0,
    "explanation": "Каждый процесс с собственным счётчиком в памяти обеспечивает лимит независимо. Общее хранилище делает один бюджет применимым ко всему парку.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "deployment",
      "clustering"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "Почему IP-ограничение можно обыграть при неверной настройке trust proxy?",
    "options": [
      "IP-адреса нельзя подсчитывать",
      "Поддельные значения X-Forwarded-For создают новые корзины на каждый запрос при чрезмерном доверии",
      "Все клиенты делят одну корзину",
      "Прокси срезают заголовки ограничения скорости"
    ],
    "correctIndex": 1,
    "explanation": "Доверие клиентским переданным заголовкам позволяет атакующим ротировать видимый IP. Правильное доверие прокси держит корзины привязанными к настоящим пирам.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "proxy",
      "security"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "Что заменяет опция пользовательского обработчика у ограничителя?",
    "options": [
      "Движок подсчёта",
      "Регистрацию маршрута",
      "Ответ 429 по умолчанию выводом в форме приложения",
      "Таймер окна"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики получают запрос, когда квота исчерпана. Приложения используют его, чтобы возвращать локализованный JSON, события аудита или сообщения именно для входа.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response",
      "error-handling"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "От чего защищает опция validate в современном express-rate-limit?",
    "options": [
      "От медленных запросов к базе данных",
      "От больших статических файлов",
      "От ошибочных источников CORS",
      "От неверных конфигураций вроде недопустимых опций или небезопасных настроек trust proxy и IPv6"
    ],
    "correctIndex": 3,
    "explanation": "Встроенная проверка предупреждает или выбрасывает ошибку на конфигурациях, молча ослабляющих лимиты. Это показывает ошибки прокси и ключей при запуске, а не под атакой.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security",
      "proxy"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "Как параметризованные запросы предотвращают SQL-инъекцию в обработчиках Express?",
    "options": [
      "Отправкой значений отдельно от текста SQL, чтобы база никогда не разбирала их как команды",
      "Ручным экранированием кавычек в пользовательском вводе",
      "Шифрованием всей строки запроса",
      "Только ограничением длин запросов"
    ],
    "correctIndex": 0,
    "explanation": "Заполнители держат код и данные порознь на протокольном уровне. Полезные нагрузки инъекций тогда остаются инертными значениями, а не становятся синтаксисом SQL.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "validation"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Зачем проверять и пропускать через белый список типы, диапазоны и длины ввода на границе?",
    "options": [
      "Проверка улучшает форматирование JSON",
      "Границы не дают искажённым или чрезмерным данным достигать логики, предполагающей разумные формы",
      "Это устраняет нужду в базах данных",
      "Валидаторы шифруют чувствительные поля"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики и запросы безопаснее всего, когда их кормят известными формами. Ранние проверки белого списка превращают враждебные сюрпризы в обычные ответы 400.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "validation"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "Как движки шаблонов помогают предотвращать отражённый и сохранённый XSS?",
    "options": [
      "Они срезают все теги HTML из вывода",
      "Они изолируют браузер в песочницу",
      "Автоэкранирование кодирует текстовые вставки, чтобы пользовательская разметка отрисовывалась инертными символами в контекстах HTML",
      "Они подписывают выдаваемый HTML"
    ],
    "correctIndex": 2,
    "explanation": "Контекстное экранирование нейтрализует угловые скобки и кавычки в подставляемых значениях. Скрипт атакующего становится видимым текстом, а не исполняемой разметкой.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "views",
      "template-engines"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "Что делает маршруты изменения состояния с аутентификацией по cookie привлекательными целями CSRF?",
    "options": [
      "Cookie видны всем скриптам",
      "У сессий нет истечения",
      "Формы не могут отправлять cookie",
      "Браузеры автоматически прикладывают cookie, поэтому поддельные междоменные POST могут ездить на сессии жертвы"
    ],
    "correctIndex": 3,
    "explanation": "Поддельные запросы несут окружающую власть, не требуя от атакующего ничего читать. Атрибуты SameSite и анти-CSRF-токены ломают это автоматическое доверие.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "Какую роль играет npm audit в обеспечении безопасности приложения Express?",
    "options": [
      "Сообщает об известных уязвимостях в установленных пакетах, чтобы их можно было исправить",
      "Наказывает большие зависимости",
      "Заменяет тестирование на проникновение",
      "Оптимизирует размеры бандлов"
    ],
    "correctIndex": 0,
    "explanation": "Базы рекомендаций сопоставляют версии опубликованным изъянам. Аудит превращает риск зависимостей в действенный список обновлений вместо молчаливой открытости.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Зачем скрывать стековые трассы и внутренности из производственных ответов об ошибках?",
    "options": [
      "Стеки слишком длинные для браузеров",
      "Они раскрывают пути файлов, формы запросов и детали библиотек, полезные атакующим",
      "Node автоматически отключает стеки в production",
      "Трассы протекают только через cookie"
    ],
    "correctIndex": 1,
    "explanation": "Подробные ошибки — подарок для разведки. Производственные обработчики журналируют детали на сервере и возвращают клиентам обобщённые сообщения.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "error-handling"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "Зачем обеспечивать перенаправления HTTPS или HSTS для производственных сайтов Express?",
    "options": [
      "HTTPS делает cookie ненужными",
      "Перенаправления ускоряют статические файлы",
      "Обычный HTTP открывает сессии и допускает перехват учётных данных понижением протокола",
      "HSTS шифрует трафик базы данных"
    ],
    "correctIndex": 2,
    "explanation": "Первые визиты по HTTP можно перехватить до применения любых защит. Перенаправления плюс HSTS переводят трафик на TLS и удерживают его там.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment",
      "cookies"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "Как лимиты размера тела запроса снижают риск отказа в обслуживании?",
    "options": [
      "Сжимают большие полезные нагрузки",
      "Безопасно увеличивают тайм-ауты",
      "Отключают медленные маршруты",
      "Ограничивают память и работу на запрос до разбора дорогих тел"
    ],
    "correctIndex": 3,
    "explanation": "Неограниченные тела позволяют одиночным запросам потреблять произвольные память и CPU. Лимиты разборщиков заставляют чрезмерный ввод быстро и дёшево падать.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "body-parsers",
      "performance"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "В чём принцип наименьших привилегий для аккаунтов базы данных приложений Express?",
    "options": [
      "Аккаунт приложения должен держать только те права, которые нужны его запросам, сужая радиус ущерба при утечке",
      "Один суперпользователь упрощает эксплуатацию",
      "Аккаунты должны разделять пользователя операционной системы",
      "Выдача привилегий улучшает скорость запросов"
    ],
    "correctIndex": 0,
    "explanation": "Скомпрометированное приложение не должно уметь ронять таблицы или читать несвязанные схемы. Минимальные права превращают катастрофические изъяны в локализованные инциденты.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "Зачем хранить загрузки под случайными сгенерированными именами вне исполняемого веб-корня?",
    "options": [
      "Случайные имена лучше сжимаются",
      "Атакующие не могут угадать или перезаписать пути, а сохранённые файлы никогда не исполняются как серверный код",
      "Сгенерированные имена сортируются по алфавиту",
      "Express требует случайных имён для multipart"
    ],
    "correctIndex": 1,
    "explanation": "Предсказуемые пути загрузок приглашают перезапись и приёмы прямого исполнения. Случайные непрозрачные имена плюс не-веб хранение нейтрализуют и то и другое.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "file-upload"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "Что такое подприложение в Express?",
    "options": [
      "Отдельный процесс Node",
      "Каталог статических файлов",
      "Экземпляр приложения Express, смонтированный внутри родительского приложения как мидлвар",
      "Скомпилированный движок шаблонов"
    ],
    "correctIndex": 2,
    "explanation": "Вызов express() дважды создаёт обычное приложение, которое можно передать в app.use. Родитель тогда диспетчеризует совпадающие запросы внутрь дочернего приложения.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app",
      "mounting"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "Как разрешаются настройки внутри смонтированного подприложения для значений, которые оно само никогда не задавало?",
    "options": [
      "Они всегда undefined в подприложениях",
      "Подприложения копируют объект настроек родителя по ссылке при создании",
      "Наследуется только NODE_ENV",
      "Незаданные значения после монтирования проваливаются к настройкам родительского приложения"
    ],
    "correctIndex": 3,
    "explanation": "Монтирование связывает поиск настроек подприложения с родителем. Дочернее приложение всё равно может локально переопределять отдельные значения, не теряя значений родителя по умолчанию.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "Какое приложение обычно вызывает listen, когда смонтировано подприложение?",
    "options": [
      "Родительское приложение, которое обслуживает запросы, диспетчеризуемые в подприложение",
      "Само подприложение на собственном порту",
      "Оба должны слушать один и тот же порт",
      "Ни одно: роутеры слушают сами"
    ],
    "correctIndex": 0,
    "explanation": "Монтирование делает подприложение мидлваром внутри сервера родителя. Производственные точки входа слушают родителя и позволяют диспетчеризации вести внутрь.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app",
      "deployment"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "На что ссылается req.app внутри обработчика маршрута подприложения?",
    "options": [
      "Всегда на самое внешнее родительское приложение",
      "На подприложение, обрабатывающее текущий слой маршрута",
      "На экземпляр роутера",
      "undefined внутри подприложений"
    ],
    "correctIndex": 1,
    "explanation": "Express указывает req.app на приложение, чей слой выполняется. Обработчики подприложения поэтому сначала читают настройки подприложения с откатом к родителю.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "request",
      "app"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "Что происходит с запросами под префиксом монтирования подприложения, не совпадающими ни с одним маршрутом подприложения?",
    "options": [
      "Подприложение сразу возвращает собственный 404",
      "Родитель перезапускает сопоставление сверху",
      "Они проваливаются через монтирование к поздним слоям родителя",
      "Ошибка пробрасывается в родителя"
    ],
    "correctIndex": 2,
    "explanation": "Подприложение ведёт себя как мидлвар, поэтому несовпавшие запросы вызывают свой внешний next. Слои родителя, зарегистрированные после монтирования, всё ещё могут на них ответить.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "Как пути маршрутов внутри подприложения соотносятся с префиксом монтирования?",
    "options": [
      "Маршруты должны повторять полный префикс",
      "Префикс становится параметром маршрута",
      "Маршруты подприложения полностью игнорируют префиксы",
      "Маршруты объявлены относительно точки монтирования, префикс срезается для сопоставления"
    ],
    "correctIndex": 3,
    "explanation": "Монтирование срезает префикс до того, как подприложение сопоставляет свои маршруты. Маршрут /panel внутри приложения, смонтированного в /admin, обслуживает /admin/panel.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting",
      "routing"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "Что делает app.use(\"/admin\", adminApp) с adminApp.locals при отрисовках внутри него?",
    "options": [
      "Слой locals подприложения сливается для его собственных отрисовок, значения родителя — запасной контекст",
      "Locals родителя полностью заменяют locals дочернего приложения",
      "Locals в подприложениях отключены",
      "Отрисовывать может только первое смонтированное приложение"
    ],
    "correctIndex": 0,
    "explanation": "Каждое приложение держит собственный объект locals, и отрисовка использует слой исполняющегося приложения. Значения подприложения поэтому ведут, а унаследованные настройки заполняют пробелы.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "locals",
      "views"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "Почему родительские мидлвары, зарегистрированные до монтирования подприложения, выполняются для запросов подприложения?",
    "options": [
      "Монтирование переупорядочивает стек родителя",
      "Выполнение следует порядку регистрации, и ранние родительские слои выполняются до диспетчеризации внутрь",
      "Подприложения повторно проигрывают весь стек родителя",
      "До монтирований выполняется только мидлвар ошибок"
    ],
    "correctIndex": 1,
    "explanation": "Цепочка родителя линейна: ранний мидлвар выполняется, вызывает next, затем слой монтирования передаёт управление. Журналирование или аутентификация, зарегистрированные первыми, поэтому оборачивают трафик подприложения.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "Может ли один родитель смонтировать несколько независимых подприложений по разным префиксам?",
    "options": [
      "Нет, на родителя — только одно подприложение",
      "Только в корневом префиксе",
      "Да, каждый префикс диспетчеризуется в собственное подприложение",
      "Да, но они должны разделять один роутер"
    ],
    "correctIndex": 2,
    "explanation": "Монтирование — обычная регистрация мидлваров. Подприложения admin, shop и blog могут сосуществовать под разными префиксами в одном родителе.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "Какое событие позволяет подприложению адаптироваться при монтировании в родителя?",
    "options": [
      "listening",
      "route",
      "finish",
      "mount, испускаемое с аргументом родительского приложения"
    ],
    "correctIndex": 3,
    "explanation": "Событие mount срабатывает один раз в момент app.use и получает переданного родителя. Подприложения используют его, чтобы унаследовать конфигурацию или зарегистрировать поведение, учитывающее родителя.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app",
      "mounting"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "Какие пути запросов совпадает app.use(\"/api\", fn)?",
    "options": [
      "Сам /api и всё ниже него, но не /apix",
      "Только точный путь /api",
      "Любой путь, содержащий текст api",
      "Только пути, заканчивающиеся на api"
    ],
    "correctIndex": 0,
    "explanation": "Сопоставление монтирования уважает границы сегментов. Префикс покрывает точку монтирования и её поддерево, а соседние имена с общими буквами исключаются.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "Что происходит с req.url после того, как смонтированный по пути мидлвар вызовет next() обратно к родителю?",
    "options": [
      "Он навсегда остаётся срезанным без префикса монтирования",
      "Полный исходный путь восстанавливается для последующих родительских слоёв",
      "Он становится одним лишь путём монтирования",
      "Express выбрасывает строку запроса"
    ],
    "correctIndex": 1,
    "explanation": "Срезание ограничено выполнением смонтированного слоя. Когда управление возвращается наружу, Express восстанавливает несрезанный URL для оставшегося стека родителя.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "request",
      "middleware"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "Какие ещё формы пути монтирования, кроме одной строки, может принять app.use?",
    "options": [
      "Только строки, массивы недопустимы",
      "Функции, возвращающие булевы значения",
      "Массивы путей и регулярные выражения",
      "Объекты со свойством path"
    ],
    "correctIndex": 2,
    "explanation": "Аргумент пути разделяет гибкость путей маршрутов: строки, массивы строк и значения RegExp. Каждая форма сопоставляет слои по тем же правилам диспетчеризации.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "routing",
      "middleware"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "Чему эквивалентно app.use(fn) без пути как монтирование где?",
    "options": [
      "Пустой строке, не совпадающей ни с чем",
      "/index по умолчанию",
      "Фиксированному префиксу /all",
      "Корню /, совпадающему с каждым путём"
    ],
    "correctIndex": 3,
    "explanation": "Отсутствие пути означает монтирование в корень по умолчанию. Такой мидлвар видит полный несрезанный URL и выполняется для каждого доходящего до него запроса.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "Как монтирование обработчика ошибок по пути ограничивает его охват?",
    "options": [
      "Он получает только ошибки, возникшие при диспетчеризации под этим префиксом монтирования",
      "Он ловит ошибки от каждого маршрута приложения",
      "Пути монтирования для обработчиков ошибок игнорируются",
      "Он ловит ошибки только от статических файлов"
    ],
    "correctIndex": 0,
    "explanation": "Слои ошибок чтут свой путь монтирования так же, как обычные слои. Ошибки вне поддерева полностью пропускают обработчик, смонтированный по пути.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "Какой URL видит мидлвар, смонтированный в /api, для запроса ровно на /api?",
    "options": [
      "Пустую строку",
      "Одиночный слэш /, срезанный остаток",
      "/api без изменений",
      "undefined, пока не совпадёт маршрут"
    ],
    "correctIndex": 1,
    "explanation": "Срезание префикса с точного URL монтирования оставляет корневой остаток. Обработчики внутри поэтому наблюдают url равным /.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "request",
      "middleware"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "Может ли путь монтирования захватывать параметры, как в app.use(\"/org/:id\", router)?",
    "options": [
      "Нет, монтирования — только буквальные строки",
      "На монтированиях захватываются только строки запроса",
      "Да, сегменты-параметры захватывают значения, пригодные дальше по цепочке, когда роутеры сливают параметры",
      "Параметры в монтированиях всегда выбрасывают ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Пути монтирования — шаблоны маршрутов, поэтому именованные сегменты захватывают как параметры маршрутов. Дочерние роутеры, включающие mergeParams, могут читать эти родительские захваты.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "params",
      "router"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "Как обрабатывается регистр при сопоставлении пути монтирования по умолчанию?",
    "options": [
      "Монтирования всегда чувствительны к регистру",
      "Регистр важен только для regex-монтирований",
      "Монтирования в верхнем регистре никогда не совпадают",
      "Сопоставление не различает регистр, если не включён чувствительный к регистру режим маршрутизации"
    ],
    "correctIndex": 3,
    "explanation": "Маршрутизация Express по умолчанию не различает регистр для слоёв любого рода. Настройка case sensitive routing ужесточает и монтирования, и маршруты.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "routing",
      "app"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "Можно ли одну и ту же функцию мидлвара смонтировать по двум префиксам в одном приложении?",
    "options": [
      "Да, каждое монтирование регистрирует её независимо для своего префикса",
      "Нет, регистрация потребляет функцию",
      "Только с обёрткой роутера",
      "Дважды монтироваться могут только подприложения"
    ],
    "correctIndex": 0,
    "explanation": "app.use просто дописывает слои со ссылкой на функцию. Двойное монтирование создаёт два слоя, оба вызывающих её для своих поддеревьев.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "Что определяет, какое из двух перекрывающихся монтирований первым увидит запрос?",
    "options": [
      "Самый длинный префикс выигрывает независимо от порядка",
      "Порядок регистрации с учётом провала через next()",
      "Алфавитный порядок монтирований",
      "Случайная диспетчеризация среди совпадений"
    ],
    "correctIndex": 1,
    "explanation": "Слои выполняются в порядке регистрации. Раннее широкое монтирование может перехватить запрос или передать управление позднему узкому, в зависимости от next().",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "Что должен делать код Express 4 с отклонённым промисом асинхронного обработчика?",
    "options": [
      "Ничего: Express 4 сам пробрасывает отклонения автоматически",
      "Возвращать промис из app.listen",
      "Вручную перехватывать его и передавать в next(err) или использовать асинхронную обёртку",
      "Регистрировать его как мидлвар обработки ошибок"
    ],
    "correctIndex": 2,
    "explanation": "Express 4 не наблюдает за промисами обработчиков, поэтому отклонения становятся необработанными. Приём .catch(next) или библиотеки-обёртки проводят их в цепочку ошибок.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "Что Express 5 делает иначе с промисами, возвращаемыми обработчиками и мидлварами?",
    "options": [
      "Полностью игнорирует возвращаемые промисы",
      "Превращает отклонения в ответы 404",
      "Всё ещё требует явного .catch(next)",
      "Автоматически пробрасывает отклонения в мидлвары обработки ошибок"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 оборачивает вызов слоя и захватывает отклонения промисов. Асинхронный код может просто выбрасывать ошибку или отклоняться, и цепочка ошибок подхватывает.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "Как синхронные выбросы внутри обычных обработчиков ведут себя в Express 4 и 5?",
    "options": [
      "Обе версии ловят синхронные выбросы и направляют их в мидлвары ошибок",
      "Ловит их только Express 5",
      "Ни одна версия выбросы не ловит",
      "Выбросы роняют процесс в обеих версиях"
    ],
    "correctIndex": 0,
    "explanation": "Вызов слоя обёрнут в try/catch в обоих мажорах. Синхронный выброс никогда не нуждается в ручном next(err), чтобы дойти до обработчиков ошибок.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "В Express 5 куда уходит отклонение внутри асинхронного мидлвара обработки ошибок?",
    "options": [
      "Оно полностью проглатывается",
      "Дальше к следующему обработчику ошибок или обработчику по умолчанию",
      "Обратно к исходному обработчику маршрута",
      "К слою статических файлов"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики ошибок — тоже слои, поэтому их отклонения продвигают цепочку ошибок. Запасной обработчик ошибок или умолчание Express завершает последовательность.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "Зачем оборачивать await в try/catch внутри обработчика Express даже в Express 5?",
    "options": [
      "Express 5 запрещает выбросы в обработчиках",
      "Перехваты делают промисы синхронными",
      "Чтобы превращать ожидаемые сбои в осознанные ответы вместо обобщённой обработки ошибок",
      "Это регистрирует мидлвар обработки ошибок встроенно"
    ],
    "correctIndex": 2,
    "explanation": "Автоматический проброс — страховочная сеть, а не дизайн ответа. Локальные перехваты позволяют ожидаемым сбоям порождать точные статусы и сообщения.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Чего достигает handlerPromise.catch(next) в асинхронном коде Express 4?",
    "options": [
      "Молча проглатывает отклонение",
      "Один раз повторяет операцию",
      "Превращает промис в API на обратных вызовах",
      "Пробрасывает причину отклонения в цепочку ошибок через next(err)"
    ],
    "correctIndex": 3,
    "explanation": "Прикрепление catch(next) — ручной мост, которого ожидает Express 4. Причина отклонения становится аргументом, который получают обработчики ошибок.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "Что может сделать неперехваченное асинхронное отклонение в приложении Express 4?",
    "options": [
      "Оставить запрос висящим и потенциально уронить процесс при умолчаниях Node об необработанных отклонениях",
      "Всегда автоматически дать чистый ответ 500",
      "Стать ответом 404",
      "Перезапустить только упавший маршрут"
    ],
    "correctIndex": 0,
    "explanation": "Отклонённый промис никто не наблюдает, поэтому логика ответа для этого запроса не запускается. Современный Node также может завершить процесс при необработанных отклонениях.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "Какова связь между выбросами в async/await и отклонёнными промисами в обработчиках?",
    "options": [
      "Await во всех версиях автоматически превращает выбросы в next(err)",
      "Выбросы в асинхронных функциях отклоняют возвращаемый промис, а не выбрасываются синхронно вызывающему",
      "Асинхронные функции не могут выбрасывать",
      "Выбросы становятся синтаксическими ошибками"
    ],
    "correctIndex": 1,
    "explanation": "Асинхронная функция всегда возвращает промис, и сбои оканчивают его как отклонённый. Express 5 наблюдает этот промис; Express 4 нужен ручной мост через catch.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "Как неудача Promise.all внутри обработчика Express 5 проявляется?",
    "options": [
      "Разрешается частичными результатами и массивом ошибок",
      "Express ждёт успеха всех промисов независимо ни от чего",
      "Отклоняется с причиной неудачного участника, пробрасываемой в обработку ошибок",
      "Неудачи внутри Promise.all игнорируются"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all отклоняется, как только отклоняется любой его участник. Ожидание его в обработчике поэтому выбрасывает эту причину в путь ошибок Express 5.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling",
      "performance"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "Какой явный приём работает при асинхронных сбоях и в Express 4, и в Express 5?",
    "options": [
      "Возврат объекта ошибки в формате JSON",
      "Установка res.status(500) без завершения ответа",
      "Выбрасывание строк вместо Error",
      "Вызов next(err) из блока catch"
    ],
    "correctIndex": 3,
    "explanation": "Ручной catch плюс next(err) — переносимый между версиями проброс ошибок. Он остаётся приёмом, когда над сбоями нужен точный контроль.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "Каким потоком Node является объект ответа Express для целей потоковой передачи?",
    "options": [
      "Записываемым потоком, принимающим чанки write() и завершение end()",
      "Читаемым потоком данных запроса",
      "Только обёрткой сокета дуплекса",
      "Ни читаемым, ни записываемым"
    ],
    "correctIndex": 0,
    "explanation": "Ответы Express расширяют записываемый поток исходящего сообщения HTTP Node. Обработчики могут инкрементно писать чанки и сигнализировать завершение через end().",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "Когда читаемый поток подключён пайпом в res с опциями по умолчанию, когда завершается ответ?",
    "options": [
      "Только когда обработчик позже явно вызовет end",
      "Когда источник завершится, потому что pipe по умолчанию ставит end: true для назначения",
      "Только после первого чанка",
      "Когда клиент закроет вкладку"
    ],
    "correctIndex": 1,
    "explanation": "Pipe по умолчанию завершает записываемый поток, когда завершается читаемый. Именно поэтому пайпинг файлов обычно не требует ручного res.end().",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "Что включает res.flushHeaders() до записи любого чанка тела?",
    "options": [
      "Сжатие поздних чанков",
      "Более быстрое чтение тела запроса",
      "Раннюю отправку статуса и заголовков, как требуют SSE и конечные точки прогресса",
      "Завершение ответа без тела"
    ],
    "correctIndex": 2,
    "explanation": "Принудительная отправка заголовков сразу фиксирует блок заголовков в сокете. Потоковые конечные точки используют её, чтобы установить соединения до прихода первого события данных.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "Какая кодировка передачи используется, когда у потокового ответа нет известного Content-Length?",
    "options": [
      "Никакая, чанки запрещены",
      "Обёртка всего тела в Base64",
      "Только трейлеры HTTP/2",
      "Чанкованная кодировка передачи, обрамляющая каждую запись"
    ],
    "correctIndex": 3,
    "explanation": "Тела HTTP/1.1 неизвестной длины потоково идут чанками до завершающего чанка. Клиенты прозрачно пересобирают части.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response",
      "performance"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "Чего отправителю следует ожидать после того, как res.write(chunk) вернул false?",
    "options": [
      "События drain, сигнализирующего, что буферное пространство сокета восстановилось",
      "Следующего запроса",
      "Вечного завершения ответа",
      "Всегда тайм-аута в одну секунду"
    ],
    "correctIndex": 0,
    "explanation": "Возврат false применяет обратное давление со стороны записываемой стороны. Уважение к drain держит память производителя ограниченной при медленных клиентах.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "performance",
      "response"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "Зачем уничтожать вышестоящий читаемый поток, когда потоковый клиент отключается?",
    "options": [
      "Чтобы отправить финальный чанк",
      "Чтобы прекратить бесполезную работу диска и CPU ради ответа, который никто не прочитает",
      "Чтобы запустить повторы Express",
      "Чтобы повторно использовать сокет для тел keep-alive"
    ],
    "correctIndex": 1,
    "explanation": "Пайпы автоматически не отменяют источники при потере клиента в каждой настройке. Уничтожение читаемого потока освобождает дескрипторы файлов и прерывает бесполезную генерацию.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "performance",
      "error-handling"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "Какой формат на проводе пишет продюсер Server-Sent Events на каждое сообщение?",
    "options": [
      "Только JSON-строки",
      "Трейлеры HTTP на каждое сообщение",
      "Строки полей event/data, завершённые пустой строкой",
      "Блоков в кодировке Base64"
    ],
    "correctIndex": 2,
    "explanation": "EventSource разбирает строки полей вроде data: payload и диспетчеризует по пустой строке. Продюсеры должны завершать каждый кадр пустым разделителем.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response",
      "request"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "Зачем потоково отдавать большой файл вместо чтения его целиком в память сначала?",
    "options": [
      "Потоки на диске всегда быстрее",
      "Потоки автоматически сжимают",
      "Файлы клиенты получают только потоками",
      "Память остаётся почти постоянной независимо от размера файла, пока чанки текут"
    ],
    "correctIndex": 3,
    "explanation": "Пайпинг перемещает ограниченные чанки с диска в сокет, не материализуя файл. Это не даёт огромным загрузкам исчерпать память процесса.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "performance",
      "static-files"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "Какую ошибку вызывает запись в ответ после того, как res.end() его завершил?",
    "options": [
      "ERR_STREAM_WRITE_AFTER_END от записываемого потока",
      "Она молча дописывает второе тело",
      "404 для завершённого маршрута",
      "Никакой: end идемпотентен для записей"
    ],
    "correctIndex": 0,
    "explanation": "Завершённые записываемые потоки отклоняют дальнейшие записи ошибкой потока. Обработчики защищают поздние обратные вызовы от записи после завершения.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response",
      "error-handling"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "Чем Node stream pipeline() лучше ручного пайпа для ответов Express?",
    "options": [
      "Буферизует всё перед отправкой",
      "Пробрасывает ошибки и уничтожает все вовлечённые потоки при неудаче, сообщая через свой обратный вызов",
      "Отключает обработку обратного давления",
      "Работает только для файлов"
    ],
    "correctIndex": 1,
    "explanation": "pipeline подключает семантику очистки, которой традиционно не хватает пайпам. Неудачи в любом месте сносят цепочку и проявляются один раз через обратный вызов.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "error-handling",
      "performance"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "Что означает числовая настройка trust proxy, например 1?",
    "options": [
      "Доверять любому числу переходов прокси",
      "Доверять прокси на порту 1",
      "Доверять только ближайшему одиночному переходу, прежде чем брать переданные значения",
      "Полностью отключать переданные заголовки"
    ],
    "correctIndex": 2,
    "explanation": "Число считает доверенные переходы наружу от сокетного пира. При 1 Express верит ближайшему прокси и выводит клиентские данные из его позиции в переданной цепочке.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request",
      "app"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "Какую форму может принимать пользовательская функция trust proxy?",
    "options": [
      "Получает только объекты ответа",
      "Строку с именем одного домена",
      "Пользовательская логика не поддерживается",
      "Функцию адреса и необязательного ip, возвращающую, доверен ли этот переход"
    ],
    "correctIndex": 3,
    "explanation": "Функциональная форма делегирует каждое решение по переходу коду приложения. Она получает адрес-кандидат, чтобы политики доверяли только конкретным сетям.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app",
      "security"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "Какие предопределённые имена подсетей может принимать trust proxy?",
    "options": [
      "loopback, linklocal и uniquelocal",
      "internal, public и global",
      "localhost, intranet, extranet",
      "Home, office, vpn"
    ],
    "correctIndex": 0,
    "explanation": "Express понимает именованные диапазоны, покрывающие loopback, link-local и unique-local адреса. Они удобны, когда прокси живут на этих приватных отрезках.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app",
      "security"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "Почему trust proxy: true опасно, когда Express напрямую смотрит в интернет?",
    "options": [
      "Замедляет разбор переданных заголовков",
      "Любой клиент может подделать заголовки X-Forwarded-* и выглядеть произвольными IP, протоколами или хостами",
      "Он раскрывает секрет сессии",
      "Глобально отключает защищённые cookie"
    ],
    "correctIndex": 1,
    "explanation": "Поголовное доверие трактует клиентские заголовки как факт. Атакующие эксплуатируют это, подделывая идентичности в журналах, квотах и проверках доступа.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security",
      "request"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "При каком условии X-Forwarded-Proto определяет req.protocol?",
    "options": [
      "Всегда, даже без настройки доверия",
      "Только для websocket-апгрейдов",
      "Когда передающий его переход доверен настройкой trust proxy",
      "Только на сокетах порта 443"
    ],
    "correctIndex": 2,
    "explanation": "Переданному proto верят только через доверенные переходы. Это позволяет завершению TLS верно сообщать https, не открывая подделку недоверенным клиентам.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "Какой переданный заголовок поставляет req.hostname за доверенным прокси?",
    "options": [
      "X-Forwarded-For",
      "X-Real-IP",
      "Forwarded-Proto",
      "X-Forwarded-Host"
    ],
    "correctIndex": 3,
    "explanation": "Хостовый вариант несёт публичное полномочие, которое использовал клиент. Доверенные развёртывания показывают его как hostname с любым портом убранным.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "В req.ips какой конец цепочки появляется первым?",
    "options": [
      "Ближайший прокси, список идёт наружу к клиенту",
      "Исходный клиент, всегда от последнего к первому наоборот",
      "Адресный порядок по алфавиту",
      "Прямой сокетный пир исключён или включён правилами доверия"
    ],
    "correctIndex": 0,
    "explanation": "proxyaddr упорядочивает переданные адреса от ближайшего перехода наружу. req.ip затем выбирает первую запись, всё ещё считающуюся доверенной по настройке.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "Что кроме req.ip включает правильная настройка trust proxy?",
    "options": [
      "Только более быструю раздачу статики",
      "req.protocol, req.secure и req.hostname, отражающие внешние значения",
      "Автоматическое одобрение CORS",
      "Пул соединений с базой данных"
    ],
    "correctIndex": 1,
    "explanation": "То же решение о доверии управляет семейством переданных заголовков. Правильные переходы заставляют протокол, хост и IP клиента описывать внешний запрос.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request",
      "app"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "Что сам обратный прокси должен отправлять, чтобы у trust proxy было что читать?",
    "options": [
      "Номер порта Express",
      "Cookie сессий для клиентов",
      "Заголовки X-Forwarded-For, X-Forwarded-Proto и X-Forwarded-Host, установленные прокси",
      "Секрет приложения в заголовках"
    ],
    "correctIndex": 2,
    "explanation": "Express может доверять только тому, что приходит. Конфигурация прокси должна дописывать переданные заголовки, иначе приложение видит лишь пира-прокси.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "deployment",
      "security"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "Как ведёт себя req.socket.remoteAddress за доверенным прокси?",
    "options": [
      "Следует X-Forwarded-For как req.ip",
      "Становится undefined за прокси",
      "Равен значениям заголовка Server",
      "Остаётся прямым TCP-пиром, обычно прокси, независимо от доверия"
    ],
    "correctIndex": 3,
    "explanation": "Настройки доверия влияют на интерпретацию заголовков Express, а не на нижележащий сокет. Прямой пир соединения остаётся виден через адрес сокета.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "Как воркеры Node cluster разделяют один слушающий порт приложения Express?",
    "options": [
      "Воркеры разделяют серверный дескриптор от primary, а ядро распределяет соединения",
      "Каждый воркер привязывается к другому порту, а primary проксирует",
      "Сокеты принимает только primary и пересылает запросы",
      "Воркеры по очереди привязываются со временем"
    ],
    "correctIndex": 0,
    "explanation": "Форкнутые воркеры наследуют слушающий сокет, поэтому все могут принимать на одном порту. Планировщик операционной системы отдаёт каждое соединение воркеру.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance",
      "deployment"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "С каким числом воркеров обычно форкают кластер Express, ограниченного CPU?",
    "options": [
      "По одному на каждое входящее соединение",
      "Примерно по одному на ядро CPU",
      "В два раза больше числа маршрутов",
      "Фиксированную сотню независимо от железа"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript выполняется на одном ядре в воркере, поэтому соответствие числу ядер использует машину без явной переподписки. Приложения, ограниченные вводом-выводом, могут настраивать поверх этой базы.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "Почему состояние в памяти на процесс становится ненадёжным между воркерами кластера?",
    "options": [
      "Воркеры не умеют держать переменные",
      "Кластер сериализует всё состояние через primary",
      "У каждого воркера отдельная память, поэтому запросы, попавшие в другой воркер, видят другое состояние",
      "Состояние разделяется через слушающий сокет"
    ],
    "correctIndex": 2,
    "explanation": "Соединения распределяются без гарантий привязки. Счётчики, кэши и сессии в памяти поэтому расходятся, если их не перенести в общие хранилища.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "sessions",
      "performance"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "Что primary кластера может сделать при неожиданном завершении воркера?",
    "options": [
      "Ничего: порт закрывается навсегда",
      "Перезапустить всю машину",
      "Повысить обработчик маршрута до primary",
      "Зафоркать воркера-замену, чтобы восстановить мощность"
    ],
    "correctIndex": 3,
    "explanation": "Primary наблюдает за детьми через события exit. Перезапуск замен — стандартный самовосстанавливающийся приём для упавших воркеров.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "Как primary кластера и воркеры обмениваются короткими сообщениями?",
    "options": [
      "Через IPC: process.send и события message",
      "Через общие HTTP-маршруты",
      "Через статические файлы на диске",
      "Через переменные окружения после запуска"
    ],
    "correctIndex": 0,
    "explanation": "Форкнутые воркеры получают IPC-канал к primary. Координационные сообщения вроде уведомлений о готовности воркера ездят по этому каналу.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "Какие свойства идентифицируют роль процесса в современном коде Node cluster?",
    "options": [
      "primary задан только на воркерах",
      "cluster.isPrimary в primary и cluster.isWorker в воркерах",
      "Строки process.role",
      "Булевы app.isCluster"
    ],
    "correctIndex": 1,
    "explanation": "Современный Node даёт на модуле cluster предикаты isPrimary и isWorker. Точки входа ветвят запуск сервера по проверке primary.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "Что делает аккуратное отключение воркера в терминах кластера?",
    "options": [
      "Немедленно убивает активные сокеты",
      "Повышает воркера до primary",
      "Останавливает приём воркером новых соединений, завершая текущую работу",
      "Дублирует воркера"
    ],
    "correctIndex": 2,
    "explanation": "Disconnect разрывает IPC и приём новых соединений, не прерывая активные запросы. Наблюдатели используют его при скользящих перезапусках и завершении.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "graceful-shutdown"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "Что кластеризация не исправляет для одного медленного синхронного обработчика Express?",
    "options": [
      "Насыщение CPU по всему парку",
      "Разделение порта",
      "Наблюдение за воркерами",
      "Заблокированный цикл событий воркера, обрабатывающего этот запрос"
    ],
    "correctIndex": 3,
    "explanation": "Другие воркеры остаются отзывчивыми, но неудачный воркер зависает, пока блокирующий код не завершится. Исправление синхронных узких мест локально по-прежнему важно.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "Как режим кластера PM2 соотносится с модулем Node cluster?",
    "options": [
      "PM2 форкает несколько экземпляров приложения по ядрам собственным наблюдением вне внутрипроцессного кода кластера",
      "PM2 заменяет маршрутизацию Express",
      "PM2 только запускает тесты",
      "PM2 отключает процессы воркеров"
    ],
    "correctIndex": 0,
    "explanation": "Менеджеры процессов могут сами форкать N копий скрипта приложения. Это даёт загрузку ядер без вызова cluster.fork из кода приложения.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "Как соединения балансируются между воркерами кластера, разделяющими сокет?",
    "options": [
      "Express маршрутизирует round-robin по идентификатору пользователя",
      "Ядро принимает ожидающие соединения по ожидающим воркерам без гарантий уровня приложения",
      "Primary вручную пересылает каждый запрос",
      "Воркеры торгуются по длине очереди"
    ],
    "correctIndex": 1,
    "explanation": "Распределение приёма общего сокета происходит ниже Express. Привязка для конкретного клиента обычным кластером поэтому не гарантируется.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance",
      "deployment"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "Какой сигнал контейнеры и оркестраторы обычно отправляют первым при остановке процесса Express?",
    "options": [
      "SIGKILL без шанса на очистку",
      "Всегда SIGHUP",
      "SIGTERM с запросом аккуратного завершения",
      "SIGPIPE"
    ],
    "correctIndex": 2,
    "explanation": "SIGTERM просит процесс завершиться добровольно. Только после тайм-аута на подготовку платформа эскалирует до SIGKILL.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "Что меняет server.close(callback) в отношении новых соединений?",
    "options": [
      "Мгновенно уничтожает каждый сокет",
      "Ставит цикл событий на паузу",
      "Перенаправляет трафик на другие порты",
      "Прекращает приём новых соединений и вызывает обратный вызов, когда существующие завершатся"
    ],
    "correctIndex": 3,
    "explanation": "close() дренирует, а не прерывает: слушатели закрываются, установленные соединения завершаются. Обратный вызов сигнализирует, что сокет полностью дренирован.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "Каков риск вызова server.closeAllConnections() при завершении?",
    "options": [
      "Он уничтожает активные соединения, прерывая выполняющиеся запросы, которые клиенты могут повторить",
      "Он убирает только простаивающие сокеты",
      "Продлевает период подготовки",
      "Дублирует ответы"
    ],
    "correctIndex": 0,
    "explanation": "Принудительное уничтожение сокетов меняет корректность на скорость у крайнего срока. Это запасной вариант после того, как дренаж получит шанс, а не первый ход.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "performance"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "Что закрывает server.closeIdleConnections() при дренаже?",
    "options": [
      "Пулы базы данных",
      "Простаивающие keep-alive сокеты между запросами, активные не трогая",
      "Слушающие порты других процессов",
      "Дескрипторы статических файлов"
    ],
    "correctIndex": 1,
    "explanation": "Простаивающие keep-alive сокеты иначе могут держать server.close открытым бесконечно. Закрытие только простаивающих разблокирует завершение, не прерывая работу.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "performance"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "Почему конечная точка готовности должна начинать отказывать, как только начинается завершение?",
    "options": [
      "Чтобы запустить цикл падений",
      "Чтобы удалить записи здоровья",
      "Чтобы балансировщики перестали слать новый трафик, пока выполняющаяся работа дренируется",
      "Чтобы ротировать секреты сессий"
    ],
    "correctIndex": 2,
    "explanation": "Дренаж лучше работает, когда приток останавливается рано. Отказ готовности убирает экземпляр из ротации ещё до закрытия слушателя.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment",
      "proxy"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "Какую роль играет тайм-аут завершения после SIGTERM?",
    "options": [
      "Удлиняет каждый запрос",
      "Повторяет тот же запрос",
      "Отключает обработку сигналов",
      "После его истечения оставшиеся соединения принудительно закрываются или процесс убивается"
    ],
    "correctIndex": 3,
    "explanation": "Периоды подготовки ограничивают срок дренажа. Истечение эскалирует до принудительного сноса, чтобы развёртывания не висели вечно.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "Какой порядок сохраняет пулы баз данных в безопасности при завершении Express?",
    "options": [
      "Сначала дренировать HTTP-запросы, затем закрывать пулы, используемые этими обработчиками",
      "Сначала закрывать пулы, затем HTTP",
      "Оба порядка всегда эквивалентны",
      "Пулы никогда не следует закрывать"
    ],
    "correctIndex": 0,
    "explanation": "Выполняющиеся обработчики могут всё ещё делать запросы, пока завершаются ответы. Закрытие пула после HTTP-дренажа избегает ложных сбоев запросов посреди выполнения.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "Зачем защищать обработчики сигналов от двойного запуска завершения?",
    "options": [
      "Сигналы не могут повторяться",
      "Второй сигнал при дренаже не должен перезапускать очистку или непоследовательно завершать посреди дренажа",
      "Защиты ускоряют доставку сигналов",
      "Node автоматически дедуплицирует слушателей"
    ],
    "correctIndex": 1,
    "explanation": "Операторы и платформы могут сигнализировать повторно. Идемпотентные обработчики превращают повторы в no-op или немедленные завершения по политике, а не в двойную очистку.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "Когда обработчик завершения Express должен явно вызывать process.exit?",
    "options": [
      "Немедленно по сигналу, до дренажа",
      "Никогда: циклы событий всегда скоро опустошаются",
      "После завершения очистки или истечения принудительного тайм-аута",
      "Только по SIGINT из терминала"
    ],
    "correctIndex": 2,
    "explanation": "Явное завершение — финальный шаг после закрытия серверов и пулов. Ранний вызов побеждает саму цель аккуратного дренажа.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "Что происходит с совершенно новым соединением, пришедшим после начала server.close()?",
    "options": [
      "Оно принимается и встаёт в очередь бессрочно",
      "Автоматически маршрутизируется другому воркеру",
      "Становится websocket-апгрейдом",
      "Слушатель закрыт, поэтому новые соединения отклоняются"
    ],
    "correctIndex": 3,
    "explanation": "Закрытие останавливает приём на уровне сокета. Продолжаются только предсуществующие соединения, пока не завершатся или крайний срок не закроет их принудительно.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "Для чего на самом деле нужен express-generator?",
    "options": [
      "CLI-скаффолдер, создающий скелет проекта Express с обычной структурой",
      "Зависимость времени выполнения для production",
      "Замена для app.listen",
      "Инструмент миграций базы данных"
    ],
    "correctIndex": 0,
    "explanation": "Генератор один раз пишет стартовые файлы; приложения после этого от него не зависят. Он кодирует соглашения о проводке приложения, маршрутах, представлениях и статических ресурсах.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "Какую роль играет bin/www в сгенерированном приложении?",
    "options": [
      "Отрисовывает все шаблоны",
      "Исполняемая точка входа, создающая HTTP-сервер и начинающая слушать",
      "Хранит загруженные файлы",
      "Определяет каждый маршрут"
    ],
    "correctIndex": 1,
    "explanation": "bin/www требует app.js, нормализует порт, создаёт http.Server и обрабатывает ошибки listen. Его отделение держит app.js тестируемым без привязки порта.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app",
      "testing"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "Что сгенерированный app.js обычно подключает из коробки?",
    "options": [
      "Только JSON API с моделями базы данных",
      "По умолчанию аутентификацию и сессии",
      "Представления, журналирование, разборщики, статику, роутеры, 404 и обработчики ошибок в обычном порядке",
      "Воркеров кластера"
    ],
    "correctIndex": 2,
    "explanation": "Скаффолд демонстрирует стандартную последовательность мидлваров для серверно отрисовываемого приложения. Разработчики затем прореживают или расширяют эти слои под свой продукт.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "middleware",
      "views"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "Что выбирает опция генератора --view?",
    "options": [
      "Production-имя хоста",
      "Порт, который привязывает bin/www",
      "CSS-препроцессор",
      "Зависимости движка шаблонов и стартовые представления, включённые в скаффолд"
    ],
    "correctIndex": 3,
    "explanation": "Выборы представлений вроде pug или ejs устанавливают соответствующий пакет движка и добавляют примеры шаблонов. Без опции шаблонизация предварительно не настраивается.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views",
      "template-engines"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "На какую стартовую проводку влияет опция генератора --css?",
    "options": [
      "Настраивается ли CSS-препроцессор вроде Sass со стартовыми таблицами стилей",
      "Сжатие ответов",
      "Шифрование cookie",
      "Хранение сессий"
    ],
    "correctIndex": 0,
    "explanation": "Опции CSS включают выбранный инструментарий препроцессора и раскладку скомпилированных таблиц стилей. Скаффолд обычного CSS остаётся доступен без неё.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "static-assets",
      "views"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "Как организованы стартовые маршруты в сгенерированном приложении?",
    "options": [
      "Все маршруты внутри bin/www",
      "Небольшие модули роутеров в routes/, например index и users",
      "Один файл на каждый заголовок HTTP",
      "Сгенерированные SQL-файлы"
    ],
    "correctIndex": 1,
    "explanation": "routes/index.js и routes/users.js показывают модульный приём роутеров, который продвигает генератор. app.js монтирует каждый по своему префиксу.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "router",
      "routing"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "Что выполняет сгенерированный скрипт npm start?",
    "options": [
      "nodemon, наблюдающий за представлениями",
      "Снова CLI генератора",
      "node ./bin/www для запуска скаффолженного сервера",
      "Production-наблюдателя кластера"
    ],
    "correctIndex": 2,
    "explanation": "Скрипт start указывает на сгенерированную исполняемую точку входа. Запуск npm start поэтому стартует HTTP-сервер на настроенном порту.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "Какое предупреждение относится к использованию генератора --force в существующем каталоге?",
    "options": [
      "Безопасно ускоряет скаффолдинг",
      "Автоматически удаляет node_modules",
      "Принудительно включает production-режим",
      "Может перезаписать существующие файлы свежим содержимым скаффолда"
    ],
    "correctIndex": 3,
    "explanation": "Force преодолевает проверки существования, защищающие прежнюю работу. Вдумчивый запуск её в ухоженном проекте может затоптать рукописные файлы.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Зачем держать сгенерированный app.js отдельно от кода прослушивания?",
    "options": [
      "Чтобы тесты могли импортировать приложение без привязки порта, пока bin/www владеет запуском",
      "Чтобы шаблоны отрисовывались быстрее",
      "Чтобы маршруты регистрировались дважды",
      "Чтобы статика сжималась"
    ],
    "correctIndex": 0,
    "explanation": "Импорт app.js должен быть лёгким по побочным эффектам для supertest и подобных инструментов. Прослушивание принадлежит исполняемой точке входа, а не модулю проводки.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "testing",
      "app"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "Какие вспомогательные файлы генератор обычно кладёт в новый проект?",
    "options": [
      "Только package.json",
      ".gitignore рядом с манифестом и папками представлений, публичных ресурсов и маршрутов",
      "Скомпилированные бандлы dist",
      "Production-сертификаты"
    ],
    "correctIndex": 1,
    "explanation": "Скаффолды включают бытовые файлы, чтобы свежий репозиторий стартовал разумно. Файл игнорирования держит локальные артефакты вроде node_modules вне коммитов.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "Зачем тестам импортировать приложение Express без привязки слушающего порта?",
    "options": [
      "Порты замедляют supertest",
      "Supertest не умеет читать слушающие приложения",
      "Импорт слушающего сервера сталкивается между параллельными наборами и вешает запуски тестов",
      "Приложения должны слушать до регистрации любого маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Чистый экспорт приложения позволяет supertest гонять запросы в памяти без управления сокетами. Держа listen() в точке входа, мы избегаем конфликтов портов и открытых дескрипторов.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app",
      "deployment"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "Какое дополнительное состояние агент supertest держит между запросами?",
    "options": [
      "Соединения к базе данных",
      "Кэши шаблонов",
      "Содержимое хранилища сессий на сервере",
      "Cookie, как крошечную баночку браузера для тестовой сессии"
    ],
    "correctIndex": 3,
    "explanation": "Обычные вызовы request stateless, а агент запоминает значения Set-Cookie. Потоки входа, опирающиеся на cookie, поэтому корректно тестируются через агентов.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "Зачем привязывать тестовые серверы к порту 0, когда нужен настоящий сокет?",
    "options": [
      "ОС назначает свободный эфемерный порт, избегая столкновений между параллельными наборами",
      "Порт 0 всегда быстрее",
      "Express игнорирует порт 0 и использует обнаружение LAN",
      "Порт 0 включает HTTPS в тестах"
    ],
    "correctIndex": 0,
    "explanation": "Фиксированные порты сталкиваются при параллельном запуске наборов. Эфемерное назначение гарантирует каждому серверу собственный достижимый адрес.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Зачем нужно закрывать тестовые серверы в teardown?",
    "options": [
      "Закрытие ускоряет утверждения",
      "Открытые слушатели и keep-alive сокеты держат раннеры в стиле Jest живыми после завершения утверждений",
      "Закрытие автоматически обновляет маршруты",
      "Серверы протекают памятью на каждое утверждение"
    ],
    "correctIndex": 1,
    "explanation": "Слушающий сокет — открытый дескриптор, не дающий процессу завершиться. Закрытие его в afterAll позволяет раннеру завершиться вместо тайм-аута.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "graceful-shutdown"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "Что дают швы зависимостей вроде сервисов в app.locals в тестах Express?",
    "options": [
      "Более быструю отрисовку шаблонов",
      "Автоматическое обнаружение маршрутов",
      "Обработчики могут выполняться на заглушечных базах данных и сервисах, внедрённых на набор",
      "Аутентификацию без cookie"
    ],
    "correctIndex": 2,
    "explanation": "Чтение коллабораторов из заменяемого места позволяет тестам менять настоящую инфраструктуру на подделки. Те же обработчики тогда детерминированно выполняются офлайн.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app",
      "locals"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "Зачем цепочка нескольких вызовов .expect в одном потоке утверждения supertest?",
    "options": [
      "Каждое expect игнорируется в пользу последнего",
      "Expect регистрируют маршруты",
      "Цепочка автоматически закрывает сервер",
      "Статус, заголовки и тело можно проверить одним читаемым утверждением запроса"
    ],
    "correctIndex": 3,
    "explanation": "Ожидания supertest накапливаются на беглой цепочке до await или end. Это держит проверки статуса и полезной нагрузки вместе в месте вызова.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "response"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Какие не-счастливые пути заслуживают явных тестов маршрутов Express?",
    "options": [
      "404, сбои проверки, отказы аутентификации и обработка ошибок 500",
      "Важны только успешные GET",
      "Только статические ресурсы",
      "Пути ошибок нельзя тестировать через supertest"
    ],
    "correctIndex": 0,
    "explanation": "Ошибки сосредоточены на границах, где контракты становятся ошибками. Покрытие статусов и тел ошибок закрепляет поведение, от которого на самом деле зависят пользователи.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "error-handling",
      "validation"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "Чем ожидание цепочки supertest отличается от использования .end(callback)?",
    "options": [
      "Ожидание только для серверов не-Express",
      "Цепочка тогдабельна, поэтому тесты могут её await-ить (или передать тот же стиль обратного вызова end)",
      "Ожидание пропускает утверждения",
      "Современному supertest нужны обратные вызовы"
    ],
    "correctIndex": 1,
    "explanation": "Запросы supertest реализуют интерфейс thenable для асинхронных тестов. Любой стиль завершает запрос и выполняет ожидания до продолжения утверждений.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "async-handlers"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "Тесты какого рода представляют проверки маршрутов через supertest?",
    "options": [
      "Чистые модульные тесты математических помощников",
      "Браузерные сквозные тесты с отрисовкой",
      "Интеграционные тесты уровня HTTP, выполняющие мидлвары, маршрутизацию и обработчики вместе",
      "Нагрузочные тесты"
    ],
    "correctIndex": 2,
    "explanation": "Supertest гоняет настоящий стек приложения по семантике HTTP без браузера. Он проверяет контракты между слоями, а не изолированные функции.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "Зачем задавать детерминированные значения окружения перед импортом приложения в тестах?",
    "options": [
      "Тесты игнорируют файлы конфигурации",
      "Окружение влияет только на развёртывание",
      "Импорты автоматически снимают снимок process.env",
      "Настройки вроде env, секретов и путей представлений читаются во время импорта и запуска"
    ],
    "correctIndex": 3,
    "explanation": "Модули часто захватывают конфигурацию при загрузке. Установка тестового окружения первой не даёт наборам унаследовать настройки машины разработчика.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app",
      "deployment"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "Почему развёрнутая конфигурация Express, например порт и секреты, должна идти из переменных окружения?",
    "options": [
      "Платформы внедряют разные значения на окружение без перестройки или правки кода",
      "Переменные окружения быстрее разбирать",
      "Код не может содержать числа больше лимитов",
      "Express требует чтений env для маршрутизации"
    ],
    "correctIndex": 0,
    "explanation": "Конфигурация в стиле twelve-factor отделяет значения развёртывания от артефакта. Одна и та же сборка работает на ноутбуке, staging и production сменой только её окружения.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "Что гарантирует npm ci такого, чего не гарантирует npm install в CI-развёртываниях?",
    "options": [
      "Пропускает проверку lock-файла",
      "Ставит ровно зафиксированное дерево и громко падает при расхождении lock-файла",
      "Компилирует нативные модули вдвое быстрее",
      "Игнорирует devDependencies"
    ],
    "correctIndex": 1,
    "explanation": "Чистые установки из lock-файла делают сборки воспроизводимыми. Несовпадения падают сразу, а не молча разворачивают непроверенные сочетания зависимостей.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "Как скользящие развёртывания избегают простоя экземпляров Express?",
    "options": [
      "Все экземпляры останавливаются разом ненадолго",
      "Трафик встаёт на время регистрации маршрутов",
      "Новые экземпляры стартуют и берут трафик, пока старые дренируются и уходят",
      "Порт последовательно перепривязывает каждая версия"
    ],
    "correctIndex": 2,
    "explanation": "Заменяющие экземпляры перекрываются с предшественниками под балансировщиком. Выполняющаяся работа дренируется из старых процессов, пока новые уже обслуживают.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "Где должны жить production-секреты развёрнутого приложения Express?",
    "options": [
      "Закоммиченными в константах app.js",
      "Внутри публичных статических файлов",
      "Значениями по умолчанию в примерах README",
      "В окружении или хранилищах секретов, внедряемых при запуске, никогда в контроле исходников"
    ],
    "correctIndex": 3,
    "explanation": "Репозитории протекают и сохраняются в истории. Внедрение при запуске держит учётные данные вне коммитов и позволяет ротацию без правок кода.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "Что меняет NODE_ENV=production во внутреннем поведении Express?",
    "options": [
      "Включает значения кэширования представлений по умолчанию и скрывает детали стековых трасс ошибок",
      "Автоматически запускает кластеризацию",
      "Отключает все мидлвары",
      "Принудительно включает HTTPS локально"
    ],
    "correctIndex": 0,
    "explanation": "Production-режим меняет отлаживаемость на скорость и безопасность. Кэширование шаблонов включается, а вывод финального обработчика становится обобщённым.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "express-generator",
      "error-handling"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "Что нужно вынести наружу, чтобы приложение Express могло масштабироваться горизонтально без состояния?",
    "options": [
      "Определения маршрутов",
      "Сессии, загрузки и кэши, державшиеся в памяти процесса",
      "Скрипты package.json",
      "Только файлы статических шаблонов"
    ],
    "correctIndex": 1,
    "explanation": "Любой экземпляр должен уметь обслужить любой запрос. Общие хранилища состояния сессий и файлов делают экземпляры взаимозаменяемыми за балансировщиком.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "sessions",
      "clustering"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "Как завершение TLS на обратном прокси меняет развёрнутый сокет Express?",
    "options": [
      "Express всё равно должен сам завершать TLS",
      "TLS полностью отключается",
      "Прокси обрабатывает HTTPS снаружи, а Express слушает обычный HTTP внутри",
      "Сессии автоматически становятся небезопасными"
    ],
    "correctIndex": 2,
    "explanation": "Множество платформ завершают сертификаты на граничном прокси. Express тогда нужны trust proxy и переданные заголовки, чтобы восстановить внешние факты.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "proxy",
      "security"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "Зачем закреплять версию Node.js в engines или .nvmrc для развёртываний?",
    "options": [
      "Новый Node всегда медленнее",
      "Маршрутам Express нужны фиксированные версии",
      "Закрепление включает кластеризацию",
      "CI, локальные машины и production тогда выполняют одну и ту же семантику времени выполнения"
    ],
    "correctIndex": 3,
    "explanation": "Дрейф времени выполнения создаёт сбои «у меня работает». Объявленная версия заставляет каждое окружение ставить один и тот же Node.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "Зачем журналировать production-вывод Express в stdout/stderr вместо локальной ротации файлов?",
    "options": [
      "Платформы централизованно собирают стандартные потоки, а контейнеры эфемерны",
      "Файлы не умеют хранить журналы",
      "Stdout сжимает журналы",
      "Файлы замедляют ответы"
    ],
    "correctIndex": 0,
    "explanation": "Развёрнутые экземпляры свободно заменяются, поэтому локальные файлы исчезают вместе с ними. Поток в платформенный коллектор переживает смену экземпляров.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "logging"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "Что должно входить в стратегию проверки здоровья развёртывания сверх голого 200?",
    "options": [
      "Только существование процесса",
      "Liveness для решений перезапуска плюс readiness, отражающий зависимости и дренирующее состояние",
      "Содержимое базы данных, эхом отдаваемое публично",
      "Списки статических файлов"
    ],
    "correctIndex": 1,
    "explanation": "Разным потребителям нужны разные сигналы. Liveness решает перезапуски, а readiness — маршрутизацию трафика при запуске и завершении.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown",
      "testing"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "В каком виде журналирования morgan специализируется для приложений Express?",
    "options": [
      "Трассировка запросов к базе данных",
      "Отчёты о минификации статических ресурсов",
      "Журналирование доступа к HTTP-запросам — одна строка на цикл ответа",
      "Только ошибки компиляции шаблонов"
    ],
    "correctIndex": 2,
    "explanation": "Morgan — мидлвар журналирования запросов, выдающий строки с методом, путём, статусом и временем. Он дополняет журналы приложения, а не заменяет их.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "Какие поля формат morgan combined добавляет сверх common?",
    "options": [
      "JSON тела запроса",
      "Содержимое сессии",
      "ETag ответа",
      "Поля referrer и user-agent в стиле combined из Apache"
    ],
    "correctIndex": 3,
    "explanation": "Combined расширяет обычную строку журнала полями referer и user-agent. Этот дополнительный контекст помогает анализировать источники трафика и типы клиентов.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "Как объявляются пользовательские токены morgan для пользовательских форматов?",
    "options": [
      "morgan.token(name, fn) регистрирует именованный токен, пригодный в форматах",
      "app.set(\"morgan token\", fn)",
      "Токены нужно вписывать в исходник morgan",
      "Токены читаются из переменных окружения"
    ],
    "correctIndex": 0,
    "explanation": "Реестр токенов — точка расширения для значений, производных от запроса. С получением имени форматы могут подставлять их как встроенные токены.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "Что управляет опция stream у morgan?",
    "options": [
      "Потоковую передачу тела запроса",
      "Записываемое назначение, куда строки пишутся вместо process.stdout",
      "Размеры чанков ответа",
      "Раздачу статических файлов"
    ],
    "correctIndex": 1,
    "explanation": "Опция stream перенаправляет вывод журнала в файлы или другие записываемые объекты. Так в развёртываниях производят файловые журналы доступа.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "Для чего в production-настройках используется morgan skip?",
    "options": [
      "Пропуск регистрации маршрутов",
      "Пропуск тел ответов",
      "Подавление отдельных запросов вроде шумных проверок здоровья в журнале",
      "Пропуск мидлваров аутентификации"
    ],
    "correctIndex": 2,
    "explanation": "Предикат может исключать предсказуемые высокочастотные пробы. Это держит журналы доступа сосредоточенными на значимом трафике.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "deployment",
      "testing"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "Что меняется при morgan immediate: true?",
    "options": [
      "Запросы обходят прочие мидлвары",
      "Тела захватываются в журналы",
      "Токены статуса становятся точными раньше",
      "Строка журналируется при прибытии, а не когда ответ завершится"
    ],
    "correctIndex": 3,
    "explanation": "Режим immediate записывает только факты времени входа. Токены, зависящие от ответа, такие как статус и время ответа, в этой ранней строке недоступны.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "Зачем в более крупных сервисах Express предпочитать структурированные JSON-журналы с уровнями?",
    "options": [
      "Уровни и поля позволяют коллекторам фильтровать ошибки и механически соединять контекст запроса",
      "JSON-журналы всегда короче",
      "JSON отключает метки времени",
      "Уровни заменяют конечные точки здоровья"
    ],
    "correctIndex": 0,
    "explanation": "Машиночитаемые записи чисто проходят через агрегаторы. Уровни серьёзности отделяют сбои, достойные пейджера, от рутинных трасс доступа.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "deployment",
      "error-handling"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "Что даёт корреляционный request-id по всем журналам Express?",
    "options": [
      "Более быструю раздачу статики",
      "Один идентификатор, связывающий строки мидлваров, обработчика и нижележащих журналов для одного запроса",
      "Автоматические повторы",
      "Общие cookie между пользователями"
    ],
    "correctIndex": 1,
    "explanation": "Сгенерированные или пробрасываемые идентификаторы делают разбросанные строки соединяемыми. Отладка многослойных запросов становится поиском, а не археологией по меткам времени.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "request",
      "middleware"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "Какие данные запроса нельзя никогда писать в журналы доступа или приложения?",
    "options": [
      "Методы HTTP и пути",
      "Коды статуса",
      "Пароли, заголовки авторизации, токены и секреты сессий",
      "Времена ответов"
    ],
    "correctIndex": 2,
    "explanation": "Журналы широко хранятся и копируются. Учётный материал в строках журнала создаёт вторую поверхность утечки сверх самой базы данных.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "security",
      "authentication"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "Зачем регистрировать журналирование запросов рано в стеке мидлваров?",
    "options": [
      "Раннее журналирование отключает сжатие",
      "Маршруты не могут выполняться без журналеров",
      "Ранние слои первыми получают статические ресурсы",
      "Оно захватывает нижележащие ошибки и полное время ответа маршрутов, зарегистрированных после него"
    ],
    "correctIndex": 3,
    "explanation": "Журналирование по завершении ответа должно оборачивать измеряемые обработчики. Регистрация morgan первой гарантирует, что сбои внутри маршрутов всё равно породят строки.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "Как мидлвар сжатия решает, сжимать ли ответ gzip?",
    "options": [
      "Проверяет Accept-Encoding и размер по своему порогу перед кодированием",
      "Сжимает каждый ответ безусловно",
      "Сжимаются только статические файлы",
      "Сжатие игнорирует поддержку клиентом"
    ],
    "correctIndex": 0,
    "explanation": "Мидлвар сначала ведёт переговоры о возможности кодирования, затем применяет экономически разумный порог размера. Неподдерживающие клиенты получают тела как есть.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware",
      "response"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "Зачем пропускать сжатие для крошечных ответов?",
    "options": [
      "Крошечные тела нельзя сжать gzip",
      "Накладные расходы заголовков и CPU могут превышать экономию на очень маленьких полезных нагрузках",
      "Клиенты отклоняют маленькие сжатые тела",
      "Пороги требует HTTP"
    ],
    "correctIndex": 1,
    "explanation": "Обрамление сжатия добавляет байты и работу. Ниже порога отдача как есть дешевле кодирования горстки байтов.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "response"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Почему фильтр сжатия обычно пропускает изображения и архивы?",
    "options": [
      "Они слишком большие для потоковой передачи",
      "Браузеры запрещают их сжатие",
      "Уже сжатые бинарные форматы мало выигрывают и тратят CPU впустую",
      "Фильтры существуют только для JSON"
    ],
    "correctIndex": 2,
    "explanation": "Медиа с энтропийным кодированием уже близко к своему нижнему размеру. Повторная попытка gzip сжигает CPU ради ничтожного или отрицательного выигрыша.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "static-assets",
      "response"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "Какой ресурс экономит production-кэширование представлений при повторных отрисовках?",
    "options": [
      "Соединения к базе данных",
      "Рукопожатия TLS",
      "Разбор cookie",
      "Чтения файлов шаблонов и работу компиляции в движке"
    ],
    "correctIndex": 3,
    "explanation": "Кэшированные движки повторно используют скомпилированные шаблоны вместо перечтения и перекомпиляции на каждый запрос. Production-режим включает это по умолчанию.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "views",
      "template-engines"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "Почему синхронная файловая или криптографическая работа в обработчиках вредит каждому параллельному пользователю?",
    "options": [
      "Блокирует однопоточный цикл событий, поэтому никакой другой запрос не продвигается",
      "Использует больше дискового пространства",
      "Отключает keep-alive",
      "Принудительно включает разбор JSON"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики Node разделяют один цикл событий на процесс. Долгая синхронная работа замораживает таймеры, сокеты и все прочие запросы за ней.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "Как асинхронный ввод-вывод улучшает пропускную способность Express без лишних ядер?",
    "options": [
      "Ускоряет дисковые приводы",
      "Пока один запрос ждёт ввода-вывода, цикл событий обслуживает других вместо простоя",
      "Предвычисляет ответы",
      "Устраняет нужду в базах данных"
    ],
    "correctIndex": 1,
    "explanation": "Неблокирующие операции отпускают поток во время ожиданий. Параллельность приходит от перекрытия, а не от параллельного исполнения на CPU.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers",
      "streaming"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "Что даёт занятому приложению Express пул соединений к базе данных?",
    "options": [
      "Автоматическую перепись запросов",
      "Неограниченные параллельные запросы",
      "Повторно используемые соединения избегают повторной настройки TCP и аутентификации на запрос",
      "Автоматические миграции схемы"
    ],
    "correctIndex": 2,
    "explanation": "Пулы держат ограниченный набор тёплых соединений и выдают их напрокат. Это срезает задержку настройки, ограничивая давление на базу.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "deployment"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "Как HTTP keep-alive снижает задержку для ресурсов и API?",
    "options": [
      "Сжимает заголовки",
      "Увеличивает ответы",
      "Кэширует маршруты в памяти",
      "Сокеты повторно используются между запросами, пропуская повторную настройку TCP и TLS"
    ],
    "correctIndex": 3,
    "explanation": "Повторное использование соединения амортизирует расходы рукопожатий на много запросов. Браузеры, открывающие параллельные загрузки ресурсов, выигрывают нагляднее всего.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "static-assets",
      "request"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "Какой компромисс делает отключение ETag?",
    "options": [
      "Экономия CPU на хеширование ценой потери экономии полосы условных запросов",
      "Более быстрый TLS везде",
      "Только большие статические файлы",
      "Компромисса не существует"
    ],
    "correctIndex": 0,
    "explanation": "Генерация ETag стоит хеша на ответ, но валидаторы экономят передачи целых тел при повторах. Занятые статические конечные точки обычно сохраняют валидаторы.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "response",
      "static-assets"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "Зачем разбивать на страницы большие конечные точки списков вместо сериализации всего?",
    "options": [
      "Пагинация лучше сжимает JSON",
      "Ограниченные полезные нагрузки ограничивают сериализацию, память и время передачи на запрос",
      "Клиенты юридически требуют страниц",
      "Базы данных запрещают полные выборки"
    ],
    "correctIndex": 1,
    "explanation": "Неограниченные результаты растут линейно с данными и наказывают всех. Страницы LIMIT/OFFSET или курсорные держат стоимость ответа предсказуемой.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "response",
      "json"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "Откуда происходят основные интерфейсы TypeScript для запросов и ответов Express?",
    "options": [
      "Из исходников времени выполнения пакета express",
      "Генерируются tsc из app.listen",
      "Из @types/express-serve-static-core с повторным экспортом через @types/express",
      "Только из встроенных типов Node.js"
    ],
    "correctIndex": 2,
    "explanation": "Express поставляется на JavaScript, поэтому типы сообщества живут в DefinitelyTyped. Пакет serve-static-core держит Request и Response, а @types/express надстраивает над ними API приложения.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request",
      "response"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "В каком порядке идут основные обобщения Request в свежем @types/express?",
    "options": [
      "Body, params, query, response",
      "Query, body, params, locals",
      "Существует только одно обобщение, остальные выводятся",
      "Params, response body, request body, request query"
    ],
    "correctIndex": 3,
    "explanation": "Сигнатура — Request<P, ResBody, ReqBody, ReqQuery, LocalsObj>. Большая часть путаницы от того, что тело ответа стоит вторым, перед телом запроса.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "Что описывает тип RequestHandler в @types/express?",
    "options": [
      "Функцию обработчика или мидлвара над типизированными параметрами req, res и next",
      "Только обратный вызов listen",
      "Опции раздачи статических файлов",
      "Функции движков шаблонов"
    ],
    "correctIndex": 0,
    "explanation": "RequestHandler<P, ResBody, ReqBody, ReqQuery, Locals> моделирует сигнатуру обработчика маршрута. Аннотация переменных им проверяет совместимость обработчика в момент присваивания.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "Как пользовательское свойство вроде req.user добавляется в тип Request Express?",
    "options": [
      "Приведением req к any на каждое использование",
      "Слиянием интерфейсов в блоке declare module для express-serve-static-core",
      "Расширением интерфейса Response",
      "Добавлением полей в типы app.locals"
    ],
    "correctIndex": 1,
    "explanation": "Слияние деклараций дополняет основной интерфейс Request новыми членами. Код в других местах затем видит req.user правильно типизированным, а не как any.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request",
      "authentication"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "Как Response<ResBody> ограничивает res.json на этапе компиляции?",
    "options": [
      "Принимает любое значение во всех режимах",
      "Преобразует несовпадающие тела во время выполнения",
      "Аргумент json должен быть присваиваем ResBody, когда обобщение задано",
      "Влияет только на коды статуса"
    ],
    "correctIndex": 2,
    "explanation": "Типизированные ответы превращают дрейф контракта в ошибки компиляции. Задание обобщения заставляет json() проверять полезные нагрузки по объявленной форме тела.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "response",
      "json"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "Какова форма параметров у express NextFunction?",
    "options": [
      "(err?: Error), но объявлена принимающей любой аргумент next",
      "Возвращает строку следующего пути маршрута",
      "Требует аргумент ответа",
      "Вызываемое, принимающее необязательную ошибку и возвращающее void"
    ],
    "correctIndex": 3,
    "explanation": "NextFunction моделирует продолжение, передаваемое слоям. Голый вызов продвигает обычно, а передача ошибки переключает в обработку ошибок.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "Что возвращает фабрика express() в аннотациях TypeScript?",
    "options": [
      "Application (также экспортируется как алиас интерфейса Express старого образца)",
      "Router",
      "http.Server",
      "RequestHandler"
    ],
    "correctIndex": 0,
    "explanation": "Объект приложения типизирован как Application с методами get, use, set и listen. http.Server появляется только из возвращённого значения вызова listen.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "app"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "Что возвращает express.Router() в декларациях TypeScript?",
    "options": [
      "Экземпляр Application",
      "Объект Router с методами глаголов и use, монтируемый как мидлвар",
      "Обычную функцию без методов",
      "Promise<Router>, требующий await"
    ],
    "correctIndex": 1,
    "explanation": "Router — собственный интерфейс, отдельный от Application. Его методы глаголов регистрируют маршруты без настроек уровня приложения вроде listen.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "router"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "Какой тип имеют значения параметров маршрута в ParamsDictionary по умолчанию?",
    "options": [
      "number для числовых сегментов",
      "string[] для каждого параметра",
      "Строковые значения, индексированные именем параметра",
      "unknown, требующий приведений везде"
    ],
    "correctIndex": 2,
    "explanation": "Параметры — захваченный текст, отражённый индексной сигнатурой строк. Обработчики явно преобразуют, когда нужна арифметика.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "Почему современный код TypeScript пишет import express from \"express\" при установленном @types/express?",
    "options": [
      "Express 5 поставляется только с именованными экспортами нативного ESM",
      "Импорты только типов заменяют импорты времени выполнения",
      "Типы бандлят реализацию времени выполнения",
      "Настройки взаимодействия с CommonJS сопоставляют модуль с назначенным экспортом импорту по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "Декларации используют export = express, а современные настройки модулей синтезируют привязку по умолчанию. Поведение времени выполнения не меняется; отличается только синтаксис привязки.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "app"
    ]
  },
  {
    "id": 901,
    "type": "practical",
    "question": "При PORT=8080 в окружении какой порт привяжет этот код?\n\n```\napp.set(\"port\", process.env.PORT || 3000);\napp.listen(app.get(\"port\"));\n```",
    "options": [
      "8080, считанный обратно из настройки port при запуске",
      "3000, потому что запасное значение всегда выигрывает",
      "Случайный эфемерный порт",
      "Он падает, потому что listen нужен буквальный номер"
    ],
    "correctIndex": 0,
    "explanation": "process.env.PORT даёт 8080, он сохраняется в настройке port и затем читается обратно через app.get для listen, поэтому сервер привязывается к 8080.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 902,
    "type": "practical",
    "question": "Что отправляет GET /flag при такой настройке?\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/flag\", (req, res) => res.send(String(app.enabled(\"trust proxy\"))));\n```",
    "options": [
      "\"undefined\"",
      "\"true\", потому что enable задал булеву настройку",
      "\"false\", потому что заголовок прокси не пришёл",
      "Ошибку 500 от enabled()"
    ],
    "correctIndex": 1,
    "explanation": "enable() сохраняет true для настройки с тем же именем, а enabled() сообщает это булево значение обратно как строку true.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "proxy"
    ]
  },
  {
    "id": 903,
    "type": "practical",
    "question": "Что отправляет GET /admin/info для этого подприложения?\n\n```\nconst admin = express();\nadmin.get(\"/info\", (req, res) => res.send(admin.path() || \"root\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"root\", потому что подприложения сообщают пустой путь",
      "\"/info\" — от совпавшего маршрута",
      "\"/admin\" — путь, по которому смонтировано подприложение",
      "\"/admin/info\" — полный путь запроса"
    ],
    "correctIndex": 2,
    "explanation": "Монтирование записывает /admin как путь монтирования подприложения, который app.path() возвращает внутри его обработчиков независимо от совпавшего внутреннего маршрута.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 904,
    "type": "practical",
    "question": "Что происходит, когда этот обработчик выполняется, а views/page.pug не существует?\n\n```\napp.render(\"page\", { title: \"Hi\" }, (err, html) => {\n  if (err) return res.status(500).send(\"render failed\");\n  res.send(html);\n});\n```",
    "options": [
      "Express автоматически отправляет 404",
      "Процесс падает, потому что у render нет формы с обратным вызовом",
      "Отправляется пустая страница 200",
      "Обратный вызов получает err, и обработчик отправляет 500 render failed"
    ],
    "correctIndex": 3,
    "explanation": "app.render сообщает о сбоях поиска шаблона через аргумент ошибки обратного вызова. Обработчик ветвится по err и отвечает 500 собственным сообщением.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "views",
      "error-handling"
    ]
  },
  {
    "id": 905,
    "type": "practical",
    "question": "Что журналируется, когда это подприложение смонтировано в /admin?\n\n```\nadmin.on(\"mount\", (parent) => console.log(\"parent ready\", Boolean(parent)));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"parent ready true\" один раз, с переданным родительским приложением",
      "Ничего: события mount срабатывают только при запуске",
      "\"parent ready false\" на каждый запрос",
      "Ошибку, потому что on() не метод приложения"
    ],
    "correctIndex": 0,
    "explanation": "Монтирование испускает событие mount один раз на подприложении и передаёт родительское приложение, поэтому Boolean(parent) в строке журнала равен true.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 906,
    "type": "practical",
    "question": "Что печатает этот код после запуска сервера?\n\n```\nconst server = app.listen(0);\nserver.on(\"listening\", () => console.log(server.address().port > 0));\n```",
    "options": [
      "false, потому что порт 0 означает отсутствие слушателя",
      "true, потому что ОС назначила конкретный эфемерный порт выше 0",
      "0, напечатанный как привязанный порт",
      "Он никогда не печатает, потому что listening не срабатывает"
    ],
    "correctIndex": 1,
    "explanation": "Порт 0 просит ОС выдать свободный эфемерный порт. Когда срабатывает listening, в address().port лежит назначенный номер, больший нуля.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "testing",
      "deployment"
    ]
  },
  {
    "id": 907,
    "type": "practical",
    "question": "Как отформатировано тело GET /data при такой настройке?\n\n```\napp.set(\"json spaces\", 4);\napp.get(\"/data\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "Компактно, совсем без пробелов",
      "Обёрнуто в обратный вызов jsonp",
      "Красиво напечатано с отступом в четыре пробела",
      "Отправлено со статусом 400, потому что пробелы требуют заголовка"
    ],
    "correctIndex": 2,
    "explanation": "Настройка json spaces управляет отступом res.json. Значение 4 делает полезную нагрузку красиво напечатанной с четырьмя пробелами на уровень.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "json",
      "response"
    ]
  },
  {
    "id": 908,
    "type": "practical",
    "question": "Какой заголовок отсутствует у GET /data при такой конфигурации?\n\n```\napp.set(\"etag\", false);\napp.get(\"/data\", (req, res) => res.send(\"hello\"));\n```",
    "options": [
      "Content-Type",
      "Content-Length",
      "Date",
      "ETag, потому что генерация отключена"
    ],
    "correctIndex": 3,
    "explanation": "Установка etag в false выключает генерацию ETag для ответов, поэтому заголовок ETag не выдаётся, хотя тело по-прежнему отправляется обычным образом.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 909,
    "type": "practical",
    "question": "Что наблюдает обратный вызов готовности, когда этот сервер успешно привязывается?\n\n```\napp.listen(3000, \"127.0.0.1\", () => console.log(\"ready\", app.get(\"env\")));\n```",
    "options": [
      "Он выполняется один раз при прослушивании, печатая ready плюс настройку env",
      "Он выполняется до привязки сокета",
      "Он выполняется только после первого запроса",
      "Он никогда не выполняется, потому что host — третий аргумент"
    ],
    "correctIndex": 0,
    "explanation": "listen принимает необязательное имя хоста и обратный вызов, вызываемый по событию listening. К этому моменту app.get(\"env\") по-прежнему возвращает настроенное имя окружения.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 910,
    "type": "practical",
    "question": "Что получает условный повторный запрос после установки этого пользовательского генератора?\n\n```\napp.set(\"etag fn\", (body) => `\"v${body.length}\"`);\napp.get(\"/d\", (req, res) => res.send(\"abc\"));\n```",
    "options": [
      "Слабый ETag, выведенный из длины байтов настройками Express",
      "Сильный тег \"v3\" от пользовательской функции, применённой к телу",
      "Никакого ETag, потому что пользовательские функции применяют только к res.json",
      "500, потому что etag fn ожидает строковую настройку"
    ],
    "correctIndex": 1,
    "explanation": "Настройка etag fn заменяет генератор по умолчанию и получает тело. Для трёхсимвольного тела она возвращает тег \"v3\".",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response",
      "performance"
    ]
  },
  {
    "id": 911,
    "type": "practical",
    "question": "Что отправляет GET /two при такой регистрации?\n\n```\napp.get([\"/one\", \"/two\"], (req, res) => res.send(\"either\"));\n```",
    "options": [
      "404, потому что массивы — недопустимые пути маршрутов",
      "\"one\" — первую запись массива",
      "\"either\", потому что оба пути разделяют обработчик",
      "Перенаправление на /one"
    ],
    "correctIndex": 2,
    "explanation": "Массивный путь регистрирует один и тот же обработчик под каждым шаблоном, поэтому /two совпадает точно так же, как /one, и получает ответ either.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 912,
    "type": "practical",
    "question": "Что получает GET /user/abc при таком ограниченном параметре?\n\n```\napp.get(\"/user/:id(\\d+)\", (req, res) => res.send(req.params.id));\napp.use((req, res) => res.status(404).send(\"no user route\"));\n```",
    "options": [
      "200 с телом abc",
      "400 с ошибкой проверки параметра",
      "200 с пустым идентификатором",
      "404 с телом no user route, потому что ограничение цифр не выполнено"
    ],
    "correctIndex": 3,
    "explanation": "Встроенное выражение (\\d+) — часть сопоставления: abc не состоит из всех цифр, поэтому маршрут пропускается, и запрос проваливается к обработчику 404.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 913,
    "type": "practical",
    "question": "Что отправляет POST /book здесь?\n\n```\napp.route(\"/book\")\n  .get((req, res) => res.send(\"show\"))\n  .post((req, res) => res.send(\"created\"));\n```",
    "options": [
      "\"created\" — от обработчика post на том же объекте маршрута",
      "\"show\", потому что get был вызван цепочкой первым",
      "405 от помощника route()",
      "404, потому что route() поддерживает только GET"
    ],
    "correctIndex": 0,
    "explanation": "Цепочка регистрирует каждый глагол на общем маршруте /book. Запрос POST диспетчеризуется в обработчик post и отправляет created.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 914,
    "type": "practical",
    "question": "Клиент отправляет HEAD /thing, и существует только этот обработчик. Что он наблюдает?\n\n```\napp.get(\"/thing\", (req, res) => res.send(\"payload\"));\n```",
    "options": [
      "404 без заголовков от обработчика",
      "Заголовки 200 с Content-Length 7, но без байтов тела",
      "200 с полным телом payload",
      "405 Method Not Allowed"
    ],
    "correctIndex": 1,
    "explanation": "HEAD откатывается к обработчику GET, но HTTP запрещает тело в ответах HEAD. Клиент видит заголовки обработчика и ноль байтов полезной нагрузки.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request"
    ]
  },
  {
    "id": 915,
    "type": "practical",
    "question": "Что такое req.params.splat для GET /files/a/b.txt здесь?\n\n```\napp.get(\"/files/*splat\", (req, res) => res.send(req.params.splat));\n```",
    "options": [
      "\"a\" — только первый лишний сегмент",
      "\"*.txt\" — несовпавшее расширение",
      "\"a/b.txt\" — всё после /files/",
      "undefined, потому что подстановки ничего не захватывают"
    ],
    "correctIndex": 2,
    "explanation": "Именованная подстановка захватывает весь остаток пути, включая слэши, под именем splat. Здесь этот остаток — a/b.txt.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 916,
    "type": "practical",
    "question": "Что отправляет GET /users при таком маршруте с необязательным сегментом в Express 5?\n\n```\napp.get(\"/users/{:id}\", (req, res) => res.send(req.params.id || \"list\"));\n```",
    "options": [
      "404, потому что сегмент id отсутствует",
      "Пустое тело 200",
      "Ошибку запуска из-за синтаксиса фигурных скобок",
      "\"list\", потому что необязательная группа совпала пустой"
    ],
    "correctIndex": 3,
    "explanation": "Фигурные скобки делают сегмент необязательным в path-to-regexp v8. Без идентификатора обработчик выполняется, и запасное выражение отправляет list.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 917,
    "type": "practical",
    "question": "Что отправляет GET /dup при двух одинаковых маршрутах, где первый отвечает?\n\n```\napp.get(\"/dup\", (req, res) => res.send(\"first\"));\napp.get(\"/dup\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "\"first\", потому что сопоставление останавливается на отвечающем обработчике",
      "\"second\", потому что поздние регистрации выигрывают",
      "\"firstsecond\" — склеенные тела",
      "Ошибку дублирующегося маршрута при запуске"
    ],
    "correctIndex": 0,
    "explanation": "Маршруты опрашиваются в порядке регистрации, и первый обработчик завершает ответ. Идентичный второй маршрут для этого запроса никогда не достигается.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 918,
    "type": "practical",
    "question": "Что отправляет GET /abe при таком маршруте RegExp?\n\n```\napp.get(/^\\/ab(cd)?e$/, (req, res) => res.send(\"matched\"));\n```",
    "options": [
      "404, потому что пути RegExp не могут совпадать",
      "\"matched\", потому что необязательная группа может отсутствовать",
      "Ошибку запуска из-за regex-маршрутов в Express 5",
      "{\"0\":\"cd\"} в качестве тела ответа"
    ],
    "correctIndex": 1,
    "explanation": "Группа (cd)? в выражении необязательна, поэтому /abe всё равно совпадает с маршрутом RegExp. Обработчик выполняется и отправляет своё тело matched.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 919,
    "type": "practical",
    "question": "Что отправляет GET /item, когда первый обработчик пропускает к следующему маршруту?\n\n```\napp.get(\"/item\", (req, res, next) => next(\"route\"));\napp.get(\"/item\", (req, res) => res.send(\"fallback\"));\n```",
    "options": [
      "404, потому что next(\"route\") завершает сопоставление",
      "Страницу ошибки, потому что route — не допустимый сигнал",
      "\"fallback\" — от второго идентичного маршрута",
      "\"route\" в качестве тела ответа"
    ],
    "correctIndex": 2,
    "explanation": "next(\"route\") отбрасывает только оставшиеся обработчики текущего слоя маршрута. Сопоставление продолжается, поэтому второй обработчик GET /item выполняется и отправляет fallback.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 920,
    "type": "practical",
    "question": "Что GET /thing показывает из req.route при таком обработчике?\n\n```\napp.get(\"/thing/:id\", (req, res) => res.send(req.route.path));\n```",
    "options": [
      "\"/thing/42\" — конкретный путь запроса",
      "undefined, потому что у приложений нет свойства route",
      "Имя метода HTTP GET",
      "\"/thing/:id\" — объявленный шаблон совпавшего маршрута"
    ],
    "correctIndex": 3,
    "explanation": "req.route.path — это шаблон, с которым маршрут был объявлен, включая заполнители. Он не подставляет конкретные значения, захваченные в req.params.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request",
      "params"
    ]
  },
  {
    "id": 921,
    "type": "practical",
    "question": "Что журналирует GET /api/items из этого смонтированного мидлвара?\n\n```\napp.use(\"/api\", (req, res, next) => { console.log(req.baseUrl, req.url); next(); });\n```",
    "options": [
      "\"/api /items\" — baseUrl сохраняет префикс, url срезан",
      "\"/api/items /api/items\"",
      "\" /api/items\" с пустым baseUrl",
      "Ничего, потому что пути use() должны заканчиваться слэшем"
    ],
    "correctIndex": 0,
    "explanation": "Монтирование в /api срезает этот префикс из req.url для нижележащих слоёв. Срезанный префикс остаётся доступным как req.baseUrl, а /items — остаток.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting",
      "request"
    ]
  },
  {
    "id": 922,
    "type": "practical",
    "question": "Маршрут выбрасывает ошибку, и эта функция с тремя параметрами зарегистрирована через app.use. Поймает ли она ошибку?\n\n```\napp.use((err, req, res) => res.send(\"caught\"));\n```",
    "options": [
      "Да, потому что первый параметр назван err",
      "Нет, три параметра помечают её обычным мидлваром, поэтому ошибка её пропускает",
      "Да, но только для ошибок, выброшенных до неё",
      "Она ловит ошибки только при NODE_ENV=development"
    ],
    "correctIndex": 1,
    "explanation": "Express использует объявленную арность, а не имена параметров, чтобы классифицировать слои. При трёх параметрах эта функция — обычный мидлвар и пропускается в цепочке ошибок.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 923,
    "type": "practical",
    "question": "Какой заголовок несёт GET / при мидлваре, сделанном фабрикой?\n\n```\nconst stamp = (value) => (req, res, next) => { res.set(\"X-Stamp\", value); next(); };\napp.use(stamp(\"v1\"));\n```",
    "options": [
      "Никакого заголовка, потому что фабрики не умеют задавать опции",
      "X-Stamp: undefined, потому что value не захвачен",
      "X-Stamp: v1, установленный возвращённым мидлваром до маршрута",
      "Заголовок v1: X-Stamp с перевёрнутыми именем и значением"
    ],
    "correctIndex": 2,
    "explanation": "Фабрика захватывает value в замыкание и возвращает мидлвар, который ставит заголовок на каждый совпадающий запрос перед вызовом next() к маршруту.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "response"
    ]
  },
  {
    "id": 924,
    "type": "practical",
    "question": "В Express 5 что отвечает на GET /a, когда этот асинхронный мидлвар отклоняется?\n\n```\napp.use(async (req, res, next) => { throw new Error(\"mid fail\"); });\napp.get(\"/a\", (req, res) => res.send(\"ok\"));\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "\"ok\", потому что ошибки мидлваров игнорируются",
      "Висящее соединение без ответа",
      "404, потому что маршрут никогда не совпал",
      "500 mid fail, проброшенный в мидлвар ошибок"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 пробрасывает отклонённые промисы мидлваров в цепочку ошибок. Обработчик с четырьмя параметрами его ловит и отправляет 500 с сообщением ошибки.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 925,
    "type": "practical",
    "question": "Что отправляет GET /admin при отсутствии заголовка токена?\n\n```\napp.use(\"/admin\", (req, res, next) => {\n  if (!req.get(\"x-token\")) return res.status(401).send(\"no token\");\n  next();\n});\napp.get(\"/admin\", (req, res) => res.send(\"secret\"));\n```",
    "options": [
      "401 no token, и обработчик маршрута никогда не выполняется",
      "\"secret\", потому что аутентификация выполняется после маршрута",
      "403 forbidden, потому что токены сопоставляются правам",
      "200 с пустым телом"
    ],
    "correctIndex": 0,
    "explanation": "Мидлвар-сторож выполняется до маршрута и завершает ответ кодом 401, не вызывая next(). Управление никогда не доходит до обработчика секрета.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 926,
    "type": "practical",
    "question": "В каком порядке пишутся строки журнала для GET /x?\n\n```\napp.use((req, res, next) => { console.log(\"a\"); next(); }, (req, res, next) => { console.log(\"b\"); next(); });\napp.get(\"/x\", (req, res) => res.send(\"done\"));\n```",
    "options": [
      "Сначала b, потом a, потому что функции выполняются в обратном порядке",
      "Сначала a, потом b — в порядке аргументов регистрации",
      "Только b, потому что последняя функция заменяет первую",
      "Никаких журналов, потому что отправка рано оканчивает цепочку"
    ],
    "correctIndex": 1,
    "explanation": "Несколько функций, переданных в один вызов use, регистрируются по порядку. Первая журналирует и вызывает next(), затем вторая журналирует перед ответом маршрута.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 927,
    "type": "practical",
    "question": "Что отправляет GET /me при таком украшающем мидлваре?\n\n```\napp.use((req, res, next) => { req.user = { name: \"Ada\" }; next(); });\napp.get(\"/me\", (req, res) => res.send(req.user.name));\n```",
    "options": [
      "undefined, потому что свойства req не сохраняются",
      "TypeError, потому что req заморожен",
      "\"Ada\", прочитанное из свойства, добавленного выше по цепочке",
      "Пустое тело, потому что user нужен сессионный механизм"
    ],
    "correctIndex": 2,
    "explanation": "Один и тот же объект запроса проходит все слои, поэтому свойство, добавленное мидлваром, видно в обработчике и отправляет Ada.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "request"
    ]
  },
  {
    "id": 928,
    "type": "practical",
    "question": "Что получает GET /page, когда мидлвар первым завершает ответ?\n\n```\napp.use((req, res) => res.send(\"cached\"));\napp.get(\"/page\", (req, res) => res.send(\"fresh\"));\n```",
    "options": [
      "\"fresh\", потому что маршруты всегда имеют приоритет",
      "Оба тела склеены",
      "500, потому что мидлвары не умеют отправлять",
      "\"cached\", и обработчик маршрута недостижим"
    ],
    "correctIndex": 3,
    "explanation": "Этот мидлвар отправляет ответ и никогда не вызывает next(), поэтому поздний слой маршрута полностью пропускается. Каждый совпадающий запрос получает cached.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 929,
    "type": "practical",
    "question": "Что отправляет GET /public/doc при таком пропускающем мидлваре?\n\n```\napp.use((req, res, next) => {\n  if (req.path.startsWith(\"/public\")) return next();\n  res.status(401).send(\"blocked\");\n});\napp.get(\"/public/doc\", (req, res) => res.send(\"doc\"));\n```",
    "options": [
      "\"doc\", потому что мидлвар вызывает next() для публичных путей",
      "401 blocked, потому что мидлвар выполняется первым",
      "404, потому что next() без маршрута теряет путь",
      "Перенаправление на /public"
    ],
    "correctIndex": 0,
    "explanation": "Для публичных путей мидлвар делегирует через next() вместо завершения ответа. Маршрут затем совпадает и отправляет документ.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 930,
    "type": "practical",
    "question": "Что такое req.body для тела POST text/plain hello при таком разборщике?\n\n```\napp.use(express.text());\napp.post(\"/echo\", (req, res) => res.send(typeof req.body + \":\" + req.body));\n```",
    "options": [
      "Объект, разобранный как JSON",
      "\"string:hello\", потому что text() оставляет декодированную строку",
      "Buffer, нуждающийся в toString()",
      "undefined, потому что text() читает только тела GET"
    ],
    "correctIndex": 1,
    "explanation": "express.text декодирует совпадающие тела в строку на req.body. Обработчик поэтому сообщает тип string за которым следует полезная нагрузка hello.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 931,
    "type": "practical",
    "question": "Что журналирует GET /api/items из этого смонтированного мидлвара?\n\n```\napp.use(\"/api\", (req, res, next) => { console.log(req.originalUrl, \"|\", req.url); next(); });\n```",
    "options": [
      "\"/items | /items\"",
      "\"/api/items | /api/items\"",
      "\"/api/items | /items\" — originalUrl сохраняет префикс",
      "\"undefined | /items\""
    ],
    "correctIndex": 2,
    "explanation": "req.originalUrl сохраняет полный входящий URL, а req.url срезан префиксом монтирования /api для нижележащих слоёв. Журнал показывает обе формы.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "mounting"
    ]
  },
  {
    "id": 932,
    "type": "practical",
    "question": "Что отправляет GET /ips при включённом trust proxy и X-Forwarded-For: 203.0.113.9, 10.0.0.1?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ips\", (req, res) => res.send(req.ips.join(\",\")));\n```",
    "options": [
      "Только адрес прямого прокси",
      "Пустую строку, потому что ips нужен разборщик",
      "\"10.0.0.1,203.0.113.9\" — в обратном порядке",
      "\"203.0.113.9,10.0.0.1\" — переданная цепочка по порядку"
    ],
    "correctIndex": 3,
    "explanation": "Доверие прокси заставляет Express разобрать X-Forwarded-For в массив ips. Его соединение воспроизводит цепочку, начиная с исходного клиента.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 933,
    "type": "practical",
    "question": "Что отправляет этот обработчик для POST с Content-Type application/json?\n\n```\napp.post(\"/in\", (req, res) => res.send(req.is(\"json\") ? \"json body\" : \"other\"));\n```",
    "options": [
      "\"json body\", потому что Content-Type совпадает с json",
      "\"other\", потому что is() читает разобранное тело",
      "400, потому что is() выбрасывает ошибку на POST",
      "undefined в качестве тела"
    ],
    "correctIndex": 0,
    "explanation": "Сокращение json расширяется до сравнения application/json с заголовком Content-Type. Совпадение делает req.is истинным, поэтому выполняется ветка json body.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 934,
    "type": "practical",
    "question": "Что отправляет обработчик для Accept-Language: de, fr;q=0.8?\n\n```\napp.get(\"/lang\", (req, res) => res.send(req.acceptsLanguages([\"fr\", \"en\"]) || \"none\"));\n```",
    "options": [
      "\"none\", потому что de предпочитался, но не поддерживается",
      "\"fr\" — лучшее поддерживаемое совпадение из заголовка",
      "\"en\" — первый поддерживаемый запасной вариант",
      "Сырой заголовок de, fr;q=0.8"
    ],
    "correctIndex": 1,
    "explanation": "Переговоры рассматривают поддерживаемые языки в порядке качества заголовка. de не поддерживается, поэтому fr при q 0.8 — лучшее поддерживаемое совпадение, впереди отсутствующего en.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 935,
    "type": "practical",
    "question": "Что отправляет GET /from, когда клиент прислал Referer: https://a.example/form?\n\n```\napp.get(\"/from\", (req, res) => res.send(req.get(\"Referrer\") || \"direct\"));\n```",
    "options": [
      "\"direct\", потому что написания различаются",
      "Пустое тело",
      "\"https://a.example/form\", потому что Referrer — алиас Referer",
      "500 от поиска заголовка"
    ],
    "correctIndex": 2,
    "explanation": "req.get трактует Referrer как алиас каноничного заголовка Referer. Правильно написанный поиск поэтому находит значение, которое браузер фактически отправил.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 936,
    "type": "practical",
    "question": "Что отправляет GET /s за доверенным TLS-прокси с X-Forwarded-Proto: https?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/s\", (req, res) => res.send(String(req.secure) + \":\" + req.protocol));\n```",
    "options": [
      "\"false:http\", потому что сокет обычный HTTP",
      "\"false:https\" — несогласованная пара",
      "500, потому что secure нужен сертификат",
      "\"true:https\" — взятое из переданного proto"
    ],
    "correctIndex": 3,
    "explanation": "При одном доверенном переходе прокси Express доверяет X-Forwarded-Proto, поэтому действующий протокол — https, и req.secure сообщает true для этого запроса.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 937,
    "type": "practical",
    "question": "Что отправляет GET /h для Host: example.com:8443?\n\n```\napp.get(\"/h\", (req, res) => res.send(req.hostname));\n```",
    "options": [
      "\"example.com\" с отброшенным портом",
      "\"example.com:8443\"",
      "\"8443\"",
      "Удалённый адрес сокета"
    ],
    "correctIndex": 0,
    "explanation": "hostname разбирает заголовок Host и убирает любой суффикс порта. Обработчик поэтому отправляет только example.com, несмотря на явный порт 8443.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 938,
    "type": "practical",
    "question": "Что отправляет GET /a%20b?x=1 из req.path?\n\n```\napp.get(\"/a b\", (req, res) => res.send(req.path));\n```",
    "options": [
      "\"/a b?x=1\" включая строку запроса",
      "\"/a%20b\" — сырое имя пути без строки запроса",
      "\"/a b\" — полностью декодированное без строки запроса",
      "Пустую строку, потому что путь закодирован"
    ],
    "correctIndex": 1,
    "explanation": "req.path — это часть имени пути текущего URL без строки запроса. Процентное кодирование в этой сырой форме сохраняется.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 939,
    "type": "practical",
    "question": "Что отправляет этот обработчик для запроса DELETE?\n\n```\napp.delete(\"/thing\", (req, res) => res.send(req.method));\n```",
    "options": [
      "\"delete\" в нижнем регистре",
      "undefined, потому что method нужен app.all",
      "\"DELETE\" — метод из строки запроса",
      "Путь маршрута /thing"
    ],
    "correctIndex": 2,
    "explanation": "req.method открывает глагол HTTP в верхнем регистре ровно как отправлен. Обработчик DELETE поэтому эхом возвращает DELETE клиенту.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "routing"
    ]
  },
  {
    "id": 940,
    "type": "practical",
    "question": "Что отправляет GET /hdr, когда клиент не предоставил заголовок x-token?\n\n```\napp.get(\"/hdr\", (req, res) => res.send(req.get(\"x-token\") || \"missing\"));\n```",
    "options": [
      "Строку \"undefined\"",
      "Пустое тело 200",
      "Ошибку 500 от req.get",
      "\"missing\", потому что поиск вернул undefined"
    ],
    "correctIndex": 3,
    "explanation": "Отсутствующие заголовки читаются как undefined, который ложен. Запасное выражение поэтому отправляет буквальный ответ missing.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 941,
    "type": "practical",
    "question": "Какой тип содержимого и тело отправляет GET /o?\n\n```\napp.get(\"/o\", (req, res) => res.send({ ok: true }));\n```",
    "options": [
      "application/json с телом {\"ok\":true}",
      "text/html с телом [object Object]",
      "application/octet-stream с сырыми байтами",
      "500, потому что send нужен строковый аргумент"
    ],
    "correctIndex": 0,
    "explanation": "Аргументы-объекты делегируются JSON-пути res.send. Ответ несёт JSON-тип содержимого и сериализованный объект в качестве тела.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 942,
    "type": "practical",
    "question": "Что отправляет GET /bin для этого Buffer?\n\n```\napp.get(\"/bin\", (req, res) => res.send(Buffer.from([1, 2, 3])));\n```",
    "options": [
      "Текст 1,2,3 с text/html",
      "Три сырых байта с application/octet-stream",
      "JSON [1,2,3]",
      "Пустое тело, потому что Buffer — объект"
    ],
    "correctIndex": 1,
    "explanation": "Буферы отправляются как бинарные данные с типом octet-stream по умолчанию. Три байта доходят до клиента неизменёнными, а не JSON-массивом.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 943,
    "type": "practical",
    "question": "Какое тело получает GET /j?callback=fn?\n\n```\napp.get(\"/j\", (req, res) => res.jsonp({ ok: true }));\n```",
    "options": [
      "{\"ok\":true} с JSON-типом содержимого",
      "Заголовок перенаправления Location с именем fn",
      "fn({\"ok\":true}) как JavaScript",
      "Пустое тело, потому что callback здесь неизвестен"
    ],
    "correctIndex": 2,
    "explanation": "jsonp читает параметр строки запроса callback и оборачивает полезную нагрузку в вызов его. Тело поэтому — fn с последующим JSON в скобках.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json",
      "query"
    ]
  },
  {
    "id": 944,
    "type": "practical",
    "question": "Какой заголовок расположения несёт GET /report для этого обработчика?\n\n```\napp.get(\"/report\", (req, res) => res.download(\"/data/report.csv\"));\n```",
    "options": [
      "inline с CSV, отрисованным прямо на странице",
      "Никакого заголовка расположения вообще",
      "Перенаправление на /data/report.csv",
      "attachment с именем файла report.csv, побуждающее сохранить"
    ],
    "correctIndex": 3,
    "explanation": "download ставит Content-Disposition attachment включая базовое имя. Браузеры поэтому сохраняют CSV, а не пытаются его отобразить.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 945,
    "type": "practical",
    "question": "Что получает запрос с Accept: application/json здесь?\n\n```\napp.get(\"/item\", (req, res) => {\n  res.format({\n    \"application/json\": () => res.json({ id: 1 }),\n    \"text/html\": () => res.send(\"<p>1</p>\"),\n  });\n});\n```",
    "options": [
      "JSON-ветку с телом {\"id\":1}",
      "HTML-ветку, потому что она перечислена второй",
      "406 Not Acceptable от format()",
      "Оба тела склеены"
    ],
    "correctIndex": 0,
    "explanation": "format() ведёт переговоры о заголовке Accept по предложенным ключам. application/json совпадает с первым обратным вызовом, который отвечает JSON-телом.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 946,
    "type": "practical",
    "question": "Что отправляет GET /t после установки заголовка в том же обработчике?\n\n```\napp.get(\"/t\", (req, res) => { res.set(\"X-Token\", \"abc\"); res.send(res.get(\"x-token\")); });\n```",
    "options": [
      "undefined, потому что get читает заголовки запроса",
      "\"abc\", считанное обратно из заголовков ответа",
      "500, потому что заголовок уже был установлен",
      "Вместо этого заголовок запроса x-token клиента"
    ],
    "correctIndex": 1,
    "explanation": "res.set сохраняет значение в исходящем ответе, а res.get читает его обратно без учёта регистра. Обработчик отправляет abc в качестве тела.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 947,
    "type": "practical",
    "question": "Какой заголовок Vary получается от этих двух вызовов?\n\n```\napp.get(\"/v\", (req, res) => { res.vary(\"Accept\"); res.vary(\"Accept-Encoding\"); res.send(\"x\"); });\n```",
    "options": [
      "Только Accept-Encoding, перезаписанный вторым вызовом",
      "Accept-Encoding, Accept в обратном порядке",
      "Accept, Accept-Encoding — накоплены vary()",
      "Продублированное значение Accept"
    ],
    "correctIndex": 2,
    "explanation": "Каждый вызов vary() добавляет своё поле к существующему множеству Vary, не заменяя его. Финальный заголовок перечисляет и Accept, и Accept-Encoding.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "performance"
    ]
  },
  {
    "id": 948,
    "type": "practical",
    "question": "Что сообщает GET /h в этом обработчике?\n\n```\napp.get(\"/h\", (req, res) => {\n  const before = res.headersSent;\n  res.send(\"body\");\n  console.log(before);\n});\n```",
    "options": [
      "true, потому что send стоит в очереди перед чтением",
      "undefined, потому что headersSent только для ответа",
      "Он выбрасывает ошибку, потому что headersSent доступно только для чтения",
      "false, захваченное до записи любых заголовков"
    ],
    "correctIndex": 3,
    "explanation": "Флаг захвачен до того, как send() что-либо отправит, поэтому в тот момент он всё ещё false. Он становится true только когда заголовки фактически записаны.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 949,
    "type": "practical",
    "question": "Запрос приходит с Referer https://a.example/form. Что делает res.redirect(\"back\")?\n\n```\napp.get(\"/again\", (req, res) => res.redirect(\"back\"));\n```",
    "options": [
      "Перенаправляет 302 на URL из Referer",
      "Перенаправляет на /, потому что back нужно имя маршрута",
      "Отправляет 200 с телом предыдущей страницы",
      "Выбрасывает ошибку, потому что back не путь"
    ],
    "correctIndex": 0,
    "explanation": "Цель back разрешается через заголовок Referer, когда он присутствует. Здесь Location ответа 302 указывает обратно на https://a.example/form.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 950,
    "type": "practical",
    "question": "Какие статус и тело получает GET /gone?\n\n```\napp.get(\"/gone\", (req, res) => res.sendStatus(404));\n```",
    "options": [
      "404 с пустым телом",
      "404 с текстом Not Found",
      "200 с текстом Not Found",
      "404 с объектом ошибки в формате JSON"
    ],
    "correctIndex": 1,
    "explanation": "sendStatus ставит код и использует фразу причины как plain-text тело. Клиенты поэтому видят статус 404 и текст Not Found.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "Что отправляет GET /b/x, когда один роутер смонтирован дважды?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"x\"));\napp.use(\"/a\", r);\napp.use(\"/b\", r);\n```",
    "options": [
      "404, потому что роутер был потреблён /a",
      "\"a/x\" — первый префикс монтирования",
      "\"x\" — диспетчеризовано через второе монтирование",
      "Ошибку запуска из-за дублирующихся монтирований"
    ],
    "correctIndex": 2,
    "explanation": "Монтирование регистрирует тот же мидлвар роутера на каждом префиксе, не потребляя его. Монтирование /b поэтому совпадает с /x внутри роутера и отправляет x.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "Что отправляет GET /api/other, когда в роутере нет совпадающего маршрута?\n\n```\nconst r = express.Router();\nr.get(\"/known\", (req, res) => res.send(\"known\"));\napp.use(\"/api\", r);\napp.use(\"/api/other\", (req, res) => res.send(\"app fallback\"));\n```",
    "options": [
      "404 от Express, потому что префикс совпал с роутером",
      "\"known\" — единственный маршрут роутера",
      "500 от несовпавшего монтирования",
      "\"app fallback\" после провала роутера"
    ],
    "correctIndex": 3,
    "explanation": "Без совпадающего маршрута роутера управление возвращается в стек приложения после монтирования. Поздний слой /api/other затем обрабатывает запрос.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "Что отправляет POST /items при таком маршруте роутера цепочкой?\n\n```\nconst r = express.Router();\nr.route(\"/items\").get((req, res) => res.send(\"list\")).post((req, res) => res.send(\"made\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "\"made\" — от глагола post на объекте маршрута",
      "\"list\", потому что get был вызван цепочкой первым",
      "404, потому что route() поддерживает только GET",
      "405 от роутера"
    ],
    "correctIndex": 0,
    "explanation": "route() создаёт один Route для /items, а цепочка регистрирует на нём глаголы. POST поэтому диспетчеризуется в обработчик post за монтированием /api.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "Какие запросы запускают этот обратный вызов параметра роутера?\n\n```\nconst r = express.Router();\nr.param(\"id\", (req, res, next, id) => { req.seenId = id; next(); });\nr.get(\"/users/:id\", (req, res) => res.send(req.seenId));\nr.get(\"/teams/:name\", (req, res) => res.send(\"team\"));\napp.use(r);\n```",
    "options": [
      "Оба маршрута, потому что обратные вызовы param глобальны после регистрации",
      "Только /users/:id — маршрут роутера с параметром id",
      "Ни один, потому что param нужен не роутер, а приложение",
      "Только при запуске, когда регистрируются маршруты"
    ],
    "correctIndex": 1,
    "explanation": "router.param срабатывает перед совпадающими маршрутами внутри того же роутера, объявляющими :id. Маршрут teams использует :name, поэтому обратный вызов для него никогда не выполняется.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "Что отправляет GET /x при монтировании роутера без пути?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"root x\"));\napp.use(r);\n```",
    "options": [
      "404, потому что префикс обязателен",
      "\"x\" — от срезанного префикса",
      "\"root x\" — смонтирован в корневом префиксе",
      "Перенаправление на /x"
    ],
    "correctIndex": 2,
    "explanation": "Монтирование без пути помещает роутер в /, поэтому его маршрут /x совпадает с полным путём запроса и отправляет root x.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "Что отвечает на GET /api/boom, когда роутер не определяет обработчика ошибок?\n\n```\nconst r = express.Router();\nr.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\napp.use(\"/api\", r);\napp.use((err, req, res, next) => res.status(500).send(\"app caught\"));\n```",
    "options": [
      "Только встроенную страницу ошибок Express",
      "404, потому что ошибки роутера проглатываются",
      "Обработчик boom роутера выполняется снова",
      "500 app caught от мидлвара ошибок приложения после монтирования"
    ],
    "correctIndex": 3,
    "explanation": "Ошибка выходит из роутера через его слой монтирования в стек приложения. Четырёхпараметрный обработчик приложения после монтирования её ловит и отправляет app caught.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "error-handling"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "Что отправляет GET /panel при таком локальном для роутера стороже?\n\n```\nconst r = express.Router();\nr.use(\"/admin\", (req, res, next) => { req.area = \"admin\"; next(); });\nr.get(\"/admin/panel\", (req, res) => res.send(req.area));\nr.get(\"/panel\", (req, res) => res.send(req.area || \"none\"));\n```",
    "options": [
      "\"none\", потому что сторож совпадает только с подпуть /admin",
      "\"admin\", потому что мидлвар роутера применяется ко всем маршрутам",
      "undefined, отправленное пустым телом",
      "401 от сторожа"
    ],
    "correctIndex": 0,
    "explanation": "Сторож смонтирован в /admin внутри роутера, поэтому /panel его обходит. req.area никогда не задаётся, и отправляется запасное none.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "Что получает GET /Users при роутере, чувствительном к регистру?\n\n```\nconst r = express.Router({ caseSensitive: true });\nr.get(\"/users\", (req, res) => res.send(\"users\"));\napp.use(\"/api\", r);\napp.use((req, res) => res.status(404).send(\"missing\"));\n```",
    "options": [
      "\"users\", потому что роутеры игнорируют опции регистра",
      "404 missing, потому что /Users отличается регистром",
      "Перенаправление 301 на /users",
      "500 от несовпавшего слоя"
    ],
    "correctIndex": 1,
    "explanation": "Опция caseSensitive роутера делает сопоставление слоёв внутри этого роутера чувствительным к регистру. /Users поэтому пропускает маршрут и проваливается к обработчику 404.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "Что отправляет GET /api/posts при двух последовательных роутерах ресурсов?\n\n```\nconst users = express.Router();\nusers.get(\"/users\", (req, res) => res.send(\"users\"));\nconst posts = express.Router();\nposts.get(\"/posts\", (req, res) => res.send(\"posts\"));\napp.use(\"/api\", users, posts);\n```",
    "options": [
      "404, потому что за префиксом может следовать только один роутер",
      "\"users\" — от первого смонтированного роутера",
      "\"posts\", провалившись через роутер users в posts",
      "Ошибку запуска из-за нескольких роутеров"
    ],
    "correctIndex": 2,
    "explanation": "Оба роутера зарегистрированы мидлварами на /api по порядку. Роутер users не находит маршрута /posts и передаёт управление роутеру posts, который отвечает.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "Что отправляет GET /api/x изнутри смонтированного роутера?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(req.baseUrl + \" \" + req.url));\napp.use(\"/api\", r);\n```",
    "options": [
      "\"/api/x /api/x\"",
      "\" /api/x\" с пустым baseUrl",
      "\"/x /api\" наоборот",
      "\"/api /x\" — префикс в baseUrl и остаток в url"
    ],
    "correctIndex": 3,
    "explanation": "Внутри роутера req.baseUrl запоминает префикс монтирования /api, а req.url срезан до остатка. Их конкатенация воспроизводит исходный путь.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting",
      "request"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "Что отправляет GET /x при двух цепочных обработчиках ошибок?\n\n```\napp.get(\"/x\", (req, res, next) => next(new Error(\"first fail\")));\napp.use((err, req, res, next) => next(err));\napp.use((err, req, res, next) => res.status(500).send(\"second handled\"));\n```",
    "options": [
      "500 second handled после того, как первый обработчик ошибок делегировал",
      "500 first fail только от выброшенного сообщения",
      "404, потому что делегирование теряет ошибку",
      "Зависание, потому что два обработчика ошибок конфликтуют"
    ],
    "correctIndex": 0,
    "explanation": "Первый обработчик ошибок вызывает next(err), продвигаясь к следующему четырёхпараметрному слою. Второй обработчик завершает ответ собственным сообщением.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "Какой статус отправляет GET /admin при такой закодированной ошибке без пользовательского обработчика?\n\n```\napp.get(\"/admin\", (req, res, next) => { const e = new Error(\"no\"); e.status = 403; next(e); });\n```",
    "options": [
      "500, потому что статус читают только пользовательские обработчики",
      "403, потому что встроенный обработчик чтит err.status",
      "404, потому что ни один маршрут не совпал с ошибкой",
      "200 с пустым телом"
    ],
    "correctIndex": 1,
    "explanation": "Без пользовательских мидлваров обработки ошибок выполняется встроенный финальный обработчик и подхватывает статус, прикреплённый к ошибке. Ответ поэтому использует 403.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "Что отвечает на GET /x, когда первый обработчик ошибок выбрасывает новую ошибку?\n\n```\napp.get(\"/x\", (req, res, next) => next(new Error(\"orig\")));\napp.use((err, req, res, next) => { throw new Error(\"handler fail\"); });\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "500 orig от первой ошибки",
      "Только встроенную страницу стека",
      "500 handler fail от второго обработчика ошибок",
      "404 от упавшего обработчика"
    ],
    "correctIndex": 2,
    "explanation": "Выбрасывание внутри обработчика ошибок создаёт новую ошибку на этом слое. Следующий обработчик ошибок получает handler fail и отправляет её телом.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "Что отправляет GET /thing, когда мидлвар первым поднимает ошибку?\n\n```\napp.use((req, res, next) => next(Object.assign(new Error(\"blocked\"), { status: 401 })));\napp.get(\"/thing\", (req, res) => res.send(\"thing\"));\n```",
    "options": [
      "\"thing\", потому что маршруты выполняются до проверок ошибок",
      "\"blocked\" со статусом 200",
      "404, потому что маршрут молча пропущен",
      "401 от встроенного обработчика, использующего err.status"
    ],
    "correctIndex": 3,
    "explanation": "next(err) пропускает обычные слои, включая маршрут. Без пользовательского обработчика ошибок встроенный обработчик использует прикреплённый статус 401.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "Что отправляет GET /missing при JSON-ловушке перед обработчиком ошибок?\n\n```\napp.get(\"/here\", (req, res) => res.send(\"here\"));\napp.use((req, res, next) => next(Object.assign(new Error(\"missing\"), { status: 404 })));\napp.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message }));\n```",
    "options": [
      "404 с JSON {\"error\":\"missing\"}",
      "HTML-страницу 404 Express",
      "500 со стековой трассой",
      "\"here\", потому что ловушка совпадает с каждым путём"
    ],
    "correctIndex": 0,
    "explanation": "Ловушка создаёт ошибку 404 и пробрасывает её. Финальный обработчик читает err.status и сериализует сообщение в JSON.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware",
      "json"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "Что отправляет GET /db в production при таком обобщённом обработчике?\n\n```\napp.get(\"/db\", (req, res, next) => next(new Error(\"dsn leaked in message\")));\napp.use((err, req, res, next) => { console.error(err); res.status(500).send(\"server problem\"); });\n```",
    "options": [
      "500 с полным сообщением ошибки и стеком",
      "500 server problem, а детали остаются в серверном журнале",
      "404 server problem",
      "200 с залагированной ошибкой"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик журналирует подробную ошибку на сервере и отправляет обобщённое клиентское сообщение. Клиенты узнают только, что произошла серверная проблема.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "logging",
      "security"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "Что отправляет GET /r/boom при локальном для роутера обработчике ошибок?\n\n```\nconst r = express.Router();\nr.get(\"/boom\", () => { throw new Error(\"router boom\"); });\nr.use((err, req, res, next) => res.status(500).send(\"router caught\"));\napp.use(\"/r\", r);\napp.use((err, req, res, next) => res.send(\"app caught\"));\n```",
    "options": [
      "\"app caught\", потому что обработчики приложения всегда выигрывают",
      "Встроенную страницу ошибок Express",
      "500 router caught — обработан внутри роутера первым",
      "404, потому что выброшенные ошибки пропускают роутеры"
    ],
    "correctIndex": 2,
    "explanation": "Синхронный выброс входит в цепочку ошибок на слое роутера. Его локальный четырёхпараметрный обработчик встречается первым и отправляет router caught.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "router"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "Какой статус отправляет GET /busy от этого обработчика?\n\n```\napp.get(\"/busy\", (req, res, next) => next(Object.assign(new Error(\"later\"), { status: 503 })));\napp.use((err, req, res, next) => res.set(\"Retry-After\", \"30\").status(err.status || 500).send(\"try later\"));\n```",
    "options": [
      "500, потому что Retry-After перекрывает статус",
      "200 try later",
      "404 try later",
      "503 try later с заголовком Retry-After"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик цепочкой ставит заголовок Retry-After и статус, взятый из err.status. Клиенты видят 503 try later плюс указание о повторе.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "POST отправляет некорректный JSON при таком разборщике и обработчике ошибок. Что отвечает?\n\n```\napp.use(express.json());\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"bad input\"));\n```",
    "options": [
      "400 bad input от ошибки разборщика, дошедшей до обработчика",
      "Маршрут отправляет in с пустым телом",
      "500 только от встроенного обработчика",
      "Зависание, потому что разборщики глотают ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Некорректный JSON заставляет express.json пробросить SyntaxError со статусом 400. Обработчик ошибок читает этот статус и отправляет bad input.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "Что отправляет GET /late, когда обработчик проверяет headersSent перед делегированием?\n\n```\napp.get(\"/late\", (req, res, next) => next(new Error(\"late fail\")));\napp.use((err, req, res, next) => {\n  if (res.headersSent) return next(err);\n  res.status(500).send(\"handled early\");\n});\n```",
    "options": [
      "Второй ответ 500, дописанный после первого ответа",
      "500 handled early, потому что заголовки ещё не отправлены",
      "404 handled early",
      "Пустой 200, потому что headersSent коротко замыкает"
    ],
    "correctIndex": 1,
    "explanation": "Когда выполняется обработчик ошибок, заголовки ещё не записаны, поэтому headersSent равен false. Обработчик всё ещё может поставить статус 500 и отправить обычным образом.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "Какой файл отдаётся для GET /assets/app.css?\n\n```\napp.use(\"/assets\", express.static(path.join(__dirname, \"public\")));\n```",
    "options": [
      "public/assets/app.css",
      "Никакой файл, потому что статику нельзя монтировать по пути",
      "public/app.css после срезания префикса монтирования",
      "app.css из корня проекта"
    ],
    "correctIndex": 2,
    "explanation": "Префикс /assets срезается до того, как serve-static разрешает остаток. Он поэтому находит app.css прямо внутри корневого каталога public.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "mounting"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "Что отдаёт GET /page, когда существует только page.html?\n\n```\napp.use(express.static(\"public\", { extensions: [\"html\"] }));\n```",
    "options": [
      "404, потому что у /page нет расширения",
      "Всегда перенаправление на /page.html",
      "Листинг каталога",
      "page.html через запасной механизм extensions"
    ],
    "correctIndex": 3,
    "explanation": "Опция extensions повторяет поиск с каждым перечисленным суффиксом. /page поэтому разрешается в page.html внутри статического корня.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "Что отвечает на GET /.secret при dotfiles: ignore и запасном маршруте?\n\n```\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\napp.get(\"/.secret\", (req, res) => res.send(\"fallback\"));\n```",
    "options": [
      "\"fallback\", потому что ignore ведёт себя так, будто файла нет",
      "403 от serve-static",
      "Содержимое public/.secret",
      "404 без обращения к запасному варианту"
    ],
    "correctIndex": 0,
    "explanation": "ignore заставляет статический слой пропустить запрос дальше, а не отклонять его. Поздний маршрут поэтому обрабатывает /.secret и отправляет fallback.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "Какие заголовки несёт GET /app.js при таком перехватчике setHeaders?\n\n```\napp.use(express.static(\"public\", { setHeaders: (res) => res.set(\"X-Static\", \"yes\") }));\n```",
    "options": [
      "Только X-Static вместо всех значений по умолчанию",
      "X-Static: yes наряду с обычными заголовками статики",
      "Никаких заголовков, потому что setHeaders заменяет отдачу",
      "X-Static только на запросах POST"
    ],
    "correctIndex": 1,
    "explanation": "setHeaders добавляет заголовки приложения на каждый отдаваемый файл, не отключая умолчания serve-static. Ответ сохраняет обычные кэширующие заголовки плюс X-Static.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "response",
      "static-assets"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "Чего не хватает у GET /app.css при отключённом etag?\n\n```\napp.use(express.static(\"public\", { etag: false }));\n```",
    "options": [
      "Content-Type",
      "Content-Length",
      "Заголовка валидатора ETag",
      "Самого тела файла"
    ],
    "correctIndex": 2,
    "explanation": "Установка etag в false подавляет генерацию валидаторов для отдаваемых файлов. Тело и заголовки содержимого по-прежнему отправляются, только без ETag.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets",
      "performance"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "Что обрабатывает POST /style.css, когда совпадающий файл существует?\n\n```\napp.use(express.static(\"public\"));\napp.post(\"/style.css\", (req, res) => res.send(\"posted\"));\n```",
    "options": [
      "Статический файл, потому что файлы выигрывают для каждого метода",
      "405 от serve-static",
      "Пустой ответ от статики",
      "Маршрут POST, потому что статика отдаёт только GET и HEAD"
    ],
    "correctIndex": 3,
    "explanation": "serve-static игнорирует POST и проваливается дальше. Поздний маршрут POST для того же пути поэтому выполняется и отправляет posted.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "routing"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "Файл public/exists существует. Что отправляет GET /exists?\n\n```\napp.use(express.static(\"public\"));\napp.get(\"/exists\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "Содержимое файла, потому что статика зарегистрирована первой и отвечает",
      "\"route\", потому что явные маршруты бьют файлы",
      "Поровну маршрут и файл",
      "404, потому что файл и маршрут сталкиваются"
    ],
    "correctIndex": 0,
    "explanation": "Статический мидлвар выполняется первым и завершает ответ, когда файл совпадает. Поздний маршрут для того же пути затеняется, пока файл существует.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "Какой Cache-Control несёт GET /app.css здесь?\n\n```\napp.use(express.static(\"public\", { maxAge: 0 }));\n```",
    "options": [
      "max-age=31536000 immutable",
      "max-age=0, требующий повторной проверки",
      "Никакого заголовка кэша",
      "max-age=3600 по переопределению умолчания"
    ],
    "correctIndex": 1,
    "explanation": "Опция maxAge выдаётся как max-age. Ноль помечает ответ сразу устаревшим, поэтому кэши обязаны проверять заново перед повторным использованием.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets",
      "performance"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "Что получает GET /docs (без завершающего слэша), когда существует public/docs/index.html?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "Файл индекса напрямую с кодом 200",
      "404, потому что путь не запрос каталога",
      "Перенаправление на /docs/, затем индекс на последующем запросе",
      "Листинг каталога"
    ],
    "correctIndex": 2,
    "explanation": "Опция redirect по умолчанию отправляет запросы каталогов без завершающего слэша к форме со слэшем. Относительные ссылки в индексе затем разрешаются верно.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets",
      "response"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "Что отвечает на GET /dynamic, когда такого файла в public нет?\n\n```\napp.use(express.static(\"public\"));\napp.get(\"/dynamic\", (req, res) => res.send(\"dynamic\"));\n```",
    "options": [
      "404 от serve-static при fallthrough, отключённом по умолчанию",
      "Пустое тело 200",
      "index.html из public",
      "\"dynamic\", потому что статика по умолчанию проваливается при промахе"
    ],
    "correctIndex": 3,
    "explanation": "Fallthrough по умолчанию позволяет несовпавшим запросам продолжаться к поздним слоям. Динамический маршрут затем совпадает и отправляет свой ответ.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "Что отправляет GET /user/42 из проверки типа?\n\n```\napp.get(\"/user/:id\", (req, res) => res.send(typeof req.params.id));\n```",
    "options": [
      "\"string\", потому что захваты — текст",
      "\"number\", потому что 42 выглядит числом",
      "\"undefined\", потому что params нужен разбор",
      "\"object\", потому что params — объект"
    ],
    "correctIndex": 0,
    "explanation": "Захваченные сегменты приходят строками независимо от содержимого. Проверка typeof поэтому сообщает string для захвата 42.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "request"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "Какой JSON отправляет GET /a/1/b/2?\n\n```\napp.get(\"/a/:x/b/:y\", (req, res) => res.json(req.params));\n```",
    "options": [
      "{\"x\":\"1\"} только с первым параметром",
      "{\"x\":\"1\",\"y\":\"2\"} с обоими именованными захватами",
      "{\"0\":\"1\",\"1\":\"2\"} позиционно",
      "Массив [\"1\",\"2\"]"
    ],
    "correctIndex": 1,
    "explanation": "Каждый именованный сегмент шаблона становится ключом. Обработчик сериализует и x, и y с их захваченными строковыми значениями.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing",
      "json"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "Что отправляет GET /user при таком необязательном сегменте?\n\n```\napp.get(\"/user/{:id}\", (req, res) => res.send(req.params.id || \"anonymous\"));\n```",
    "options": [
      "404, потому что сегмент отсутствует",
      "Пустое тело",
      "\"anonymous\", потому что необязательный id равен undefined",
      "Строку \"undefined\""
    ],
    "correctIndex": 2,
    "explanation": "Сегмент в скобках может быть полностью опущен, оставляя params.id равным undefined. Запасное выражение поэтому отправляет anonymous.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "Что отправляет GET /files/x/y/z.txt из подстановки?\n\n```\napp.get(\"/files/*splat\", (req, res) => res.send(req.params.splat));\n```",
    "options": [
      "\"z.txt\" — только финальный сегмент",
      "\"*.txt\" — несовпавший хвостовой шаблон",
      "undefined",
      "\"x/y/z.txt\" — полный остаток после /files/"
    ],
    "correctIndex": 3,
    "explanation": "Именованная подстановка захватывает весь остаток, включая слэши. Для этого URL остаток — x/y/z.txt.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "Что отправляет GET /q/a+b из захваченного term?\n\n```\napp.get(\"/q/:term\", (req, res) => res.send(req.params.term));\n```",
    "options": [
      "\"a+b\" с плюсом, сохранённым буквально в пути",
      "\"a b\" с плюсом, декодированным как пробел",
      "400 из-за символа плюса",
      "Пустой term"
    ],
    "correctIndex": 0,
    "explanation": "Декодирование плюса применяется к данным форм и строки запроса, а не сегментов пути. Захваченный term поэтому сохраняет знак плюса как есть.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "request",
      "query"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "Что отправляет GET /user/7?id=99 из params?\n\n```\napp.get(\"/user/:id\", (req, res) => res.send(req.params.id + \"/\" + req.query.id));\n```",
    "options": [
      "\"99/7\", потому что строка запроса перезаписывает путь",
      "\"7/99\" — каждый источник в собственном объекте",
      "\"7/7\" — продублировано из params",
      "undefined/99"
    ],
    "correctIndex": 1,
    "explanation": "Значения пути и строки запроса занимают разные объекты запроса даже при одинаковых именах. Обработчик печатает захват пути 7, за которым следует значение строки запроса 99.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "query"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "Что отправляет GET /item/404 при таком стороже сущности в param?\n\n```\nconst items = { 1: \"pen\" };\napp.param(\"id\", (req, res, next, id) => {\n  if (!items[id]) return res.status(404).send(\"no item\");\n  next();\n});\napp.get(\"/item/:id\", (req, res) => res.send(items[req.params.id]));\n```",
    "options": [
      "200 с телом undefined от обработчика",
      "500 от отсутствующего ключа",
      "404 no item, и обработчик никогда не выполняется",
      "\"pen\" от запасного поиска"
    ],
    "correctIndex": 2,
    "explanation": "Обратный вызов param отклоняет неизвестные идентификаторы ответом до вызова next(). Обработчик для этого запроса полностью пропускается.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "Какой JSON отправляет GET /n/21 после преобразования в обратном вызове param?\n\n```\napp.param(\"id\", (req, res, next, id) => { req.doubled = Number(id) * 2; next(); });\napp.get(\"/n/:id\", (req, res) => res.json({ doubled: req.doubled, type: typeof req.doubled }));\n```",
    "options": [
      "{\"doubled\":\"42\",\"type\":\"string\"}",
      "{\"doubled\":null,\"type\":\"object\"}",
      "500, потому что обратные вызовы param не умеют хранить числа",
      "{\"doubled\":42,\"type\":\"number\"}"
    ],
    "correctIndex": 3,
    "explanation": "Обратный вызов преобразует строковый захват через Number и сохраняет результат на req. Обработчик затем сериализует числовую 42 с типом number.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "middleware",
      "json"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "Что отправляет GET /org/9/todos при mergeParams включённом у дочернего роутера?\n\n```\nconst child = express.Router({ mergeParams: true });\nchild.get(\"/todos\", (req, res) => res.send(req.params.orgId));\napp.use(\"/org/:orgId\", child);\n```",
    "options": [
      "\"9\" — унаследованное из параметра пути монтирования",
      "undefined, потому что родительские параметры никогда не наследуются",
      "404, потому что у дочернего роутера нет маршрута orgId",
      "Полный путь /org/9/todos"
    ],
    "correctIndex": 0,
    "explanation": "mergeParams: true переносит параметры, захваченные путём монтирования, внутрь дочернего роутера. Обработчик поэтому видит orgId равным 9.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "router",
      "mounting"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "Что отправляет GET /n/007 из захвата, ограниченного цифрами?\n\n```\napp.get(\"/n/:id(\\d+)\", (req, res) => res.send(req.params.id));\n```",
    "options": [
      "\"7\" — нормализовано как число",
      "\"007\" — сохранено ровно как захваченный текст",
      "404, потому что ведущие нули недопустимы",
      "Пустое тело"
    ],
    "correctIndex": 1,
    "explanation": "Ограничение цифрами совпадает, и Express сохраняет сырой текст сегмента. Ведущие нули выживают, потому что числовое преобразование не выполняется.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "Какой JSON отправляет GET /s?a[b][c]=1 при разборщике по умолчанию?\n\n```\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "{\"a[b][c]\":\"1\"} одним плоским ключом",
      "{} потому что глубокие ключи отбрасываются",
      "{\"a\":{\"b\":{\"c\":\"1\"}}} — вложено скобками",
      "[\"1\"] в качестве массива"
    ],
    "correctIndex": 2,
    "explanation": "Расширенный разборщик qs по умолчанию строит вложенные объекты из скобочной нотации. Значение оказывается на три уровня вглубь строкой 1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "Что отправляет GET /s?tags[]=a&tags[]=b из соединённого значения?\n\n```\napp.get(\"/s\", (req, res) => res.send((req.query.tags || []).join(\"-\")));\n```",
    "options": [
      "\"a\" — сохраняется только последний тег",
      "Пустую строку, потому что tags здесь плоский",
      "TypeError, потому что join нужен объект тела",
      "\"a-b\" — собрано из обоих скобочных значений"
    ],
    "correctIndex": 3,
    "explanation": "Пустые скобки накапливают значения в массив под ключом tags. Соединение этого массива даёт a-b для двух отправленных значений.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "Что отправляет GET /s?x=9 при пользовательской функции-разборщике?\n\n```\napp.set(\"query parser\", () => ({ fixed: 1 }));\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "{\"fixed\":1} — возвращённое пользовательским разборщиком",
      "{\"x\":\"9\"} из настоящей строки запроса",
      "{} потому что пользовательские разборщики отключают строку запроса",
      "Ошибку запуска из-за функций-разборщиков"
    ],
    "correctIndex": 0,
    "explanation": "Функция-разборщик строки запроса полностью заменяет встроенный разбор, а её возвращённое значение становится req.query. Обработчик поэтому сериализует фиксированный объект.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "Что отправляет GET /s?page=2 из типа и значения?\n\n```\napp.get(\"/s\", (req, res) => res.send(typeof req.query.page + \":\" + req.query.page));\n```",
    "options": [
      "\"number:2\"",
      "\"string:2\", потому что значения строки запроса — текст",
      "\"undefined:2\"",
      "\"object:2\""
    ],
    "correctIndex": 1,
    "explanation": "Разборщики дают строки для скалярных значений, поэтому typeof сообщает string, хотя текст выглядит числом. Обработчик затем печатает string:2.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "Какой JSON отправляет GET /s без строки запроса?\n\n```\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "null",
      "Пустую строку",
      "{} — пустой объект",
      "500, потому что query равен undefined"
    ],
    "correctIndex": 2,
    "explanation": "Express отдаёт объект даже тогда, когда URL не несёт строки запроса. Его сериализация даёт пустой объект {}, а не null.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "Что отправляет GET /s?active=true из строгой проверки?\n\n```\napp.get(\"/s\", (req, res) => res.send(req.query.active === true ? \"bool\" : typeof req.query.active));\n```",
    "options": [
      "\"bool\", потому что true разбирается в булево значение",
      "\"undefined\", потому что булевым значениям нужно тело",
      "400 от разборщика",
      "\"string\", потому что значение остаётся текстом"
    ],
    "correctIndex": 3,
    "explanation": "Текст true не приводится к булевому значению, поэтому строгое сравнение проваливается. Ветка typeof вместо этого сообщает string.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "Что отправляет GET /s?q=node&q=express из длины массива?\n\n```\napp.get(\"/s\", (req, res) => res.send(String(req.query.q.length) + \":\" + req.query.q[1]));\n```",
    "options": [
      "\"2:express\" — два собранных строковых значения",
      "\"5:express\" — длина одиночной строки node",
      "\"1:express\" — сохраняется только последнее",
      "TypeError, потому что q не индексируется"
    ],
    "correctIndex": 0,
    "explanation": "Повторение q собирает оба значения в массив длины два. Индекс 1 — вторая отправка, express.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "Что отправляет GET /s?a=1&a=2 при простом разборщике?\n\n```\napp.set(\"query parser\", \"simple\");\napp.get(\"/s\", (req, res) => res.send(Array.isArray(req.query.a) ? req.query.a.join(\"+\") : req.query.a));\n```",
    "options": [
      "\"1\" — сохраняется только первое значение",
      "\"1+2\" — querystring тоже собирает повторы в массив",
      "Вложенный объект",
      "Пустое тело"
    ],
    "correctIndex": 1,
    "explanation": "Node querystring собирает повторяющиеся ключи в массивы точно так же, как qs, отличаясь главным образом вложенностью скобок. Соединение поэтому даёт 1+2.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "POST /s?q=fromurl несёт JSON-тело {\"q\":\"frombody\"}. Что отправляет этот обработчик?\n\n```\napp.use(express.json());\napp.post(\"/s\", (req, res) => res.send(req.query.q + \"/\" + req.body.q));\n```",
    "options": [
      "\"frombody/frombody\" — слито из тела",
      "\"fromurl/fromurl\"",
      "\"fromurl/frombody\" — строка запроса и тело разделены",
      "Значения undefined, потому что основа враждует"
    ],
    "correctIndex": 2,
    "explanation": "req.query разбирается из URL, а req.body приходит от JSON-разборщика. Их конкатенация показывает сначала fromurl, а затем frombody.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "body-parsers"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "Что отправляет GET /s?user[name]=Ada при простом разборщике?\n\n```\napp.set(\"query parser\", \"simple\");\napp.get(\"/s\", (req, res) => res.send(req.query[\"user[name]\"] || \"flat missing\"));\n```",
    "options": [
      "\"Ada\" только после вложения ключа",
      "\"flat missing\", потому что simple отбрасывает скобки",
      "Объект, напечатанный как [object Object]",
      "\"Ada\" — сохранено буквальным плоским ключом user[name]"
    ],
    "correctIndex": 3,
    "explanation": "Простой разборщик не интерпретирует скобок, поэтому полный ключ user[name] держит значение. Чтение этого буквального ключа возвращает Ada.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "Что отправляет JSON POST, когда маршрут зарегистрирован до разборщика?\n\n```\napp.post(\"/in\", (req, res) => res.send(typeof req.body));\napp.use(express.json());\n```",
    "options": [
      "\"undefined\", потому что маршрут выполнился до разборщика",
      "\"object\" с разобранными полями JSON",
      "400 с синтаксической ошибкой",
      "Сырую строку JSON"
    ],
    "correctIndex": 0,
    "explanation": "Маршрут отвечает прежде, чем до слоя разборщика вообще дойдёт дело, поэтому req.body никогда не заполнялся. typeof поэтому сообщает undefined.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "25-байтовое JSON-тело отправлено при лимите в 10 байтов. Каким становится статус ошибки?\n\n```\napp.use(express.json({ limit: \"10b\" }));\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"too big\"));\n```",
    "options": [
      "200 in, обрезанное до 10 байтов",
      "413 too big — от ошибки лимита разборщика",
      "400 too big",
      "500 too big, потому что лимиты — серверные ошибки"
    ],
    "correctIndex": 1,
    "explanation": "Разборщик прерывается, когда превышен байтовый лимит, и пробрасывает ошибку 413. Обработчик читает err.status и отвечает too big этим кодом.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "error-handling"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "Что такое req.body.a для POST с Content-Type application/vnd.api+json и этим разборщиком?\n\n```\napp.use(express.json({ type: \"application/vnd.api+json\" }));\napp.post(\"/in\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "undefined, потому что разбирается только application/json",
      "Сырая строка тела",
      "\"1\" — разобранное как JSON под вендорным типом",
      "Ошибка 415 Unsupported Media Type"
    ],
    "correctIndex": 2,
    "explanation": "Опция type переопределяет, какой тип содержимого принимает JSON-разборщик. Вендорный тип поэтому разбирается, и body.a читается как строковая форма 1.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "Клиент отправляет сжатое gzip JSON-тело {\"a\":5} с Content-Encoding gzip. Что читает обработчик?\n\n```\napp.use(express.json());\napp.post(\"/in\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "undefined, потому что байты gzip — не текст JSON",
      "400 синтаксическая ошибка от сжатых байтов",
      "Сжатую длину как число",
      "\"5\" после автоматического распаковывания перед разбором"
    ],
    "correctIndex": 3,
    "explanation": "body-parser по умолчанию распаковывает gzip-нагрузки перед разбором. Обработчик поэтому видит распакованный объект с a равным 5.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json",
      "performance"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "Что отвечает на JSON POST, когда verify выбрасывает ошибку?\n\n```\napp.use(express.json({ verify: () => { throw new Error(\"bad signature\"); } }));\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "400 bad signature от обработчика ошибок",
      "200 in, потому что ошибки verify игнорируются",
      "413 от перехватчика verify",
      "Зависание в ожидании обработки маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Исключение внутри verify пробрасывается как сбой разбора, пропуская маршрут. Обработчик ошибок отправляет 400 с выброшенным сообщением.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "error-handling",
      "security"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "Чем становится req.body.name для {\"name\":\"ada\"} при этом reviver?\n\n```\nconst reviver = (k, v) => (k === \"name\" ? String(v).toUpperCase() : v);\napp.use(express.json({ reviver }));\napp.post(\"/in\", (req, res) => res.send(req.body.name));\n```",
    "options": [
      "\"ada\" без изменений",
      "\"ADA\" — преобразовано во время разбора reviver-ом",
      "undefined, потому что reviver-ы ломают разбор",
      "500 от опции reviver"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse вызывает reviver для каждого члена, а ветка name приводит значение к верхнему регистру. Обработчик поэтому получает ADA.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "Что такое req.body для POST text/plain тела hello при обоих зарегистрированных разборщиках?\n\n```\napp.use(express.json());\napp.use(express.text());\napp.post(\"/in\", (req, res) => res.send(typeof req.body + \":\" + req.body));\n```",
    "options": [
      "\"object:[object Object]\" от JSON-разборщика",
      "undefined, потому что первый разборщик его потребил",
      "\"string:hello\" от текстового разборщика после пропуска JSON",
      "Ошибка 415, потому что типы конфликтуют"
    ],
    "correctIndex": 2,
    "explanation": "JSON-разборщик пропускает text/plain, не читая поток, и оставляет его для express.text. Обработчик поэтому сообщает строковое тело с текстом hello.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "Что получает этот обработчик для тела POST abc при raw-разборщике?\n\n```\napp.use(express.raw({ type: \"*/*\" }));\napp.post(\"/in\", (req, res) => res.send(req.body.toString() + \":\" + req.body.length));\n```",
    "options": [
      "\"[object Object]:undefined\" от разобранного объекта",
      "Синтаксическую ошибку JSON",
      "undefined, потому что raw нужен multipart",
      "\"abc:3\" из тела Buffer"
    ],
    "correctIndex": 3,
    "explanation": "express.raw оставляет совпадающие тела Buffer-ом. Его преобразование показывает полезную нагрузку abc и её трёхбайтовую длину.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "Что наблюдает verify для POST пробельного JSON { \"a\" : 1 }?\n\n```\nlet seen = 0;\napp.use(express.json({ verify: (req, res, buf) => { seen = buf.length; } }));\napp.post(\"/in\", (req, res) => res.send(String(seen)));\n```",
    "options": [
      "11 — сырое буферизованное число байтов, включая пробелы",
      "0, потому что verify выполняется после обработчика",
      "7 — компактная длина JSON",
      "undefined в виде строки"
    ],
    "correctIndex": 0,
    "explanation": "Перехватчик verify получает нетронутый сырой буфер до разбора, включая пробелы. Этот буфер для описанной полезной нагрузки имеет длину одиннадцать байтов.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "Что происходит с POST /form, когда существует только JSON-разборщик с областью пути?\n\n```\napp.use(\"/api\", express.json());\napp.post(\"/form\", (req, res) => res.send(typeof req.body));\napp.post(\"/api/form\", (req, res) => res.send(typeof req.body));\n```",
    "options": [
      "Оба обработчика typeof object, разборщик применяется ко всему приложению",
      "Обработчик /form выполняется без разобранного тела, а /api/form разобран",
      "Оба обработчика undefined, потому что монтирование по пути отключает разборщики",
      "Express выдаёт 500 на неразобранном маршруте"
    ],
    "correctIndex": 1,
    "explanation": "Разборщик смонтирован только под /api, поэтому запросы вне этого префикса его пропускают. Только обработчик /api/form получает заполненное тело.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "Что отправляет этот обработчик для JSON-массива тела [1,2,3]?\n\n```\napp.use(express.json());\napp.post(\"/arr\", (req, res) => res.send(String(req.body[2])));\n```",
    "options": [
      "undefined, потому что массивы отклоняются в строгом режиме",
      "400 синтаксическая ошибка",
      "\"3\" — индексирование тела-массива верхнего уровня",
      "\"[object Object]\" от тела-объекта"
    ],
    "correctIndex": 2,
    "explanation": "Строгий режим принимает массивы телами верхнего уровня. Индекс 2 разобранного массива — число 3, отправленное его строковой формой.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "Что даёт отправленная JSON-строка \"hello\" при отключённом strict?\n\n```\napp.use(express.json({ strict: false }));\napp.post(\"/s\", (req, res) => res.send(typeof req.body + \":\" + req.body));\n```",
    "options": [
      "Ошибка 400 от строгого режима, который здесь отключён",
      "Объект, оборачивающий строку",
      "undefined, потому что строкам нужен urlencoded",
      "\"string:hello\" в качестве примитивного тела"
    ],
    "correctIndex": 3,
    "explanation": "strict: false снимает правило «только контейнер», поэтому декодированная строка-примитив становится req.body. Обработчик сообщает её тип и текст.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "Что отправляет этот обработчик для тела {\"a\":1,\"a\":2}?\n\n```\napp.use(express.json());\napp.post(\"/dup\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "\"2\" — последний дубль перезаписывает",
      "\"1\" — первый дубль выигрывает",
      "400 ошибка дублирующегося ключа",
      "\"1,2\" — объединённые значения"
    ],
    "correctIndex": 0,
    "explanation": "JSON.parse присваивает члены последовательно, поэтому второй a заменяет первый. Обработчик читает выжившее значение 2.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "POST отправляет Content-Type application/json; charset=utf-8 с телом {\"a\":7}. Что такое req.body.a?\n\n```\napp.use(express.json());\napp.post(\"/c\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "undefined, потому что charset блокирует совпадение",
      "\"7\" — разобранное несмотря на параметр charset",
      "Ошибка 415 неподдерживаемого медиа-типа",
      "\"application/json\" в качестве тела"
    ],
    "correctIndex": 1,
    "explanation": "Сопоставление медиа-типов игнорирует параметры вроде charset. Тело поэтому разбирается, и a читается как 7.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "Что отвечает на GET /circ, когда обработчик отправляет циклический объект?\n\n```\napp.get(\"/circ\", (req, res) => { const o = {}; o.self = o; res.json(o); });\napp.use((err, req, res, next) => res.status(500).send(\"json failed\"));\n```",
    "options": [
      "200 с отброшенным ключом self",
      "Обрезанное JSON-тело с разорванным циклом",
      "500 json failed — поднято stringify и поймано как ошибка",
      "Процесс падает без ответа"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify выбрасывает ошибку на циклических структурах, и синхронный выброс доходит до мидлваров ошибок. Обработчик отвечает 500 json failed.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response",
      "error-handling"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "Какое тело отправляет GET /me для этого объекта с toJSON?\n\n```\napp.get(\"/me\", (req, res) => res.json({ name: \"Ada\", toJSON() { return { display: this.name }; } }));\n```",
    "options": [
      "{\"name\":\"Ada\"} с игнорированием toJSON",
      "Пустой объект",
      "500, потому что функции не сериализуются",
      "{\"display\":\"Ada\"} от результата пользовательского toJSON"
    ],
    "correctIndex": 3,
    "explanation": "res.json использует JSON.stringify, который вызывает toJSON при его наличии. Сериализованное тело поэтому содержит только поле display.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "JSON-тело приходит с префиксом UTF-8 BOM. Что отправляет этот обработчик?\n\n```\napp.use(express.json());\napp.post(\"/bom\", (req, res) => res.send(String(req.body.ok)));\n```",
    "options": [
      "\"true\", потому что разборщик сначала снимает BOM",
      "400 некорректный JSON от BOM",
      "undefined, потому что тела с BOM пропускают разбор",
      "Символ BOM в качестве тела"
    ],
    "correctIndex": 0,
    "explanation": "body-parser снимает ведущий BOM перед вызовом JSON.parse. Поле ok поэтому читается обычным образом как true.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "Что даёт здесь тело JSON, дополненное пробелами?\n\n```\napp.use(express.json());\napp.post(\"/w\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "400 ошибка из-за дополнения",
      "Разобранное значение a, потому что JSON разрешает окружающие пробелы",
      "undefined, потому что дополнение блокирует разбор",
      "Дополнение, скопированное в строковое поле"
    ],
    "correctIndex": 1,
    "explanation": "Незначимые пробелы вокруг документа — легальный JSON. Разборщик принимает дополненное тело, и a держит своё обычное значение.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "Что отправляет этот обработчик для отправленного тела {\"note\":null}?\n\n```\napp.use(express.json());\napp.post(\"/n\", (req, res) => res.send(String(req.body.note) + \":\" + (req.body.note === null)));\n```",
    "options": [
      "\"undefined:false\", потому что null-члены отбрасываются",
      "\"object:true\" для разобранных null",
      "\"null:true\" — явный null сохранён",
      "400, потому что null — недопустимый JSON"
    ],
    "correctIndex": 2,
    "explanation": "Члены JSON null переживают разбор значением null. Строковое преобразование печатает null, а ветка строгого равенства сообщает true.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "Как отформатировано тело GET /flat при json spaces равном 0?\n\n```\napp.set(\"json spaces\", 0);\napp.get(\"/flat\", (req, res) => res.json({ a: 1, b: 2 }));\n```",
    "options": [
      "Красиво напечатано на несколько строк",
      "Обёрнуто как дополненный вызов обратного вызова",
      "Отправлено с HTML-экранированием каждого ключа",
      "Компактно в одну строку без добавленного отступа"
    ],
    "correctIndex": 3,
    "explanation": "Значение json spaces равное 0 отключает красивый отступ в stringify. Полезная нагрузка поэтому выдаётся компактно в одну строку.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response",
      "app"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "Что отправляет этот обработчик для тела формы a[b]=c при плоском разборе?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(req.body[\"a[b]\"] || \"missing\"));\n```",
    "options": [
      "\"c\" — сохранено под буквальным плоским ключом a[b]",
      "\"missing\", потому что скобки никогда не образуют ключей",
      "Объект, напечатанный как [object Object]",
      "400 от скобочного ключа"
    ],
    "correctIndex": 0,
    "explanation": "Режим querystring не интерпретирует скобок, поэтому отправленное имя целиком является ключом. Его буквальное чтение возвращает значение c.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "Что отправляет POST user[addr][city]=Oslo при расширенном разборе?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(req.body.user.addr.city));\n```",
    "options": [
      "undefined, потому что формы всегда плоские",
      "\"Oslo\" — вложено на три уровня скобками",
      "Вместо этого результат плоского поиска ключа",
      "Всё тело, сериализованное целиком"
    ],
    "correctIndex": 1,
    "explanation": "qs строит вложенные объекты из каждой пары скобок. Лист city поэтому достижим по body.user.addr.city.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "Что отправляет POST a[0]=x&a[1]=y из соединённого массива?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(req.body.a.join(\"-\")));\n```",
    "options": [
      "\"x\" — сохраняется только индекс 0",
      "Ошибку, потому что a здесь объект",
      "\"x-y\" из обоих индексированных значений",
      "Два плоских ключа, неправильно соединённые обработчиком"
    ],
    "correctIndex": 2,
    "explanation": "Числовые скобки дают под ключом a настоящий массив. Соединение двух его записей даёт x-y.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "Что отправляет POST name=John+Doe из декодированного поля?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(req.body.name));\n```",
    "options": [
      "\"John+Doe\" с сохранённым плюсом",
      "\"JohnDoe\" с убранным плюсом",
      "400, потому что плюс в формах недопустим",
      "\"John Doe\" с плюсом, декодированным в пробел"
    ],
    "correctIndex": 3,
    "explanation": "Кодирование форм использует плюс для пробелов, и разборщик обращает это вспять. Обработчик отправляет имя с настоящим пробелом между частями.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "Что отправляет POST city=Z%C3%BCrich при кодировке по умолчанию?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(req.body.city));\n```",
    "options": [
      "\"Zürich\" — декодировано как текст UTF-8",
      "\"ZC3BCrich\" с оставленными буквальными escape-последовательностями",
      "Пусто, потому что не-ASCII байты отбрасываются",
      "400 из-за процентных escape-последовательностей"
    ],
    "correctIndex": 0,
    "explanation": "Кодировка utf-8 по умолчанию декодирует процентные байты в задуманный символ u с умлаутом. Обработчик поэтому отправляет Zürich.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "Форма отправляет три поля при parameterLimit равном 2. Что отвечает?\n\n```\napp.use(express.urlencoded({ extended: false, parameterLimit: 2 }));\napp.post(\"/f\", (req, res) => res.send(\"ok\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"form rejected\"));\n```",
    "options": [
      "200 ok с отброшенным третьим полем",
      "413 form rejected от ошибки лимита",
      "400 form rejected",
      "Зависание в ожидании новых параметров"
    ],
    "correctIndex": 1,
    "explanation": "Превышение parameterLimit прерывает разбор ошибкой класса 413. Обработчик ошибок отвечает form rejected этим статусом.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers",
      "error-handling"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "Что отправляет POST flag&x=1 из проверки длины flag?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(String(req.body.flag.length))); \n```",
    "options": [
      "\"undefined\", потому что у flag нет значения",
      "TypeError, потому что flag отсутствует",
      "\"0\" — длина пустой строки",
      "\"4\" — подсчитаны буквы слова flag"
    ],
    "correctIndex": 2,
    "explanation": "Поле без значения разбирается в пустую строку, чья длина ноль. Обработчик поэтому отправляет 0, а не падает.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "Что отправляет JSON POST, когда зарегистрирован только urlencoded-разборщик?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(String(req.body && req.body.a)));\n```",
    "options": [
      "Разобранное поле a из JSON",
      "415 от urlencoded-разборщика",
      "Сырую строку JSON",
      "\"undefined\", потому что форма-разборщик пропускает JSON-тела"
    ],
    "correctIndex": 3,
    "explanation": "urlencoded-разборщик совпадает только со своим медиа-типом и оставляет JSON нетронутым. Разобранного тела нет, поэтому защищённое чтение печатает undefined.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "Какой JSON отправляет POST items[][id]=1&items[][id]=2 при расширенном разборе?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body.items));\n```",
    "options": [
      "[{\"id\":\"1\"},{\"id\":\"2\"}] — два объекта в массиве",
      "{\"id\":\"2\"} — сохраняется только последний объект",
      "[\"1\",\"2\"] с уплощёнными id",
      "Плоский ключ items[][id]"
    ],
    "correctIndex": 0,
    "explanation": "qs читает [] как новый элемент массива для каждой группы. Две отправки поэтому становятся двумя одно-полевыми объектами по порядку.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "Что отправляет POST a[b]=c с Content-Type application/json через только urlencoded-разборщик?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(String(req.body && req.body.a)));\n```",
    "options": [
      "Объект {b:\"c\"} под ключом a",
      "\"undefined\", потому что медиа-тип не совпадает",
      "Строку c на верхнем уровне",
      "400 синтаксическая ошибка скобок"
    ],
    "correctIndex": 1,
    "explanation": "Сопоставление Content-Type ограничивает разборщик ещё до всякой логики скобок. Тело с типом JSON пропускается, поэтому защищённое чтение печатает undefined.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "Multipart POST отправляет файл avatar me.png. Что отправляет этот обработчик?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file.originalname));\n```",
    "options": [
      "undefined, потому что single прячет имена файлов",
      "Сгенерированное сервером имя файла на диске",
      "\"me.png\" — исходное имя, присланное клиентом",
      "Пустую строку от хранения в памяти"
    ],
    "correctIndex": 2,
    "explanation": "При хранении в памяти метаданные файла всё равно записывают originalname из заголовков части. Обработчик отправляет me.png обратно клиенту.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "Два фото a.jpg и b.jpg отправлены в поле photos. Что это отправляет?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.array(\"photos\"), (req, res) => res.send(req.files.map((f) => f.originalname).join(\",\")));\n```",
    "options": [
      "\"a.jpg\" — сохраняется только первый файл",
      "Объект с ключами, напечатанный как [object Object]",
      "Ошибку, потому что array нужен fields()",
      "\"a.jpg,b.jpg\" в порядке отправки"
    ],
    "correctIndex": 3,
    "explanation": "array собирает каждый файл из поля photos в req.files в порядке прибытия. Сопоставление originalname и соединение дают оба имени.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "Файл обложки front.png отправлен загрузкой через fields. Что это отправляет?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.fields([{ name: \"avatar\" }, { name: \"cover\" }]), (req, res) => res.send(req.files.cover[0].originalname));\n```",
    "options": [
      "\"front.png\" из группы cover",
      "undefined, потому что fields возвращает плоский массив",
      "Имя файла avatar",
      "500 от смешанных имён полей"
    ],
    "correctIndex": 0,
    "explanation": "fields группирует файлы под именами их полей, каждая группа — массив. Запись cover поэтому держит front.png на индексе ноль.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "Multipart-форма отправляет только текстовое поле title=Hello. Что это отправляет?\n\n```\nconst upload = multer();\napp.post(\"/note\", upload.none(), (req, res) => res.send(req.body.title));\n```",
    "options": [
      "undefined, потому что none() отключает разбор",
      "\"Hello\" из разобранных текстовых полей",
      "400 неожиданная ошибка поля",
      "Сырую строку тела multipart"
    ],
    "correctIndex": 1,
    "explanation": "none() запускает разбор multipart только для текстовых полей, не ожидая файлов. Поле title попадает в req.body и отправляется обратно.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "PDF отправлен фильтру только для изображений, который ошибается. Что отвечает?\n\n```\nconst upload = multer({ fileFilter: (req, file, cb) => cb(new Error(\"images only\")) });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(\"accepted\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "200 accepted, потому что фильтры только журналируют",
      "Файл молча пропущен с отправленным accepted",
      "400 images only от обработчика ошибок",
      "413 от ошибки фильтра"
    ],
    "correctIndex": 2,
    "explanation": "Вызов обратного вызова fileFilter с ошибкой пробрасывает её мимо маршрута. Обработчик ошибок поэтому отправляет 400 images only.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling",
      "validation"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "Фильтр пропускает текстовый файл вызовом cb(null, false). Что отправляет обработчик?\n\n```\nconst upload = multer({ storage: multer.memoryStorage(), fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith(\"image/\")) });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file ? req.file.originalname : \"no file\"));\n```",
    "options": [
      "Имя текстового файла, потому что пропуск лишь совет",
      "400 ошибка от фильтра",
      "Пустое тело 200",
      "\"no file\", потому что пропущенная загрузка оставляет req.file незаданным"
    ],
    "correctIndex": 3,
    "explanation": "cb(null, false) отбрасывает файл без поднятия ошибки, поэтому single оставляет req.file равным undefined. Обработчик откатывается к сообщению no file.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "validation"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "Какое имя файла отправляет обработчик при этом дисковом хранилище?\n\n```\nconst storage = multer.diskStorage({\n  destination: \"uploads\",\n  filename: (req, file, cb) => cb(null, \"fixed.png\"),\n});\nconst upload = multer({ storage });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file.filename));\n```",
    "options": [
      "\"fixed.png\" — сгенерировано обратным вызовом filename",
      "Всегда исходное имя клиента",
      "Случайное имя multer, игнорирующее обратные вызовы",
      "undefined, потому что имена на диске остаются серверными"
    ],
    "correctIndex": 0,
    "explanation": "Обратный вызов filename выбирает сохраняемое имя для каждой загрузки. req.file.filename поэтому отражает заданное им значение fixed.png.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "deployment"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "Трёхбайтовый файл abc загружен хранением в памяти. Что это отправляет?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.single(\"doc\"), (req, res) => res.send(String(req.file.size) + \":\" + req.file.buffer.toString()));\n```",
    "options": [
      "\"undefined:abc\" без размера",
      "\"3:abc\" из метаданных размера и буфера",
      "\"0:abc\", потому что память задаёт размер позже",
      "500, потому что буфер недоступен"
    ],
    "correctIndex": 1,
    "explanation": "Хранение в памяти открывает и число байтов, и буфер содержимого. Обработчик отправляет 3:abc для этой загрузки.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "Клиент объявляет image/png для части, чьи байты — обычный текст. Что сообщает req.file.mimetype?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file.mimetype));\n```",
    "options": [
      "text/plain, вынюханный из фактических байтов",
      "application/octet-stream, нормализованный multer-ом",
      "\"image/png\" — как объявлено заголовком части клиента",
      "Ошибку, потому что объявление и байты расходятся"
    ],
    "correctIndex": 2,
    "explanation": "Multer доверяет объявленному mimetype части, а не определяет тип по содержимому. Обработчик поэтому получает image/png, хотя байты текстовые.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "security",
      "validation"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "Что отправляет этот обработчик для загрузки, сохранённой под dest uploads?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/u\", upload.single(\"doc\"), (req, res) => res.send(String(req.file.path.startsWith(\"uploads/\"))));\n```",
    "options": [
      "\"false\", потому что dest применяется только к ответам",
      "Вместо этого временный каталог ОС",
      "500, потому что dest нужен явный diskStorage",
      "\"true\" — сохранённый путь начинается с каталога dest"
    ],
    "correctIndex": 3,
    "explanation": "Сокращение dest настраивает дисковое хранение в этот каталог со сгенерированными именами. req.file.path поэтому начинается с uploads/.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "deployment"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "Что отправляет GET /list?page=abc при этом обработчике?\n\n```\napp.get(\"/list\", query(\"page\").isInt(), (req, res) => {\n  const errors = validationResult(req);\n  if (!errors.isEmpty()) return res.status(400).send(\"bad page\");\n  res.send(\"listed\");\n});\n```",
    "options": [
      "400 bad page, потому что abc — не строка целого числа",
      "\"listed\", потому что значения строки запроса избегают проверки",
      "500 от цепочки isInt",
      "Перенаправление на страницу 1"
    ],
    "correctIndex": 0,
    "explanation": "Валидатор строки запроса записывает неудачу для нецелого значения page. Обработчик видит непустые ошибки и отвечает 400 bad page.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "query"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "Что отправляет GET /u/not-a-uuid при этой цепочке param?\n\n```\napp.get(\"/u/:id\", param(\"id\").isUUID(), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"uuid ok\" : \"bad id\");\n});\n```",
    "options": [
      "\"uuid ok\", потому что параметрам доверяют",
      "\"bad id\", потому что значение — не UUID",
      "404 от роутера",
      "500, потому что param нужен body()"
    ],
    "correctIndex": 1,
    "explanation": "param() целится в захваченный сегмент id, который здесь не проходит проверку UUID. Обработчик поэтому ветвится к ответу bad id.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "params"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "Запрос приходит без заголовка x-token. Что это отправляет?\n\n```\napp.get(\"/h\", header(\"x-token\").notEmpty(), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"has token\" : \"no token\");\n});\n```",
    "options": [
      "\"has token\", потому что отсутствующие заголовки проходят notEmpty",
      "401 от самого express-validator",
      "\"no token\", потому что отсутствующий заголовок пуст",
      "Зависание, потому что header() нужен разборщик"
    ],
    "correctIndex": 2,
    "explanation": "header() проверяет по заголовкам запроса, и отсутствующий x-token не проходит notEmpty. Обработчик сообщает no token через ветку ошибок.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "request"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "POST отправляет {\"password\":\"secret\",\"confirm\":\"nope\"}. Что это отправляет?\n\n```\napp.post(\"/pw\", body(\"confirm\").custom((value, { req }) => value === req.body.password), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"match\" : \"mismatch\");\n});\n```",
    "options": [
      "\"match\", потому что confirm существует как поле",
      "400 автоматически от custom()",
      "500, потому что custom не умеет читать соседей",
      "\"mismatch\", потому что пользовательская проверка сравнивает с password"
    ],
    "correctIndex": 3,
    "explanation": "Пользовательский валидатор получает метаданные запроса и сравнивает confirm с полем password. Различающиеся значения не проходят, поэтому обработчик отправляет mismatch.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "POST не отправляет ни email, ни phone. Что это отправляет?\n\n```\napp.post(\"/contact\", oneOf([body(\"email\").isEmail(), body(\"phone\").isMobilePhone()]), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"contact ok\" : \"need contact\");\n});\n```",
    "options": [
      "\"need contact\", потому что ни одна альтернатива не проходит",
      "\"contact ok\", потому что oneOf проходит при пустом вводе",
      "Только ошибку email как 500",
      "Перенаправление, потому что oneOf пропускает мидлвары"
    ],
    "correctIndex": 0,
    "explanation": "oneOf требует, чтобы прошла хотя бы одна альтернативная цепочка. При обоих отсутствующих полях каждая альтернатива не проходит, и обработчик отправляет need contact.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "POST отправляет имя \"  Ada  \" (с пробелами). Что это отправляет?\n\n```\napp.post(\"/n\", body(\"name\").trim().isLength({ min: 3 }), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? req.body.name : \"bad name\");\n});\n```",
    "options": [
      "\"bad name\", потому что сырая длина включает пробелы",
      "\"Ada\" — обрезанное перед проверкой и сохранением в req.body",
      "Необрезанная строка, дополненная пробелами",
      "500 от порядка trim"
    ],
    "correctIndex": 1,
    "explanation": "trim выполняется первым в цепочке, очищая значение перед проверкой длины и изменяя req.body. Обработчик поэтому отправляет очищенное Ada.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "Что отправляет этот обработчик для отправленного age \"41\" строкой?\n\n```\napp.post(\"/age\", body(\"age\").toInt(), (req, res) => res.send(typeof req.body.age + \":\" + req.body.age));\n```",
    "options": [
      "\"string:41\", потому что санитайзеры никогда не преобразуют",
      "\"undefined:41\"",
      "\"number:41\" — преобразовано санитайзером toInt",
      "Ошибка проверки, потому что toInt сначала нужен isInt"
    ],
    "correctIndex": 2,
    "explanation": "toInt — санитайзер, переписывающий поле числом на месте. Обработчик поэтому сообщает тип number со значением 41.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "POST с пустым JSON-телом попадает в эту необязательную цепочку. Что отправляется?\n\n```\napp.post(\"/opt\", body(\"nickname\").optional().isLength({ min: 2 }), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"ok\" : \"bad nickname\");\n});\n```",
    "options": [
      "\"bad nickname\", потому что отсутствие не проходит isLength",
      "400 от самой цепочки",
      "500, потому что nickname равен undefined",
      "\"ok\", потому что optional пропускает цепочку для отсутствующих полей"
    ],
    "correctIndex": 3,
    "explanation": "optional замыкает оставшиеся шаги, когда поле равно undefined. Ошибка не записывается, поэтому обработчик отправляет ok.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "POST отправляет {\"email\":\"nope\",\"age\":\"x\"}. Какое число это отправляет?\n\n```\napp.post(\"/v\", body(\"email\").isEmail(), body(\"age\").isInt(), (req, res) => {\n  res.send(String(validationResult(req).array().length));\n});\n```",
    "options": [
      "\"2\" — по одной ошибке на упавшую цепочку",
      "\"1\" — остановка на первой неудаче",
      "\"0\", потому что массивы собирают успехи",
      "500, потому что две цепочки конфликтуют"
    ],
    "correctIndex": 0,
    "explanation": "Каждая цепочка записывает собственную неудачу, если не вмешается bail. При обоих недопустимых полях массив ошибок имеет длину два.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "POST отправляет {\"age\":\"12\"} против этой schema. Что отправляет обработчик?\n\n```\nconst schema = { age: { isInt: { options: { min: 18 } } } };\napp.post(\"/s\", checkSchema(schema), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"adult\" : \"underage\");\n});\n```",
    "options": [
      "\"adult\", потому что опции схемы лишь рекомендательные",
      "\"underage\", потому что 12 нарушает правило min 18",
      "500, потому что checkSchema нужна база данных",
      "\"12\" — эхо сырого поля"
    ],
    "correctIndex": 1,
    "explanation": "checkSchema компилирует декларативное правило в цепочку, а 12 не проходит минимум. Обработчик поэтому идёт в ветку underage.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "Что отправляет GET /c для typeof req.cookies без cookie-parser?\n\n```\napp.get(\"/c\", (req, res) => res.send(typeof req.cookies));\n```",
    "options": [
      "\"object\" — разобранное ядром Express",
      "\"string\" с сырым заголовком",
      "\"undefined\", потому что мидлвар-разборщик не выполнялся",
      "500, потому что cookie нужен секрет"
    ],
    "correctIndex": 2,
    "explanation": "Express сам cookie не разбирает, поэтому свойство не задано. Только cookie-parser заполняет req.cookies объектом.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "middleware",
      "request"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "Какой Max-Age появляется, когда maxAge равен 60000 миллисекундам?\n\n```\napp.get(\"/set\", (req, res) => { res.cookie(\"theme\", \"dark\", { maxAge: 60000 }); res.send(\"set\"); });\n```",
    "options": [
      "Max-Age=60000 трактовано как секунды",
      "Нет Max-Age, только Expires",
      "Некорректный заголовок, отклонённый Express",
      "Max-Age=60 — преобразовано из миллисекунд"
    ],
    "correctIndex": 3,
    "explanation": "Express трактует maxAge в миллисекундах и выдаёт Max-Age в секундах. Шестьдесят тысяч миллисекунд поэтому становятся Max-Age=60.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "Маршрут выхода вызывает clearCookie(\"sid\", { path: \"/\" }) для cookie, заданной с path \"/app\". Что происходит в браузере?\n\n```\n// login earlier: res.cookie(\"sid\", \"x\", { path: \"/app\" });\napp.post(\"/logout\", (req, res) => { res.clearCookie(\"sid\", { path: \"/\" }); res.send(\"bye\"); });\n```",
    "options": [
      "Истекает другая cookie корневого пути, а sid на /app выживает",
      "Cookie /app удаляется",
      "Обе cookie удаляются по одному имени",
      "Express сливает пути и удаляет обе"
    ],
    "correctIndex": 0,
    "explanation": "Cookie ключуются по имени плюс пути и домену. Очистка пути / не совпадает с сохранённой cookie /app, поэтому исходная остаётся в браузере.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response",
      "authentication"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "Что отправляет GET /c после того, как эта cookie пройдёт круг через браузер?\n\n```\napp.get(\"/set\", (req, res) => { res.cookie(\"label\", \"a b;c\"); res.send(\"set\"); });\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => res.send(req.cookies.label));\n```",
    "options": [
      "\"a\" — обрезанное по пробелу",
      "\"a b;c\" — декодированное обратно в исходный текст",
      "Процентно-кодированная форма на проводе",
      "undefined, потому что точки с запятой ломают разбор"
    ],
    "correctIndex": 1,
    "explanation": "res.cookie процентно кодирует значение для заголовка, а cookie-parser декодирует его на обратном пути. Обработчик поэтому видит исходный текст a b;c.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response",
      "request"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "Запрос несёт Cookie: theme=dark; lang=en. Что это отправляет?\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => res.send(req.cookies.lang));\n```",
    "options": [
      "\"dark\" — первую cookie",
      "undefined, потому что разбирается только одна cookie",
      "\"en\" — прочитанное из разобранного объекта cookie",
      "Сырую строку заголовка"
    ],
    "correctIndex": 2,
    "explanation": "cookie-parser разрезает заголовок на объект по именам cookie. Запись lang поэтому читается как en независимо от theme.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "request",
      "middleware"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "Браузер переходит по ссылке с другого сайта на GET /home. Какие cookie приходят, когда sid имеет SameSite=Strict?\n\n```\nres.cookie(\"sid\", \"x\", { sameSite: \"strict\" });\n```",
    "options": [
      "Cookie Strict отправляются при навигациях GET верхнего уровня",
      "Strict ведёт себя как Lax и отправляет её",
      "Запрос падает ещё до рассмотрения cookie",
      "Строгая sid удерживается при этой междоменной навигации"
    ],
    "correctIndex": 3,
    "explanation": "Strict удерживает cookie при междоменных запросах даже для GET верхнего уровня. Приходящий запрос поэтому не несёт cookie sid.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security",
      "request"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "Какие флаги появляются в Set-Cookie для этой укреплённой cookie по HTTPS?\n\n```\napp.get(\"/set\", (req, res) => { res.cookie(\"sid\", \"x\", { httpOnly: true, secure: true, sameSite: \"lax\" }); res.send(\"set\"); });\n```",
    "options": [
      "Атрибуты HttpOnly, Secure и SameSite=Lax",
      "Только имя и значение",
      "Expires, потому что secure подразумевает постоянность",
      "Domain=.example для расширения области"
    ],
    "correctIndex": 0,
    "explanation": "Каждая опция сопоставляется своему атрибуту в заголовке Set-Cookie. Ответ поэтому несёт HttpOnly, Secure и SameSite=Lax вместе.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response",
      "security"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "Cookie ниже задаётся в понедельник. Когда она всё ещё отправляется после перезапуска браузера?\n\n```\nres.cookie(\"theme\", \"dark\", { maxAge: 7 * 24 * 60 * 60 * 1000 });\n```",
    "options": [
      "Никогда: cookie умирают вместе с сессией браузера",
      "До семи дней как постоянная cookie",
      "Только пока открыта задавшая её вкладка",
      "Пока сервер не перезапустится"
    ],
    "correctIndex": 1,
    "explanation": "Недельный maxAge делает её постоянной cookie, хранимой браузером. Она переживает перезапуски, пока не пройдёт момент истечения.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response",
      "sessions"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "Ответ по обычному HTTP задаёт эту cookie. Что делает современный браузер?\n\n```\nres.cookie(\"__Host-sid\", \"x\", { path: \"/\" });\n```",
    "options": [
      "Сохраняет её, потому что префикс косметичен",
      "Сохраняет, но переименовывает в sid",
      "Отклоняет её, потому что __Host- требует Secure",
      "Понижает её до сессионной cookie"
    ],
    "correctIndex": 2,
    "explanation": "Контракт __Host- требует Secure, Path=/ и отсутствия Domain. Отсутствие Secure по HTTP заставляет браузер целиком отказать cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security",
      "response"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "Действительная подписанная cookie пользователя приходит при настроенном секрете разборщика. Что отправляется?\n\n```\napp.use(cookieParser(\"s3cret\"));\napp.get(\"/me\", (req, res) => res.send(String(req.signedCookies.user)));\n```",
    "options": [
      "undefined, потому что подписанным cookie нужны сессии",
      "false, потому что проверка после подписи всегда проваливается",
      "Сырую строку подписи",
      "Проверенное значение пользователя из req.signedCookies"
    ],
    "correctIndex": 3,
    "explanation": "При том же секрете cookie-parser проверяет подпись и открывает доверенное значение в signedCookies. Обработчик отправляет это значение пользователя.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security",
      "request"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "Какой файл отрисовывается для этого вызова, когда view engine — pug?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"/srv/views\");\napp.get(\"/admin\", (req, res) => res.render(\"users/list\"));\n```",
    "options": [
      "/srv/views/users/list.pug с сохранением подкаталога",
      "/srv/views/list.pug в корне",
      "Маршрут с именем users/list",
      "Никакой файл, потому что слэшам нужно кодирование"
    ],
    "correctIndex": 0,
    "explanation": "Имена представлений сохраняют относительные подкаталоги под корнем views. users/list поэтому разрешается в /srv/views/users/list.pug.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "Настройки view engine нет. Что происходит при res.render(\"index\")?\n\n```\napp.get(\"/\", (req, res, next) => res.render(\"index\", {}, (err) => next(err)));\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "Отрисовывается index.json как HTML",
      "500 с сообщением об отсутствии движка по умолчанию из ошибки обратного вызова",
      "404 отсутствующего модуля движка",
      "Пустая страница 200"
    ],
    "correctIndex": 1,
    "explanation": "Имя без расширения и без движка по умолчанию не может определить, как отрисовывать. Обратный вызов получает эту ошибку, и обработчик её пробрасывает.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines",
      "error-handling"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "Оба каталога views содержат home.pug. Какой файл обслуживает GET /?\n\n```\napp.set(\"views\", [\"/srv/a\", \"/srv/b\"]);\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "/srv/b/home.pug, потому что поздние каталоги выигрывают",
      "Оба отрисованы и склеены",
      "/srv/a/home.pug, потому что каталоги ищутся в порядке массива",
      "Ошибка запуска из-за дублирующихся имён представлений"
    ],
    "correctIndex": 2,
    "explanation": "Поиск идёт по массиву views от первой записи и останавливается на первом совпадении. Шаблон каталога a поэтому затеняет шаблон b.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "app"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "Какие статус и тело отправляет GET /card при форме отрисовки с обратным вызовом?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/card\", (req, res) => {\n  res.render(\"card\", { title: \"Hi\" }, (err, html) => res.status(201).send(html));\n});\n```",
    "options": [
      "200, потому что render игнорирует ручной статус",
      "Автоматические 200 плюс второе тело 201",
      "500, потому что обратные вызовы не умеют задавать статус",
      "201 с отрисованным HTML карточки, отправленным обратным вызовом"
    ],
    "correctIndex": 3,
    "explanation": "Задание обратного вызова передаёт ответственность за отправку коду приложения. Обработчик сам ставит 201 и отправляет полученную строку HTML.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "Форма с обратным вызовом получает ошибку отсутствующего шаблона. Что отправляет этот обработчик?\n\n```\napp.get(\"/gone\", (req, res) => {\n  res.render(\"missing\", {}, (err, html) => {\n    if (err) return res.status(500).send(\"template missing\");\n    res.send(html);\n  });\n});\n```",
    "options": [
      "500 template missing из ветки обратного вызова",
      "Пустую страницу 200",
      "Встроенную страницу ошибок Express",
      "404 автоматически от render"
    ],
    "correctIndex": 0,
    "explanation": "С обратным вызовом сбои поиска приходят как err вместо автоматического ответа. Ветка отправляет собственное сообщение 500 template missing.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "error-handling",
      "response"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "Файл layout говорит html/body содержит block content, а index.pug расширяет его с p Hello. Что отправляет GET /?\n\n```\n// views/index.pug: extends layout  /  block content  /    p Hello\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "Только буквальная строка p Hello без разметки",
      "Полную HTML-страницу с Hello внутри блока body макета",
      "500, потому что у Express нет понятия макета",
      "Один лишь файл макета без содержимого блока"
    ],
    "correctIndex": 1,
    "explanation": "Наследование обрабатывает движок Pug: index заполняет блок макета. Express отрисовывает index, и клиент получает собранную полную страницу.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "Процесс запущен из /srv, пока views задан относительным путём views. Какой каталог ищется?\n\n```\napp.set(\"views\", \"views\");\napp.set(\"view engine\", \"pug\");\n```",
    "options": [
      "Каталог входного файла",
      "node_modules/views",
      "/srv/views — разрешено от рабочего каталога",
      "Никакой каталог, потому что относительные views недопустимы"
    ],
    "correctIndex": 2,
    "explanation": "Относительные значения views разрешаются от process.cwd() во время выполнения. Запуск в /srv поэтому ищет шаблоны в /srv/views.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "deployment",
      "app"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "Шаблон index.pug содержит h1= title. Что показывает GET /?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\", { title: \"Welcome\" }));\n```",
    "options": [
      "Пустой заголовок, потому что render отбрасывает опции",
      "Буквальный текст = title",
      "500, если title нет также в app.locals",
      "Welcome внутри h1 из locals отрисовки"
    ],
    "correctIndex": 3,
    "explanation": "Опции, переданные в res.render, становятся локальными переменными шаблона. Движок подставляет title в заголовок, получая Welcome.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "locals"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "Клиент запрашивает /page?view=../secret. В чём проблема безопасности этого обработчика?\n\n```\napp.get(\"/page\", (req, res) => res.render(req.query.view));\n```",
    "options": [
      "Имя обхода разрешается вне каталога views, позволяя клиентам выбирать непреднамеренные шаблоны",
      "Ни в чём: Express срезает все сегменты с точками из имён представлений",
      "Представления из строки запроса всегда отрисовываются в JSON вместо шаблонов",
      "Обработчик безопасно выдаёт 500 на каждый ввод"
    ],
    "correctIndex": 0,
    "explanation": "Имена представлений соединяются как пути, поэтому фрагменты ../ выбираются из корня views наружу. Принятие сырого ввода строки запроса позволяет посторонним отрисовывать файлы, которые приложение никогда не собиралось открывать.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "security",
      "query"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "Какой Content-Type наблюдает клиент для успешного GET /?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "application/json с HTML-телом",
      "text/html; charset=utf-8 с отрисованной страницей",
      "Никакого заголовка Content-Type",
      "text/plain, потому что шаблоны — текст разметки"
    ],
    "correctIndex": 1,
    "explanation": "res.render трактует свой вывод как HTML-документ и ставит соответствующий тип. Клиенты поэтому получают text/html; charset=utf-8.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "Что отрисовывает GET / при этом зарегистрированном движке?\n\n```\napp.engine(\"tmpl\", (file, opts, cb) => cb(null, \"tmpl:\" + opts.title));\napp.set(\"view engine\", \"tmpl\");\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"News\" }));\n```",
    "options": [
      "Ошибка require отсутствующего пакета tmpl",
      "Необработанное содержимое файла home.tmpl",
      "\"tmpl:News\" — произведено пользовательским движком",
      "Пустое тело, потому что движкам нужен Express 4"
    ],
    "correctIndex": 2,
    "explanation": "Регистрация сопоставляет расширение tmpl переданной функции. Движок получает локальные переменные отрисовки, а его строка обратного вызова становится ответом.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "Для .up зарегистрирован модуль, экспортирующий __express. Через что отрисовывается page.up?\n\n```\nconst upEngine = { __express: (file, opts, cb) => cb(null, \"UP:\" + opts.word) };\napp.engine(\"up\", upEngine.__express);\napp.set(\"view engine\", \"up\");\napp.get(\"/\", (req, res) => res.render(\"page\", { word: \"hi\" }));\n```",
    "options": [
      "Express игнорирует свойства __express",
      "Откат к текстовой отрисовке",
      "Ошибка запуска из-за объектных движков",
      "Функция __express, отправляющая UP:hi"
    ],
    "correctIndex": 3,
    "explanation": "Свойство __express держит вызываемую реализацию движка. Её регистрация для расширения up направляет отрисовку page.up через неё.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "Пакет pug установлен, но app.engine так и не вызывали. Что отрисовывает index.pug?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "Движок pug, загруженный требованием пакета pug",
      "Ничего, пока не произойдёт регистрация",
      "Обычную копию исходника шаблона",
      "JSON, построенный из файла шаблона"
    ],
    "correctIndex": 0,
    "explanation": "Express разрешает незарегистрированные движки требованием модуля с именем расширения. Установленный пакет pug предоставляет __express для отрисовки.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "Движок читает содержимое файла hi и приводит его к верхнему регистру в своём обратном вызове. Что отправляет GET /?\n\n```\napp.engine(\"up\", (file, opts, cb) => fs.readFile(file, \"utf8\", (e, data) => cb(e, data.toUpperCase())));\napp.set(\"view engine\", \"up\");\napp.get(\"/\", (req, res) => res.render(\"note\"));\n```",
    "options": [
      "\"hi\", потому что движки не умеют преобразовывать вывод",
      "\"HI\" — преобразованная строка обратного вызова",
      "500, потому что лишняя работа в обратном вызове недопустима",
      "Пустой вывод, потому что чтения асинхронны"
    ],
    "correctIndex": 1,
    "explanation": "Движок управляет сборкой вывода, включая преобразования, до обратного вызова. Express отправляет строку обратного вызова HI телом страницы.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views",
      "async-handlers"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "Что отрисовывает page.hbs, когда hbs зарегистрирован на адаптер handlebars?\n\n```\napp.engine(\"hbs\", hbsEngine);\napp.get(\"/\", (req, res) => res.render(\"page.hbs\", { name: \"Ada\" }));\n```",
    "options": [
      "Pug-движок по умолчанию, если настроен раньше где-то ещё",
      "Ошибка require, потому что расширения не могут быть явными",
      "Зарегистрированный движок hbs, выбранный расширением .hbs",
      "Содержимое статического файла page.hbs"
    ],
    "correctIndex": 2,
    "explanation": "Явное расширение в имени представления выбирает зарегистрированный для него движок. Отрисовка поэтому идёт через адаптер hbs с локальной переменной Ada.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "Что движок наблюдает в options.settings при этой отрисовке?\n\n```\napp.set(\"view engine\", \"tmpl\");\napp.engine(\"tmpl\", (file, opts, cb) => cb(null, opts.settings[\"view engine\"]));\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "undefined, потому что настройки остаются на приложении",
      "Путь маршрута /",
      "Ошибку доступа к settings",
      "\"tmpl\", прочитанное из внедрённого объекта настроек"
    ],
    "correctIndex": 3,
    "explanation": "Express сливает настройки приложения в опции движка под ключом settings. Движок может обратно прочитать view engine как tmpl.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views",
      "app"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "Пакета xyz не существует, и движок не зарегистрирован. Что отвечает на GET /?\n\n```\napp.get(\"/\", (req, res, next) => res.render(\"page.xyz\", {}, (err) => next(err)));\napp.use((err, req, res, next) => res.status(500).send(\"engine missing\"));\n```",
    "options": [
      "500 engine missing после того, как сбой require дойдёт до обратного вызова",
      "Шаблон, отрисованный обычным текстом",
      "200 с сырым содержимым файла",
      "404 для неизвестного расширения"
    ],
    "correctIndex": 0,
    "explanation": "Разрешение движка пытается потребовать модуль xyz и падает. Обратный вызов получает эту ошибку, обработчик её пробрасывает, и отвечает мидлвар ошибок.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views",
      "error-handling"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "Движок завершает работу setTimeout перед обратным вызовом. Что получает клиент?\n\n```\napp.engine(\"slow\", (file, opts, cb) => setTimeout(() => cb(null, \"slow done\"), 20));\napp.set(\"view engine\", \"slow\");\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "Немедленный пустой ответ",
      "\"slow done\" когда сработает обратный вызов",
      "500, потому что движки должны быть синхронны",
      "Путь файла шаблона как тело"
    ],
    "correctIndex": 1,
    "explanation": "Движки могут завершаться асинхронно, пока в конце вызывают обратный вызов. Express ждёт обратного вызова и отправляет slow done по его приходе.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views",
      "async-handlers"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "В production при включённом кэшировании представлений какой флаг кэша получает этот движок?\n\n```\nprocess.env.NODE_ENV = \"production\";\napp.engine(\"tmpl\", (file, opts, cb) => cb(null, String(opts.cache)));\napp.set(\"view engine\", \"tmpl\");\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "\"undefined\", потому что cache остаётся на Express",
      "\"false\" пока не придёт второй запрос",
      "\"true\" — сигнализирует, что скомпилированные шаблоны можно повторно использовать",
      "500, потому что cache требует согласия движка"
    ],
    "correctIndex": 2,
    "explanation": "Production по умолчанию включает кэширование представлений в Express, что отражается в опциях движка. Обратный вызов поэтому сообщает true для этой отрисовки.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views",
      "performance"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "Адаптер ejs из consolidate зарегистрирован для .ejs. Что отрисовывает GET /?\n\n```\nimport consolidate from \"consolidate\";\napp.engine(\"ejs\", consolidate.ejs);\napp.set(\"view engine\", \"ejs\");\napp.get(\"/\", (req, res) => res.render(\"index\", { name: \"Ada\" }));\n```",
    "options": [
      "Ошибка require, потому что consolidate — не pug",
      "JSON, потому что consolidate сериализует locals",
      "Пустая страница, потому что адаптерам нужны ручные отправки",
      "Шаблон EJS, отрисованный через консолидированный адаптер"
    ],
    "correctIndex": 3,
    "explanation": "Consolidate предоставляет единообразную функцию, совместимую с __express, для EJS. Её регистрация позволяет Express отрисовать index.ejs с переданными locals.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "Шаблон home.pug содержит p= site. Что показывает GET /?\n\n```\napp.set(\"view engine\", \"pug\");\napp.locals.site = \"Docs\";\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "\"Docs\" — слито из app.locals",
      "Пустой абзац",
      "500 из-за отсутствующей опции отрисовки",
      "Буквальный текст = site"
    ],
    "correctIndex": 0,
    "explanation": "Локальные переменные приложения по умолчанию сливаются в каждую отрисовку. Шаблон поэтому получает site равным Docs без участия обработчика.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views",
      "app"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "Шаблон содержит span= role. Приходит заголовок запроса x-role: editor. Что показывается?\n\n```\napp.use((req, res, next) => { res.locals.role = req.get(\"x-role\"); next(); });\napp.get(\"/\", (req, res) => res.render(\"badge\"));\n```",
    "options": [
      "Пусто, потому что мидлвары не умеют задавать locals",
      "\"editor\" — скопировано в res.locals до маршрута",
      "Сырая строка заголовка",
      "500, потому что role — не опция отрисовки"
    ],
    "correctIndex": 1,
    "explanation": "Мидлвар копирует заголовок в locals ответа до отрисовки обработчиком. Шаблон поэтому печатает editor.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "middleware",
      "views"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "Шаблон печатает title. Все три слоя задают разные значения. Что показывается?\n\n```\napp.locals.title = \"App\";\napp.use((req, res, next) => { res.locals.title = \"Response\"; next(); });\napp.get(\"/\", (req, res) => res.render(\"page\", { title: \"Render\" }));\n```",
    "options": [
      "\"App\" от нижнего слоя",
      "\"Response\", потому что мидлвар выполняется последним",
      "\"Render\" от явных опций отрисовки, выигравших слияние",
      "Все три склеены"
    ],
    "correctIndex": 2,
    "explanation": "Порядок слияния кладёт опции отрисовки поверх res.locals поверх app.locals. Явное значение Render поэтому выигрывает для title.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "Шаблон печатает theme. Мидлвар задаёт light, а опции отрисовки — dark. Что показывается?\n\n```\napp.use((req, res, next) => { res.locals.theme = \"light\"; next(); });\napp.get(\"/\", (req, res) => res.render(\"page\", { theme: \"dark\" }));\n```",
    "options": [
      "\"light\", потому что res.locals перекрывает опции отрисовки",
      "Пустое значение из-за конфликта",
      "Ошибка 500 дублирующегося local",
      "\"dark\", потому что опции отрисовки сливаются последними"
    ],
    "correctIndex": 3,
    "explanation": "Явные опции отрисовки сидят поверх стека слияния. Их значение theme заменяет значение из locals ответа для этой отрисовки.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "Приходят два последовательных запроса GET /count. Что показывает второй?\n\n```\napp.use((req, res, next) => { res.locals.n = (res.locals.n || 0) + 1; next(); });\napp.get(\"/count\", (req, res) => res.send(String(res.locals.n)));\n```",
    "options": [
      "\"1\", потому что res.locals пересоздаётся на запрос",
      "\"2\" — накапливается между запросами",
      "undefined на втором запросе",
      "500 от общих locals"
    ],
    "correctIndex": 0,
    "explanation": "Locals ответа не сохраняются между запросами. Мидлвар каждый раз стартует со свежего объекта, поэтому счётчик всегда вычисляет 1.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "middleware",
      "response"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "Первый GET /rename ставит site в New. Что следующий GET / показывает в шаблоне?\n\n```\napp.locals.site = \"Old\";\napp.get(\"/rename\", (req, res) => { app.locals.site = \"New\"; res.send(\"renamed\"); });\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "\"Old\" — заморожено при запуске",
      "\"New\", потому что app.locals — живой общий объект",
      "Пусто, потому что изменения ломают отрисовку",
      "403, потому что обработчики не могут писать в app.locals"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик изменяет общий объект app.locals, а поздние отрисовки сливают его текущее содержимое. Шаблон home поэтому показывает New.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "app",
      "views"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "Шаблон содержит p= shout(word). Что показывает GET /?\n\n```\napp.locals.shout = (s) => s.toUpperCase();\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"yell\", { word: \"hey\" }));\n```",
    "options": [
      "500, потому что функции не могут быть locals",
      "Буквальный исходный текст функции",
      "\"HEY\" от вызова помощника из app.locals",
      "Пустой абзац"
    ],
    "correctIndex": 2,
    "explanation": "Locals могут нести функции, и шаблоны получают их как любое значение. Вызов shout с hey даёт HEY в выводе.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views",
      "app"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "Шаблон печатает late. Что показывает GET /a при locals, заданных после маршрута?\n\n```\napp.get(\"/a\", (req, res) => res.render(\"page\"));\napp.use((req, res, next) => { res.locals.late = \"too late\"; next(); });\n```",
    "options": [
      "\"too late\", потому что порядок мидлваров гибок",
      "\"page\" как напечатанное имя шаблона",
      "Перенаправление на мидлвар",
      "Пусто или ошибка движка, потому что отрисовка уже произошла до мидлвара"
    ],
    "correctIndex": 3,
    "explanation": "Маршрут отрисовывает и завершает ответ прежде, чем поздний мидлвар сможет выполниться. Его поздний local поэтому никогда не доходит до этого шаблона.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "middleware",
      "views"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "Мидлвар ставит res.locals.theme в dark. Какое тело отправляет GET /api?\n\n```\napp.use((req, res, next) => { res.locals.theme = \"dark\"; next(); });\napp.get(\"/api\", (req, res) => res.send(\"plain\"));\n```",
    "options": [
      "Только \"plain\" — locals не влияют на текст res.send",
      "{\"theme\":\"dark\"} автоматически дописано",
      "Значение theme вместо plain",
      "500, потому что locals нужно представление"
    ],
    "correctIndex": 0,
    "explanation": "res.send обходит конвейер шаблонов, ради которого существуют locals. Тело ровно plain-строка, несмотря на сохранённый theme.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "response"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "Шаблон печатает theme и user. Опции отрисовки дают только user. Что ещё показывается?\n\n```\napp.use((req, res, next) => { res.locals.theme = \"dark\"; next(); });\napp.get(\"/\", (req, res) => res.render(\"page\", { user: \"Ada\" }));\n```",
    "options": [
      "Theme — ошибка, потому что опции отрисовки заменяют все locals",
      "\"dark\" — унаследовано из res.locals рядом с Ada из опций",
      "Только Ada, theme стёрт слиянием",
      "Слитая JSON-строка, напечатанная сырой"
    ],
    "correctIndex": 1,
    "explanation": "Слои сливаются, а не заменяют, поэтому locals ответа сохраняются под опциями отрисовки. Шаблон видит и тему dark, и пользователя Ada.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views",
      "middleware"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "Какой Cache-Control несёт GET /app.css при maxAge в один час?\n\n```\napp.use(express.static(\"public\", { maxAge: 3600000 }));\n```",
    "options": [
      "max-age=3600000 секунд",
      "Никакого Cache-Control",
      "max-age=3600 — преобразовано из миллисекунд",
      "max-age=60 для одной минуты"
    ],
    "correctIndex": 2,
    "explanation": "Опция — миллисекунды, а директива — секунды. Один час поэтому появляется как max-age=3600 в ответе.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files",
      "performance"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "Хешированный бандл app-9f2.js отдаётся с immutable-кэшированием через setHeaders. Что содержит его Cache-Control?\n\n```\napp.use(express.static(\"public\", { setHeaders: (res) => res.set(\"Cache-Control\", \"public, max-age=31536000, immutable\") }));\n```",
    "options": [
      "max-age=0, требующий повторной проверки",
      "no-store",
      "Только ETag и никакой директивы",
      "public, max-age=31536000, immutable"
    ],
    "correctIndex": 3,
    "explanation": "Перехватчик пишет задуманную долгоживущую immutable-политику для файлов с отпечатками. Клиенты могут держать этот кэшированный по URL бандл без повторной проверки.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "response"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "Повторный GET отправляет If-Modified-Since, равный Last-Modified файла. Какой статус возвращается?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "304 Not Modified без тела",
      "200 с полным файлом снова",
      "404, потому что условным заголовкам нужны маршруты",
      "412 Precondition Failed"
    ],
    "correctIndex": 0,
    "explanation": "Валидатор совпадает с сохранённым временем изменения, доказывая актуальность клиентской копии. Статика поэтому отвечает безтелесным 304.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "request",
      "performance"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "Пользовательский отчёт-ресурс получает приватное кэширование через setHeaders. Какая директива отправляется?\n\n```\napp.use(\"/reports\", express.static(\"private-reports\", { setHeaders: (res) => res.set(\"Cache-Control\", \"private, no-cache\") }));\n```",
    "options": [
      "public, max-age=31536000 для общих кэшей",
      "private, no-cache — хранение только в браузере с повторной проверкой",
      "immutable на год",
      "Никакой директивы, потому что отчёты динамичны"
    ],
    "correctIndex": 1,
    "explanation": "Перехватчик помечает ответ приватным и требующим перепроверки. Общие кэши не должны хранить этот пользовательский отчёт-ресурс для других.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "security",
      "performance"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "Что требует перепроверяющая политика ресурса no-cache при повторном использовании?\n\n```\napp.use(express.static(\"public\", { setHeaders: (res) => res.set(\"Cache-Control\", \"no-cache\") }));\n```",
    "options": [
      "Браузер немедленно удаляет сохранённую копию",
      "Отдачу копии вечно без проверок",
      "Условную проверку у источника, прежде чем сохранённая копия будет повторно использована",
      "Новое имя файла URL на каждый запрос"
    ],
    "correctIndex": 2,
    "explanation": "no-cache разрешает хранение, но требует перепроверки перед использованием. Валидаторы делают эту проверку дешёвой условным запросом.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "request"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "GET /.env приходит при проигнорированных точечных файлах и финальном маршруте 404. Что отвечает?\n\n```\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\napp.use((req, res) => res.status(404).send(\"not here\"));\n```",
    "options": [
      "Содержимое public/.env",
      "403 от настройки ignore",
      "Листинг каталога",
      "404 not here, потому что файл трактован как отсутствующий"
    ],
    "correctIndex": 3,
    "explanation": "ignore заставляет serve-static проваливаться для точечных файлов вместо их отдачи. Маршрут-ловушка поэтому отвечает своим 404.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files",
      "security"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "Клиент отправляет Accept-Encoding: gzip, а public/app.js.gz тоже существует. Что отправляет express.static?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "app.js как есть, потому что статика не ведёт переговоров о вариантах",
      "app.js.gz с Content-Encoding gzip автоматически",
      "406, потому что запрошен gzip",
      "Оба файла склеены"
    ],
    "correctIndex": 0,
    "explanation": "serve-static не выбирает варианты кодирования из соседних файлов. Обычный app.js отдаётся без кодирования, если слои сжатия не вмешаются.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "request"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "Медиаклиент отправляет Range: bytes=0-3 для статического текстового файла. Что возвращается?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "200 со всем файлом",
      "206 Partial Content с первыми четырьмя байтами и Content-Range",
      "416 всегда, потому что диапазонам нужны маршруты",
      "Перенаправление на URL файла"
    ],
    "correctIndex": 1,
    "explanation": "Отправка статических файлов нативно чтит запросы диапазонов. Клиент получает ответ 206, несущий только запрошенный срез байтов.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "streaming",
      "request"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "Что получает запрос HEAD для /app.css от статического мидлвара?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "404, потому что маршруты HEAD не зарегистрированы",
      "Полное тело CSS как GET",
      "Заголовки, включая длину, без байтов тела",
      "Перенаправление на представление GET"
    ],
    "correctIndex": 2,
    "explanation": "Статическая отдача отвечает на HEAD вычислением тех же заголовков, что и GET, подавляя байты полезной нагрузки. Клиенты могут дёшево зондировать размер и валидаторы.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files",
      "request"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "После развёртывания HTML ссылается на app-77.css вместо app-11.css. Что запрашивают долгосрочно кэширующие клиенты?\n\n```\n<link rel=\"stylesheet\" href=\"/app-11.css\">\n<!-- changes at deploy to -->\n<link rel=\"stylesheet\" href=\"/app-77.css\">\n```",
    "options": [
      "Устаревший app-11.css навечно, потому что кэши игнорируют HTML",
      "404, потому что хешированные URL мгновенно истекают",
      "Обе таблицы стилей разом",
      "Новый URL app-77.css без конфликтующей кэшированной копии"
    ],
    "correctIndex": 3,
    "explanation": "Смена имени файла меняет ключ кэша. Клиенты запрашивают новый хешированный URL свежим, а старые записи просто неиспользованными стареют наружу.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "deployment"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "Нисходящий мидлвар не приложил учётных данных. Что отправляет GET /private?\n\n```\nconst requireAuth = (req, res, next) => req.user ? next() : res.status(401).send(\"login required\");\napp.get(\"/private\", requireAuth, (req, res) => res.send(\"private data\"));\n```",
    "options": [
      "401 login required, и обработчик никогда не выполняется",
      "\"private data\" — сторожа выполняются после обработчиков",
      "403 forbidden",
      "Перенаправление с пустым телом"
    ],
    "correctIndex": 0,
    "explanation": "Сторож завершает неаутентифицированные запросы прежде, чем выполнится защищённый обработчик. Клиенты получают 401 login required вместо приватных данных.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "middleware",
      "security"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "Что печатает эта проверка после хеширования пароля?\n\n```\nimport bcrypt from \"bcrypt\";\nconst hash = await bcrypt.hash(\"correct horse\", 12);\nconsole.log(hash === \"correct horse\", hash.startsWith(\"$2\"));\n```",
    "options": [
      "true true — хеши эхом повторяют вход",
      "false true — не равен открытому тексту, с префиксом идентификатора bcrypt",
      "false false — у вывода bcrypt нет префикса",
      "Он выбрасывает, потому что hash только синхронен"
    ],
    "correctIndex": 1,
    "explanation": "Хеширование bcrypt даёт модульную crypt-строку, начинающуюся с $2, никогда не открытый текст. Равенство не проходит, а проверка префикса — проходит.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "Токен-кандидат имеет другую длину, чем секрет. Что должно делать это сравнение?\n\n```\nimport { timingSafeEqual } from \"node:crypto\";\napp.post(\"/check\", (req, res) => {\n  const ok = req.body.token.length === SECRET.length && timingSafeEqual(Buffer.from(req.body.token), Buffer.from(SECRET));\n  res.send(ok ? \"ok\" : \"no\");\n});\n```",
    "options": [
      "Выбрасывать, потому что timingSafeEqual принимает любую длину",
      "Отправлять ok, когда совпадают префиксы",
      "Отправлять no защитником длины перед сравнением за постоянное время",
      "Ронять воркера при несовпадении"
    ],
    "correctIndex": 2,
    "explanation": "timingSafeEqual требует буферы равной длины, поэтому защитник длины срабатывает первым коротким замыканием. Неравные кандидаты поэтому отвечают no без выбрасывания.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "Аутентифицированный редактор попадает на маршрут только для администраторов. Какой статус отправляется?\n\n```\nconst requireRole = (role) => (req, res, next) => !req.user ? res.status(401).send(\"login\") : req.user.role === role ? next() : res.status(403).send(\"forbidden\");\napp.get(\"/admin\", (req, res) => res.send(\"admin panel\"));\n```",
    "options": [
      "200 admin panel, потому что аутентификация означает авторизацию",
      "401 login, потому что проверки ролей — аутентификация",
      "Перенаправление на /admin",
      "403 forbidden — личность известна, но роли недостаточно"
    ],
    "correctIndex": 3,
    "explanation": "Пользователь аутентифицирован, но у него нет роли администратора. Авторизация поэтому останавливает запрос кодом 403 вместо запуска обработчика.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security",
      "middleware"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "Истёкший токен доступа приходит на эту проверку API. Что отвечает?\n\n```\napp.get(\"/data\", (req, res) => {\n  const user = verifyAccessToken(req.get(\"authorization\"));\n  if (!user) return res.status(401).send(\"token expired\");\n  res.send(\"data\");\n});\n```",
    "options": [
      "401 token expired, побуждающее поток обновления",
      "200 data, потому что истечение лишь рекомендательно",
      "403 forbidden для истёкших токенов",
      "500 от верификатора"
    ],
    "correctIndex": 0,
    "explanation": "Проверка отклоняет истёкшие токены, и обработчик сопоставляет это с кодом 401. Клиенты знают, что нужно обновлять, а не повторять тот же токен.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security",
      "request"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "Пароль прошёл, но второй фактор ещё ожидается. Что это отправляет?\n\n```\napp.post(\"/login\", (req, res) => {\n  req.session.mfaPending = true;\n  res.redirect(\"/verify-code\");\n});\n```",
    "options": [
      "Полностью аутентифицированную сессию немедленно",
      "Перенаправление на шаг ввода кода без завершения входа",
      "Защищённую домашнюю страницу",
      "500, потому что MFA нужен passport"
    ],
    "correctIndex": 1,
    "explanation": "Сессия записывает, что завершён только первый этап. Перенаправление на ввод кода держит защищённый доступ закрытым, пока второй фактор не проверится.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "sessions",
      "security"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "Обратный вызов поставщика создаёт req.user Ada. Что отправляет этот обработчик?\n\n```\napp.get(\"/auth/callback\", (req, res) => res.send(\"welcome \" + req.user.name));\n```",
    "options": [
      "Пустое welcome, потому что OAuth нужны пароли",
      "401, потому что обратные вызовы пропускают аутентификацию",
      "\"welcome Ada\" от заполненного поставщиком пользователя",
      "Цикл перенаправлений на обратный вызов"
    ],
    "correctIndex": 2,
    "explanation": "Делегированная аутентификация прикрепляет проверенный профиль поставщика к запросу. Обработчик обратного вызова может поприветствовать Ada по имени.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "passport",
      "security"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "Basic-учётные данные декодируются в неверный пароль по HTTPS. Что должен ответить этот код?\n\n```\napp.get(\"/basic\", (req, res) => {\n  const ok = checkBasic(req.get(\"authorization\"));\n  if (!ok) return res.status(401).set(\"WWW-Authenticate\", \"Basic\").send(\"auth required\");\n  res.send(\"inside\");\n});\n```",
    "options": [
      "200 inside для любых присланных учётных данных",
      "403, потому что Basic — это авторизация",
      "Перенаправление на HTTPS",
      "401 auth required с вызовом WWW-Authenticate"
    ],
    "correctIndex": 3,
    "explanation": "Неудачные учётные данные получают вызов 401, чтобы клиенты могли запросить заново. Обработчик никогда не доходит до защищённого ответа inside.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security",
      "response"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "Уже потреблённый токен сброса предъявляется снова. Что это отправляет?\n\n```\napp.post(\"/reset\", (req, res) => {\n  const used = consumeResetToken(req.body.token);\n  res.send(used ? \"password reset\" : \"invalid token\");\n});\n```",
    "options": [
      "\"invalid token\" — одноразовые токены умирают после потребления",
      "\"password reset\" снова — токены повторно используемы",
      "500 от двойного потребления",
      "Перенаправление на вход"
    ],
    "correctIndex": 0,
    "explanation": "Токены сброса — одноразовые учётные данные, поэтому потребление их обесценивает. Повтор того же токена поэтому не проходит проверку.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security",
      "sessions"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "Что происходит с идентификатором сессии в этом обработчике входа?\n\n```\napp.post(\"/login\", (req, res) => {\n  req.session.regenerate(() => { req.session.userId = 7; res.send(\"logged in\"); });\n});\n```",
    "options": [
      "Он остаётся зафиксированным от анонимного просмотра",
      "Он заново генерируется свежим перед сохранением userId, побеждая фиксацию",
      "Он удаляется и никогда не заменяется",
      "Он становится значением userId 7"
    ],
    "correctIndex": 1,
    "explanation": "Regenerate выдаёт новый идентификатор сессии на границе привилегий. Обработчик сохраняет userId только после существования этой свежей сессии.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "sessions",
      "security"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "Что должно выполниться до этого маршрута, чтобы существовал req.login?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\napp.use(passport.initialize());\napp.post(\"/login\", (req, res) => req.login({ id: 1 }, () => res.send(\"in\")));\n```",
    "options": [
      "Один лишь passport.session() — initialize необязателен",
      "Только express.json() — сессии не при делах",
      "passport.initialize(), который ставит req.login на запрос",
      "Ничего: req.login встроен в Express"
    ],
    "correctIndex": 2,
    "explanation": "initialize дополняет запросы методами Passport, включая login. При его регистрации выше обработчик может установить сессионный вход.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "middleware",
      "sessions"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "Браузер с сессией входа запрашивает /me. Что заполняет req.user здесь?\n\n```\napp.use(passport.initialize());\napp.use(passport.session());\napp.get(\"/me\", (req, res) => res.send(req.user ? req.user.name : \"anon\"));\n```",
    "options": [
      "Сам обработчик маршрута, запрашивая сессию",
      "Молча повторно запускаемая локальная стратегия",
      "express.json(), читающий cookie",
      "passport.session(), десериализующий сохранённый id в req.user"
    ],
    "correctIndex": 3,
    "explanation": "Мидлвар сессии разрешает сериализованный id, сохранённый при входе, обратно в объект пользователя. Обработчик поэтому читает восстановленное имя.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions",
      "request"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "Действительные локальные учётные данные приходят на этот маршрут. Что получает клиент?\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", { session: false }), (req, res) => res.send(\"token for \" + req.user.id));\n```",
    "options": [
      "Тело 200 с именем идентификатора аутентифицированного пользователя, без сессионного входа",
      "Перенаправление на страницу неудачи",
      "401, потому что session: false отключает аутентификацию",
      "Новый хеш пароля в ответе"
    ],
    "correctIndex": 0,
    "explanation": "session: false проверяет учётные данные только для этого запроса и пропускает req.user дальше. Обработчик отвечает напрямую, не устанавливая сессию входа.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "Неверный пароль, обратный вызов проверки done(null, false), перенаправление при неудаче не настроено. Что отвечает?\n\n```\napp.post(\"/login\", passport.authenticate(\"local\"));\n```",
    "options": [
      "307 автоматически на /login",
      "401 Unauthorized от обработки неудачи по умолчанию в Passport",
      "200 с пустым пользователем",
      "500 от ложного пользователя"
    ],
    "correctIndex": 1,
    "explanation": "Без опций перенаправления Passport сам завершает неудачи кодом 401. Ложный пользователь от verify запускает этот ответ по умолчанию.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication",
      "response"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "Что делает этот пользовательский обратный вызов при успехе?\n\n```\napp.post(\"/login\", (req, res, next) => {\n  passport.authenticate(\"local\", (err, user, info) => {\n    if (!user) return res.status(401).json({ error: info.message });\n    res.json({ id: user.id });\n  })(req, res, next);\n});\n```",
    "options": [
      "Не может осмотреть неудачи, потому что перенаправления обязательны",
      "Автоматически журналирует пользователя в сессию",
      "Возвращает id пользователя в формате JSON при успехе и сообщение 401 при неудаче",
      "Выбрасывает ошибку, потому что обратным вызовам нужны стратегии"
    ],
    "correctIndex": 2,
    "explanation": "Форма с обратным вызовом отдаёт контроль над каждым исходом коду приложения. Успех отправляет JSON с id, а неудача — собственную полезную нагрузку 401.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication",
      "json"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "Какое значение в итоге сохраняется в сессии при входе с этим сериализатором?\n\n```\npassport.serializeUser((user, done) => done(null, user.id));\n```",
    "options": [
      "Полный объект пользователя, включая хеш пароля",
      "Сырой пароль",
      "Ничего: сериализаторы только журналируют",
      "Только user.id как компактное сессионное значение"
    ],
    "correctIndex": 3,
    "explanation": "serializeUser выбирает, что сохраняется между запросами. Сохранение идентификатора держит сессии маленькими и не даёт чувствительным полям записи утекать в cookie или хранилища.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions",
      "security"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "После выполнения выхода что видит GET /me для req.user?\n\n```\napp.post(\"/logout\", (req, res) => req.logout(() => res.send(\"out\")));\napp.get(\"/me\", (req, res) => res.send(req.user ? \"in\" : \"anon\"));\n```",
    "options": [
      "\"anon\", потому что выход очистил состояние Passport из сессии",
      "Всё ещё \"in\", пока браузер не закроется",
      "500, потому что выход удаляет пользователей",
      "Сериализованный id, напечатанный напрямую"
    ],
    "correctIndex": 0,
    "explanation": "req.logout убирает данные входа Passport из сессии. passport.session() поэтому нечего восстанавливать на следующем запросе.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions",
      "authentication"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "Этот порядок регистрации используется на API. Что даёт действительный вход?\n\n```\napp.use(passport.initialize());\napp.post(\"/login\", passport.authenticate(\"local\", { session: false }), (req, res) => res.send(\"stateless ok\"));\n```",
    "options": [
      "Cookie сессии для последующих запросов",
      "200 stateless ok без создания сессии входа",
      "401, потому что один initialize не умеет аутентифицировать",
      "Перенаправление на /login"
    ],
    "correctIndex": 1,
    "explanation": "session: false подходит токеновым API: учётные данные проверяются на запрос, а состояние сессии не пишется. initialize всё равно предоставляет проводку запросов.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "Обратный вызов проверки не находит совпадающего пользователя и вызывает done(null, false, { message: \"bad creds\" }). Что может отправить пользовательский обратный вызов?\n\n```\n// inside custom authenticate callback:\nres.status(401).json({ error: info.message });\n```",
    "options": [
      "Ничего: info не несёт сообщения",
      "200 с ложным пользователем",
      "401 с {\"error\":\"bad creds\"} из объекта info",
      "Перенаправление, потому что info его принуждает"
    ],
    "correctIndex": 2,
    "explanation": "Третий аргумент verify становится info в пользовательских обратных вызовах. Обработчики могут показать его сообщение в собственном формате ошибки.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "OAuth-стратегия завершается и ставит req.user. Что отправляет этот маршрут?\n\n```\napp.get(\"/auth/google/callback\", passport.authenticate(\"google\", { session: false }), (req, res) => res.send(\"hello \" + req.user.displayName));\n```",
    "options": [
      "401, потому что OAuth нужен локальный пароль",
      "Access-токен поставщика в качестве тела",
      "Цикл перенаправлений обратно в Google",
      "Приветствие с displayName поставщика из req.user"
    ],
    "correctIndex": 3,
    "explanation": "Успешная OAuth-аутентификация заполняет req.user профилем поставщика. Обработчик приветствует пользователя этим displayName.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "При rolling: true и cookie на час что происходит с истечением на каждый активный ответ?\n\n```\napp.use(session({ secret: \"s\", rolling: true, cookie: { maxAge: 3600000 } }));\n```",
    "options": [
      "Каждый ответ перезапускает часовое окно от сейчас",
      "Истечение остаётся зафиксированным от первого входа",
      "Cookie становятся постоянными",
      "Сессии уничтожаются на каждый запрос"
    ],
    "correctIndex": 0,
    "explanation": "Rolling перевыпускает обратный отсчёт истечения на каждый ответ. Активные пользователи продолжают сдвигать срок вперёд, а простаивающие истекают.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "Чем отличается здесь первый ответ от настройки сессии по умолчанию?\n\n```\napp.use(session({ secret: \"s\", saveUninitialized: false }));\napp.get(\"/login\", (req, res) => { req.session.userId = 5; res.send(\"in\"); });\n```",
    "options": [
      "Cookie никогда не ставится вошедшим пользователям",
      "Cookie ставится сейчас, потому что изменение сессии делает её достойной сохранения",
      "Вход не проходит без saveUninitialized",
      "Идентификатор сессии печатается в теле"
    ],
    "correctIndex": 1,
    "explanation": "saveUninitialized: false только удерживает нетронутые сессии. Запись userId помечает сессию изменённой, поэтому Express её сохраняет и ставит cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "Два запроса от одного браузера попадают в этот счётчик. Что отправляет второй?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\napp.get(\"/n\", (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(req.sessionID.slice(0, 8) + \":\" + req.session.count); });\n```",
    "options": [
      "Новый случайный префикс и count 1 каждый раз",
      "Пустой префикс, потому что id меняются на запрос",
      "Тот же префикс id сессии с count 2",
      "500, потому что sessionID нужен магазин"
    ],
    "correctIndex": 2,
    "explanation": "Браузер возвращает cookie сессии, поэтому express-session загружает ту же запись. Префикс id повторяется, а увеличенный счётчик доходит до 2.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies",
      "request"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "После завершения этого destroy в том же запросе что такое req.session?\n\n```\napp.get(\"/out\", (req, res) => req.session.destroy(() => res.send(typeof req.session)));\n```",
    "options": [
      "Всё ещё старый объект со своими данными",
      "Пустой объект с тем же id",
      "Строковый туннель к хранилищу",
      "\"undefined\", потому что destroy убирает сессию из запроса"
    ],
    "correctIndex": 3,
    "explanation": "destroy удаляет запись хранилища и снимает req.session. К обратному вызову обработчик сообщает undefined для последующих чтений.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "request"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "За изменением следует перенаправление. Зачем этот код сначала вызывает save?\n\n```\napp.post(\"/theme\", (req, res) => {\n  req.session.theme = \"dark\";\n  req.session.save(() => res.redirect(\"/home\"));\n});\n```",
    "options": [
      "Он ждёт записи в хранилище, чтобы перенаправленный запрос надёжно прочитал dark",
      "save() шифрует значение темы",
      "Это декорация: перенаправления всё равно всегда гонятся",
      "save() заново генерирует идентификатор сессии"
    ],
    "correctIndex": 0,
    "explanation": "Цель перенаправления читает сессию сразу после навигации. Предварительное сохранение гарантирует, что хранилище держит dark до загрузки того последующего запроса.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "response",
      "async-handlers"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "Секреты ротировали в [\"newSecret\", \"oldSecret\"]. Что происходит с cookie, подписанной oldSecret?\n\n```\napp.use(session({ secret: [\"newSecret\", \"oldSecret\"], resave: false, saveUninitialized: false }));\n```",
    "options": [
      "Она отклоняется, и пользователь выходит",
      "Она всё ещё проверяется при ротации, а новые cookie подписываются newSecret",
      "Она автоматически переподписывается на стороне клиента",
      "На каждый ответ ставятся две cookie"
    ],
    "correctIndex": 1,
    "explanation": "Массивы секретов перебираются при проверке, включая поэтапную ротацию. Существующие сессии выживают, а обновлённые cookie переходят на новый секрет.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "security",
      "cookies"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "Браузер посещает по обычному HTTP сайт с этой защищённой cookie сессии. Что приходит на следующий запрос?\n\n```\napp.use(session({ secret: \"s\", cookie: { secure: true } }));\napp.get(\"/n\", (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(String(req.session.count)); });\n```",
    "options": [
      "Счётчик нормально растёт по HTTP",
      "Сервер автоматически понижает secure до обычного",
      "Защищённая cookie не отправляется по HTTP, поэтому каждый запрос стартует новую сессию с 1",
      "Express выбрасывает ошибку на небезопасных чтениях сессии"
    ],
    "correctIndex": 2,
    "explanation": "Браузеры отказываются отправлять защищённые cookie на http-источниках. Без возвращающегося идентификатора каждый визит создаёт свежую сессию, и счётчик перезапускается.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies",
      "security"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "Чего достигает touch() для этой редко изменяемой сессии?\n\n```\napp.use(session({ secret: \"s\", resave: false }));\napp.get(\"/ping\", (req, res) => { req.session.touch(); res.send(\"pong\"); });\n```",
    "options": [
      "Удаляет данные сессии",
      "Ротирует идентификатор сессии",
      "Безопасно выгоняет пользователя",
      "Обновляет истечение сохранённой сессии, не меняя её данных"
    ],
    "correctIndex": 3,
    "explanation": "touch повышает TTL хранилища для существующей записи. Данные остаются нетронутыми, а её серверное время жизни продлевается.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "Что отправляет и ставит первый визит к этому счётчику?\n\n```\napp.use(session({ secret: \"s\", saveUninitialized: false }));\napp.get(\"/n\", (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(String(req.session.count)); });\n```",
    "options": [
      "Тело 1 с cookie сессии, потому что сессия изменена",
      "Тело 0 без cookie из-за неинициализированности",
      "Тело undefined с cookie",
      "500, потому что count стартует с undefined"
    ],
    "correctIndex": 0,
    "explanation": "Присваивание count изменяет свежую сессию, поэтому она сохраняется несмотря на saveUninitialized: false. Ответ несёт и тело 1, и новую cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "Date, сохранённый в сессии, читается обратно на следующем запросе из сериализующего хранилища. Какой тип приходит?\n\n```\napp.get(\"/set\", (req, res) => { req.session.when = new Date(); res.send(\"stored\"); });\napp.get(\"/get\", (req, res) => res.send(typeof req.session.when));\n```",
    "options": [
      "\"object\" с целыми методами Date",
      "\"string\", потому что сериализация хранилища через JSON превращает Date в текст",
      "undefined, потому что Date хранить нельзя",
      "Автоматически числовая метка времени"
    ],
    "correctIndex": 1,
    "explanation": "Серверные хранилища сериализуют полезные нагрузки сессий, обычно как JSON. Экземпляры классов вроде Date оживают обычными строками, если не устроены пользовательские reviver-ы.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "json"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "Простой GET приходит от Origin https://a.example при cors() по умолчанию. Какой заголовок отвечает?\n\n```\napp.use(cors());\napp.get(\"/x\", (req, res) => res.send(\"x\"));\n```",
    "options": [
      "Никаких CORS-заголовков для простых запросов",
      "Отражённый Access-Control-Allow-Origin: https://a.example",
      "Access-Control-Allow-Origin: *",
      "Перенаправление предварительного запроса"
    ],
    "correctIndex": 2,
    "explanation": "Настройка по умолчанию разрешает любой источник подстановочным значением. Простые междоменные ответы GET поэтому несут Access-Control-Allow-Origin: *.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response",
      "request"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "Настроенные учётные данные с одним разрешённым источником отвечают на fetch с этого источника. Какие заголовки появляются?\n\n```\napp.use(cors({ origin: \"https://app.example\", credentials: true }));\n```",
    "options": [
      "Подстановочный источник плюс учётные данные, запрещённые браузерами",
      "Никаких CORS-заголовков, потому что учётные данные отключают CORS",
      "Только заголовок Vary",
      "Access-Control-Allow-Origin: https://app.example и Access-Control-Allow-Credentials: true"
    ],
    "correctIndex": 3,
    "explanation": "Режим с учётными данными требует конкретного источника, эхом возвращённого обратно. Пара заголовков позволяет браузеру открыть ответ скрипту с учётными данными.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "cookies",
      "security"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "Функция источника отклоняет https://evil.example ошибкой обратного вызова. Что видит браузер?\n\n```\nconst corsFn = cors({ origin: (origin, cb) => origin === \"https://ok.example\" ? cb(null, true) : cb(new Error(\"denied\")) });\napp.use(corsFn);\n```",
    "options": [
      "Путь ошибки без разрешения, поэтому браузер блокирует чтение",
      "Запасной Access-Control-Allow-Origin: *",
      "Эхо злого источника для отладки",
      "Всё равно успешный предварительный ответ 204"
    ],
    "correctIndex": 0,
    "explanation": "Ошибки обратного вызова пропускают заголовки разрешения и уходят в обработку ошибок. Без совпадающего allow-origin браузерный скрипт не может читать ответы.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "error-handling",
      "security"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "Предварительный запрос объявляет заголовок запроса X-Token при такой конфигурации. Что отвечает в allow-headers?\n\n```\napp.use(cors({ allowedHeaders: [\"Content-Type\", \"X-Token\"] }));\n```",
    "options": [
      "Только Content-Type — пользовательские заголовки никогда не разрешены",
      "Access-Control-Allow-Headers с перечислением Content-Type и X-Token",
      "Запрошенные заголовки эхом без разрешения",
      "Никакой обработки предварительных запросов вообще"
    ],
    "correctIndex": 1,
    "explanation": "Белый список allowedHeaders возвращается в разрешении предварительного запроса. Браузер затем может отправить X-Token в настоящем междоменном запросе.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request",
      "response"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "Предварительный запрос DELETE приходит при настроенных методах. Какое разрешение включает DELETE?\n\n```\napp.use(cors({ methods: [\"GET\", \"DELETE\"] }));\n```",
    "options": [
      "Разрешается только GET",
      "DELETE правилами предварительных запросов всегда отклоняется",
      "Access-Control-Allow-Methods включает GET и DELETE",
      "Методы читаются из обработчика маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Опция methods питает Access-Control-Allow-Methods в ответе предварительного запроса. DELETE поэтому проходит переговоры до отправки настоящего запроса.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request",
      "response"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "Какое время жизни кэша предварительного запроса применяется при maxAge 600?\n\n```\napp.use(cors({ maxAge: 600 }));\n```",
    "options": [
      "600 миллисекунд кэширования предварительного запроса",
      "Кэширование предварительных запросов невозможно",
      "Истечение cookie сессии в 600 секунд",
      "Access-Control-Max-Age: 600 секунд"
    ],
    "correctIndex": 3,
    "explanation": "Браузер кэширует это разрешение предварительного запроса на шестьсот секунд. Повторные вызовы внутри этого окна пропускают обращение OPTIONS.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "performance"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "Этот ответ ставит X-Request-Id. Что конфигурация должна добавить, чтобы JS браузера мог прочитать его междоменно?\n\n```\napp.use(cors({ exposedHeaders: [\"X-Request-Id\"] }));\napp.get(\"/x\", (req, res) => { res.set(\"X-Request-Id\", \"r1\"); res.send(\"x\"); });\n```",
    "options": [
      "Разрешение exposedHeaders уже присутствует, возвращая его в Access-Control-Expose-Headers",
      "Ничего: все заголовки читаемы междоменно",
      "Одни credentials: true открывают всё",
      "Перенаправление на same-origin копию"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательские заголовки ответа скрыты междоменно, если не открыты. Эта конфигурация записывает X-Request-Id в белый список, чтобы код fetch мог прочитать значение r1.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response",
      "request"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "Fetch с учётными данными использует конфигурацию источника-подстановки. Что происходит в браузере?\n\n```\napp.use(cors({ origin: \"*\", credentials: true }));\n```",
    "options": [
      "Учётные данные работают с подстановкой в современных браузерах",
      "Браузер отклоняет ответ для чтений с учётными данными, потому что подстановка там недопустима",
      "Express переписывает * в источник запроса",
      "Cookie срезаются на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Ответы с учётными данными должны называть конкретный источник, никогда не *. Браузеры поэтому блокируют скрипт от чтения этого подстановочного ответа с учётными данными.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "cookies",
      "security"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "CORS, отражающий источник, отвечает на запрос. Какое значение Vary защищает общие кэши?\n\n```\napp.use(cors({ origin: true, credentials: true }));\napp.get(\"/x\", (req, res) => res.send(\"x\"));\n```",
    "options": [
      "Vary не нужен для отражённых источников",
      "Вместо этого Vary: Cookie",
      "Vary: Origin, добавленный мидлваром cors",
      "Cache-Control private, принудительно выставленный cors"
    ],
    "correctIndex": 2,
    "explanation": "Отражение источников на запрос делает ответы специфичными для источника. cors добавляет Vary: Origin, чтобы кэши хранили каждый вариант отдельно.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "performance",
      "response"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "При preflightContinue: true кто отвечает на предварительный запрос OPTIONS?\n\n```\napp.use(cors({ preflightContinue: true }));\napp.options(\"*splat\", (req, res) => res.status(200).send(\"custom options\"));\n```",
    "options": [
      "Мидлвар cors завершает его кодом 204 в любом случае",
      "Express возвращает 404, потому что OPTIONS нельзя маршрутизировать",
      "Выполняется следующий обработчик GET",
      "Управление передаётся дальше, чтобы ответил пользовательский обработчик OPTIONS"
    ],
    "correctIndex": 3,
    "explanation": "preflightContinue останавливает cors от завершения предварительных запросов. Маршруты OPTIONS приложения затем могут формировать пользовательские ответы предварительных запросов.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "routing",
      "response"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "Какой заголовок несёт GET / при helmet() по умолчанию?\n\n```\napp.use(helmet());\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "Content-Security-Policy среди укрепляющих заголовков по умолчанию",
      "Только заголовок Server с версией Node",
      "Никаких заголовков, потому что helmet действует только при запуске",
      "Set-Cookie для сессии helmet"
    ],
    "correctIndex": 0,
    "explanation": "Helmet по умолчанию применяет свой набор, включая заголовок Content-Security-Policy. Каждый зарегистрированный после этого маршрут наследует эти умолчания.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "response"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "Что отправляет X-Frame-Options при frameguard: deny?\n\n```\napp.use(helmet({ frameguard: { action: \"deny\" } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "ALLOWALL",
      "DENY, отказывающий во встраивании везде",
      "SAMEORIGIN независимо от deny",
      "Никакого заголовка, потому что deny отключает проверки фреймов"
    ],
    "correctIndex": 1,
    "explanation": "Действие deny сопоставляется директиве DENY. Браузеры поэтому отказываются отрисовывать эту страницу внутри любого фрейма.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "response"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "Какое значение Strict-Transport-Security получается от этой конфигурации по HTTPS?\n\n```\napp.use(helmet({ hsts: { maxAge: 31536000, includeSubDomains: true } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "max-age=0, отключающий HSTS",
      "Только includeSubDomains без возраста",
      "max-age=31536000; includeSubDomains",
      "Перенаправления полностью заменяют заголовок"
    ],
    "correctIndex": 2,
    "explanation": "Числа и флаги становятся списком директив как есть. Браузеры прибивают HTTPS на год, включая поддомены.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "response"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "Какой Referrer-Policy отправляет эта настройка?\n\n```\napp.use(helmet({ referrerPolicy: { policy: \"no-referrer\" } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "unsafe-url, отправляющий полные рефереры",
      "Переопределение по умолчанию origin-when-cross-origin",
      "Никакого заголовка, потому что объект политики его отключает",
      "no-referrer, подавляющий раскрытие реферера"
    ],
    "correctIndex": 3,
    "explanation": "Настроенная политика выдаётся как есть. Навигации с этой страницы вообще не отправляют заголовок Referer.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "response"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "Чего не хватает у GET /, когда CSP явно отключена?\n\n```\napp.use(helmet({ contentSecurityPolicy: false }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "Только заголовка Content-Security-Policy, остальные остаются",
      "Все заголовки helmet удалены",
      "Остаётся только X-Frame-Options",
      "Подавляется тело ответа"
    ],
    "correctIndex": 0,
    "explanation": "Отключение одной защиты убирает только её заголовок. Остальные умолчания Helmet по-прежнему применяются к ответу.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "response"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "Какой заголовок политики opener ставит эта конфигурация?\n\n```\napp.use(helmet({ crossOriginOpenerPolicy: { policy: \"same-origin\" } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "Cross-Origin-Opener-Policy: unsafe-none",
      "Cross-Origin-Opener-Policy: same-origin",
      "Access-Control-Allow-Origin: *",
      "Никакого заголовка opener, потому что у Helmet нет COOP"
    ],
    "correctIndex": 1,
    "explanation": "Настроенное значение политики выдаётся как Cross-Origin-Opener-Policy. Дескрипторы междоменных opener для этой страницы поэтому разрываются.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "response"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "Что отправляет эта настройка dnsPrefetchControl?\n\n```\napp.use(helmet({ dnsPrefetchControl: { allow: false } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "X-DNS-Prefetch-Control: on",
      "Никакого заголовка, потому что false отключает Helmet",
      "X-DNS-Prefetch-Control: off",
      "Заголовок перенаправления DNS"
    ],
    "correctIndex": 2,
    "explanation": "allow: false переводится в значение off. Браузеры затем воздерживаются от спекулятивных DNS-поисков для ссылок страницы.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "response"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "Какой заголовок отсутствует, когда noSniff отключён?\n\n```\napp.use(helmet({ noSniff: false }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "Content-Type",
      "Content-Security-Policy всегда тоже исчезает",
      "Date",
      "X-Content-Type-Options"
    ],
    "correctIndex": 3,
    "explanation": "Установка noSniff в false убирает только заголовок nosniff. Защита от MIME-вынюхивания поэтому отсутствует, а остальные умолчания остаются.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "response"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "Страница несёт CSP script-src self и встроенный блок скрипта. Что происходит в браузере?\n\n```\napp.use(helmet({ contentSecurityPolicy: { directives: { scriptSrc: [\"'self'\"] } } }));\napp.get(\"/\", (req, res) => res.send(\"<script>alert(1)</script>\"));\n```",
    "options": [
      "Браузер блокирует встроенный скрипт по политике",
      "Встроенный скрипт выполняется, потому что разметке доверяют",
      "Express срезает теги script на стороне сервера",
      "Страницу заменяет ответ 500"
    ],
    "correctIndex": 0,
    "explanation": "script-src self запрещает встроенное исполнение без nonce или хеш-разрешения. Браузер отказывается выполнить встроенный блок.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "views"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "Маршрут выбрасывает после того, как helmet выполнился первым. Что с укрепляющими заголовками на ответе с ошибкой?\n\n```\napp.use(helmet());\napp.get(\"/boom\", () => { throw new Error(\"boom\"); });\n```",
    "options": [
      "Заголовки исчезают, потому что ошибки пропускают мидлвары",
      "Они уже поставлены helmet до маршрута, поэтому ответ с ошибкой их сохраняет",
      "Express заново генерирует все заголовки на ошибках",
      "Меняется только статус, отравляя остальное"
    ],
    "correctIndex": 1,
    "explanation": "Заголовки пишутся на ответ при прохождении мидлваров. Ошибка, дошедшая до поздних обработчиков, поэтому всё ещё несёт значения Helmet, поставленные раньше.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "error-handling"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "Третий запрос приходит внутри того же окна при max 2. Что отвечает?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2 });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "200 ok, окна лишь рекомендательны",
      "503 от исчерпания лимита",
      "429 Too Many Requests без запуска обработчика",
      "Перенаправление повторить позже"
    ],
    "correctIndex": 2,
    "explanation": "Первые два запроса потребляют корзину, поэтому третий отклоняется до обработчика. Клиенты видят ответ 429 по умолчанию.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "При skipFailedRequests три неудачных запроса следуют при max 2. Что происходит с третьим?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2, skipFailedRequests: true });\napp.get(\"/x\", limiter, (req, res) => res.status(500).send(\"broken\"));\n```",
    "options": [
      "429, потому что неудачи всегда считаются",
      "200 ok, потому что ограничитель пропустил его как успех",
      "Зависание на неподсчитанных запросах",
      "Обработчик всё равно выполняется и отправляет 500, квота неудачами не тронута"
    ],
    "correctIndex": 3,
    "explanation": "Ответы с ошибками исключены из подсчёта при этой опции. Третий запрос поэтому доходит до обработчика и снова возвращает его 500.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "error-handling"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "Квота исчерпана, и пользовательский обработчик выполняется. Что получает клиент?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 1, handler: (req, res) => res.status(429).json({ error: \"slow down\" }) });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "429 JSON {\"error\":\"slow down\"} от обработчика",
      "Обычный текст Too Many Requests",
      "200 ok с предупреждающим заголовком",
      "Перенаправление на /slow"
    ],
    "correctIndex": 0,
    "explanation": "Обработчик заменяет тело отклонения по умолчанию. Превысившие клиенты получают его JSON-форму со статусом 429.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response",
      "json"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "Два устройства разделяют пользователя 7, а корзина ключуется id пользователя. Что попадает под третий объединённый запрос?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2, keyGenerator: (req) => String(req.userId) });\n```",
    "options": [
      "Ничего: устройства получают отдельные бюджеты вопреки одному пользователю",
      "429 для аккаунта пользователя на обоих устройствах",
      "Свежая корзина, потому что IP различаются",
      "Ограничивается только второе устройство"
    ],
    "correctIndex": 1,
    "explanation": "Ключирование по id пользователя складывает все устройства в один бюджет. Третий объединённый запрос его превышает и отклоняется.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "authentication"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "Что несёт первый ответ для счётчика оставшегося бюджета?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 5, standardHeaders: true });\napp.get(\"/x\", limiter, (req, res) => res.send(res.get(\"RateLimit-Remaining\") || \"none\"));\n```",
    "options": [
      "\"none\", потому что заголовки приходят только на 429",
      "\"5\" — не тронуто до неудач",
      "\"4\" — один запрос потреблён из бюджета в пять",
      "Вместо этого сырая метка сброса"
    ],
    "correctIndex": 2,
    "explanation": "Стандартные заголовки ставятся при работе ограничителя, до обработчика. Потратив один из пяти, remaining читается как 4.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "Односекундное окно истекает между запросами. Что происходит с клиентом при max 1 после этого?\n\n```\nconst limiter = rateLimit({ windowMs: 1000, limit: 1 });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Всё ещё заблокирован до перезапуска",
      "Заблокирован на минуту откатом по умолчанию",
      "Лимит удваивается каждое окно",
      "Снова разрешён, потому что окно счётчика сбросилось"
    ],
    "correctIndex": 3,
    "explanation": "Фиксированные окна очищают счётчики по истечении. Прошла секунда — тот же клиент начинает свежий бюджет.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "Неудачные входы считаются при skipSuccessfulRequests. Что происходит на третьей плохой попытке при max 2?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2, skipSuccessfulRequests: true });\napp.post(\"/login\", limiter, (req, res) => res.status(401).send(\"bad credentials\"));\n```",
    "options": [
      "429, потому что две неудачные попытки потребили бюджет",
      "Снова 401, потому что успехи были пропущены",
      "200 ok после игнорирования неудач",
      "Cookie блокировки вместо статуса"
    ],
    "correctIndex": 0,
    "explanation": "Только успехи освобождены, поэтому каждая неудача 401 увеличивает счётчик. Третья попытка тормозится кодом 429 до проверок учётных данных.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "authentication"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "Что получает самый первый запрос при limit 0?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 0 });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "200 ok — ноль означает неограниченно",
      "429 немедленно — бюджет исчерпан с самого начала",
      "500 от проверки недопустимого лимита",
      "Перенаправление, потому что ноль отключает маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Лимит ноль не оставляет запаса в окне. Даже первый запрос отклоняется кодом 429.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "Более строгий ограничитель входа разрешает пять попыток на окно. Что отвечает на шестую?\n\n```\nconst loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: true });\napp.post(\"/login\", loginLimiter, (req, res) => res.send(\"trying\"));\n```",
    "options": [
      "Ещё одна проверка учётных данных с 200 trying",
      "Вызов captcha, вставленный ограничителем",
      "429 до запуска обработчика входа",
      "Замедленные ответы с задержками"
    ],
    "correctIndex": 2,
    "explanation": "Более строгие лимиты на маршрут плотно тормозят подбор учётных данных. Шестая попытка в окне никогда не доходит до логики входа.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "authentication",
      "security"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "Два экземпляра разделяют одно хранилище на Redis. Что второй экземпляр видит для потраченного клиента?\n\n```\nconst limiterA = rateLimit({ store: redisStore, windowMs: 60000, limit: 1 });\nconst limiterB = rateLimit({ store: redisStore, windowMs: 60000, limit: 1 });\n```",
    "options": [
      "Свежий бюджет, потому что процессы различаются",
      "Двойные лимиты из-за слияния заголовков",
      "Ошибка запуска из-за общих хранилищ",
      "Общий счётчик, поэтому клиент уже на своём лимите"
    ],
    "correctIndex": 3,
    "explanation": "Оба ограничителя читают и пишут один счётчик Redis. Бюджеты по всему парку поэтому держатся независимо от того, какой экземпляр получил запрос.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "deployment",
      "clustering"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "Обработчик строит SQL конкатенацией req.query.id. Какую атаку включает ввод \"1 OR 1=1\"?\n\n```\nconst sql = \"SELECT * FROM users WHERE id = \" + req.query.id;\ndb.query(sql);\n```",
    "options": [
      "SQL-инъекция меняет клаузу WHERE, чтобы выгрузить всех пользователей",
      "Никакую: конкатенация экранирует значения",
      "Только более медленный запрос",
      "Автоматическую параметризацию драйвером"
    ],
    "correctIndex": 0,
    "explanation": "Полезная нагрузка становится частью грамматики SQL вместо одного значения. Запросы, построенные строками, отдают атакующим контроль над логикой оператора.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "validation",
      "query"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "Шаблон — h1= name, а пользователь отправляет тег скрипта как name. Что отрисовывается?\n\n```\napp.get(\"/\", (req, res) => res.render(\"hello\", { name: req.query.name }));\n```",
    "options": [
      "Исполняемый элемент script на странице",
      "Скрипт, показанный экранированным инертным текстом автоэкранированием",
      "500 из-за угловых скобок в данных",
      "Сырой HTML, потому что render подразумевает доверие"
    ],
    "correctIndex": 1,
    "explanation": "Интерполяция в стиле Pug по умолчанию экранирует HTML-метасимволы. Отправленная разметка поэтому отображается текстом вместо исполнения.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "views",
      "template-engines"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "Что делает это перенаправления из белого списка с next=https://evil.example?\n\n```\napp.get(\"/go\", (req, res) => {\n  const next = req.query.next;\n  if (!next || !next.startsWith(\"/\") || next.startsWith(\"//\")) return res.status(400).send(\"bad next\");\n  res.redirect(next);\n});\n```",
    "options": [
      "Всё равно перенаправляет на злой источник",
      "Перенаправляет локально после срезания домена",
      "Отклоняет его кодом 400, потому что проходят только локальные пути",
      "Выбрасывает, потому что redirect нужны абсолютные URL"
    ],
    "correctIndex": 2,
    "explanation": "Проверки локального пути отклоняют абсолютные и протокол-относительные цели до перенаправления. Злой URL не проходит белый список и получает 400.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "response",
      "query"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "JSON-тело в 5 МБ отправлено разборщику с лимитом 10 kb. Что отвечает?\n\n```\napp.use(express.json({ limit: \"10kb\" }));\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"rejected\"));\n```",
    "options": [
      "200 in после молчаливого обрезания",
      "400 rejected из-за размера",
      "Маршрут выполняется с частичным объектом",
      "413 rejected от лимита разборщика"
    ],
    "correctIndex": 3,
    "explanation": "Байтовый лимит рано прерывает чрезмерные нагрузки ошибкой 413. Обработчик показывает этот статус вместо разбора неограниченного ввода.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "HTTP-запрос попадает в production-приложение за мидлваром перенаправления. Что отправляется?\n\n```\napp.use((req, res, next) => req.secure ? next() : res.redirect(301, \"https://\" + req.get(\"host\") + req.originalUrl));\n```",
    "options": [
      "301 на тот же URL по https",
      "Ответ по обычному HTTP",
      "500, потому что secure ложен",
      "Cookie, помечающая понижение"
    ],
    "correctIndex": 0,
    "explanation": "Небезопасные запросы отскакивают на TLS с сохранением пути и строки запроса. Дальше к обработчикам приложения идёт только защищённый трафик.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment",
      "request"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "Кросс-сайтовый поддельный POST приходит в приложение сессии с SameSite=Strict. Что видит обработчик?\n\n```\n// session cookie set with sameSite: \"strict\"\napp.post(\"/transfer\", (req, res) => res.send(req.session.userId ? \"moved\" : \"anonymous\"));\n```",
    "options": [
      "UserId жертвы, включая поддельный перевод",
      "Никакой cookie сессии, поэтому обработчик трактует его как анонимного",
      "Автоматически прикреплённый CSRF-токен",
      "403, сгенерированный ядром Express"
    ],
    "correctIndex": 1,
    "explanation": "Строгие cookie удерживаются при междоменных POST. Окружающая власть никогда не доходит до обработчика, поэтому поддельный перевод не может ездить на сессии.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "npm audit сообщает критическую рекомендацию в установленной зависимости. Каков безопасный ответ?\n\n```\n$ npm audit\n3 vulnerabilities (1 critical, 2 moderate)\n```",
    "options": [
      "Игнорировать рекомендации без сетевой открытости",
      "Удалить package-lock.json, чтобы их скрыть",
      "Исправить или обновить затронутые пакеты и заново провести аудит",
      "Перезапустить сервер, чтобы очистить рекомендации"
    ],
    "correctIndex": 2,
    "explanation": "Известный уязвимый код в production — исправляемый риск. Обновление помеченных пакетов убирает открытость, а не обходит перезапуском.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "Что делает этот параметризованный обработчик с id \"1 OR 1=1\"?\n\n```\napp.get(\"/user\", async (req, res) => {\n  const rows = await db.query(\"SELECT * FROM users WHERE id = ?\", [req.query.id]);\n  res.json(rows);\n});\n```",
    "options": [
      "Выполняет внедрённую клаузу OR, возвращая всех пользователей",
      "Выбрасывает синтаксическую ошибку у драйвера",
      "Экранирует удвоением кавычек автоматически",
      "Трактует всю строку как одно значение id, не совпадающее ни с одним пользователем"
    ],
    "correctIndex": 3,
    "explanation": "Драйвер привязывает значение отдельно от текста SQL. Зловредная строка может только сравниваться как данные, поэтому совпадений с ней нет строк.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "query",
      "validation"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "Этот обработчик эхом отдаёт сырой ввод строки запроса как HTML. Каков риск?\n\n```\napp.get(\"/hi\", (req, res) => res.send(\"<h1>Hello \" + req.query.name + \"</h1>\"));\n```",
    "options": [
      "Отражённый XSS: поддельное имя может внедрить исполняемый скрипт",
      "Никакого, потому что send экранирует строки",
      "Только большие ответы от длинных имён",
      "Автоматическая защита CSP от Express"
    ],
    "correctIndex": 0,
    "explanation": "Конкатенация неэкранированного ввода в HTML позволяет атакующим вырваться из заголовка. Жертвы по поддельной ссылке исполняют внедрённый скрипт в источнике.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "response",
      "query"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "Ответы рекламируют X-Powered-By: Express, потому что никто его не отключает. Какая информация утекает?\n\n```\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Секреты сессий",
      "Подсказки fingerprinting стека, которыми атакующие пользуются, целясь в известные изъяны",
      "Строки подключения к базе данных",
      "Пароли пользователей в заголовках"
    ],
    "correctIndex": 1,
    "explanation": "Баннер powered-by бесплатно называет стек. Его удаление — тривиальная гигиена, лишающая атакующих мгновенного fingerprinting.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "app",
      "response"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "Шаблон в подприложении печатает title. Родитель задал его после монтирования. Что показывается?\n\n```\nconst admin = express();\nadmin.set(\"view engine\", \"pug\");\nadmin.get(\"/\", (req, res) => res.render(\"dash\"));\napp.use(\"/admin\", admin);\napp.locals.title = \"ParentTitle\";\n```",
    "options": [
      "Пусто, потому что подприложения игнорируют locals родителя",
      "Ошибка запуска из-за поздних locals",
      "\"ParentTitle\" — унаследовано через связь настроек при монтировании",
      "Вместо этого буквальное имя приложения"
    ],
    "correctIndex": 2,
    "explanation": "Монтирование связывает поиск конфигурации подприложения с родителем. Значения, заданные на родителе после, видны отрисовке дочернего приложения.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "locals",
      "views"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "Что отправляет GET /admin/who из req.app?\n\n```\nconst admin = express();\nadmin.set(\"name\", \"admin-sub\");\napp.set(\"name\", \"parent\");\nadmin.get(\"/who\", (req, res) => res.send(req.app.get(\"name\")));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"parent\", потому что req.app всегда внешнее приложение",
      "undefined, потому что подприложения прячут настройки",
      "Путь монтирования /admin",
      "\"admin-sub\" — приложение, чей слой выполняется"
    ],
    "correctIndex": 3,
    "explanation": "Внутри маршрута подприложения req.app указывает на подприложение. Его собственная настройка name поэтому выигрывает у значения родителя.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "request",
      "app"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "Что журналируется, когда это подприложение монтируется?\n\n```\nadmin.on(\"mount\", (parent) => console.log(parent === app));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "true один раз, с переданным обработчику родительским приложением",
      "Ничего: события mount только для роутеров",
      "false на каждый запрос",
      "Ошибка, потому что on() нужен сервер"
    ],
    "correctIndex": 0,
    "explanation": "Монтирование испускает событие один раз на дочернем приложении со ссылкой на родителя. Строгое равенство с app поэтому журналирует true.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting",
      "app"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "GET /admin/unknown не совпадает ни с чем в подприложении. Что отвечает?\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(\"panel\"));\napp.use(\"/admin\", admin);\napp.use((req, res) => res.status(404).send(\"parent missing\"));\n```",
    "options": [
      "Встроенная страница 404 подприложения немедленно",
      "\"parent missing\" после провала через монтирование",
      "\"panel\" как ловушка всех путей",
      "Зависание, потому что fallthrough отключён"
    ],
    "correctIndex": 1,
    "explanation": "Несовпавшие запросы подприложения возвращают управление стеку родителя. Поздняя ловушка затем порождает свой ответ 404.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "Родительский журналирующий мидлвар зарегистрирован до монтирования. Какой заголовок несёт ответ подприложения?\n\n```\napp.use((req, res, next) => { res.set(\"X-Parent\", \"seen\"); next(); });\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(\"panel\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "Никакого заголовка — подприложения пропускают родительские мидлвары",
      "Только на ответах с провалом",
      "X-Parent: seen — поставлен до диспетчеризации внутрь",
      "Продублированный заголовок от обоих приложений"
    ],
    "correctIndex": 2,
    "explanation": "Ранний родительский мидлвар выполняется до того, как слой монтирования передаст управление подприложению. Его заголовок переживает в ответ подприложения.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "Мидлвар зарегистрирован после монтирования, а подприложение отвечает. Какого заголовка не хватает?\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(\"panel\"));\napp.use(\"/admin\", admin);\napp.use((req, res, next) => { res.set(\"X-Late\", \"no\"); next(); });\n```",
    "options": [
      "X-Late присутствует — порядок никогда не важен",
      "Появляются оба заголовка",
      "Запрос получает 404 на позднем мидлваре",
      "X-Late отсутствует, потому что ответ завершился внутри подприложения"
    ],
    "correctIndex": 3,
    "explanation": "Подприложение завершает ответ, не вызывая внешний next, поэтому поздние родительские слои никогда не выполняются. X-Late поэтому отсутствует в этом ответе.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "Два подприложения сидят в /admin и /shop. Что отвечает на GET /shop/cart?\n\n```\nconst shop = express();\nshop.get(\"/cart\", (req, res) => res.send(\"cart\")); app.use(\"/shop\", shop);\nconst admin = express();\nadmin.get(\"/cart\", (req, res) => res.send(\"admin cart\")); app.use(\"/admin\", admin);\n```",
    "options": [
      "\"cart\" — диспетчеризовано в подприложение shop по префиксу",
      "\"admin cart\" от первого зарегистрированного подприложения",
      "404, потому что монтироваться может только одно подприложение",
      "Слияние обеих корзин"
    ],
    "correctIndex": 0,
    "explanation": "Диспетчеризация по префиксу выбирает приложение shop для /shop/cart. Его относительный маршрут /cart затем обрабатывает срезанный остаток.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting",
      "routing"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "Подприложение смонтировано без пути. Что отправляет GET /home?\n\n```\nconst site = express();\nsite.get(\"/home\", (req, res) => res.send(\"home\"));\napp.use(site);\n```",
    "options": [
      "404, потому что подприложениям нужны префиксы",
      "\"home\" — смонтировано в корне с диспетчеризацией полных путей",
      "Перенаправление на /site/home",
      "Вместо этого корневой маршрут родителя"
    ],
    "correctIndex": 1,
    "explanation": "Монтирование без пути помещает подприложение в /, поэтому его маршруты видят полные пути запросов. /home поэтому совпадает напрямую.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "Подприложение локально переопределяет title. Что показывает его шаблон?\n\n```\nconst admin = express();\nadmin.locals.title = \"Admin\";\napp.locals.title = \"Parent\";\nadmin.set(\"view engine\", \"pug\");\nadmin.get(\"/\", (req, res) => res.render(\"dash\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"Parent\", потому что родители всегда перекрывают детей",
      "Пусто, потому что locals не могут переопределять",
      "\"Admin\" — собственные locals подприложения выигрывают локально",
      "Ошибка запуска из-за дублирующихся заголовков"
    ],
    "correctIndex": 2,
    "explanation": "Исполняющееся подприложение сливает собственный слой locals для своих отрисовок. Его значение Admin поэтому затеняет унаследованное умолчание родителя.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "locals",
      "views"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "Что отправляет GET /admin/panel/x изнутри подприложения?\n\n```\nconst admin = express();\nadmin.get(\"/panel/x\", (req, res) => res.send(req.baseUrl + \"|\" + req.path));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"/admin/panel/x|/admin/panel/x\"",
      "\"|/admin/panel/x\" без записи монтирования",
      "\"/panel/x|/admin\" наоборот",
      "\"/admin|/panel/x\" — префикс в baseUrl и остаток в path"
    ],
    "correctIndex": 3,
    "explanation": "Внутри подприложения baseUrl запоминает префикс монтирования, а path — срезанный остаток. Их соединение через вертикальную черту показывает /admin|/panel/x.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting",
      "request"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "Что журналирует мидлвар, смонтированный в /api, для GET /api ровно?\n\n```\napp.use(\"/api\", (req, res, next) => { console.log(JSON.stringify(req.url)); next(); });\napp.get(\"/api\", (req, res) => res.send(\"root\"));\n```",
    "options": [
      "\"/\" — срезанный остаток",
      "\"\" — пустая строка",
      "\"/api\" — несрезанный",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Удаление префикса /api с точного URL монтирования оставляет одиночный слэш. Журнал поэтому печатает кавыченный остаток-слэш.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware",
      "request"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "Смонтированный мидлвар вызывает next(), затем выполняется родительский маршрут. Какой путь видит маршрут?\n\n```\napp.use(\"/api\", (req, res, next) => next());\napp.get(\"/api/items\", (req, res) => res.send(req.url));\n```",
    "options": [
      "\"/items\" — всё ещё срезан вне монтирования",
      "\"/api/items\" — восстановлен после выхода из смонтированного слоя",
      "Только \"/api\"",
      "Пустой url"
    ],
    "correctIndex": 1,
    "explanation": "Срезание применяется только внутри смонтированного слоя. Родительские маршруты после совмещаются и снова наблюдают полный исходный путь.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "request",
      "middleware"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "Что отвечает на GET /apiary при монтировании в /api и ловушке?\n\n```\napp.use(\"/api\", (req, res) => res.send(\"api zone\"));\napp.use((req, res) => res.send(\"outside\"));\n```",
    "options": [
      "\"api zone\", потому что префиксы текстовые",
      "404 от сопоставителя монтирования",
      "\"outside\", потому что /apiary пересекает границу сегмента",
      "\"apiary\" эхом из пути"
    ],
    "correctIndex": 2,
    "explanation": "Сопоставление монтирования требует границы сегмента после префикса. /apiary — соседнее имя, поэтому управление проваливается к внешней ловушке.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "routing"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "Что отправляет GET /b/x при массивном монтировании?\n\n```\napp.use([\"/a\", \"/b\"], (req, res) => res.send(\"zone:\" + req.baseUrl));\n```",
    "options": [
      "404, потому что массивы не умеют монтировать мидлвары",
      "\"zone:/a\" всегда с использованием первой записи",
      "Ошибка для многопутёвых монтирований",
      "\"zone:/b\" — диспетчеризовано под вторым монтированием"
    ],
    "correctIndex": 3,
    "explanation": "Каждая запись массива регистрирует слой для своего префикса. Монтирование /b совпадает и записывает /b как baseUrl.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware",
      "request"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "Вложенные монтирования /api затем /v1 доходят до обработчика. Какой baseUrl и url он журналирует?\n\n```\nconst v1 = express.Router();\nv1.get(\"/x\", (req, res) => res.send(req.baseUrl + \"|\" + req.url));\nconst api = express.Router();\napi.use(\"/v1\", v1);\napp.use(\"/api\", api);\n```",
    "options": [
      "\"/api/v1|/x\" — накопленные префиксы и остаток",
      "\"/v1|/api/x\" — только внутреннее монтирование",
      "\"|/api/v1/x\" без baseUrl",
      "\"/api|/v1/x\" — только первое монтирование"
    ],
    "correctIndex": 0,
    "explanation": "Каждое монтирование дописывает к baseUrl, срезая собственный префикс из url. Внутренний обработчик поэтому видит /api/v1 и /x.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "router",
      "request"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "Маршрут /api выбрасывает, и существует обработчик ошибок, смонтированный по пути. Что отвечает?\n\n```\napp.get(\"/api/boom\", () => { throw new Error(\"api\"); });\napp.use(\"/api\", (err, req, res, next) => res.send(\"api handler\"));\napp.use((err, req, res, next) => res.send(\"global handler\"));\n```",
    "options": [
      "\"global handler\", потому что монтирования по пути пропускают ошибки",
      "\"api handler\" — ограничен поддеревом /api",
      "Встроенная страница ошибок",
      "404 not found"
    ],
    "correctIndex": 1,
    "explanation": "Ошибка возникает под монтированием /api, поэтому его ограниченный слой ошибок совпадает первым. Этот обработчик отправляет свой ответ api handler.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "Что отправляет GET /org/42/members при таком параметризованном монтировании?\n\n```\nconst child = express.Router({ mergeParams: true });\nchild.get(\"/members\", (req, res) => res.send(req.params.orgId));\napp.use(\"/org/:orgId\", child);\n```",
    "options": [
      "undefined, потому что монтирования не умеют захватывать",
      "404, потому что у дочернего маршрута нет id",
      "\"42\" — внесено внутрь mergeParams-ом",
      "Полная строка пути"
    ],
    "correctIndex": 2,
    "explanation": "Шаблон монтирования захватывает orgId, а mergeParams открывает родительские захваты дочернему роутеру. Обработчик поэтому отправляет 42.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "params",
      "router"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "Два монтирования разделяют /api, и первое вызывает next(). Что отправляется для GET /api/x?\n\n```\napp.use(\"/api\", (req, res, next) => next());\napp.use(\"/api\", (req, res) => res.send(\"second mount\"));\n```",
    "options": [
      "404, потому что дублирующиеся монтирования конфликтуют",
      "\"first mount\" из тела вызова next()",
      "Слитый ответ от обоих",
      "\"second mount\" — достигнуто провалом"
    ],
    "correctIndex": 3,
    "explanation": "Порядок регистрации запускает первое монтирование, которое делегирует дальше. Второй слой /api затем совпадает и отправляет свой ответ.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "Применяются настройки по умолчанию. Что отвечает на GET /api/x для монтирования /API?\n\n```\napp.use(\"/API\", (req, res) => res.send(\"zone\"));\napp.use((req, res) => res.send(\"outside\"));\n```",
    "options": [
      "\"zone\", потому что сопоставление по умолчанию игнорирует регистр",
      "\"outside\", потому что регистр монтирования должен совпадать",
      "301 на /API/x",
      "500 от несовпавшего слоя"
    ],
    "correctIndex": 0,
    "explanation": "Слои совпадают без учёта регистра, если настройка не включена. Запрос в нижнем регистре поэтому входит в монтирование в верхнем регистре.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "routing",
      "app"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "Монтирование объявлено с завершающим слэшем. Что отвечает на GET /api/x?\n\n```\napp.use(\"/api/\", (req, res) => res.send(\"zone:\" + req.url));\n```",
    "options": [
      "404, потому что завершающие слэши обесценивают монтирования",
      "\"zone:/x\" — трактовано как монтирование /api со срезанным остатком",
      "\"zone:/api/x\" — несрезано слэшем",
      "Перенаправление на /api/x"
    ],
    "correctIndex": 1,
    "explanation": "Завершающий слэш нормализуется для сопоставления монтирования во многом как обычный префикс. Запросы ниже /api диспетчеризуются внутрь с /x в качестве остатка.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware",
      "request"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "В Express 5 что отвечает, когда этот асинхронный обработчик маршрута отклоняется?\n\n```\napp.get(\"/down\", async (req, res) => { throw Object.assign(new Error(\"upstream down\"), { status: 503 }); });\napp.use((err, req, res, next) => res.status(err.status || 500).send(err.message));\n```",
    "options": [
      "Висящее соединение",
      "200 с пустым телом",
      "503 upstream down от обработчика ошибок",
      "404, потому что асинхронные маршруты пропускают сопоставление"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 захватывает отклонённый промис и пробрасывает его. Обработчик ошибок читает прикреплённые статус 503 и сообщение.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "В Express 4 асинхронный обработчик отклоняется без прикреплённого catch. Что происходит с запросом?\n\n```\napp.get(\"/x\", async (req, res) => { await Promise.reject(new Error(\"nope\")); });\n```",
    "options": [
      "Express 4 отправляет встроенную страницу ошибки 500",
      "Проброс Express 5 применяется задним числом",
      "Обработчик автоматически повторяется",
      "Никакого ответа Express не движет, оставляя необработанное отклонение"
    ],
    "correctIndex": 3,
    "explanation": "Express 4 никогда не наблюдает за возвращаемыми промисами, поэтому ничто не превращает это отклонение в ответ. Запрос зависает, пока Node сообщает о необработанном отклонении.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "Что отвечает, когда цепочный catch пробрасывает эту неудачу?\n\n```\napp.get(\"/feed\", (req, res, next) => {\n  loadFeed().then((data) => res.json(data)).catch(next);\n});\napp.use((err, req, res, next) => res.status(502).send(\"feed failed\"));\n```",
    "options": [
      "502 feed failed от обработчика ошибок",
      "200 с JSON undefined",
      "Висящий запрос, вечно ждущий loadFeed",
      "404, потому что then-цепочки пропускают маршруты"
    ],
    "correctIndex": 0,
    "explanation": "catch(next) передаёт причину отклонения в цепочку ошибок. Обработчик поэтому отвечает 502 feed failed.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "Ожидаемый вызов базы данных отклоняется внутри этого осознанного catch. Что отправляется?\n\n```\napp.get(\"/items\", async (req, res) => {\n  try { res.json(await db.all()); }\n  catch { res.status(503).send(\"db unavailable\"); }\n});\n```",
    "options": [
      "Страница проброса отклонения Express 5",
      "503 db unavailable — обработано локально",
      "200 с пустым списком",
      "Падение от неперехваченного await"
    ],
    "correctIndex": 1,
    "explanation": "Локальный catch перехватывает отклонение прежде, чем проброс Express заработает. Обработчик осознанно отвечает 503 db unavailable.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "Promise.all отклоняется из-за неудачи второго загрузчика. Что отправляет Express 5?\n\n```\napp.get(\"/both\", async (req, res) => {\n  const [a, b] = await Promise.all([loadA(), Promise.reject(new Error(\"b failed\"))]);\n  res.json({ a, b });\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "200 только с загруженным a",
      "Частичный JSON-ответ",
      "500 b failed — проброшено из отклонённого Promise.all",
      "404, потому что один загрузчик пропустил"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all отклоняется причиной неудачи, а await её выбрасывает. Express 5 пробрасывает это отклонение обработчику ошибок.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "Await успешно разрешается в этом обработчике Express 5. Что отправляется?\n\n```\napp.get(\"/slow\", async (req, res) => { const v = await pause(10).then(() => 42); res.send(String(v)); });\n```",
    "options": [
      "Немедленный пустой 200 до await",
      "500, потому что асинхронные обработчики не умеют отправлять",
      "next() проваливается к 404",
      "\"42\" после разрешения ожидаемого значения"
    ],
    "correctIndex": 3,
    "explanation": "Ожидание ставит на паузу только логику обработчика, а не жизненный цикл ответа. Когда значение разрешится, обработчик отправляет 42 обычным образом.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "response"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "Обычный выброс внутри этой асинхронной функции во что превращается в Express 5?\n\n```\napp.get(\"/t\", async (req, res) => { throw new Error(\"async throw\"); });\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "Отклонённый промис, проброшенный обработчику ошибок, отправляющему async throw",
      "Синхронное падение при запуске",
      "Проглоченная ошибка с висящим запросом",
      "404 для выбрасывающего маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Выбрасывание внутри асинхронной функции отклоняет её промис. Express 5 наблюдает это отклонение, и обработчик ошибок отправляет сообщение.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "Catch явно пробрасывает сопоставленную ошибку. Что отвечает?\n\n```\napp.get(\"/pay\", async (req, res, next) => {\n  try { await charge(); res.send(\"charged\"); }\n  catch (e) { next(Object.assign(new Error(\"payment failed\"), { status: 402 })); }\n});\napp.use((err, req, res, next) => res.status(err.status || 500).send(err.message));\n```",
    "options": [
      "200 charged вопреки неудаче",
      "402 payment failed от сопоставленного обработчика ошибок",
      "500 от сырого charge-ошибки",
      "Зависание, потому что next пришёл из catch"
    ],
    "correctIndex": 1,
    "explanation": "Catch превращает неудачу в доменную ошибку со статусом 402. next(err) доставляет её обработчику, который отправляет этот код и сообщение.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "Второй последовательный await выбрасывает. Что отвечает в Express 5?\n\n```\napp.get(\"/seq\", async (req, res) => {\n  const a = await stepOne();\n  const b = await stepTwo(a);\n  res.send(b);\n});\napp.use((err, req, res, next) => res.status(500).send(\"step failed\"));\n```",
    "options": [
      "Результат первого шага отправлен всё равно",
      "200 с пустым телом",
      "500 step failed от проброшенного отклонения",
      "Перенаправление, потому что await перезапускают маршрутизацию"
    ],
    "correctIndex": 2,
    "explanation": "Выброс на любом await отклоняет промис обработчика в той точке. Express 5 его пробрасывает, поэтому обработчик ошибок отправляет step failed.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "Строки разрешаются из ожидаемого запроса. Какое тело отправляет GET /rows?\n\n```\napp.get(\"/rows\", async (req, res) => { const rows = await db.query(\"SELECT 1\"); res.json(rows); });\n```",
    "options": [
      "Ожидающий промис, сериализованный как {}",
      "500, потому что JSON нужны обратные вызовы",
      "Эхом возвращённая строка запроса",
      "Разрешённые строки в формате JSON"
    ],
    "correctIndex": 3,
    "explanation": "Await даёт настоящее значение строк до запуска res.json. Ответ поэтому несёт результат запроса, сериализованный в JSON.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "response",
      "json"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "Файл note.txt содержит head. Какое тело отправляет GET /f?\n\n```\napp.get(\"/f\", (req, res) => {\n  fs.createReadStream(\"note.txt\").pipe(res, { end: false });\n  res.end(\"-tail\");\n});\n```",
    "options": [
      "\"head-tail\" с дописанным вручную завершением после потока",
      "Только \"head\", потому что pipe завершил ответ",
      "Пустое тело",
      "Ошибка записи после завершения"
    ],
    "correctIndex": 0,
    "explanation": "end: false держит ответ открытым после дренажа файла. Последующий res.end дописывает -tail, давая head-tail.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "Какое тело собирается из этих записей?\n\n```\napp.get(\"/w\", (req, res) => { res.write(\"one-\"); res.write(\"two\"); res.end(); });\n```",
    "options": [
      "\"two\" — сохраняется только последняя запись",
      "\"one-two\" — склеенные чанковые полезные нагрузки",
      "Массив, напечатанный как one-,two",
      "500, потому что write нужен pipe"
    ],
    "correctIndex": 1,
    "explanation": "Каждая запись дописывает чанк в исходящий поток по порядку. Клиент получает one-two как полное тело.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "Запись происходит после end внутри этого обработчика. Что проявляется?\n\n```\napp.get(\"/late\", (req, res) => { res.end(\"done\"); res.write(\"late\"); });\napp.use((err, req, res, next) => console.log(err.code));\n```",
    "options": [
      "\"donelate\" как одно тело",
      "Второй ответ 200",
      "ERR_STREAM_WRITE_AFTER_END — журналируется из завершённого записываемого потока",
      "Ничего: поздние записи молча отбрасываются"
    ],
    "correctIndex": 2,
    "explanation": "Записываемый поток уже завершён, когда делается поздняя запись. Node синхронно поднимает ошибку потока записи после завершения в обработку.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response",
      "error-handling"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "flushHeaders выполняется до задержанной записи. Что клиент наблюдает первым?\n\n```\napp.get(\"/events\", async (req, res) => {\n  res.flushHeaders();\n  await pause(50);\n  res.write(\"data: ready\\n\\n\");\n  res.end();\n});\n```",
    "options": [
      "Заголовки только после записи тела через 50 мс",
      "Тайм-аут, потому что заголовкам нужно тело",
      "Ошибки чанковой кодировки",
      "Статус и заголовки немедленно, затем кадр данных"
    ],
    "correctIndex": 3,
    "explanation": "flushHeaders фиксирует блок заголовков до существования любого тела. Клиенты сразу устанавливают поток и получают кадр через 50 мс.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "EventSource подключается к этой конечной точке. Какие данные сообщения приходят?\n\n```\napp.get(\"/sse\", (req, res) => {\n  res.set(\"Content-Type\", \"text/event-stream\");\n  res.write(\"data: hello\\n\\n\");\n});\n```",
    "options": [
      "Событие сообщения с данными hello",
      "Ничего, потому что res.write не хватает JSON",
      "Кадр ошибки HTTP",
      "Буквальный текст data: hello как HTML страницы"
    ],
    "correctIndex": 0,
    "explanation": "Поле data плюс пустая строка — один кадр SSE. EventSource поэтому диспетчеризует сообщение, чьи данные — hello.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response",
      "request"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "В каком порядке печатаются эти строки журнала при обратном давлении?\n\n```\napp.get(\"/bp\", (req, res) => {\n  if (!res.write(\"chunk\")) res.once(\"drain\", () => { console.log(\"drained\"); res.end(); });\n  console.log(\"after write\");\n});\n```",
    "options": [
      "drained всегда до after write",
      "after write первым, drained только когда буфер опустошится",
      "Ни одной строки, потому что запись неудалась",
      "Ошибка вместо обработки drain"
    ],
    "correctIndex": 1,
    "explanation": "Синхронный журнал выполняется сразу после возврата write значения false. Слушатель drain срабатывает позже, когда место в сокете восстановится.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "Клиент отключается посреди потока. Чего достигает эта очистка?\n\n```\nconst src = fs.createReadStream(\"big.bin\");\nreq.on(\"close\", () => src.destroy());\nsrc.pipe(res);\n```",
    "options": [
      "Пытается вечно писать в мёртвый сокет",
      "Автоматически перезапускает загрузку",
      "Уничтожает файловый поток, останавливая бесполезные чтения диска",
      "Превращает ответ в перенаправление"
    ],
    "correctIndex": 2,
    "explanation": "Слушатель close сносит производителя, когда потребитель исчезает. Чтение файла останавливается вместо сжигания ресурсов на мёртвом ответе.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "error-handling",
      "performance"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "Источник ошибается до отправки байтов, а обработчик его слушает. Что отвечает?\n\n```\napp.get(\"/f\", (req, res) => {\n  const s = makeFailingStream();\n  s.on(\"error\", () => res.status(500).send(\"stream failed\"));\n  s.pipe(res);\n});\n```",
    "options": [
      "200 с пустым телом",
      "Зависание, потому что pipe прячет ошибки",
      "404 от провала статики",
      "500 stream failed от слушателя ошибки источника"
    ],
    "correctIndex": 3,
    "explanation": "pipe не пробрасывает ошибки источника, поэтому явный слушатель важен. Не записав байтов, он всё ещё может чисто ответить 500.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "error-handling",
      "response"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "Две записи уходят без заданного Content-Length. Что клиент пересобирает?\n\n```\napp.get(\"/c\", (req, res) => { res.write(\"ab\"); res.end(\"cd\"); });\n```",
    "options": [
      "\"abcd\" из декодирования чанковой передачи",
      "\"ab\" в качестве обрезанного тела",
      "Обрамление JSON {\"0\":\"ab\"}",
      "Ошибка, потому что длина обязательна"
    ],
    "correctIndex": 0,
    "explanation": "Ответы неизвестной длины используют чанковую кодировку. Клиент прозрачно соединяет ab и cd в abcd.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "Преобразователь приводит протянутые чанки к верхнему регистру. Какое тело отправляет GET /up для входа a затем b?\n\n```\nimport { Transform } from \"node:stream\";\nconst up = new Transform({ transform(c, e, cb) { cb(null, c.toString().toUpperCase()); } });\napp.get(\"/up\", (req, res) => Readable.from([\"a\", \"b\"]).pipe(up).pipe(res));\n```",
    "options": [
      "\"ab\" без изменений преобразователями",
      "\"AB\" после того, как поток-преобразователь привёл каждый чанк к верхнему регистру",
      "Только \"A\" от первого чанка",
      "500, потому что цепочки pipe недопустимы"
    ],
    "correctIndex": 1,
    "explanation": "Потоки компонуются протяжкой через преобразователь в res. Каждый чанк приводится к верхнему регистру перед доставкой, давая AB.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "Прямой пир — прокси, а X-Forwarded-For перечисляет 203.0.113.9, 10.0.0.1. При trust proxy 2 что такое req.ip?\n\n```\napp.set(\"trust proxy\", 2);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "10.0.0.1 — доверен только ближайший переход",
      "Адрес сокета прямого пира",
      "203.0.113.9 — оба переданных перехода доверены наружу к клиенту",
      "Пустое значение, потому что 2 превышает цепочку"
    ],
    "correctIndex": 2,
    "explanation": "Доверие двум переходам проходит обе переданные записи к исходному клиенту. req.ip поэтому разрешается в 203.0.113.9.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request",
      "app"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "Пользовательское доверие принимает только 10.0.0.5 как прямого пира. Другой пир отправляет X-Forwarded-For. Что такое req.ip?\n\n```\napp.set(\"trust proxy\", (addr) => addr === \"10.0.0.5\");\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "Всё равно адрес переданного клиента",
      "undefined",
      "Значение X-Forwarded-Host",
      "Адрес прямого пира, потому что переход недоверен"
    ],
    "correctIndex": 3,
    "explanation": "Функция отклоняет этого пира, поэтому переданные данные игнорируются. req.ip откатывается к фактическому адресу сокетного пира.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request",
      "security"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "За одним доверенным HTTPS-прокси что это отправляет?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/p\", (req, res) => res.send(req.protocol + \":\" + req.secure));\n```",
    "options": [
      "\"https:true\" из X-Forwarded-Proto",
      "\"http:false\" из локального сокета",
      "\"https:false\" — смешанное из заголовков и сокета",
      "500, потому что protocol нужен локальный TLS"
    ],
    "correctIndex": 0,
    "explanation": "Один доверенный переход делает переданный proto авторитетным. И протокол, и secure поэтому описывают внешний HTTPS-запрос.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "Прокси не ставит X-Forwarded-For. Что сообщает req.ip при включённом trust proxy?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "Конечный адрес пользователя, угаданный из cookie",
      "Сокетный пир прокси — 10.0.0.1 в этом развёртывании",
      "Пустая строка",
      "Имя хоста сервера"
    ],
    "correctIndex": 1,
    "explanation": "Доверие не может выдумывать отсутствующие заголовки. Без переданной цепочки прямой пир-прокси — единственный адрес клиента, который есть у Express.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "Прямой интернет-клиент подделывает X-Forwarded-For 198.51.100.7, и trust proxy равен true. Что такое req.ip?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "Настоящий сокетный пир, подделка предотвращена",
      "Последний прокси в цепочке, доказанный TLS",
      "198.51.100.7 — подделанное значение, которому верит поголовное доверие",
      "undefined, потому что прямые клиенты не могут его задать"
    ],
    "correctIndex": 2,
    "explanation": "Поголовное доверие дословно принимает клиентские переданные заголовки. Именно поэтому прямая открытость с true позволяет клиентам подделывать видимый адрес.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request",
      "security"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "Доверенный прокси передаёт два адреса. Что даёт соединение req.ips?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ips\", (req, res) => res.send(req.ips.join(\",\")));\n```",
    "options": [
      "Только req.ip, повторённый дважды",
      "Сокетные пиры, включая сервер Express",
      "Отсортированный по алфавиту список",
      "Переданная цепочка от ближайшего, как отправлена прокси"
    ],
    "correctIndex": 3,
    "explanation": "req.ips открывает разобранную переданную цепочку в порядке прокси. Её соединение воспроизводит переходы, ближайший к приложению — первым.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "Функция доверия журналирует свой аргумент addr. Что она получает для первого перехода?\n\n```\napp.set(\"trust proxy\", (addr, hop) => { console.log(addr, hop); return hop === 0; });\n```",
    "options": [
      "Адрес прямого сокетного пира на переходе 0",
      "Значение заголовка Host",
      "Исходного клиента из крайней левой записи XFF",
      "Адрес прослушивания сервера"
    ],
    "correctIndex": 0,
    "explanation": "Оценка стартует с сокетного пира и идёт наружу. Переход ноль — поэтому адрес прямого соединения, по которому функция решает.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request",
      "app"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "Внешний https-URL строится за доверенным завершающим прокси. Какая схема появляется?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/link\", (req, res) => res.send(req.protocol + \"://\" + req.get(\"host\") + \"/done\"));\n```",
    "options": [
      "http из сокета прокси-к-приложению",
      "https из переданного proto",
      "ftp, потому что прокси завершает глаголы HTTP",
      "Пустая схема перед двоеточием"
    ],
    "correctIndex": 1,
    "explanation": "Доверенный переданный proto движет req.protocol, хотя локальный переход обычный. Сгенерированные ссылки поэтому используют публичную https-схему.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request",
      "response"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "Что сообщает сокетный пир, пока req.ip показывает клиента за доверенным прокси?\n\n```\napp.get(\"/both\", (req, res) => res.send(req.socket.remoteAddress + \"/\" + req.ip));\n```",
    "options": [
      "Клиент по обе стороны слэша",
      "Сначала адрес сервера, затем прокси",
      "Сначала пир-прокси, затем переданный клиент",
      "Оба undefined за прокси"
    ],
    "correctIndex": 2,
    "explanation": "Сокет всегда называет подключившегося, а req.ip применяет доверие, показывая клиента. Пара поэтому читается как прокси/клиент.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "X-Forwarded-For приходит с пробелами: \" 203.0.113.9 , 10.0.0.1 \". При полном доверии что такое req.ip?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "\" 203.0.113.9 \" с сохранёнными пробелами",
      "10.0.0.1, потому что пробелы обращают доверие",
      "undefined, потому что заголовок некорректен",
      "\"203.0.113.9\" — обрезанное с начала цепочки"
    ],
    "correctIndex": 3,
    "explanation": "Разбор переданных значений срезает пробелы вокруг записей, разделённых запятыми. Адрес клиента поэтому чисто возникает как 203.0.113.9.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "Какая ветка запускает приложение в этой точке входа кластера?\n\n```\nimport cluster from \"node:cluster\";\nif (cluster.isPrimary) { cluster.fork(); } else { startServer(); }\n```",
    "options": [
      "Воркеры выполняют startServer, primary только форкает",
      "Обе ветки запускают сервер в каждом процессе",
      "Primary обслуживает запросы, пока воркеры форкают",
      "Ничего не выполняется, потому что cluster нужен PM2"
    ],
    "correctIndex": 0,
    "explanation": "Primary исключительно форкает детей, а каждый воркер идёт в ветку else. startServer поэтому выполняется только внутри воркеров.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "Машина сообщает 4 CPU. Сколько воркеров создаёт этот цикл форков?\n\n```\nimport os from \"node:os\";\nfor (let i = 0; i < os.cpus().length; i++) cluster.fork();\n```",
    "options": [
      "Один воркер всего",
      "Четыре воркера — по одному на сообщённое CPU",
      "Восемь воркеров по границам цикла",
      "Никаких воркеров, потому что cpus нужны флаги"
    ],
    "correctIndex": 1,
    "explanation": "Граница цикла — число CPU, сообщённое ОС. При отчёте о 4 ядрах он форкает четыре процесса воркеров.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "Счётчик в памяти растёт на запрос у воркеров кластера без привязки. Что ненадёжно?\n\n```\nlet count = 0;\napp.get(\"/n\", (req, res) => res.send(String(++count)));\n```",
    "options": [
      "Счётчик монотонно растёт по всем запросам",
      "Express выбрасывает ошибку на общих числах",
      "Последующие ответы могут повторять малые числа, потому что отдельные воркеры держат отдельные счётчики",
      "Primary автоматически сливает счётчики"
    ],
    "correctIndex": 2,
    "explanation": "Каждый воркер владеет собственной переменной count, а ядро может отдать последовательные запросы разным воркерам. Монотонные итоги требуют общего хранилища.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "Воркер отправляет IPC-сообщение ready после прослушивания. Что журналирует primary?\n\n```\n// worker: process.send({ ready: true });\n// primary:\ncluster.on(\"message\", (worker, msg) => console.log(\"worker\", worker.id, msg.ready));\n```",
    "options": [
      "Ничего: IPC нужен HTTP",
      "Ошибку форка, потому что send только для воркеров",
      "Путь запроса последнего клиента",
      "Id воркера и true из его ready-сообщения"
    ],
    "correctIndex": 3,
    "explanation": "process.send доставляет объект по IPC-каналу слушателю сообщений primary. Журнал печатает id воркера с готовой true.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "Воркеры оба слушают порт 3000. Что могут показать повторные ответы GET /pid?\n\n```\napp.get(\"/pid\", (req, res) => res.send(String(process.pid)));\n```",
    "options": [
      "Разные pid воркеров со временем, пока ядро распределяет соединения",
      "Всегда pid primary",
      "409, потому что привязываться может только один pid",
      "Пустые тела от общих сокетов"
    ],
    "correctIndex": 0,
    "explanation": "Все воркеры принимают с общего сокета, поэтому последовательные соединения могут попадать в разные процессы. Pid поэтому меняется между id воркеров.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "Что запускает pm2 start app.js -i 4?\n\n```\n$ pm2 start app.js -i 4\n```",
    "options": [
      "Один процесс с четырьмя наблюдателями",
      "Четыре кластерных экземпляра app.js",
      "Четыре последовательных перезапуска затем выход",
      "Тестовый запуск с четырьмя наборами"
    ],
    "correctIndex": 1,
    "explanation": "Флаг -i задаёт число экземпляров в кластерном режиме. PM2 поэтому форкает четыре наблюдаемые копии скрипта точки входа Express.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "Воркер завершается с кодом 1. Что делает этот обработчик primary?\n\n```\ncluster.on(\"exit\", (worker, code) => { if (code !== 0) cluster.fork(); });\n```",
    "options": [
      "Игнорирует его и сужает мощность",
      "Перезапускает таблицы маршрутизации Express",
      "Форкает воркера-замену для упавшей мощности",
      "Немедленно завершает primary"
    ],
    "correctIndex": 2,
    "explanation": "Ненулевые завершения сигнализируют падения, достойные замены. Обработчик форкает свежего воркера, чтобы восстановить размер парка.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "Сессии живут в Redis, общем для всех воркеров. Что делает счётчик между воркерами?\n\n```\napp.get(\"/n\", async (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(String(req.session.count)); });\n```",
    "options": [
      "Сбрасывается при смене воркера",
      "Удваивается на воркера",
      "Выбрасывает, потому что сессии не кластеризуются",
      "Растёт согласованно, потому что состояние сессии приходит из общего хранилища"
    ],
    "correctIndex": 3,
    "explanation": "Хранилище на Redis централизует записи сессий вне памяти воркеров. Любой воркер, загрузивший сессию, продолжает тот же счётчик.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "sessions",
      "deployment"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "Один воркер выполняет долгий синхронный цикл. Что происходит с другими воркерами?\n\n```\napp.get(\"/burn\", (req, res) => { const end = Date.now() + 5000; while (Date.now() < end) {} res.send(\"burned\"); });\n```",
    "options": [
      "Только горящий воркер зависает, пока другие продолжают принимать запросы",
      "Все воркеры одинаково замерзают",
      "Primary автоматически убивает цикл",
      "Запросы встают в очередь в памяти primary"
    ],
    "correctIndex": 0,
    "explanation": "У каждого воркера собственный цикл событий, поэтому блокирующая работа насыщает ядро одного процесса. Родственные воркеры продолжают обслуживать на своих.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "Внутри форкнутого процесса воркера что это печатает?\n\n```\nimport cluster from \"node:cluster\";\nconsole.log(cluster.isWorker, cluster.isPrimary);\n```",
    "options": [
      "true true",
      "true false для isWorker и isPrimary",
      "false true только в воркерах",
      "Значения undefined в воркерах"
    ],
    "correctIndex": 1,
    "explanation": "Воркеры сообщают isWorker true и isPrimary false. Primary инвертирует эту пару.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "SIGTERM приходит при активном медленном запросе. Что позволяет произойти этому обработчику?\n\n```\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n});\n```",
    "options": [
      "Медленный запрос мгновенно прерывается",
      "Процесс завершается до учёта обратного вызова close",
      "Новые соединения останавливаются, а активный запрос завершается до выхода",
      "Ничего, потому что SIGTERM нужен флаг"
    ],
    "correctIndex": 2,
    "explanation": "server.close() дренирует установленные соединения и только затем завершает процесс. Выполняющийся медленный запрос завершается вместо разрыва.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "Готовность переворачивается при начале завершения. Что отправляет GET /ready после этого?\n\n```\nlet draining = false;\nprocess.on(\"SIGTERM\", () => { draining = true; server.close(); });\napp.get(\"/ready\", (req, res) => res.status(draining ? 503 : 200).send(draining ? \"draining\" : \"ready\"));\n```",
    "options": [
      "200 ready навечно до смерти процесса",
      "404, потому что маршруты готовности исчезают по сигналам",
      "Перенаправление на /health",
      "503 draining, чтобы балансировщики перестали сюда маршрутизировать"
    ],
    "correctIndex": 3,
    "explanation": "Флаг переворачивает готовность до закрытия слушателя. Балансировщики поэтому перестают слать новую работу, пока идёт дренаж.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment",
      "proxy"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "Два SIGTERM приходят быстро. Чего достигает эта защита?\n\n```\nlet shuttingDown = false;\nprocess.on(\"SIGTERM\", () => {\n  if (shuttingDown) return;\n  shuttingDown = true;\n  server.close(() => process.exit(0));\n});\n```",
    "options": [
      "Очистка выполняется один раз; повторный сигнал становится no-op",
      "Блокирует второй сигнал на уровне ОС",
      "Оба закрытия всё равно безопасно гонятся",
      "Превращает второй сигнал в SIGKILL"
    ],
    "correctIndex": 0,
    "explanation": "Булево значение делает завершение идемпотентным. Дублирующийся сигнал не может запустить вторую конкурирующую последовательность закрытия.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "Дренаж превышает пять секунд в этой настройке. Что происходит дальше?\n\n```\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n  setTimeout(() => { server.closeAllConnections(); process.exit(1); }, 5000);\n});\n```",
    "options": [
      "Таймер автоматически отменяется close",
      "Оставшиеся соединения уничтожаются, и процесс завершается кодом 1",
      "Завершение бесконечно продлевается",
      "Медленный запрос повторно уйдёт куда-то ещё"
    ],
    "correctIndex": 1,
    "explanation": "Крайний срок принудительно сносит, когда аккуратный дренаж зависает. Активные сокеты уничтожаются, а код выхода 1 сообщает принудительный путь.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment",
      "error-handling"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "Ctrl-C в терминале отправляет SIGINT этому приложению. Что выполняется?\n\n```\nprocess.on(\"SIGINT\", () => server.close(() => process.exit(0)));\n```",
    "options": [
      "Ничего: терминалы по умолчанию убивают -9",
      "Перезапуск Express со свежими маршрутами",
      "Та же аккуратная последовательность закрытия, что и обработка SIGTERM",
      "Статические файлы сбрасываются клиентам"
    ],
    "correctIndex": 2,
    "explanation": "SIGINT запускает зарегистрированный обработчик. Сервер дренируется и затем завершается кодом 0 точно как при оркестраторном завершении.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "Выполняющийся ответ ожидается, когда начинается закрытие. Что получает его клиент?\n\n```\n// handler will res.send(\"done\") after its async work\nserver.close(() => console.log(\"drained\"));\n```",
    "options": [
      "Сброшенное соединение без байтов",
      "done, дописанное после выхода процесса",
      "503, сгенерированный самим close",
      "Полный ответ done, затем журнал drained"
    ],
    "correctIndex": 3,
    "explanation": "Существующим соединениям разрешено завершаться при дренаже. Обратный вызов журналирует только после отправки этого ответа.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "response"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "В каком порядке появляются эти строки журнала завершения при закрываемых в обратном вызове пулах?\n\n```\nserver.close(async () => { await pool.end(); console.log(\"pool closed\"); process.exit(0); });\nconsole.log(\"closing http\");\n```",
    "options": [
      "closing http первым, pool closed после завершения дренажа",
      "pool closed до closing http",
      "Одновременно оба",
      "Ни одна, потому что pool.end блокирует выход"
    ],
    "correctIndex": 0,
    "explanation": "Синхронный журнал выполняется при начале закрытия, а обратный вызов ждёт соединений. Только тогда он закрывает пул и завершает процесс.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "При дренаже liveness остаётся вверх, пока readiness отказывает. Что видят пробы?\n\n```\napp.get(\"/live\", (req, res) => res.send(\"alive\"));\napp.get(\"/ready\", (req, res) => res.status(draining ? 503 : 200).send(\"state\"));\n```",
    "options": [
      "Оба отказывают, вызывая немедленные перезапуск-убийства",
      "Live возвращает 200 alive, пока ready возвращает 503",
      "Оба возвращают 200 до выхода",
      "Ready возвращает 200, пока live отказывает"
    ],
    "correctIndex": 1,
    "explanation": "Liveness отвечает по-прежнему движущемуся здоровью процесса, а readiness ограничивает трафик. Их разделение не даёт оркестраторам преждевременно убивать дренирующийся экземпляр.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "Новый клиент подключается сразу после начала server.close(). Что с ним происходит?\n\n```\nserver.close();\n```",
    "options": [
      "Он принимается как свежий keep-alive",
      "Он вечно ждёт в backlog",
      "Закрытый слушатель отклоняет новое соединение",
      "Он повышается до сокета воркера"
    ],
    "correctIndex": 2,
    "explanation": "close() немедленно закрывает слушающий сокет. Попытки свежих соединений поэтому отклоняются, пока старые дренируются.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "Очистка завершается, и эта строка выполняется. Какой статус выхода наблюдает платформа?\n\n```\nserver.close(() => process.exit(0));\n```",
    "options": [
      "1, потому что завершение — ошибка",
      "Никакого явного кода, случайного по сигналу",
      "143 от проброса SIGTERM",
      "0 для завершённого осознанного завершения"
    ],
    "correctIndex": 3,
    "explanation": "Явный выход с кодом 0 после успешной очистки сообщает успех. Платформы отличают плановые дренажи от падений этим статусом.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "Что появляется после запуска генератора с --view=ejs для myapp?\n\n```\n$ npx express-generator --view=ejs myapp\n```",
    "options": [
      "Папка myapp, включающая bin/www, app.js, routes и EJS-представления",
      "Только server.js с сырым http",
      "Ошибка, потому что npx не умеет скачивать генераторы",
      "Определение образа Docker"
    ],
    "correctIndex": 0,
    "explanation": "CLI создаёт каталог проекта с обычной раскладкой и стартовыми EJS-представлениями. Исполняемая точка входа и файлы проводки — часть этого скаффолда.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views",
      "template-engines"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "Свежесгенерированное приложение запущено. Что возвращает GET /stylesheets/style.css?\n\n```\n// scaffolded with the default CSS option\n```",
    "options": [
      "404 — сгенерированные приложения не поставляют таблиц стилей",
      "200 со стартовой таблицей стилей из public/stylesheets",
      "500, потому что CSS нужен препроцессор",
      "Шаблон Pug, отрисованный как CSS"
    ],
    "correctIndex": 1,
    "explanation": "Скаффолд включает таблицу стилей по умолчанию в public. Статический мидлвар отдаёт её по пути stylesheets из коробки.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "Pug-скаффолженная домашняя страница отрисовывает свой заголовок. Что показывает GET /?\n\n```\n// routes/index.js passes title: \"Express\" to res.render(\"index\")\n```",
    "options": [
      "Буквальный исходник шаблона",
      "JSON {\"title\":\"Express\"}",
      "Express как заголовок страницы от стартового представления",
      "500, потому что pug нужна ручная проводка app.engine"
    ],
    "correctIndex": 2,
    "explanation": "Генератор предварительно подключает движок Pug и маршрут index. Стартовый шаблон печатает полученный заголовок Express.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views",
      "template-engines"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "Генерация с --css=sass завершается. Какой дополнительный старт содержит проект?\n\n```\n$ npx express-generator --css=sass styled\n```",
    "options": [
      "Только переименованные обычные CSS-файлы",
      "Схему базы данных для стилей",
      "Встроенные стили, внедрённые ядром Express",
      "Инструментарий Sass и стартовые .scss-исходники конвейера таблиц стилей"
    ],
    "correctIndex": 3,
    "explanation": "Опция css устанавливает поддержку препроцессора под выбранный вариант. Sass-исходники и зависимости приходят частью скаффолда.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "static-assets"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "Генератор запускается в каталоге, где уже есть app.js и файлы конфликтуют. Что защищает работу без --force?\n\n```\n$ npx express-generator existing-app\n```",
    "options": [
      "Генерация отказывается или пропускает конфликтующие файлы, если не принуждать",
      "Конфликты всё равно молча перезаписываются",
      "Express автоматически сливает файлы",
      "Каталог сначала удаляется"
    ],
    "correctIndex": 0,
    "explanation": "Проверки существования по умолчанию защищают непустые цели. Рукописные файлы выживают, пока оператор осознанно не передаст --force.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "Вывод пространства DEBUG включён на сгенерированном приложении. Что показывает npm start?\n\n```\n$ DEBUG=myapp:* npm start\n```",
    "options": [
      "Только неперехваченные исключения",
      "Отладочные строки из пространств myapp, подключённых в bin/www и app.js",
      "Отчёт производственной минификации",
      "Текст помощи генератора"
    ],
    "correctIndex": 1,
    "explanation": "Скаффолд использует пакет debug с именованными журналёрами. Включение пространства проекта показывает его строки запуска и HTTP-отладки.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "logging",
      "deployment"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "Первый git status в сгенерированном проекте после npm install. Что держит node_modules снаружи?\n\n```\n$ git status --short\n```",
    "options": [
      "Ничего: Express коммитит node_modules",
      "Git игнорирует все папки по умолчанию",
      "Сгенерированный .gitignore исключает node_modules",
      "package-lock.json прячет установленные деревья"
    ],
    "correctIndex": 2,
    "explanation": "Скаффолд поставляется с правилами игнорирования для установленных зависимостей. node_modules поэтому остаётся неотслеживаемым в свежем репозитории.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "Сгенерированный routes/users.js смонтирован в /users. Что отправляет GET /users/ сразу из скаффолда?\n\n```\n// routes/users.js starter handler\n```",
    "options": [
      "Список пользователей из базы данных",
      "404, потому что маршрутам users сначала нужна аутентификация",
      "Вместо этого индексная страница",
      "Стартовый ответ-текст из роутера users"
    ],
    "correctIndex": 3,
    "explanation": "Стартовый роутер users отвечает своему пути монтирования заглушечным текстом. Он демонстрирует монтирование, пока разработчики не заменят его настоящими обработчиками.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "router",
      "routing"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "Что возвращает запрос неизвестного пути в свежем сгенерированном приложении?\n\n```\n// app.js registers routes, then a 404 handler, then error handlers\n```",
    "options": [
      "Сгенерированный ответ об ошибке 404",
      "Домашняя страница",
      "Зависание, потому что неизвестные пути пропускают мидлвары",
      "Листинг статического каталога"
    ],
    "correctIndex": 0,
    "explanation": "Скаффолд ставит слой-ловушку 404 после своих роутеров. Неизвестные пути поэтому получают сгенерированную страницу ошибки.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "Вы передаёте --help CLI генератора. Что печатается?\n\n```\n$ npx express-generator --help\n```",
    "options": [
      "Запущенное сгенерированное приложение",
      "Использование и опции вроде --view, --css и --force",
      "Молча новый проект",
      "Только сведения о версии Node"
    ],
    "correctIndex": 1,
    "explanation": "Help замыкает генерацию и перечисляет поверхность CLI. Разработчики могут подтвердить выборы движка и препроцессора до скаффолдинга.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "Вход ставит cookie сессии, затем /me вызывается через агент. Что происходит?\n\n```\nconst agent = request.agent(app);\nawait agent.post(\"/login\").send({ user: \"ada\" });\nconst res = await agent.get(\"/me\");\n```",
    "options": [
      "401, потому что агенты отбрасывают cookie",
      "Принудительно новая анонимная сессия",
      "Обработчик /me видит cookie сессии и возвращает пользователя",
      "Запрос входа неявно повторяется"
    ],
    "correctIndex": 2,
    "explanation": "Агент сохраняет Set-Cookie входа и воспроизводит её на последующих вызовах. /me поэтому выполняется аутентифицированным для ada.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "cookies",
      "sessions"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "Что проверяет это ожидание в отношении неизвестного маршрута?\n\n```\nawait request(app).get(\"/missing\").expect(404);\n```",
    "options": [
      "Что сам supertest возвращает объекты статуса 404",
      "Ничего: expect проверяет только тела",
      "Что для /missing зарегистрирован маршрут",
      "Что приложение возвращает свою обработку 404 по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "Ожидание цепочки запускает запрос и проверяет код статуса. Тест проходит, когда приложение отвечает 404 на неизвестный путь.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "Тестовый сервер привязывается listen(0). Как тест узнаёт его адрес?\n\n```\nconst server = app.listen(0);\nconst base = \"http://127.0.0.1:\" + server.address().port;\n```",
    "options": [
      "Читает назначенный ОС эфемерный порт из server.address()",
      "Угадывает порт 3000",
      "После разбирает URL запроса",
      "Порт 0 означает, что тест не может подключиться"
    ],
    "correctIndex": 0,
    "explanation": "Эфемерная привязка всё равно сообщает выбранный порт через address(). Тесты строят базовый URL из этого конкретного числа.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "Набор никогда не закрывает свой сервер listen(0). Какой симптом появляется в конце запуска?\n\n```\n// afterAll omitted: server stays listening\n```",
    "options": [
      "Тесты всё равно мгновенно завершаются",
      "Раннер висит или предупреждает об открытых дескрипторах до принудительного выхода",
      "Утверждения повторно запускаются",
      "Порт молча резервируется за следующим набором"
    ],
    "correctIndex": 1,
    "explanation": "Открытый слушатель удерживает цикл событий после завершения утверждений. Раннеры жалуются или висят, пока дескриптор не закроют.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "Какой заголовок читает обработчик из этого вызова supertest?\n\n```\nawait request(app).get(\"/me\").set(\"Authorization\", \"Bearer tok\").expect(200);\n```",
    "options": [
      "Никакого: set() влияет только на ответы",
      "Параметр строки запроса с именем token",
      "Bearer tok через req.get(\"authorization\")",
      "Вместо этого токен из res.locals"
    ],
    "correctIndex": 2,
    "explanation": "set() добавляет заголовки запроса ровно как клиент. Обработчик поэтому может прочитать bearer-токен из заголовка authorization.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "request"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "JSON-объект отправляется .send в supertest. Что получает обработчик?\n\n```\nawait request(app).post(\"/items\").send({ name: \"pen\" }).expect(201);\n```",
    "options": [
      "Строку запроса с именем pen",
      "Пустое тело, если не закодировано формой",
      "Объект в res.locals",
      "req.body, разобранное как { name: \"pen\" } с JSON-типом содержимого"
    ],
    "correctIndex": 3,
    "explanation": "send() с объектом сериализует JSON и ставит тип содержимого. Разборщик тела в приложении восстанавливает тот же объект для обработчика.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "Какое значение строки запроса наблюдает этот обработчик?\n\n```\nawait request(app).get(\"/s\").query({ q: \"node\" }).expect(200);\n// handler reads req.query.q\n```",
    "options": [
      "\"node\" из сконструированной строки запроса",
      "undefined, потому что query() ставит заголовки",
      "Вместо строки запроса поле тела",
      "Путь маршрута /s?query"
    ],
    "correctIndex": 0,
    "explanation": "query() дописывает закодированную строку запроса к тестовому запросу. req.query.q поэтому читается в обработчике как node.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "query"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "Два цепочных expect проверяют статус и тело. Что оба должны удовлетворить, чтобы тест прошёл?\n\n```\nawait request(app).get(\"/data\").expect(200).expect({ ok: true });\n```",
    "options": [
      "Выполняется только последнее ожидание",
      "Статус 200 и тело, глубоко равное { ok: true }",
      "Достаточно прохождения любого ожидания",
      "Первый expect регистрирует маршрут"
    ],
    "correctIndex": 1,
    "explanation": "Цепочные ожидания — накапливающиеся утверждения об одном ответе. Неудача любого из статуса или тела валит ожидаемый тест.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "response",
      "json"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "Заглушечный сервис помещён в app.locals перед импортом маршрутов. Что использует обработчик?\n\n```\napp.locals.db = { all: async () => [{ id: 1 }] };\nawait request(app).get(\"/rows\").expect(200);\n```",
    "options": [
      "Всегда настоящую продакшн-базу данных",
      "Ошибку, потому что locals не умеют держать сервисы",
      "Заглушённую db, внедрённую через app.locals",
      "Второй экземпляр приложения, созданный supertest-ом"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики, читающие коллабораторов из locals, получают тестовую двойку. Набор поэтому выполняется без настоящего соединения с базой данных.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "locals",
      "app"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "Этот тест в стиле обратного вызова утверждает по тексту ответа. Что он проверяет?\n\n```\nrequest(app).get(\"/hi\").end((err, res) => {\n  expect(res.text).toContain(\"hello\");\n});\n```",
    "options": [
      "Только что не было сетевой ошибки",
      "Только строку статуса",
      "Файл, записанный res.send",
      "Что текст ответа содержит hello при err равном null на успехе"
    ],
    "correctIndex": 3,
    "explanation": "end доставляет err и res обратному вызову по завершении ответа. Чтение res.text проверяет содержимое hello тела.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "response"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "При запуске требуемый секрет отсутствует в окружении. Что должно произойти?\n\n```\nif (!process.env.SESSION_SECRET) throw new Error(\"SESSION_SECRET required\");\n```",
    "options": [
      "Запуск быстро падает вместо работы с неверной конфигурацией",
      "Приложение стартует с публичным секретом по умолчанию",
      "Express генерирует и печатает секрет",
      "Сессии молча сами отключаются"
    ],
    "correctIndex": 0,
    "explanation": "Быстрый провал не даёт деградированному развёртыванию принимать трафик. Неверная конфигурация всплывает при загрузке, а не поздними тонкими багами аутентификации.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security",
      "sessions"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "CI запускает npm ci, но package.json и lock-файл расходятся. Что происходит?\n\n```\n$ npm ci\n```",
    "options": [
      "npm ci молча перегенерирует lock-файл",
      "Установка громко падает до любого шага сборки",
      "Всё равно разворачиваются старые версии",
      "Маршруты Express откатываются к кэшированным модулям"
    ],
    "correctIndex": 1,
    "explanation": "npm ci по замыслу отказывается от рассинхронизированных манифестов. Эта строгость не даёт конвейерам отгружать деревья зависимостей, которые никто не тестировал.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "При скользящем развёртывании старый экземпляр переворачивает готовность в false. Куда идёт новый трафик?\n\n```\n// /ready returns 503 on the draining instance\n```",
    "options": [
      "Всё равно встаёт в очередь на дренирующемся экземпляре",
      "Трафик останавливается, пока не обновится каждый экземпляр",
      "Другие готовые экземпляры его получают, пока старая работа завершается",
      "Дренирующийся экземпляр мгновенно перезапускается"
    ],
    "correctIndex": 2,
    "explanation": "Снятие готовности направляет балансировщик к здоровым заменам. Выполняющиеся запросы на старом экземпляре всё равно завершаются при дренаже.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "База данных ещё не испустила open. Что отправляет эта конечная точка готовности?\n\n```\nlet dbReady = false;\ndb.once(\"open\", () => { dbReady = true; });\napp.get(\"/ready\", (req, res) => res.status(dbReady ? 200 : 503).send(dbReady ? \"ready\" : \"waiting\"));\n```",
    "options": [
      "200 ready, потому что порт слушает",
      "404, потому что готовности нужен роутер",
      "Перенаправление на /health",
      "503 waiting, пока зависимость не сигнализирует open"
    ],
    "correctIndex": 3,
    "explanation": "Одного прослушивания недостаточно, чтобы доказать работу зависимостей. Конечная точка удерживает готовность, пока событие open базы не перевернёт флаг.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "Nginx пробрасывает настоящего клиента в X-Forwarded-For. Что сообщает req.ip при правильном доверии?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "Адрес переданного клиента от доверенного перехода",
      "Всегда loopback-адрес nginx",
      "Имя хоста сервера",
      "Пустое значение, потому что прокси прячут IP"
    ],
    "correctIndex": 0,
    "explanation": "Один доверенный переход прокси делает переданный адрес авторитетным. req.ip поэтому показывает конечного клиента вместо nginx.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "proxy",
      "request"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "Секрет сессии жёстко закодирован в закоммиченном app.js. Что неверно даже в приватном репозитории?\n\n```\napp.use(session({ secret: \"prod-secret-123\" }));\n```",
    "options": [
      "Ничего, если репозиторий навсегда приватный",
      "Секрет живёт в истории и может утечь — его место в конфигурации времени выполнения",
      "Жёстко закодированные секреты быстрее выполняются",
      "Express автоматически ротирует жёстко закодированные секреты"
    ],
    "correctIndex": 1,
    "explanation": "Закоммиченные учётные данные переживают правки в истории версий. Внедрение при запуске разрешает ротацию и не даёт утечкам становиться постоянными.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security",
      "sessions"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "Один и тот же собранный артефакт работает на staging и production с разными файлами окружения. Что остаётся одинаковым?\n\n```\n# PORT and SESSION_SECRET differ; code and lockfile identical\n```",
    "options": [
      "Секреты и имена хостов",
      "Содержимое баз данных",
      "Код приложения и дерево зависимостей из общей сборки",
      "Сертификаты TLS"
    ],
    "correctIndex": 2,
    "explanation": "Вынос конфигурации наружу означает, что один артефакт обслуживает каждое окружение. Между стадиями меняются только внедрённые значения вроде портов и секретов.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "Liveness продолжает отказывать на зависшем экземпляре. Что делает платформа?\n\n```\n// GET /live times out repeatedly\n```",
    "options": [
      "Маршрутизирует на него больше трафика",
      "Отключает также все прочие экземпляры",
      "Удаляет его маршруты из Express",
      "Перезапускает экземпляр в надежде на восстановление"
    ],
    "correctIndex": 3,
    "explanation": "Отказ liveness сигнализирует процесс, который не может восстановиться ожиданием. Платформы перезапускают его, чтобы восстановить здоровый экземпляр.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "testing",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "SIGTERM приходит при развёртывании с выполняющимся запросом. Что должен увидеть клиент?\n\n```\nprocess.on(\"SIGTERM\", () => server.close(() => process.exit(0)));\n```",
    "options": [
      "Его ответ завершается, пока новые соединения останавливаются",
      "Всегда разорванное соединение",
      "Повтор, проштампованный самим Express",
      "Развёртывание, прерывающее все экземпляры"
    ],
    "correctIndex": 0,
    "explanation": "Аккуратное закрытие дренирует установленную работу до выхода. Скользящие развёртывания поэтому заменяют экземпляры, не роняя активные запросы.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "Платформа ставит PORT=5000. Какое число использует этот вызов listen?\n\n```\nconst port = Number(process.env.PORT);\napp.listen(port);\n```",
    "options": [
      "3000 — порт Express по умолчанию",
      "5000 — преобразовано из строки окружения",
      "Случайный эфемерный порт",
      "80 — привилегированный запасной вариант"
    ],
    "correctIndex": 1,
    "explanation": "Number() преобразует внедрённую строку в числовой порт. listen поэтому привязывается к 5000, как запросила платформа.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "Что производит POST /items с dev-форматом?\n\n```\napp.use(morgan(\"dev\"));\napp.post(\"/items\", (req, res) => res.status(201).send(\"made\"));\n```",
    "options": [
      "Никакого вывода до выхода процесса",
      "Только JSON-документ",
      "Терминальную строку вроде POST /items 201 со временем ответа",
      "Ошибку, потому что dev нужен поток в файл"
    ],
    "correctIndex": 2,
    "explanation": "Dev-формат пишет лаконичную цветную строку доступа на каждый завершённый ответ. POST с 201 поэтому журналирует метод, путь, статус и время.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "Пользовательский токен читает заголовок x-request-id. Что журналирует для него GET /x?\n\n```\nmorgan.token(\"rid\", (req) => req.get(\"x-request-id\"));\napp.use(morgan(\":rid :method :url\"));\n```",
    "options": [
      "Путь маршрута дважды",
      "undefined, потому что пользовательским токенам нужен res",
      "Сгенерированный UUID независимо от заголовков",
      "Присланное значение request-id перед методом и url"
    ],
    "correctIndex": 3,
    "explanation": "Зарегистрированная функция-токен читает заголовок текущего запроса. Её значение подставляется в начало каждой строки журнала.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "request"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "Настроен записываемый поток в access.log. Куда идут строки GET /x?\n\n```\nconst stream = fs.createWriteStream(\"access.log\", { flags: \"a\" });\napp.use(morgan(\"combined\", { stream }));\n```",
    "options": [
      "Дописанные строки внутри access.log",
      "Всегда терминал process.stdout",
      "В тело ответа",
      "Отбрасываются, потому что combined игнорирует потоки"
    ],
    "correctIndex": 0,
    "explanation": "Опция stream заменяет назначение по умолчанию stdout. Строки combined-формата поэтому дописываются в access.log.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "skip исключает /health. Что журналируется для GET /health и GET /x?\n\n```\napp.use(morgan(\"tiny\", { skip: (req) => req.url === \"/health\" }));\n```",
    "options": [
      "Обе строки всегда",
      "Никакой строки для /health, строка для /x",
      "Только строка /health",
      "Строки без url для обоих"
    ],
    "correctIndex": 1,
    "explanation": "Предикат полностью подавляет совпадающие запросы. Пробы здоровья молчат, а настоящий трафик всё равно журналируется.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "testing",
      "deployment"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "Обработчик журналирует прямо перед ответом при включённом immediate-журналировании. Какая строка первая?\n\n```\napp.use(morgan(\"tiny\", { immediate: true }));\napp.get(\"/x\", (req, res) => { console.log(\"handler\"); res.send(\"x\"); });\n```",
    "options": [
      "handler, затем строка morgan",
      "Только handler — immediate отключает morgan",
      "Строка morgan, затем handler, пока ответ ещё ожидается",
      "Ни одна — tiny не умеет журналировать рано"
    ],
    "correctIndex": 2,
    "explanation": "Immediate-журналирование пишет при входе в запрос до нижележащих обработчиков. Строка morgan поэтому предшествует журналу обработчика.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "Формат — :method :url :response-time ms для обработчика в 3 мс. Какая форма журналируется?\n\n```\napp.use(morgan(\":method :url :response-time ms\"));\napp.get(\"/x\", (req, res) => res.send(\"x\"));\n```",
    "options": [
      "GET /x с пустым токеном времени",
      "Метка времени вместо метода",
      "Никакой строки, потому что пользовательским форматам нужны зарегистрированные токены",
      "GET /x 3.xxx ms с замеренными миллисекундами"
    ],
    "correctIndex": 3,
    "explanation": "response-time — встроенный токен, замеряемый до завершения. Строка следует записанному шаблону со вставленным прошедшим временем в миллисекундах.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "Журналировщик ошибок получает выброшенную ошибку базы данных. Что содержит вывод уровня error?\n\n```\nlogger.error({ err }, \"db failed\");\n```",
    "options": [
      "Структурированную запись с уровнем error, деталями err и сообщением",
      "Только строку db failed без err",
      "Строку HTTP-доступа",
      "Стек, записанный в ответ"
    ],
    "correctIndex": 0,
    "explanation": "Структурированные журналёры сериализуют поля рядом с сообщением. Объект err едет с записью уровня error для позднего поиска.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "error-handling"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "Конфигурация редактирования маскирует authorization. Что появляется вместо bearer-токена?\n\n```\nconst logger = pino({ redact: [\"req.headers.authorization\"] });\nlogger.info({ req }, \"incoming\");\n```",
    "options": [
      "Полный токен для отладки",
      "Отредактированный заполнитель вместо значения authorization",
      "Пустая строка журнала",
      "500, потому что редактирование выбрасывает ошибку"
    ],
    "correctIndex": 1,
    "explanation": "Пути редактирования чистятся перед сериализацией. Журналы сохраняют контекст запроса, не сохраняя крадуемых учётных данных.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "security",
      "request"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "Morgan зарегистрирован после отвечающего маршрута GET. Что журналируется для этого маршрута?\n\n```\napp.get(\"/x\", (req, res) => res.send(\"x\"));\napp.use(morgan(\"tiny\"));\n```",
    "options": [
      "Строка tiny всё равно после отправки",
      "Две строки от обоих слоёв",
      "Ничего, потому что маршрут завершился до слоя журналёра",
      "Предупреждение вместо строки"
    ],
    "correctIndex": 2,
    "explanation": "Порядок мидлваров важен: отвечающий маршрут никогда не вызывает next в поздний журналёр. Этот запрос поэтому не даёт строки доступа.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "skip журналирует только неудачи. Что происходит для 200 /ok и 500 /bad?\n\n```\napp.use(morgan(\"tiny\", { skip: (req, res) => res.statusCode < 400 }));\n```",
    "options": [
      "Оба журналируются — skip игнорируется",
      "Журналируется только 200",
      "Ни один не выполняется, потому что skip нужен вместо этого skipSuccessfulRequests",
      "200 пропускается, а 500 журналируется"
    ],
    "correctIndex": 3,
    "explanation": "Предикат подавляет ответы ниже 400 во время завершения. Ошибочный трафик остаётся виден, а рутинные успехи молчат.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "error-handling",
      "response"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "Gzip-способный клиент запрашивает JSON-тело в 10 байтов. Какое кодирование приходит при пороге по умолчанию?\n\n```\napp.use(compression());\napp.get(\"/tiny\", (req, res) => res.json({ ok: 1 }));\n```",
    "options": [
      "Тело как есть, потому что оно ниже порога",
      "Тело gzip вопреки крошечному размеру",
      "406, потому что предложен gzip",
      "Ошибка чанкового обрамления"
    ],
    "correctIndex": 0,
    "explanation": "Сжатие по умолчанию пропускает тела меньше примерно килобайта. Крошечный JSON поэтому приходит несжатым.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware",
      "response"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "Большое текстовое тело запрашивается с Accept-Encoding: gzip. Какой Content-Encoding отвечает?\n\n```\napp.use(compression());\napp.get(\"/big\", (req, res) => res.send(\"x\".repeat(5000)));\n```",
    "options": [
      "Никакого заголовка кодирования — сжатию нужны статические файлы",
      "gzip на большом сжимаемом текстовом ответе",
      "Только br — gzip небезопасен",
      "deflate всегда переписывается в identity"
    ],
    "correctIndex": 1,
    "explanation": "Размер и поддержка клиентом оба проходят, поэтому сжатие кодирует тело. Ответ рекламирует gzip через Content-Encoding.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "response",
      "request"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "Уже сжатый PNG проходит мидлвар с исключением-фильтром. Какое кодирование он сохраняет?\n\n```\napp.use(compression());\napp.get(\"/img\", (req, res) => res.sendFile(\"logo.png\"));\n```",
    "options": [
      "Дважды сжатые gzip байты PNG",
      "500 от конфликтов фильтра",
      "Identity PNG, исключён фильтром сжимаемости по умолчанию",
      "Текст Base64 вместо бинарных данных"
    ],
    "correctIndex": 2,
    "explanation": "Фильтр по умолчанию отклоняет image/png как несжимаемый. Байты PNG поэтому проходят неизменёнными.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "static-assets",
      "response"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "Счётчик представлений растёт в движке на отрисовку. Каков счётчик после двух production-отрисовок одного шаблона?\n\n```\nprocess.env.NODE_ENV = \"production\";\n// engine increments global compileCount whenever invoked\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "2 — по одной компиляции на запрос",
      "0 — production пропускает движки",
      "Ошибка счётчика, потому что отрисовки не могут повторяться",
      "1 — скомпилированный шаблон кэшируется после первой отрисовки"
    ],
    "correctIndex": 3,
    "explanation": "Production-кэширование представлений повторно использует скомпилированный шаблон для того же файла. Счётчик компиляций движка поэтому остаётся единицей.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "views",
      "template-engines"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "Обработчик A использует readFileSync, пока обработчик B ждёт 1 мс асинхронно. Что происходит с B во время A?\n\n```\napp.get(\"/sync\", (req, res) => { fs.readFileSync(\"big.txt\"); res.send(\"sync done\"); });\napp.get(\"/fast\", (req, res) => res.send(\"fast\"));\n```",
    "options": [
      "B ждёт за заблокированным циклом событий, пока A не завершится",
      "B отвечает мгновенно в параллельном потоке",
      "B автоматически маршрутизируется другому воркеру кластера",
      "Оба обработчика синхронно выполняются в ногу"
    ],
    "correctIndex": 0,
    "explanation": "Синхронное чтение монополизирует единственный поток. Даже тривиальный запрос ждёт, пока блокирующий вызов не вернётся.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "Один браузер делает два запроса на одном keep-alive сокете. Какая стоимость настройки повторяется?\n\n```\n// Connection: keep-alive negotiated by the HTTP server\n```",
    "options": [
      "Рукопожатия TCP и TLS дважды",
      "Ни одно рукопожатие не повторяется — сокет повторно используется",
      "Пропускается только DNS",
      "Новая cookie сессии на запрос"
    ],
    "correctIndex": 1,
    "explanation": "Keep-alive удерживает установленный сокет между запросами. Второй fetch поэтому полностью пропускает настройку соединения.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "request",
      "static-assets"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "Запрос спрашивает limit=10 поверх 1000 строк. Сколько элементов сериализуется?\n\n```\napp.get(\"/rows\", (req, res) => res.json(rows.slice(0, Number(req.query.limit || 10))));\n```",
    "options": [
      "Все 1000 строк независимо от лимита",
      "Одна строка, потому что лимиты обрезают до первой",
      "10 строк, ограничено запрошенным лимитом",
      "Ошибка, потому что slice нужен синтаксис SQL LIMIT"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик ограничивает массив перед сериализацией. В JSON-ответе поэтому уходят ровно десять элементов.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "query",
      "json"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "Повторный запрос возвращает сильный ETag из первого ответа. Что приходит?\n\n```\napp.get(\"/doc\", (req, res) => res.send(\"stable body\"));\n```",
    "options": [
      "200 со всем телом снова",
      "412, потому что сильные теги запрещают условия",
      "Перенаправление на каноничный URL",
      "304 без тела — валидатор совпал"
    ],
    "correctIndex": 3,
    "explanation": "Совпавший If-None-Match доказывает актуальность клиентской копии. Express отвечает 304 и пропускает повторную отправку стабильного тела.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "response",
      "request"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "Фильтр сжатия исключает /already. Какое кодирование сохраняет GET /already/big?\n\n```\napp.use(compression({ filter: (req) => !req.path.startsWith(\"/already\") }));\napp.get(\"/already/big\", (req, res) => res.send(\"y\".repeat(5000)));\n```",
    "options": [
      "Identity — пользовательский фильтр отклонил этот путь",
      "gzip, потому что размер бьёт фильтры",
      "Вместо этого br как запасной вариант",
      "500 от сигнатуры фильтра"
    ],
    "correctIndex": 0,
    "explanation": "Фильтр накладывает вето на сжатие для исключённого префикса. Даже большое тело поэтому путешествует несжатым.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware",
      "response"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "Бандл с отпечатком кэшируется на год. Что передаётся на второй визит внутри этого года?\n\n```\napp.use(\"/assets\", express.static(\"public\", { maxAge: \"1y\" }));\n```",
    "options": [
      "Весь бандл снова",
      "Ничего для этого ресурса — браузер повторно использует кэшированную копию",
      "Только обращение за заголовком ETag",
      "Свежая оболочка HTML плюс бандл"
    ],
    "correctIndex": 1,
    "explanation": "Долгий max-age делает кэшированный бандл свежим без обращения к серверу. Повторные визиты не тратят передачу на этот ресурс.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "static-assets",
      "deployment"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "Какой тип имеет params.id в этом типизированном обработчике?\n\n```\nimport type { Request } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res) => res.send(req.params.id));\n```",
    "options": [
      "number, выведенный из примера URL",
      "string[], потому что params собирает сегменты",
      "string — из заданного обобщения params",
      "any независимо от аннотаций"
    ],
    "correctIndex": 2,
    "explanation": "Явное обобщение описывает форму объекта params. Доступ к id поэтому даёт строку, которую компилятор может проверить.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params",
      "request"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "Что компилятор делает с этим несовпадающим типизированным ответом?\n\n```\nimport type { Response } from \"express\";\nconst handler = (req: unknown, res: Response<{ ok: boolean }>) => res.json({ ok: \"yes\" });\n```",
    "options": [
      "Принимает его — приведение во время выполнения чинит типы",
      "Молча преобразует yes в булево true",
      "Предупреждает только при строгих проверках null",
      "Сообщает ошибку типа, потому что ok должен быть булевым"
    ],
    "correctIndex": 3,
    "explanation": "Обобщение ResBody ограничивает аргументы json() объявленной формой. Строковое значение ok проваливает компиляцию до запуска во время выполнения.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "response",
      "json"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "Дополненный Request объявляет user. Что компилируется в обработчике?\n\n```\ndeclare module \"express-serve-static-core\" {\n  interface Request { user?: { name: string } }\n}\napp.get(\"/me\", (req, res) => res.send(req.user?.name || \"anon\"));\n```",
    "options": [
      "req.user типизирован с необязательным доступом к имени",
      "Свойство user неизвестно без приведения",
      "Слияние интерфейсов не умеет целиться в модули ядра",
      "Обработчик должен заново объявить user встроенно"
    ],
    "correctIndex": 0,
    "explanation": "Слияние добавляет user в каждое представление Request по программе. Необязательная цепочка затем безопасно читает объявленное поле name.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request",
      "authentication"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "Переменная типа NextFunction вызывается с ошибкой. Какой тип подходит?\n\n```\nimport type { NextFunction } from \"express\";\nconst proceed: NextFunction = (err) => { /* forward */ };\nproceed(new Error(\"x\"));\n```",
    "options": [
      "Ошибка компиляции — NextFunction не принимает аргументов",
      "Действительно — необязательный аргумент ошибки есть часть NextFunction",
      "В next можно передавать только строки",
      "NextFunction должен возвращать Response"
    ],
    "correctIndex": 1,
    "explanation": "Тип моделирует и голые, и несущие ошибку вызовы. Передача Error — ровно описываемое им употребление проброса ошибки.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "Этот обработчик аннотирован как RequestHandler. Что проверяется при присваивании?\n\n```\nconst handler: RequestHandler<{ id: string }> = (req, res) => res.send(req.params.id);\napp.get(\"/u/:id\", handler);\n```",
    "options": [
      "Ничего до первого запроса",
      "Что функция возвращает Server",
      "Что параметры handler принимают объявленную форму params",
      "Только написание имени функции"
    ],
    "correctIndex": 2,
    "explanation": "Обобщения RequestHandler текут в типы параметров. Читатели получают полностью типизированный req.params.id без повторения аннотаций встроенно.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "routing",
      "params"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "Четвёртое обобщение Request типизирует строку запроса. Что такое req.query.q здесь?\n\n```\nimport type { Request } from \"express\";\ntype Q = { q?: string };\napp.get(\"/s\", (req: Request<unknown, unknown, unknown, Q>, res) => res.send(req.query.q || \"\"));\n```",
    "options": [
      "string[] всегда",
      "number, разобранное из текста строки запроса",
      "any в обход усилий обобщения",
      "string или undefined из необязательного поля q"
    ],
    "correctIndex": 3,
    "explanation": "Четвёртый слот обобщения описывает ReqQuery. Его необязательный член q делает чтение string-или-undefined, отсюда запасной вариант.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "query",
      "request"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "Что возвращает app.get(\"env\") для приложения, типизированного как Application?\n\n```\nimport type { Application } from \"express\";\nconst app: Application = express();\nconst env: string = app.get(\"env\");\n```",
    "options": [
      "Строку настройки окружения",
      "Router для маршрутов env",
      "Число из разбора NODE_ENV",
      "undefined по типу Application"
    ],
    "correctIndex": 0,
    "explanation": "Application.get с одним строковым аргументом — перегрузка настроек. Её объявленный результат несёт настроенное имя окружения строкой.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "app"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "Четыре параметра аннотированы для обработчика ошибок. Какая сигнатура совпадает с типами?\n\n```\nimport type { NextFunction, Request, Response } from \"express\";\nconst onError = (err: Error, req: Request, res: Response, next: NextFunction) => {};\n```",
    "options": [
      "Три параметра — err обнаруживается по имени",
      "Четыре параметра с Error первым — арность обработки ошибок",
      "Два параметра как обычный обработчик",
      "Объектный аргумент, собирающий все четыре"
    ],
    "correctIndex": 1,
    "explanation": "Типизация мидлваров обработки ошибок зеркалит правило арности времени выполнения. Express узнаёт четырёхпараметрную форму как обработчик ошибок.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "res.status(201).json вызывается на Response<{ id: number }>. Какой тип тела навязывается?\n\n```\nimport type { Response } from \"express\";\nconst send = (res: Response<{ id: number }>) => res.status(201).json({ id: 7 });\n```",
    "options": [
      "Любой объект — статус сбрасывает обобщения",
      "Только строки после вызовов статуса",
      "Форма { id: number }, перенесённая через цепочку",
      "Ошибка компиляции, потому что status ломает типизацию Response"
    ],
    "correctIndex": 2,
    "explanation": "status() возвращает тот же типизированный Response для цепочки вызовов. json() поэтому всё ещё навязывает объявленную форму тела.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "response",
      "json"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "Правильно типизированный Router создаётся для монтирования. Что компилируется?\n\n```\nimport express from \"express\";\nimport type { Router } from \"express\";\nconst router: Router = express.Router();\nrouter.get(\"/x\", (req, res) => res.send(\"x\"));\napp.use(\"/api\", router);\n```",
    "options": [
      "Ничего: Router — значение, а не тип",
      "Ошибка компиляции, потому что роутерам нужен Application",
      "Монтироваться могут только фабрики express()",
      "app.use принимает экземпляр типа Router в /api"
    ],
    "correctIndex": 3,
    "explanation": "Router — и интерфейс результата фабрики, и тип аннотации. Его монтирование как мидлвара — ровно задуманное употребление.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "router",
      "mounting"
    ]
  }
];
