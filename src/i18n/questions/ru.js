// Express questions (ru), from the standalone question bank.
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
    "question": "Что делает этот код?\nconst express = require(\"express\");\nconst app = express();\napp.listen(3000);",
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
    "question": "Какого заголовка нет в ответах при такой настройке?\nconst app = express();\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "Что возвращает req.ip для запроса с X-Forwarded-For, когда задано следующее?\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));",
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
    "question": "Какой обработчик отвечает на GET /user?\napp.get(\"/user\", (req, res) => res.send(\"get\"));\napp.post(\"/user\", (req, res) => res.send(\"post\"));",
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
    "question": "Какой ответ на DELETE /secret?\napp.all(\"/secret\", (req, res) => {\n  res.send(\"locked\");\n});",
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
    "question": "Что получает GET /book?\napp.route(\"/book\")\n  .get((req, res) => res.send(\"read\"))\n  .post((req, res) => res.send(\"write\"));",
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
    "question": "Что такое req.params.splat для GET /a/b/c?\napp.get(\"/a/*splat\", (req, res) => {\n  res.json(req.params);\n});",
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
    "question": "С чем отвечает GET /user/42?\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id);\n});",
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
    "question": "С чем отвечает GET /u/7?\napp.param(\"id\", (req, res, next, val) => {\n  req.num = Number(val);\n  next();\n});\napp.get(\"/u/:id\", (req, res) => res.json(req.num));",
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
    "question": "Что такое req.params.id для GET /f/a%20b?\napp.get(\"/f/:id\", (req, res) => {\n  res.json(req.params);\n});",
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
    "question": "Что кодируется в JSON в ответе на GET /s?tag=js&tag=node?\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});",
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
    "question": "Что отправляется для GET /q?page=2?\napp.get(\"/q\", (req, res) => {\n  res.send(typeof req.query.page);\n});",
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
    "question": "Каково тело ответа для GET /h с заголовком X-Token: abc?\napp.get(\"/h\", (req, res) => {\n  res.send(req.get(\"x-token\"));\n});",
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
    "question": "Что печатает res.send для GET /admin/users?\nconst r = express.Router();\nr.get(\"/users\", (req, res) => res.send(req.originalUrl));\napp.use(\"/admin\", r);",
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
    "question": "Что такое req.path для GET /p?x=1?\napp.get(\"/p\", (req, res) => {\n  res.send(req.path);\n});",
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
    "question": "Что получает этот эндпоинт для запроса с Cookie: theme=dark?\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});",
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
    "question": "Какой статус и тело отправляет этот код?\napp.post(\"/item\", (req, res) => {\n  res.status(201).json({ ok: true });\n});",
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
    "question": "Что получает GET /old?\napp.get(\"/old\", (req, res) => {\n  res.redirect(301, \"/new\");\n});",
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
    "question": "Какой тип содержимого отправляется здесь?\napp.get(\"/html\", (req, res) => {\n  res.type(\"html\").send(\"<b>hi</b>\");\n});",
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
    "question": "Почему этот обработчик завершается с ошибкой?\napp.get(\"/file\", (req, res) => {\n  res.sendFile(\"report.pdf\");\n});",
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
    "question": "Что получает клиент?\napp.get(\"/head\", (req, res) => {\n  res.set(\"X-A\", \"1\");\n  res.end();\n});",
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
    "question": "Что выводится в лог при запросе GET /?\napp.use((req, res, next) => {\n  console.log(\"before\");\n  next();\n});\napp.get(\"/\", (req, res) => {\n  console.log(\"route\");\n  res.send(\"ok\");\n});",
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
    "question": "Каков ответ на GET /x?\napp.use((req, res, next) => {\n  res.send(\"stop\");\n});\napp.get(\"/x\", (req, res) => res.send(\"route\"));",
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
    "question": "Какие запросы запускают эту функцию?\napp.use(\"/api\", (req, res, next) => {\n  console.log(\"api\");\n  next();\n});",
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
    "question": "Что происходит при POST / с телом { bad json?\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body));",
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
    "question": "С чем отвечает GET /api/x?\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"ok\"));\napp.use(\"/api\", r);",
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
    "question": "Когда выполняется это логгирующее middleware?\nconst r = express.Router();\nr.use((req, res, next) => {\n  console.log(\"hit\");\n  next();\n});\nr.get(\"/a\", (req, res) => res.send(\"a\"));\napp.use(\"/r\", r);",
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
    "question": "Какой ключ req.params отсутствует в дочернем обработчике?\nconst r = express.Router();\nr.get(\"/:tab\", (req, res) => res.json(req.params));\napp.use(\"/u/:id\", r);",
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
    "question": "Что получает PUT /item?\nconst r = express.Router();\nr.route(\"/item\")\n  .get((req, res) => res.send(\"get\"))\n  .put((req, res) => res.send(\"put\"));\napp.use(r);",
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
    "question": "Каков ответ на GET /boom?\napp.get(\"/boom\", () => {\n  throw new Error(\"x\");\n});\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});",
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
    "question": "Как Express 5 трактует этот обработчик?\napp.get(\"/async\", async (req, res) => {\n  throw new Error(\"fail\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "Какая функция выполняется после next(err)?\napp.get(\"/a\", (req, res, next) => next(new Error(\"bad\")));\napp.use((req, res) => res.send(\"normal\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));",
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
    "question": "Что возвращается для GET /missing?\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\napp.use((req, res) => res.status(404).send(\"nope\"));",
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
    "question": "Что возвращает GET /style.css?\napp.use(express.static(\"public\"));\n\n// public/style.css exists",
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
    "question": "Что отдаётся для GET /, когда существует public/index.html?\napp.use(express.static(\"public\"));",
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
    "question": "Какая директива Cache-Control задаётся для статических файлов?\napp.use(express.static(\"public\", { maxAge: \"1d\" }));",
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
    "question": "Что такое req.body.a для JSON POST с телом {\"a\":1}?\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body.a));",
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
    "question": "Что происходит с POST с Content-Type text/plain?\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body ?? null));",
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
    "question": "Что отправляет GET /data?\napp.get(\"/data\", (req, res) => {\n  res.json({ a: 1 });\n});",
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
    "question": "Как форматируется тело ответа?\napp.set(\"json spaces\", 2);\napp.get(\"/x\", (req, res) => res.json({ a: 1 }));",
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
    "question": "Что такое req.body.a.b для POST a[b]=c?\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/\", (req, res) => res.send(req.body.a.b));",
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
    "question": "Какой ключ существует в req.body для POST a[b]=c?\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/\", (req, res) => res.json(Object.keys(req.body)));",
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
    "question": "Какое свойство хранит загруженный файл?\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/up\", upload.single(\"avatar\"), (req, res) => {\n  res.json({ name: req.file.originalname });\n});",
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
    "question": "Что такое req.files.length для двух фото?\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/photos\", upload.array(\"photos\", 2), (req, res) => {\n  res.json(req.files.length);\n});",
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
    "question": "Что требуется, чтобы res.render нашёл index?\napp.set(\"view engine\", \"ejs\");\napp.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Hi\" });\n});",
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
    "question": "Где site доступен в шаблоне?\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.render(\"page\");\n});",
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
    "question": "Какой заголовок добавляет к ответам эта настройка?\nconst cors = require(\"cors\");\napp.use(cors());",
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
    "question": "Что добавляет это middleware?\nconst helmet = require(\"helmet\");\napp.use(helmet());",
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
    "question": "Что даёт эта настройка для каждого запроса?\nconst morgan = require(\"morgan\");\napp.use(morgan(\"combined\"));",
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
    "question": "Что предоставляет это сессионное middleware?\nconst session = require(\"express-session\");\napp.use(session({ secret: \"key\", resave: false, saveUninitialized: false }));\napp.get(\"/\", (req, res) => {\n  res.send(typeof req.session);\n});",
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
    "question": "Какой статус получит недопустимый адрес электронной почты?\\nconst { body, validationResult } = require(\"express-validator\");\\napp.post(\"/signup\", body(\"email\").isEmail(), (req, res) => {\\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"invalid\");\\n  res.send(\"ok\");\\n});",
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
    "question": "Что происходит при POST /age с JSON-телом {\"age\":17}?\\napp.use(express.json());\\napp.post(\"/age\", check(\"age\").isInt({ min: 18 }), (req, res) => {\\n  if (!validationResult(req).isEmpty()) return res.status(422).json({ ok: false });\\n  res.json({ ok: true });\\n});",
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
    "question": "Что такое req.body.name в обработчике?\\napp.use(express.urlencoded({ extended: false }));\\napp.post(\"/name\", body(\"name\").trim().escape(), (req, res) => {\\n  res.send(req.body.name);\\n});",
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
    "question": "Что возвращает GET /c при запросе с заголовком Cookie: theme=dark?\\napp.use(cookieParser());\\napp.get(\"/c\", (req, res) => {\\n  res.json(req.cookies);\\n});",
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
    "question": "Что содержит req.signedCookies для действующей подписанной cookie?\\napp.use(cookieParser(\"secret\"));\\napp.get(\"/set\", (req, res) => res.cookie(\"role\", \"admin\", { signed: true }).send(\"set\"));\\napp.get(\"/get\", (req, res) => res.json(req.signedCookies));",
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
    "question": "Какой заголовок создаёт вызов res.clearCookie(\"token\")?\\napp.get(\"/logout\", (req, res) => {\\n  res.clearCookie(\"token\");\\n  res.send(\"bye\");\\n});",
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
    "question": "Какое тело вернётся на третий запрос к /count от того же клиента?\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\\napp.get(\"/count\", (req, res) => {\\n  req.session.views = (req.session.views || 0) + 1;\\n  res.send(String(req.session.views));\\n});",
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
    "question": "Что меняется здесь при saveUninitialized: false?\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\\napp.get(\"/plain\", (req, res) => res.send(\"hi\"));\\napp.get(\"/set\", (req, res) => { req.session.user = \"a\"; res.send(\"ok\"); });",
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
    "question": "Что делает маршрут /out?\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\\napp.get(\"/out\", (req, res) => {\\n  req.session.destroy(() => res.redirect(\"/\"));\\n});",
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
    "question": "Какой файл будет отрисован при GET /?\\napp.set(\"view engine\", \"pug\");\\napp.set(\"views\", \"./templates\");\\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"Hi\" }));",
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
    "question": "Что позволяет эта регистрация движка?\\napp.engine(\"tpl\", (file, options, callback) => {\\n  callback(null, \"<h1>\" + options.title + \"</h1>\");\\n});\\napp.set(\"view engine\", \"tpl\");",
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
    "question": "Где доступна переменная user в отрисованном шаблоне?\\napp.get(\"/dash\", (req, res) => {\\n  res.locals.user = \"Ada\";\\n  res.render(\"dash\");\\n});",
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
    "question": "Какую директиву Cache-Control отправляет эта статическая настройка для /app.css?\\napp.use(express.static(\"public\", { maxAge: 3600000 }));",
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
    "question": "Какой будет ответ на GET /.env?\\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\\napp.get(\"*\", (req, res) => res.send(\"fallback\"));",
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
    "question": "Что делает эта проверка пароля?\\napp.post(\"/login\", async (req, res) => {\\n  const ok = await bcrypt.compare(req.body.password, user.hash);\\n  res.send(ok ? \"welcome\" : \"denied\");\\n});",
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
    "question": "Что нужно зарегистрировать перед этим маршрутом, чтобы заполнялось свойство req.user?\\napp.get(\"/me\", (req, res) => {\\n  res.json({ user: req.user || null });\\n});",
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
    "question": "Куда ведёт неудачный локальный вход?\\napp.post(\"/login\", passport.authenticate(\"local\", {\\n  failureRedirect: \"/login\",\\n  successRedirect: \"/dash\"\\n}));",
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
    "question": "Что видит браузер при запросе с другого источника?\\napp.use(cors({ origin: \"https://client.example\" }));\\napp.get(\"/data\", (req, res) => res.json({ ok: true }));",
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
    "question": "Что middleware cors() по умолчанию отправляет для перекрёстных запросов?\\napp.use(cors());\\napp.get(\"/api\", (req, res) => res.json({ ok: true }));",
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
    "question": "Какой заголовок ответа добавляет эта настройка?\\nconst helmet = require(\"helmet\");\\napp.use(helmet());\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "Какой заголовок контролирует эта конфигурация Helmet?\\napp.use(helmet.contentSecurityPolicy({\\n  directives: { defaultSrc: ['self'] }\\n}));",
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
    "question": "Какой статус получит 101-й запрос за 15 минут?\\nconst limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });\\napp.use(\"/api\", limiter);\\napp.get(\"/api/x\", (req, res) => res.send(\"ok\"));",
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
    "question": "Что отправляет этот ограничитель после исчерпания квоты?\\napp.use(rateLimit({\\n  windowMs: 60000,\\n  max: 5,\\n  message: \"slow down\"\\n}));",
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
    "question": "Какой заголовок отсутствует в этом ответе?\\napp.disable(\"x-powered-by\");\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "Что такое req.protocol за одним доверенным прокси с TLS?\\napp.set(\"trust proxy\", 1);\\napp.get(\"/p\", (req, res) => res.send(req.protocol));",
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
    "question": "Какое тело возвращает GET /boom?\\napp.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\\napp.use((err, req, res, next) => {\\n  res.status(500).send(err.message);\\n});",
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
    "question": "Что происходит в Express 5 при GET /fail?\\napp.get(\"/fail\", async (req, res) => {\\n  throw new Error(\"nope\");\\n});\\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "Какой статус отправляет GET /missing?\\napp.get(\"/missing\", (req, res, next) => {\\n  const err = new Error(\"missing\");\\n  err.status = 404;\\n  next(err);\\n});",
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
    "question": "В каком свойстве находится загруженный файл?\\nconst upload = multer({ dest: \"uploads/\" });\\napp.post(\"/avatar\", upload.single(\"avatar\"), (req, res) => {\\n  res.send(req.file.filename);\\n});",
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
    "question": "Что происходит при POST /data с телом { bad json?\\napp.use(express.json());\\napp.post(\"/data\", (req, res) => res.json(req.body));\\napp.use((err, req, res, next) => res.status(400).send(\"bad json\"));",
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
    "question": "Что такое req.body.a.b при POST a[b]=c?\\napp.use(express.urlencoded({ extended: false }));\\napp.post(\"/f\", (req, res) => res.json(req.body));",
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
    "question": "Что такое req.body при POST /raw с Content-Type text/plain?\\napp.use(express.json());\\napp.post(\"/raw\", (req, res) => res.json(req.body || null));",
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
    "question": "Что отправляет GET /user/42?\\napp.get(\"/user/:id\", (req, res) => {\\n  res.send(req.params.id + 1);\\n});",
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
    "question": "Что отправляется для GET /s?tag=js&tag=node?\\napp.get(\"/s\", (req, res) => {\\n  res.json(req.query.tag);\\n});",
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
    "question": "Какой обработчик выполняется для GET /admin?\\napp.get(\"/admin\", (req, res, next) => {\\n  next(\"route\");\\n  res.send(\"first\");\\n});\\napp.get(\"/admin\", (req, res) => res.send(\"second\"));",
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
    "question": "Что такое req.params.id внутри дочернего роутера?\\nconst r = express.Router({ mergeParams: true });\\nr.get(\"/:id\", (req, res) => res.send(req.params.id));\\napp.use(\"/org/:id\", r);",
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
    "question": "Что возвращает req.ip без этой настройки?\\napp.set(\"trust proxy\", false);\\napp.get(\"/ip\", (req, res) => res.send(req.ip));",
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
    "question": "Какое тело ответа у GET /stream?\\napp.get(\"/stream\", (req, res) => {\\n  res.write(\"a\");\\n  res.write(\"b\");\\n  res.end(\"c\");\\n});",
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
    "question": "Что предоставляет это middleware?\\napp.use(morgan(\"tiny\"));\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "Что нужно этому тесту?\\nconst request = require(\"supertest\");\\nconst app = require(\"../app\");\\ntest(\"ok\", async () => {\\n  const res = await request(app).get(\"/\");\\n  expect(res.status).toBe(200);\\n});",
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
    "question": "Какой файл в сгенерированном приложении bin/www использует для запуска сервера?\\nconst app = require(\"../app\");\\nconst server = app.listen(app.get(\"port\"));",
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
    "question": "Что делает этот обработчик завершения работы?\\nprocess.on(\"SIGTERM\", () => {\\n  server.close(() => process.exit(0));\\n});",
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
    "question": "Какова цель этого шаблона?\\nconst cluster = require(\"cluster\");\\nif (cluster.isMaster) {\\n  for (let i = 0; i < 4; i++) cluster.fork();\\n} else { require(\"./app\").listen(3000); }",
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
    "question": "Что здесь меняет NODE_ENV=production?\\napp.set(\"view engine\", \"pug\");\\napp.set(\"views\", \"./views\");\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "Какой импорт даёт типы для этого обработчика на TypeScript?\\nimport type { Request, Response } from \"express\";\\nfunction home(req: Request, res: Response) {\\n  res.send(req.path);\\n}",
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
    "question": "Что делает вторая отрисовка?\\napp.set(\"view engine\", \"pug\");\\napp.get(\"/a\", (req, res) => res.render(\"page\"));\\napp.get(\"/b\", (req, res) => res.render(\"page\"));",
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
    "question": "Что будет напечатано в шаблоне для этого маршрута?\\napp.locals.site = \"Example\";\\napp.get(\"/\", (req, res) => {\\n  res.locals.page = \"Home\";\\n  res.render(\"index\");\\n});",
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
    "question": "Что отдаётся для GET / здесь?\\napp.use(express.static(\"public\", { index: \"home.html\" }));",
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
    "question": "Чем следует заменить TODO, чтобы защитить эту cookie в production?\\napp.get(\"/set\", (req, res) => {\\n  res.cookie(\"sid\", value, { httpOnly: true,\\n    secure: true, sameSite: \"strict\" });\\n  res.send(\"ok\");\\n});",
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
    "question": "Почему эта cookie сессии может не отправляться после развёртывания?\\napp.set(\"trust proxy\", 1);\\napp.use(session({ secret: \"s\", resave: false,\\n  saveUninitialized: false,\\n  cookie: { secure: true } }));",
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
    "question": "Что создаёт express.Router()?",
    "options": [
      "Движок шаблонов",
      "Модульный монтируемый набор middleware и маршрутов",
      "Сервер статических файлов",
      "Модель базы данных"
    ],
    "correctIndex": 1,
    "explanation": "Роутер — это изолированное мини-приложение, которое можно смонтировать на приложение, чтобы организовать маршруты по функциональным областям.",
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
    "question": "Где express-session по умолчанию хранит данные сессии?",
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
    "question": "Какое утверждение верно?\\nconst admin = express();\\nadmin.get(\"/users\", (req, res) => res.send(\"admin\"));\\napp.use(\"/admin\", admin);",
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
    "question": "Что отправляется для GET /admin/panel?\\nconst admin = express();\\nadmin.get(\"/panel\", (req, res) => res.send(admin.mountpath));\\napp.use(\"/admin\", admin);",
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
    "question": "Что будет выведено в журнал для GET /api/items?\\napp.use(\"/api\", (req, res, next) => {\\n  console.log(req.url);\\n  next();\\n});",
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
    "question": "Что отправляется для GET /secret?\\napp.use((req, res) => res.send(\"first\"));\\napp.get(\"/secret\", (req, res) => res.send(\"route\"));",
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
    "question": "Что происходит, когда этот маршрут отклоняется?\\napp.get(\"/x\", async (req, res) => {\\n  throw new Error(\"boom\");\\n});\\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "Какая обёртка нужна в Express 4?\\napp.get(\"/x\", wrap(async (req, res) => {\\n  await Promise.reject(new Error(\"boom\"));\\n}));",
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
    "question": "Какое тело отправляет этот маршрут?\\napp.get(\"/stream\", (req, res) => {\\n  res.write(\"a\");\\n  res.write(\"b\");\\n  res.end();\\n});",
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
    "question": "Как доставляется ответ?\\napp.get(\"/file\", (req, res) => {\\n  fs.createReadStream(\"big.txt\").pipe(res);\\n});",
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
    "question": "Что возвращает req.ip?\\napp.set(\"trust proxy\", 1);\\napp.get(\"/ip\", (req, res) => res.send(req.ip));\\n// X-Forwarded-For: 203.0.113.9",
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
    "question": "Что такое req.protocol?\\napp.set(\"trust proxy\", true);\\napp.get(\"/p\", (req, res) => res.send(req.protocol));\\n// X-Forwarded-Proto: https",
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
    "question": "Какая команда запускает четыре экземпляра Express?\\n// app.js экспортирует приложение Express\\npm2 start app.js -i 4",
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
    "question": "Что делает этот обработчик?\\nconst server = app.listen(3000);\\nprocess.on(\"SIGTERM\", () => server.close());",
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
    "question": "Какое изменение сообщает о дренировании во время завершения?\\nlet ready = true;\\napp.get(\"/health\", (req, res) =>\\n  res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));",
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
    "question": "Какие файлы создаёт генератор?\\n// express myapp\\n// cd myapp && npm install",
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
    "question": "Какая команда использует шаблоны EJS?\\nexpress --view=ejs myapp",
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
    "question": "Какая строка выполняет запрос?\\nconst request = require(\"supertest\");\\nrequest(app).get(\"/\").expect(200, done);",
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
    "question": "Что проверяет это утверждение?\\nrequest(app).post(\"/echo\").send({ a: 1 })\\n  .expect(200)\\n  .expect({ a: 1 }, done);",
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
    "question": "Как следует запускать это приложение в production?\\n// app.js считывает process.env.PORT\\napp.listen(process.env.PORT || 3000);",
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
    "question": "Что даёт эта настройка за Nginx?\\napp.set(\"trust proxy\", 1);\\napp.listen(3000);",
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
    "question": "Какой формат даёт журналы в стиле Apache?\\napp.use(morgan(\"combined\"));",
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
    "question": "Куда morgan пишет по умолчанию?\\napp.use(morgan(\"tiny\"));",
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
    "question": "Что делает это middleware?\\napp.use(compression());\\napp.get(\"/data\", (req, res) => res.json(bigObject));",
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
    "question": "Какая строка кэширует скомпилированные шаблоны?\\napp.set(\"view engine\", \"pug\");\\napp.set(\"view cache\", true);",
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
    "question": "Какой импорт типизирует обработчик ниже?\\nimport { Request, Response } from \"express\";\\napp.get(\"/\", (req: Request, res: Response) => {\\n  res.send(\"ok\");\\n});",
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
    "question": "Что будет выведено в журнал для GET /a?\\napp.use((req, res, next) => { console.log(\"one\"); next(); });\\napp.get(\"/a\", (req, res) => { console.log(\"two\"); res.send(\"ok\"); });",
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
    "question": "Какой обработчик перехватывает ошибку?\\napp.get(\"/bad\", (req, res, next) => next(new Error(\"bad\")));\\napp.use((err, req, res, next) => res.status(400).send(err.message));",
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
    "question": "Что возвращает GET /api/users?\\nconst router = express.Router();\\nrouter.get(\"/users\", (req, res) => res.json([]));\\napp.use(\"/api\", router);",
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
    "question": "Что отправляется для GET /users/42?\\napp.get(\"/users/:id\", (req, res) => res.send(req.params.id));",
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
    "question": "Что отправляется для GET /search?q=node?\\napp.get(\"/search\", (req, res) => res.send(req.query.q));",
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
    "question": "Что содержит req.body при JSON POST?\\napp.use(express.json());\\napp.post(\"/echo\", (req, res) => res.json(req.body));\\n// body: { \"x\": 1 }",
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
    "question": "Какое middleware разбирает POST-запросы HTML-форм?\\napp.use(express.urlencoded({ extended: true }));",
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
    "question": "Какой вариант принимает один загружаемый файл с именем avatar?\\nconst upload = multer({ dest: \"uploads/\" });\\napp.post(\"/upload\", upload.single(\"avatar\"), (req, res) => res.send(\"ok\"));",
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
    "question": "Что это middleware добавляет в запрос?\\napp.use(session({ secret: \"s\", resave: false,\\n  saveUninitialized: false }));",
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
    "question": "Какой заголовок добавляется по умолчанию?\\napp.use(cors());",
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
    "question": "Какой заголовок может установить helmet?\\napp.use(helmet());",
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
    "question": "Что отдаётся для GET /style.css?\\napp.use(express.static(\"public\"));",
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
    "question": "Какой движок отрисовывает представление?\\napp.set(\"view engine\", \"pug\");\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "Какую cookie не может прочитать клиентский JavaScript?\\nres.cookie(\"sid\", \"abc\", { httpOnly: true });",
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
    "question": "Что ограничивает этот вызов?\\napp.use(rateLimit({ windowMs: 60000, max: 5 }));",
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
    "question": "Какой статус отправляет этот маршрут при неудаче?\\napp.post(\"/login\", (req, res) => {\\n  if (!valid(req.body)) return res.status(401).send(\"no\");\\n  res.send(\"yes\");\\n});",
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
    "question": "Что регистрирует passport.use?\\npassport.use(new LocalStrategy(verify));",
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
    "question": "Какой экспорт предоставляет пользовательский движок?\\n// my-engine.js\\nexports.__express = function (path, options, cb) {\\n  cb(null, \"<h1>ok</h1>\");\\n};",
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
    "question": "Какая переменная видна в шаблоне?\\napp.locals.site = \"Example\";\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "Что отправляется для GET /a/b?\\napp.get(\"/a/b\", (req, res) => res.send(req.path));",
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
    "question": "Что определяет эта строка?\\napp.set(\"port\", process.env.PORT || 3000);",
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
    "question": "Какой статус отправляется?\\napp.get(\"/missing\", (req, res) => res.status(404).send(\"gone\"));",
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
    "question": "Что отправляется для GET /err?\\napp.get(\"/err\", (req, res, next) => next(\"oops\"));\\napp.use((err, req, res, next) => res.status(500).send(String(err)));",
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
    "question": "Какой заголовок удаляется?\\napp.disable(\"x-powered-by\");",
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
    "question": "Что предоставляет эта конечная точка?\\napp.get(\"/healthz\", (req, res) => res.status(200).send(\"ok\"));",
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
  }
];
