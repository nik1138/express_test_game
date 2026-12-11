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
    "question": "Какая команда запускает четыре экземпляра Express?\n\n```\n// app.js экспортирует приложение Express\npm2 start app.js -i 4\n```",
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
    "question": "Как следует запускать это приложение в production?\n\n```\n// app.js считывает process.env.PORT\napp.listen(process.env.PORT || 3000);\n```",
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
  }
];
