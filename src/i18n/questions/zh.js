// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "调用 express() 会返回什么？",
    "options": [
      "一个带有路由和中间件方法的应用程序函数",
      "一个监听中的 HTTP 服务器",
      "一个已挂载在 /api 的 Router",
      "一个 JSON 请求体解析中间件"
    ],
    "correctIndex": 0,
    "explanation": "express() 工厂函数会创建一个 Express 应用程序，它是一个函数，同时还公开了 get、use、set 和 listen 等方法。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "app.listen(3000) 会做什么？",
    "options": [
      "创建一个新的 Router 实例",
      "仅设置应用程序的端口设置",
      "绑定并监听 3000 端口，并返回 HTTP 服务器",
      "立即关闭服务器"
    ],
    "correctIndex": 2,
    "explanation": "app.listen 会把应用程序绑定到一个端口，并返回一个 http.Server 实例，可用于后续配置或关闭操作。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "哪个方法可以设置环境等应用程序设置？",
    "options": [
      "app.enable()",
      "app.locals()",
      "app.param()",
      "app.set()"
    ],
    "correctIndex": 3,
    "explanation": "app.set(name, value) 用于设置应用程序配置；app.enable 和 app.disable 是布尔设置的快捷方式。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "app.locals 有什么用途？",
    "options": [
      "注册错误处理中间件",
      "存储可在整个应用和视图中访问的持久局部变量",
      "解析请求体",
      "配置静态文件缓存"
    ],
    "correctIndex": 1,
    "explanation": "赋给 app.locals 的属性会在应用的生命周期内一直存在，并合并进 res.locals，因此可供模板使用。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "locals"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "app.disable(\"x-powered-by\") 会产生什么效果？",
    "options": [
      "禁用所有中间件",
      "关闭路由功能",
      "移除 X-Powered-By 响应头",
      "禁用 Cookie 解析"
    ],
    "correctIndex": 2,
    "explanation": "Express 默认会发送 X-Powered-By 响应头；禁用 x-powered-by 设置后，该响应头就不再出现在响应中。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "security"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "对于通过 app.use(\"/admin\", admin) 挂载的子应用，admin.mountpath 包含什么？",
    "options": [
      "完整的请求 URL",
      "子应用挂载的路径或多个路径",
      "始终为根路径 /",
      "端口号"
    ],
    "correctIndex": 1,
    "explanation": "app.mountpath 保存子应用的挂载路径或多个路径，而 req.baseUrl 则在请求中公开匹配到的路径。",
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
    "question": "普通 Express 中间件函数的签名是什么？",
    "options": [
      "(req, res, next)",
      "(err, req, res, next)",
      "(req, res)",
      "(app, req, res)"
    ],
    "correctIndex": 0,
    "explanation": "普通中间件接收 request、response 和 next；参数个数为四的函数会被专门识别为错误处理中间件。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "在中间件内调用 next() 会做什么？",
    "options": [
      "立即结束响应",
      "重启应用程序",
      "抛出一个错误",
      "把控制权传递给下一个匹配的中间件或路由"
    ],
    "correctIndex": 3,
    "explanation": "next() 会继续执行中间件链；如果把错误传给 next，就会跳过剩余的非错误中间件并进入错误处理。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Express 中间件函数按什么顺序执行？",
    "options": [
      "按名称字母顺序",
      "按注册顺序的逆序",
      "每个请求的随机顺序",
      "按注册的顺序"
    ],
    "correctIndex": 3,
    "explanation": "中间件按注册顺序依次执行，因此把中间件放在路由之前还是之后，会决定处理函数是否运行。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "app.use(\"/api\", fn) 会匹配哪些请求？",
    "options": [
      "路径以 /api 开头的所有 HTTP 方法请求",
      "仅 GET /api 请求",
      "仅带有 JSON 请求体的请求",
      "仅错误响应"
    ],
    "correctIndex": 0,
    "explanation": "带有路径的 app.use 会匹配所有 HTTP 方法及该前缀开头的任意路径，并且在回调内的 req.url 中会去掉挂载路径。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Express 如何识别错误处理中间件？",
    "options": [
      "通过以 error 开头的名称",
      "通过参数个数为四的函数 (err, req, res, next)",
      "通过使用 app.error() 注册",
      "通过它返回的 HTTP 状态码"
    ],
    "correctIndex": 1,
    "explanation": "Express 通过函数的参数个数来区分错误中间件：函数必须声明四个参数，即使 next 没有实际使用也是如此。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "以下哪项是 Express 的内置中间件？",
    "options": [
      "morgan()",
      "helmet()",
      "express.json()",
      "multer()"
    ],
    "correctIndex": 2,
    "explanation": "express.json、express.urlencoded、express.static 和 express.Router 是内置的；morgan、helmet 和 multer 是独立的包。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "body-parsers"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "哪个方法为某个路径上的 GET 请求注册处理函数？",
    "options": [
      "app.post()",
      "app.get()",
      "app.use()",
      "app.all()"
    ],
    "correctIndex": 1,
    "explanation": "app.get 会把指定路径上的 GET 请求映射到一个或多个处理函数。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "app.all(\"/secret\", fn) 会做什么？",
    "options": [
      "仅匹配 ALL 聚合请求",
      "仅匹配已通过身份验证的用户",
      "注册一个兜底的 404 处理函数",
      "匹配 /secret 上的所有 HTTP 方法"
    ],
    "correctIndex": 3,
    "explanation": "app.all 会把某个处理函数应用到一条路径上的所有 HTTP 方法，适合用于共享的守卫或该路由的中间件。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "app.route(\"/book\") 提供了什么？",
    "options": [
      "一个新的子应用程序",
      "一个静态文件目录",
      "一个可链式调用的路由对象，支持同一路径的多种方法",
      "一个错误处理函数工厂"
    ],
    "correctIndex": 2,
    "explanation": "app.route 返回单个路由实例，支持 .get() 和 .post() 这样的链式调用，减少重复的路径声明。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "用 app.get 声明的路由路径与用 app.use 声明的前缀有什么不同？",
    "options": [
      "路由路径必须匹配完整路径，而 app.use 匹配开头的路径段前缀",
      "两者的行为完全相同",
      "app.use 只处理 POST 请求",
      "app.get 只处理错误"
    ],
    "correctIndex": 0,
    "explanation": "路由路径会与完整路径进行匹配，而 app.use 把路径视为挂载前缀，并会从 req.url 中去掉这一部分。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "mounting"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "在 Express 5 中，通配符路由应该如何书写？",
    "options": [
      "app.get(\"*\", fn)",
      "app.get(\"**\", fn)",
      "app.get(\"/*splat\", fn)",
      "app.get(\"\", fn)"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 使用 path-to-regexp v8，其中通配符必须命名，例如 /*splat 或 /{*splat}；不带名称的 * 形式已不再有效。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "在路由处理函数中，req.params 包含什么？",
    "options": [
      "查询字符串的值",
      "从路径中捕获的命名路由参数",
      "请求头",
      "解析后的 Cookie"
    ],
    "correctIndex": 1,
    "explanation": "req.params 是一个对象，其键是匹配路由路径中声明的命名片段，例如 :id。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "app.param(\"id\", fn) 回调什么时候运行？",
    "options": [
      "仅在没有路由匹配时",
      "仅在应用程序启动时运行一次",
      "响应发送之后",
      "在包含 :id 的路径的路由处理函数之前运行，且每当该参数出现时都会运行"
    ],
    "correctIndex": 3,
    "explanation": "只要某条路由匹配到包含该参数的路径，就会运行 param 回调，并且它在路由处理函数之前运行，便于进行校验或加载数据。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "当 URL 包含百分号编码时，req.params 中捕获的值会怎样处理？",
    "options": [
      "会被自动解码",
      "会保持百分号编码形式",
      "会被转换为数字",
      "会被丢弃"
    ],
    "correctIndex": 0,
    "explanation": "Express 会自动解码路径参数，所以像 a%20b 这样的路径段在 req.params 中会以字符串 a b 的形式出现。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "哪个属性可获取请求已解析的查询字符串？",
    "options": [
      "req.query",
      "req.params",
      "req.body",
      "req.headers"
    ],
    "correctIndex": 0,
    "explanation": "req.query 包含已解析的查询字符串参数；Express 会使用配置的查询解析器对其进行解析。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "在 Express 5 中，关于 req.query 以下哪项是正确的？",
    "options": [
      "它是一个可赋值的属性，可以被替换",
      "它只在 POST 请求时存在",
      "它是一个 getter，赋值会被忽略或在严格模式下报错",
      "它始终返回数组"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 把 req.query 定义为 getter，因此会在访问时才解析取值，代码应该读取它而不是向它赋值。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Express 应用中的 req.body 由什么填充？",
    "options": [
      "路由路径",
      "查询字符串",
      "响应对象",
      "express.json() 等请求体解析中间件"
    ],
    "correctIndex": 3,
    "explanation": "Express 默认不会解析请求体；express.json 和 express.urlencoded 这类中间件会读取数据流并填充 req.body。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "req.headers 中的键是如何存储的？",
    "options": [
      "保留客户端发送的原始混合大小写",
      "小写形式",
      "大写形式",
      "原始请求头行的数组"
    ],
    "correctIndex": 1,
    "explanation": "Express 呈现请求头时使用小写的键，而 req.get 可以不区分大小写地查找请求头。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "哪个请求方法可以不区分大小写地读取请求头？",
    "options": [
      "仅 req.header()",
      "req.headers.get()",
      "req.get()",
      "req.readHeader()"
    ],
    "correctIndex": 2,
    "explanation": "req.get(field)（也可写作 req.header(field)）不论大小写都能返回指定名称的请求头。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "在挂载于 /admin 的路由器内部，针对 GET /admin/users 请求，req.path 返回什么？",
    "options": [
      "/admin/users",
      "/users",
      "admin/users",
      "完整的绝对 URL"
    ],
    "correctIndex": 1,
    "explanation": "req.path 反映的是已挂载处理函数内部裁剪后的 req.url，而 req.originalUrl 保留原始的 /admin/users 值。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "哪个请求属性包含中间件或路由器的挂载路径？",
    "options": [
      "req.baseUrl",
      "req.path",
      "req.originalUrl",
      "req.route"
    ],
    "correctIndex": 0,
    "explanation": "req.baseUrl 是路由器或中间件的挂载路径，并且已匹配的路由路径会从 req.url 中移除。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "要让 req.ip 反映 X-Forwarded-For 请求头中的客户端地址，需要满足什么条件？",
    "options": [
      "不需要任何条件，它始终会被采用",
      "添加一个 Cookie 解析器",
      "设置 json spaces",
      "启用 trust proxy 设置"
    ],
    "correctIndex": 3,
    "explanation": "只有配置了 trust proxy 设置时，Express 才信任代理请求头；否则 req.ip 就是直接套接字地址。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "res.send(\"hello\") 默认设置什么 Content-Type？",
    "options": [
      "application/json",
      "text/plain",
      "application/octet-stream",
      "text/html"
    ],
    "correctIndex": 3,
    "explanation": "当传入字符串时，res.send 默认使用 text/html；传入 Buffer 或对象则会得到不同的内容类型。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "res.json({ ok: true }) 会做什么？",
    "options": [
      "以 application/json 内容类型发送 JSON 字符串",
      "重定向到 /ok",
      "设置一个 JSON Cookie",
      "把请求体解析为 JSON"
    ],
    "correctIndex": 0,
    "explanation": "res.json 会用 JSON.stringify 序列化该值，并把 Content-Type 响应头设置为 application/json。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "哪个响应方法在发送前设置 HTTP 状态码？",
    "options": [
      "res.code()",
      "res.status()",
      "res.httpStatus()",
      "res.header()"
    ],
    "correctIndex": 1,
    "explanation": "res.status(code) 会设置状态码并返回响应对象，从而支持像 res.status(404).send() 这样的链式调用。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "res.redirect(\"/login\") 默认使用什么状态码？",
    "options": [
      "200",
      "301",
      "302",
      "404"
    ],
    "correctIndex": 2,
    "explanation": "res.redirect 默认使用 302 Found；也可以通过第一个参数传入不同的状态码。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "res.sendFile() 对路径有什么要求？",
    "options": [
      "必须是 URL 路径",
      "必须是绝对路径，除非设置了 root 选项",
      "必须以 .html 结尾",
      "必须位于 public/ 目录下"
    ],
    "correctIndex": 1,
    "explanation": "res.sendFile 要求提供绝对路径，或提供 root 选项来解析相对路径，并且它会把文件以流的方式发送给客户端。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "res.type(\"json\") 会做什么？",
    "options": [
      "从请求中解析 JSON",
      "发送一个 JSONP 响应",
      "更改响应状态",
      "把 Content-Type 设置为 application/json"
    ],
    "correctIndex": 3,
    "explanation": "res.type 根据 MIME 类型或扩展名设置 Content-Type 响应头，因此 json 会映射为 application/json。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "res.end() 会做什么？",
    "options": [
      "关闭 HTTP 服务器",
      "以错误方式终止中间件链",
      "结束响应过程，可选择携带少量响应体",
      "仅刷新请求头"
    ],
    "correctIndex": 2,
    "explanation": "res.end 是 Node 底层的响应方法，用于结束响应；大多数处理函数更倾向于使用 res.send 或 res.json。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "express.Router() 会创建什么？",
    "options": [
      "一个带有自身中间件和路由的迷你应用程序",
      "一个独立的 HTTP 服务器",
      "一个请求体解析器",
      "一个模板引擎"
    ],
    "correctIndex": 0,
    "explanation": "Router 是中间件和路由的独立集合，可以挂载到应用或其他路由器中。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "传入 router.use 的路径如何被解释？",
    "options": [
      "作为必须匹配整个 URL 的完整路由",
      "仅作为正则表达式",
      "作为相对于路由器挂载位置的挂载前缀",
      "作为响应头过滤器"
    ],
    "correctIndex": 2,
    "explanation": "router.use 的路径相对于路由器的挂载点，并作为所有方法的前缀生效。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "为什么要用 express.Router({ mergeParams: true }) 创建路由器？",
    "options": [
      "禁用子路由器中的中间件",
      "让子路由器共享父路由器的 params",
      "合并多个请求体",
      "自动启用 CORS"
    ],
    "correctIndex": 1,
    "explanation": "默认情况下，嵌套路由器无法看到父级 params；mergeParams 会把这些值复制到子路由器的 req.params 中。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "router.param(\"id\", fn) 会影响什么？",
    "options": [
      "进程中的所有应用程序",
      "仅静态文件请求",
      "仅错误响应",
      "仅在该路由器上定义且包含 :id 的路由"
    ],
    "correctIndex": 3,
    "explanation": "param 回调的作用域限定在注册它的路由器上，而 app.param 则作用于整个应用程序。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "app.use(\"/api\", router) 实现了什么？",
    "options": [
      "挂载路由器，使其路由在 /api 下可访问",
      "删除该路由器",
      "把路由器转换为仅处理错误的中间件",
      "把所有请求都发送到 /api"
    ],
    "correctIndex": 0,
    "explanation": "在 /api 挂载路由器后，其路径会相对于该前缀，并且在路由器内部 req.baseUrl 会被设置为 /api。",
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
    "question": "当处理函数调用 next(new Error(\"boom\")) 时会发生什么？",
    "options": [
      "Express 跳转到错误处理中间件",
      "下一个普通中间件运行",
      "该请求会被重试",
      "服务器会崩溃"
    ],
    "correctIndex": 0,
    "explanation": "向 next 传递 \"route\" 以外的任何值，都会让调用栈进入错误模式，并去寻找四参数的错误处理中间件。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "错误处理中间件应该注册在什么位置？",
    "options": [
      "所有路由之前",
      "仅在第一条路由内部",
      "所有路由和其他中间件之后",
      "在另一个独立的 Express 应用程序中"
    ],
    "correctIndex": 2,
    "explanation": "错误中间件必须放在它要保护的路由之后，否则这些路由产生的错误无法传到它那里。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Express 5 如何处理被拒绝（reject）的异步处理函数？",
    "options": [
      "它忽略该拒绝",
      "它总是发送 200 响应",
      "它要求每个处理函数都使用 try/catch（这是设计使然）",
      "它会自动把拒绝转发到错误处理链"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 能检测处理函数返回的被拒绝的 Promise，并把错误传给 next，因此不再需要显式使用 try/catch。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "当没有自定义错误中间件处理错误时，Express 内置错误处理函数会发送什么？",
    "options": [
      "一个 404 页面",
      "一个 500 响应，仅在开发环境包含堆栈跟踪",
      "一个空的 200 响应",
      "重定向到 /error"
    ],
    "correctIndex": 1,
    "explanation": "默认的最终处理函数使用 500 状态码，在开发模式下会写出堆栈信息，但在生产环境中会隐藏它。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "当没有路由响应某个请求、且不存在兜底处理函数时，Express 会产生什么状态？",
    "options": [
      "200",
      "302",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "当没有任何中间件或路由发送响应时，最终处理函数会返回 404 Not Found。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "app.use(express.static(\"public\")) 会做什么？",
    "options": [
      "解析 JSON 请求体",
      "提供 public 目录中的文件",
      "渲染 public 中的模板",
      "把端口设置为 public"
    ],
    "correctIndex": 1,
    "explanation": "express.static 会从指定目录提供静态资源，并让 /style.css 这类请求映射到磁盘上的对应文件。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "请求访问目录时，express.static 的默认行为是什么？",
    "options": [
      "当 index 选项启用时，尝试提供该目录的 index.html",
      "总是返回 403",
      "以流的形式返回目录列表",
      "重定向到应用根目录"
    ],
    "correctIndex": 0,
    "explanation": "默认情况下 index 选项为 index.html，因此对目录的请求会尝试提供该文件；可以通过选项禁用或更改它。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "express.json() 默认解析哪种 Content-Type？",
    "options": [
      "text/plain",
      "multipart/form-data",
      "application/x-www-form-urlencoded",
      "application/json"
    ],
    "correctIndex": 3,
    "explanation": "express.json 只解析 Content-Type 为 application/json 的请求体；其他类型会留给其他解析器，或者 req.body 保持 undefined。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "json spaces 应用程序设置控制什么？",
    "options": [
      "JSON 解析重试次数",
      "最大请求体大小",
      "JSON 响应状态码",
      "res.json 产生的 JSON 的缩进"
    ],
    "correctIndex": 3,
    "explanation": "当设置为数字时，json spaces 会通过用相应数量的空格缩进嵌套值，让 JSON 响应以美化格式输出。",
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
    "question": "express.urlencoded 的 extended 为 true 与 false 有什么区别？",
    "options": [
      "extended 为 true 时使用 qs 并支持嵌套对象；为 false 时使用 querystring 库和扁平值",
      "没有区别",
      "false 会完全禁用请求体解析",
      "true 仅接受 JSON 负载"
    ],
    "correctIndex": 0,
    "explanation": "extended 选项选择使用 qs 库来支持丰富的嵌套对象语法，而 false 则使用 Node 的 querystring 解析，产生普通字符串值。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "这段代码会做什么？\n\n```\nconst express = require(\"express\");\nconst app = express();\napp.listen(3000);\n```",
    "options": [
      "创建但不启动服务器",
      "启动一个监听 3000 端口的 HTTP 服务器",
      "在 /3000 挂载一个路由器",
      "向每个请求发送响应"
    ],
    "correctIndex": 1,
    "explanation": "app.listen 会创建并返回一个绑定到 3000 端口的 http.Server，准备处理传入的请求。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "在这样的配置下，响应会缺少哪个响应头？\n\n```\nconst app = express();\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "禁用 x-powered-by 设置会移除 Express 通常会添加的 X-Powered-By 响应头。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "security"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "当设置了下面的配置时，对于带 X-Forwarded-For 的请求，req.ip 返回什么？\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "始终是直接的套接字地址",
      "来自可信代理请求头的客户端地址",
      "空字符串",
      "服务器端口"
    ],
    "correctIndex": 1,
    "explanation": "信任一跳代理后，Express 会读取 X-Forwarded-For，并在 req.ip 中报告转发过来的客户端地址。",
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
    "question": "哪个处理函数会响应 GET /user？\n\n```\napp.get(\"/user\", (req, res) => res.send(\"get\"));\napp.post(\"/user\", (req, res) => res.send(\"post\"));\n```",
    "options": [
      "post 处理函数",
      "两个处理函数按顺序运行",
      "都不会，会发送 404",
      "get 处理函数"
    ],
    "correctIndex": 3,
    "explanation": "请求方法决定匹配哪条路由，所以 GET 会命中 app.get 处理函数，响应体为 \"get\"。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "DELETE /secret 会得到什么响应？\n\n```\napp.all(\"/secret\", (req, res) => {\n  res.send(\"locked\");\n});\n```",
    "options": [
      "404 Not Found",
      "405 Method Not Allowed",
      "状态为 200 且响应体为 locked",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "app.all 会匹配该路径上的所有 HTTP 方法，所以 DELETE 能被处理，并以 200 状态收到响应体 locked。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "GET /book 会收到什么？\n\n```\napp.route(\"/book\")\n  .get((req, res) => res.send(\"read\"))\n  .post((req, res) => res.send(\"write\"));\n```",
    "options": [
      "read",
      "write",
      "404",
      "空响应"
    ],
    "correctIndex": 0,
    "explanation": "app.route 为同一路径链式挂载处理函数；GET 请求由 .get 处理函数提供服务，响应体为 read。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "对于 GET /a/b/c，req.params.splat 是什么？\n\n```\napp.get(\"/a/*splat\", (req, res) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "b",
      "undefined",
      "b/c",
      "a/b/c"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 中命名的通配符会捕获剩余路径段，所以对于 /a/b/c，splat 等于 b/c。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "GET /user/42 会以什么响应？\n\n```\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id);\n});\n```",
    "options": [
      "undefined",
      "42",
      "/user/42",
      "一个错误"
    ],
    "correctIndex": 1,
    "explanation": ":id 路径段把 42 以字符串形式捕获到 req.params 中，res.send 会把该值写入响应。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "GET /u/7 会以什么响应？\n\n```\napp.param(\"id\", (req, res, next, val) => {\n  req.num = Number(val);\n  next();\n});\napp.get(\"/u/:id\", (req, res) => res.json(req.num));\n```",
    "options": [
      "\"7\"",
      "null",
      "NaN",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "param 回调在路由处理函数之前运行，并存储数值 7，随后 res.json 会把它序列化为 JSON 数字。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "对于 GET /f/a%20b，req.params.id 是什么？\n\n```\napp.get(\"/f/:id\", (req, res) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "a b",
      "a%20b",
      "a+b",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Express 会解码路径参数，所以百分号编码的空格在捕获值中变成一个字面空格。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "对于 GET /s?tag=js&tag=node，响应中会以 JSON 编码什么？\n\n```\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});\n```",
    "options": [
      "[\"js\", \"node\"]",
      "\"js\"",
      "\"js,node\"",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "重复出现的查询键会被解析成数组，所以 tag 等于 [\"js\", \"node\"]，res.json 发送该数组。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "对于 GET /q?page=2 会发送什么？\n\n```\napp.get(\"/q\", (req, res) => {\n  res.send(typeof req.query.page);\n});\n```",
    "options": [
      "number",
      "object",
      "string",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "查询字符串的值是字符串，除非自定义解析器进行了转换，因此 typeof req.query.page 为 string。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "带有请求头 X-Token: abc 的 GET /h 请求，响应体是什么？\n\n```\napp.get(\"/h\", (req, res) => {\n  res.send(req.get(\"x-token\"));\n});\n```",
    "options": [
      "undefined",
      "x-token",
      "完整的请求头对象",
      "abc"
    ],
    "correctIndex": 3,
    "explanation": "req.get 不区分大小写，所以用小写查找仍能找到 X-Token 请求头的值 abc。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "对于 GET /admin/users，res.send 会输出什么？\n\n```\nconst r = express.Router();\nr.get(\"/users\", (req, res) => res.send(req.originalUrl));\napp.use(\"/admin\", r);\n```",
    "options": [
      "/users",
      "/admin/users",
      "admin",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "req.originalUrl 保留了完整的 URL，即在从 req.url 中去掉路由器挂载路径之前的原值。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "对于 GET /p?x=1，req.path 是什么？\n\n```\napp.get(\"/p\", (req, res) => {\n  res.send(req.path);\n});\n```",
    "options": [
      "/p?x=1",
      "?x=1",
      "/p",
      "x=1"
    ],
    "correctIndex": 2,
    "explanation": "req.path 只包含 URL 的路径部分，不包含查询字符串。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "对于带 Cookie: theme=dark 的请求，这个端点会收到什么？\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});\n```",
    "options": [
      "{}",
      "{\"theme\":\"dark\"}",
      "undefined",
      "\"theme=dark\""
    ],
    "correctIndex": 1,
    "explanation": "cookie-parser 会解析 Cookie 请求头，并把 theme 键填充到 req.cookies 中、值为 dark。",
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
    "question": "它会发送什么状态和响应体？\n\n```\napp.post(\"/item\", (req, res) => {\n  res.status(201).json({ ok: true });\n});\n```",
    "options": [
      "201，响应体为 {\"ok\":true}",
      "200，响应体为 {\"ok\":true}",
      "404，响应体为空",
      "201，响应体为文本 ok"
    ],
    "correctIndex": 0,
    "explanation": "res.status 设置 201 状态，res.json 则以 application/json 内容类型把对象序列化为 JSON。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "GET /old 会收到什么？\n\n```\napp.get(\"/old\", (req, res) => {\n  res.redirect(301, \"/new\");\n});\n```",
    "options": [
      "302，Location 为 /new",
      "301，响应体仅为 /new",
      "404",
      "301，Location 为 /new"
    ],
    "correctIndex": 3,
    "explanation": "把 301 作为第一个参数传入会覆盖默认的 302，并把 Location 设置为 /new。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "这里发送的内容类型是什么？\n\n```\napp.get(\"/html\", (req, res) => {\n  res.type(\"html\").send(\"<b>hi</b>\");\n});\n```",
    "options": [
      "text/plain",
      "application/json",
      "application/xml",
      "text/html"
    ],
    "correctIndex": 3,
    "explanation": "res.type(\"html\") 会在发送字符串响应体之前把 Content-Type 设置为 text/html。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "为什么这个处理函数会失败？\n\n```\napp.get(\"/file\", (req, res) => {\n  res.sendFile(\"report.pdf\");\n});\n```",
    "options": [
      "需要绝对路径或 root 选项",
      "sendFile 仅接受 URL",
      "sendFile 不能提供 PDF 文件",
      "路由方法必须是 post"
    ],
    "correctIndex": 0,
    "explanation": "sendFile 要求提供绝对路径，或者提供 root 选项来解析相对路径。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "客户端会收到什么？\n\n```\napp.get(\"/head\", (req, res) => {\n  res.set(\"X-A\", \"1\");\n  res.end();\n});\n```",
    "options": [
      "响应体为 \"X-A: 1\"",
      "响应头为 X-A: 1，响应体为空",
      "404 响应",
      "一个 JSON 对象"
    ],
    "correctIndex": 1,
    "explanation": "res.set 写入响应头，res.end 则在没有响应体的情况下结束响应，状态保持 200。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "请求 GET / 时会记录什么日志？\n\n```\napp.use((req, res, next) => {\n  console.log(\"before\");\n  next();\n});\napp.get(\"/\", (req, res) => {\n  console.log(\"route\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "先 route 后 before",
      "仅 route",
      "先 before 后 route",
      "仅 before"
    ],
    "correctIndex": 2,
    "explanation": "app.use 中间件先注册，因此它会先记录 before，再调用 next 把控制权传给路由。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "GET /x 会得到什么响应？\n\n```\napp.use((req, res, next) => {\n  res.send(\"stop\");\n});\napp.get(\"/x\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "route",
      "stop",
      "先 stop 后 route",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "该中间件发送响应但没有调用 next，所以执行链停止，路由永远不会被执行。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "哪些请求会运行这个函数？\n\n```\napp.use(\"/api\", (req, res, next) => {\n  console.log(\"api\");\n  next();\n});\n```",
    "options": [
      "仅 GET /api",
      "仅 POST /api",
      "仅带有 JSON 请求体的请求",
      "以 /api 开头的路径下的所有方法请求"
    ],
    "correctIndex": 3,
    "explanation": "带路径的 app.use 会匹配所有方法和任意路径前缀，因此 /api/users 也会触发该中间件。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "当 POST / 的请求体为 { bad json 时会发生什么？\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body));\n```",
    "options": [
      "req.body 是原始字符串",
      "空的 200 响应",
      "通过错误处理函数或默认处理函数返回 400 响应",
      "服务器重启"
    ],
    "correctIndex": 2,
    "explanation": "express.json 会以状态 400 的 SyntaxError 拒绝格式错误的 JSON，并把它转发到错误处理链。",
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
    "question": "GET /api/x 会以什么响应？\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"ok\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "ok",
      "404",
      "Cannot GET /x",
      "重定向到 /api"
    ],
    "correctIndex": 0,
    "explanation": "路由器路径 /x 相对于 /api 挂载点，因此该路由匹配 GET /api/x 并发送 ok。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "日志中间件什么时候运行？\n\n```\nconst r = express.Router();\nr.use((req, res, next) => {\n  console.log(\"hit\");\n  next();\n});\nr.get(\"/a\", (req, res) => res.send(\"a\"));\napp.use(\"/r\", r);\n```",
    "options": [
      "仅对于 GET /r/a",
      "仅对于错误",
      "对于 /r 下的任意请求，在路由处理函数之前运行",
      "响应发送之后"
    ],
    "correctIndex": 2,
    "explanation": "没有路径的 router.use 会在每个进入该路由器的请求上运行，并且在路由之前执行，与 HTTP 方法无关。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "子处理函数中缺少哪个 req.params 键？\n\n```\nconst r = express.Router();\nr.get(\"/:tab\", (req, res) => res.json(req.params));\napp.use(\"/u/:id\", r);\n```",
    "options": [
      "tab",
      "id",
      "都不缺少",
      "都缺少"
    ],
    "correctIndex": 1,
    "explanation": "没有 mergeParams 时，子路由器不会继承父级的 :id 值，因此 req.params 中只有 tab。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "PUT /item 会收到什么？\n\n```\nconst r = express.Router();\nr.route(\"/item\")\n  .get((req, res) => res.send(\"get\"))\n  .put((req, res) => res.send(\"put\"));\napp.use(r);\n```",
    "options": [
      "get",
      "404",
      "一个错误",
      "put"
    ],
    "correctIndex": 3,
    "explanation": "链式路由为每种方法注册了独立的处理函数，所以 PUT 由 put 处理函数响应。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "GET /boom 会得到什么响应？\n\n```\napp.get(\"/boom\", () => {\n  throw new Error(\"x\");\n});\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});\n```",
    "options": [
      "500，响应体为 x",
      "404",
      "200，响应体为 x",
      "生产环境下的堆栈跟踪"
    ],
    "correctIndex": 0,
    "explanation": "抛出的错误进入四参数错误处理中间件，该中间件以 500 状态和错误消息作为响应体进行发送。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Express 5 会如何处理这个处理函数？\n\n```\napp.get(\"/async\", async (req, res) => {\n  throw new Error(\"fail\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "该拒绝会被转发到错误处理中间件",
      "该拒绝会被忽略且请求挂起",
      "它会自动发送 200",
      "它需要手动编写 next(err)"
    ],
    "correctIndex": 0,
    "explanation": "Express 5 会把处理函数返回的被拒绝 Promise 转发到错误处理链，因此中间件会以 500 状态响应 fail。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "调用 next(err) 后哪个函数会运行？\n\n```\napp.get(\"/a\", (req, res, next) => next(new Error(\"bad\")));\napp.use((req, res) => res.send(\"normal\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "普通的 app.use 处理函数",
      "两个处理函数都会运行",
      "四参数错误处理函数",
      "都不会运行"
    ],
    "correctIndex": 2,
    "explanation": "带错误调用 next 会跳过普通中间件并进入错误中间件，该中间件以 400 状态响应 bad。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "GET /missing 会返回什么？\n\n```\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\napp.use((req, res) => res.status(404).send(\"nope\"));\n```",
    "options": [
      "ok",
      "500",
      "302 重定向",
      "404，响应体为 nope"
    ],
    "correctIndex": 3,
    "explanation": "最后放置的兜底中间件会处理未匹配的路径，并显式发送 404 响应。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "GET /style.css 会返回什么？\n\n```\napp.use(express.static(\"public\"));\n\n// public/style.css exists\n```",
    "options": [
      "404",
      "public/style.css 的内容",
      "一个 JSON 对象",
      "index.html 文件"
    ],
    "correctIndex": 1,
    "explanation": "express.static 会把 URL 路径映射到 public 目录中的文件，并把该文件以流的方式发送给客户端。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "当 public/index.html 存在时，GET / 会返回什么？\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "404",
      "目录列表",
      "public/index.html",
      "空的 200 响应"
    ],
    "correctIndex": 2,
    "explanation": "静态中间件默认使用 index.html 作为目录索引，因此根 URL 会返回该文件。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "静态文件会设置哪个 Cache-Control 指令？\n\n```\napp.use(express.static(\"public\", { maxAge: \"1d\" }));\n```",
    "options": [
      "no-cache",
      "max-age=86400",
      "max-age=1",
      "must-revalidate"
    ],
    "correctIndex": 1,
    "explanation": "maxAge 选项会被换算为秒，因此一天变成 Cache-Control 响应头中的 max-age=86400。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "对于请求体为 {\"a\":1} 的 JSON POST，req.body.a 是什么？\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body.a));\n```",
    "options": [
      "1",
      "undefined",
      "\"1\"",
      "一个错误"
    ],
    "correctIndex": 0,
    "explanation": "express.json 会解析 application/json 负载，并把对象放进 req.body，因此数值属性 a 为 1。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "对于 Content-Type 为 text/plain 的 POST 会发生什么？\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body ?? null));\n```",
    "options": [
      "文本会被解析到 req.body 中",
      "总是发送 400 错误",
      "文本会被转换为 JSON",
      "该中间件不会设置 req.body，因此发送 null"
    ],
    "correctIndex": 3,
    "explanation": "express.json 会跳过 Content-Type 不是 application/json 的请求，因此这里 req.body 未被设置。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "GET /data 会发送什么？\n\n```\napp.get(\"/data\", (req, res) => {\n  res.json({ a: 1 });\n});\n```",
    "options": [
      "文本 a: 1，内容类型为 text/html",
      "空的 200 响应",
      "500 错误",
      "JSON 响应体 {\"a\":1}，内容类型为 application/json"
    ],
    "correctIndex": 3,
    "explanation": "res.json 会序列化该对象并设置 application/json 内容类型，从而产生响应体 {\"a\":1}。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "响应体是如何格式化的？\n\n```\napp.set(\"json spaces\", 2);\napp.get(\"/x\", (req, res) => res.json({ a: 1 }));\n```",
    "options": [
      "使用两个空格缩进美化输出",
      "压缩后的 {\"a\":1}",
      "URL 编码",
      "纯字符串"
    ],
    "correctIndex": 0,
    "explanation": "json spaces 设置会作为缩进参数传给 JSON.stringify，因此嵌套的 JSON 会以美化形式输出。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "app"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "对于 POST a[b]=c，req.body.a.b 是什么？\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/\", (req, res) => res.send(req.body.a.b));\n```",
    "options": [
      "undefined",
      "c",
      "a[b]",
      "一个错误"
    ],
    "correctIndex": 1,
    "explanation": "在 extended 为 true 时，qs 解析器会解释方括号记法，并创建嵌套对象，a 的 b 属性为 c。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "对于 POST a[b]=c，req.body 中存在哪个键？\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/\", (req, res) => res.json(Object.keys(req.body)));\n```",
    "options": [
      "a",
      "b",
      "a[b]",
      "没有键"
    ],
    "correctIndex": 2,
    "explanation": "在 extended 为 false 时，querystring 解析器不会展开方括号，因此字面键 a[b] 保存值 c。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "哪个属性保存已上传的文件？\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/up\", upload.single(\"avatar\"), (req, res) => {\n  res.json({ name: req.file.originalname });\n});\n```",
    "options": [
      "req.files[0]",
      "req.file",
      "req.body.avatar",
      "req.upload"
    ],
    "correctIndex": 1,
    "explanation": "multer 的 single 会把上传的单个文件放进 req.file，其中包含 originalname 和保存路径。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "上传两张照片时，req.files.length 是多少？\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/photos\", upload.array(\"photos\", 2), (req, res) => {\n  res.json(req.files.length);\n});\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "multer 的 array 会收集以给定字段名发送的所有文件到 req.files 中，所以上传两个文件时长度为 2。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "要让 res.render 找到 index 需要什么条件？\n\n```\napp.set(\"view engine\", \"ejs\");\napp.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Hi\" });\n});\n```",
    "options": [
      "一个 JSON 请求体解析器",
      "一个静态文件中间件",
      "views 目录中有一个 index.ejs 文件",
      "一个名为 index 的路由器"
    ],
    "correctIndex": 2,
    "explanation": "res.render 会在配置的 views 目录下、使用选定的模板引擎解析视图名称，这里即 views/index.ejs。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "在模板中，site 在哪里可用？\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.render(\"page\");\n});\n```",
    "options": [
      "在渲染视图中作为局部变量可用",
      "仅在 req.params 中可用",
      "仅在响应头中可用",
      "在查询字符串中可用"
    ],
    "correctIndex": 0,
    "explanation": "app.locals 的值会合并进 res.locals，并供 res.render 渲染的模板使用。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "这段配置会给响应添加哪个响应头？\n\n```\nconst cors = require(\"cors\");\napp.use(cors());\n```",
    "options": [
      "Content-Security-Policy",
      "X-Frame-Options",
      "Access-Control-Allow-Origin: *",
      "Cache-Control: no-store"
    ],
    "correctIndex": 2,
    "explanation": "使用默认选项的 cors 中间件会把 Access-Control-Allow-Origin 设置为通配符值。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "这个中间件会添加什么？\n\n```\nconst helmet = require(\"helmet\");\napp.use(helmet());\n```",
    "options": [
      "请求日志记录",
      "多个与安全相关的 HTTP 响应头",
      "JSON 请求体解析",
      "会话存储"
    ],
    "correctIndex": 1,
    "explanation": "Helmet 会在响应中设置多个安全响应头，例如 X-Content-Type-Options 和 X-Frame-Options。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "这套配置对每个请求会产生什么？\n\n```\nconst morgan = require(\"morgan\");\napp.use(morgan(\"combined\"));\n```",
    "options": [
      "合并后的 JSON 请求体",
      "自动返回 404",
      "压缩后的响应",
      "一行格式化后的访问日志"
    ],
    "correctIndex": 3,
    "explanation": "morgan 是 HTTP 请求日志中间件，combined 预设格式会写出一行 Apache 风格的访问日志。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "这个会话中间件提供了什么？\n\n```\nconst session = require(\"express-session\");\napp.use(session({ secret: \"key\", resave: false, saveUninitialized: false }));\napp.get(\"/\", (req, res) => {\n  res.send(typeof req.session);\n});\n```",
    "options": [
      "\"object\"",
      "\"undefined\"",
      "\"string\"",
      "一个错误"
    ],
    "correctIndex": 0,
    "explanation": "express-session 会为每个请求在 req 上创建一个会话对象，因此 typeof req.session 为 object。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "middleware"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Express 在哪里列出 express-validator 等用于请求校验的社区中间件？",
    "options": [
      "仅在 Express 5 核心包中",
      "在 Express 中间件资源页面上",
      "在 body-parser 源代码内部",
      "在 app.locals 对象中"
    ],
    "correctIndex": 1,
    "explanation": "Express 中间件页面收录了包括 express-validator 在内的第三方包，而它并不属于核心框架的一部分。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "在 express-validator 中，body(\"email\").isEmail() 会创建什么？",
    "options": [
      "一个 Cookie 解析中间件",
      "一封给用户发邮件的路由",
      "一个响应头设置器",
      "一条校验链，检查请求体中的 email 字段"
    ],
    "correctIndex": 3,
    "explanation": "body() 会创建以某个请求体字段为目标的校验链，isEmail() 则为该链添加一个校验器，在路由处理函数之前运行。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "哪个 express-validator 函数能收集某次请求中所有校验链的结果？",
    "options": [
      "validationResult(req)",
      "req.validate()",
      "res.validate()",
      "app.validator()"
    ],
    "correctIndex": 0,
    "explanation": "validationResult(req) 会汇总已经运行的校验链产生的错误，并提供 isEmpty() 和 array() 供处理使用。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "express-validator 的 trim() 和 escape() 等净化器（sanitizer）会做什么？",
    "options": [
      "从 req.body 中删除该字段",
      "修改值，使下游处理函数收到净化后的版本",
      "自动发送 400 响应",
      "加密请求体"
    ],
    "correctIndex": 1,
    "explanation": "净化器会在请求中就地转换值，所以路由处理函数看到的是规范化后的数据，而不是原始输入。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "express.json({ limit: \"1mb\" }) 中 limit 选项的用途是什么？",
    "options": [
      "设置响应缓存大小",
      "拒绝超过设定大小的请求体",
      "把 JSON 键的数量上限设为一",
      "让解析延迟一兆字节的时间"
    ],
    "correctIndex": 1,
    "explanation": "limit 选项控制可接受负载的最大大小；超过此大小的请求体会引发错误，并传到错误处理中间件。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "cookie-parser 给请求对象添加了什么？",
    "options": [
      "仅 req.headers",
      "包含 Cookie 值的 res.locals",
      "一个会话存储实例",
      "req.cookies，其中包含解析后的 Cookie 名称-值对"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser 读取 Cookie 请求头并填充 req.cookies；当配置了签名密钥时，还会填充 req.signedCookies。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "要读取通过 res.cookie(\"theme\", \"dark\", { signed: true }) 设置的 Cookie，需要什么条件？",
    "options": [
      "express.json() 必须先运行",
      "该 Cookie 必须是 HTTP-only",
      "必须配置会话存储",
      "cookieParser 必须用相同的密钥初始化"
    ],
    "correctIndex": 3,
    "explanation": "签名 Cookie 会用传给 cookieParser 的密钥进行验证，验证通过的值会出现在 req.signedCookies 中。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "哪个 Cookie 选项可以阻止客户端 JavaScript 读取 Cookie？",
    "options": [
      "secure",
      "httpOnly",
      "sameSite",
      "path"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly 标志会告诉浏览器不要让 document.cookie 读到该 Cookie，但仍能随 HTTP 请求发送。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "express-session 默认把会话数据保存在哪里？",
    "options": [
      "客户端的会话 Cookie 中",
      "服务器内存中",
      "req.query 中",
      "res.locals 中"
    ],
    "correctIndex": 1,
    "explanation": "默认的 MemoryStore 把会话数据保存在服务器内存中，只向浏览器发送一个会话标识 Cookie；它不适合生产环境使用。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "在 express-session 中，saveUninitialized: false 会做什么？",
    "options": [
      "阻止使用任何会话",
      "在每个响应中删除所有 Cookie",
      "避免保存未被修改过的会话",
      "禁用会话密钥"
    ],
    "correctIndex": 2,
    "explanation": "当 saveUninitialized 为 false 时，会话只有在被修改之后才会被持久化，这可以减少存储占用，并有利于 Cookie 同意规则。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "app.set(\"view engine\", \"pug\") 要在渲染时正常工作需要什么？",
    "options": [
      "浏览器中的 Pug CDN 脚本",
      "一条名为 /pug 的路由",
      "仅 express.static 中间件",
      "已安装 Pug 包，并且 views 目录中有一个 Pug 文件"
    ],
    "correctIndex": 3,
    "explanation": "Express 通过 require 对应的包来解析模板引擎，然后用它渲染带相应扩展名的视图文件。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "哪个设置可以更改 res.render 查找模板的目录？",
    "options": [
      "app.set(\"view engine\", dir)",
      "app.set(\"views\", dir)",
      "app.use(\"views\", dir)",
      "res.set(\"views\", dir)"
    ],
    "correctIndex": 1,
    "explanation": "views 设置保存模板目录的路径；view engine 设置则选择用哪个引擎来渲染其中的文件。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "配置了视图引擎后调用 res.render(\"index\") 会发生什么？",
    "options": [
      "返回一个 JSON 对象",
      "重定向到 /index",
      "带该引擎扩展名的 index 文件会被编译并以 HTML 发送",
      "静态文件会直接以流发送，不经过模板渲染"
    ],
    "correctIndex": 2,
    "explanation": "res.render 读取视图，用配置的引擎编译它，合并局部变量，然后发送生成的 HTML。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "模板引擎模块必须向 Express 提供什么回调签名？",
    "options": [
      "(path, options, callback)",
      "(req, res, next)",
      "(err, req, res, next)",
      "(app, path, settings)"
    ],
    "correctIndex": 0,
    "explanation": "Express 调用引擎时传入模板文件路径、包含局部变量的选项对象，以及一个接收渲染结果字符串或错误的回调。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "哪个方法为给定扩展名的文件注册自定义引擎函数？",
    "options": [
      "app.engine(\"ext\", fn)",
      "app.view(\"ext\", fn)",
      "res.engine(\"ext\", fn)",
      "app.set(\"ext\", fn)"
    ],
    "correctIndex": 0,
    "explanation": "app.engine 把一个扩展名映射到渲染回调，这样任意模板引擎都能与 res.render 配合使用。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "app.locals 和 res.locals 在生命周期上有什么区别？",
    "options": [
      "两者都在每个请求时重置",
      "res.locals 随应用一直存在，app.locals 是单个请求的",
      "两者在模板中都不可见",
      "app.locals 随应用一直存在，res.locals 的作用域是单个响应"
    ],
    "correctIndex": 3,
    "explanation": "app.locals 在应用的整个生命周期内存活，而 res.locals 保存单个请求-响应周期内的值；渲染模板时两者都会被合并。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "哪个 serve-static 选项设置静态资源的 Cache-Control max-age 值？",
    "options": [
      "etag",
      "dotfiles",
      "maxAge",
      "index"
    ],
    "correctIndex": 2,
    "explanation": "maxAge 以毫秒为单位表示，控制静态文件 Cache-Control 响应头中的 max-age 指令。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "为什么静态中间件通常放在路由处理函数之前注册？",
    "options": [
      "静态文件只能在 listen() 之后注册",
      "路由完全不能发送文件",
      "较早注册的中间件能在后面的路由运行之前响应请求",
      "在 Express 中后注册的中间件总是先运行"
    ],
    "correctIndex": 2,
    "explanation": "中间件按注册顺序运行，因此匹配的静态请求会立即得到服务，而不是落到后面的处理函数。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "middleware"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "在 Express 身份验证流程中，哪种处理用户密码的做法是推荐的？",
    "options": [
      "用 bcrypt 或 scrypt 等专门的慢速哈希函数对密码做哈希",
      "以明文保存密码，方便找回",
      "在查询字符串中发送密码",
      "为追求速度使用 MD5 哈希"
    ],
    "correctIndex": 0,
    "explanation": "Express 安全指南建议对凭据使用强自适应哈希，并避免使用 MD5 这类快速通用哈希。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "在使用 req.login 等 Passport 请求方法之前，必须先运行哪个中间件？",
    "options": [
      "express.json()",
      "cookieParser()",
      "passport.initialize()",
      "serve-static()"
    ],
    "correctIndex": 2,
    "explanation": "passport.initialize() 会在每个请求上初始化 Passport；基于会话的登录还需要在会话中间件之后使用 passport.session()。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "passport.session() 依靠什么来恢复已登录用户？",
    "options": [
      "仅查询字符串",
      "静态文件缓存",
      "view engine 设置",
      "放在它之前的会话中间件"
    ],
    "correctIndex": 3,
    "explanation": "passport.session() 从 express-session 创建的会话中读取用户标识，并把用户反序列化到 req.user 上。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "cors 中间件用哪个响应头告诉浏览器允许跨源响应？",
    "options": [
      "Content-Security-Policy",
      "X-Frame-Options",
      "Access-Control-Allow-Origin",
      "Set-Cookie"
    ],
    "correctIndex": 2,
    "explanation": "cors 中间件设置 Access-Control-Allow-Origin 及相关 CORS 响应头，让浏览器能把响应公开给请求来源。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "app.use(cors({ origin: \"https://client.example\" })) 会做什么？",
    "options": [
      "用通配符允许每个来源",
      "在没有响应头的情况下阻止所有跨源请求",
      "在 CORS 响应头中仅允许指定的来源",
      "为客户端来源设置一个 Cookie"
    ],
    "correctIndex": 2,
    "explanation": "origin 选项配置在 Access-Control-Allow-Origin 中回显哪个来源，而不是使用许可范围很大的默认通配符。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "helmet 设置哪个安全响应头来阻止浏览器嗅探 MIME 类型？",
    "options": [
      "X-Powered-By",
      "Content-Length",
      "Server",
      "X-Content-Type-Options: nosniff"
    ],
    "correctIndex": 3,
    "explanation": "Helmet 会应用多个防护响应头，包括值带 nosniff 的 X-Content-Type-Options。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "express-rate-limit 在 Express 应用中的主要用途是什么？",
    "options": [
      "拒绝在某个时间窗口内发送过多请求的客户端",
      "压缩响应",
      "解析 Cookie",
      "加快模板渲染"
    ],
    "correctIndex": 0,
    "explanation": "限流会按客户端跟踪请求次数，超过配置的阈值时返回错误状态，通常是 429。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "哪条 Express 安全建议与依赖有关？",
    "options": [
      "不锁定任何版本且从不更新",
      "把 Express 和其他包保持更新到已打补丁的版本",
      "移除所有中间件",
      "在生产环境禁用 HTTPS"
    ],
    "correctIndex": 1,
    "explanation": "安全最佳实践强调使用受支持的版本并及时应用补丁，以避免已知漏洞。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "为什么应该谨慎配置 trust proxy 设置？",
    "options": [
      "它会更改模板引擎",
      "它使 Express 信任客户端提供、可被伪造的转发请求头",
      "它会禁用所有 Cookie",
      "它会阻止中间件运行"
    ],
    "correctIndex": 1,
    "explanation": "信任代理请求头会让客户端能影响 req.ip 和 req.secure 等值，因此只应计算受信任的跳数。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Express 5 如何处理路由处理函数返回的被拒绝 Promise？",
    "options": [
      "它把拒绝转发给错误处理中间件",
      "它忽略该拒绝",
      "它重启该处理函数",
      "它把拒绝转换为 404"
    ],
    "correctIndex": 0,
    "explanation": "Express 5 支持返回 Promise 的处理函数，并自动把被拒绝的 Promise 传给 next，因此无需显式的 try/catch 包装。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Express 内置错误处理函数可以使用错误的哪个属性作为响应状态？",
    "options": [
      "仅 err.code",
      "err.status 或 err.statusCode",
      "始终是 err.name",
      "仅 err.stack"
    ],
    "correctIndex": 1,
    "explanation": "默认处理函数在 err.status 或 err.statusCode 处于有效范围时使用它们，否则回落到 500。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "哪一对响应方法可以分多个数据块以流的形式发送响应体？",
    "options": [
      "res.write 和 res.end",
      "res.json 和 res.send",
      "res.redirect 和 res.sendFile",
      "res.status 和 res.type"
    ],
    "correctIndex": 0,
    "explanation": "res.write 通过同一个响应发送单个数据块，res.end 结束该流；而 res.send 会在一次调用中关闭响应。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "哪个设置告诉 Express 它与客户端之间有多少跳代理？",
    "options": [
      "app.set(\"proxy\", n)",
      "app.enable(\"forwarded\")",
      "res.set(\"X-Forwarded-For\", n)",
      "app.set(\"trust proxy\", n)"
    ],
    "correctIndex": 3,
    "explanation": "trust proxy 设置接受跳数、布尔值或 IP 列表，并控制如何解释转发请求头。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "针对跨多个核心运行的 CPU 密集型负载，Express 指南推荐什么性能方案？",
    "options": [
      "禁用所有日志记录",
      "仅使用同步中间件",
      "把模板缓存大小增加到零",
      "使用集群或进程管理器，每个核心运行一个进程"
    ],
    "correctIndex": 3,
    "explanation": "性能指南建议对应用进行集群化，以利用多个 CPU 核心，而不是只依赖单个 Node 进程。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "当 Node HTTP 服务器不再需要时，优雅关闭应该做什么？",
    "options": [
      "立即调用 process.exit",
      "仅关闭日志流",
      "停止接受新连接，并让正在处理的请求在退出前完成",
      "把所有流量重定向到 /health"
    ],
    "correctIndex": 2,
    "explanation": "优雅关闭会关闭服务器，使新连接不再进入，同时允许现有请求完成。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Express 应用生成器会创建什么？",
    "options": [
      "仅一个编译后的二进制文件",
      "一个数据库结构",
      "包含路由、视图和 bin/www 启动脚本的起始脚手架",
      "仅一套单元测试"
    ],
    "correctIndex": 2,
    "explanation": "express-generator 会生成一个约定式项目骨架，包括应用模块、路由器文件、视图和服务器启动脚本。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "用 supertest 这类库测试 Express 应用时，导出该应用有什么好处？",
    "options": [
      "只能测试静态资源",
      "该应用必须始终在 3000 端口监听",
      "测试无法检查响应头",
      "可以直接把该应用作为请求处理函数传入，无需启动监听端口"
    ],
    "correctIndex": 3,
    "explanation": "Express 应用程序是一个请求处理函数，所以 HTTP 测试客户端可以直接传入它，并在内部管理服务器。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "已部署的 Express 应用应该把哪个环境变量设为 production？",
    "options": [
      "PORT",
      "NODE_ENV",
      "VIEW_CACHE",
      "EXPRESS_MODE"
    ],
    "correctIndex": 1,
    "explanation": "把 NODE_ENV 设置为 production 可以启用视图缓存等优化，并避免啰嗦的调试行为。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "morgan 在 Express 应用中通常用于什么？",
    "options": [
      "记录 HTTP 请求日志",
      "渲染模板",
      "解析 Cookie",
      "压缩响应"
    ],
    "correctIndex": 0,
    "explanation": "morgan 是 HTTP 请求日志中间件，会记录每个请求的方法、URL、状态和耗时等信息。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "哪个包为 Express 提供 TypeScript 类型定义？",
    "options": [
      "express-types",
      "type-express",
      "@types/express",
      "ts-express-core"
    ],
    "correctIndex": 2,
    "explanation": "当该包本身不提供类型定义时，DefinitelyTyped 的 @types/express 包为 JavaScript 版 Express API 提供类型定义。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "在 Express 路由器内部，router.use(\"/users\", fn) 会做什么？",
    "options": [
      "仅匹配精确路径 /users",
      "发送重定向到 /users",
      "从应用程序中移除该路由器",
      "为以 /users 开头的路径挂载 fn，并从 req.path 中去掉该前缀"
    ],
    "correctIndex": 3,
    "explanation": "router.use 把路径视为前缀，所以该中间件会对嵌套路径运行，并且 req.baseUrl 会记录匹配到的挂载路径。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "从 req.params 读取的值是什么类型？",
    "options": [
      "始终是数字",
      "布尔值",
      "字符串，即使 URL 路径段看起来是数字",
      "带 value 属性的对象"
    ],
    "correctIndex": 2,
    "explanation": "路由参数从 URL 中提取时是字符串，需要时必须显式转换为数字。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "在 Express 5 中，哪个请求属性公开了已解析的查询字符串？",
    "options": [
      "req.params",
      "req.body",
      "req.cookies",
      "req.query"
    ],
    "correctIndex": 3,
    "explanation": "req.query 保存已解析的查询参数；在 Express 5 中它是一个 getter，赋值不起作用。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "哪个方法可以不区分大小写地读取请求头？",
    "options": [
      "req.headers.ACCEPT",
      "req.getHeader(\"Accept\")",
      "res.header(\"Accept\")",
      "req.header(\"Accept\")"
    ],
    "correctIndex": 3,
    "explanation": "req.get 及其别名 req.header 会不论大小写地查找请求头，而对 req.headers 的直接属性访问是区分大小写的。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "res.status(201).json({ id: 7 }) 会发送什么？",
    "options": [
      "200 文本响应",
      "带 JSON 响应体的 201 响应",
      "重定向到 /7 的 201 响应",
      "带 JSON 响应体的 404 响应"
    ],
    "correctIndex": 1,
    "explanation": "res.status 设置状态码，res.json 则发送带相应 Content-Type 的 JSON 响应体。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "没有路径的 app.use(fn) 会做什么？",
    "options": [
      "仅为根路径运行 fn",
      "注册一个错误处理函数",
      "为应用中的每个请求运行 fn",
      "创建一个静态文件服务器"
    ],
    "correctIndex": 2,
    "explanation": "没有给出路径时，app.use 把挂载路径视为根路径，所以该中间件会对所有传入的请求运行。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "app.use(express.static(\"public\")) 公开了什么？",
    "options": [
      "站点根目录下的 public 中的文件",
      "仅名为 index.html 的文件",
      "app.js 的源代码",
      "目录列表的 JSON API"
    ],
    "correctIndex": 0,
    "explanation": "静态中间件会在根 URL 路径下提供给定目录中的文件，没有匹配文件时则继续向下传递。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "已挂载的子应用公开哪个属性来描述它的挂载位置？",
    "options": [
      "req.path",
      "res.baseUrl",
      "app.parent",
      "app.mountpath"
    ],
    "correctIndex": 3,
    "explanation": "app.mountpath 保存子应用挂载的路径或多个路径，而 req.baseUrl 设置在请求对象上。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "对于挂载在 /admin 的子应用，在该子应用内部 req.baseUrl 包含什么？",
    "options": [
      "包含查询字符串的完整 URL",
      "始终为空字符串",
      "/admin",
      "端口号"
    ],
    "correctIndex": 2,
    "explanation": "req.baseUrl 是匹配到的挂载路径，而 req.path 是已挂载路由器或应用内部 URL 的剩余部分。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "request"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "哪个对象应该保存每个页面模板都需要用的全站级值？",
    "options": [
      "req.query",
      "app.locals",
      "req.body",
      "res.status"
    ],
    "correctIndex": 1,
    "explanation": "app.locals 的值会被合并进每个视图的渲染选项，因此非常适合存放持久的全站数据。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "res.clearCookie(\"theme\") 会做什么？",
    "options": [
      "发送一个让指定 Cookie 过期的 Set-Cookie 响应头",
      "仅从服务器存储中删除该 Cookie",
      "加密 Cookie 值",
      "把 req.cookies 设置为空对象"
    ],
    "correctIndex": 0,
    "explanation": "res.clearCookie 会发出一个过期日期已到期的 Set-Cookie 响应头，从而让浏览器在客户端移除该 Cookie。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "为什么应该用密钥来配置 express-session？",
    "options": [
      "加密模板文件",
      "对会话 ID Cookie 签名并检测篡改",
      "增大最大请求大小",
      "启用 CORS 预检请求"
    ],
    "correctIndex": 1,
    "explanation": "该密钥对会话 Cookie 签名，这样在加载会话之前就能检测出对会话标识符的篡改。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "security"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "无效的电子邮件会收到什么状态码？\n\n```\nconst { body, validationResult } = require(\"express-validator\");\napp.post(\"/signup\", body(\"email\").isEmail(), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"invalid\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "200，响应体为 ok",
      "404 Not Found",
      "500 Internal Server Error",
      "400，响应体为 invalid"
    ],
    "correctIndex": 3,
    "explanation": "验证链会将该请求标记为无效，validationResult 会报告错误，处理函数因此以状态码 400 作出响应。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "对于 JSON 请求体为 {\"age\":17} 的 POST /age 请求会发生什么？\n\n```\napp.use(express.json());\napp.post(\"/age\", check(\"age\").isInt({ min: 18 }), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(422).json({ ok: false });\n  res.json({ ok: true });\n});\n```",
    "options": [
      "200，响应体为 {\"ok\":true}",
      "因为 JSON 解析失败而返回 400",
      "因为 check 未定义而返回 500",
      "422，响应体为 {\"ok\":false}"
    ],
    "correctIndex": 3,
    "explanation": "JSON 解析无误，但 age 17 未通过最小值检查，因此处理函数返回状态码 422 且 ok 为 false。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "处理函数中 req.body.name 的值是什么？\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/name\", body(\"name\").trim().escape(), (req, res) => {\n  res.send(req.body.name);\n});\n```",
    "options": [
      "已去除首尾空白且 HTML 字符已转义的值",
      "未经修改的原始值",
      "空字符串",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "清理器作为验证链的一部分运行，并将清理后的值写回 req.body，然后处理函数再将其发送出去。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "urlencoded"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "对于带有 Cookie: theme=dark 的请求，GET /c 返回什么？\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});\n```",
    "options": [
      "{}",
      "cookieParser 引发的错误",
      "完整的 Cookie 请求头字符串",
      "{\"theme\":\"dark\"}"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser 会将 Cookie 请求头解析为以 cookie 名称为键的对象，因此 theme 对应 dark。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "对于有效的签名 cookie，req.signedCookies 包含什么？\n\n```\napp.use(cookieParser(\"secret\"));\napp.get(\"/set\", (req, res) => res.cookie(\"role\", \"admin\", { signed: true }).send(\"set\"));\napp.get(\"/get\", (req, res) => res.json(req.signedCookies));\n```",
    "options": [
      "空对象，因为不支持签名 cookie",
      "{\"role\":\"s:admin\"}，带有签名前缀",
      "签名密钥",
      "访问 /set 后得到 {\"role\":\"admin\"}"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser 使用密钥验证签名 cookie，并将验证通过的纯值放入 req.signedCookies，且不带签名前缀。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "res.clearCookie(\"token\") 会产生什么响应头？\n\n```\napp.get(\"/logout\", (req, res) => {\n  res.clearCookie(\"token\");\n  res.send(\"bye\");\n});\n```",
    "options": [
      "包含已过期 token cookie 的 Set-Cookie",
      "Content-Type: application/json",
      "Location: /logout",
      "仅 Cache-Control: no-store"
    ],
    "correctIndex": 0,
    "explanation": "clearCookie 会发送一个过期时间已过去的 Set-Cookie 响应头，从而让客户端删除指定的 cookie。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "同一客户端第三次请求 /count 时，响应体是什么？\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/count\", (req, res) => {\n  req.session.views = (req.session.views || 0) + 1;\n  res.send(String(req.session.views));\n});\n```",
    "options": [
      "1",
      "3",
      "2",
      "因为 views 为 undefined 而报错"
    ],
    "correctIndex": 1,
    "explanation": "同一客户端的多次请求之间会话会保留 views，因此计数器依次为 1、2，然后是 3。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "此处将 saveUninitialized 设为 false 会有什么变化？\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\napp.get(\"/plain\", (req, res) => res.send(\"hi\"));\napp.get(\"/set\", (req, res) => { req.session.user = \"a\"; res.send(\"ok\"); });\n```",
    "options": [
      "在会话被修改之前，不会为 /plain 保存会话 cookie",
      "/set 的会话被禁用",
      "/plain 的响应变为 500",
      "Cookie 会被加密"
    ],
    "correctIndex": 0,
    "explanation": "未被修改的会话不会被存储，因此访问 /plain 不会创建持久化会话，而访问 /set 会创建。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "/out 路由实现了什么功能？\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/out\", (req, res) => {\n  req.session.destroy(() => res.redirect(\"/\"));\n});\n```",
    "options": [
      "删除会话数据，然后重定向",
      "仅删除 cookie 但保留会话数据",
      "以旧 ID 创建新会话",
      "因为 destroy 不需要回调而抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "req.session.destroy 会删除服务器端的会话，回调在该操作完成后执行重定向。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "response"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "GET / 会渲染哪个文件？\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"./templates\");\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"Hi\" }));\n```",
    "options": [
      "./templates/home.pug",
      "./views/home.pug",
      "./templates/index.html",
      "./public/home.pug"
    ],
    "correctIndex": 0,
    "explanation": "Express 会将配置的 views 目录、视图名称以及 pug 引擎关联的扩展名拼接起来。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "这段引擎注册代码允许做什么？\n\n```\napp.engine(\"tpl\", (file, options, callback) => {\n  callback(null, \"<h1>\" + options.title + \"</h1>\");\n});\napp.set(\"view engine\", \"tpl\");\n```",
    "options": [
      "只能渲染 .pug 文件",
      "res.render(\"page\", { title: \"Hi\" }) 会使用自定义渲染器",
      "静态文件会被压缩",
      "会自动调用 app.listen"
    ],
    "correctIndex": 1,
    "explanation": "app.engine 将 tpl 扩展名映射到该回调，并将其设为默认视图引擎后，res.render 就会使用这个回调。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "在渲染的模板中，user 在哪里可用？\n\n```\napp.get(\"/dash\", (req, res) => {\n  res.locals.user = \"Ada\";\n  res.render(\"dash\");\n});\n```",
    "options": [
      "仅在路由处理函数内部",
      "会自动出现在 req.query 中",
      "仅在 app.settings 中",
      "渲染时作为名为 user 的模板变量"
    ],
    "correctIndex": 3,
    "explanation": "res.locals 中的值会被合并到渲染选项中，因此模板可以直接引用 user。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "这套静态文件配置为 /app.css 发送了哪条 Cache-Control 指令？\n\n```\napp.use(express.static(\"public\", { maxAge: 3600000 }));\n```",
    "options": [
      "no-cache",
      "private",
      "must-revalidate",
      "max-age=3600"
    ],
    "correctIndex": 3,
    "explanation": "maxAge 的单位是毫秒，因此 serve-static 发出的 max-age 指令为 3600 秒。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "GET /.env 的响应是什么？\n\n```\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\napp.get(\"*\", (req, res) => res.send(\"fallback\"));\n```",
    "options": [
      ".env 的内容",
      "fallback 响应体",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 1,
    "explanation": "当 dotfiles 设为 ignore 时，serve-static 会跳过该文件并调用 next，从而让后面定义的兜底路由作出响应。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "security"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "这段密码校验代码做了什么？\n\n```\napp.post(\"/login\", async (req, res) => {\n  const ok = await bcrypt.compare(req.body.password, user.hash);\n  res.send(ok ? \"welcome\" : \"denied\");\n});\n```",
    "options": [
      "将提交的密码与哈希进行比较，并据此作出响应",
      "将密码存入 cookie",
      "无条件重定向",
      "对哈希再次进行哈希"
    ],
    "correctIndex": 0,
    "explanation": "bcrypt.compare 会将明文密码与存储的哈希进行比对，并返回一个布尔值用于生成响应。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "要让 req.user 被填充，必须在此路由之前注册什么？\n\n```\napp.get(\"/me\", (req, res) => {\n  res.json({ user: req.user || null });\n});\n```",
    "options": [
      "仅 express.static",
      "仅 cors()",
      "仅 helmet()",
      "express-session 和 passport.session()"
    ],
    "correctIndex": 3,
    "explanation": "会话中间件会创建会话，passport.session() 则会将用户反序列化到 req.user 中，供后续处理函数使用。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "本地登录失败后会被重定向到哪里？\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", {\n  failureRedirect: \"/login\",\n  successRedirect: \"/dash\"\n}));\n```",
    "options": [
      "/dash",
      "/login",
      "500 错误页面",
      "同一个 /login 处理函数再次执行"
    ],
    "correctIndex": 1,
    "explanation": "Passport 会将认证失败的尝试重定向到 failureRedirect，将成功的尝试重定向到 successRedirect。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "来自其他源的浏览器会看到什么？\n\n```\napp.use(cors({ origin: \"https://client.example\" }));\napp.get(\"/data\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "Access-Control-Allow-Origin 设为 *",
      "完全没有 CORS 响应头",
      "Access-Control-Allow-Origin 设为 https://client.example",
      "对每个源都返回 403 状态码"
    ],
    "correctIndex": 2,
    "explanation": "配置的 origin 选项会出现在 Access-Control-Allow-Origin 中，而不是使用通配符默认值。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "默认的 cors() 中间件对跨源请求发送什么？\n\n```\napp.use(cors());\napp.get(\"/api\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "Access-Control-Allow-Origin: *",
      "Access-Control-Allow-Origin: null",
      "对每个请求都返回预检 204",
      "Set-Cookie 响应头"
    ],
    "correctIndex": 0,
    "explanation": "未传入任何选项时，cors 中间件为 Access-Control-Allow-Origin 使用宽松的通配符源。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "这套配置添加了哪个响应头？\n\n```\nconst helmet = require(\"helmet\");\napp.use(helmet());\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "X-Powered-By: Express",
      "X-Content-Type-Options: nosniff",
      "Location: /",
      "仅 Transfer-Encoding: chunked"
    ],
    "correctIndex": 1,
    "explanation": "Helmet 会设置多个安全响应头，其中包括取值为 nosniff 的 X-Content-Type-Options；X-Powered-By 不在其中。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "这段 Helmet 配置控制哪个响应头？\n\n```\napp.use(helmet.contentSecurityPolicy({\n  directives: { defaultSrc: ['self'] }\n}));\n```",
    "options": [
      "Set-Cookie",
      "Allow",
      "Content-Security-Policy",
      "X-Powered-By"
    ],
    "correctIndex": 2,
    "explanation": "contentSecurityPolicy 辅助函数会根据提供的指令生成 Content-Security-Policy 响应头。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "15 分钟内第 101 个请求会收到什么状态码？\n\n```\nconst limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });\napp.use(\"/api\", limiter);\napp.get(\"/api/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "200，响应体为 ok",
      "403 Forbidden",
      "429 Too Many Requests",
      "404 Not Found"
    ],
    "correctIndex": 2,
    "explanation": "当请求数超过时间窗口内配置的最大值时，express-rate-limit 默认以状态码 429 拒绝请求。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "配额用尽后，这款限流器会发送什么？\n\n```\napp.use(rateLimit({\n  windowMs: 60000,\n  max: 5,\n  message: \"slow down\"\n}));\n```",
    "options": [
      "响应体为 slow down 的 429 响应",
      "响应体为空的 200 响应",
      "重定向到 /",
      "500 错误"
    ],
    "correctIndex": 0,
    "explanation": "message 选项会用作拒绝响应的响应体，该响应默认仍使用 429 状态码。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "此响应缺少哪个响应头？\n\n```\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "禁用 x-powered-by 设置会移除 Express 通常添加的 X-Powered-By 响应头。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "app"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "在单个受信任的 TLS 代理之后，req.protocol 是什么？\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n```",
    "options": [
      "https",
      "http",
      "空字符串",
      "代理的端口号"
    ],
    "correctIndex": 0,
    "explanation": "信任一跳代理后，Express 会读取 X-Forwarded-Proto，并报告转发过来的协议 https。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "GET /boom 返回什么响应体？\n\n```\napp.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});\n```",
    "options": [
      "状态码 500，响应体为 boom",
      "默认返回 HTML 堆栈跟踪",
      "404 Not Found",
      "响应体为空的 200 响应"
    ],
    "correctIndex": 0,
    "explanation": "next 会将错误传递给四参数处理函数，该函数以状态码 500 发送错误信息。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "在 Express 5 中，GET /fail 会发生什么？\n\n```\napp.get(\"/fail\", async (req, res) => {\n  throw new Error(\"nope\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "进程崩溃",
      "发送 404",
      "错误传递到错误处理函数，响应体为 nope",
      "Promise 拒绝被忽略"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 会将异步处理函数中被拒绝的 Promise 和抛出的错误转发到错误中间件，后者以 nope 作出响应。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "GET /missing 发送什么状态码？\n\n```\napp.get(\"/missing\", (req, res, next) => {\n  const err = new Error(\"missing\");\n  err.status = 404;\n  next(err);\n});\n```",
    "options": [
      "200",
      "500",
      "302",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "默认错误处理函数会采纳有效的 err.status，从而产生 404 响应。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "哪个属性保存上传的文件？\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/avatar\", upload.single(\"avatar\"), (req, res) => {\n  res.send(req.file.filename);\n});\n```",
    "options": [
      "req.files[0]",
      "req.body.avatar",
      "req.upload",
      "req.file"
    ],
    "correctIndex": 3,
    "explanation": "multer 的 single() 会将单个上传文件放到 req.file 上，而 array() 和 fields() 则填充 req.files。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "对于请求体为 { bad json 的 POST /data 请求会发生什么？\n\n```\napp.use(express.json());\napp.post(\"/data\", (req, res) => res.json(req.body));\napp.use((err, req, res, next) => res.status(400).send(\"bad json\"));\n```",
    "options": [
      "处理函数发送一个空对象",
      "错误处理函数发送 400 和 bad json",
      "该请求最终得到 404",
      "Express 会重试解析"
    ],
    "correctIndex": 1,
    "explanation": "JSON 格式错误会导致 express.json 将解析错误传递给错误中间件，后者以状态码 400 作出响应。",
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
    "question": "对于 POST 的 a[b]=c，req.body.a.b 的值是什么？\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.json(req.body));\n```",
    "options": [
      "\"c\"",
      "包含一项的数组",
      "undefined，因为未解析方括号嵌套",
      "抛出错误"
    ],
    "correctIndex": 2,
    "explanation": "extended 为 false 时，querystring 库不会解析方括号记法，因此使用字面键 a[b]，而不是嵌套对象。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "对于 Content-Type 为 text/plain 的 POST /raw 请求，req.body 是什么？\n\n```\napp.use(express.json());\napp.post(\"/raw\", (req, res) => res.json(req.body || null));\n```",
    "options": [
      "解析后的文本",
      "数组",
      "null",
      "415 响应"
    ],
    "correctIndex": 2,
    "explanation": "express.json 只解析匹配的 JSON 内容类型，因此 text/plain 请求体会被忽略，req.body 仍为 undefined。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "GET /user/42 发送什么？\n\n```\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id + 1);\n});\n```",
    "options": [
      "43",
      "421",
      "42",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "req.params.id 是字符串 \"42\"，因此加上数字 1 会进行字符串拼接，得到 \"421\"。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "GET /s?tag=js&tag=node 时发送什么？\n\n```\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});\n```",
    "options": [
      "[\"js\",\"node\"]",
      "\"js\"",
      "\"node\"",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "重复的查询键会被解析为数组，因此响应是一个包含两个值的 JSON 数组。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "GET /admin 由哪个处理函数运行？\n\n```\napp.get(\"/admin\", (req, res, next) => {\n  next(\"route\");\n  res.send(\"first\");\n});\napp.get(\"/admin\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "second",
      "first",
      "两者都运行",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "next(\"route\") 会跳过当前路由的剩余处理函数，转到下一个匹配的路由，后者发送 second。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "子路由器内部 req.params.id 是什么？\n\n```\nconst r = express.Router({ mergeParams: true });\nr.get(\"/:id\", (req, res) => res.send(req.params.id));\napp.use(\"/org/:id\", r);\n```",
    "options": [
      "undefined",
      "字面字符串 :id",
      "父级挂载路径捕获的 id",
      "空对象"
    ],
    "correctIndex": 2,
    "explanation": "mergeParams 会将父路由的参数复制到子路由器中，从而使挂载路径中的 id 可用。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "未设置此项时，req.ip 返回什么？\n\n```\napp.set(\"trust proxy\", false);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "伪造的 X-Forwarded-For 值",
      "始终为 127.0.0.1",
      "直接连接的远程套接字地址",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "禁用代理信任时，Express 会忽略转发过来的请求头，而使用直接连接的地址。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "GET /stream 的响应体是什么？\n\n```\napp.get(\"/stream\", (req, res) => {\n  res.write(\"a\");\n  res.write(\"b\");\n  res.end(\"c\");\n});\n```",
    "options": [
      "a",
      "abc",
      "ab",
      "空响应体"
    ],
    "correctIndex": 1,
    "explanation": "所有写入都会追加到同一个响应流中，res.end 将其结束，最终响应体为 abc。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "这个中间件提供了什么？\n\n```\napp.use(morgan(\"tiny\"));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "每请求一行简洁的 HTTP 请求日志",
      "解析后的请求体",
      "签名 cookie",
      "压缩后的响应"
    ],
    "correctIndex": 0,
    "explanation": "tiny 预定义格式会为每个请求写出一行简短日志，其中包含方法、URL、状态码和响应大小。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "这个测试需要什么条件？\n\n```\nconst request = require(\"supertest\");\nconst app = require(\"../app\");\ntest(\"ok\", async () => {\n  const res = await request(app).get(\"/\");\n  expect(res.status).toBe(200);\n});\n```",
    "options": [
      "app 必须先在 3000 端口监听",
      "必须运行浏览器",
      "视图引擎必须是 Pug",
      "app 必须导出 Express 应用"
    ],
    "correctIndex": 3,
    "explanation": "supertest 可直接接受 Express 应用函数，并在内部启动一个临时服务器，因此该模块应导出 app。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "生成的应用中，bin/www 使用哪个文件来启动服务器？\n\n```\nconst app = require(\"../app\");\nconst server = app.listen(app.get(\"port\"));\n```",
    "options": [
      "仅静态目录",
      "导出的 app 模块和 app.listen",
      "package lock 文件",
      "模板引擎回调"
    ],
    "correctIndex": 1,
    "explanation": "生成的启动脚本会导入 app 模块，并用配置好的端口调用 app.listen 来创建 HTTP 服务器。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "这个关机处理函数做了什么？\n\n```\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n});\n```",
    "options": [
      "不等待立即退出",
      "在另一个端口重启服务器",
      "停止接受新连接，并在现有连接结束后退出",
      "仅关闭数据库"
    ],
    "correctIndex": 2,
    "explanation": "server.close 会停止接受新连接，其回调在未完成请求处理完毕时运行，从而实现优雅退出。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "这种模式的目标是什么？\n\n```\nconst cluster = require(\"cluster\");\nif (cluster.isMaster) {\n  for (let i = 0; i < 4; i++) cluster.fork();\n} else { require(\"./app\").listen(3000); }\n```",
    "options": [
      "只有主进程处理请求",
      "四个工作进程共享监听端口",
      "每个请求被发送到不同的数据库",
      "应用以单用户模式运行"
    ],
    "correctIndex": 1,
    "explanation": "集群模式会派生多个共享服务器端口的工作进程，从而让请求可以在多个 CPU 核心上处理。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "NODE_ENV=production 在此处改变了什么？\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"./views\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "路由被移除",
      "视图会被缓存，而不是每次渲染时重新编译",
      "Cookie 被禁用",
      "静态文件被压缩"
    ],
    "correctIndex": 1,
    "explanation": "在生产环境中，Express 会缓存视图模板，因此重复调用 res.render 会复用已编译的模板，而不是重新读取文件。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "views"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "哪个导入为这个 TypeScript 处理函数提供类型？\n\n```\nimport type { Request, Response } from \"express\";\nfunction home(req: Request, res: Response) {\n  res.send(req.path);\n}\n```",
    "options": [
      "Node 的 fs 模块",
      "morgan 日志记录器",
      "express 包的类型定义",
      "body-parser 包"
    ],
    "correctIndex": 2,
    "explanation": "Express 类型定义声明了 Request 和 Response 接口，通常由 @types/express 包提供。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "第二次渲染会做什么？\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/a\", (req, res) => res.render(\"page\"));\napp.get(\"/b\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "因为视图已被用过而失败",
      "重定向到 /a",
      "为新响应再次渲染同一模板",
      "返回第一个请求缓存的 HTML"
    ],
    "correctIndex": 2,
    "explanation": "每个请求都有自己的一次渲染调用；缓存存储的是已编译模板，而非输出的 HTML，因此视图会再次渲染。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "该路由的模板会打印什么？\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.locals.page = \"Home\";\n  res.render(\"index\");\n});\n```",
    "options": [
      "site 和 page 都作为局部变量",
      "仅 page",
      "仅 site",
      "两个变量都没有"
    ],
    "correctIndex": 0,
    "explanation": "app.locals 与 res.locals 在渲染时会合并，因此模板同时能看到站点范围的值和单请求范围的值。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "GET / 在此处提供什么内容？\n\n```\napp.use(express.static(\"public\", { index: \"home.html\" }));\n```",
    "options": [
      "public/index.html",
      "public/home.html",
      "目录列表",
      "404 Not Found"
    ],
    "correctIndex": 1,
    "explanation": "index 选项改变了请求指向目录时使用的文件名，因此会提供 home.html。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "在生产环境中保护此 cookie 应替换 TODO 为何？\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"sid\", value, { httpOnly: true,\n    secure: true, sameSite: \"strict\" });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "无需替换，这些标志已经保护了该 cookie",
      "移除 httpOnly",
      "将 secure 设为 false",
      "使用通配符域名"
    ],
    "correctIndex": 0,
    "explanation": "httpOnly 会阻止脚本访问，secure 会将传输限制为 HTTPS，sameSite 会限制 cookie 的跨站发送。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "部署后该会话 cookie 可能为何未被发送？\n\n```\napp.set(\"trust proxy\", 1);\napp.use(session({ secret: \"s\", resave: false,\n  saveUninitialized: false,\n  cookie: { secure: true } }));\n```",
    "options": [
      "saveUninitialized 为 false 会删除所有会话",
      "密钥必须是数字",
      "resave 为 false 会阻止保存 cookie",
      "安全 cookie 需要 HTTPS 请求，因此必须正确设置代理信任"
    ],
    "correctIndex": 3,
    "explanation": "安全 cookie 只会通过 HTTPS 发送，因此 Express 必须通过 trust proxy 设置正确识别被代理的安全连接。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "proxy"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "什么是 Express 子应用？",
    "options": [
      "通过 app.use 挂载到另一个应用上的 express() 实例",
      "由 express.Router 创建的 Router",
      "绑定到同一端口的第二个 HTTP 服务器",
      "模板引擎实例"
    ],
    "correctIndex": 0,
    "explanation": "子应用由 express() 创建，可通过 app.use 挂载到父应用上。它有自己的中间件和路由，但与父应用共享同一服务器。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "哪个属性保存子应用的挂载路径？",
    "options": [
      "req.baseUrl",
      "app.mountpath",
      "app.path",
      "req.originalUrl"
    ],
    "correctIndex": 1,
    "explanation": "app.mountpath 包含子应用的挂载路径，而请求上的 req.baseUrl 给出 URL 中匹配的部分。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "request"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "通过 app.use(\"/admin\", fn) 挂载中间件后，fn 内部的 req.url 会怎样？",
    "options": [
      "保持完整的请求 URL",
      "会被去除挂载路径",
      "变为空字符串",
      "被 req.originalUrl 替换"
    ],
    "correctIndex": 1,
    "explanation": "Express 会在已挂载的回调内部从 req.url 中移除匹配的挂载路径。原始 URL 仍可通过 req.originalUrl 获取。",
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
    "question": "不带路径参数的 app.use(fn) 会做什么？",
    "options": [
      "仅匹配根路径 /",
      "跳过所有 GET 请求",
      "对每个请求路径都运行 fn",
      "抛出路由错误"
    ],
    "correctIndex": 2,
    "explanation": "未提供路径时，app.use 会匹配每个路径，该中间件会在每次请求时按注册顺序运行。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Express 5 如何处理异步路由处理函数返回的被拒绝的 Promise？",
    "options": [
      "忽略该拒绝",
      "始终发送 404",
      "重启进程",
      "将错误转发到错误处理中间件"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 会检测异步处理函数返回的被拒绝 Promise，并自动将其传递给 next，从而让错误中间件作出响应。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "在 Express 4 中，为何通常要包装异步处理函数？",
    "options": [
      "为了捕获被拒绝的 Promise 并调用 next(err)",
      "为了改变 HTTP 方法",
      "为了启用视图缓存",
      "为了解析 JSON 请求体"
    ],
    "correctIndex": 0,
    "explanation": "Express 4 不会拦截 Promise 拒绝，因此需要用 try/catch 或 .catch(next) 的包装来转发错误。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "在调用 res.end() 之前多次调用 res.write() 会产生什么结果？",
    "options": [
      "只有最后一个数据块",
      "数据块组成的 JSON 数组",
      "以数据块形式流式发送给客户端，通常使用分块传输编码",
      "自动返回 500 错误"
    ],
    "correctIndex": 2,
    "explanation": "res.write 会增量发送响应数据块，res.end 则结束消息。未设置 Content-Length 时，Node 使用分块传输编码。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "在 Express 中将可读流管道接入 res 会有什么结果？",
    "options": [
      "整个文件会先缓冲再发送",
      "流发出数据时，数据会逐块发送到客户端",
      "响应始终为空",
      "因为 res 不可写，Express 会抛错"
    ],
    "correctIndex": 1,
    "explanation": "res 是可写流，因此将可读流管道接入它便可增量转发数据，无需缓冲整个负载。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "trust proxy 设置启用了什么？",
    "options": [
      "使 Express 信任代理传来的 X-Forwarded-* 请求头",
      "自动配置 TLS 证书",
      "响应压缩",
      "会话加密"
    ],
    "correctIndex": 0,
    "explanation": "默认情况下 Express 会忽略转发过来的请求头。启用 trust proxy 后，req.ip、req.protocol 和 req.secure 可反映受信任代理传来的值。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "启用 trust proxy 后，哪个请求头可以决定 req.protocol？",
    "options": [
      "Content-Type",
      "Accept-Encoding",
      "Authorization",
      "X-Forwarded-Proto"
    ],
    "correctIndex": 3,
    "explanation": "当代理受信任时，Express 会读取 X-Forwarded-Proto 来设置 req.protocol，这在 TLS 于代理处终止时很有用。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Express 默认如何处理 X-Forwarded-For？",
    "options": [
      "始终信任最左侧的地址",
      "除非配置了 trust proxy，否则忽略转发过来的请求头",
      "将所有请求视为 HTTPS",
      "以 403 拒绝该请求"
    ],
    "correctIndex": 1,
    "explanation": "出于安全原因，trust proxy 默认值为 false，因此在显式启用该设置前，转发过来的请求头会被忽略。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "对 Express 应用进行集群部署的核心思路是什么？",
    "options": [
      "用单个进程处理所有请求",
      "在内存中提供静态文件",
      "运行多个共享同一端口的工作进程",
      "移除所有中间件"
    ],
    "correctIndex": 2,
    "explanation": "Node 的 cluster 模块允许多个工作进程在同一端口上处理请求，利用多个 CPU 核心提高吞吐量。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "PM2 的集群模式对 Express 应用做了什么？",
    "options": [
      "在可用的 CPU 核心上运行多个实例",
      "将路由转换为静态文件",
      "禁用事件循环",
      "将 NODE_ENV 设为 test"
    ],
    "correctIndex": 0,
    "explanation": "PM2 集群模式会在负载均衡器后启动应用的多个实例，从而提高多核机器上的吞吐量。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "优雅关机做了什么？",
    "options": [
      "立即终止所有活动请求",
      "停止接受新工作，让正在处理的请求完成",
      "自动重启应用",
      "删除会话数据"
    ],
    "correctIndex": 1,
    "explanation": "优雅关机会停止新的流量，等待正在进行的请求完成，然后干净地关闭服务器和资源。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "对 Express 服务器调用 server.close() 会做什么？",
    "options": [
      "启动第二个服务器",
      "改变监听端口",
      "强制所有套接字重置",
      "停止接受新连接，并在现有连接结束后关闭"
    ],
    "correctIndex": 3,
    "explanation": "server.close 会停止接受新连接，并在所有现有连接都结束后调用回调，这支持优雅关机。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "app"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "express-generator 提供了什么？",
    "options": [
      "生产环境负载均衡器",
      "内置数据库",
      "带路由和视图的脚手架式 Express 应用骨架",
      "TypeScript 编译器"
    ],
    "correctIndex": 2,
    "explanation": "生成器会创建起始项目，其中包括 app.js、bin/www 启动脚本、routes 和 views 目录。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "生成的 Express 应用中哪个文件负责启动 HTTP 服务器？",
    "options": [
      "bin/www",
      "package-lock.json",
      "views/index",
      "routes/users"
    ],
    "correctIndex": 0,
    "explanation": "生成的 bin/www 脚本会创建服务器，从环境变量设置端口，并调用 app.listen。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "supertest 在 Express 中主要用于什么？",
    "options": [
      "编译模板",
      "在不启动监听器的情况下对应用发起 HTTP 请求",
      "生成路由",
      "在生产环境中管理会话"
    ],
    "correctIndex": 1,
    "explanation": "Supertest 可直接接收 Express 应用函数，并在测试中发起请求，因此无需单独监听的服务器。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "哪个值可以直接传给 supertest 的 request()？",
    "options": [
      "视图文件的路径",
      "仅 Router",
      "Express 应用函数",
      "数据库连接字符串"
    ],
    "correctIndex": 2,
    "explanation": "Supertest 接受 Express 应用函数，并在内部为每个测试请求创建一个临时服务器。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "为何要为已部署的 Express 应用设置 NODE_ENV=production？",
    "options": [
      "它会禁用所有路由",
      "它会将默认端口改为 443",
      "它会安装依赖",
      "它会启用视图缓存和减少错误细节等优化"
    ],
    "correctIndex": 3,
    "explanation": "Express 会根据环境启用生产行为，包括模板缓存和更简洁的错误输出。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "将 Express 置于反向代理之后的一个常见原因是什么？",
    "options": [
      "终止 TLS 并将请求转发给应用",
      "免除对路由的需求",
      "增加视图引擎数量",
      "完全禁用 HTTP"
    ],
    "correctIndex": 0,
    "explanation": "反向代理负责处理 TLS、静态资源和负载均衡，并将应用请求转发到内部端口上的 Express。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "proxy"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "morgan 中间件做什么？",
    "options": [
      "解析 JSON 请求体",
      "提供静态文件",
      "记录 HTTP 请求",
      "加密 cookie"
    ],
    "correctIndex": 2,
    "explanation": "Morgan 是 HTTP 请求记录器，会为每个请求写出一行日志，通常写到标准输出。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "哪种 morgan 格式类似于 Apache combined 日志？",
    "options": [
      "tiny",
      "combined",
      "dev",
      "short"
    ],
    "correctIndex": 1,
    "explanation": "combined 格式会生成 Apache 风格的合并日志条目，其中包含远程地址、用户、日期、请求、状态码和引用来源。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "compression 中间件为响应添加了什么？",
    "options": [
      "gzip 或 deflate 压缩后的响应体",
      "额外的路由参数",
      "会话 cookie",
      "仅 ETag"
    ],
    "correctIndex": 0,
    "explanation": "压缩会用 gzip 或 deflate 减小响应大小，以一定的 CPU 开销换取更短的传输时间。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "在生产环境启用视图缓存时，缓存的是什么？",
    "options": [
      "面向每个用户渲染出的 HTML",
      "请求体",
      "数据库连接",
      "已编译的模板"
    ],
    "correctIndex": 3,
    "explanation": "Express 缓存的是已编译的视图模板，而不是渲染输出，因此每个请求仍会用自己的局部变量进行渲染。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "views"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "哪个包为 Express 提供 TypeScript 声明？",
    "options": [
      "morgan",
      "@types/express",
      "multer",
      "body-parser"
    ],
    "correctIndex": 1,
    "explanation": "Express 的类型定义以 @types/express 形式发布，并声明了 Request、Response 和 NextFunction 等类型。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "在 TypeScript 中，Express 处理函数参数通常如何标注类型？",
    "options": [
      "标注为字符串值",
      "仅使用 any 和 unknown",
      "使用从 express 导入的 Request 和 Response",
      "使用 Buffer 类型"
    ],
    "correctIndex": 2,
    "explanation": "将 req 标注为 Request、res 标注为 Response，可获得 IntelliSense，并对 Express API 进行类型检查。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Express 中间件按什么顺序运行？",
    "options": [
      "按它们被注册的顺序",
      "按函数名称的字母顺序",
      "按相反顺序",
      "随机顺序"
    ],
    "correctIndex": 0,
    "explanation": "中间件按注册顺序依次执行，每个中间件都可以结束响应，或调用 next 继续向下执行。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "app"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Express 错误处理中间件的签名是什么？",
    "options": [
      "(req, res)",
      "(req, res, next)",
      "(err, req, res, next)",
      "(err, req, next)"
    ],
    "correctIndex": 2,
    "explanation": "错误中间件通过四个参数来识别，顺序依次是 err、req、res 和 next。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "挂载在 /users/:userId 的子路由器需要读取挂载路径中的 userId 参数。如何启用？",
    "options": [
      "创建路由器时传入 { mergeParams: true }",
      "调用两次 app.use()",
      "在中间件中手动赋值 req.params",
      "用路由器无法实现"
    ],
    "correctIndex": 0,
    "explanation": "mergeParams 会把父级挂载路径的参数合并进子路由器的 req.params（同名时子级优先）。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "路由模式 /users/:id 捕获了什么？",
    "options": [
      "仅查询字符串",
      "请求方法",
      "响应状态码",
      "存放在 req.params.id 中的路径片段"
    ],
    "correctIndex": 3,
    "explanation": "以冒号为前缀的片段是路由参数，其匹配值可通过 req.params 获取。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "哪条方法链在发送响应体之前设置状态码？",
    "options": [
      "res.status(404).send(\"not found\")",
      "res.code(404).send(\"not found\")",
      "res.sendStatus(404, \"not found\")",
      "res.http(404, \"not found\")"
    ],
    "correctIndex": 0,
    "explanation": "res.status 会设置 HTTP 状态码并返回 res，从而允许链式调用 send 或 json 等方法。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "哪个属性保存解析后的查询字符串值？",
    "options": [
      "req.body",
      "req.params",
      "req.query",
      "req.headers"
    ],
    "correctIndex": 2,
    "explanation": "req.query 暴露请求 URL 中解析后的查询字符串参数。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "express.json() 做什么？",
    "options": [
      "解析查询字符串",
      "将 JSON 请求体解析到 req.body 中",
      "提供静态文件",
      "记录请求"
    ],
    "correctIndex": 1,
    "explanation": "内置的 JSON 请求体解析器会读取 Content-Type 为 application/json 的请求体，并将结果赋给 req.body。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "哪个中间件处理 multipart/form-data 文件上传？",
    "options": [
      "express.json",
      "express.static",
      "morgan",
      "multer"
    ],
    "correctIndex": 3,
    "explanation": "Express 不原生解析 multipart 请求体；multer 是常用的文件上传中间件。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "express-session 默认将会话数据存储在哪里？",
    "options": [
      "服务器内存中，以 cookie id 为键",
      "仅浏览器 localStorage 中",
      "视图模板中",
      "响应头中"
    ],
    "correctIndex": 0,
    "explanation": "默认的 MemoryStore 会将会话数据保存在服务器上，只向客户端发送会话 id cookie。生产应用应使用持久化存储。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "cors 中间件设置哪个响应头以允许跨源访问？",
    "options": [
      "Content-Encoding",
      "Cache-Control",
      "Access-Control-Allow-Origin",
      "X-Frame-Options"
    ],
    "correctIndex": 2,
    "explanation": "CORS 中间件会设置 Access-Control-Allow-Origin 及相关响应头，从而让浏览器允许跨源请求。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "helmet 的主要目的是什么？",
    "options": [
      "解析表单请求体",
      "设置与安全相关的 HTTP 响应头",
      "缓存模板",
      "路由请求"
    ],
    "correctIndex": 1,
    "explanation": "Helmet 会设置 X-Content-Type-Options 和 Strict-Transport-Security 等响应头，以减少常见的 Web 漏洞。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "express.static(\"public\") 做什么？",
    "options": [
      "提供 public 目录中的文件",
      "渲染 public 中的模板",
      "解析 JSON 请求体",
      "启用 HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "内置静态中间件会提供给定目录中的文件，并处理索引文件和缓存响应头。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "res.render(\"index\") 做什么？",
    "options": [
      "重定向到 /index",
      "静态提供 index.html",
      "解析请求体",
      "渲染视图模板并发送生成的 HTML"
    ],
    "correctIndex": 3,
    "explanation": "res.render 会用配置好的引擎编译指定模板，并发送渲染后的 HTML 响应。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "cookie 上的 httpOnly 标志阻止了什么？",
    "options": [
      "通过 HTTPS 发送该 cookie",
      "客户端 JavaScript 读取该 cookie",
      "服务器设置该 cookie",
      "该 cookie 过期"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly 将 cookie 限制为仅通过 HTTP 请求发送，从而降低跨站脚本攻击的影响。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "限流主要解决什么问题？",
    "options": [
      "模板渲染缓慢",
      "缺少 CORS 响应头",
      "来自客户端的滥用或过量请求",
      "未经解析的请求体"
    ],
    "correctIndex": 2,
    "explanation": "限流会限制客户端在时间窗口内可发出的请求数，有助于防御暴力破解和拒绝服务攻击。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "身份验证验证什么？",
    "options": [
      "用户或客户端的身份",
      "请求体的语法",
      "是否存在视图引擎",
      "响应状态码"
    ],
    "correctIndex": 0,
    "explanation": "身份验证确立请求者是谁，而授权决定该身份可以做什么。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "在 Passport 中，策略（strategy）做什么？",
    "options": [
      "渲染视图",
      "提供静态文件",
      "压缩响应",
      "使用特定机制对请求进行身份验证"
    ],
    "correctIndex": 3,
    "explanation": "Passport 策略（如 LocalStrategy 或 OAuth）实现了验证凭据的某种具体方式。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "自定义 Express 模板引擎必须导出哪个函数？",
    "options": [
      "render",
      "compile",
      "__express",
      "engine"
    ],
    "correctIndex": 2,
    "explanation": "加载自定义模板引擎时，Express 会查找导出的 __express(path, options, callback) 函数。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "app.locals 与 res.locals 有何区别？",
    "options": [
      "它们是相同的别名",
      "app.locals 在整个应用范围内有效，而 res.locals 按请求有效",
      "res.locals 在整个应用范围内有效，而 app.locals 按请求有效",
      "两者在视图中都不可见"
    ],
    "correctIndex": 1,
    "explanation": "app.locals 保存应用生命周期内有效的值；res.locals 的作用域是单个响应。两者都可供模板使用。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "req.baseUrl 代表什么？",
    "options": [
      "路由器或子应用被挂载的路径",
      "查询字符串",
      "响应状态码",
      "远程 IP 地址"
    ],
    "correctIndex": 0,
    "explanation": "req.baseUrl 是匹配到的挂载路径，而 req.path 包含已挂载路由器内部剩余的路径。",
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
    "question": "哪个方法用于配置视图引擎等应用设置？",
    "options": [
      "app.param()",
      "app.locals()",
      "app.use()",
      "app.set()"
    ],
    "correctIndex": 3,
    "explanation": "app.set 用于设置应用配置；app.enable 和 app.disable 是布尔设置的快捷方法。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "app.param(\"id\", fn) 做什么？",
    "options": [
      "删除 id 参数",
      "设置默认响应状态码",
      "当路由包含名为 id 的参数时运行 fn",
      "创建新的路由器"
    ],
    "correctIndex": 2,
    "explanation": "app.param 为命名路由参数注册回调逻辑，并在匹配的路由处理函数之前运行。",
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
    "question": "ETag 对静态资源有什么好处？",
    "options": [
      "可自动压缩响应",
      "可让浏览器通过条件请求重新验证缓存文件",
      "可重命名文件",
      "可完全禁用缓存"
    ],
    "correctIndex": 1,
    "explanation": "serve-static 会生成 ETag，使客户端可发送 If-None-Match，并在文件未变化时收到 304 响应。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "哪条陈述正确？\n\n```\nconst admin = express();\nadmin.get(\"/users\", (req, res) => res.send(\"admin\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "GET /admin/users 由 admin 处理，且 req.baseUrl 为 \"/admin\"",
      "GET /users 由 admin 处理",
      "GET /admin/users 始终返回 404",
      "admin 必须单独调用 listen()"
    ],
    "correctIndex": 0,
    "explanation": "将子应用挂载到 /admin 后，其 /users 路由可在 /admin/users 访问，且 req.baseUrl 被设为 /admin。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "GET /admin/panel 发送什么？\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(admin.mountpath));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "/admin/panel",
      "/panel",
      "/admin",
      "空字符串"
    ],
    "correctIndex": 2,
    "explanation": "app.mountpath 是子应用被挂载的路径，因此无论内部路由如何，它都是 /admin。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "GET /api/items 时会记录什么？\n\n```\napp.use(\"/api\", (req, res, next) => {\n  console.log(req.url);\n  next();\n});\n```",
    "options": [
      "/api/items",
      "/items",
      "undefined",
      "/api"
    ],
    "correctIndex": 1,
    "explanation": "在已挂载的回调内部，挂载路径会从 req.url 中移除，剩下 /items。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "request"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "GET /secret 发送什么？\n\n```\napp.use((req, res) => res.send(\"first\"));\napp.get(\"/secret\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "route",
      "404 Not Found",
      "500 Internal Server Error",
      "first"
    ],
    "correctIndex": 3,
    "explanation": "app.use 中间件最先注册且从不调用 next，因此在路由运行前就结束了响应。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "该路由被拒绝时（reject）会发生什么？\n\n```\napp.get(\"/x\", async (req, res) => {\n  throw new Error(\"boom\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "进程因未处理的拒绝而崩溃",
      "返回 404",
      "错误中间件发送状态码 500 和 boom",
      "响应无限期挂起"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 会将拒绝的 Promise 转发到错误中间件，后者以状态码 500 发送错误信息。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "在 Express 4 中需要哪种包装？\n\n```\napp.get(\"/x\", wrap(async (req, res) => {\n  await Promise.reject(new Error(\"boom\"));\n}));\n```",
    "options": [
      "捕获拒绝并调用 next(err) 的包装",
      "忽略该 Promise 的包装",
      "设置视图缓存的包装",
      "不需要任何包装"
    ],
    "correctIndex": 0,
    "explanation": "Express 4 不处理 Promise 拒绝，因此包装必须捕获拒绝并将错误传递给 next。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "该路由发送什么响应体？\n\n```\napp.get(\"/stream\", (req, res) => {\n  res.write(\"a\");\n  res.write(\"b\");\n  res.end();\n});\n```",
    "options": [
      "仅 a",
      "ab",
      "仅 b",
      "空响应体"
    ],
    "correctIndex": 1,
    "explanation": "每次 res.write 都会追加一个数据块，res.end 完成响应，因此客户端收到 ab。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "响应如何投递？\n\n```\napp.get(\"/file\", (req, res) => {\n  fs.createReadStream(\"big.txt\").pipe(res);\n});\n```",
    "options": [
      "整个文件会先缓冲",
      "仅发送第一个数据块",
      "Express 抛出 TypeError",
      "流读取时逐块发送"
    ],
    "correctIndex": 3,
    "explanation": "将可读流管道接入 res 后，每个数据块在到达时便会写入响应。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "req.ip 返回什么？\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n// X-Forwarded-For: 203.0.113.9\n```",
    "options": [
      "203.0.113.9",
      "代理的套接字地址",
      "空字符串",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "信任一跳代理后，Express 会使用 X-Forwarded-For，因此 req.ip 是转发过来的客户端地址。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "req.protocol 是什么？\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n// X-Forwarded-Proto: https\n```",
    "options": [
      "http",
      "ws",
      "https",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "在受信任代理下，Express 会读取 X-Forwarded-Proto，将 req.protocol 设为 https。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "哪条命令运行四个 Express 实例？\n\n```\n// app.js exports the Express app\npm2 start app.js -i 4\n```",
    "options": [
      "node app.js -i 4",
      "pm2 start app.js -i 4",
      "pm2 start app.js --workers 4",
      "npm cluster app.js 4"
    ],
    "correctIndex": 1,
    "explanation": "-i 标志告诉 PM2 要启动多少个实例，并在实例之间分发请求。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "这个处理函数做了什么？\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => server.close());\n```",
    "options": [
      "立即终止活动请求",
      "在另一个端口重启服务器",
      "删除所有会话",
      "停止接受新连接，并在活动连接结束后关闭"
    ],
    "correctIndex": 3,
    "explanation": "server.close 会停止接受新连接，并在关闭前等待现有连接结束，从而实现优雅关机。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "app"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "哪种改动可在关机期间报告 draining？\n\n```\nlet ready = true;\napp.get(\"/health\", (req, res) =>\n  res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));\n```",
    "options": [
      "在关闭服务器前将 ready 设为 false",
      "始终返回 200",
      "移除健康检查路由",
      "立即调用 process.exit"
    ],
    "correctIndex": 0,
    "explanation": "将 ready 翻转为 false 会让健康检查端点返回 503，从而使负载均衡器停止发送新流量。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "生成器创建了哪些文件？\n\n```\n// express myapp\n// cd myapp && npm install\n```",
    "options": [
      "仅 index.js 和 package.json",
      "app.js、bin/www、routes/ 和 views/",
      "仅 Dockerfile",
      "数据库模式和仅路由"
    ],
    "correctIndex": 1,
    "explanation": "生成的骨架包含 app.js、bin/www 启动脚本、routes 和 views 目录。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "哪条命令使用 EJS 模板？\n\n```\nexpress --view=ejs myapp\n```",
    "options": [
      "express myapp ejs",
      "express -ejs myapp",
      "express --view=ejs myapp",
      "express --engine=ejs myapp"
    ],
    "correctIndex": 2,
    "explanation": "--view 选项选择生成应用所用的模板引擎。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "哪一行发起请求？\n\n```\nconst request = require(\"supertest\");\nrequest(app).get(\"/\").expect(200, done);\n```",
    "options": [
      "request(app).get(\"/\")",
      "app.listen(3000)",
      "http.createServer(app)",
      "express.Router()"
    ],
    "correctIndex": 0,
    "explanation": "Supertest 接收应用函数，并为给定路径和方法构建请求。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "这个断言检查什么？\n\n```\nrequest(app).post(\"/echo\").send({ a: 1 })\n  .expect(200)\n  .expect({ a: 1 }, done);\n```",
    "options": [
      "仅状态码",
      "仅 Content-Type 响应头",
      "路由缺失",
      "状态码 200，且 JSON 响应体为 { a: 1 }"
    ],
    "correctIndex": 3,
    "explanation": "第一个 expect 检查状态码，第二个将解析后的响应体与给定对象进行比较。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "json"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "此应用在生产环境中应如何启动？\n\n```\n// app.js reads process.env.PORT\napp.listen(process.env.PORT || 3000);\n```",
    "options": [
      "node --inspect app.js",
      "NODE_ENV=production node app.js",
      "npm install production",
      "NODE_ENV=test node app.js"
    ],
    "correctIndex": 1,
    "explanation": "将 NODE_ENV 设为 production 可启用 Express 的优化，例如模板缓存和更简洁的错误信息。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "在 Nginx 之后，这项设置提供了什么？\n\n```\napp.set(\"trust proxy\", 1);\napp.listen(3000);\n```",
    "options": [
      "禁用代理",
      "将端口改为 80",
      "让 Express 遵循转发过来的客户端地址",
      "压缩响应"
    ],
    "correctIndex": 2,
    "explanation": "信任代理后，请求属性可反映反向代理转发过来的原始客户端信息。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "proxy"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "哪种格式给出 Apache 风格日志？\n\n```\napp.use(morgan(\"combined\"));\n```",
    "options": [
      "combined",
      "tiny",
      "short",
      "dev"
    ],
    "correctIndex": 0,
    "explanation": "combined 预设会以 Apache combined 日志格式记录请求。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "morgan 默认写到哪里？\n\n```\napp.use(morgan(\"tiny\"));\n```",
    "options": [
      "响应体",
      "名为 access.log 的文件",
      "stderr",
      "stdout"
    ],
    "correctIndex": 3,
    "explanation": "Morgan 默认使用 process.stdout，不过也可提供自定义流。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "这个中间件做什么？\n\n```\napp.use(compression());\napp.get(\"/data\", (req, res) => res.json(bigObject));\n```",
    "options": [
      "加密响应",
      "压缩响应体",
      "缓存路由结果",
      "限制请求大小"
    ],
    "correctIndex": 1,
    "explanation": "当客户端支持时，compression 会对响应体进行 gzip 压缩，从而减小负载大小。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "哪一行缓存已编译模板？\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"view cache\", true);\n```",
    "options": [
      "app.set(\"etag\", false)",
      "app.use(express.static(\"views\"))",
      "app.set(\"view cache\", true)",
      "app.disable(\"view cache\")"
    ],
    "correctIndex": 2,
    "explanation": "启用视图缓存会存储已编译模板，使其不会在每个请求时重新编译。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "views"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "哪个导入为下面的处理函数标注类型？\n\n```\nimport { Request, Response } from \"express\";\napp.get(\"/\", (req: Request, res: Response) => {\n  res.send(\"ok\");\n});\n```",
    "options": [
      "来自 express 的 Request 和 Response",
      "fs 和 path",
      "string 和 number",
      "any 和 void"
    ],
    "correctIndex": 0,
    "explanation": "Express 类型声明提供了 Request 和 Response 接口，用于标注路由处理函数的类型。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "哪个包安装类型定义？\\nnpm install --save-dev @types/express",
    "options": [
      "express-types",
      "typescript-express",
      "@types/express",
      "@express/types"
    ],
    "correctIndex": 2,
    "explanation": "DefinitelyTyped 包 @types/express 为 Express 提供 TypeScript 声明。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "GET /a 时会记录什么？\n\n```\napp.use((req, res, next) => { console.log(\"one\"); next(); });\napp.get(\"/a\", (req, res) => { console.log(\"two\"); res.send(\"ok\"); });\n```",
    "options": [
      "先 two 后 one",
      "仅 two",
      "仅 one",
      "先 one 后 two"
    ],
    "correctIndex": 3,
    "explanation": "中间件按注册顺序运行，因此记录器先打印 one，路由再打印 two。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "哪个处理函数捕获这个错误？\n\n```\napp.get(\"/bad\", (req, res, next) => next(new Error(\"bad\")));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "路由处理函数本身",
      "四参数中间件",
      "express.static",
      "模板引擎"
    ],
    "correctIndex": 1,
    "explanation": "用 Error 调用 next 会跳过普通中间件，并到达四参数错误处理函数。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "GET /api/users 返回什么？\n\n```\nconst router = express.Router();\nrouter.get(\"/users\", (req, res) => res.json([]));\napp.use(\"/api\", router);\n```",
    "options": [
      "空 JSON 数组",
      "404 Not Found",
      "字符串 api",
      "500 错误"
    ],
    "correctIndex": 0,
    "explanation": "路由器路由挂载在 /api 之下，因此 GET /api/users 会运行该处理函数并返回空数组。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "GET /users/42 发送什么？\n\n```\napp.get(\"/users/:id\", (req, res) => res.send(req.params.id));\n```",
    "options": [
      ":id",
      "undefined",
      "42",
      "404 Not Found"
    ],
    "correctIndex": 2,
    "explanation": ":id 片段捕获 42，可从 req.params.id 读取。",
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
    "question": "GET /search?q=node 发送什么？\n\n```\napp.get(\"/search\", (req, res) => res.send(req.query.q));\n```",
    "options": [
      "?q=node",
      "node",
      "undefined",
      "500 错误"
    ],
    "correctIndex": 1,
    "explanation": "req.query.q 包含解析后的查询字符串值 node。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "对于 JSON POST 请求，req.body 包含什么？\n\n```\napp.use(express.json());\napp.post(\"/echo\", (req, res) => res.json(req.body));\n// body: { \"x\": 1 }\n```",
    "options": [
      "空对象",
      "undefined",
      "原始字符串",
      "x 等于 1 的对象"
    ],
    "correctIndex": 3,
    "explanation": "express.json 会将 JSON 请求体解析到 req.body 中，因此响应会回显该对象。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "哪个中间件解析 HTML 表单 POST？\n\n```\napp.use(express.urlencoded({ extended: true }));\n```",
    "options": [
      "express.urlencoded",
      "express.json",
      "express.static",
      "morgan"
    ],
    "correctIndex": 0,
    "explanation": "urlencoded 解析器处理 application/x-www-form-urlencoded 请求体，并填充 req.body。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "哪个选项接受名为 avatar 的单个上传文件？\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/upload\", upload.single(\"avatar\"), (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "upload.none()",
      "upload.array(\"avatar\")",
      "upload.single(\"avatar\")",
      "upload.fields(\"avatar\")"
    ],
    "correctIndex": 2,
    "explanation": "single() 恰好接受一个文件字段，并将其暴露为 req.file。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "这个中间件为请求添加了什么？\n\n```\napp.use(session({ secret: \"s\", resave: false,\n  saveUninitialized: false }));\n```",
    "options": [
      "req.cookies",
      "req.session",
      "req.user",
      "req.body"
    ],
    "correctIndex": 1,
    "explanation": "express-session 会创建 req.session，使处理函数能够读写按用户划分的会话数据。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "默认添加哪个响应头？\n\n```\napp.use(cors());\n```",
    "options": [
      "Content-Encoding: gzip",
      "X-Powered-By: Express",
      "Set-Cookie: sid",
      "Access-Control-Allow-Origin: *"
    ],
    "correctIndex": 3,
    "explanation": "cors 中间件默认将 Access-Control-Allow-Origin 设为 *，从而允许所有源。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "helmet 可以设置哪个响应头？\n\n```\napp.use(helmet());\n```",
    "options": [
      "X-Content-Type-Options: nosniff",
      "X-Powered-By: Express",
      "Server: nginx",
      "Allow: GET"
    ],
    "correctIndex": 0,
    "explanation": "Helmet 会将 X-Content-Type-Options 设为 nosniff，并设置其他保护性响应头。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "GET /style.css 提供什么内容？\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "views/style.css",
      "404 Not Found",
      "public/style.css",
      "根路由的响应"
    ],
    "correctIndex": 2,
    "explanation": "静态中间件会将 URL 路径映射到配置目录中的文件。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "哪个引擎渲染视图？\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "ejs",
      "pug",
      "handlebars",
      "mustache"
    ],
    "correctIndex": 1,
    "explanation": "视图引擎设置会为未显式指定扩展名的 res.render 调用选择 pug。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "哪个 cookie 无法被客户端 JavaScript 读取？\n\n```\nres.cookie(\"sid\", \"abc\", { httpOnly: true });\n```",
    "options": [
      "没有",
      "所有 cookie",
      "仅安全 cookie",
      "sid"
    ],
    "correctIndex": 3,
    "explanation": "httpOnly 标志将 sid cookie 限制为仅通过 HTTP 请求发送，使其不出现在 document.cookie 中。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "这项设置限制什么？\n\n```\napp.use(rateLimit({ windowMs: 60000, max: 5 }));\n```",
    "options": [
      "每个客户端每分钟五次请求",
      "全局每秒五次请求",
      "每分钟六十次请求",
      "仅失败的登录"
    ],
    "correctIndex": 0,
    "explanation": "windowMs 为 60000 毫秒，max 为 5，因此每个客户端每分钟可发送五次请求。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "失败时该路由发送什么状态码？\n\n```\napp.post(\"/login\", (req, res) => {\n  if (!valid(req.body)) return res.status(401).send(\"no\");\n  res.send(\"yes\");\n});\n```",
    "options": [
      "200 OK",
      "301 Moved",
      "401 Unauthorized",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "状态码 401 表示需要进行身份验证或身份验证失败。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "passport.use 注册了什么？\n\n```\npassport.use(new LocalStrategy(verify));\n```",
    "options": [
      "视图引擎",
      "策略",
      "静态目录",
      "请求记录器"
    ],
    "correctIndex": 1,
    "explanation": "passport.use 会注册一个对请求凭据进行验证的身份验证策略。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "自定义引擎提供了哪个导出？\n\n```\n// my-engine.js\nexports.__express = function (path, options, cb) {\n  cb(null, \"<h1>ok</h1>\");\n};\n```",
    "options": [
      "render",
      "compile",
      "engine",
      "__express"
    ],
    "correctIndex": 3,
    "explanation": "Express 通过导出且带回调签名的 __express 函数加载自定义引擎。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "模板中可见哪个变量？\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "site",
      "没有",
      "仅内置局部变量",
      "仅 req"
    ],
    "correctIndex": 0,
    "explanation": "app.locals 的值会合并到模板局部变量中，因此渲染时 site 可用。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "GET /a/b 发送什么？\n\n```\napp.get(\"/a/b\", (req, res) => res.send(req.path));\n```",
    "options": [
      "/b",
      "a/b",
      "/a/b",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "req.path 是请求 URL 去掉查询字符串后的路径部分，因此为 /a/b。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "这一行定义了什么？\n\n```\napp.set(\"port\", process.env.PORT || 3000);\n```",
    "options": [
      "路由参数",
      "名为 port 的应用设置",
      "响应头",
      "cookie 选项"
    ],
    "correctIndex": 1,
    "explanation": "app.set 会在应用上存储一个命名的设置，其他代码可通过 app.get 读取。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "发送什么状态码？\n\n```\napp.get(\"/missing\", (req, res) => res.status(404).send(\"gone\"));\n```",
    "options": [
      "200",
      "302",
      "500",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "res.status 会在 send 写出响应体之前将状态码设为 404。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "GET /err 发送什么？\n\n```\napp.get(\"/err\", (req, res, next) => next(\"oops\"));\napp.use((err, req, res, next) => res.status(500).send(String(err)));\n```",
    "options": [
      "500 和 oops",
      "404 Not Found",
      "200 和 oops",
      "未捕获的异常"
    ],
    "correctIndex": 0,
    "explanation": "将值传给 next 会调用错误中间件，后者将该字符串作为 500 响应的响应体发送。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "哪个响应头被移除？\n\n```\napp.disable(\"x-powered-by\");\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "禁用 x-powered-by 设置可阻止 Express 添加 X-Powered-By 响应头。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "app"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "这个端点提供了什么？\n\n```\napp.get(\"/healthz\", (req, res) => res.status(200).send(\"ok\"));\n```",
    "options": [
      "404 处理函数",
      "状态码为 200 的存活响应",
      "重定向到 /",
      "关机信号"
    ],
    "correctIndex": 1,
    "explanation": "返回 200 的健康端点让编排器得知进程存活且可处理流量。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "app.get 如何区分读取设置和注册路由？",
    "options": [
      "一个参数读取设置；路径加处理函数则注册 GET 路由",
      "参数个数从不影响，两者都注册路由",
      "处理函数是字符串时才读取设置",
      "app.get 始终注册路由，设置只能用 app.set"
    ],
    "correctIndex": 0,
    "explanation": "app.get(name) 只有一个参数时返回应用程序设置，app.get(path, handler) 则注册 GET 路由。调用的参数个数决定适用哪种行为。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "app.set(\"case sensitive routing\", true) 后会发生什么？",
    "options": [
      "所有路由被删除，必须重新注册",
      "/Users 和 /users 被视为不同的路由",
      "查询字符串变为大小写敏感",
      "只有 POST 路由能继续工作"
    ],
    "correctIndex": 1,
    "explanation": "启用大小写敏感路由后，Express 会大小写敏感地比较路径段。默认路由不区分大小写，路径中的大小写差异会被忽略。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "路由处理函数中 next(\"route\") 有什么作用？",
    "options": [
      "从第一层重新启动整个中间件栈",
      "立即发送已匹配路由处理函数的响应",
      "跳过当前路由的其余处理函数，继续到下一个匹配的路由",
      "抛出错误并以 500 响应处理"
    ],
    "correctIndex": 2,
    "explanation": "把字符串 \"route\" 传给 next 会跳过本次请求当前路由的其余回调。Express 接着查找下一个匹配的路由，而不是下一个中间件。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "代理部署时 req.hostname 从哪里来？",
    "options": [
      "始终来自 TCP 连接的对端地址",
      "只能来自名为 host 的请求体字段",
      "来自请求路径第一个斜杠之前的部分",
      "来自 Host 请求头，或启用 trust proxy 时的 X-Forwarded-Host"
    ],
    "correctIndex": 3,
    "explanation": "req.hostname 从 Host 请求头解析。启用 trust proxy 时，Express 改为信任 X-Forwarded-Host，因此该值反映客户端看到的主机名。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "res.sendStatus(200) 会发送什么响应体？",
    "options": [
      "纯文本原因短语 OK，状态码 200",
      "状态码 200 的空响应体",
      "描述状态的 JSON 对象",
      "请求路径，状态码 200"
    ],
    "correctIndex": 0,
    "explanation": "sendStatus 设置状态码并发送标准原因短语作为响应体，因此 200 发送文本 OK。它是设置状态码并发送该短语的简写。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "为什么 Router 可以直接传给 app.use(\"/api\", router)？",
    "options": [
      "app.use 会自动把普通对象转成路由器",
      "Router 本身就是带 (req, res, next) 签名的中间件函数",
      "Router 只有在调用 app.listen 后才能工作",
      "app.use 会为路由器注册一个独立的 HTTP 服务器"
    ],
    "correctIndex": 1,
    "explanation": "express.Router() 返回一个中间件函数，内部管理自己的路由栈。因为它具有中间件签名，app.use 可以像挂载其它中间件一样挂载它。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "NODE_ENV 为 production 时，默认错误处理器有什么不同？",
    "options": [
      "每个错误都返回 200 状态",
      "禁用所有错误处理中间件",
      "从 HTML 错误响应中省略堆栈跟踪",
      "自动重试失败的处理函数"
    ],
    "correctIndex": 2,
    "explanation": "内置的最终处理器在生产环境隐藏堆栈跟踪，避免把内部细节泄露给客户端。开发环境则包含堆栈以便调试。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "deployment"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "静态文件夹只给裸相对名（如 \"public\"）会出什么问题？",
    "options": [
      "它始终相对于调用 express.static 的文件解析",
      "Express 完全拒绝相对路径",
      "它优先在 node_modules 文件夹中查找",
      "它相对于 process.cwd() 解析，因此工作目录必须是项目根目录"
    ],
    "correctIndex": 3,
    "explanation": "express.static 把相对根目录相对于当前工作目录解析，而不是源文件位置。因此应用通常用 path.join(__dirname, \"public\") 构造绝对路径，避免受启动目录影响。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "/user/:id 中 :id 这类命名参数捕获什么？",
    "options": [
      "恰好一个路径段，到下一个斜杠为止",
      "/user/ 之后包括斜杠的全部内容",
      "整个查询字符串",
      "仅数字文本，不包括单词"
    ],
    "correctIndex": 0,
    "explanation": "命名路由参数匹配单个路径段，到下一个斜杠为止。若要捕获包括斜杠在内的剩余部分，需要改用通配符模式。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "app.set(\"query parser\", \"simple\") 改了什么？",
    "options": [
      "完全禁用路由参数",
      "查询解析改用扁平的 querystring 模块，而不是嵌套的 qs 解析",
      "处理函数看到查询值之前先编码",
      "把查询值移到 req.params 中"
    ],
    "correctIndex": 1,
    "explanation": "simple 解析器用 Node 的 querystring，生成扁平键。extended 默认值用 qs，能理解 a[b]=1 这类嵌套括号语法。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "哪个内置请求体解析器把请求体保留为 Buffer？",
    "options": [
      "express.json()",
      "express.urlencoded()",
      "express.raw()",
      "express.text()"
    ],
    "correctIndex": 2,
    "explanation": "express.raw() 收集请求体但不解码，把 req.body 暴露为 Buffer。express.text() 则把它解码成字符串。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "express.json() 的 strict 选项（默认值）拒绝什么？",
    "options": [
      "大于 100kb 的任何 JSON 请求体",
      "没有 charset 的 JSON",
      "JSON 对象中的重复键",
      "42 或 \"text\" 这类顶级原始值，只允许对象和数组"
    ],
    "correctIndex": 3,
    "explanation": "启用 strict 时，JSON 解析器只接受顶层数组和对象。裸的原始值请求体会因为对这个解析器无效而被拒绝。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "express.urlencoded() 的 parameterLimit 选项控制什么？",
    "options": [
      "一个请求体中接受的 key=value 对的最大数量",
      "单个值的最长长度",
      "有多少路由可以读取请求体",
      "上传文件的最大大小"
    ],
    "correctIndex": 0,
    "explanation": "parameterLimit 限制 urlencoded 解析器处理单个请求体的参数数量。超过上限的请求体会被拒绝，从而限制用海量表单提交造成的滥用。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "multer 内存存储对上传文件保留什么？",
    "options": [
      "仅原始文件名",
      "内存中 req.file.buffer 里保存的文件内容",
      "磁盘上的临时路径",
      "调整尺寸后的缩略图"
    ],
    "correctIndex": 1,
    "explanation": "使用内存存储时，multer 把上传字节存入 req.file.buffer，而不是写到磁盘。适合不持久化、直接处理或转发文件的流程。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "在 express-validator 中，matchedData(req) 返回什么？",
    "options": [
      "请求中发送的每个请求头",
      "未解析的原始请求体",
      "验证链覆盖的字段，且都在净化器执行之后",
      "与查询匹配的数据库记录列表"
    ],
    "correctIndex": 2,
    "explanation": "matchedData 只提取验证链实际处理过的字段，并已应用净化器。客户端未经验证的额外字段不会包含在内。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "request"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "签名 cookie 验证失败时，req.signedCookies 里会出现什么？",
    "options": [
      "像未签名那样解码出的值",
      "cookie 被静默移到 req.cookies",
      "整个请求抛出异常",
      "该键的值为 false，表示签名无效"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser 验证签名 cookie，失败时把 req.signedCookies 中对应键设为 false。处理函数可用它拒绝被篡改的 cookie。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "views 设置除了单个目录字符串，还可以是什么？",
    "options": [
      "按顺序搜索模板的目录数组",
      "模板服务器的端口号",
      "只能指向 CDN 的 URL",
      "自己渲染模板的函数"
    ],
    "correctIndex": 0,
    "explanation": "views 设置接受文件夹数组，Express 解析视图名时按顺序搜索这些文件夹。这样可以把主题模板叠加在应用模板之上。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "没有为扩展名注册引擎时，res.render(\"index\") 时 Express 如何找到引擎？",
    "options": [
      "使用内置的 HTML 渲染器",
      "require 视图引擎设置指定的模块，并使用其 __express 导出",
      "运行时下载引擎",
      "把模板按纯文本原样处理"
    ],
    "correctIndex": 1,
    "explanation": "扩展名未注册时，Express 加载视图引擎设置指定的包（例如 pug），并调用其 __express 函数。用 app.engine 注册可覆盖这一查找。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "为什么要在路由之前注册的中间件里给 res.locals 赋值？",
    "options": [
      "它们会与之后的每个请求共享",
      "Express 会把它们写进数据库",
      "它们在本次请求后续渲染的模板中可用",
      "它们取代请求头"
    ],
    "correctIndex": 2,
    "explanation": "res.locals 只作用于一次响应周期，因此中间件可以填充值，供路由处理函数及其模板在本次请求中读取。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "middleware"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "express.static 的 index 选项设为 false 有什么效果？",
    "options": [
      "禁用整个静态中间件",
      "在任何地方禁止 index.html 文件",
      "停止生成 ETag",
      "目录请求不再提供索引文件，而是穿透或返回 403"
    ],
    "correctIndex": 3,
    "explanation": "默认情况下 serve-static 对目录请求提供 index.html。把 index 设为 false 可禁用该行为，目录请求不会再用索引文件响应。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "用户登录时为什么应重新生成会话标识符？",
    "options": [
      "防御用登录前标识符进行的会话固定攻击",
      "自动改变数据库结构",
      "让 cookie 更大、更难窃取",
      "不再需要会话密钥"
    ],
    "correctIndex": 0,
    "explanation": "登录时重新生成会话 id 可防止攻击者把先前的匿名 id 固定下来后，在认证后复用它。认证后的会话会得到一个全新的标识符。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "passport.serializeUser 决定什么？",
    "options": [
      "请求哪些 OAuth 作用域",
      "之后识别用户所需的、存入会话的最小值",
      "密码哈希算法",
      "哪些路由需要登录"
    ],
    "correctIndex": 1,
    "explanation": "serializeUser 选择写入会话的值（常用用户 id）。后续请求中 deserializeUser 把这个已存的值还原成用户对象。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "没有显式 maxAge 的会话 cookie 何时过期？",
    "options": [
      "恰好 24 小时后",
      "服务器重启时",
      "浏览器关闭时，作为浏览器会话 cookie",
      "永不，HTTP cookie 没有 maxAge 就永久有效"
    ],
    "correctIndex": 2,
    "explanation": "没有 Expires 或 Max-Age 时，cookie 是只在浏览器运行期间有效的会话 cookie。会话存储可能在服务端保留数据更久，但浏览器关闭时会丢弃该 cookie。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "cors 的 origin 设为通配符时，带凭据的跨源请求为什么失败？",
    "options": [
      "浏览器完全忽略带凭据请求的 CORS",
      "cors 包拒绝用通配符启动",
      "带凭据的响应必须用 JSON 正文",
      "浏览器拒绝 Access-Control-Allow-Origin * 与凭据同时出现，必须回显具体源"
    ],
    "correctIndex": 3,
    "explanation": "带凭据的请求，浏览器不会接受通配的允许源。服务器必须回显一个具体的可信源，并发送允许凭据的响应头。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "helmet 的 frameguard（X-Frame-Options）防御什么？",
    "options": [
      "页面把本站框进 iframe 的点击劫持",
      "路由处理函数中的 SQL 注入",
      "暴力登录尝试",
      "慢速 loris 式连接占用"
    ],
    "correctIndex": 0,
    "explanation": "X-Frame-Options 告诉浏览器页面能否被嵌入框架。禁止嵌入可防止攻击者在自己的框架里叠加真实页面实施点击劫持。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "express-rate-limit 的 standardHeaders 选项给响应加什么？",
    "options": [
      "额外请求的免费额度",
      "描述上限、剩余次数和重置时间的 RateLimit 头",
      "达到上限后自动返回 200",
      "针对受限客户端的会话 cookie"
    ],
    "correctIndex": 1,
    "explanation": "启用 standardHeaders 后，限流器发送 RateLimit-Limit、RateLimit-Remaining 和 RateLimit-Reset 头。客户端可在被限流前调整，而不是只能从 429 才发现上限。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "部署的 Express 应用的 TLS 通常在哪里终止？",
    "options": [
      "每个路由处理函数内部",
      "把证书装进 express.json 选项",
      "应用前面的反向代理处，由它向 Express 转发普通 HTTP",
      "视图引擎渲染前"
    ],
    "correctIndex": 2,
    "explanation": "Nginx 或云负载均衡器等反向代理常终止 TLS，再在私有端口把 HTTP 转发给 Express。Express 无需自己管理证书即可正常运行。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "用 app.use(\"/admin\", admin) 挂载子应用后，该挂载之后注册的父级中间件会怎样？",
    "options": [
      "始终在子应用之前运行",
      "被永久复制进子应用",
      "Express 拒绝在子应用挂载后注册中间件",
      "只有子应用通过调用 next 把控制权交回父级时才运行"
    ],
    "correctIndex": 3,
    "explanation": "注册顺序仍支配跨挂载边界的执行。挂载之后的中间件只在子应用不作答又把请求交回时运行。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "一次 app.use 调用传入挂载路径数组时能覆盖哪些路径？",
    "options": [
      "多个前缀同时生效，如 [\"/a\", \"/b\"]，共用同一个中间件或路由器",
      "只能含 URL 片段的路径",
      "完全不同应用中的路径",
      "只能是重复的根路径"
    ],
    "correctIndex": 0,
    "explanation": "app.use 接受路径数组，在每个路径上挂载中间件或路由器。路径段边界仍然适用，\"/a\" 匹配 \"/a\" 和 \"/a/...\"，但不匹配 \"/ab\"。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Express 5 中，自动的 Promise 拒绝处理是否也适用于传给 app.use 的异步中间件？",
    "options": [
      "不，异步中间件被静默忽略",
      "是，被拒绝的异步中间件像路由处理函数一样转发到错误处理器",
      "仅当用 app.get 注册时",
      "仅在生产模式下"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 通常转发各层被拒绝的 Promise，包括用 app.use 注册的异步中间件。错误随即流向下一个错误处理中间件。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "middleware"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "流式发送大响应时 res.write(chunk) 返回 false，发送方该怎么做？",
    "options": [
      "立即调用 res.end() 冲刷",
      "无视返回值更快地重复写入",
      "等 drain 事件再写，遵守背压",
      "把流改成一次 res.send 调用"
    ],
    "correctIndex": 2,
    "explanation": "write 返回 false 表示内部缓冲超过高水位。等 drain 可避免把整个载荷缓存在内存里。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "trust proxy 接受哪些作为字符串的预定义子网名？",
    "options": [
      "\"internal\"、\"external\" 和 \"cloud\"",
      "\"local\"、\"remote\" 和 \"global\"",
      "仅 \"private\" 和 \"public\"",
      "\"loopback\"、\"linklocal\" 和 \"uniquelocal\""
    ],
    "correctIndex": 3,
    "explanation": "除显式地址外，Express 还接受预定义名 loopback、linklocal、uniquelocal 作为可信代理范围。它们分别覆盖 127.0.0.0/8、链路本地和私有地址段。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "在现代 Node 中，哪个 cluster 属性表示当前进程是派生 worker 的主进程？",
    "options": [
      "cluster.isPrimary（旧别名 cluster.isMaster）",
      "cluster.isWorkerOnly",
      "cluster.isLeader",
      "process.isPrimary"
    ],
    "correctIndex": 0,
    "explanation": "cluster.isPrimary 是派生进程的现行名称，isMaster 是其别名。worker 检查相反的条件，然后继续运行应用。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Express 进程关机时，就绪检查和存活检查应如何区别？",
    "options": [
      "任一信号到达，两者都必须立刻失败",
      "就绪检查失败让负载均衡器停止发流量，存活检查在退出前保持健康",
      "存活检查立刻失败，就绪检查保持健康",
      "关机期间两个端点都不重要"
    ],
    "correctIndex": 1,
    "explanation": "排空期间就绪探针应开始失败，避免新流量进来，存活检查则在进程真正退出前保持正常。混淆两者会导致过早重启或流量打到将死的实例。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "生成的 Express 应用里，入口 bin/www 把监听代码放在哪？",
    "options": [
      "视图模板里",
      "每个路由器文件里",
      "bin/www 本身，它 require 应用并启动 HTTP 服务器",
      "仅 package.json 脚本里"
    ],
    "correctIndex": 2,
    "explanation": "生成器把服务器启动放在 bin/www：它 require 应用、规范化端口、创建 HTTP 服务器并调用 listen。应用模块本身不含 listen，可测试性更好。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "用 supertest 时为什么要把 Express 应用模块与 listen 调用分离？",
    "options": [
      "supertest 要求先有数据库连接",
      "让每个测试都以生产模式运行",
      "测试中需要渲染视图",
      "测试可通过导出的应用绑定临时端口，避免端口冲突"
    ],
    "correctIndex": 3,
    "explanation": "导出不带 listen 的应用，可让 supertest 在进程内用临时端口驱动它。测试里用固定端口会冲突、导致并行运行不稳定。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "部署的 Express 应用为什么必须从 process.env.PORT 读取端口？",
    "options": [
      "托管平台动态分配端口，并期望应用绑定它",
      "Express 禁止大于 1024 的字面端口",
      "PORT 变量会自动启用 HTTPS",
      "它把应用切换到集群模式"
    ],
    "correctIndex": 0,
    "explanation": "PaaS 等平台通过 PORT 注入所选端口并路由流量到它。硬编码 3000 会让平台无法连到进程。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "morgan 令牌 :response-time 报告什么？",
    "options": [
      "服务器启动以来的时间",
      "响应生成用时，单位毫秒",
      "会话 cookie 的 TTL",
      "限流窗口剩余时间"
    ],
    "correctIndex": 1,
    "explanation": ":response-time 令牌测量本次请求的处理耗时。把它写进自定义格式字符串，有助于从日志里发现慢端点。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "带指纹的静态资源为什么适合很长的 Cache-Control 时长？",
    "options": [
      "长时长会自动禁用 ETag",
      "浏览器拒绝缓存未带指纹的文件",
      "新部署会改文件名，旧名下的缓存副本再也不会被请求",
      "Express 要求生产环境用长时长"
    ],
    "correctIndex": 2,
    "explanation": "文件名包含内容哈希时，内容一变就得到新 URL。旧缓存副本按名字不可达，因此资源可安全使用不可变长缓存。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "static-assets"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "TypeScript Express 类型中 Response<T> 的第一个类型参数描述什么？",
    "options": [
      "请求查询的形状",
      "HTTP 方法的联合类型",
      "路由参数名",
      "响应体类型"
    ],
    "correctIndex": 3,
    "explanation": "Response 泛型顺序是 ResBody、ReqBody、ReqParams、Query。因此第一个参数标注通过 res.json 等方法发送的内容类型。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "response"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "没有设置 NODE_ENV 时，app.get(\"env\") 返回什么？",
    "options": [
      "\"development\"",
      "\"production\"",
      "\"test\"",
      "任何情况下都是 undefined"
    ],
    "correctIndex": 0,
    "explanation": "env 设置默认取 NODE_ENV 环境变量，没有则回退到 development。视图缓存、错误堆栈等许多行为都以它为准。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Express 路由默认如何对待尾部斜杠？",
    "options": [
      "/users/ 始终返回 404",
      "未启用严格路由时忽略尾部斜杠",
      "永久重定向到不带斜杠的路径",
      "把它保留为空的路由参数"
    ],
    "correctIndex": 1,
    "explanation": "非严格路由把 /users 和 /users/ 看作等价路径。启用严格路由后尾部斜杠有意义，两个路径不再相同。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "调用 next(err) 后，普通（非错误）中间件会怎样？",
    "options": [
      "仍在错误处理器之前运行",
      "从第一层重新运行",
      "被跳过，直到匹配到错误处理中间件",
      "自动转回错误处理器"
    ],
    "correctIndex": 2,
    "explanation": "一旦错误在途，Express 跳过普通层，寻找四参数的错误中间件。只有错误处理器以无错误调用 next() 时，普通中间件才会恢复。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "req.accepts(\"json\") 做什么？",
    "options": [
      "解析 JSON 请求体",
      "立刻发送 JSON 响应",
      "校验会话的内容类型",
      "检查 Accept 头并报告 JSON 是否可接受，返回匹配的类型或 false"
    ],
    "correctIndex": 3,
    "explanation": "req.accepts 按 Accept 头做服务端驱动的内容协商。处理函数可根据结果在不同表示之间分支。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "单独调用 res.location(\"/users/7\") 做什么？",
    "options": [
      "只设置 Location 头，不发送重定向响应",
      "立刻把客户端重定向到该路径",
      "把路径存入 cookie",
      "为后面的中间件改写请求 URL"
    ],
    "correctIndex": 0,
    "explanation": "location() 只设置 Location 头。配合 201 状态码，它是在仍发送响应体的同时指向新建资源路径的标准做法。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "express.Router({ strict: true }) 改变该路由器内部的什么？",
    "options": [
      "合并父级路由参数",
      "路由器内路径的尾部斜杠变得有意义",
      "禁用路由器内的查询解析",
      "要求绝对挂载路径"
    ],
    "correctIndex": 1,
    "explanation": "路由器选项作用于在该路由器上声明的路由。启用 strict 后，/items 与 /items/ 在路由器内是不同路径。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "错误处理中间件不带参数调用 next() 时发生什么？",
    "options": [
      "进程带着错误退出",
      "原始错误重新抛给客户端",
      "其后注册的普通中间件恢复处理本次请求",
      "Express 自动发送 500 响应"
    ],
    "correctIndex": 2,
    "explanation": "不带错误调用 next() 会清除错误状态。处理随即继续到错误处理器之后注册的普通中间件和路由。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "默认 fallthrough 行为下，没有文件匹配时 express.static 做什么？",
    "options": [
      "自己发送 404 响应",
      "抛出未捕获异常",
      "提供目录列表",
      "调用 next()，让后面的中间件或路由处理请求"
    ],
    "correctIndex": 3,
    "explanation": "文件缺失时 serve-static 默认穿透。这样应用可把静态服务放在路由之前，缺失文件仍走自己的 404 处理。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "同一名称注册两个 app.param 回调时，按什么顺序执行？",
    "options": [
      "按注册顺序，每次包含该参数的请求执行一次",
      "按注册逆序",
      "只有最后注册的回调运行",
      "按回调函数名的字母序"
    ],
    "correctIndex": 0,
    "explanation": "同一参数名的 param 回调按定义顺序执行，各自接收捕获值。包含该参数的路由匹配时运行。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "params",
      "app"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "app.set(\"query parser\", false) 禁用查询解析器后会怎样？",
    "options": [
      "所有查询值并入 req.params",
      "跳过解析，req.query 保持为空对象",
      "服务器拒绝带查询字符串的请求",
      "改为从请求体解析查询值"
    ],
    "correctIndex": 1,
    "explanation": "禁用查询解析器后，Express 不再填充 req.query，它为空对象。需原始查询的应用可自行解析 req.url。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "以这种方式处理请求体为 abc 的 POST 会发出什么？\n\n```\napp.use(express.raw());\napp.post(\"/raw\", (req, res) => res.send(Buffer.isBuffer(req.body)));\n```",
    "options": [
      "false，因为 raw 请求体仍是字符串",
      "415 错误，因为没有内容类型",
      "true，因为 req.body 是保存字节的 Buffer",
      "原样字符串 abc"
    ],
    "correctIndex": 2,
    "explanation": "express.raw() 不解码地把请求流收集成 Buffer。因此 Buffer.isBuffer(req.body) 为 true，字节可手动解析。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "用这套配置请求体是 42 的 JSON POST，typeof req.body 是什么？\n\n```\napp.use(express.json({ strict: false }));\napp.post(\"/n\", (req, res) => res.send(typeof req.body));\n```",
    "options": [
      "\"string\"",
      "\"object\"",
      "SyntaxError 传到错误处理器",
      "\"number\"，因为 strict: false 允许顶级原始值"
    ],
    "correctIndex": 3,
    "explanation": "关闭 strict 后，JSON 解析器接受顶层原始值。请求体 42 被解析成数字 42，typeof 报告 number。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "这里 POST user[name]=Ada&tags[]=a&tags[]=b 产生什么？\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body));\n```",
    "options": [
      "{\"user\":{\"name\":\"Ada\"},\"tags\":[\"a\",\"b\"]}",
      "{\"user[name]\":\"Ada\",\"tags[]\":[\"a\",\"b\"]}",
      "{\"user\":\"Ada\",\"tags\":\"a\"}，重复键覆盖先前值",
      "发送给错误中间件的解析错误"
    ],
    "correctIndex": 0,
    "explanation": "扩展解析用 qs，括号表示法构建嵌套对象和数组。名字落在 user.name 下，两个标签值组成数组。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "内存存储上传文件时，处理函数能读到什么？\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/up\", upload.single(\"doc\"), (req, res) => {\n  res.send(req.file.buffer.length > 0);\n});\n```",
    "options": [
      "仅文件的临时磁盘路径",
      "内存中保存的 req.file.buffer 字节",
      "静态文件服务器上的 URL",
      "手动移动前读不到任何内容"
    ],
    "correctIndex": 1,
    "explanation": "内存存储把上传字节保存在 Buffer 里，通过 req.file.buffer 暴露。处理函数直接查其长度，无需触及文件系统。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "用这条链处理 JSON POST {\"age\":\"41\"} 会发出什么？\n\n```\napp.use(express.json());\napp.post(\"/age\", body(\"age\").toInt(), (req, res) => {\n  res.json({ value: req.body.age, type: typeof req.body.age });\n});\n```",
    "options": [
      "{\"value\":\"41\",\"type\":\"string\"}",
      "400 验证错误响应",
      "{\"value\":41,\"type\":\"number\"}",
      "该值从请求体中被删掉"
    ],
    "correctIndex": 2,
    "explanation": "toInt 净化器把提交的字符串 \"41\" 就地转成数字 41。处理函数因此报告数字值，typeof 为 number。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "客户端发送未签名 cookie theme=dark 时 GET /c 发出什么？\n\n```\napp.use(cookieParser(\"s3cret\"));\napp.get(\"/c\", (req, res) => res.json(req.signedCookies));\n```",
    "options": [
      "{\"theme\":\"dark\"}",
      "{\"theme\":false}",
      "解析器抛 500 错误",
      "空对象，因为未签名 cookie 不在 signedCookies 中"
    ],
    "correctIndex": 3,
    "explanation": "signedCookies 只含以签名方式设置且通过验证的 cookie。未签名 cookie 出现在 req.cookies 中，signedCookies 因此为空。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "home 只存在于第二个 views 目录时，哪个文件被渲染？\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", [\"./theme\", \"./views\"]);\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "./views/home.pug，在 ./theme/home.pug 未找到之后",
      "./theme/home.pug，自动创建",
      "500 错误，因为 views 必须是一个目录",
      "任一目录中字母序的第一个文件"
    ],
    "correctIndex": 0,
    "explanation": "views 为目录数组时，Express 按顺序尝试每个目录。home 不在 ./theme 中，就解析到 ./views/home.pug。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "GET / 对 .hbs 扩展名文件依赖什么？\n\n```\napp.engine(\"hbs\", hbsEngine);\napp.set(\"view engine\", \"hbs\");\napp.get(\"/\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "Express 内置的 HTML 引擎",
      "为该扩展名注册的自定义 hbsEngine",
      "从 npm 安装的名为 page 的模块",
      "Express 拒绝未知扩展名"
    ],
    "correctIndex": 1,
    "explanation": "app.engine 为 hbs 扩展名登记 hbsEngine，view engine 设置使它成为默认。渲染 page 因此通过该自定义引擎查找 page.hbs。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "/a 的模板用哪个标题？\n\n```\napp.locals.title = \"Site\";\napp.get(\"/a\", (req, res) => res.render(\"page\", { title: \"Page A\" }));\napp.get(\"/b\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "两个路由都是 \"Site\"",
      "两个路由都是 \"Page A\"",
      "/a 用 \"Page A\"，/b 回退到 app.locals 的 \"Site\"",
      "报错，因为 locals 与选项不能共用键"
    ],
    "correctIndex": 2,
    "explanation": "传给 res.render 的选项覆盖该次渲染的 app.locals 值。路由 /b 不传标题，因此继承 app.locals 的 Site。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "这套静态配置对 /app.css 发出什么 Cache-Control？\n\n```\napp.use(express.static(\"public\", { maxAge: \"7d\", immutable: true }));\n```",
    "options": [
      "no-store",
      "max-age=0, must-revalidate",
      "private, no-cache",
      "public, max-age=604800, immutable"
    ],
    "correctIndex": 3,
    "explanation": "7d 的 maxAge 变成 604800 秒，immutable 标记响应可不经再验证复用。serve-static 把它们组合成 public immutable 缓存指令。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "这个登录处理函数对会话标识符做了什么？\n\n```\napp.post(\"/login\", (req, res) => {\n  req.session.regenerate(() => {\n    req.session.userId = 7;\n    res.send(\"in\");\n  });\n});\n```",
    "options": [
      "签发新会话 id，用户存入全新会话",
      "特意保留登录前的 id",
      "销毁会话且不替代",
      "把用户 id 改写进 cookie"
    ],
    "correctIndex": 0,
    "explanation": "regenerate 丢弃旧的会话数据和 id，回调再把用户 id 存入新会话。这可防止登录前匿名标识符被固定。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "未配失败重定向时 verify 回调调用 done(null, false)，客户端收到什么？\n\n```\npassport.use(new LocalStrategy((u, p, done) => done(null, false)));\napp.post(\"/login\", passport.authenticate(\"local\"));\n```",
    "options": [
      "带会话重定向到 /",
      "默认失败处理返回 401 Unauthorized",
      "500 堆栈跟踪响应",
      "请求继续，req.user 设为 false"
    ],
    "correctIndex": 1,
    "explanation": "策略返回 false 用户即认证失败。没有成功或失败重定向时，Passport 以 401 Unauthorized 结束响应。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "这里第一次 GET /count 响应会设置会话 cookie 吗？\n\n```\napp.use(session({ secret: \"s\", saveUninitialized: false, resave: false }));\napp.get(\"/count\", (req, res) => {\n  req.session.views = (req.session.views || 0) + 1;\n  res.send(String(req.session.views));\n});\n```",
    "options": [
      "不会，saveUninitialized: false 从不设 cookie",
      "不会，cookie 只在第二次请求设置",
      "会，因为修改 req.session 使会话已初始化、值得保存",
      "仅当处理函数还手动调用 res.cookie 时"
    ],
    "correctIndex": 2,
    "explanation": "saveUninitialized: false 跳过未触碰的全新会话，但赋 req.session.views 修改了会话。express-session 因此保存它并发送 cookie。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "用这套 CORS 配置，来自 https://a.example 的 POST 预检会怎样？\n\n```\napp.use(cors({ origin: \"https://a.example\", methods: [\"GET\"] }));\n```",
    "options": [
      "源匹配，预检放行 POST",
      "源一匹配就放行所有方法",
      "浏览器不经预检直接发 POST",
      "POST 不在 Access-Control-Allow-Methods 中，浏览器阻止实际请求"
    ],
    "correctIndex": 3,
    "explanation": "源虽匹配，但配置的方法列表只有 GET。请求 POST 的预检失败，浏览器因此不发出真实请求。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "用这套 Helmet 配置，响应缺少什么？\n\n```\napp.use(helmet({ contentSecurityPolicy: false }));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Content-Security-Policy 头，其它 Helmet 头仍在",
      "Helmet 设置的每个安全头",
      "仅 X-Powered-By 头",
      "什么都不变，该选项被忽略"
    ],
    "correctIndex": 0,
    "explanation": "禁用 contentSecurityPolicy 子模块只是去掉那个头。其余默认 Helmet 防护（如 nosniff 和 frameguard）仍生效。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "max 为 2 且 skipSuccessfulRequests 为 true 时，第三次成功的 GET /ok 会怎样？\n\n```\nconst limiter = rateLimit({ windowMs: 60000, max: 2, skipSuccessfulRequests: true });\napp.use(limiter);\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "像任何第三个请求一样被 429 拒绝",
      "仍通过，因为成功请求未计数",
      "每分钟再通过两次",
      "限流器在第二次成功后重置"
    ],
    "correctIndex": 1,
    "explanation": "skipSuccessfulRequests 把低于错误阈值的响应排除在计数之外。反复的 200 响应因此永不消耗配额。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "middleware"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "生产环境站点用普通 HTTP 提供时，这个 cookie 会怎样？\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"sid\", \"abc\", { httpOnly: true, secure: true });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "浏览器在 HTTP 和 HTTPS 上都发送它",
      "Express 自动去掉 secure 标志",
      "浏览器拒绝经 HTTP 回送它，只走 HTTPS",
      "服务器在下一请求拒绝这个 cookie"
    ],
    "correctIndex": 2,
    "explanation": "Secure 属性把 cookie 限制在 HTTPS 传输。走普通 HTTP 时合规浏览器会扣住它，这正是必须部署 HTTPS 终止的原因。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "cookies"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "这里 GET /admin/panel 发出什么？\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(req.user || \"anon\"));\napp.use((req, res, next) => { req.user = \"root\"; next(); });\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"anon\"，因为子应用看不到父级中间件",
      "404，因为挂载前的中间件被跳过",
      "挂载路径 \"/admin\"",
      "root，因为父级中间件在子应用处理之前运行"
    ],
    "correctIndex": 3,
    "explanation": "父级在挂载前注册的中间件先运行并标注请求。子应用接着处理 /panel 时，可见父级的 req.user。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "用这个挂载，GET /apix 由什么响应？\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"in\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "没有路由器路由，因为 /api 只按路径段边界匹配，请求穿透而过",
      "路由器路由 \"in\"，因为 /api 是 /apix 的前缀",
      "重定向到 /api/x",
      "路由器且 req.url 等于 x"
    ],
    "correctIndex": 0,
    "explanation": "挂载路径匹配完整路径段，不是原始字符串前缀。/apix 与 /api 属于不同路径段，路由器从未进入。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "router"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Express 5 中 GET /down 产生什么状态和正文？\n\n```\napp.get(\"/down\", async (req, res) => {\n  const err = new Error(\"down\");\n  err.status = 503;\n  throw err;\n});\napp.use((err, req, res, next) => res.status(err.status || 500).send(err.message));\n```",
    "options": [
      "200 空正文",
      "503，正文 down",
      "500，正文 down，状态被忽略",
      "请求挂起到超时"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 把被拒绝的异步处理函数转发给错误中间件。它读出 err.status 503，以该状态发送消息 down。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "这个流式处理函数给客户端什么正文？\n\n```\napp.get(\"/s\", async (req, res) => {\n  for (const part of [\"a\", \"b\", \"c\"]) {\n    res.write(part);\n    await delay(10);\n  }\n  res.end();\n});\n```",
    "options": [
      "仅 c，最后一个块",
      "重定向发生前什么都没有",
      "abc，分多个块送达",
      "三个部分的 JSON 数组"
    ],
    "correctIndex": 2,
    "explanation": "每次 res.write 按调用顺序追加到响应流，res.end 结束它。客户端因此拼出连接正文 abc。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "X-Forwarded-For: 203.0.113.9, 10.0.0.1 且用此设置时 req.ip 是什么？\n\n```\napp.set(\"trust proxy\", [\"10.0.0.1\"]);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "10.0.0.1，最近的代理地址",
      "空字符串，因为该代理可信",
      "服务器自身地址",
      "203.0.113.9，因为 10.0.0.1 是唯一可信跳，揭示了客户端"
    ],
    "correctIndex": 3,
    "explanation": "只信任 10.0.0.1 时，Express 沿转发链越过可信跳，找到第一个不可信地址。结果即原始客户端 203.0.113.9。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "两个集群 worker 都调用 listen(3000) 时，谁接受传入连接？\n\n```\nif (cluster.isPrimary) {\n  cluster.fork();\n  cluster.fork();\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "操作系统把共享监听套接字交给哪个 worker 就是哪个",
      "始终是第一个派生的 worker",
      "只有主进程，worker 空闲",
      "Express 创建的单独负载均衡进程"
    ],
    "correctIndex": 0,
    "explanation": "集群 worker 共享同一服务器句柄，操作系统在它们之间分发已接受连接。从而把 CPU 密集型请求处理摊到多个核。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "keep-alive 连接超过这里的强制超时仍开着会怎样？\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n  setTimeout(() => process.exit(0), 5000).unref();\n});\n```",
    "options": [
      "server.close 立即强制关闭空闲套接字",
      "后备定时器触发时进程在超时处退出",
      "关机取消，SIGTERM 被忽略",
      "端口被重新绑定以滚动重启"
    ],
    "correctIndex": 1,
    "explanation": "server.close 停止接受新连接但等待已有连接。unref 定时器保证即使连接滞留，进程五秒后仍退出。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Express 生成器生成的应用里 npm start 运行什么？\n\n```\n// package.json generated by express-generator\n\"scripts\": { \"start\": \"node ./bin/www\" }\n```",
    "options": [
      "仅测试套件",
      "webpack 开发服务器",
      "bin/www，它 require 应用并启动 HTTP 服务器",
      "同参数再跑一次生成器"
    ],
    "correctIndex": 2,
    "explanation": "生成的 start 脚本启动 bin/www。该文件用导出的应用创建 HTTP 服务器并开始监听，app.js 则不含 listen 调用。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "这个 supertest 用例结果怎样？\n\n```\nconst request = require(\"supertest\");\napp.post(\"/echo\", (req, res) => res.json(req.body));\ntest(\"echo\", async () => {\n  await request(app).post(\"/echo\").send({ a: 1 }).expect(200).expect({ a: 1 });\n});\n```",
    "options": [
      "失败，因为 supertest 不能 POST",
      "失败，因为没有服务器监听",
      "失败，因为 JSON 正文需手动设头",
      "通过，回显的 JSON 与期望一致"
    ],
    "correctIndex": 3,
    "explanation": "supertest 在进程内驱动导出的应用并发送 JSON 正文。echo 路由返回同一对象，状态和正文期望均通过。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "json"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "平台设置 PORT=8080 时，这个进程绑定哪个端口？\n\n```\napp.listen(process.env.PORT || 3000);\n```",
    "options": [
      "8080，从环境取",
      "始终 3000，因为回退优先",
      "随机空闲端口",
      "没有字面端口就拒绝启动"
    ],
    "correctIndex": 0,
    "explanation": "该平台上 process.env.PORT 是 8080，监听器因此绑定 8080。3000 回退仅在变量未设置时适用。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "用这个 morgan 格式 GET /x 产生什么日志行？\n\n```\napp.use(morgan(\":method :url :status :response-time ms\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "只有 ok 一词",
      "形如 GET /x 200 后跟毫秒值 ms 的一行",
      "完整请求头",
      "什么都没有，不支持自定义格式"
    ],
    "correctIndex": 1,
    "explanation": "Morgan 为已完成请求替换每个令牌：方法、url、状态和耗时。因此该行以 GET /x 200 开头，以测得的毫秒数收尾。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "启用 compression 时支持 gzip 的客户端 GET /data 收到什么？\n\n```\napp.use(compression());\napp.get(\"/data\", (req, res) => res.json(bigPayload));\n```",
    "options": [
      "未压缩正文，无额外头",
      "406 响应要求 identity 编码",
      "被接受时带 Content-Encoding gzip 的 gzip 正文",
      "只有响应头，没有正文"
    ],
    "correctIndex": 2,
    "explanation": "客户端发送 Accept-Encoding gzip 时，compression 中间件把合格响应 gzip 了。载荷以带 Content-Encoding gzip 头的更小形式到达。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "这段 TypeScript 处理函数里 req.params.id 是什么类型？\n\n```\nimport type { Request } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res) => {\n  res.send(req.params.id);\n});\n```",
    "options": [
      "number",
      "string[]",
      "unknown",
      "string，与声明的 params 形状一致"
    ],
    "correctIndex": 3,
    "explanation": "泛型把 params 声明为含 string 型 id 的对象。路由参数运行时是字符串，标注也如此告诉编译器。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "设置此项后，带 X-Forwarded-Proto https 的 GET /p 发出什么？\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n```",
    "options": [
      "https，取自可信的转发头",
      "http，始终是直连方案",
      "app.get(\"trust proxy\") 的值",
      "报错，因为 enable 需要数值"
    ],
    "correctIndex": 0,
    "explanation": "启用 trust proxy 后，Express 计算 req.protocol 时遵从 X-Forwarded-Proto。TLS 终止代理后方，处理函数因此看到 https。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "proxy"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "用这套配置 GET /Users 由谁响应？\n\n```\napp.set(\"case sensitive routing\", true);\napp.get(\"/users\", (req, res) => res.send(\"list\"));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "list，因为路由仍不区分大小写",
      "自定义 404 处理函数，因为 /Users 不同于 /users",
      "301 重定向到 /users",
      "路由器的 500 错误"
    ],
    "correctIndex": 1,
    "explanation": "启用大小写敏感路由后，大写路径不再匹配小写路由。请求穿透到 404 处理函数。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "GET /api/x 时这些按什么顺序记录？\n\n```\napp.use((req, res, next) => { console.log(\"one\"); next(); });\nconst r = express.Router();\nr.use((req, res, next) => { console.log(\"two\"); next(); });\nr.get(\"/x\", (req, res) => { console.log(\"three\"); res.send(\"ok\"); });\napp.use(\"/api\", r);\n```",
    "options": [
      "three, two, one",
      "one, three, two",
      "one, two, three",
      "two, one, three"
    ],
    "correctIndex": 2,
    "explanation": "执行沿栈按注册顺序：先应用日志，再路由器日志，再路由处理函数。各层依次调用 next 或响应。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "router"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "以这种方式处理的 JSON POST 发出什么？\n\n```\napp.post(\"/ct\", (req, res) => res.send(req.get(\"content-type\")));\n```",
    "options": [
      "text/html",
      "undefined，因为不能读请求头",
      "application/x-www-form-urlencoded",
      "application/json"
    ],
    "correctIndex": 3,
    "explanation": "req.get 不区分大小写地读请求头。JSON 客户端发送 Content-Type application/json，该值作为正文返回。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "json"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "这个处理函数产生什么响应？\n\n```\napp.post(\"/jobs\", (req, res) => {\n  res.status(202).location(\"/jobs/1\").send(\"queued\");\n});\n```",
    "options": [
      "状态 202，Location 头 /jobs/1，正文 queued",
      "302 重定向到 /jobs/1，无正文",
      "状态 201，无 Location 头",
      "状态 202，回显请求体"
    ],
    "correctIndex": 0,
    "explanation": "status 设 202，location 只设 Location 头，send 发出正文。客户端得到指向任务资源的已接受响应。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "未用 mergeParams 时 GET /org/9/items 发出什么？\n\n```\nconst r = express.Router();\nr.get(\"/items\", (req, res) => res.send(String(req.params.id)));\napp.use(\"/org/:id\", r);\n```",
    "options": [
      "9，从挂载路径合并而来",
      "undefined，因为默认不合并父级参数",
      "完整路径 /org/9/items",
      "抛出路由错误"
    ],
    "correctIndex": 1,
    "explanation": "除非启用 mergeParams，子路由器只看自己路由声明的参数。因此挂载路径的 id 在处理函数内为 undefined。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "错误处理器先注册时 GET /boom 由谁应答？\n\n```\napp.use((err, req, res, next) => res.status(500).send(\"custom\"));\napp.get(\"/boom\", () => { throw new Error(\"x\"); });\n```",
    "options": [
      "自定义处理函数发出 custom",
      "请求挂起，因为没有匹配的处理函数",
      "默认 Express 错误处理器，因为自定义的在抛错路由之前",
      "发出状态 500 的路由结果"
    ],
    "correctIndex": 2,
    "explanation": "错误流沿抛错路由之后的层向前走。早注册的错误处理器在栈中位于该路由之前，错误不会向后传播，因此由默认的最终处理器响应。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "禁用 fallthrough 时 GET /missing.css 由谁响应？\n\n```\napp.use(express.static(\"public\", { fallthrough: false }));\napp.use((req, res) => res.status(404).send(\"app404\"));\n```",
    "options": [
      "应用处理函数的 app404",
      "public 的目录索引",
      "重定向到 /missing.css",
      "serve-static 自生成的 404"
    ],
    "correctIndex": 3,
    "explanation": "fallthrough 为 false 时，文件缺失，serve-static 以自有 404 结束请求。该路径后面的应用中间件不会运行。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "GET /user/4/book/9 发出什么 JSON？\n\n```\napp.get(\"/user/:uid/book/:bid\", (req, res) => res.json(req.params));\n```",
    "options": [
      "{\"uid\":\"4\",\"bid\":\"9\"}",
      "{\"0\":\"user\",\"1\":\"4\"}",
      "{\"uid\":4,\"bid\":9}（数字）",
      "仅 {\"bid\":\"9\"}，先前参数被覆盖"
    ],
    "correctIndex": 0,
    "explanation": "每个命名段按声明名捕获。值仍是字符串，JSON 中 uid 4 和 bid 9 以带引号文本显示。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "GET /s?q=node&q=express 发出什么？\n\n```\napp.get(\"/s\", (req, res) => res.json(req.query.q));\n```",
    "options": [
      "单个字符串 node",
      "数组 [\"node\",\"express\"]",
      "单个字符串 express",
      "undefined，因为重复键被拒绝"
    ],
    "correctIndex": 1,
    "explanation": "扩展查询解析器把重复键收集成数组。两个 q 值按顺序保留为 node 和 express。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "只注册 JSON 解析器却发送表单正文时 POST /f 收到什么？\n\n```\napp.use(express.json());\napp.post(\"/f\", (req, res) => res.json(req.body || {}));\n// Content-Type: application/x-www-form-urlencoded, body a=1\n```",
    "options": [
      "从表单解析出的 {\"a\":\"1\"}",
      "express.json 的 415 错误",
      "空对象，因为 JSON 解析器跳过这种内容类型",
      "原始字符串 a=1"
    ],
    "correctIndex": 2,
    "explanation": "express.json 只解析内容类型匹配 JSON 的请求。urlencoded 正文未解析穿透，处理函数看到的 req.body 为空。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "urlencoded"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "限额 1kb 时 POST 2kb JSON 正体会怎样？\n\n```\napp.use(express.json({ limit: \"1kb\" }));\napp.post(\"/big\", (req, res) => res.json(req.body));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"err\"));\n```",
    "options": [
      "正文被静默截断到 1kb",
      "路由以部分对象运行",
      "Express 自动提高限额",
      "解析器以 413 报错，错误处理器发出 413"
    ],
    "correctIndex": 3,
    "explanation": "超出配置限额时 body-parser 以状态 413 的载荷过大错误拒绝。该错误到达错误中间件，发出 413。",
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
    "question": "扁平 urlencoded 解析下 POST a=1&a=2 时 req.body.a 是什么？\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.json(req.body.a));\n```",
    "options": [
      "数组 [\"1\",\"2\"]",
      "仅字符串 1",
      "仅字符串 2",
      "对象 { \"0\": \"1\", \"1\": \"2\" }"
    ],
    "correctIndex": 0,
    "explanation": "扁平 querystring 解析器把重复键变成值数组。req.body.a 因此按顺序保存两个提交值。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "fields 配置下 multipart POST 后头像文件在哪？\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/p\", upload.fields([{ name: \"avatar\", maxCount: 1 }, { name: \"cover\", maxCount: 1 }]), (req, res) => {\n  res.send(req.files.avatar[0].originalname);\n});\n```",
    "options": [
      "在 req.file，如同单个上传",
      "在 req.files.avatar[0]，按字段名分组",
      "在 req.body 的字段名下",
      "无处，fields 上传被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "upload.fields 按字段名把文件分组到 req.files。avatar 条目是数组，其第一个元素描述上传的头像文件。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "POST /opt 带空 JSON 正文收到什么状态？\n\n```\napp.use(express.json());\napp.post(\"/opt\", body(\"email\").optional().isEmail(), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"bad\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "400 bad，因为 email 缺失",
      "500，因为 optional 抛错",
      "200 ok，因为缺失的可选字段跳过验证器",
      "422，带验证错误列表"
    ],
    "correctIndex": 2,
    "explanation": "optional() 告诉验证链字段缺失时跳过其验证器。空正文因此验证干净通过，处理函数发出 ok。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "这个 cookie 的 Set-Cookie 头包含什么？\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"theme\", \"dark\", { maxAge: 60000, path: \"/prefs\" });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "theme=dark，无属性",
      "仅 Expires，从不 Max-Age",
      "因暗示密钥而签名值",
      "theme=dark，带 Max-Age=60 和 Path=/prefs"
    ],
    "correctIndex": 3,
    "explanation": "maxAge 以毫秒计，60000 在头里变成 Max-Age 60 秒。path 选项在值旁加上 Path=/prefs。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "这套配置中 GET /card 由哪个模板文件服务？\n\n```\napp.set(\"views\", \"./v\");\napp.set(\"view engine\", \"ejs\");\napp.get(\"/card\", (req, res) => res.render(\"card\", { item: 1 }));\n```",
    "options": [
      "./v/card.ejs",
      "项目根下的 ./views/card.ejs",
      "./v/card.html",
      "名为 card、无扩展名的文件"
    ],
    "correctIndex": 0,
    "explanation": "Express 把 views 目录、视图名和配置的引擎扩展名拼接起来。渲染 card 因此解析到 ./v/card.ejs。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "自定义引擎通过回调报告错误时会怎样？\n\n```\napp.engine(\"tpl\", (file, options, cb) => cb(new Error(\"bad tpl\")));\napp.set(\"view engine\", \"tpl\");\napp.get(\"/\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "仍发出模板，内容为空",
      "错误转发到错误处理中间件",
      "Express 用默认引擎重试",
      "服务器进程立刻崩溃"
    ],
    "correctIndex": 1,
    "explanation": "模板引擎以错误调用回调来报告失败。Express 像任何 next(err) 一样转发该错误，由错误中间件或默认处理器响应。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "error-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "请求带头 x-user: Ada 时模板打印什么？\n\n```\napp.use((req, res, next) => { res.locals.user = req.get(\"x-user\"); next(); });\napp.get(\"/\", (req, res) => res.render(\"page\"));\n// page template prints <%= user %>\n```",
    "options": [
      "ReferenceError，因为 locals 不是模板变量",
      "user 的 app.locals 值",
      "Ada，来自为本次请求填充的 res.locals",
      "空字符串，因为请求头不能喂给 locals"
    ],
    "correctIndex": 2,
    "explanation": "中间件在路由渲染前把该头拷贝到 res.locals。locals 并入模板数据，因此模板仅对本次请求打印 Ada。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "request"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "If-None-Match 匹配时这里的条件 GET 收到什么？\n\n```\napp.use(express.static(\"public\"));\n// client sends If-None-Match with the current ETag for /app.css\n```",
    "options": [
      "200，带完整 CSS 正文",
      "静态中间件的 404",
      "重定向到 /app.css",
      "304 Not Modified，无正文"
    ],
    "correctIndex": 3,
    "explanation": "serve-static 默认生成 ETag 并遵从条件请求。匹配的 If-None-Match 返回 304，客户端复用缓存副本。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "API 对缺令牌返回 401，对有令牌但无权限返回 403，为何用不同代码？",
    "options": [
      "401 表示未认证，403 表示已认证但被禁",
      "401 为会话过期，403 为密码过期",
      "403 始终是服务器配置错误",
      "两个代码同义、可互换"
    ],
    "correctIndex": 0,
    "explanation": "401 表示客户端尚未认证，需要凭据。403 表示身份已知但资源仍不可访问。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "passport.authenticate 的 session: false 选项改变什么？",
    "options": [
      "禁用策略且始终失败",
      "不创建或使用登录会话地认证，适合无状态 API",
      "强制登录后重定向",
      "把密码存入会话"
    ],
    "correctIndex": 1,
    "explanation": "session: false 时，Passport 只验本次请求的凭据，不把用户登入会话。基于令牌的 API 用这种无状态模式。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "默认 MemoryStore 为何不适合生产环境的 express-session？",
    "options": [
      "运行需要 TLS",
      "只把数据存 cookie",
      "泄漏内存、重启丢会话、不能跨实例共享",
      "不支持签名 cookie"
    ],
    "correctIndex": 2,
    "explanation": "内存存储把会话保存在进程里，重启即丢，多实例不一致。生产应用用 Redis 或数据库支持的共享存储。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "deployment"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "什么是 CORS 预检请求？",
    "options": [
      "真实请求前为获取会话发 GET",
      "服务器向浏览器要日志许可",
      "401 后客户端才发请求",
      "浏览器先发的 OPTIONS，携带 Access-Control-Request-Method 检查许可"
    ],
    "correctIndex": 3,
    "explanation": "对非简单请求，浏览器先发描述方法和头的 OPTIONS 预检。只有合适的允许响应才放行真实请求。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "helmet referrerPolicy 控制什么？",
    "options": [
      "页面向其它源发送多少 Referer 信息",
      "哪些路由要检查 referrer",
      "中间件执行顺序",
      "会话 cookie 时长"
    ],
    "correctIndex": 0,
    "explanation": "Referrer-Policy 头管出站请求是否、以及如何带上 Referer 头。严格策略减少敏感 URL 路径泄露给第三方。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "默认情况下 express-rate-limit 用什么键给客户端分桶？",
    "options": [
      "仅 User-Agent 字符串",
      "req.ip 的客户端 IP 地址",
      "随机会话标识符",
      "完整请求 URL"
    ],
    "correctIndex": 1,
    "explanation": "默认键生成按 IP 分桶，每个源地址有自己的配额。自定义 keyGenerator 可改按用户 id 或 API 密钥分键。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "request"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "内容安全策略主要缓解哪种攻击？",
    "options": [
      "暴力猜密码",
      "服务器 DNS 欺骗",
      "注入脚本造成的跨站脚本",
      "慢速请求头攻击"
    ],
    "correctIndex": 2,
    "explanation": "CSP 限制页面可加载或执行的脚本、样式和资源源。从而限制注入标记试图运行攻击脚本的影响。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "helmet"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "挂载子应用没有自己的错误处理中间件时，其路由的错误去哪？",
    "options": [
      "被吞掉，请求挂起",
      "总是崩溃父进程",
      "自动转为 404",
      "传播到父应用的错误处理中间件"
    ],
    "correctIndex": 3,
    "explanation": "挂载应用参与父级中间件链，未处理错误以 next(err) 退出子应用。挂载之后注册的父级错误中间件可响应。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "error-handling"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "路由器挂在 /api，内部子路由器在 /v1，最内层处理函数中 req.baseUrl 是什么？",
    "options": [
      "/api/v1，各层挂载前缀累积",
      "仅 /v1，最内层挂载",
      "含路由的完整原始 URL",
      "路由器内始终空字符串"
    ],
    "correctIndex": 0,
    "explanation": "baseUrl 在每层嵌套累积匹配的挂载路径。嵌套挂载因此得到通往当前路由器的组合前缀。",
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
    "question": "Express 4 和 5 中，普通（非异步）处理函数里的同步抛出是否需要手动包裹才能到错误中间件？",
    "options": [
      "需要，Express 从不捕获同步抛出",
      "不需要，框架自己捕获同步抛出；包裹仅为 Express 4 的 Promise 拒绝",
      "仅用 app.use 注册时需要",
      "仅生产模式需要"
    ],
    "correctIndex": 1,
    "explanation": "Express 一直捕获处理函数同步抛出的异常并转发到错误中间件。需手动捕获的是异步失败，那是 Express 4 看不见的。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "可读流被 pipe 进 res 时，什么结束响应？",
    "options": [
      "总是需要手动 res.end",
      "JSON 解析器完成请求体",
      "源流正常结束，从而结束目标响应",
      "最后一个块之后的超时"
    ],
    "correctIndex": 2,
    "explanation": "pipe 默认在源完成时结束目标可写端。把文件可读流 pipe 进 res 因此自动流出文件并结束响应。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Express 端口可从互联网直达时，trust proxy true 为何危险？",
    "options": [
      "完全禁用 HTTPS",
      "路由变大小写敏感",
      "JSON 请求体解析两次",
      "客户端可伪造 X-Forwarded-For，冒充其表观 IP 和协议"
    ],
    "correctIndex": 3,
    "explanation": "启用 trust proxy 后，Express 信任任何对端的转发头。直接暴露的应用必须只信任特定代理地址，防止客户端伪造来源。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Express 服务器跑多个集群 worker 时内存会话为何失效？",
    "options": [
      "每 worker 各存一份会话副本，均衡到别处的请求丢登录态",
      "worker 不能共享监听端口",
      "会话需要单一视图引擎",
      "集群在 worker 里禁用 cookie"
    ],
    "correctIndex": 0,
    "explanation": "集群 worker 是独立进程、各有独立堆。在一个 worker 创建的会话对另一个不可见，因此需要共享的外部会话存储。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "sessions"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "编排器停容器时通常先发哪个信号，优雅关机处理器监听它？",
    "options": [
      "不能处理的 SIGKILL",
      "SIGTERM，宽限期后进程滞留再 SIGKILL",
      "仅 SIGHUP",
      "SIGPIPE"
    ],
    "correctIndex": 1,
    "explanation": "平台发 SIGTERM 要求有序停止，超时后升级为 SIGKILL。处理 SIGTERM 让服务器关监听并完成在途工作。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "生成器标志 --view=pug 在新脚手架应用里安排什么？",
    "options": [
      "安装 Pug 并禁用路由",
      "删除 public 文件夹",
      "搭 Pug 模板，并列 pug 为生成应用的依赖",
      "启动 Pug 开发服务器"
    ],
    "correctIndex": 2,
    "explanation": "view 标志在生成时选择模板引擎。Pug 是生成器默认，生成物写入其包及视图。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "supertest 如何在无回调下支持异步测试代码？",
    "options": [
      "需要运行中的外部服务器",
      "仅支持同步断言",
      "每测试启浏览器",
      "其请求对象可 then，测试直接 await 响应"
    ],
    "correctIndex": 3,
    "explanation": "supertest 链实现 then，在异步测试中可 await。expect 里的断言仍运行，失败使被 await 的 Promise 拒绝。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "async-handlers"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Express 应用横向扩展时，什么必须移出进程内存？",
    "options": [
      "会话数据和上传文件，移入共享存储和对象存储",
      "路由定义",
      "模板",
      "包依赖"
    ],
    "correctIndex": 0,
    "explanation": "可互换实例不能依赖各进程内存存状态。会话入共享存储、上传入共享存储，任意实例可服务任意请求。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "sessions"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "morgan skip 选项何用？",
    "options": [
      "跳过错误的中间件执行",
      "有条件省略日志行，如健康检查噪声",
      "跳过某路由的认证",
      "跳过 JSON 请求体解析器"
    ],
    "correctIndex": 1,
    "explanation": "skip 函数接 req 和 res，可逐请求抑制日志。团队常用它把频繁的健康探针排除在访问日志外。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "请求处理函数为何应避免长的同步 CPU 工作或阻塞文件 API？",
    "options": [
      "它们让 Express 只用 HTTP/2",
      "它们禁用视图缓存",
      "它们阻塞事件循环，停顿进程上的其它每个请求",
      "它们需额外注册路由"
    ],
    "correctIndex": 2,
    "explanation": "Node 每进程在一个事件循环线程上跑处理函数。阻塞调用冻住所有并发请求直到返回，重活应属 worker 或异步 API。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "TypeScript 中 Request<Params, ResBody, ReqBody> 的第三个泛型描述什么？",
    "options": [
      "查询字符串形状",
      "会话对象类型",
      "HTTP 方法联合类型",
      "请求体类型"
    ],
    "correctIndex": 3,
    "explanation": "Request 泛型顺序是 Params、ResBody、ReqBody、Query。第三个参数因此标注需要校验正文的处理函数的 req.body。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Express 默认给响应生成什么形式的 ETag？",
    "options": [
      "弱 ETag 验证器",
      "除非显式启用否则没有 ETag",
      "由正文哈希得出的强 ETag",
      "当前时间戳作验证器"
    ],
    "correctIndex": 0,
    "explanation": "etag 设置默认 weak，res.send 因此为正文生成弱验证器。带该值的条件请求新鲜时可答 304。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "给 app.get(path, [fn1, fn2]) 传处理函数数组产生什么？",
    "options": [
      "所有处理函数并行执行",
      "按顺序的链，各自调用 next 到下一个或直接响应结束",
      "只保留最后一个处理函数",
      "注册时报错"
    ],
    "correctIndex": 1,
    "explanation": "处理函数数组被展平进该路径的路由栈。每个函数必须调用 next 交接，或发响应停链。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Express 中应用级和路由器级中间件有何不同？",
    "options": [
      "路由器中间件不能调用 next",
      "应用中间件只对 POST 运行",
      "机制相同，路由器中间件限定该路由器栈及其挂载路径",
      "路由器中间件需先认证"
    ],
    "correctIndex": 2,
    "explanation": "两者都是普通中间件函数。路由器级注册把执行限定在进入该路由器的请求，应用级从在应用中注册点起适用。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "router"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "条件请求时 req.fresh 报告什么？",
    "options": [
      "会话是否刚创建",
      "正文是否通过验证",
      "客户端是否通过限流",
      "请求中的验证器是否表明缓存响应仍新鲜"
    ],
    "correctIndex": 3,
    "explanation": "req.fresh 把 If-None-Match 和 If-Modified-Since 与响应已设的验证器比较。处理函数可用它答 304 而非重发正文。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "对 Link 这类头，res.append 与 res.set 有何不同？",
    "options": [
      "append 加值并保留同头先前的值",
      "append 只能在 express() 运行前用",
      "set 限 Content-Type",
      "append 设后删除该头"
    ],
    "correctIndex": 0,
    "explanation": "append 在已有头值之上追加而非替换，适合 Link、Set-Cookie 这类多值头。set 覆盖先前值。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "注册在 Router 上的错误处理中间件作用于哪里？",
    "options": [
      "整个父应用每条路由",
      "只作用于注册点之后穿过该路由器的请求",
      "仅同路由器上其之前以 GET 注册的路由",
      "自动提升为应用级"
    ],
    "correctIndex": 1,
    "explanation": "路由器错误中间件位于路由器栈中，只看见经其挂载到达的该路由器路由的错误。路由器外的父级路由不受影响。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "router",
      "error-handling"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "默认 Express 处理器用哪个错误属性选状态码？",
    "options": [
      "仅 err.code 和 err.message",
      "仅 err.stack",
      "合法 HTTP 码时的 err.status 或 err.statusCode",
      "按固定表映射的 err.name"
    ],
    "correctIndex": 2,
    "explanation": "最终处理器从 err.status 或 err.statusCode 得响应状态，回退 500。设任一属性都可让错误带意图状态码。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "serve-static 的 dotfiles 选项设 deny 对 /.git/config 做什么？",
    "options": [
      "正常提供文件",
      "穿透到下一个中间件",
      "重定向到目录索引",
      "以 403 响应，而非提供或穿透"
    ],
    "correctIndex": 3,
    "explanation": "deny 设置以 403 主动禁止点文件。ignore 则静默穿透，这正是 deny 适合保护敏感文件夹的原因。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "形如 app.get(/\\/ab(cd)?e/, handler) 的正则路由，捕获组出现在哪？",
    "options": [
      "作为 req.params 的编号条目，如 req.params[0]",
      "仅 req.query 中",
      "被丢弃，正则路由不捕获",
      "名为 X-Capture 的头中"
    ],
    "correctIndex": 0,
    "explanation": "Express 把正则捕获组通过 req.params 数字键暴露。第一组在处理函数内以 req.params[0] 取。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "/search?flag 中 flag 在 req.query 里得到什么值？",
    "options": [
      "字符串 \"flag\"",
      "空字符串，因为键后没有值",
      "布尔 true",
      "undefined，该键被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "没有等号的查询键解析为空字符串值。处理函数可通过键是否存在于 req.query 检测它。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "请求体解析器的 type 选项接受什么来决定解析哪些请求？",
    "options": [
      "仅端口号",
      "视图引擎名",
      "内容类型字符串、数组，或返回是否解析的函数(req)",
      "会话密钥"
    ],
    "correctIndex": 2,
    "explanation": "type 选项按 Content-Type 或谓词函数选择请求。这样一个解析器即可处理自定义媒体类型，无需另起中间件栈。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "express.json() 的 verify 选项何用？",
    "options": [
      "解析前验密码",
      "查视图引擎版本",
      "验会话签名",
      "解析前检查或拒绝原始正文字节"
    ],
    "correctIndex": 3,
    "explanation": "verify 在解析前接原始缓冲和编码，处理函数可捕获原始字节做签名校验，或尽早拒绝可疑载荷。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "扩展 urlencoded 解析下，字段名 a.b 产生什么键？",
    "options": [
      "扁平键 \"a.b\"，因为默认点不是嵌套语法",
      "嵌套对象 a 里面套 b",
      "名为 a 的数组",
      "该键因为效而被拒绝"
    ],
    "correctIndex": 0,
    "explanation": "qs 默认用括号语法构嵌套而非点，除非启用 allowDots。名为 a.b 的字段因此在 req.body 里保持单个扁平键。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "上传超过 multer limits fileSize 且无错误处理承接，会出什么问题？",
    "options": [
      "文件被静默截断",
      "MulterError LIMIT_FILE_SIZE 传给错误中间件或默认处理器",
      "Express 自动压缩文件",
      "请求以更大限额自动重试"
    ],
    "correctIndex": 1,
    "explanation": "超限后 multer 把带码错误向下传。没有错误处理器时，默认响应取代路由本想给的友好拒绝。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "express-validator 链里 bail() 做什么？",
    "options": [
      "跳过整条路由",
      "停验其余所有字段",
      "首次失败即结束该链，而非收集该字段后续错误",
      "自动净化通过的值"
    ],
    "correctIndex": 2,
    "explanation": "无 bail 时链继续积累错误。有 bail 时首次失败即结束该链，避免一条坏字段引发级联消息。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "sameSite lax 的 cookie 何时被浏览器扣住？",
    "options": [
      "每次 HTTPS 请求",
      "值含空格时",
      "JavaScript 读取时",
      "跨站 POST 时，顶级 GET 导航仍发送"
    ],
    "correctIndex": 3,
    "explanation": "lax 在同站请求和顶级跨站 GET 导航发送 cookie，但不在跨站 POST 发送。这在保持普通链接导航登入态的同时减弱 CSRF。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "res.render 给显式扩展名（如 page.ejs）时会怎样？",
    "options": [
      "用 .ejs 注册的引擎解析那个确切文件",
      "仍追加默认扩展名",
      "忽略 views 目录",
      "总是抛配置错误"
    ],
    "correctIndex": 0,
    "explanation": "显式扩展名直接选匹配引擎，而非追加视图引擎扩展名。该文件按名在 views 目录内解析。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "启用视图缓存后，同文件的模板引擎被调用几次？",
    "options": [
      "每请求都调用，缓存只影响 Express 自身",
      "每文件一次直至进程重启，其后复用编译结果",
      "仅开发模式",
      "每次渲染两次作安全检查"
    ],
    "correctIndex": 1,
    "explanation": "视图缓存按解析后文件存编译好的模板函数。后续渲染复用它，不重读不重编，这也是开缓存时改模板需重启的原因。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "performance"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "res.render 按什么优先次序合并模板值？",
    "options": [
      "仅 app.locals，渲染选项被忽略",
      "渲染选项先，然后 app.locals，再 res.locals",
      "渲染选项胜，然后 res.locals，再 app.locals",
      "三者全同才能渲染"
    ],
    "correctIndex": 2,
    "explanation": "Express 先并 app.locals，再 res.locals，最后渲染选项对象，后者逐键胜出。因此单次渲染选项覆盖请求和应用默认值。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "serve-static redirect 选项（默认 true）对无尾斜杠的目录请求做什么？",
    "options": [
      "内联提供目录列表",
      "删除索引文件",
      "穿透到路由",
      "重定向到加尾斜杠的同路径"
    ],
    "correctIndex": 3,
    "explanation": "重定向到以斜杠结尾的 URL 让目录内相对链接正确解析。禁用它让请求留在无斜杠路径供后续处理。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "登录失败为何对未知用户和错误密码返回同一条通用消息？",
    "options": [
      "避免泄露账户是否存在",
      "让暴力破解更快成功",
      "因为不同消息会弄坏会话",
      "因为密码哈希不能比较"
    ],
    "correctIndex": 0,
    "explanation": "不同消息让攻击者先枚举有效用户名，再猜密码。单一的凭据无效响应消除了这一预言机。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "给 passport.authenticate 传自定义回调开启什么？",
    "options": [
      "直接存密码",
      "在路由代码处理成功、失败和错误，如令牌 API",
      "自动渲染视图",
      "绕过所有策略"
    ],
    "correctIndex": 1,
    "explanation": "回调形式把 err、user、info 直接给路由，而非默认重定向或 401。API 处理函数用它签发令牌或自定义错误正文。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "req.session.touch() 有什么效果？",
    "options": [
      "立即销毁会话",
      "轮换会话密钥",
      "不改数据地刷新已存会话过期时间",
      "把会话拷贝进 cookie"
    ],
    "correctIndex": 2,
    "explanation": "touch 标记会话为活跃，让其存储项过期向前滚动。resave 关闭时，不重写数据即可让闲置但在场用户保持登录。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "cors exposedHeaders 选项使什么成为可能？",
    "options": [
      "跨源发送 cookie",
      "允许所有源",
      "跳过预检检查",
      "让浏览器 JavaScript 读取 Link、total-count 这类自定义响应头"
    ],
    "correctIndex": 3,
    "explanation": "跨源脚本默认只能读 CORS 安全列表头。exposedHeaders 经 Access-Control-Expose-Headers 把额外响应头列入白名单。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "浏览器遵从时 helmet hsts 做什么？",
    "options": [
      "告诉浏览器在配置期内走 HTTPS 到达本站",
      "哈希会话 cookie",
      "限流登录尝试",
      "禁用 HTTP keep-alive"
    ],
    "correctIndex": 0,
    "explanation": "Strict-Transport-Security 指示浏览器在 max-age 秒内把后续访问升级为 HTTPS。这可防止首次安全访问后的降级截获。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "未设 trust proxy、反向代理之后，限流分桶如何形成？",
    "options": [
      "每 User-Agent 一桶",
      "所有客户端共享代理 IP 桶，一个重客户端耗尽全部配额",
      "按会话 cookie 正确分桶",
      "限流自动禁用"
    ],
    "correctIndex": 1,
    "explanation": "不信任代理时，req.ip 是服务器看到的代理地址。所有被代理客户端除非配键控或 trust proxy，否则共享一个桶。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "rate-limiting",
      "proxy"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "用户上传应存哪，以防恶意文件被 Web 服务器执行？",
    "options": [
      "views 文件夹内",
      "本次请求的 res.locals 里",
      "Web 根之外，并强制大小和类型限制",
      "与路由处理函数同文件夹"
    ],
    "correctIndex": 2,
    "explanation": "把上传存于被服务树之外并校验类型大小，可防止上传内容被当代码访问或执行。应用显式流回已校验文件。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "file-upload"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "关于挂载子应用，哪条对？",
    "options": [
      "子应用不能定义自己的路由",
      "挂载子应用占用第二个端口",
      "子应用不支持中间件",
      "子应用是完整 Express 应用，既可单独 listen 也可被挂载"
    ],
    "correctIndex": 3,
    "explanation": "express() 创建同一种应用，无论最终挂载还是监听。因此实例可在开发时挂到父应用，也可在自己的部署单独运行。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "除字符串外，app.use 挂载路径还可接受什么类型的值？",
    "options": [
      "对请求路径匹配的正则表达式",
      "端口号",
      "解析为路径的 Promise",
      "路径字节的 Buffer"
    ],
    "correctIndex": 0,
    "explanation": "挂载路径可为字符串、字符串数组或正则表达式。正则挂载让中间件按模式而非固定前缀对路径运行。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Express 5 中处理函数的哪些失败不需手动 next(err) 即可到错误中间件？",
    "options": [
      "仅数据库连接错误",
      "异步处理函数的同步抛出和被拒绝 Promise 两者",
      "仅带 status 属性的错误",
      "res.send 已调用后的失败"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 把同步抛出与被拒绝的返回 Promise 一样转发到错误处理中间件。Express 4 只对 Promise 情形需手动捕获。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "流文件缺失时 GET /f 发出什么？\n\n```\napp.get(\"/f\", (req, res) => {\n  const stream = fs.createReadStream(\"no.txt\");\n  stream.on(\"error\", () => res.status(500).send(\"read fail\"));\n  stream.pipe(res);\n});\n```",
    "options": [
      "空的 200 响应",
      "无响应挂起的连接",
      "500，正文 read fail，来自流错误处理",
      "静态中间件的 404"
    ],
    "correctIndex": 2,
    "explanation": "可读流发出 pipe 不转发的 error 事件。已注册处理函数在文件字节写入响应前答 500。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "直连对端是 loopback 且转发客户端是公网时 req.ip 是什么？\n\n```\napp.set(\"trust proxy\", \"loopback\");\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n// X-Forwarded-For: 203.0.113.9, peer 127.0.0.1\n```",
    "options": [
      "127.0.0.1，直连对端",
      "空字符串",
      "名称 loopback 本身",
      "203.0.113.9，因为 loopback 对端被信任可报告它"
    ],
    "correctIndex": 3,
    "explanation": "信任 loopback 让 Express 越过转发链中的本地代理地址。第一个不可信地址——公网客户端——成为 req.ip。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "这套配置中 worker 退出时主进程做什么？\n\n```\nif (cluster.isPrimary) {\n  cluster.fork();\n  cluster.on(\"exit\", () => cluster.fork());\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "派生替代 worker 继续服务",
      "随 worker 退出",
      "等两个 worker 都完成",
      "重启整台机器"
    ],
    "correctIndex": 0,
    "explanation": "任一 worker 死时主进程的 exit 监听运行。再 fork 替代它，无需重启存活 worker 即恢复 worker 数。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "SIGTERM 开始排空后 GET /health 答什么？\n\n```\nlet ready = true;\nprocess.on(\"SIGTERM\", () => { ready = false; server.close(); });\napp.get(\"/health\", (req, res) => res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));\n```",
    "options": [
      "200 ok，因为健康检查忽略就绪",
      "503 draining，让均衡器停止路由新流量",
      "重定向到 /",
      "Express 本身的连接拒绝，无处理函数运行"
    ],
    "correctIndex": 1,
    "explanation": "信号处理器在关闭监听前翻 ready。排空期间健康请求因此得 503，提示均衡器停发新工作。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "npm start 后新鲜生成应用的 / 服务什么？\n\n```\n// generated routes/index.js\nrouter.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Express\" });\n});\n```",
    "options": [
      "404，因为生成应用没有路由",
      "纯文本单词 Express",
      "title 为 Express 的已生成 index 模板",
      "JSON 对象 { \"title\": \"Express\" }"
    ],
    "correctIndex": 2,
    "explanation": "脚手架注册了 index 路由器，其 GET 处理函数渲染 index 视图。经 bin/www 启动因此在根提供生成的首页。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "只定义 GET / 时这个 supertest 用例结果怎样？\n\n```\ntest(\"missing gives 404\", async () => {\n  await request(app).get(\"/missing\").expect(404);\n});\n```",
    "options": [
      "失败，因为 app 从未 listen",
      "等端口超时",
      "默认处理器发出 500",
      "通过，因为没有路由匹配 /missing"
    ],
    "correctIndex": 3,
    "explanation": "supertest 为导出的应用提供自己的临时传输。未匹配路径产生 404，正是期望所需。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "routing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "启动前设 NODE_ENV=production 时第二次渲染有何变化？\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "编译模板被缓存，后续渲染复用首次编译",
      "模板按纯文本渲染",
      "views 目录变为 ./templates",
      "生产环境禁用渲染"
    ],
    "correctIndex": 0,
    "explanation": "生产模式默认启用视图缓存。首次渲染编译 index.pug，后续请求复用编译函数直至重启。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "views"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "用这个日志器每请求终端出现什么？\n\n```\napp.use(morgan(\"dev\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "完整请求和响应头",
      "带方法、路径、状态和响应时间的彩色行",
      "什么都没有，dev 格式静默",
      "仅 500 以上状态的错误"
    ],
    "correctIndex": 1,
    "explanation": "dev 格式每请求打一行紧凑彩色行，在支持的终端上按状态类上色。它面向本地开发而非生产汇总。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "带返回的强 ETag 重复 GET /x 收到什么？\n\n```\napp.set(\"etag\", \"strong\");\napp.get(\"/x\", (req, res) => res.send(\"hi\"));\n// request sends If-None-Match with the strong ETag from the first response\n```",
    "options": [
      "200，正文仍 hi",
      "404，因为 ETag 立刻过期",
      "304 Not Modified，无正文",
      "ETag 生成的 500"
    ],
    "correctIndex": 2,
    "explanation": "强 ETag 与 If-None-Match 精确匹配告诉 Express 缓存正文仍当前。它答 304，客户端复用副本而非再下载 hi。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "performance",
      "response"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "这段处理函数里 req.query.q 是什么类型？\n\n```\nimport type { RequestHandler } from \"express\";\nconst handler: RequestHandler<{}, {}, {}, { q: string }> = (req, res) => {\n  res.send(req.query.q);\n};\n```",
    "options": [
      "编译时 unknown",
      "总是 string[]",
      "泛型强制的 number",
      "string，来自声明的查询形状"
    ],
    "correctIndex": 3,
    "explanation": "第四个 RequestHandler 泛型标注查询对象。声明 { q: string } 后，编译器视 req.query.q 为字符串。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "query"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "禁用 etag 后条件重复请求收到什么？\n\n```\napp.disable(\"etag\");\napp.get(\"/x\", (req, res) => res.send(\"hi\"));\n// repeat request sends If-None-Match: \"abc\"\n```",
    "options": [
      "200 带完整正文 hi，因为没有 ETag 生成可匹配",
      "304，因为禁用 etag 强制再验证成功",
      "send 助手的 404",
      "默认仍发强 ETag"
    ],
    "correctIndex": 0,
    "explanation": "禁用 etag 设置后，Express 不再为 send 响应生成验证器。无当前 ETag 可比，条件请求以完整 200 正文应答。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "严格路由启用时 GET /users/ 由谁响应？\n\n```\napp.set(\"strict routing\", true);\napp.get(\"/users\", (req, res) => res.send(\"list\"));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "list，尾斜杠仍被忽略",
      "自定义 404，因为严格路由下 /users/ 不同于 /users",
      "重定向到 /users",
      "尾斜杠的 500"
    ],
    "correctIndex": 1,
    "explanation": "严格路由使尾斜杠有意义。路径 /users/ 不再匹配 /users 路由，穿透到 404 处理函数。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "这里 GET /a 发出什么？\n\n```\napp.get(\"/a\", (req, res, next) => next(\"route\"), (req, res) => res.send(\"first\"));\napp.get(\"/a\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "first，来自被跳过的同层处理函数",
      "什么都没有，next(\"route\") 结束请求",
      "second，来自下一个匹配路由",
      "500 错误响应"
    ],
    "correctIndex": 2,
    "explanation": "next(\"route\") 跳过当前路由附着的其余处理函数。Express 继续匹配，到达第二个 GET /a 处理函数。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "带 Accept: text/html 且用此处理函数的请求发出什么？\n\n```\napp.get(\"/negotiate\", (req, res) => {\n  res.send(req.accepts([\"json\", \"html\"]) || \"none\");\n});\n```",
    "options": [
      "json，列表第一类型",
      "application/json，列表第一类型",
      "none",
      "html，与 Accept 头匹配的类型"
    ],
    "correctIndex": 3,
    "explanation": "req.accepts 把提供类型与 Accept 头比较并返回匹配者。text/html 匹配所给的 html 条目，因此发 html。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Accept: application/json 的请求走哪个分支？\n\n```\napp.get(\"/doc\", (req, res) => {\n  res.format({\n    \"text/plain\": () => res.send(\"plain\"),\n    \"application/json\": () => res.json({ ok: true })\n  });\n});\n```",
    "options": [
      "application/json 分支，发出 {\"ok\":true}",
      "默认走 text/plain 分支",
      "406 响应，format 从不匹配",
      "按注册顺序两分支都走"
    ],
    "correctIndex": 0,
    "explanation": "res.format 对所给键做内容协商并调用匹配回调。Accept 为 application/json 因此运行 JSON 分支一次。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "最内层路由器对 GET /api/v1/x 发出什么？\n\n```\nconst inner = express.Router();\ninner.get(\"/x\", (req, res) => res.send(req.baseUrl));\nconst outer = express.Router();\nouter.use(\"/v1\", inner);\napp.use(\"/api\", outer);\n```",
    "options": [
      "仅 /v1，来自最内层挂载",
      "/api/v1，两层挂载累积",
      "完整路径 /api/v1/x",
      "空字符串"
    ],
    "correctIndex": 1,
    "explanation": "控制穿过嵌套路由器下行时 baseUrl 累积各层挂载前缀。最内层处理函数里因此等于 /api/v1。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "错误处理器以裸 next() 恢复时 GET /a 发出什么？\n\n```\napp.get(\"/a\", (req, res, next) => next(new Error(\"x\")));\napp.use((err, req, res, next) => next());\napp.use((req, res) => res.send(\"resumed\"));\n```",
    "options": [
      "500，正文 x",
      "什么都没有，错误处理器裸 next() 挂起",
      "resumed，来自错误处理器后的普通中间件",
      "错误处理器正文 custom"
    ],
    "correctIndex": 2,
    "explanation": "不带参数调用 next() 清除错误状态并恢复该处理器后的普通层。随后的普通中间件发 resumed。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "dotfiles 拒绝时 GET /.hidden.txt 由谁响应？\n\n```\napp.use(express.static(\"public\", { dotfiles: \"deny\" }));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "public 的文件内容",
      "后备处理函数的 nf",
      "重定向到 /",
      "serve-static 的 403"
    ],
    "correctIndex": 3,
    "explanation": "deny 设置使 serve-static 直接以 403 拒绝点文件。此路径后面的后备处理函数从不到达。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "用此 param 回调 GET /w/abc 发出什么？\n\n```\napp.param(\"word\", (req, res, next, val) => {\n  req.checkedWord = val.toUpperCase();\n  next();\n});\napp.get(\"/w/:word\", (req, res) => res.send(req.checkedWord));\n```",
    "options": [
      "ABC，处理函数前由 param 回调大写",
      "abc，param 回调不能改数据",
      "500，因为 app.param 在处理函数后运行",
      "undefined，回调仅对 POST 运行"
    ],
    "correctIndex": 0,
    "explanation": "路由匹配时 param 回调在处理函数之前以捕获字符串 val 运行。暂存大写值可让处理函数发 ABC。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "params",
      "app"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "simple 查询解析器下 GET /s?a[b]=1 发出什么 JSON？\n\n```\napp.set(\"query parser\", \"simple\");\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "{\"a\":{\"b\":\"1\"}} 括号解析嵌套",
      "{\"a[b]\":\"1\"} 保留为扁平键",
      "空对象，因为 simple 解析失败",
      "{\"b\":\"1\"}，前缀被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "simple 解析器用扁平 querystring 语义，括号无嵌套意义。整个 a[b] 文本仍是键，值为 1。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "用此解析器 text/csv POST 的 req.body 是什么？\n\n```\napp.use(express.text({ type: \"text/csv\" }));\napp.post(\"/csv\", (req, res) => res.send(String(req.body)));\n```",
    "options": [
      "{\"a\":\"b\"} 解析为 JSON",
      "空对象",
      "原始 CSV 文本字符串",
      "undefined，文本解析器不能运行"
    ],
    "correctIndex": 2,
    "explanation": "type 选项把 text/csv 请求路由到文本解析器，它把流解码成字符串。处理函数因此收到未改的 CSV 载荷。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "带空格的 JSON POST 后 GET /raw-echo 返回什么确切字符串？\n\n```\napp.use(express.json({\n  verify: (req, res, buf) => { req.rawBody = buf.toString(); }\n}));\napp.post(\"/raw-echo\", (req, res) => res.send(req.rawBody));\n// body bytes: {  \"a\": 1 }\n```",
    "options": [
      "{\"a\":1} 去空格重序列化",
      "undefined，因为 verify 太晚",
      "送错误中间件的解析错误",
      "原字节 {  \"a\": 1 }，空格完整"
    ],
    "correctIndex": 3,
    "explanation": "verify 在 JSON 解析前对未动缓冲运行，rawBody 因此保留提交的确切字节。回显它原样返回带空格 JSON。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "扩展解析下 POST items[]=x&items[]=y 时 req.body.items 是什么？\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body.items));\n```",
    "options": [
      "数组 [\"x\",\"y\"]",
      "仅字符串 y",
      "对象 {\"0\":\"x\",\"1\":\"y\"}",
      "undefined，空括号无效"
    ],
    "correctIndex": 0,
    "explanation": "扩展解析下 qs 把空括号解读为数组 push 语法。两个提交值按提交顺序收集进 items。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "两文件限额下 POST 三文件时此路由答什么？\n\n```\nconst upload = multer({ dest: \"uploads/\", limits: { files: 2 } });\napp.post(\"/many\", upload.array(\"photos\"), (req, res) => res.send(\"ok\"));\napp.use((err, req, res, next) => res.status(400).send(err.code));\n```",
    "options": [
      "ok，额外文件被静默丢弃",
      "400，正文 multer 错误 LIMIT_FILE_COUNT",
      "未捕获令牌错误的 500",
      "201，已创建三文件"
    ],
    "correctIndex": 1,
    "explanation": "Multer 流式时执行 files 限额，把带码 MulterError 向下传。错误中间件因此以 400 与正文 LIMIT_FILE_COUNT 应答。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "POST /opt 带空 JSON 正文结果是什么状态和正文？\n\n```\napp.use(express.json());\napp.post(\"/opt\", body(\"q\").isLength({ min: 1 }).withMessage(\"q required\"), (req, res) => {\n  const errors = validationResult(req);\n  if (!errors.isEmpty()) return res.status(422).json({ msg: errors.array()[0].msg });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "200 ok，缺失字段总通过",
      "validationResult 的 500",
      "422，{\"msg\":\"q required\"}",
      "400，空正文"
    ],
    "correctIndex": 2,
    "explanation": "缺失的 q 通不过最小长度检查并记自定义消息。处理函数看到非空结果，回 422 带该消息。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "此响应后 document.cookie 在置它的页面上包含什么？\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"pref\", \"dark\", { httpOnly: true });\n  res.send(\"ok\");\n});\n// page script then reads document.cookie\n```",
    "options": [
      "包含 pref=dark，因为 cookie 刚设",
      "完整 Set-Cookie 头文本",
      "读 document.cookie 时抛错",
      "不含 pref=dark，因为 httpOnly 对 JavaScript 隐藏它"
    ],
    "correctIndex": 3,
    "explanation": "httpOnly cookie 仍由浏览器送服务器，但客户端 JavaScript 不能通过 document.cookie 读它。页面脚本因此看不到 pref 值。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "视图文件不存在时 GET / 由谁回答？\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"missing\"));\napp.use((err, req, res, next) => res.status(500).send(\"render fail\"));\n```",
    "options": [
      "500，正文 render fail，来自错误处理器",
      "200，空页面",
      "404，正文 render fail",
      "显示堆栈的默认 Express 错误页"
    ],
    "correctIndex": 0,
    "explanation": "模板查找失败使 res.render 像调用 next(err) 一样把错误向转。路由后注册的错误中间件接到它并发 500。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "第二次 GET /count 发出什么？\n\n```\napp.locals.count = 0;\napp.get(\"/count\", (req, res) => {\n  app.locals.count += 1;\n  res.send(String(app.locals.count));\n});\n```",
    "options": [
      "每请求都 \"0\"，因为 locals 每请求重置",
      "\"2\"，因为 app.locals 跨请求共享",
      "第二次仍 \"1\"",
      "500，因为 app.locals 只读"
    ],
    "correctIndex": 1,
    "explanation": "app.locals 是应用上活着的单对象，每处理函数改同一 count。首次请求发 1，第二次发 2。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "public/index.html 存在但 index 选项禁用时 GET / 由谁响应？\n\n```\napp.use(express.static(\"public\", { index: false }));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "serve-static 提供的 public/index.html",
      "重定向到 /index.html",
      "穿透处理函数的 404，正文 nf",
      "serve-static 的 403"
    ],
    "correctIndex": 2,
    "explanation": "index 设 false 后 serve-static 不再查找目录索引文件。请求穿透到后处理函数，以 404 应答。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "已登录编辑者 POST /admin 得什么状态？\n\n```\napp.post(\"/admin\", (req, res) => {\n  if (!req.user) return res.status(401).send(\"login\");\n  if (req.user.role !== \"admin\") return res.status(403).send(\"forbidden\");\n  res.send(\"panel\");\n});\n// req.user is { role: \"editor\" }\n```",
    "options": [
      "200，正文 panel",
      "401，正文 login",
      "404，因为 /admin 不是真实资源",
      "403，正文 forbidden，因为编辑者已认证但未授权"
    ],
    "correctIndex": 3,
    "explanation": "req.user 存在，认证检查通过。角色检查对 editor 不过，处理函数答 403。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "本地凭据有效后这个处理函数发出什么？\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", { session: false }), (req, res) => {\n  res.send(String(req.user.id));\n});\n// strategy calls done(null, { id: 8 })\n```",
    "options": [
      "\"8\"，即使无会话本次请求的 req.user 也设了",
      "\"undefined\"，因为 session false 让 req.user 为空",
      "重定向到 /login",
      "401，空正文"
    ],
    "correctIndex": 0,
    "explanation": "认证成功在使用何种会话选项时都填充 req.user，再进下一处理函数。session: false 只跳过持久登录会话，此处 id 仍可用。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "销毁会话后 GET /out 发出什么？\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/out\", (req, res) => {\n  req.session.destroy(() => res.send(req.session === undefined ? \"gone\" : \"present\"));\n});\n```",
    "options": [
      "\"present\"，因为 destroy 只清已存数据",
      "\"gone\"，因为 destroy 取消 req.session",
      "销毁未定义会话的 500",
      "express-session 的 302 重定向"
    ],
    "correctIndex": 1,
    "explanation": "req.session.destroy() 移除会话并取消请求的 req.session。其回调里会话因此为 undefined，处理函数发 gone。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "来自 https://app.example 的简单 GET 带哪些头？\n\n```\napp.use(cors({ origin: \"https://app.example\", credentials: true }));\napp.get(\"/me\", (req, res) => res.json({ ok: true }));\n// Origin: https://app.example\n```",
    "options": [
      "Access-Control-Allow-Origin: * 并允许凭据",
      "无 CORS 头，因为 credentials 禁用 cors 中间件",
      "Access-Control-Allow-Origin: https://app.example 与 Access-Control-Allow-Credentials: true",
      "仅 Access-Control-Allow-Methods，无源头"
    ],
    "correctIndex": 2,
    "explanation": "配置具体源时，cors 回显该源而非通配。credentials: true 加浏览器凭据请求所需的允许凭据头。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "用这套配置 GET / 带哪个头？\n\n```\napp.use(helmet.frameguard({ action: \"deny\" }));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "X-Frame-Options: SAMEORIGIN",
      "Content-Security-Policy: frame-ancestors none",
      "X-Content-Type-Options: nosniff",
      "X-Frame-Options: DENY"
    ],
    "correctIndex": 3,
    "explanation": "helmet.frameguard 是独立的点击劫持防护中间件，deny 动作禁止任意源嵌入。它把响应 X-Frame-Options 设为 DENY。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "k1 用配额后带 x-api-key k2 的请求收到什么？\n\n```\nconst limiter = rateLimit({\n  windowMs: 60000,\n  max: 1,\n  keyGenerator: (req) => req.get(\"x-api-key\") || req.ip\n});\napp.use(limiter);\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n// k1 already made one successful request in this window\n```",
    "options": [
      "200 ok，因为 k2 有自己的桶",
      "429，因为 max 1 对所有键全局",
      "401，因为限流器拒绝 API 密钥",
      "500，因为 keyGenerator 不能用 req.get"
    ],
    "correctIndex": 0,
    "explanation": "keyGenerator 以 API 密钥头值取代默认按 IP 的键。每键独立计数，k1 已发的请求不影响 k2。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "middleware"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "GET /go?next=https://evil.example 把浏览器送哪？\n\n```\napp.get(\"/go\", (req, res) => {\n  const next = req.query.next || \"/\";\n  if (!next.startsWith(\"/\")) return res.redirect(\"/\");\n  res.redirect(next);\n});\n```",
    "options": [
      "到 https://evil.example，因为 next 原样被用",
      "到 \"/\"，因为绝对外部目标回退主页",
      "无处，startsWith 对查询字符串失败答 500",
      "到 /go 本身，造成重定向环"
    ],
    "correctIndex": 1,
    "explanation": "守卫拒绝一切不以斜杠开头的 next 值，挡住绝对外部 URL。此类请求改重定向到主页。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "request"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "GET /admin/boom 由谁应答？\n\n```\nconst admin = express();\nadmin.get(\"/boom\", () => { throw new Error(\"x\"); });\napp.use(\"/admin\", admin);\napp.use((err, req, res, next) => res.status(500).send(\"parent-err\"));\n```",
    "options": [
      "500，正文 x，来自子应用默认处理器",
      "父级穿透的 404 nf",
      "500，正文 parent-err，来自父级错误处理器",
      "200 ok，因为抛出被挂载吞掉"
    ],
    "correctIndex": 2,
    "explanation": "子应用未注册自己的错误中间件，抛出的错误传播出挂载。父级在挂载后注册的错误中间件随即应答。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "GET /dogs 发出什么？\n\n```\napp.use([\"/cats\", \"/dogs\"], (req, res, next) => { req.animal = true; next(); });\napp.get(\"/dogs\", (req, res) => res.send(String(req.animal)));\n```",
    "options": [
      "\"undefined\"，因为数组仅对路由有效",
      "\"false\"，因为中间件在路由后运行",
      "404，因为挂在 /dogs 剥掉路由路径",
      "\"true\"，因为 /dogs 挂载条目匹配并设了标志"
    ],
    "correctIndex": 3,
    "explanation": "app.use 接受挂载路径数组，/dogs 包含所请求路径。中间件因此在路由前运行，把 req.animal 设 true。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Express 5 中 GET /api/x 由谁应答？\n\n```\napp.use(\"/api\", async (req, res, next) => {\n  await Promise.reject(new Error(\"mw fail\"));\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "500，正文 mw fail，来自错误处理器",
      "请求挂起直至超时",
      "默认处理器 500，带堆栈跟踪",
      "200 ok，因为中间件拒绝被忽略"
    ],
    "correctIndex": 0,
    "explanation": "Express 5 中中间件的被拒 Promise 像路由拒绝一样转发到错误处理中间件。其后注册的自定义处理函数因此发 500。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "客户端收到什么正文？\n\n```\napp.get(\"/lines\", (req, res) => {\n  for (const n of [1, 2]) res.write(`id:${n}\\n`);\n  res.end();\n});\n```",
    "options": [
      "id:1id:2，块间无分隔",
      "两行 \"id:1\" 和 \"id:2\"，各以换行结尾",
      "{\"id\":1}{\"id\":2} JSON 对象",
      "undefined，因为循环后 res.write 无效"
    ],
    "correctIndex": 1,
    "explanation": "每次 res.write 把块追加到流式正文，模板字面量在每个 id 后加换行。res.end() 在两行后终止响应。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "带 X-Forwarded-Host: example.org 时 GET /h 发出什么？\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/h\", (req, res) => res.send(req.hostname));\n// Host: internal.local\n```",
    "options": [
      "internal.local，取自 Host 头",
      "example.org:443，含转发端口",
      "example.org，取自 X-Forwarded-Host",
      "undefined，因为 hostname 忽略转发头"
    ],
    "correctIndex": 2,
    "explanation": "启用 trust proxy 时，Express 在 X-Forwarded-Host 存在时从它导出 req.hostname。内部 Host 头因此不被用。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "这套配置中多少进程运行 listen 分支？\n\n```\nif (cluster.isPrimary) {\n  for (let i = 0; i < 4; i++) cluster.fork();\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "1，仅第一 worker 监听",
      "5，含主进程",
      "0，因为 worker 不能共享端口",
      "4 worker 监听，主进程本身不监听"
    ],
    "correctIndex": 3,
    "explanation": "主进程只派生 worker，从不进 listen 分支。四个派生 worker 各运行 else 分支并绑定共享端口。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "SIGTERM 到达时空闲 keep-alive 套接字怎样？\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => {\n  server.close();\n  server.closeIdleConnections();\n});\n```",
    "options": [
      "空闲套接字立刻关闭，在途请求可完成",
      "每套接字无论活跃空闲立刻销毁",
      "服务器无限接受新连接",
      "进程以 SIGKILL 立刻被杀"
    ],
    "correctIndex": 0,
    "explanation": "server.close() 停新连接，closeIdleConnections() 结束无活跃请求的 keep-alive 套接字。已在途请求留着正常完成。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "新鲜生成应用中 GET /users 发出什么？\n\n```\n// generated routes/users.js\nrouter.get(\"/\", (req, res) => {\n  res.send(\"respond with a resource\");\n});\n```",
    "options": [
      "Express 首页标题",
      "生成 users 路由的 \"respond with a resource\"",
      "404，因为生成应用无 users 路由",
      "public 的静态 index.html"
    ],
    "correctIndex": 1,
    "explanation": "生成器脚手架 users 路由器并挂在 /users。其索引路由回 stock 的 respond with a resource 文本。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "router"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "这个 supertest 用例结果怎样？\n\n```\nconst request = require(\"supertest\");\ntest(\"home is 200\", async () => {\n  await request(app).get(\"/missing\").expect(200);\n});\n// only GET / is defined\n```",
    "options": [
      "通过，因为 404 满足任意状态期望",
      "通过，404 被隐式断言",
      "失败，因为响应 404 但测试期望 200",
      "挂起等 done 回调"
    ],
    "correctIndex": 2,
    "explanation": "supertest expect(status) 在实际状态不同时抛断言错误。只定义了 GET /，/missing 答 404，被 await 的期望拒绝。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "数据库 emit open 前 GET /ready 发出什么？\n\n```\nlet ready = false;\nmongoose.connection.once(\"open\", () => { ready = true; });\napp.get(\"/ready\", (req, res) => res.status(ready ? 200 : 503).send(ready ? \"ready\" : \"not ready\"));\n```",
    "options": [
      "200 ready，因为启动就假定就绪",
      "404，因为 /ready 不是路由",
      "500 db error，因为连接未打开",
      "503 not ready，因为 ready 标志仍 false"
    ],
    "correctIndex": 3,
    "explanation": "连接 emit open 前标志保持 false，处理函数走 503 分支。编排器因此在数据库真可用前挡住流量。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "用这个日志器 GET /x 产生什么日志输出？\n\n```\napp.use(morgan(\":res[content-length]\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "含 2 的行，ok 正体的长度",
      "含 ok 的行",
      "无日志行，因为该令牌选请求头",
      "含 GET /x 200 的行"
    ],
    "correctIndex": 0,
    "explanation": ":res[content-length] 令牌读响应 Content-Length 头，res.send 对正文 ok 设为 2。Morgan 因此记下该数字。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "用这套配置支持 gzip 的客户端 GET /small 收到什么？\n\n```\napp.use(compression({ threshold: 0 }));\napp.get(\"/small\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "普通 ok，无编码头，因为正文小于任何阈值",
      "gzip ok 带 Content-Encoding gzip，因为阈值 0 让小正文也可压缩",
      "406，因为 compression 拒绝小正文",
      "500，因为 threshold 至少 1024"
    ],
    "correctIndex": 1,
    "explanation": "threshold 是值得压缩的最小正文大小，0 则禁用该最小值。两字节的 ok 正文因此对接受 gzip 的客户被 gz 了。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "GET /u/9 发出什么 JSON 正文？\n\n```\nimport type { Request, Response } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res: Response<{ id: string }>) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "{\"id\":9}，数字 id",
      "{\"name\":\"9\"}，不同键",
      "{\"id\":\"9\"}，路由捕获作字符串",
      "undefined，因为类型化 params 运行时被擦除"
    ],
    "correctIndex": 2,
    "explanation": "路由参数从 URL 以字符串捕获，正是 { id: string } 泛型声明的。res.json 因此以字符串 \"9\" 发 id。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "启动前设 NODE_ENV=test 时 GET /env 发出什么？\n\n```\napp.get(\"/env\", (req, res) => res.send(app.get(\"env\")));\n```",
    "options": [
      "\"development\"，固定 Express 默认",
      "\"production\"，因为 test 模式当生产处理",
      "undefined，因为 env 不是可读设置",
      "\"test\"，因为 app.get(\"env\") 读 NODE_ENV"
    ],
    "correctIndex": 3,
    "explanation": "Express 从 NODE_ENV 初始化 env 设置，未设时回退 development。NODE_ENV=test 时处理函数因此发 test。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  }
,
  {
    "id": 501,
    "type": "theoretical",
    "question": "与 app.set(\"case sensitive routing\", true) 相比，app.enable(\"case sensitive routing\") 有什么作用？",
    "options": [
      "它是把同一布尔设置设为 true 的简写",
      "它只适用于 router，从不适用于 app",
      "它改为启用大小写敏感的 JSON 解析",
      "它把 app 挂载到大小写敏感路径"
    ],
    "correctIndex": 0,
    "explanation": "enable() 是 set(name, true) 的糖，disable() 是 set(name, false) 的糖，所以两种形式都改同一设置，路由编译时要查该设置。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "routing"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "在挂载为子应用的 application 内调用 app.path() 返回什么？",
    "options": [
      "当前请求的完整 URL",
      "该 app 在其父应用内的挂载路径，顶层时为空字符串",
      "最早注册的路由路径",
      "views 设置的值"
    ],
    "correctIndex": 1,
    "explanation": "app.path() 报告 app 本身的挂载位置。顶层 app 无挂载点，所以返回空字符串，而不是请求 URL。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "app.render(view, options, callback) 与 res.render(view, options) 有何不同？",
    "options": [
      "app.render 直接写入响应",
      "app.render 只适用于 JSON 视图",
      "app.render 渲染视图并通过 callback 交付 HTML，不发送响应",
      "app.render 完全忽略 options 对象"
    ],
    "correctIndex": 2,
    "explanation": "app.render 是底层 API：它渲染模板并把结果字符串传给 callback。res.render 内部使用它，然后发送结果。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "views"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "把 \"subdomain offset\" 设为 2 对 req.subdomains 有何改变？",
    "options": [
      "它允许 cookie 中多两个子域名",
      "它按两个片段截断路径",
      "它让 offset 只适用于 IPv4 主机",
      "它在列出子域名前去掉主机名前面两个标签"
    ],
    "correctIndex": 3,
    "explanation": "offset 在按标签拆分主机名时跳过从右数那么多个标签，这在公共后缀有多个部分（如 co.uk）时很重要。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "request"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "传给 app.listen(port, callback) 的最后一个参数 callback 何时运行？",
    "options": [
      "服务器开始监听并准备接受连接时",
      "第一个请求被处理后",
      "立即，在绑定之前",
      "仅当端口已被占用时"
    ],
    "correctIndex": 0,
    "explanation": "callback 注册在 listening 事件上，所以绑定成功时运行。进一步的就绪工作应放在那里，而不是模块加载时。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "子应用通过 app.use(path, subApp) 挂载到父应用时，会在自身发出什么事件？",
    "options": [
      "带端口号的 \"ready\" 事件",
      "携带父 app 的 \"mount\" 事件",
      "每个请求一个 \"route\" 事件",
      "根本不发事件；挂载是静默的"
    ],
    "correctIndex": 1,
    "explanation": "挂载会在子应用上触发 mount 事件并传入父应用。子应用用它在挂载时继承父应用设置和中间件。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "调用 app.enable(\"trust proxy\") 后，app.enabled(\"trust proxy\") 返回什么？",
    "options": [
      "描述代理子网的字符串",
      "false，直到请求到达才为真",
      "true，反映布尔设置值",
      "undefined，因为 enable 只影响路由"
    ],
    "correctIndex": 2,
    "explanation": "enabled() 以布尔值读回设置。enable() 后值为 true，所以 enabled() 返回 true，而不是原始设置值。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "proxy"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "哪个设置控制 res.jsonp() 使用的 callback 参数名，其默认值是什么？",
    "options": [
      "\"json spaces\"，默认 2",
      "\"query parser\"，默认 extended",
      "\"etag\"，默认 weak",
      "\"jsonp callback name\"，默认 \"callback\""
    ],
    "correctIndex": 3,
    "explanation": "res.jsonp 用 jsonp callback name 设置查找 callback 查询参数，它默认 callback，所以 ?callback=fn 会包装该 JSON。",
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
    "question": "如何通过 application 设置为 ETag 生成提供自定义函数？",
    "options": [
      "app.set(\"etag fn\", fn)，fn 接收正文并返回标签",
      "app.set(\"etag\", \"strong\")，在 app.get 第二参数传函数",
      "app.engine(\"etag\", fn) 像模板引擎一样注册它",
      "ETag 生成根本无法自定义"
    ],
    "correctIndex": 0,
    "explanation": "设置 etag fn 会替换 weak 或 strong 生成器。该函数接收响应正文，返回要发送和比较的 ETag 值。",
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
    "question": "仅通过 app.set(\"port\", 3000) 设置数字端口本身能得到什么启动值？",
    "options": [
      "它自动开始监听",
      "直到用该值调用 app.listen() 才绑定任何端口",
      "它只影响静态文件服务",
      "它立即在所有接口上绑定 3000 端口"
    ],
    "correctIndex": 1,
    "explanation": "app.set 只是存一个值。常见写法 app.listen(app.get(\"port\")) 在启动时读回它，所以存端口本身从不打开套接字。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  }
,
  {
    "id": 511,
    "type": "theoretical",
    "question": "在 app.route(\"/book\").get(fn).post(fn2) 上链式调用得到什么？",
    "options": [
      "一个同时运行于两种方法的处理函数",
      "一个挂载在 /book 的 router",
      "通过单个 route 对象在同一路径上注册的各方法处理函数",
      "总拒绝第二种方法的路由"
    ],
    "correctIndex": 2,
    "explanation": "app.route 返回一个 route 对象，其动词方法为那一个路径注册处理函数。在其上调 get 和 post 可附两个动词而不用重复路径。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "某路径只存在 GET 处理函数时，Express 如何处理 HEAD 请求？",
    "options": [
      "返回 404，因为未声明 HEAD 路由",
      "运行 GET 处理函数并照常发送完整正文",
      "把请求重定向为 GET 请求",
      "运行 GET 处理函数，保留响应头但丢弃正文"
    ],
    "correctIndex": 3,
    "explanation": "Express 让 HEAD 回落到 GET 处理函数，HTTP 层抑制正文。客户端仍收到 Content-Length 等响应头，但无载荷字节。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "app.get([\"/one\", \"/two\"], fn) 注册了什么？",
    "options": [
      "单个路由匹配任一路径，由同一处理函数服务",
      "两个 router，每路径一个",
      "从 /one 到 /two 的重定向",
      "只匹配字面字符串 /one 的一个路由"
    ],
    "correctIndex": 0,
    "explanation": "路由路径可以是模式数组。Express 为每个条目注册该处理函数，所以请求任一路径都运行同一函数。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "除字符串外，还可以给 app.get 传什么作为路径参数？",
    "options": [
      "只能是字符串数组",
      "针对请求路径测试的正则表达式",
      "返回路径字符串的函数",
      "带 path 属性的 options 对象"
    ],
    "correctIndex": 1,
    "explanation": "路径参数除字符串和数组外还接受 RegExp。Express 在决定层是否匹配时用该表达式测试 pathname。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "路由模式中如何把命名参数约束为数字？",
    "options": [
      "在片段后写 :id<number>",
      "把片段包进 RegExp 字面量",
      "在参数名后加 (\\d+)，如 /user/:id(\\d+)",
      "Express 路径不可能加约束"
    ],
    "correctIndex": 2,
    "explanation": "参数可带内联正则表达式。/user/:id(\\d+) 只捕获数字片段，其他值根本不匹配该路由。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Express 5 中，带可选路径片段（如 id）的路径在 path-to-regexp v8 中怎么写？",
    "options": [
      "/user/:id?",
      "在整个模式前加问号",
      "必须用旧 :id? 形式，花括号无效",
      "用花括号包住片段组，如 /user/{:id}"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 使用 path-to-regexp v8，可选性用分组表达：/user/{:id} 匹配带或不带该片段。旧后缀形式属于早期版本。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "注册了两个相同的 GET 路由，第一个处理函数结束响应。第二个会怎样？",
    "options": [
      "除非第一个调 next()，否则第二个从不运行",
      "第二个在注册时替换第一个",
      "两者都运行，正文拼接",
      "Express 启动时抛重复路由错误"
    ],
    "correctIndex": 0,
    "explanation": "路由按注册顺序尝试，处理函数一旦响应就停止。后面的重复路由只有第一个处理函数用 next() 传出控制时才能到达。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "匹配的路由处理函数内 req.route 包含什么？",
    "options": [
      "完整请求头对象",
      "匹配路由的信息，包括其路径模式",
      "父 application 设置",
      "全部已注册路由列表"
    ],
    "correctIndex": 1,
    "explanation": "Express 把匹配层的 route 附到 req.route 上，公开声明的路径模式。处理函数可用它记录通用路由信息。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "app.all(\"/thing\", fn) 比 app.get(\"/thing\", fn) 多匹配什么？",
    "options": [
      "仅带 JSON 正文的请求",
      "/thing 的任何子路径请求",
      "所有 HTTP 方法，包括 POST、PUT 和 DELETE",
      "仅无查询字符串的请求"
    ],
    "correctIndex": 2,
    "explanation": "app.all 为该路径所有动词注册处理函数。这适合方法对匹配不应重要的兜底端点。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "为什么 Express 5 通配路由需要诸如 *splat 的名字？",
    "options": [
      "未命名通配符被当作正则表达式解释",
      "名字本身成为路由路径",
      "无名通配符只匹配根路径",
      "命名通配符把捕获的剩余部分存入 req.params 中该参数名下"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 中通配符按声明名捕获路径其余部分，可通过 req.params.splat 访问。Express 4 的裸星模式不再编译。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  }
,
  {
    "id": 521,
    "type": "theoretical",
    "question": "Express 如何判定传给 app.use 的函数是错误处理中间件？",
    "options": [
      "看它声明的参数个数是否为四个",
      "看函数对象上设置的属性",
      "看其第一个参数的名字",
      "用 app.error 而非 app.use 注册"
    ],
    "correctIndex": 0,
    "explanation": "Express 检查函数 length。四参数处理函数接收错误，三参数函数则被当作普通中间件，与参数名无关。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "为什么这些包通过工厂（如 cors() 或 express.json()）公开中间件？",
    "options": [
      "调用它们就自动挂载中间件",
      "工厂一次性校验选项并返回配置好的中间件函数",
      "异步中间件必须用工厂",
      "一次调用可注册多个命名路由"
    ],
    "correctIndex": 1,
    "explanation": "工厂闭包住选项并返回按其配置的中间件函数。选项只解析一次，返回的函数则逐请求运行。",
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
    "question": "挂载在 app.use(\"/api\", fn) 的中间件内，req.url 会怎样？",
    "options": [
      "保留完整路径 /api/items",
      "变为匹配的路由模式",
      "挂载前缀被去掉，剩下 /items，而 req.baseUrl 记录 /api",
      "响应结束前被清空"
    ],
    "correctIndex": 2,
    "explanation": "按路径挂载的中间件看到前缀之后的 URL 剩余部分。被去掉的部分保存在 req.baseUrl 中，处理函数可据此重建完整路径。",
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
    "question": "Express 5 中异步中间件函数 reject 时发生什么？",
    "options": [
      "reject 被忽略，请求挂起",
      "Express 5 崩溃，只有 Express 4 转发 reject",
      "reject 变成 404 响应",
      "Express 像 next(err) 一样把它转发给错误处理中间件"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 捕获处理函数和中间件返回的 promise，并把 reject 转发给错误链。异步失败不再需要手动 try/catch 加 next(err)。",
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
    "question": "早期中间件不调 next() 就结束响应，后续中间件会怎样？",
    "options": [
      "链停止，该请求跳过后续中间件和路由",
      "后续中间件仍运行但不能写入",
      "Express 发送后自动调 next()",
      "后续中间件与响应并行运行"
    ],
    "correctIndex": 0,
    "explanation": "中间件执行由 next() 驱动。不推进就结束响应意味着控制永不到达后续层，即使它们已注册。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "response"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "中间件常用什么方式把已认证用户等计算数据传给路由处理函数？",
    "options": [
      "只写 res.locals",
      "给 req 附属性，供下游层读取",
      "从 next() 返回值",
      "按请求存入 app 设置"
    ],
    "correctIndex": 1,
    "explanation": "同一 req 对象流经整条链，中间件可给它装饰 req.user 之类字段。路由处理函数随后从请求读这些字段。",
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
    "question": "app.use(fn1, fn2) 传两个函数注册了什么？",
    "options": [
      "只注册 fn2，后面参数覆盖前面",
      "带两个处理函数的路由，不是中间件",
      "按给定顺序注册两个函数处理匹配请求",
      "除非包进数组否则报错"
    ],
    "correctIndex": 2,
    "explanation": "app.use 接受多个中间件函数并按顺序注册。前一个调 next() 时后一个运行，如同分别注册一样。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "路由后注册的普通中间件为何不在该路由已发送响应时运行？",
    "options": [
      "路由后中间件启动时被删除",
      "路由后层中间件顺序反转",
      "Express 缓冲响应直到所有中间件结束",
      "不调 next() 发送响应会在后续层之前停止链"
    ],
    "correctIndex": 3,
    "explanation": "层执行依赖 next() 调用。响应的路由若不调 next()，会阻止之后所有层运行，包括在其后注册的中间件。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "路由处理函数内调用 next(\"route\") 的作用范围是什么？",
    "options": [
      "只跳过当前路由的剩余处理函数，然后继续匹配",
      "跳过 app 中其余全部中间件",
      "以 500 错误结束响应",
      "从第一个中间件重新开始匹配"
    ],
    "correctIndex": 0,
    "explanation": "route 信号放弃当前 route 层其余部分，同路径其他路由等后续匹配层仍会被考虑。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "下列哪项也是 Express 5 自带的正文解析中间件？",
    "options": [
      "express.multipart()，用于文件上传",
      "express.text() 和 express.raw()，与 json()、urlencoded() 并列",
      "express.post()，用于表单处理",
      "除 json() 外没有其他内置解析器"
    ],
    "correctIndex": 1,
    "explanation": "Express 把 text 和 raw 解析器与 json、urlencoded 一起打包。multipart 处理仍委托给 multer 等第三方中间件。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "body-parsers"
    ]
  }
,
  {
    "id": 531,
    "type": "theoretical",
    "question": "路径挂载中间件内，req.originalUrl 与 req.url 有何不同？",
    "options": [
      "originalUrl 去掉查询字符串",
      "originalUrl 只在第一个中间件设置",
      "originalUrl 保留含挂载前缀的完整 URL，而 url 被去掉前缀",
      "originalUrl 不含 HTTP 方法"
    ],
    "correctIndex": 2,
    "explanation": "Express 在整个请求期间把传入 URL 保存在 originalUrl。req.url 随各层去掉挂载前缀而变，所以日志记录需要 originalUrl 取得真实路径。",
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
    "question": "启用 trust proxy 且 X-Forwarded-For 列出多跳时，req.ips 包含什么？",
    "options": [
      "仅直接 TCP 对端地址",
      "Host 头条目",
      "正文解析器运行前为空数组",
      "从 X-Forwarded-For 解析的转发地址，最近代理在前"
    ],
    "correctIndex": 3,
    "explanation": "trust proxy 开启时，Express 把转发链解析进 req.ips。最近代理在首，trust 适用时 req.ip 是该列表第一项。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "req.is(\"application/json\") 告诉处理函数什么？",
    "options": [
      "请求 Content-Type 是否匹配给定类型或类型们",
      "响应能否为 JSON",
      "客户端 IP 是否可信",
      "正文是否已被解析"
    ],
    "correctIndex": 0,
    "explanation": "req.is 用提供的类型检查 Content-Type 头，返回匹配类型或 false。它只检查响应头，从不解析正文。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Accept-Language: fr, en 时，req.acceptsLanguages([\"en\", \"fr\"]) 返回什么？",
    "options": [
      "完整头字符串原样不变",
      "提供的列表中最佳匹配语言，这里是 fr",
      "只要提供多于一种语言就返回 false",
      "服务器默认语言 en"
    ],
    "correctIndex": 1,
    "explanation": "acceptsLanguages 按客户端质量值协商，返回首选的支持语言。该头中质量排序让 fr 胜过 en。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "HTTP 头拼作 Referer，为何 req.get(\"Referrer\") 仍能工作？",
    "options": [
      "两种拼写分别存放，Referrer 优先",
      "该方法给 headers 对象加错别字",
      "Express 把 Referer 和 Referrer 当作同一头名",
      "Referrer 支持只存在于代理之后"
    ],
    "correctIndex": 2,
    "explanation": "历史上头的拼写错误 Referer 是规范拼写，但 req.get 对正确拼写的 Referrer 特殊处理，所以调用方可安全用任一拼写。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "请求经 TLS 终止代理以明文 HTTP 到达时，何时 req.secure 为 true？",
    "options": [
      "仅直接 TLS 套接字时",
      "NODE_ENV 为 production 时",
      "Host 头用 443 端口时",
      "连接为 TLS，或 trust proxy 看到 X-Forwarded-Proto https 时"
    ],
    "correctIndex": 3,
    "explanation": "req.secure 反映有效协议。直接 TLS 会置位，在可信代理之后则由转发 proto 头决定，而不是本地套接字。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Host: example.com:8443 时，req.hostname 返回什么？",
    "options": [
      "去掉端口的 example.com",
      "含端口的 example.com:8443",
      "仅端口部分 8443",
      "第一个 X-Forwarded-Host 条目原样"
    ],
    "correctIndex": 0,
    "explanation": "hostname 从 Host 头派生，可信代理之后从 X-Forwarded-Host 派生，并去掉任何端口。IPv6 字面量保留方括号但无端口。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "深度挂载的 router 内 GET /a/b?x=1 时，req.path 包含什么？",
    "options": [
      "含查询字符串的完整 URL",
      "仅 pathname，相对于当前挂载点",
      "前面加主机的 originalUrl",
      "仅最后路径片段"
    ],
    "correctIndex": 1,
    "explanation": "req.path 是当前（已去挂载前缀）URL 解析出的 pathname，所以不含查询。router 内它反映挂载前缀以下的剩余部分。",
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
    "question": "可信代理之后 req.socket.remoteAddress 与 req.ip 有何不同？",
    "options": [
      "它们总是相同",
      "remoteAddress 改用 X-Forwarded-For",
      "remoteAddress 是直接 TCP 对端，而 req.ip 跟随转发链",
      "remoteAddress 只在安全连接可用"
    ],
    "correctIndex": 2,
    "explanation": "套接字总报告实际连接者，通常是代理。req.ip 应用 trust proxy 规则呈现原始客户端地址。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "客户端未发该头时，req.get(\"x-missing\") 返回什么？",
    "options": [
      "空字符串",
      "null，随后字符串比较时抛错",
      "字符串 \"undefined\"",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "头查找对缺失头返回 undefined，与小写 headers 的普通对象访问一致。处理函数用值前必须测试 undefined。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  }
,
  {
    "id": 541,
    "type": "theoretical",
    "question": "res.send({ ok: true }) 与 res.send(\"ok\") 有何不同？",
    "options": [
      "它委托给 res.json 并发送 application/json",
      "它抛错，因为 send 只接受字符串",
      "它把对象 inspect 成文本发送",
      "对象正文时设状态 201"
    ],
    "correctIndex": 0,
    "explanation": "参数是对象或数组时，res.send 行为像 res.json：序列化值并设置 JSON 内容类型后发送。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "res.send(buffer) 对 Buffer 参数选什么 Content-Type？",
    "options": [
      "text/html，像字符串一样",
      "application/octet-stream",
      "application/json",
      "根本没有 Content-Type 头"
    ],
    "correctIndex": 1,
    "explanation": "Buffer 被当作二进制数据。处理函数未预设类型时，Express 默认其内容类型为 application/octet-stream。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "查询含 ?callback=fn 时，res.jsonp({ ok: true }) 增加什么？",
    "options": [
      "重定向到 callback URL",
      "嵌入 JSON 的 HTML 页面",
      "如 fn({...}) 的 JavaScript 包装及 JavaScript 内容类型",
      "无增加；jsonp 与 json 相同"
    ],
    "correctIndex": 2,
    "explanation": "jsonp 把 JSON 载荷包进以 callback 参数命名的函数调用，让遗留跨源 script 标签能消费数据。",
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
    "question": "res.download(path) 与 res.sendFile(path) 有何不同？",
    "options": [
      "download 总重定向到文件 URL",
      "download 只适用于 .zip 文件",
      "download 发送前压缩文件",
      "download 设置 Content-Disposition attachment，让浏览器保存而非显示"
    ],
    "correctIndex": 3,
    "explanation": "两者都从磁盘传文件，但 download 增加带文件名的附件处置。浏览器于是提供另存为，而不是内联渲染。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "res.format(map) 根据什么选择？",
    "options": [
      "Accept 头，从 map 中选匹配处理函数",
      "请求方法",
      "仅查询字符串 format 参数",
      "已认证用户角色"
    ],
    "correctIndex": 0,
    "explanation": "res.format 做内容协商：把 Accept 与提供的类型匹配，运行对应 callback，无匹配时用默认处理函数。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "处理函数内 res.get(\"X-Token\") 返回什么？",
    "options": [
      "同名请求头",
      "此前以该名设置的响应头",
      "同名 app 设置",
      "除非客户端也发了该头否则 undefined"
    ],
    "correctIndex": 1,
    "explanation": "res.get 大小写不敏感地读发出响应上存的响应头。它是 res.set 的对应者，不看传入请求头。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "中间件中为何用 res.vary(\"Accept-Encoding\") 而不是 res.set(\"Vary\", \"Accept-Encoding\")？",
    "options": [
      "set() 不能写 Vary 头",
      "vary() 还会压缩响应",
      "vary() 追加且不重复已有值",
      "set() 会覆盖其他中间件加入的值"
    ],
    "correctIndex": 2,
    "explanation": "vary 把该头当集合管理：缺失时加入，已有条目保持不变。各中间件用 set 可能覆盖先前的 vary 值。",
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
    "question": "调用 res.send() 后 res.headersSent 报告什么？",
    "options": [
      "客户端读正文前为 false",
      "改为报告 Content-Length",
      "流式响应时保持 undefined",
      "响应头写入套接字后为 true"
    ],
    "correctIndex": 3,
    "explanation": "头块刷新时 headersSent 变 true。错误处理函数查它决定还能否改状态，还是只能关闭。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "error-handling"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "res.redirect(\"back\") 重定向到哪里？",
    "options": [
      "Referer URL（若有），否则回退路径 /",
      "app 中注册的前一路由",
      "去掉查询字符串的请求路径",
      "总是 /login"
    ],
    "correctIndex": 0,
    "explanation": "特殊 back 目标通过 Referer 头解析。无 referer 时 Express 回退到 /，除非第二参数给出其他回退。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "res.sendStatus(404) 发送什么正文？",
    "options": [
      "空正文",
      "状态原因短语 Not Found 的纯文本",
      "JSON 错误对象",
      "与 res.json 相同的正文"
    ],
    "correctIndex": 1,
    "explanation": "sendStatus 设置状态码并发送标准原因短语作正文。404 时文本为 Not Found，内容类型为 text。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  }
,
  {
    "id": 551,
    "type": "theoretical",
    "question": "一个 Router 实例用 app.use 同时挂在 /a 和 /b 时发生什么？",
    "options": [
      "第二次挂载抛重复 router 错误",
      "只有第一个前缀有效；第二个被忽略",
      "两个前缀都分发进同一 router 及其路由",
      "router 按每次挂载复制，状态独立"
    ],
    "correctIndex": 2,
    "explanation": "挂载不克隆 router；app.use 只是在每个前缀把它注册为中间件。任一前缀的请求都进入同一共享路由栈。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "挂载的 router 找不到匹配路由时，之后继续什么？",
    "options": [
      "Express 立即返回 404",
      "第一个 router 路由把它当兜底处理",
      "错误传给错误中间件",
      "控制穿过到挂载点之后注册的 app 层"
    ],
    "correctIndex": 3,
    "explanation": "router 是中间件：未匹配请求调其对外的 next() 并恢复 app 栈。挂载之后的层仍可回答或产生最终 404。",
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
    "question": "router.route(\"/users\") 如何组织多个动词？",
    "options": [
      "创建单个 route 对象，可在其上链式 get、post 等动词",
      "把所有动词合并为单个处理函数",
      "每动词需要一个 router",
      "把 router 变成 app"
    ],
    "correctIndex": 0,
    "explanation": "route() 返回该路径的 Route，其上的动词方法为同一模式注册处理函数。这让一个路径定义与全部方法处理函数放在一起。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "无选项调用 express.Router() 时默认什么？",
    "options": [
      "caseSensitive true、strict true、mergeParams true",
      "caseSensitive false、strict false、mergeParams false",
      "全部选项从挂载 app 动态继承",
      "挂载后才应用选项默认"
    ],
    "correctIndex": 1,
    "explanation": "裸 Router 大小写不敏感、尾随斜杠不 strict、也不合并父 params。每项行为须通过 options 显式开启。",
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
    "question": "用 router.param(\"id\", fn) 注册的 callback 在哪里触发？",
    "options": [
      "app 中每条含 :id 的路由",
      "挂载时，每次注册一次",
      "仅本 router 内路径含 :id 的路由之前",
      "仅处理函数调 next(\"route\") 时"
    ],
    "correctIndex": 2,
    "explanation": "param callback 限定于注册它的 router 及其使用该参数的路由。别处 app 路由从不触发该 router callback。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "router 无自身设置时，router 处理函数如何访问 application 设置？",
    "options": [
      "像 app.get 一样通过 router.get(name)",
      "router 内无法访问设置",
      "通过全局 Express 设置对象",
      "通过 req.app.get(name)，即挂载该 router 的 app"
    ],
    "correctIndex": 3,
    "explanation": "请求携带挂载 application 的引用为 req.app。router 处理函数从那里读设置，让配置集中在 app 上。",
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
    "question": "大应用中为何按资源拆分路由为独立 Router 实例？",
    "options": [
      "每模块在单一挂载前缀后拥有其路径、中间件和 param callback",
      "router 限制每文件路由数上限",
      "app 根本不能直接注册路由",
      "独立 router 绕过中间件链"
    ],
    "correctIndex": 0,
    "explanation": "每资源的 router 把功能局部化在如 /users 的前缀后。app 挂载时其中间件和 param 逻辑随模块一起。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "router 内 router.all(\"/ping\", fn) 匹配什么？",
    "options": [
      "首次请求后仅 GET 后续",
      "该 router 内该路径的任意 HTTP 方法",
      "/ping 以下全部路径",
      "仅无已注册动词处理函数的方法"
    ],
    "correctIndex": 1,
    "explanation": "all 为该路径每动词注册处理函数，限定于进入本 router 的请求。健康检查等与方法无关端点用它。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "router 路由调 next(err)，且 router 无错误中间件。错误去哪？",
    "options": [
      "被吞掉，router 返回 404",
      "Express 因 router 不能转发错误而崩溃",
      "向外传播到 app 上注册的错误中间件",
      "重试同一路由处理函数"
    ],
    "correctIndex": 2,
    "explanation": "未处理 router 错误经挂载层退出，进入外层 app 错误链。挂载之后 app 级处理函数照常接收。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "error-handling"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "无路径前缀的 app.use(router) 挂载什么？",
    "options": [
      "什么都不挂，因为 router 需要前缀",
      "默认挂在 /router 下",
      "除非启用 mergeParams 否则报错",
      "在根挂载 router，按完整请求路径匹配其路由"
    ],
    "correctIndex": 3,
    "explanation": "省略路径即挂在 /，router 路由看到完整路径。这适合用 router 作整个顶层路由表的 app。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  }
,
  {
    "id": 561,
    "type": "theoretical",
    "question": "多个错误处理中间件如何对同一错误协作？",
    "options": [
      "每个可处理它，或调 next(err) 传给下一错误处理函数",
      "只有最早注册的才运行",
      "它们并行运行并竞答",
      "错误处理函数必须合并为一个"
    ],
    "correctIndex": 0,
    "explanation": "抛错后错误中间件形成自己的链。调 next(err) 的处理函数作委托，让专用处理函数传给最终兜底。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "错误处理中间件在处理错误时自己抛错会怎样？",
    "options": [
      "Express 重跑原始路由处理函数",
      "新错误取代处理并移到下一错误处理函数或默认处理函数",
      "已发响应被收回",
      "进程总立即退出"
    ],
    "correctIndex": 1,
    "explanation": "错误处理函数内的失败在该链位置当新错误。控制推进到下一错误处理函数，内置处理函数为最终兜底。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "应用代码如何控制内置错误处理函数对自定义错误发送的状态？",
    "options": [
      "给错误类命名为 Error404",
      "内置处理函数总发 500",
      "传递前设置 err.status 或 err.statusCode",
      "从 next() 返回状态"
    ],
    "correctIndex": 2,
    "explanation": "Express 查询的最终处理函数读错误对象上的状态数据。附上 status 或 statusCode 可让领域错误产生刻意码（如 403）。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "错误处理函数何时应先记录再响应，而不是只响应？",
    "options": [
      "从不；记错误会永久拖慢响应",
      "仅 err.status 为 404 时",
      "记日志只能在路由处理函数",
      "为诊断记录意外失败，同时客户端仍收到安全答复"
    ],
    "correctIndex": 3,
    "explanation": "响应结束请求，所以错误处理函数是记录上下文的最后可靠位置。先记日志保留诊断且不向客户端泄露内部细节。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "logging"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "兜底 404 中间件相对最终错误中间件应放哪里？",
    "options": [
      "在错误中间件之前，作为调 next 带 404 错误或自行响应的普通中间件",
      "在错误中间件之后，让错误变 404",
      "完全取代错误中间件",
      "路由存在后其位置无关"
    ],
    "correctIndex": 0,
    "explanation": "404 兜底是放在路由之后的普通三参数中间件。它直接响应，或把 404 错误转发给其后的最终错误处理函数。",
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
    "question": "头已发送、又来一错误时内置处理函数做什么？",
    "options": [
      "照样尝试设新状态",
      "委托给默认错误处理，通常不发新响应直接关连接",
      "把第二响应缓冲在第一响应后",
      "把错误转成重定向"
    ],
    "correctIndex": 1,
    "explanation": "头刷新后状态和头不能再改。Express 把这类错误留给最终默认处理，它关套接字而非破坏输出。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "为何在领域错误到达错误处理函数前给它附稳定 code 属性？",
    "options": [
      "code 自动作为 HTTP 头发送",
      "Express 要求 code 才能识别错误",
      "处理函数可可靠按 code 分支，而非解析消息文本",
      "code 让抛出值可被 res.json 序列化"
    ],
    "correctIndex": 2,
    "explanation": "错误消息供人阅读，措辞可能变。机读 code 给错误链稳定切换键，用于把失败映射为响应。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Express 5 中异步错误处理中间件 reject 时发生什么？",
    "options": [
      "错误处理函数按契约同步，故被忽略",
      "原样成为响应正文",
      "原始错误总重发给客户端",
      "像其他异步失败一样向后转发该 reject"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 把 promise 转发普遍应用于异步层。reject 的错误处理函数以新 reject 理由推进错误链。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "调 next(err) 前处理函数如何区分预期客户端错误与意外服务器故障？",
    "options": [
      "按 HTTP 状态范围和 code，而非解析堆栈",
      "预期错误从不进入错误中间件",
      "只有意外错误可带 status",
      "Express 中无法区分"
    ],
    "correctIndex": 0,
    "explanation": "预期失败得刻意 4xx 状态和 code，意外故障变通用 500。在错误上编码意图可让一个处理函数恰当响应。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "发送响应的错误中间件为何不能之后也调 next(err)？",
    "options": [
      "无害且总是被忽略",
      "响应后调 next(err) 会转发给可能尝试写第二响应的后续处理函数",
      "它删除已发响应",
      "next(err) 只在路由运行前合法"
    ],
    "correctIndex": 1,
    "explanation": "处理函数结束响应后带错误推进，会把请求送入剩余错误链。后续处理函数可能在已完成响应上尝试非法写入。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware",
      "response"
    ]
  }
,
  {
    "id": 571,
    "type": "theoretical",
    "question": "static 挂在 /assets 时，GET /assets/style.css 解析到什么文件？",
    "options": [
      "public/assets/style.css，磁盘上保留前缀",
      "app 根 /assets/style.css 作为路由模式",
      "public/style.css，因为查找前去掉挂载前缀",
      "什么都不到；挂载静态只服务挂载路径本身"
    ],
    "correctIndex": 2,
    "explanation": "路径挂载中间件收到去掉前缀的 URL 剩余。serve-static 因此在配置根目录内查 style.css。",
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
    "question": "express.static 的 extensions 选项做什么？",
    "options": [
      "服务时在磁盘上重命名文件",
      "只服务 URL 中已带那些扩展名且存在的文件",
      "给 Content-Disposition 加可下载扩展名",
      "无确切文件匹配时追加所列扩展名，如 /page 服务 page.html"
    ],
    "correctIndex": 3,
    "explanation": "extensions 为无扩展名路径提供兜底后缀。如设为 html，/page 可解析到静态根内 page.html。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "dotfiles: \"ignore\" 与 dotfiles: \"deny\" 有何不同？",
    "options": [
      "ignore 当文件不存在一样穿过，deny 主动以 403 拒绝",
      "ignore 服务文件，deny 在列表隐藏它",
      "deny 穿过而 ignore 以 403 拒绝",
      "两个选项都从磁盘删 dotfile"
    ],
    "correctIndex": 0,
    "explanation": "ignore 让 serve-static 当 dotfile 不存在一样，后续中间件可回答。deny 则直接拒绝请求。",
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
    "question": "express.static 的 setHeaders callback 有何用？",
    "options": [
      "用自定义逻辑完全替换 serve-static",
      "为每个服务文件加或调响应头",
      "路由前设置请求头",
      "按请求配置根目录"
    ],
    "correctIndex": 1,
    "explanation": "setHeaders 逐文件以响应对象运行，应用可加 X-Content-Type-Options 等头，同时保留默认静态处理。",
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
    "question": "etag: false 对 express.static 服务文件有何改变？",
    "options": [
      "完全禁用缓存头",
      "强制用 weak 而非 strong ETag",
      "停止生成 ETag 验证符，条件请求靠其他头或重取",
      "去掉文件扩展名的服务"
    ],
    "correctIndex": 2,
    "explanation": "etag 选项控制静态响应的验证符生成。禁用后即使文件照常服务也无 ETag 头。",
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
    "question": "express.static 回答哪些方法，POST 请求怎样？",
    "options": [
      "所有方法都从磁盘服务",
      "POST 内部转为 GET",
      "静态服务仅 HEAD 可用",
      "只服务 GET 和 HEAD；其他方法穿过"
    ],
    "correctIndex": 3,
    "explanation": "serve-static 把非 GET、非 HEAD 请求向后传，因为静态取回是读操作。栈中后来的 POST 路由仍可处理同路径上传。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "routing"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "maxAge: 0 在静态文件 Cache-Control 中产生什么？",
    "options": [
      "max-age=0，复用前强制再验证",
      "永久可缓存响应",
      "根本无 Cache-Control 头",
      "永不过期的 immutable 响应"
    ],
    "correctIndex": 0,
    "explanation": "maxAge 转为 max-age 指令。零告诉缓存响应已立即陈旧，再次服务前必须再验证。",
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
    "question": "目录请求的 index 选项默认什么？",
    "options": [
      "false，目录总是穿过",
      "index.html，请求目标目录时服务它",
      "目录列表页",
      "目录中字母序首文件"
    ],
    "correctIndex": 1,
    "explanation": "默认 serve-static 在所请求目录内试 index.html。禁用 index 选项则这类请求改为穿过。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "为何路由前注册的静态中间件会遮蔽同路径路由？",
    "options": [
      "同名文件存在时路由被删",
      "无论注册序静态总在路由后运行",
      "文件匹配时静态结束响应，后续路由层从不运行",
      "遮蔽只在 POST 请求发生"
    ],
    "correctIndex": 2,
    "explanation": "中间件按注册序运行，静态立即发匹配文件。文件存在时后声明的同路径路由不可达。",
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
    "question": "静态根应如何表达才不依赖工作目录？",
    "options": [
      "如 public 的裸相对名",
      "如 https 开头的 URL 字符串",
      "相对名总是从 app 文件解析",
      "如 path.join(__dirname, \"public\") 从模块位置构建的绝对路径"
    ],
    "correctIndex": 3,
    "explanation": "相对根相对于 process.cwd() 解析，它随启动目录变化。以源文件锚定路径可让服务处处稳定。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "deployment"
    ]
  }
,
  {
    "id": 581,
    "type": "theoretical",
    "question": "处理函数读取捕获的路由参数时，其 JavaScript 类型是什么？",
    "options": [
      "总是字符串，数值使用需显式转换",
      "捕获文本为数字时是数字",
      "按查询解析器设置解析",
      "片段似标志时为布尔"
    ],
    "correctIndex": 0,
    "explanation": "路径片段以文本到达，所以即使数字样 id，Express 在 req.params 里存字符串。处理函数做数值比较前用 Number 或 parseInt 转换。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "request"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "app.param(\"id\", fn) callback 的签名是什么？",
    "options": [
      "只有 (value)，返回转换后值",
      "(req, res, next, value, name)，捕获值在第四位",
      "(req, res)，无办法继续链",
      "与四响应参数的错误处理中间件相同"
    ],
    "correctIndex": 1,
    "explanation": "param callback 收到请求、响应、next，以及捕获值和参数名。调 next 继续到处理函数，响应则结束请求。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "middleware"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "多个命名参数在一次路由匹配中如何出现？",
    "options": [
      "只保留最后一个捕获参数",
      "按声明序数组，无键",
      "req.params 上各自键，每声明名一个",
      "合并为单个拼接字符串"
    ],
    "correctIndex": 2,
    "explanation": "每命名片段成为自己属性。如 /org/:orgId/book/:bookId 路由产生 orgId 和 bookId 两项。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "可选片段以 /user/{:id} 分组、无 id 匹配时，req.params.id 是什么？",
    "options": [
      "总是空字符串",
      "null，JSON 编码 params 时为 null",
      "字面文本 {undefined}",
      "undefined，因为该片段未参与"
    ],
    "correctIndex": 3,
    "explanation": "未参与的可选片段让参数 undefined，而不是虚构值。处理函数构响应时常用 || 兜底。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "命名通配参数从路径剩余捕获什么？",
    "options": [
      "整个剩余部分（含斜杠），存其名下",
      "最后一个斜杠后的仅最后片段",
      "除非路径以文件扩展名结尾否则什么都不捕获",
      "每片段为单独数字键数组"
    ],
    "correctIndex": 0,
    "explanation": "如 *splat 的通配符把 pathname 剩下全部当一个字符串消费。处理函数需要各片段时自行拆它。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "路由参数与重用同名的查询值（如 /user/7 上的 ?id=9）关系如何？",
    "options": [
      "查询值覆盖同键 params",
      "它们在单独对象：req.params.id 为 7，req.query.id 为 9",
      "Express 把两者合并进 req.params",
      "同名碰撞时查询值被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "params 来自路径模式，query 来自查询字符串，存不同请求属性。碰撞名共存，互不覆盖。",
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
    "question": "param callback 对实体加载路由可起什么作用？",
    "options": [
      "只能记日志，从不影响响应",
      "完全取代路由处理函数",
      "可在处理函数运行前取实体，缺失时以 404 结束",
      "响应发送之后运行"
    ],
    "correctIndex": 2,
    "explanation": "param callback 在匹配处理函数前运行，是按 id 加载实体的天然位置。缺失实体可在那里以 404 拒绝。",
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
    "question": "路径片段内的加号在 req.params 中如何处理？",
    "options": [
      "像查询字符串一样解成空格",
      "作为非法字符拒绝",
      "转为斜杠分隔符",
      "保留字面加号，因为路径解码不同于表单解码"
    ],
    "correctIndex": 3,
    "explanation": "加号为空格是查询和表单编码规则，不是路径规则。pathname 片段中 Express 保留捕获值里的加号。",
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
    "question": "mergeParams 为 false 时，处理函数为何可能收不到父挂载的 req.params？",
    "options": [
      "收不到：无 mergeParams 时子对象只见其自身路由参数",
      "父 params 总泄漏进子 router",
      "mergeParams 只影响查询合并",
      "父 params 只出现在错误处理函数"
    ],
    "correctIndex": 0,
    "explanation": "默认隔离每 router 层：params 是该 router 内匹配路由捕获的。开启 mergeParams 才把父值带进来。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "router"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "param callback 发送响应却不调 next() 会怎样？",
    "options": [
      "处理函数在响应后仍运行",
      "链停止，路由处理函数不执行",
      "Express 下一 tick 无论如何调处理函数",
      "callback 重试直到调 next"
    ],
    "correctIndex": 1,
    "explanation": "param callback 经 next 把关处理函数。在其中结束响应（如缺失实体答 404）会阻止处理函数运行。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "middleware",
      "response"
    ]
  }
,
  {
    "id": 591,
    "type": "theoretical",
    "question": "extended 设置下 Express 默认用哪个查询解析器？",
    "options": [
      "Node querystring，只产生扁平键",
      "手动嵌套的 URLSearchParams",
      "qs 库，把方括号记法解析为嵌套对象和数组",
      "不安装单独解析器则无解析器"
    ],
    "correctIndex": 2,
    "explanation": "默认 extended 模式委托给 qs，所以如 a[b]=1 和 tags[]=x 的键建嵌套结构。simple 模式是基于 querystring 的替代。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "simple 查询解析器设置对方括号键有何改变？",
    "options": [
      "方括号键变为深层嵌套对象",
      "方括号键以 400 拒绝",
      "方括号键只转为数组",
      "方括号键保持字面扁平名如 \"a[b]\""
    ],
    "correctIndex": 3,
    "explanation": "simple 解析用 Node querystring，把整个键当一个扁平名。嵌套行为只属于基于 qs 的 extended 解析器。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "应用如何提供完全自定义查询解析器？",
    "options": [
      "app.set(\"query parser\", fn)，fn 接收原始查询字符串",
      "Express 5 中 app.use(express.query(fn))",
      "在中间件内给 req.query 赋值",
      "根本不支持自定义解析器"
    ],
    "correctIndex": 0,
    "explanation": "query parser 设置接受函数，它接收原始查询字符串并返回公开为 req.query 的对象。这是定制格式的钩子。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "处理函数为何须把查询值当字符串或数组，而非总是字符串？",
    "options": [
      "解析器随机把单值转为数组",
      "重复键把其值收成数组，单键保持字符串",
      "查询值每请求交替类型",
      "数组只在正文解析器运行时出现"
    ],
    "correctIndex": 1,
    "explanation": "同一键出现一次为标量，重复则为数组。防御处理函数假定字符串操作安全前先用 Array.isArray 归一。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "URL 无查询字符串时 req.query 是什么？",
    "options": [
      "undefined",
      "空字符串",
      "空对象 {}",
      "须在使用前防护的 null"
    ],
    "correctIndex": 2,
    "explanation": "Express 总公开解析后查询的对象，? 之后为空时为空对象。处理函数解构它无需存在性检查。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "extended 解析器下 ?tags[]=a&tags[]=b 产生什么形态？",
    "options": [
      "{\"tags[]\":\"b\"} 只保留最后一个值",
      "两个独立键 tags_0 和 tags_1",
      "逗号拼字符串 a,b",
      "{\"tags\":[\"a\",\"b\"]} 按序收集"
    ],
    "correctIndex": 3,
    "explanation": "空方括号是 qs 数组语法。两个值按提交序收进 tags 下，不同于重复普通键读法上也成数组但代码写法不同。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "数字样查询值（如 ?page=2）如何表示？",
    "options": [
      "字符串 \"2\"，直至处理函数转换",
      "自动为数字 2",
      "能干净解析时为布尔",
      "只在 simple 解析器保留原始"
    ],
    "correctIndex": 0,
    "explanation": "查询解析基于文本，从不猜类型。转数字是处理函数职责，这正是松散运算符比较常令新手意外的原因。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "extended 解析器对深度嵌套 ?a[b][c]=1 产生什么？",
    "options": [
      "扁平键 \"a[b][c]\"",
      "{\"a\":{\"b\":{\"c\":\"1\"}}} 嵌套对象",
      "因深度不支持而报错",
      "含字符串 1 的数组"
    ],
    "correctIndex": 1,
    "explanation": "qs 把每对括号解释为再一层嵌套。结果镜像括号结构，字符串值在最深叶子。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "为何信任任意嵌套查询键对 extended 解析器是警示？",
    "options": [
      "嵌套键在处理函数见到前总是压平",
      "qs 把键表达式当代码执行",
      "用户可控方括号键塑对象结构，合并进模型前需白名单",
      "查询键可直接设 HTTP 响应头"
    ],
    "correctIndex": 2,
    "explanation": "方括号记法让客户端决定对象形态。应用应挑已知字段，而非把 req.query 整体合并进对象或数据库过滤器。",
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
    "question": "URL 也有查询字符串时，POST JSON 正文字段会出现在 req.query 吗？",
    "options": [
      "会，正文字段自动合并进 req.query",
      "仅未注册正文解析器时",
      "仅 urlencoded 正文",
      "不会，req.query 只反映 URL 查询串；正文数据在 req.body"
    ],
    "correctIndex": 3,
    "explanation": "请求来源保持分离：查询解析读 ? 之后的 URL，正文解析器读载荷。处理函数按所需数据选属性。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "body-parsers",
      "request"
    ]
  }
,
  {
    "id": 601,
    "type": "theoretical",
    "question": "为何正文解析中间件必须注册在使用 req.body 的路由之前？",
    "options": [
      "中间件按序运行，注册更早的路由在解析器填充正文前就响应",
      "解析器在首路由响应后才激活",
      "Express 重启时懒加载解析器",
      "路由注册时复制 req.body"
    ],
    "correctIndex": 0,
    "explanation": "链按注册序执行，响应路由会停止它。先注册解析器保证处理函数检查前 req.body 已填充。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "正文解析器的 inflate 选项控制什么？",
    "options": [
      "响应是否 gzip",
      "压缩请求正文（如 gzip）解析前是否解压",
      "大正文是否流式写盘",
      "JSON 是否美化打印"
    ],
    "correctIndex": 1,
    "explanation": "inflate 启用时，body-parser 查 Content-Encoding，解析前解压 gzip 或 deflate 载荷。客户端可安全发送压缩正文。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "performance"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "express.json() 的 verify 选项 callback 何时运行？",
    "options": [
      "路由处理函数结束后",
      "仅解析失败时",
      "完整原始正文读完但解析前，接收 buffer",
      "启动时校验选项"
    ],
    "correctIndex": 2,
    "explanation": "verify 在 JSON.parse 运行前接收原始 buffer 和编码。应用用它哈希载荷签名，或抛错早期拒绝正文。",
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
    "question": "正文解析器的 type 选项可用什么形式决定解析什么？",
    "options": [
      "只有确切 application/json 字符串",
      "对正文内容的正则表达式",
      "启用或禁用解析的布尔值",
      "字符串、类型数组，或匹配函数"
    ],
    "correctIndex": 3,
    "explanation": "匹配器可为单一媒体类型、数组中多个类型，或请求函数。该灵活性覆盖供应商 JSON 类型和自定义条件。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "载荷超过限制时正文解析器产生什么错误状态？",
    "options": [
      "413 Payload Too Large，转发错误处理",
      "每超大正文都 400 Bad Request",
      "500，因为限制是服务器故障",
      "无错误；正文被静默截断"
    ],
    "correctIndex": 0,
    "explanation": "超配置限制会以 413 entity-too-large 错误中止解析。错误中间件可把该状态映射为客户端响应。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "error-handling"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "express.json() 收到畸形 JSON 时发生什么？",
    "options": [
      "req.body 留空继续到路由",
      "转发状态 400 语法错误给错误处理",
      "自动修复常见 JSON 错误",
      "自己发 413 响应"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse 失败被包装并以 400 错误向后传。无错误中间件时客户端看到内置错误响应而非路由。",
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
    "question": "多个正文解析器如何共存处理不同内容类型？",
    "options": [
      "只有最早注册解析器运行",
      "类型必须合并进一次解析器调用",
      "每解析器跳过不匹配内容类型，允许后解析器处理其类型",
      "Express 自动按路径路由正文"
    ],
    "correctIndex": 2,
    "explanation": "匹配按 Content-Type，所以不匹配解析器不消费流调 next()。JSON 解析器和文本解析器可共服务一 app。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "express.json() 的 reviver 选项在解析时接收什么？",
    "options": [
      "原始请求流",
      "格式化用响应对象",
      "控制复苏的 HTTP 头",
      "JSON.parse 期间每键值，可转换已解析值"
    ],
    "correctIndex": 3,
    "explanation": "reviver 作为 reviver 函数转发给 JSON.parse。它在对象构建时可转日期字符串、大写字段或丢弃不要的键。",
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
    "question": "默认正文解析器加限制时，什么内存行为保护 app？",
    "options": [
      "解析器在内存缓冲全部匹配正文至限制再解析",
      "正文不缓冲直接流到路由",
      "正文自动存磁盘",
      "内存用量与正文大小无关"
    ],
    "correctIndex": 0,
    "explanation": "内置解析器累积载荷以便解析校验。limit 选项是限定单请求缓冲量的保障。",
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
    "question": "无正文 GET 为何通常无错通过 express.json()？",
    "options": [
      "解析器为下载路由虚构空 JSON 正文",
      "无载荷可读可解析，故不抛语法错误",
      "GET 被解析器以 405 拒绝",
      "解析器只在显式 POST 路由运行"
    ],
    "correctIndex": 1,
    "explanation": "正文解析器在有正文时读请求流。无正文 GET 直接继续链，而非 JSON 解析失败。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json",
      "request"
    ]
  }
,
  {
    "id": 611,
    "type": "theoretical",
    "question": "express.json() 默认 strict 模式下接受哪些顶层 JSON 值？",
    "options": [
      "任何 JSON 值，包括裸数字和字符串",
      "只对象，绝不数组",
      "只对象和数组；原始值被拒绝",
      "只数组，绝不对象"
    ],
    "correctIndex": 2,
    "explanation": "Strict 模式要求对象或数组，防原始顶层载荷。裸数字字符串须用 strict false 退出。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Content-Type application/json; charset=utf-8 是否匹配默认 express.json() 解析器？",
    "options": [
      "不匹配，参数使类型不合",
      "仅供应 reviver 时匹配",
      "仅正文超最小大小时匹配",
      "匹配，匹配忽略 charset 参数"
    ],
    "correctIndex": 3,
    "explanation": "媒体类型匹配比较头的本质，charset 参数不阻解析。带 charset 的典型客户端仍得已解析正文。",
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
    "question": "res.json() 收到循环对象图时会怎样？",
    "options": [
      "JSON.stringify 抛 TypeError，同步处理转发给错误中间件",
      "Express 检测循环并自动打断",
      "循环键被静默丢弃",
      "Express 发以 200 结尾的截断正文"
    ],
    "correctIndex": 0,
    "explanation": "res.json 依赖 JSON.stringify，它无法序列化循环。处理函数内抛的 TypeError 由 Express 错误处理捕获。",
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
    "question": "JSON 解析如何处理单对象重复成员名，如 {\"a\":1,\"a\":2}？",
    "options": [
      "首值胜，后者被忽略",
      "末值胜，符合标准 JSON.parse 语义",
      "重复键错误解析失败",
      "两值在该键下成数组"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse 按序赋成员，重复名覆盖先值。这类载荷处理函数只见最终 2。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "JSON 正文解析器对载荷开头的字节序标记做什么？",
    "options": [
      "以畸形拒绝正文",
      "把 BOM 留作首键一部分",
      "解析前去掉 BOM，JSON 照样解析",
      "把 BOM 转发给路由处理函数"
    ],
    "correctIndex": 2,
    "explanation": "body-parser 在 JSON.parse 前从缓冲文本去掉开头 BOM。带 BOM 保存的文件因此像普通 JSON 一样解析。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "res.json() 与所发值上自定义 toJSON 方法如何交互？",
    "options": [
      "弃 toJSON 用自有可枚举键",
      "toJSON 只对 Date 对象运行",
      "有 toJSON 时 Express 抛错",
      "JSON.stringify 尊 toJSON，序列化其返回值"
    ],
    "correctIndex": 3,
    "explanation": "res.json 委托 JSON.stringify，标准 toJSON 钩子适用。对象因此能像普通 stringify 一样控制线上表示。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "除 strict 顶层规则外，express.json() 如何对待数组？",
    "options": [
      "数组被接受为有效顶层正文",
      "数组像原始值一样被拒绝",
      "数组转成数字键对象",
      "数组改需 urlencoded 解析器"
    ],
    "correctIndex": 0,
    "explanation": "Strict 模式允许两种容器形态。顶层 JSON 数组到 req.body 为真数组，处理函数可直接迭代。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "JSON 载荷首尾空白是否影响解析？",
    "options": [
      "空白使载荷畸形",
      "JSON.parse 容忍周围空白，带边空白载荷正常解析",
      "只容忍尾空白",
      "空白被复制进首字符串值"
    ],
    "correctIndex": 1,
    "explanation": "JSON 文法允许值周围不显著空白。解析器接受带边空白载荷，结果数据不变。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "JSON 解析器媒体类型匹配如何处理 Content-Type 大小写？",
    "options": [
      "大写类型从不匹配解析器",
      "大小写只对供应商后缀重要",
      "媒体类型匹配不分大小写",
      "头值逐字节比较"
    ],
    "correctIndex": 2,
    "explanation": "MIME 本质大小写不敏感，type-is 比较前归一。Application/JSON 因此像小写一样匹配 json 解析器。",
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
    "question": "为何 JSON 正文超大整数会在处理函数丢精度？",
    "options": [
      "Express 对正文所有数字取整",
      "解析器默认把数字存字符串",
      "精度丢失只在响应发生",
      "JSON.parse 把数字转双精度，超安全范围整数丢确切性"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript 数字是 IEEE 双精度，所以 2^53 以上整数不能全确切表示。需大 id 的 API 应以字符串发送。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers",
      "validation"
    ]
  }
,
  {
    "id": 621,
    "type": "theoretical",
    "question": "express.urlencoded() 默认解析哪种 Content-Type？",
    "options": [
      "application/x-www-form-urlencoded",
      "application/json",
      "multipart/form-data",
      "text/plain"
    ],
    "correctIndex": 0,
    "explanation": "urlencoded 解析器匹配编码为名值对的表单提交。其他媒体类型跳过，留给专用解析器处理。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "express.urlencoded() 中 extended: true 把解析委托给什么？",
    "options": [
      "扁平键 Node querystring",
      "qs 库，用方括号启用嵌套对象和数组",
      "按分号拆分的手写循环",
      "JSON 解析器作兜底"
    ],
    "correctIndex": 1,
    "explanation": "扩展模式复用 qs，即 extended 查询解析背后的同一引擎。方括号记法因此从扁平表单字段建嵌套结构。",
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
    "question": "表单超过 express.urlencoded() 的 parameterLimit 时产生什么错误？",
    "options": [
      "参数过多 400 Bad Request",
      "多余参数被静默截断",
      "413 Payload Too Large 转发错误处理",
      "因限制配置失误的 500"
    ],
    "correctIndex": 2,
    "explanation": "超 parameterLimit 以 entity-too-large 风格错误中止解析。错误中间件通常映射为 413，让客户端知道表单被整体拒绝。",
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
    "question": "express.urlencoded() 的 charset 选项决定什么？",
    "options": [
      "Express 回发的响应字符集",
      "解析器接受的内容类型",
      "每字段最大字符数",
      "百分号编码字段字节如何解成字符串"
    ],
    "correctIndex": 3,
    "explanation": "百分号编码字节须用字符集解码。charset 选项设该解码，默认 utf-8 适应现代表单提交。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "urlencoded 表单值中的加号如何解码？",
    "options": [
      "按表单编码规则解为空格",
      "保留字面加号字符",
      "作为非法值拒绝",
      "转成换行"
    ],
    "correctIndex": 0,
    "explanation": "urlencoded 格式把加号留给字段数据中的空格。HTML 表单提交的名称因此带着加号变回空白到达。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "如 flag&x=1 中无等号的裸表单字段得何值？",
    "options": [
      "undefined，键被省略",
      "该键的空字符串值",
      "字面文本 flag",
      "布尔真值标志 true"
    ],
    "correctIndex": 1,
    "explanation": "无等号字段名仍注册，取空字符串。所以存在性检查可行，内容检查见空值。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "extended 解析下索引键如 a[0]=x&a[1]=y 形成何形态？",
    "options": [
      "字面扁平键 a[0]",
      "独立顶层键 0 和 1",
      "a 下数组，按索引序",
      "仅字符串数字键的嵌套对象"
    ],
    "correctIndex": 2,
    "explanation": "qs 把数字括号解释为数组索引。解析正文因此在 a 下公开可按位置迭代的真数组。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "深度方括号表单字段在扩展模式为何是隐患？",
    "options": [
      "方括号迫使响应序列化为 XML",
      "qs 把括号内容当 JavaScript 代码执行",
      "嵌套表单根本不能校验",
      "客户端决定嵌套对象形态，处理函数信任前应白名单字段"
    ],
    "correctIndex": 3,
    "explanation": "扩展解析把攻击者可控键结构变成嵌套对象。安全处理函数抽已知字段，而非把 req.body 整体合并进模型。",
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
    "question": "extended: false 对表单正文改用什么取代 qs？",
    "options": [
      "Node querystring，方括号键作字面扁平名",
      "带表单兜底的 JSON 解析器",
      "手动嵌套的 URLSearchParams",
      "无解析器；extended false 禁用解析"
    ],
    "correctIndex": 0,
    "explanation": "非扩展模式用 querystring 解析，它从不解释括号。字段名原样到达，包括括号。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "仅扁平字段的经典 HTML 表单提交适合哪种解析器选择？",
    "options": [
      "express.json() 加 strict false",
      "express.urlencoded({ extended: false }) 做扁平 querystring 解析",
      "express.raw() 加手动拆分",
      "表单提交不需解析器"
    ],
    "correctIndex": 1,
    "explanation": "经典表单发扁平名值对，querystring 直接处理。扩展模式增加的嵌套能力那些表单不需要。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers",
      "views"
    ]
  }
,
  {
    "id": 631,
    "type": "theoretical",
    "question": "upload.single(\"avatar\") 在请求上填充什么？",
    "options": [
      "req.files 为全部文件数组",
      "req.body.avatar 含文件字节",
      "req.file 为 avatar 字段发的一个文件",
      "按字段名键控对象"
    ],
    "correctIndex": 2,
    "explanation": "single 期待命名字段下恰一个文件并公开为 req.file。其他名下多余文件不在此契约内。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "文件到达时 upload.array(\"photos\", 4) 与 upload.single 有何不同？",
    "options": [
      "存入四个不同字段名",
      "每请求片段建一 req.file",
      "文件直接流到响应",
      "把同字段至多四文件收进 req.files 数组"
    ],
    "correctIndex": 3,
    "explanation": "array 把单字段重复上传收进一列表，上限可选。处理函数迭代 req.files 处理每上传文件。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "upload.fields([{ name: \"avatar\" }, { name: \"cover\", maxCount: 2 }]) 后 req.files 何形态？",
    "options": [
      "按字段名键控对象，每值该字段文件数组",
      "全部文件扁平数组",
      "仅首字段单个 req.file",
      "名为 avatar 和 cover 的 req.body 条目"
    ],
    "correctIndex": 0,
    "explanation": "fields 按声明名分组上传。比如 cover 文件以 req.files.cover 取，不混字段。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "multer upload.none() 有何用？",
    "options": [
      "整条路由禁用 multer",
      "预期无文件时解析 multipart 文本字段",
      "以 400 拒绝每 multipart 请求",
      "处理后删上传文件"
    ],
    "correctIndex": 1,
    "explanation": "none 只对文本字段运行 multipart 解析器，填充 req.body。接受带字段无附件表单的路由用它而非通用解析器。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "diskStorage 的 destination 和 filename callback 控制什么？",
    "options": [
      "下载响应头",
      "multer 所用路由",
      "文件写入目录及每上传生成存储文件名",
      "multipart 边界字符串"
    ],
    "correctIndex": 2,
    "explanation": "diskStorage 把决策推迟给接收请求和文件的 callback。两者共同决定每上传落何处、叫何名。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "deployment"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "multer 中 fileFilter 如何彻底拒绝上传？",
    "options": [
      "路由处理函数返回 false",
      "之后设 req.file 为 null",
      "解析后在路由内抛错",
      "以错误调其 callback，进入错误处理"
    ],
    "correctIndex": 3,
    "explanation": "fileFilter 接收 callback：错误值向前拒绝经 Express 错误中间件，false 静默跳过文件。返回值不驱动决策。",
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
    "question": "错误中间件如何从其他上传失败区分文件大小拒绝？",
    "options": [
      "查 MulterError 上如 LIMIT_FILE_SIZE 的 error.code 值",
      "比较错误消息文本",
      "之后查 req.file.size",
      "不同种错误不可区分"
    ],
    "correctIndex": 0,
    "explanation": "MulterError 每限制种带稳定 code。处理函数按 code 分支（如 LIMIT_FILE_SIZE），而非脆弱消息匹配。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "req.file.mimetype 对上传实际保证什么？",
    "options": [
      "由 multer 从文件字节嗅探",
      "客户端声明的部件类型，可说谎，需独立校验",
      "总等于存储文件扩展名",
      "由 Express 从文件名生成"
    ],
    "correctIndex": 1,
    "explanation": "Multer 复制 multipart 部件头里声明的 mimetype。客户端控制该声明，安全检查须看真实 content。",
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
    "question": "memoryStorage 用于上传的主要运维警示是什么？",
    "options": [
      "文件重启后自动持久",
      "Multer 不能在内存处理图片",
      "整文件在 RAM 缓冲，大小限制至关重要",
      "内存存储跳过 fileFilter callback"
    ],
    "correctIndex": 2,
    "explanation": "内存存储把每文件 buffer 放在进程内存供处理函数消费。无紧大小限制，大上传可耗尽 RAM。",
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
    "question": "multipart 解析器从何得拆表单部件的边界？",
    "options": [
      "名为 boundary 的查询参数",
      "multer 每请求新生成",
      "首文件字段名",
      "请求 Content-Type 头"
    ],
    "correctIndex": 3,
    "explanation": "浏览器把边界令牌放进 multipart Content-Type 头。解析器用它分隔正文流内的字段和文件。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "request",
      "body-parsers"
    ]
  }
,
  {
    "id": 641,
    "type": "theoretical",
    "question": "除正文外，express-validator 链可针对哪些请求位置？",
    "options": [
      "通过 query()、param()、header() 的查询串、路由 params 和头",
      "只有 cookie，因为其他位置已解析",
      "只有响应对象",
      "正文解析器运行后任意位置"
    ],
    "correctIndex": 0,
    "explanation": "链显式选位置：body()、query()、param()、header()、cookie()。可校验路径 id 和查询过滤器。",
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
    "question": "validationResult(req).array() 中每错误对象描述什么？",
    "options": [
      "只有无上下文消息字符串",
      "失败字段路径、其值、位置和消息",
      "处理函数堆栈",
      "完整请求头"
    ],
    "correctIndex": 1,
    "explanation": "收集错误带结构上下文：值来源、失败字段、提交什么、为何失败。客户端可按字段映射消息。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "error-handling"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "express-validator 的 custom() 校验器如何示失败？",
    "options": [
      "自己调 res.status()",
      "设 req.invalid = true",
      "返回 false 或抛错/拒绝带消息",
      "自定义校验器不能让链失败"
    ],
    "correctIndex": 2,
    "explanation": "自定义逻辑经返回值或抛错报告，链转成校验错误。返回 true 接受该值。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "oneOf([chainA, chainB]) 要求请求通过什么条件？",
    "options": [
      "两链都完全通过",
      "恰首链必须存在",
      "任一链都不得运行净化器",
      "至少一备选链通过"
    ],
    "correctIndex": 3,
    "explanation": "oneOf 表达二选一输入要求，如邮箱或电话联系。所有备选失败产生分组校验错误。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "checkSchema(schemaObject) 给 express-validator 用户提供什么？",
    "options": [
      "声明式对象描述字段及其校验器和净化器",
      "从路由生成数据库 schema",
      "自动 HTML 表单渲染",
      "OpenAPI 文档生成"
    ],
    "correctIndex": 0,
    "explanation": "checkSchema 从字段规则纯对象映射建链。适合把整载荷契约留在一声明式结构里可读。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "trim() 与长度校验器的链序为何重要？",
    "options": [
      "校验器总在净化器前，与序无关",
      "步骤从左至右，先 trim 则校验修剪后值",
      "净化器被收集在全部校验后应用",
      "express-validator 序从不重要"
    ],
    "correctIndex": 1,
    "explanation": "链是按声明序执行流水线。trim 放 isLength 前量已清洗字符串，反序量原始的。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "body(\"age\").isInt({ min: 18 }) 如何对待 JSON 或表单来的字符串 \"41\"？",
    "options": [
      "失败，因为 age 须为 JSON 数字",
      "转换并自动存数字",
      "通过，因为整数校验接受范围内的数字字符串",
      "只查真整数，不查字符串"
    ],
    "correctIndex": 2,
    "explanation": "Validator.js 整数检查基于字符串形态，所以 \"41\" 通过范围测试。转数字仍是单独 toInt 净化步骤。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "字段为 undefined 时 optional() 对链其余做什么？",
    "options": [
      "以必缺失败该字段",
      "值替换为空字符串",
      "停止整中间件链",
      "跳过该字段其余校验器和净化器"
    ],
    "correctIndex": 3,
    "explanation": "optional 标记字段可缺失。缺失值绕过后续步骤不产错误，现有值仍被查。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "值失败时校验链会自动响应客户端吗？",
    "options": [
      "不，它们记录错误须处理函数经 validationResult 查看",
      "是，立即发含全部错误 400",
      "仅生产模式",
      "仅有 bail() 时"
    ],
    "correctIndex": 0,
    "explanation": "链是普通中间件，把失败收在请求上。发响应留给应用代码查 validationResult(req) 后。",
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
    "question": "处理函数校验成功后 matchedData(req) 起何作用？",
    "options": [
      "返回整个未过滤请求正文",
      "只返回链覆盖字段，已净化可信任",
      "重跑全部校验器并报告错误",
      "为响应序列化错误"
    ],
    "correctIndex": 1,
    "explanation": "净化器运行后 matchedData 抽声明字段。处理函数可持久化该子集而不接受未校验额外属性。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "security"
    ]
  }
,
  {
    "id": 651,
    "type": "theoretical",
    "question": "从未注册 cookie-parser 中间件时 req.cookies 是什么？",
    "options": [
      "Express 自行解析的空对象",
      "全部 cookie 的原始字符串",
      "undefined，因为 Express 核心不把 Cookie 头解析成对象",
      "默认 app.locals cookie"
    ],
    "correctIndex": 2,
    "explanation": "解析 cookie 是中间件工作，不是 Express 核心行为。无 cookie-parser 时处理函数须自行经 req.get(\"cookie\") 读原始头。",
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
    "question": "未设 path 选项时 res.cookie 给 cookie 什么默认 Path？",
    "options": [
      "仅当前路由路径",
      "无 Path 属性，限于设置页文档",
      "app.locals.path 的值",
      "根路径 /，全站匹配路径发送"
    ],
    "correctIndex": 3,
    "explanation": "Express 默认 cookie path 为 /。浏览器于是跨站请求附该 cookie，而非只在响应路由以下。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "为何 res.clearCookie 须重声明原始 path 选项才能删 cookie？",
    "options": [
      "浏览器按名、路径、域分键 cookie，属性不合建不同 cookie 而非删除",
      "清除完全忽略选项",
      "clearCookie 只在同一路由处理函数有效",
      "Path 为删签名所需"
    ],
    "correctIndex": 0,
    "explanation": "删除本身是针对特定名-路径-域三元组的过期 Set-Cookie。不同 path 错过已存 cookie，让它活着。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "浏览器何时不发 SameSite=Strict cookie？",
    "options": [
      "仅跨站 POST 请求时",
      "跨站请求普遍，包括从另一站顶层导航时",
      "仅 cookie 已签名时",
      "从不；Strict 行为同 Lax 加额外标志"
    ],
    "correctIndex": 1,
    "explanation": "Strict (几乎)一切情境禁跨站发送，所以邮件链接经典首次到访无 cookie 到达。Lax 是允许安全顶层 GET 的变体。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "现代规则下浏览器接受 SameSite=None cookie 须伴什么？",
    "options": [
      "httpOnly 须为 false",
      "签名值",
      "Secure 属性，cookie 只走 HTTPS",
      "Max-Age 不足一小时"
    ],
    "correctIndex": 2,
    "explanation": "None 留给跨站情境如嵌入且要求 Secure。无 Secure 的 None cookie 被当前浏览器直接拒绝。",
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
    "question": "Express 如何解释 maxAge cookie 选项？",
    "options": [
      "以秒，像 Max-Age 头值",
      "绝对 Unix 时间戳",
      "除非也设 expires 否则忽略",
      "以毫秒，转 Expires 日期和 Max-Age 秒数"
    ],
    "correctIndex": 3,
    "explanation": "Express 接受以毫秒计 maxAge，为 Set-Cookie 头派生 Expires 和 Max-Age。因此 60000 意为一分钟而非小时。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "res.cookie 如何处理含空格或分号的 cookie 值？",
    "options": [
      "设置时百分号编码，读取时 cookie-parser 解码回来",
      "原样发送，破坏头解析",
      "以 TypeError 拒绝",
      "自动拆成多个 cookie"
    ],
    "correctIndex": 0,
    "explanation": "Express 为头中安全传输编码值。cookie-parser 反转编码，处理函数见原文本且空格完好。",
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
    "question": "浏览器接受 __Host- 前缀 cookie 须满足什么条件？",
    "options": [
      "签名值和 Lax SameSite",
      "设 Secure、Path=/、无 Domain 属性",
      "httpOnly false 和短 Max-Age",
      "子域作用域 Domain 值"
    ],
    "correctIndex": 1,
    "explanation": "该前缀是浏览器强制契约：仅 HTTPS、精确 origin 主机作用域、该主机处处发送。服务器用它防伪造第一方 cookie。",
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
    "question": "签名 cookie 如何防值篡改？",
    "options": [
      "用密钥加密值",
      "服务端存值",
      "附签名，值变校验失败；值仍可读",
      "哈希 cookie 名"
    ],
    "correctIndex": 2,
    "explanation": "签名加完整性非机密：任何人可读值，但改过副本校验失败。敏感数据仍应服务端 opaque id 后。",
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
    "question": "res.cookie 选项中持久 cookie 与会话 cookie 区别何在？",
    "options": [
      "持久 cookie 总签名",
      "会话 cookie 活在服务器内存",
      "只有 cookie 名决定持久性",
      "Expires 或 Max-Age 超出浏览器关闭为持久；皆无为会话 cookie"
    ],
    "correctIndex": 3,
    "explanation": "无过期属性浏览器在会话结束丢 cookie。设 Max-Age 或 Expires 跨重启延长寿命。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "sessions",
      "response"
    ]
  }
,
  {
    "id": 661,
    "type": "theoretical",
    "question": "res.render(\"users/list\") 如何定位模板文件？",
    "options": [
      "在 views 目录内解析 users/list 并追加引擎扩展名",
      "搜索请求路径片段",
      "向 router 要匹配路由",
      "从 app.locals.views 加载文件"
    ],
    "correctIndex": 0,
    "explanation": "视图名是相对于已配置 views 位置的文件路径。子目录保留，省略时追加已注册引擎扩展名。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "未设默认视图引擎且名称无扩展名时，res.render(\"index\") 产生什么错误？",
    "options": [
      "Express 自动以 JSON 渲染",
      "未指定默认引擎且未提供扩展名",
      "模板引擎 404",
      "启动时进程退出"
    ],
    "correctIndex": 1,
    "explanation": "无扩展名 Express 不能推断引擎，无 view engine 设置又无默认。渲染失败直至供应其一。",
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
    "question": "res.render 第三参数给 callback 时有何变化？",
    "options": [
      "callback 取代模板引擎",
      "在不同线程异步渲染",
      "Express 把渲染 HTML 或错误交给 callback 而非自动发送",
      "数据合并完全跳过"
    ],
    "correctIndex": 2,
    "explanation": "callback 形式是手动模式：调用者收到标记后决定状态、头和发送。省略则恢复 res.render 自动发送。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "views 设置为数组时按何顺序搜目录？",
    "options": [
      "逆注册序",
      "并行查找，新文件胜",
      "只搜最后一个目录",
      "数组顺序，用首个包含该视图的目录"
    ],
    "correctIndex": 3,
    "explanation": "Express 按给定序试每 views 目录，用首先命中者。因此前条目遮蔽后同名模板。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "app"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "为何 res.render 视图名须来自服务端可控代码而非原始用户输入？",
    "options": [
      "名称解析为文件路径，../ 片段可逃出 views 区渲染非意模板",
      "引擎总对用户输入 HTML 转义",
      "Express 解析时拒绝全部用户视图名",
      "渲染用户名称只影响标题"
    ],
    "correctIndex": 0,
    "explanation": "视图名成为 views 目录下文件系统路径。不可信 ../ 输入可指向外面，故需白名单模板名。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "security"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Express 视图设置中谁提供布局和局部模板？",
    "options": [
      "Express 核心自动合并布局文件",
      "模板引擎语法如 extends 和 include 从模板组合它们",
      "app.locals 定义布局文件",
      "router 提供父模板"
    ],
    "correctIndex": 1,
    "explanation": "Express 只查找渲染所名模板。继承和 include 等组合功能属于模板所写引擎语言。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "view engine 设置值以何形式书写？",
    "options": [
      "含包名的完整模块路径",
      "含扩展名的文件名",
      "无前导点扩展名，如 pug",
      "引擎文档 URL"
    ],
    "correctIndex": 2,
    "explanation": "设置只存 Express 应追加匹配的扩展名。它用该字符串为无扩展名视图找或加载引擎。",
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
    "question": "成功 res.render 响应带什么 Content-Type？",
    "options": [
      "无论模板输出总 application/json",
      "无内容类型，留客户端嗅探",
      "模板文件扩展名作类型",
      "标记前写的 text/html; charset=utf-8"
    ],
    "correctIndex": 3,
    "explanation": "渲染视图是 HTML 文档，Express 默认响应类型 text/html 及 utf-8。处理函数覆盖它须刻意为之。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "相对路径设 views 目录时与进程工作目录关系如何？",
    "options": [
      "相对值像其他相对路径一样相对于 process.cwd() 解析",
      "自动相对于 app 入口文件解析",
      "相对于首路由文件解析",
      "相对 views 设置被拒绝"
    ],
    "correctIndex": 0,
    "explanation": "Express 相对文件系统设置锚定当前工作目录。部署因此偏好绝对 join 避 cwd 惊喜。",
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
    "question": "渲染视图对任何 locals 层都不存在的值做什么？",
    "options": [
      "Express 自动注入请求和响应对象",
      "undefined 变量按引擎不同而为错误或空输出，非 Express 供应",
      "缺失值默认为路由参数",
      "Express 从查询参数读它们"
    ],
    "correctIndex": 1,
    "explanation": "Express 传合并 locals，不虚构其他。缺名是报错还是打印空白由模板引擎语义决定。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "locals",
      "template-engines"
    ]
  }
,
  {
    "id": 671,
    "type": "theoretical",
    "question": "Express 看模板引擎模块什么属性用作其渲染函数？",
    "options": [
      "renderFile",
      "engine",
      "__express",
      "compile"
    ],
    "correctIndex": 2,
    "explanation": "引擎模块公开以 __express 为文件渲染函数。Express 渲染其扩展名文件时以路径、选项、callback 调该属性。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "传给自定义引擎函数的第一参数是什么？",
    "options": [
      "模板源字符串",
      "请求对象",
      "响应对象",
      "已解析模板的绝对文件路径"
    ],
    "correctIndex": 3,
    "explanation": "Express 交给引擎文件系统路径而非内容。引擎自行读编译文件，再以输出调 callback。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "自定义引擎如何经 callback 报告成功渲染？",
    "options": [
      "渲染完调 callback(null, html)",
      "同步返回 HTML 字符串",
      "直接写 res",
      "设 options.output"
    ],
    "correctIndex": 0,
    "explanation": "callback 契约是 (err, renderedString)。引擎在需要时异步调它，Express 据此发送或转发结果。",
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
    "question": "pug 包已装但未注册引擎时，渲染 .pug 文件发生什么？",
    "options": [
      "Express 失败直至调 app.engine",
      "Express require 以扩展名命名的模块并用其 __express",
      "Express 回落纯文本渲染",
      "Express 自动从 npm 下载引擎"
    ],
    "correctIndex": 1,
    "explanation": "未注册扩展以扩展名为名 require 包解析。已装引擎如 pug 或 ejs 无需显式注册即可工作。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "res.render 时模板文件名的哪部分选引擎？",
    "options": [
      "views 目录名",
      "渲染它的路由",
      "文件扩展名，回落默认视图引擎",
      "首 locals 键"
    ],
    "correctIndex": 2,
    "explanation": "引擎查找按键已解析文件扩展名。视图名中显式扩展名覆盖默认引擎设置。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Express 在引擎 options 参数内额外给引擎什么数据？",
    "options": [
      "只有模板 locals",
      "请求 HTTP 头",
      "完整中间件栈",
      "含 views 和 view engine 的设置，加 cache 和 _locals 信息"
    ],
    "correctIndex": 3,
    "explanation": "Express 调引擎前以 app 设置和渲染元数据增补 options。引擎可尊 settings.cache 决定已编译模板复用。",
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
    "question": "consolidate.js 库为 Express 模板引擎解决什么问题？",
    "options": [
      "把多引擎包在统一 __express 风格接口后",
      "取代 Express router",
      "把路由编译成模板",
      "服务静态 views 目录"
    ],
    "correctIndex": 0,
    "explanation": "不同引擎公开不同 API。Consolidate 归一它们，让 app.engine 经统一契约注册任何支持引擎。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "做异步文件读取的引擎须如何完成工作？",
    "options": [
      "返回 promise，各版本 Express 都 await",
      "读取完恰调一次 callback",
      "写 stdout 供 Express 捕获",
      "在请求上调 next()"
    ],
    "correctIndex": 1,
    "explanation": "引擎契约基于 callback。异步工作完成时引擎调一次 callback，带错误或渲染字符串。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "async-handlers"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "生产环境 Express 如何向引擎示模板缓存期望？",
    "options": [
      "响应上特殊环境头",
      "从不告知引擎缓存",
      "视图缓存启用时经引擎 options 的 cache 标志",
      "仅在 options 内设 NODE_ENV"
    ],
    "correctIndex": 2,
    "explanation": "视图缓存开启时 Express 在 options 传该事实，引擎可复用已编译模板。远程开发通常关该标志。",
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
    "question": "普通 res.render 调用中传给引擎 callback 的错误落到哪？",
    "options": [
      "被打印，渲染以空 HTML 继续",
      "成为状态 200 响应正文",
      "模板部分渲染时被吞",
      "转发错误处理而非发送响应"
    ],
    "correctIndex": 3,
    "explanation": "引擎 callback 错误中止渲染流入 Express 错误处理。客户端因此收到错误响应而非部分标记。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views",
      "error-handling"
    ]
  }
,
  {
    "id": 681,
    "type": "theoretical",
    "question": "res.locals 上存值的生命周期是什么？",
    "options": [
      "单个请求-响应周期，然后丢弃",
      "进程生命周期，全访客共享",
      "直至服务器重启",
      "自动存浏览器 cookie"
    ],
    "correctIndex": 0,
    "explanation": "每响应为其渲染周期得新鲜 locals 对象。一访客值从不泄漏进另一访客请求。",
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
    "question": "请求处理函数改 app.locals 为何有风险？",
    "options": [
      "app.locals 启动后冻结",
      "app.locals 全进程共享，一请求改影响后续每请求",
      "严格模式改动抛错",
      "app.locals 只接受字符串"
    ],
    "correctIndex": 1,
    "explanation": "Application locals 活在长寿 app 对象。把每请求数据写到那里会在并发用户间竞态并污染后续渲染。",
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
    "question": "同键存在于 app.locals、res.locals 和渲染选项时模板中何值胜？",
    "options": [
      "app.locals，作为最旧值",
      "res.locals 总胜渲染选项",
      "渲染调用选项，最后覆盖其他层",
      "全层对象序首插入键"
    ],
    "correctIndex": 2,
    "explanation": "Express 合并 app locals，再 response locals，再显式渲染选项。后层覆盖重复键先层。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "如何与每视图共享模板助手函数？",
    "options": [
      "助手须每模板内联",
      "Express 只逐路由经 res.locals 公开助手",
      "助手注册在 router 栈",
      "把函数附到 app.locals"
    ],
    "correctIndex": 3,
    "explanation": "Locals 是普通值，包括函数。把格式化函数放 app.locals 可让其在 app 生命周期全模板可调。",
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
    "question": "认证中间件后何模式给全模板供当前用户？",
    "options": [
      "中间件在路由前设 res.locals.currentUser",
      "登录时存用户进 app.locals",
      "经查询字符串传 locals",
      "模板内读 session"
    ],
    "correctIndex": 0,
    "explanation": "认证中间件可每请求把用户复制到 res.locals 一次。此后每次渲染见 currentUser，无需逐处理函数管道。",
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
    "question": "服务器开始处理请求后改 app.locals 会怎样？",
    "options": [
      "后续渲染不受影响，locals 启动快照",
      "因每合并同一对象，后续渲染见新值",
      "改动须重启注册",
      "listen 后 app.locals 只读"
    ],
    "correctIndex": 1,
    "explanation": "Express 每渲染合并时读活 app.locals 对象。改动因此无须重启在后续请求生效。",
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
    "question": "res.locals 值会出现在普通 res.send(\"text\") 响应何处吗？",
    "options": [
      "会，Express 追加 locals 诊断",
      "仅文本匹配视图名时",
      "不会，locals 只供模板渲染合并",
      "Locals 也序列化进 JSON 响应"
    ],
    "correctIndex": 2,
    "explanation": "Locals 存在于渲染管道。发字面字符串完全绕过模板，已存 locals 对该正文无作用。",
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
    "question": "一次性页面标题由一处理函数传，哪 locals 层合适？",
    "options": [
      "app.locals.title，逐处理改",
      "app 上 res.render 设置",
      "名为 title 的查询参数",
      "该次 res.render 调用 options 参数"
    ],
    "correctIndex": 3,
    "explanation": "渲染选项限定单模板调用且优先级胜。它们是该页渲染独有值的正确载体。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "子应用经父应用渲染时 Express 如何合 app.locals？",
    "options": [
      "渲染 app locals 参与其视图合并默认",
      "子应用 locals 全取代含设置父 locals",
      "子应用内不可得父 locals",
      "Locals 只在首请求合并"
    ],
    "correctIndex": 0,
    "explanation": "渲染合并执行渲染应用的 locals。子应用供自身默认，父层仍可对齐请求域值。",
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
    "question": "中间件把 res.locals 赋为如字符串非对象会怎样？",
    "options": [
      "Express 自动转对象",
      "合并期待对象，模板可能失败或异常",
      "赋值被静默忽略",
      "它成全请求 app.locals"
    ],
    "correctIndex": 1,
    "explanation": "res.locals 建为其属性成为模板变量的对象。整体替换它破坏 Express 依赖的属性契约。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "middleware",
      "views"
    ]
  }
,
  {
    "id": 691,
    "type": "theoretical",
    "question": "哈希静态文件名为何与超长缓存寿命相配？",
    "options": [
      "哈希比普通名压缩更好",
      "哈希文件绕过静态中间件",
      "内容变化产生新文件名，旧名缓存副本对新部署永不陈旧",
      "只有哈希文件可带 ETag"
    ],
    "correctIndex": 2,
    "explanation": "指纹让 URL 恰在内容变化时变。缓存可留资产一年，部署后不发过时字节。",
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
    "question": "传给 express.static 的 maxAge 选项与 Cache-Control 头关系如何？",
    "options": [
      "原样以秒发出",
      "只设 Expires 头日期",
      "非零时禁用缓存",
      "毫秒入，max-age 以秒出"
    ],
    "correctIndex": 3,
    "explanation": "serve-static 为 JavaScript 方便接受以毫秒计 maxAge。发出的 Cache-Control max-age 指令转成整秒。",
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
    "question": "ETag 和 Last-Modified 验证符对重复静态资产请求有何好处？",
    "options": [
      "缓存副本仍当前时廉价 304，避重下载",
      "自动压缩文件",
      "服务端渲染资产",
      "浏览器永久存储"
    ],
    "correctIndex": 0,
    "explanation": "验证符让缓存问副本是否新鲜。验证符匹配得无正文 304，省传输仍查新鲜度。",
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
    "question": "未哈希样式表名用一年 Cache-Control 有何风险？",
    "options": [
      "浏览器拒绝超一天寿命",
      "部署后 URL 不变用户留陈旧缓存样式表",
      "服务器无法再记命中",
      "Express 一年后删文件"
    ],
    "correctIndex": 1,
    "explanation": "长寿命信任 URL 版本化。无指纹时部署不能迫客户端及时重取变化文件。",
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
    "question": "public 与 private 资产缓存指令为何应不同？",
    "options": [
      "私有资产不能压缩",
      "CDN 只缓存私有响应",
      "共享缓存可为众人存 public 响应，用户专属资产需 private 或 no-store",
      "公共资产必须总指纹"
    ],
    "correctIndex": 2,
    "explanation": "Cache-Control 可见性告知中间方能存什么。把个性化资产标 public 经共享缓存有泄一用户资产给另一用户风险。",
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
    "question": "Cache-Control: no-cache 实际允许缓存做什么？",
    "options": [
      "从不存任何东西",
      "仅跳过存图片",
      "永久发陈旧副本",
      "存响应但复用前再验证"
    ],
    "correctIndex": 3,
    "explanation": "no-cache 是再验证指令，不同于禁存的 no-store。已存副本经源站新鲜检查成功后仍可用。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Accept-Encoding: gzip 时 express.static 是否自动协商预压缩 .gz 兄弟？",
    "options": [
      "否，静态照原样发文件；压缩需其他处理",
      "是，存在时发 filename.gz",
      "仅 .js 文件",
      "仅设 maxAge 时"
    ],
    "correctIndex": 0,
    "explanation": "serve-static 无内容编码变体协商。预压缩兄弟须 compression 中间件或 Express 前 CDN 规则。",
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
    "question": "静态文件响应给媒体寻址客户端提供何能力？",
    "options": [
      "仅整文件 GET 下载",
      "Range 请求支持，206 返回部分内容",
      "即时服务端转码",
      "每文件自动分块流"
    ],
    "correctIndex": 1,
    "explanation": "底层发送方尊 Range 头，以 Content-Range 返回字节范围。媒体播放器用它寻址，不必下整文件。",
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
    "question": "为何把秘密和源文件放静态根目录外？",
    "options": [
      "静态根文件多时慢",
      "Express 上传静态根到 npm 仓库",
      "放在那里的东西可经 URL 猜测从互联网下载",
      "秘密拖慢资产压缩"
    ],
    "correctIndex": 2,
    "explanation": "静态根是发布边界，内容原样服务。配置和源码树应别处，永不 web 可达。",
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
    "question": "如 /app.css?v=2 查询串缓存破坏与哈希文件名相比如何？",
    "options": [
      "相同可互换",
      "全缓存忽略查询破坏",
      "哈希文件不能长缓存",
      "两者内容变化改 URL，但哈希名在路径本身传内容身份"
    ],
    "correctIndex": 3,
    "explanation": "任一招都版本化 URL，但指纹把名绑字节本身，且能穿过去除查询串的代理。两者都旨在部署淘汰陈旧缓存副本。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "deployment"
    ]
  }
,
  {
    "id": 701,
    "type": "theoretical",
    "question": "Express API 中认证与授权有何区别？",
    "options": [
      "认证验证身份；授权决定该身份能做什么",
      "它们只是不同拼写的同义词",
      "授权验证密码，认证分配角色",
      "两者都不属中间件"
    ],
    "correctIndex": 0,
    "explanation": "认证回答你是谁，缺失时产生如 401 状态。授权回答该身份能否行动，无权限时产生 403。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "为何 bcrypt 或 argon2 等自适应密码哈希优于 SHA-256 等快哈希？",
    "options": [
      "快哈希更长难存",
      "自适应哈希可故意做贵，库泄后拖慢离线猜测",
      "它们可逆加密以便恢复密码",
      "它们完全免除盐的需要"
    ],
    "correctIndex": 1,
    "explanation": "密码哈希成本可调，让每猜昂贵。快通用哈希让攻击者对盗库每秒测十亿候选。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "密码为何绝不能明文或可逆加密存储？",
    "options": [
      "明文对数据库太长",
      "加密储存密码违法",
      "数据库泄漏直接暴露每凭据，可立即接管账户",
      "明文密码破坏 session"
    ],
    "correctIndex": 2,
    "explanation": "泄漏不得交攻击者可用密码。单向自适应哈希意味着泄漏库只得昂贵猜测工作而非即时登录。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "密码验证例程为何避秘密的早退出字符串比较？",
    "options": [
      "早退出 JavaScript 里可测较慢",
      "字符串比较改哈希值",
      "早退出毁已存哈希",
      "短路时序可泄秘密匹配多少，故比较用恒时操作"
    ],
    "correctIndex": 3,
    "explanation": "逐字符时差可多试测量。恒时比较和库 compare 函数封该 side 通道。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "bcrypt 哈希登录验证时供密码发生什么？",
    "options": [
      "用已存盐参数哈希后与已存哈希比较",
      "解密后作文本比较",
      "存 session 供后续查",
      "发数据库做相等匹配"
    ],
    "correctIndex": 0,
    "explanation": "验证用已存哈希内嵌参数重算候选哈希。哈希相等证明知道密码，从不揭示它。",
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
    "question": "凭据缺失或无效时路由守卫中间件应做什么？",
    "options": [
      "调 next() 让处理函数决定",
      "保护处理函数运行前以 401 结束响应",
      "每 API 客户端重定向登录页",
      "设 cookie 并继续"
    ],
    "correctIndex": 1,
    "explanation": "守卫短路未认证请求，保护代码从不执行。API 回答 401，浏览器 app 可改重定向，但处理函数仍不得运行。",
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
    "question": "访问令牌旁配独立刷新机制为何通常短命？",
    "options": [
      "短令牌传输更小",
      "刷新令牌从不需存储",
      "折损窗口缩小；盗访问速过期，刷新受控续期",
      "过期免除授权查"
    ],
    "correctIndex": 2,
    "explanation": "Bearer 令牌过期前像密码一样。短访问寿命限泄漏滥用，刷新流让合法用户静默续期。",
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
    "question": "正确密码后第二因素登录流增加什么？",
    "options": [
      "同字段存的第二密码",
      "自动角色提升",
      "session cookie 加密",
      "独立证明如验证器 app 码，单盗密码不够"
    ],
    "correctIndex": 3,
    "explanation": "多因素认证结合知识与持有物或自身特征。破一因素攻击者仍被第二查挡住。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "OAuth 或 OpenID Connect 登录中身份实际在哪验证？",
    "options": [
      "外部身份提供者，app 信任其令牌或 callback",
      "Express app 比本地密码",
      "仅浏览器 cookie 无查",
      "静态文件服务"
    ],
    "correctIndex": 0,
    "explanation": "委托登录把凭据处理外包提供者。Express 收已认证断言并映射本地用户或 session。",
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
    "question": "两用户同密码为何 bcrypt 已存哈希不同？",
    "options": [
      "哈希自动包含用户名",
      "Bcrypt 每哈希含唯一随机盐，同密码输出也不同",
      "Bcrypt 输出加时间戳",
      "输出由 Express session 随机化"
    ],
    "correctIndex": 1,
    "explanation": "每密码盐破彩虹表并隐藏跨账户密码重用。两用户同密码已存无关哈希。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  }
,
  {
    "id": 711,
    "type": "theoretical",
    "question": "passport.initialize() 给 Express 请求管道增加什么？",
    "options": [
      "解析 session 的 cookie",
      "自动注册全部策略",
      "在请求安装 req.login 和 req.logout 等 Passport 方法",
      "开始监听 OAuth callback"
    ],
    "correctIndex": 2,
    "explanation": "initialize 附 Passport 请求助手和每请求认证状态。策略执行和 session 恢复是其上另建中间件步骤。",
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
    "question": "登录后 passport.session() 每请求做什么？",
    "options": [
      "每回重验密码",
      "刷新策略访问令牌",
      "再序列化用户存储",
      "从 session 存的序列化 id 恢复 req.user"
    ],
    "correctIndex": 3,
    "explanation": "登录把紧凑用户 id 存 session。session() 中间件经已注册反序列化器把该 id 换回完整 req.user。",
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
    "question": "Passport 策略封装什么？",
    "options": [
      "一种认证机制如本地密码或 OAuth 令牌",
      "Express 路由和视图渲染",
      "Session cookie 签名",
      "静态文件服务"
    ],
    "correctIndex": 0,
    "explanation": "每策略知如何抽凭据并为单方案验证。Passport 在 authenticate() 后统一编排策略。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "密码登录时 passport.serializeUser 何时运行？",
    "options": [
      "每传入请求时",
      "登录时选存 session 的值",
      "仅登出时",
      "启动时对全用户"
    ],
    "correctIndex": 1,
    "explanation": "序列化在 session 建立时运行一次。其输出通常用户 id，供后续请求反序列化回 req.user。",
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
    "question": "后续请求 deserializeUser 接收什么？",
    "options": [
      "原始密码",
      "完整 session cookie",
      "此前 session 存的序列化标识符",
      "策略访问令牌"
    ],
    "correctIndex": 2,
    "explanation": "Passport 配两函数：serialize 登录时挑存储键，deserialize 每后续请求把该键解析为用户。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "passport.authenticate(\"local\", { successRedirect, failureRedirect }) 配置什么？",
    "options": [
      "只有 JSON API 响应，从不重定向",
      "登录页静态资产缓存",
      "session 密钥值",
      "本地登录成功失败重定向目的地"
    ],
    "correctIndex": 3,
    "explanation": "选项让中间件自行完成浏览器流：成功一向，失败另一向。API 流通常省略重定向手动处理结果。",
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
    "question": "自定义 authenticate callback 中成功失败信息对象包含什么？",
    "options": [
      "已认证用户或失败细节如 info 消息",
      "只有 HTTP 头",
      "Router 层内部",
      "静态文件元数据"
    ],
    "correctIndex": 0,
    "explanation": "自定义 callback 收到 err、user、info 参数。应用用它们造错误、审计失败或无重定向返回令牌。",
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
    "question": "为何 passport.session() 前未注册 session 中间件就无用？",
    "options": [
      "策略拒绝全局运行",
      "它从 req.session 读登录状态，只有 session 中间件提供",
      "Cookie 解析完全取代 session",
      "Express 生产自动挂 session"
    ],
    "correctIndex": 1,
    "explanation": "Passport 把序列化用户存 session 内。无上游 session 提供 req.session，该状态无处可活。",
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
    "question": "Passport session 流中 req.logout() 做什么？",
    "options": [
      "删用户账户",
      "过期全部静态资产",
      "清除 session 中 Passport 登录状态，通常留 req.user 未设",
      "轮换 app 密钥"
    ],
    "correctIndex": 2,
    "explanation": "登出结束该 session 的已认证关联。底层 session 或可留，但 Passport 不再从它恢复用户。",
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
    "question": "Passport OAuth 策略与本地策略验证时有何不同？",
    "options": [
      "验证已存密码哈希",
      "完全跳过 callback 确认",
      "本地存提供者密码",
      "与提供者交换码或令牌并验返回的 profile 断言"
    ],
    "correctIndex": 3,
    "explanation": "OAuth 策略把凭据证明委托提供者握手。其 verify callback 收 profile 数据而非本地已查密码。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  }
,
  {
    "id": 721,
    "type": "theoretical",
    "question": "express-session 的 resave 为 true 时做什么？",
    "options": [
      "强制每请求把 session 回存，即使未改",
      "每静态资产重发 cookie",
      "每请求重生成 session id",
      "禁用内存 store"
    ],
    "correctIndex": 0,
    "explanation": "resave true 每回重写 session 数据，可防有 TTL 的 store 过期条目。现代 store 通常偏 false 只写变化。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "middleware"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "rolling: true 对 session cookie 过期有何改变？",
    "options": [
      "一请求后删 cookie",
      "每响应重置 cookie maxAge，延长活跃 session",
      "使 session 永久",
      "每日常轮密钥值"
    ],
    "correctIndex": 1,
    "explanation": "Rolling 在用户活跃时以新鲜过期窗口重发 cookie。闲置 session 仍失效，但忙用户不中途被切。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "req.sessionID 公开而 req.session 不公开什么？",
    "options": [
      "序列化 session 数据对象",
      "store 连接细节",
      "本请求当前 session 标识符字符串",
      "登录用户密码哈希"
    ],
    "correctIndex": 2,
    "explanation": "req.session 是数据袋；req.sessionID 是其键。日志调试常把 id 与数据值一起打印。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "request"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "express-session cookie 默认 httpOnly 行为是什么？",
    "options": [
      "httpOnly false，脚本可读 id",
      "httpOnly 在 session cookie 不支持",
      "仅跟 SameSite",
      "默认 httpOnly true，客户端 JavaScript 看不到 session id"
    ],
    "correctIndex": 3,
    "explanation": "Session cookie 默认 HttpOnly，页面脚本不能窃标识符。页面注入脚本运行时限制暴露。",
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
    "question": "改 session 后重定向发送前为何调 req.session.save(callback)？",
    "options": [
      "保证后继请求读前 store 写完",
      "save() 加密 session 数据",
      "save() 用第二密钥签 cookie",
      "任何 res.send session 写前都需要"
    ],
    "correctIndex": 0,
    "explanation": "Store 写异步，改后立即重定向可能与后继请求竞态。显式 save 确定关该缝。",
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
    "question": "express-session 值 \"destroy\" 的 unset 选项控制什么？",
    "options": [
      "静态文件是否删除",
      "session 变空时删数据是否删 store 条目",
      "密钥如何轮换",
      "Cookie 路径作用域"
    ],
    "correctIndex": 1,
    "explanation": "请求代码删属性直至 session 空时，unset 定 store 记录是否直接销毁。另一选择只删已存对象键。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "express-session 密钥如何轮换而不登出众人？",
    "options": [
      "密钥不能安全更改",
      "旧密钥存 cookie",
      "传密钥数组：新 cookie 用首签，旧仍能验",
      "部署时重生成每 session"
    ],
    "correctIndex": 2,
    "explanation": "数组参数验时按序试，签名用当前密钥。该分阶段无失效活 session 轮键。",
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
    "question": "登录时调 req.session.regenerate() 的安全目的何在？",
    "options": [
      "延长 cookie 寿命",
      "自动复制匿名购物车数据",
      "以新 store 签 session",
      "发新鲜 session id，使登录前 fixation id 不能成已认证 session"
    ],
    "correctIndex": 3,
    "explanation": "登录前植已知 session id 的攻击者，在 id 轮换时失去优势。特权变化值得新标识符。",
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
    "question": "服务端 session store TTL 管 cookie 不能管的什么？",
    "options": [
      "已存 session 记录在服务器存活多久",
      "浏览器留 session cookie 多久",
      "TCP keep-alive 超时",
      "静态资产缓存寿命"
    ],
    "correctIndex": 0,
    "explanation": "Store 独立浏览器 cookie 过期记录。长命 cookie 指已过期记录只是新开空 session。",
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
    "question": "HTTPS 终止代理后安全 session cookie 为何似消失？",
    "options": [
      "代理自动去 Secure",
      "除非设 trust proxy，app 以为请求是 HTTP，安全 cookie 与重定向可失常",
      "Session store 拒绝代理 id",
      "Cookie 在代理边界过期"
    ],
    "correctIndex": 1,
    "explanation": "Secure cookie 须知外部方案。无 trust proxy，Express 见明文代理套接字，安全感知逻辑盯错协议。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies",
      "proxy"
    ]
  }
,
  {
    "id": 731,
    "type": "theoretical",
    "question": "CORS 预检时 Access-Control-Allow-Methods 公告什么？",
    "options": [
      "服务器刚用过的方法",
      "按规范只有 GET",
      "源站允许跨源请求使用的 HTTP 方法",
      "浏览器禁用方法"
    ],
    "correctIndex": 2,
    "explanation": "预检响应列许可动词，浏览器据此知 DELETE 或 PUT 能否继续。cors 中间件由其 methods 选项默认派生列表。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "Access-Control-Request-Headers 在预检协商起何作用？",
    "options": [
      "列要公开响应头",
      "载页面来源 origin",
      "为目标设 cookie",
      "浏览器公告拟发送的非简单请求头"
    ],
    "correctIndex": 3,
    "explanation": "发自定义头前浏览器在预检声明它们。服务器以 Access-Control-Allow-Headers 回答接受的。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "cors 中间件为何给响应加 Vary: Origin？",
    "options": [
      "缓存按 Origin 分键响应，永不把一源许可发另一源",
      "压缩 origin 值",
      "在代理挡 Origin 头",
      "使预检重定向"
    ],
    "correctIndex": 0,
    "explanation": "允许 origin 逐请求变化时，共享缓存必须按 Origin 分区。Vary 指令正去做，而非复用一准入给众人。",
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
    "question": "credentials: true 对允许跨源请求增加什么？",
    "options": [
      "自动通配 origin",
      "Access-Control-Allow-Credentials: true，cookie 和 auth 头可公开",
      "Basic auth 提示",
      "更长缓存寿命"
    ],
    "correctIndex": 1,
    "explanation": "带凭据浏览器请求 origin 和 credentials 都需显式许可。配合特定允许 origin，cookie 可随跨源 fetch。",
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
    "question": "cors 的 maxAge 选项控制什么？",
    "options": [
      "Session cookie 寿命",
      "令牌过期",
      "浏览器经 Access-Control-Max-Age 可缓存预检结果多久",
      "静态资产缓存"
    ],
    "correctIndex": 2,
    "explanation": "预检缓存减重复跨源调用往返。maxAge 以秒设该浏览器侧寿命。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "performance"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "cors 如何逐请求做 origin 决策？",
    "options": [
      "只支持静态字符串",
      "决策从查询参数读",
      "逐请求逻辑需独立 app",
      "origin 函数收请求 origin 并经 callback 决定"
    ],
    "correctIndex": 3,
    "explanation": "origin 选项可为检查传入 Origin 等的函数。数据库白名单和子域模式用该钩子。",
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
    "question": "cors 的 optionsSuccessStatus 配置什么？",
    "options": [
      "回答 OPTIONS 预检状态码，默认 204",
      "成功登录路由状态",
      "静态文件成功码",
      "预检后重定向目标"
    ],
    "correctIndex": 0,
    "explanation": "一些遗留客户端误处理 204 预检响应，状态可配。现代默认保留常规 204 No Content。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "CORS 不防什么？",
    "options": [
      "浏览器 JavaScript 读跨源响应",
      "非浏览器客户端用 curl 或服务器直接发请求",
      "公开自定义响应头",
      "带凭据跨源 cookie 使用"
    ],
    "correctIndex": 1,
    "explanation": "CORS 是浏览器读取政策非请求认证。命令行客户端忽略它，授权仍须服务端执行。",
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
    "question": "哪些 origin 选项形式支持匹配超一确切字符串？",
    "options": [
      "只有布尔 true 通配",
      "对象是唯一支持形式",
      "字符串、正则、任一组成的数组、callback 函数",
      "Origin 匹配不可定制"
    ],
    "correctIndex": 2,
    "explanation": "cors 选项接受同决策多形态。正则与数组覆盖子域家族，callback 处理动态白名单。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "cors 的 exposedHeaders 选项解锁浏览器 JavaScript 能读什么？",
    "options": [
      "跨源发请求 cookie",
      "缓存预检答案",
      "完全绕 origin 检查",
      "从 fetch 结果读如 X-Request-Id 自定义响应头"
    ],
    "correctIndex": 3,
    "explanation": "跨源脚本除非公开只见简单响应头。exposedHeaders 把自定义头列白名单可读。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response",
      "request"
    ]
  }
,
  {
    "id": 741,
    "type": "theoretical",
    "question": "Content-Security-Policy 头主要限制什么？",
    "options": [
      "何 origin 和内联形式可在页面加载脚本、样式及其他资源",
      "静态资产文件大小",
      "数据库查询形态",
      "仅 TLS 证书机构"
    ],
    "correctIndex": 0,
    "explanation": "CSP 是交付浏览器资源加载的白名单。紧 script-src 政策即使标记注入发生也钝注入脚本。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "长 max-age 的 Strict-Transport-Security 在首次 HTTPS 访问后完成什么？",
    "options": [
      "加密响应正文",
      "该窗口内告知浏览器只走 HTTPS 到主机",
      "禁用 HTTP/2",
      "自动签 cookie"
    ],
    "correctIndex": 1,
    "explanation": "HSTS 把后续访问钉 TLS，破协议降级把戏。浏览器本地记该政策 max-age 秒。",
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
    "question": "Helmet 框架保护如何防点击劫持？",
    "options": [
      "缩放嵌入 iframe",
      "挡全部 POST 表单",
      "经 X-Frame-Options 或 CSP frame-ancestors 拒绝或同源限制框架",
      "设 cookie HttpOnly"
    ],
    "correctIndex": 2,
    "explanation": "点击劫持把可信页藏欺骗框里。框架政策拒绝框架，除非显式允许。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "X-Content-Type-Options: nosniff 防何攻击形态？",
    "options": [
      "上传 SQL 注入",
      "XSS 窃 cookie",
      "DNS 重绑",
      "浏览器二猜已声明安全类型，把上传内容当脚本执行"
    ],
    "correctIndex": 3,
    "explanation": "无 nosniff 时浏览器可能把上传文本嗅成 HTML 或脚本。该头令其严尊声明类型。",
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
    "question": "Referrer-Policy 在外向导航减少何隐私泄漏？",
    "options": [
      "含敏感路径查询数据的完整 URL 泄给第三方 referrer",
      "响应头公开给代理",
      "请求 cookie 大小",
      "证书透明日志"
    ],
    "correctIndex": 0,
    "explanation": "Referrer 可把令牌和私路径带到目标站。no-referrer 等政策削浏览器披露。",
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
    "question": "Cross-Origin-Opener-Policy: same-origin 对服务页完成什么？",
    "options": [
      "允许任窗口脚本它",
      "切断与跨源文档 window.opener 通信，启用隔离",
      "压缩响应",
      "设 session cookie 作用域"
    ],
    "correctIndex": 1,
    "explanation": "COOP 阻止跨源文档留页面 opener 句柄。与 COEP 配可启用跨源隔离特性。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "Cross-Origin-Embedder-Policy 对跨源子资源要求什么？",
    "options": [
      "明文 HTTP 交付",
      "根本无 cookie",
      "其发 CORP 或 CORS 凭据许可头",
      "只内联渲染"
    ],
    "correctIndex": 2,
    "explanation": "COEP 挡未以 CORP 或 CORS 头显式准入的 no-cors 跨源资源嵌入。它防经构造嵌入数据外泄。",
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
    "question": "Helmet 管的 X-DNS-Prefetch-Control 头管什么？",
    "options": [
      "DNS 记录发布",
      "静态资产过期",
      "Origin 重定向规则",
      "浏览器能否页面链接 DNS 预取，Helmet 默认关"
    ],
    "correctIndex": 3,
    "explanation": "预取可在点击前向解析器泄页面活动。Helmet 可默认整特性关掉。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "为何把头包在一 helmet() 中间件调用后？",
    "options": [
      "经测试包在路由响应前一致设多加固头",
      "一次调用只能设 CSP",
      "Helmet 免除 HTTPS 需要",
      "它取代认证中间件"
    ],
    "correctIndex": 0,
    "explanation": "加固头单个易漏。Helmet 把合理默认一早期层应用，路由继承它。",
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
    "question": "如何禁用或调单个 Helmet 保护？",
    "options": [
      "改 node_modules 默认",
      "通过 helmet 选项对象，如 contentSecurityPolicy: false 或自定义指令",
      "只能环境变量",
      "启用后保护不可改"
    ],
    "correctIndex": 1,
    "explanation": "每保护接受 false 禁用或配置选项对象。应用如此调 CSP 指令和 HSTS 窗口。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "app"
    ]
  }
,
  {
    "id": 751,
    "type": "theoretical",
    "question": "客户端超限后 express-rate-limit 产生什么状态与默认行为？",
    "options": [
      "重定向定价页",
      "静默丢连接带定错误",
      "429 Too Many Requests 且处理函数不运行",
      "负载均衡层 503"
    ],
    "correctIndex": 2,
    "explanation": "超限客户端在保护处理函数执行前收 429。默认消息说明请求过多。",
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
    "question": "express-rate-limit 固定窗口计数器如何重置？",
    "options": [
      "每命中滑动逐请求过期",
      "仅服务器重启时",
      "每响应成功时",
      "该计数器键配置 windowMs 期满时"
    ],
    "correctIndex": 3,
    "explanation": "每键计数器活在时间窗口内，该窗口过完清零。跨界突发可短暂双倍有效额度。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "performance"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "express-rate-limit 的 keyGenerator 选项决定什么？",
    "options": [
      "何值把客户端分入自有计数器，默认 IP",
      "每客户端窗口长",
      "429 响应正文",
      "哪些路由跳限流"
    ],
    "correctIndex": 0,
    "explanation": "默认分桶键为客户端 IP。自定义生成器按用户 id、api key 或组合键实现更公平的每账户限额。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "skipSuccessfulRequests: true 对计数有何改变？",
    "options": [
      "成功响应在处理函数前完全绕限流器",
      "2xx 响应不计入限额",
      "成功客户端得更高限额",
      "失败请求停记日志"
    ],
    "correctIndex": 1,
    "explanation": "此选项开启时只有非成功结果耗配额。登录节流常用计失败，成功登录免费。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "authentication"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "skipFailedRequests: true 对计数有何改变？",
    "options": [
      "错误从不到处理函数",
      "失败客户端从不限流",
      "错误状态响应不耗配额",
      "每错误后计数器重置"
    ],
    "correctIndex": 2,
    "explanation": "镜像选项把失败排除 tally。它适合保护成功操作，服务器错误不应惩客户。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "error-handling"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "standardHeaders: true 给限流响应加什么头？",
    "options": [
      "只有 Retry-After 计时器",
      "Session 过期头",
      "静态缓存指令",
      "RateLimit-Limit、RateLimit-Remaining 和 RateLimit-Reset 风格字段"
    ],
    "correctIndex": 3,
    "explanation": "标准头带内告知客户端预算和重置时序。守规客户端可在触 429 前退避。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "横向扩展部署为何把限流计数器移到共享 store？",
    "options": [
      "每进程计数器把有效限额乘实例数",
      "内存 store 不能计请求",
      "共享 store 压缩响应",
      "Redis 免除限流需要"
    ],
    "correctIndex": 0,
    "explanation": "每进程自有内存计数器独立执行限额。共享 store 让一预算适用于全机队。",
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
    "question": "trust proxy 配置误时为何 IP 限流可被钻？",
    "options": [
      "IP 不能计数",
      "过度信任时伪造 X-Forwarded-For 每请求建新桶",
      "每客户端共一桶",
      "代理剥限流头"
    ],
    "correctIndex": 1,
    "explanation": "信任客户端供转发头让攻击者轮换表面 IP。正确代理信任把桶绑真对端。",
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
    "question": "限流器 custom handler 选项替换什么？",
    "options": [
      "计数引擎",
      "路由注册",
      "默认 429 响应为应用形态输出",
      "窗口计时器"
    ],
    "correctIndex": 2,
    "explanation": "配额用尽时处理函数收到请求。应用用它返回本地化 JSON、审计事件或登录专属消息。",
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
    "question": "现代 express-rate-limit 的 validate 选项防什么？",
    "options": [
      "慢数据库查询",
      "大静态文件",
      "CORS origin 错误",
      "无效选项或不安全 trust-proxy/IPv6 配置等误配"
    ],
    "correctIndex": 3,
    "explanation": "内置校验对静默削弱限流的配置警告或抛错。它在启动时暴露代理和键错误，而非攻击时。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security",
      "proxy"
    ]
  }
,
  {
    "id": 761,
    "type": "theoretical",
    "question": "参数化查询在 Express 处理函数中如何防 SQL 注入？",
    "options": [
      "值与 SQL 文本分开发送，数据库永不当命令解析值",
      "手动转义用户输入引号",
      "加密整查询字符串",
      "只限查询长"
    ],
    "correctIndex": 0,
    "explanation": "占位符在协议层把代码与数据分开。注入载荷因此保持惰性值，而非成 SQL 语法。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "validation"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "为何边界校验与白名单输入类型、范围、长？",
    "options": [
      "校验改善 JSON 格式化",
      "边界防畸形或超大到假定正常形态逻辑",
      "它免除数据库需要",
      "校验器加密敏感字段"
    ],
    "correctIndex": 1,
    "explanation": "处理函数和查询在已知形态喂入时最安全。早期白名单检查把敌意意外转普通 400 响应。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "validation"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "模板引擎如何助防反射和存储型 XSS？",
    "options": [
      "剥全部输出 HTML 标签",
      "沙箱浏览器",
      "自动转义编码文本插入，用户标记在 HTML 情境渲染为惰性字符",
      "签发出的 HTML"
    ],
    "correctIndex": 2,
    "explanation": "情境转义中立插值尖括号引号。攻击者脚本成可见文本而非可执行标记。",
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
    "question": "什么使 cookie 认证状态改变路由成为诱人 CSRF 目标？",
    "options": [
      "Cookie 对全脚本可见",
      "Session 无过期",
      "表单不能发 cookie",
      "浏览器自动附 cookie，伪造跨站 POST 可骑受害者 session"
    ],
    "correctIndex": 3,
    "explanation": "伪造请求携带环境权威，攻击者无需读任何东西。SameSite 属性和 anti-CSRF 令牌打破该自动信任。",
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
    "question": "npm audit 在保持 Express app 安全中起何作用？",
    "options": [
      "报告已安装包已知漏洞以便打补丁",
      "惩大依赖",
      "取代渗透测试",
      "优化包大小"
    ],
    "correctIndex": 0,
    "explanation": "公告库映射版本到已知缺陷。审计把依赖风险变成可执行升级清单，而非静默暴露。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "为何生产错误响应藏堆栈和内部细节？",
    "options": [
      "堆栈对浏览器太长",
      "它们揭示有用文件路径、查询形态和库细节给攻击者",
      "Node 生产自动禁用堆栈",
      "堆栈只经 cookie 泄"
    ],
    "correctIndex": 1,
    "explanation": "详细错误是侦察礼物。生产处理函数服务端记细节，回通用客户端消息。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "error-handling"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "为何生产 Express 站强制 HTTPS 重定向或 HSTS？",
    "options": [
      "HTTPS 使 cookie 不必要",
      "重定向加速静态文件",
      "明文 HTTP 暴露 session 并允凭据降级拦截",
      "HSTS 加密数据库流量"
    ],
    "correctIndex": 2,
    "explanation": "HTTP 首访在任何保护生效前可被拦。重定向加 HSTS 把流量移上 TLS 并保持。",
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
    "question": "请求正文大小限制如何降拒绝服务风险？",
    "options": [
      "压缩大载荷",
      "安全增大超时",
      "禁用慢路由",
      "解析贵正文前封每请求内存和工作"
    ],
    "correctIndex": 3,
    "explanation": "无界正文让单请求耗任意内存 CPU。解析器限制让超大输入快速廉价失败。",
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
    "question": "Express app 最小特权数据库账户原则为何？",
    "options": [
      "app 账户只持查询所需权限，缩小泄漏爆炸半径",
      "一超级用户简化运维",
      "账户应共操作系统用户",
      "特权授予提升查询速度"
    ],
    "correctIndex": 0,
    "explanation": "被攻陷 app 不应能删表或读无关 schema。最小授权把灾变缺陷变受控事故。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "为何上传存可执行 web 根外随机生成名？",
    "options": [
      "随机名压缩更好",
      "攻击者不能猜或覆盖路径，存文件永不作服务器代码执行",
      "生成名按字母排序",
      "multipart 需 Express 随机名"
    ],
    "correctIndex": 1,
    "explanation": "可预测上传路径邀覆盖和直接执行把戏。随机不透明名加非 web 存储中立两者。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "file-upload"
    ]
  }
,
  {
    "id": 771,
    "type": "theoretical",
    "question": "Express 中什么是子应用？",
    "options": [
      "独立 Node 进程",
      "静态文件目录",
      "挂在父 app 内作中间件的 Express application 实例",
      "已编译模板引擎"
    ],
    "correctIndex": 2,
    "explanation": "调两次 express() 建普通 app，可递给 app.use。父然后把匹配请求分发进子 application。",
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
    "question": "已挂载子应用中从未自设值的设置如何解析？",
    "options": [
      "子应用中总是 undefined",
      "子应用创建时按引用复制父设置对象",
      "只有 NODE_ENV 继承",
      "挂载后未设值回落到父 app 设置"
    ],
    "correctIndex": 3,
    "explanation": "挂载把子应用设置查找链到父。子仍可本地覆盖单值而不失父默认。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "子应用挂载时哪个 app 通常调 listen？",
    "options": [
      "父 app，服务分发进子应用的请求",
      "子应用自有端口",
      "两者须同端口 listen",
      "都不；router 自行 listen"
    ],
    "correctIndex": 0,
    "explanation": "挂载使子应用成父服务器内中间件。生产入口在父 listen，让分发向内路由。",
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
    "question": "子应用路由处理函数内 req.app 指什么？",
    "options": [
      "总是最外层父 app",
      "处理当前路由层的子应用",
      "router 实例",
      "子应用内 undefined"
    ],
    "correctIndex": 1,
    "explanation": "Express 把 req.app 指向其层执行的 application。子应用处理函数先读子设置，父兜底。",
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
    "question": "子应用挂载前缀下无匹配子路由的请求会怎样？",
    "options": [
      "子应用立即回自身 404",
      "父从顶重启匹配",
      "穿过挂载到后父层",
      "向父抛错误"
    ],
    "correctIndex": 2,
    "explanation": "子应用行为如中间件，未匹配请求调其对外 next。挂载后注册父层仍可回答。",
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
    "question": "子应用内路由路径与挂载前缀关系如何？",
    "options": [
      "路由须重复全前缀",
      "前缀成为路由参数",
      "子应用路由完全忽略前缀",
      "路由相对于挂载点声明，匹配时去掉前缀"
    ],
    "correctIndex": 3,
    "explanation": "挂载在子应用匹配路由前去前缀。挂在 /admin 的 app 内 /panel 路由服务 /admin/panel。",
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
    "question": "app.use(\"/admin\", adminApp) 对其内渲染时 adminApp.locals 做什么？",
    "options": [
      "子应用 locals 层为其渲染合并，父值作兜底上下文",
      "父 locals 全取代子 locals",
      "子应用禁用 locals",
      "只有首挂载 app 可渲染"
    ],
    "correctIndex": 0,
    "explanation": "每 app 保其 locals 对象，渲染用执行中 app 层。子应用值因此打头，继承设置填缝。",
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
    "question": "子应用挂载前注册的父中间件为何对子应用请求运行？",
    "options": [
      "挂载重排父栈",
      "执行按注册序，早父层在向内分发前运行",
      "子应用重播整父栈",
      "只有错误中间件在挂载前运行"
    ],
    "correctIndex": 1,
    "explanation": "父链线性：早中间件执行调 next，然后挂载层交接。先注册日志或认证因此包子应用流量。",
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
    "question": "一父可否不同前缀挂多个独立子应用？",
    "options": [
      "不能，每父一子应用",
      "只能根前缀",
      "可以，每前缀分发进其子应用",
      "可以，但须共一 router"
    ],
    "correctIndex": 2,
    "explanation": "挂载是普通中间件注册。Admin、shop、blog 子应用可在父不同前缀共存。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "何事件让子应用挂入父时自适应？",
    "options": [
      "listening",
      "route",
      "finish",
      "mount，以父 app 参数发出"
    ],
    "correctIndex": 3,
    "explanation": "mount 事件在 app.use 时以父传入触发一次。子应用用它继承配置或注册父感知行为。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app",
      "mounting"
    ]
  }
,
  {
    "id": 781,
    "type": "theoretical",
    "question": "app.use(\"/api\", fn) 匹配哪些请求路径？",
    "options": [
      "/api 本身及以下任何，不包括 /apix",
      "仅确切路径 /api",
      "含文本 api 的任意路径",
      "仅以 api 结尾路径"
    ],
    "correctIndex": 0,
    "explanation": "挂载匹配尊片段边界。前缀覆盖挂载点及其子树，共享字母的兄弟名排除。",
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
    "question": "路径挂载中间件调 next() 回父后 req.url 怎样？",
    "options": [
      "永远保持去挂载前缀",
      "完整原始路径恢复供后续父层",
      "变为仅挂载路径",
      "Express 丢查询字符串"
    ],
    "correctIndex": 1,
    "explanation": "去前缀限定于挂载层执行。控制向外回时 Express 恢复未去前缀 URL 供父栈剩余。",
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
    "question": "除单字符串外，app.use 还接受何挂载路径形式？",
    "options": [
      "只有字符串，数组无效",
      "返回布尔函数",
      "路径数组与正则表达式",
      "带 path 属性对象"
    ],
    "correctIndex": 2,
    "explanation": "路径参数共享路由路径灵活性：字符串、字符串数组、RegExp 值。每形式按同一分发规则匹配层。",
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
    "question": "无路径的 app.use(fn) 等价于挂何处？",
    "options": [
      "空字符串，什么都不匹配",
      "默认 /index",
      "固定 /all 前缀",
      "根 /，匹配每路径"
    ],
    "correctIndex": 3,
    "explanation": "省略路径默认根挂载。这类中间件见完整未去前缀 URL，每到达请求运行。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "在路径挂错误处理函数如何限定其范围？",
    "options": [
      "只收该挂载前缀下分发时抛的错误",
      "捕获 app 每路由错误",
      "错误处理函数忽略挂载路径",
      "只捕获静态文件错误"
    ],
    "correctIndex": 0,
    "explanation": "错误层像普通层尊挂载路径。子树外错误完全跳过路径挂错误处理函数。",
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
    "question": "挂在 /api 的中间件对恰 /api 请求见何 URL？",
    "options": [
      "空字符串",
      "单斜杠 /，去前缀剩余",
      "/api 不变",
      "路由匹配前 undefined"
    ],
    "correctIndex": 1,
    "explanation": "从精确挂载 URL 去前缀剩下根剩余。内处理函数因此见 url 为 /。",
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
    "question": "挂载路径可捕获如 app.use(\"/org/:id\", router) 的参数吗？",
    "options": [
      "不能，挂载只是字面字符串",
      "只有查询串可在挂载捕获",
      "可以，参数片段捕获值供下游 router 合并 params 时用",
      "挂载参数总抛错"
    ],
    "correctIndex": 2,
    "explanation": "挂载路径是路由模式，命名片段像路由参数捕获。开启 mergeParams 的子 router 可读那些父捕获。",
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
    "question": "默认挂载路径匹配如何对待大小写？",
    "options": [
      "挂载总大小写敏感",
      "大小写只对正则挂载重要",
      "大写挂载从不匹配",
      "除非启用 case sensitive routing 否则大小写不敏感"
    ],
    "correctIndex": 3,
    "explanation": "Express 路由每层默认大小写不敏感匹配。case sensitive routing 设置同样收紧挂载和路由。",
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
    "question": "同一中间件函数可在一 app 两前缀挂载吗？",
    "options": [
      "可以，每挂载为其前缀独立注册它",
      "不能，注册消耗函数",
      "只能 router 包装时",
      "只有子应用可挂两次"
    ],
    "correctIndex": 0,
    "explanation": "app.use 只是追加引用该函数的层。挂两次建两层，为各自子树调它。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "两个重叠挂载何者先见请求由什么决定？",
    "options": [
      "最长前缀胜，与序无关",
      "注册序，受 next() 穿过约束",
      "字母挂载序",
      "匹配间随机分发"
    ],
    "correctIndex": 1,
    "explanation": "层按注册序运行。早宽挂载可拦截或视 next() 传给后窄一。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware",
      "routing"
    ]
  }
,
  {
    "id": 791,
    "type": "theoretical",
    "question": "Express 4 代码须对 async 处理函数 reject 的 promise 做什么？",
    "options": [
      "什么都不做；Express 4 自动转发 reject",
      "从 app.listen 返回 promise",
      "手动捕获传 next(err)，或用 async 包装器",
      "注册为错误中间件"
    ],
    "correctIndex": 2,
    "explanation": "Express 4 不观察处理函数 promise，reject 变未处理。.catch(next) 模式或包装库把它们桥入错误链。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "Express 5 对处理函数和中间件返回的 promise 做何不同？",
    "options": [
      "完全忽略返回 promise",
      "把 reject 转 404 响应",
      "仍要求显式 .catch(next)",
      "自动把 reject 转发错误处理中间件"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 包装层调用并捕获 promise reject。异步代码直接抛或 reject，错误链接管。",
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
    "question": "普通处理函数内同步 throw 跨 Express 4 和 5 行为如何？",
    "options": [
      "两版本都捕获同步 throw 并路由错误中间件",
      "只有 Express 5 捕获",
      "两版都不捕获 throw",
      "两版 throw 都崩进程"
    ],
    "correctIndex": 0,
    "explanation": "两主版本层调用都包 try/catch。同步 throw 到达错误处理函数从不需手动 next(err)。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "Express 5 中 async 错误处理中间件内 reject 去哪？",
    "options": [
      "完全被吞",
      "继续到下一错误处理函数或默认处理函数",
      "回原始路由处理函数",
      "去静态文件层"
    ],
    "correctIndex": 1,
    "explanation": "错误处理函数也是层，其 reject 推进错误链。兜底错误处理函数或 Express 默认结束序列。",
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
    "question": "Express 5 处理函数内即便如此为何 await 包 try/catch？",
    "options": [
      "Express 5 禁处理函数 throw",
      "Catch 使 promise 同步",
      "把预期失败转刻意响应而非通用错误处理",
      "它内联注册错误中间件"
    ],
    "correctIndex": 2,
    "explanation": "自动转发是安全网非响应设计。本地 catch 让预期失败产生精确状态和消息。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Express 4 异步代码中 handlerPromise.catch(next) 完成什么？",
    "options": [
      "静默吞 reject",
      "重试操作一次",
      "把 promise 转 callback API",
      "经 next(err) 把 reject 理由转发错误链"
    ],
    "correctIndex": 3,
    "explanation": "附 catch(next) 是 Express 4 期待的手动桥。reject 理由成为错误处理函数收到参数。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "未捕获 async reject 在 Express 4 app 可做什么？",
    "options": [
      "请求挂起，Node 未处理 reject 默认或可崩",
      "总自动产生干净 500",
      "变 404 响应",
      "只重启失败路由"
    ],
    "correctIndex": 0,
    "explanation": "无人观察 reject promise，该请求无响应逻辑运行。现代 Node 未处理 reject 时也可终止进程。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "处理函数中 async/await throw 与 reject promise 关系何在？",
    "options": [
      "全版本 await 自动把 throw 转 next(err)",
      "async 函数 throw 使返回 promise reject，而非同步抛给调用者",
      "async 函数不能 throw",
      "Throw 变语法错误"
    ],
    "correctIndex": 1,
    "explanation": "async 函数总返回 promise，失败使其 reject 落定。Express 5 观察该 promise；Express 4 需手动 catch 桥。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "Express 5 处理函数内 Promise.all 失败如何浮现？",
    "options": [
      "以部分结果和错误数组 resolve",
      "Express 无论如何等全部 promise 成功",
      "以失败理由 reject，转发错误处理",
      "Promise.all 内失败被忽略"
    ],
    "correctIndex": 2,
    "explanation": "任一成员 reject 时 Promise.all 立即 reject。处理函数内 await 它因此把该理由抛进 Express 5 错误路径。",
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
    "question": "何显式技术在 Express 4 和 5 都适用异步失败？",
    "options": [
      "以 JSON 返回错误对象",
      "设 res.status(500) 不结束响应",
      "抛字符串而非 Error",
      "catch 块中调 next(err)"
    ],
    "correctIndex": 3,
    "explanation": "手动 catch 加 next(err) 是跨版本可移植错误转发。需要失败精确控制时仍用该模式。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  }
,
  {
    "id": 801,
    "type": "theoretical",
    "question": "流式用途中 Express 响应对象是何种 Node stream？",
    "options": [
      "接受 write() 块和 end() 完成的 writable stream",
      "请求数据的 readable stream",
      "仅 duplex socket 包装",
      "既不可读也不可写"
    ],
    "correctIndex": 0,
    "explanation": "Express 响应扩展 Node HTTP 出站消息 writable stream。处理函数可增量写块并以 end() 示完成。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "默认选项 readable 管道进 res 时响应何时结束？",
    "options": [
      "仅处理函数后显式调 end 时",
      "源结束时，因为 pipe 默认目标 end: true",
      "仅首块后",
      "客户端关标签时"
    ],
    "correctIndex": 1,
    "explanation": "默认 pipe 在 readable 完成时结束 writable。常见情况下文件管道因此无须手动 res.end()。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "写任何正文块前 res.flushHeaders() 启用什么？",
    "options": [
      "后块压缩",
      "更快读请求正文",
      "早发送状态和头，SSE 与进度端点所需",
      "无正文结束响应"
    ],
    "correctIndex": 2,
    "explanation": "刷新立即把头块提交套接字。流式端点用它在首数据事件前建立连接。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "流式响应无已知 Content-Length 用何传输编码？",
    "options": [
      "无，禁分块",
      "整正文 Base64 包装",
      "仅 HTTP/2 trailers",
      "分块传输编码，每写一框"
    ],
    "correctIndex": 3,
    "explanation": "未知长 HTTP/1.1 正文以块流直至终止块。客户端透明重组碎片。",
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
    "question": "res.write(chunk) 返回 false 后发送方应等什么？",
    "options": [
      "套接字缓冲恢复的 drain 事件",
      "下一请求",
      "响应永远 finish",
      "恒一秒超时"
    ],
    "correctIndex": 0,
    "explanation": "返回 false 是 writable 侧背压。尊重 drain 在慢客户端下保持生产者内存有界。",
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
    "question": "流式客户端断开时为何毁上游 readable？",
    "options": [
      "发最后一块",
      "省无人读响应的磁盘 CPU 浪费",
      "触发 Express 重试",
      "复用套接字作 keep-alive 正文"
    ],
    "correctIndex": 1,
    "explanation": "某些配置管道不自动在客户端丢失取消源。毁 readable 释放文件句柄并中止徒劳生成工作。",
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
    "question": "Server-Sent Events 生产者每消息写何线上格式？",
    "options": [
      "只有 JSON lines",
      "每消息 HTTP trailers",
      "event/data 字段行以空行终止",
      "Base64 blobs"
    ],
    "correctIndex": 2,
    "explanation": "EventSource 解析如 data: payload 字段行，空行时分发。生产者须每帧以空分隔终止。",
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
    "question": "为何大文件先流而非全读入内存？",
    "options": [
      "流在磁盘总更快",
      "流自动压缩",
      "客户端只能经 stream 收文件",
      "块流过时内存近恒定，不论文件大小"
    ],
    "correctIndex": 3,
    "explanation": "管道把有界块从磁盘移套接字，无需物化文件。这防巨下载耗尽进程内存。",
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
    "question": "res.end() 完成后写响应抛何错误？",
    "options": [
      "writable stream 的 ERR_STREAM_WRITE_AFTER_END",
      "静默追加第二正文",
      "完成路由 404",
      "无；写 end 幂等"
    ],
    "correctIndex": 0,
    "explanation": "已完成 writable 以 stream 错误拒后续写。处理函数防护迟 callback 避免完成后写。",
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
    "question": "Node stream pipeline() 对 Express 响应手动 pipe 改进何在？",
    "options": [
      "发送前全缓冲",
      "传播错误并失败时毁全涉 stream，经其 callback 报告",
      "禁用背压处理",
      "只适用于文件"
    ],
    "correctIndex": 1,
    "explanation": "pipeline 接管传统 pipe 缺的清理语义。任处失败拆链并经 callback 一次浮现。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "error-handling",
      "performance"
    ]
  }
,
  {
    "id": 811,
    "type": "theoretical",
    "question": "数字 trust proxy 设置如 1 表示什么？",
    "options": [
      "信任任意多代理跳",
      "信任 1 端口代理",
      "只信任最近单跳，之后才取转发值",
      "完全禁用转发头"
    ],
    "correctIndex": 2,
    "explanation": "数字计从套接字对端向外信任跳数。1 时 Express 信最近代理，由其转发链位置派生客户端数据。",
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
    "question": "自定义 trust proxy 函数可用何形式？",
    "options": [
      "只接收响应对象",
      "命名一域字符串",
      "不支持自定义逻辑",
      "address 与可选 ip 函数，返回该跳是否可信"
    ],
    "correctIndex": 3,
    "explanation": "函数形式把每跳决策委托应用代码。它接收候选地址，政策只信任特定网络。",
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
    "question": "trust proxy 可接受哪些预定义子网名？",
    "options": [
      "loopback、linklocal、uniquelocal",
      "internal、public、global",
      "localhost、intranet、extranet",
      "Home、office、vpn"
    ],
    "correctIndex": 0,
    "explanation": "Express 懂覆盖环回、链路本地和唯一本地地址的命名范围。代理活在那些私网跨度时方便。",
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
    "question": "Express 直接面向互联网时 trust proxy true 为何不安全？",
    "options": [
      "拖慢转发解析",
      "任客户端可伪造 X-Forwarded-* 头伪装任意 IP、协议或主机",
      "它公开 session 密钥",
      "它全局禁用 secure cookie"
    ],
    "correctIndex": 1,
    "explanation": "全面信任把客户端供头当事实。攻击者利用它在日志、配额和访问检查伪造身份。",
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
    "question": "何情形 X-Forwarded-Proto 决定 req.protocol？",
    "options": [
      "总是，即使无信任设置",
      "仅 websocket 升级时",
      "传递它的跳被 trust proxy 信任时",
      "仅 443 端口套接字"
    ],
    "correctIndex": 2,
    "explanation": "转发 proto 只在可信跳信。TLS 终止可正确报 https，而不向不可信客户端开伪造口。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "可信代理后何转发头供 req.hostname？",
    "options": [
      "X-Forwarded-For",
      "X-Real-IP",
      "Forwarded-Proto",
      "X-Forwarded-Host"
    ],
    "correctIndex": 3,
    "explanation": "host 变体载客户端用的公共权威。可信部署把它们作 hostname 公开，去掉端口。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "req.ips 中链哪端先出现？",
    "options": [
      "最近代理，列表向外走到客户端",
      "原始客户端，总逆序最后",
      "地址字母序",
      "直接套接字对端含或不含由信任规则"
    ],
    "correctIndex": 0,
    "explanation": "proxyaddr 按最近跳向外排转发地址。req.ip 然后挑该设置仍认为可信的首项。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "正确配置 trust proxy 除 req.ip 还启用什么？",
    "options": [
      "仅更快静态服务",
      "反映外部值的 req.protocol、req.secure、req.hostname",
      "自动 CORS 批准",
      "数据库连接池"
    ],
    "correctIndex": 1,
    "explanation": "同一信任决策管转发头家族。正确跳让协议、主机和客户端 IP 都描述外部请求。",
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
    "question": "trust proxy 要有可读东西，反向代理本身必须发什么？",
    "options": [
      "Express 端口号",
      "客户端 session cookie",
      "代理设置的 X-Forwarded-For、X-Forwarded-Proto、X-Forwarded-Host 头",
      "头中 app 密钥"
    ],
    "correctIndex": 2,
    "explanation": "Express 只可信到达数据。代理配置必须附加转发头，否则 app 只见代理对端。",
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
    "question": "可信代理后 req.socket.remoteAddress 行为如何？",
    "options": [
      "像 req.ip 跟随 X-Forwarded-For",
      "代理后变 undefined",
      "等于 Server 头值",
      "始终直接 TCP 对端，通常代理，不论信任"
    ],
    "correctIndex": 3,
    "explanation": "信任设置影响 Express 头解释，非底层套接字。直接连接对端经套接字地址仍可见。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  }
,
  {
    "id": 821,
    "type": "theoretical",
    "question": "Node cluster worker 如何共用 Express app 一监听端口？",
    "options": [
      "Workers 共主进程 server 句柄，内核分发连接",
      "每 worker 绑不同端口主代理",
      "只有主接受套接字转请求",
      "Workers 轮流绑端口"
    ],
    "correctIndex": 0,
    "explanation": "Fork worker 继承监听套接字，全可在同端口接受。操作系统调度每连接交给一 worker。",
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
    "question": "CPU 密集 Express cluster 常 fork 多少 worker？",
    "options": [
      "每传入连接一",
      "大约每 CPU 核一",
      "路由数两倍",
      "无论硬件固定一百"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript 每 worker 跑一核，匹配核数利用机器不过订阅。IO 密集 app 可在该基线外调。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "每进程内存状态为何跨 cluster worker 不可靠？",
    "options": [
      "Worker 不能持变量",
      "Cluster 经主序列化全状态",
      "每 worker 独立内存，落他处请求见不同状态",
      "状态经监听套接字共享"
    ],
    "correctIndex": 2,
    "explanation": "连接分发无亲和保证。计数器、缓存和内存 session 因此分叉，除非移共享 store。",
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
    "question": "worker 意外退出时 cluster primary 能做什么？",
    "options": [
      "什么都不；端口永久关闭",
      "重启整机",
      "升路由处理函数为主",
      "fork 替代 worker 恢复容量"
    ],
    "correctIndex": 3,
    "explanation": "Primary 经 exit 事件监管子进程。Respawn 替代是崩 worker 的标准自愈模式。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "cluster primary 与 worker 如何通讯短消息？",
    "options": [
      "经 IPC process.send 与 message 事件",
      "经共享 HTTP 路由",
      "经磁盘静态文件",
      "启动后经环境变量"
    ],
    "correctIndex": 0,
    "explanation": "Fork worker 得与 primary 的 IPC 通道。worker 就绪等协调消息走该通道。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "现代 Node cluster 代码何属性标识进程角色？",
    "options": [
      "primary 只在 worker 设",
      "primary 中 cluster.isPrimary，worker 中 cluster.isWorker",
      "process.role 字符串",
      "app.isCluster 布尔"
    ],
    "correctIndex": 1,
    "explanation": "现代 Node 在 cluster 模块公开 isPrimary 和 isWorker 谓词。入口点按 primary 查分支服务器启动。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "优雅 worker disconnect 在 cluster 术语做什么？",
    "options": [
      "立即杀进行套接字",
      "升 worker 为 primary",
      "停 worker 接新连接，完成当前工作",
      "复制 worker"
    ],
    "correctIndex": 2,
    "explanation": "Disconnect 切 IPC 和新连接摄入，不中止活跃请求。监管者滚动重启和关机时用它。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "graceful-shutdown"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "集群对单慢同步 Express 处理函数不修复什么？",
    "options": [
      "机队 CPU 饱和",
      "端口共享",
      "Worker 监管",
      "处理该请求 worker 的阻塞事件循环"
    ],
    "correctIndex": 3,
    "explanation": "他 worker 保持响应，但不幸 worker 在阻塞代码完前停滞。修同步瓶颈本地仍重要。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "PM2 cluster 模式与 Node cluster 模块关系如何？",
    "options": [
      "PM2 自监督跨核 fork 多 app 实例，在进程内 cluster 代码外",
      "PM2 取代 Express 路由",
      "PM2 只跑测试",
      "PM2 禁用 worker 进程"
    ],
    "correctIndex": 0,
    "explanation": "进程管理器可自行 fork N 份 app 脚本。无需应用代码调 cluster.fork 就达核利用。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "共套接字 cluster worker 间连接如何平衡？",
    "options": [
      "Express 按用户 id 轮询路由",
      "内核跨等待 worker 接受挂起连接，无 app 级保证",
      "Primary 手动转发每请求",
      "Worker 按队列长竞"
    ],
    "correctIndex": 1,
    "explanation": "共享套接字 accept 分发在 Express 以下发生。给定客户端亲和 vanilla 集群不保证。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance",
      "deployment"
    ]
  }
,
  {
    "id": 831,
    "type": "theoretical",
    "question": "停 Express 进程时容器和编排器通常先发何信号？",
    "options": [
      "SIGKILL，无清理机会",
      "总是 SIGHUP",
      "SIGTERM，请求优雅终止",
      "SIGPIPE"
    ],
    "correctIndex": 2,
    "explanation": "SIGTERM 请进程自愿关机。宽限超时后平台才升 SIGKILL。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "server.close(callback) 对新连接有何改变？",
    "options": [
      "立即毁每套接字",
      "暂停事件循环",
      "流量重定向他端口",
      "停接新连接，现存完时 callback"
    ],
    "correctIndex": 3,
    "explanation": "close() 排水非中止：监听关，已建连接完成。Callback 示套接字全排完。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "关机时调 server.closeAllConnections() 有何风险？",
    "options": [
      "毁活跃连接，中止在途请求，客户端或重试",
      "只删闲置套接字",
      "延长宽限期",
      "复制响应"
    ],
    "correctIndex": 0,
    "explanation": "强力毁套接字在截止期以速度换正确。排完已给机会后它是兜底，非开场。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "performance"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "排水时 server.closeIdleConnections() 关何？",
    "options": [
      "数据库池",
      "请求间闲置 keep-alive 套接字，不动活跃者",
      "他进程监听端口",
      "静态文件句柄"
    ],
    "correctIndex": 1,
    "explanation": "闲置 keep-alive 套接字否则可无限持 server.close 开。只关闲置解关机阻塞，不扰工作。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "performance"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "关机开始后就绪端点为何应立即失败？",
    "options": [
      "触发崩循环",
      "删健康记录",
      "负载均衡停送新流量，在途工作排水时",
      "轮换 session 密钥"
    ],
    "correctIndex": 2,
    "explanation": "排水在流入早停时最佳。就绪失败在监听关前移除实例旋转。",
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
    "question": "SIGTERM 后关机超时起何作用？",
    "options": [
      "每请求变长",
      "重试同请求",
      "禁用信号处理",
      "到期后剩余连接强制关或进程被杀"
    ],
    "correctIndex": 3,
    "explanation": "宽限期限定排水时长。到期升强拆，部署不永久挂。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "Express 关机何序保持数据库池安全？",
    "options": [
      "先排 HTTP 请求，再关处理函数用池",
      "先关池，再 HTTP",
      "两序总等价",
      "池从不应关"
    ],
    "correctIndex": 0,
    "explanation": "在途处理函数响应完仍可查。HTTP 排水后关池避请求中途虚假查询失败。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "为何防信号处理函数跑关机两次？",
    "options": [
      "信号不能重复",
      "排水时第二信号不应按策略不一致重启清理或中途退出",
      "防护加速信号递送",
      "Node 自动去重监听器"
    ],
    "correctIndex": 1,
    "explanation": "运维和平台或重复发信号。幂等处理函数把重复变无操作或按政策立即退出，非双清理。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "Express 关机处理函数何时应显式 process.exit？",
    "options": [
      "信号立即，排水前",
      "从不；事件循环总迅速空",
      "清理完或强制超时到期后",
      "仅终端 SIGINT 时"
    ],
    "correctIndex": 2,
    "explanation": "显式退出是服务器池关后的最后步。早调挫败优雅排水目的。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "server.close() 开始后到来的全新连接会怎样？",
    "options": [
      "被接受无限排队",
      "自动路由他 worker",
      "变 websocket 升级",
      "监听已关，新连接被拒"
    ],
    "correctIndex": 3,
    "explanation": "关在套接字层停摄入。只有先存连接继续直至完或截止强制关。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  }
,
  {
    "id": 841,
    "type": "theoretical",
    "question": "express-generator 实际用途何在？",
    "options": [
      "创建常规结构 Express 项目骨架的脚手架 CLI",
      "生产运行时依赖",
      "app.listen 的取代品",
      "数据库迁移工具"
    ],
    "correctIndex": 0,
    "explanation": "生成器一次性写启动文件，应用此后不依赖它。它编码 app 接线、路由、视图和静态资产惯例。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "生成应用中 bin/www 起何作用？",
    "options": [
      "渲染全部模板",
      "创建 HTTP 服务器并开始监听的可执行入口",
      "存上传文件",
      "定义每路由"
    ],
    "correctIndex": 1,
    "explanation": "bin/www require app.js、归一端口、创建 http.Server 并处理 listen 错误。分开它让 app.js 无需绑端口可测。",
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
    "question": "生成 app.js 开箱通常接什么？",
    "options": [
      "只有带数据库模型 JSON API",
      "默认认证和 session",
      "按常规序视图、日志、解析器、静态文件、router、404 与错误处理函数",
      "Cluster worker"
    ],
    "correctIndex": 2,
    "explanation": "脚手架演示服务器渲染 app 的标准中间件序。开发者随后按产品裁剪或扩展那些层。",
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
    "question": "生成器 --view 选项选什么？",
    "options": [
      "生产主机名",
      "bin/www 绑端口",
      "CSS 预处理器",
      "脚手架包含模板引擎依赖与启动视图"
    ],
    "correctIndex": 3,
    "explanation": "如 pug 或 ejs 的视图选择装匹配引擎包并例模板。无此选项不预配模板。",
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
    "question": "生成器 --css 选项影响哪启动接线？",
    "options": [
      "是否设如 Sass 的 CSS 预处理器及启动样式表",
      "响应压缩",
      "Cookie 加密",
      "Session 存储"
    ],
    "correctIndex": 0,
    "explanation": "CSS 选项含所选预处理工具链和已编译样式布局。默认纯 CSS 脚手架无它亦可用。",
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
    "question": "生成 app 中启动路由如何组织？",
    "options": [
      "全路由在 bin/www 内",
      "routes/ 下小 router 模块，如 index 与 users",
      "每 HTTP 头一文件",
      "生成 SQL 文件"
    ],
    "correctIndex": 1,
    "explanation": "routes/index.js 与 routes/users.js 展示生成器倡导的模块 router 模式。app.js 每以其前缀挂载。",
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
    "question": "生成 npm start 脚本执行什么？",
    "options": [
      "监视 views 的 nodemon",
      "再次生成器 CLI",
      "node ./bin/www 启动脚手架服务器",
      "生产 cluster 监管"
    ],
    "correctIndex": 2,
    "explanation": "start 脚本指向生成可执行入口。跑 npm start 因此在配置端口启动 HTTP 服务器。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "已有目录用生成器 --force 有何警示？",
    "options": [
      "安全加速脚手架",
      "自动删 node_modules",
      "强制生产模式",
      "以新鲜脚手架 content 覆盖现有文件可能"
    ],
    "correctIndex": 3,
    "explanation": "Force 克服保护先前工作的存在检查。在打理项目里盲跑可覆盖手写文件。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "为何生成 app.js 与其监听代码保持分开？",
    "options": [
      "测试可导入 app 不绑端口，bin/www 掌启动",
      "模板渲染更快",
      "路由注册两次",
      "静态文件压缩"
    ],
    "correctIndex": 0,
    "explanation": "导入 app.js 对 supertest 等工具须副作用轻。监听属入口可执行，非接线模块。",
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
    "question": "生成器常往新项目放何支持文件？",
    "options": [
      "只有 package.json",
      ".gitignore 随 manifest 和 views、public 资产、routes 文件夹",
      "已编译 dist 包",
      "生产证书"
    ],
    "correctIndex": 1,
    "explanation": "脚手架含家务文件，新仓库合理启动。忽略文件把如 node_modules 本地工件挡提交外。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  }
,
  {
    "id": 851,
    "type": "theoretical",
    "question": "测试为何应导入 Express app 不绑监听端口？",
    "options": [
      "端口拖慢 supertest",
      "Supertest 不能读监听 app",
      "导入监听服务器跨并行套件碰撞并挂测试运行",
      "路由注册前 app 须 listen"
    ],
    "correctIndex": 2,
    "explanation": "纯 app 导出让 supertest 内存驱动请求，无套接字管理。listen() 留入口点避端口冲突和未关句柄。",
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
    "question": "supertest agent 在请求间多维护何状态？",
    "options": [
      "数据库连接",
      "模板缓存",
      "服务端 session store 内容",
      "Cookie，像测试 session 的小浏览器罐"
    ],
    "correctIndex": 3,
    "explanation": "普通 request 调用无状态，agent 记 Set-Cookie 值。依赖 cookie 登录流因此经 agent 正确测试。",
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
    "question": "真需套接字时测试服务器为何绑 0 端口？",
    "options": [
      "操作系统分配免费临时端口，避并行套件碰撞",
      "0 端口总最快",
      "Express 忽略 0 用 lan 发现",
      "0 端口测试启用 HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "固定端口并行套件跑时冲突。临时分配保证每服务器得自有可达地址。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "测试服务器为何 teardown 须关？",
    "options": [
      "关闭加速断言",
      "未关监听和 keep-alive 套接字在断言完后保 Jest 式 runner 活",
      "关闭自动更新路由",
      "服务器每断言泄内存"
    ],
    "correctIndex": 1,
    "explanation": "监听套接字是未关句柄，阻止进程退出。afterAll 关它让 runner 完，而非超时。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "graceful-shutdown"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "app.locals 服务等依赖接缝在 Express 测试启用什么？",
    "options": [
      "更快模板渲染",
      "自动路由发现",
      "处理函数可对每套件注入 stub 数据库和服务运行",
      "无 cookie 认证"
    ],
    "correctIndex": 2,
    "explanation": "从可替换位置读协作者让测试把真基础设施换假件。同一处理函数随后离线确定运行。",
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
    "question": "一 supertest 断言流为何链多 .expect 调用？",
    "options": [
      "每 expect 被后者忽略而弃",
      "Expects 注册路由",
      "链自动关服务器",
      "一可读请求断言验状态、头和正文全"
    ],
    "correctIndex": 3,
    "explanation": "Supertest 期望在流式链累积直至 await 或 end。那把状态载荷检查留在调用点一起。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "response"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "哪些非 happy 路径值得显式 Express 路由测试？",
    "options": [
      "404、校验失败、认证拒绝和 500 错误处理",
      "只有成功 GET 重要",
      "只有静态资产",
      "错误路径 supertest 不能测"
    ],
    "correctIndex": 0,
    "explanation": "Bug 集中在契约变错误的边界。覆盖状态和错误正文钉住用户真正依赖行为。",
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
    "question": "await supertest 链与用 .end(callback) 有何不同？",
    "options": [
      "Await 只用于非 Express 服务器",
      "链是 thenable，测试可 await 它（或传同 end callback 风格）",
      "Await 跳断言",
      "现代 supertest 要求 callback"
    ],
    "correctIndex": 1,
    "explanation": "Supertest 请求实现 thenable 接口供异步测试。任一样式完成请求并在断言继续前跑期望。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "async-handlers"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "supertest 路由检查代表何种测试？",
    "options": [
      "纯数学助手单元测试",
      "浏览器端到端渲染测试",
      "HTTP 级集成测试，一起练中间件、路由与处理函数",
      "负载测试"
    ],
    "correctIndex": 2,
    "explanation": "Supertest 无浏览器以 HTTP 语义驱动真 app 栈。它验层间契约非孤函数。",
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
    "question": "测试导入 app 前为何设确定环境值？",
    "options": [
      "测试忽略配置文件",
      "环境只影响部署",
      "导入自动快照 process.env",
      "env、密钥、视图路径设置在导入和启动时读"
    ],
    "correctIndex": 3,
    "explanation": "模块常加载时捕获配置。先立测试 env 防套件继承开发机设置。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app",
      "deployment"
    ]
  }
,
  {
    "id": 861,
    "type": "theoretical",
    "question": "部署 Express 配置如端口与密钥为何应来自环境变量？",
    "options": [
      "平台每环境注入不同值，无须重建改代码",
      "环境变量解析更快",
      "代码不能含超限大数字",
      "Express 路由要求 env 读"
    ],
    "correctIndex": 0,
    "explanation": "十二要素式配置把部署值与工件分开。同一构建只改环境就在笔记本、预发和生产跑。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "CI 部署 npm ci 保证 npm install 不保证何事？",
    "options": [
      "跳 lockfile 校验",
      "确切装锁定树，lockfile 漂移大声失败",
      "原生模块快两倍编译",
      "忽略 devDependencies"
    ],
    "correctIndex": 1,
    "explanation": "从 lockfile 干净安装让构建可复现。不合快速失败，而非静默部署未测依赖组合。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "滚动部署如何避 Express 实例停机？",
    "options": [
      "全实例同停一会儿",
      "路由注册时流量停",
      "新实例起接流量，旧排水退场",
      "每版本顺序重绑端口"
    ],
    "correctIndex": 2,
    "explanation": "替代实例在负载下与前任重叠。在途工作从旧进程排水，新进程已服务。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "已部署 Express app 生产密钥应存哪？",
    "options": [
      "app.js 常量提交中",
      "public 静态文件内",
      "README 示例默认值里",
      "运行时注入的环境或秘密 store，永不在源码控制"
    ],
    "correctIndex": 3,
    "explanation": "仓库泄漏并留历史。运行时注入把凭据挡提交外，无需改代码轮换。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "NODE_ENV=production 在 Express 行为内改变什么？",
    "options": [
      "启用视图缓存默认并藏错误堆栈细节",
      "自动启动 clustering",
      "禁用全部中间件",
      "本地强制 HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "生产模式以速度安全换可调试。模板缓存开，最终处理函数输出变通用。",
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
    "question": "Express app 无状态横向扩展前必须外化什么？",
    "options": [
      "路由定义",
      "进程内存所持 session、上传、缓存",
      "package.json 脚本",
      "仅静态模板文件"
    ],
    "correctIndex": 1,
    "explanation": "任一实例须能服务任一请求。session 和文件状态共享 store 让实例在均衡器后可互换。",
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
    "question": "反向代理 TLS 终止如何改变部署 Express 套接字？",
    "options": [
      "Express 仍须自终止 TLS",
      "TLS 全禁用",
      "代理外处理 HTTPS，Express 内明文 HTTP 监听",
      "Session 自动变不安全"
    ],
    "correctIndex": 2,
    "explanation": "许多平台边缘代理终止证书。Express 然后需 trust proxy 和转发头重构外部事实。",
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
    "question": "部署为何在 engines 或 .nvmrc 钉 Node.js 版本？",
    "options": [
      "新 Node 总更慢",
      "Express 路由要求固定版本",
      "钉版启用 clustering",
      "CI、本地机和生产跑同一运行时语义"
    ],
    "correctIndex": 3,
    "explanation": "运行时漂移造在我机可行失败。声明版本让每环境备同一 Node。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "为何 Express 生产输出记 stdout/stderr 而非本地轮转文件？",
    "options": [
      "平台集中收标准流，容器临时",
      "文件不能存日志",
      "Stdout 压缩日志",
      "文件拖慢响应"
    ],
    "correctIndex": 0,
    "explanation": "部署实例自由替换，本地文件随其消失。交平台收集器穿透实例更替。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "logging"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "裸 200 外部署健康策略还应含什么？",
    "options": [
      "只有进程存在",
      "重启决 liveness 加反映依赖与排水状态的 readiness",
      "公开回显数据库内容",
      "静态文件列表"
    ],
    "correctIndex": 1,
    "explanation": "不同消费者需不同信号。Liveness 定重启，readiness 在启动关机定流量路由。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown",
      "testing"
    ]
  }
,
  {
    "id": 871,
    "type": "theoretical",
    "question": "morgan 在 Express app 中专长何种日志？",
    "options": [
      "数据库查询追踪",
      "静态资产压缩报告",
      "HTTP 请求访问日志，每响应周期一行",
      "仅模板编译错误"
    ],
    "correctIndex": 2,
    "explanation": "Morgan 是发出方法、路径、状态、时序行的请求日志中间件。它补充应用日志而非取代。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "morgan combined 格式比 common 多哪些字段？",
    "options": [
      "请求正文 JSON",
      "Session 内容",
      "响应 ETag",
      "Apache combined 风格 referrer 与 user-agent 字段"
    ],
    "correctIndex": 3,
    "explanation": "Combined 以 referer 和 user-agent 扩展 common 日志行。额外上下文助分析流量来源和客户端类型。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "自定义格式的 morgan token 如何声明？",
    "options": [
      "morgan.token(name, fn) 注册可用命名 token",
      "app.set(\"morgan token\", fn)",
      "Token 须改入 morgan 源码",
      "Token 从环境变量读"
    ],
    "correctIndex": 0,
    "explanation": "token 注册表是请求派生值的扩展点。命名后格式可像内置 token 一样插值它们。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "morgan stream 选项控制什么？",
    "options": [
      "请求正文流",
      "行写入的可写目的地，而非 process.stdout",
      "响应块大小",
      "静态文件服务"
    ],
    "correctIndex": 1,
    "explanation": "stream 选项把日志输出重定向文件或其他 writable 对象。部署文件访问日志由此产生。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "生产配置 morgan skip 有何用？",
    "options": [
      "跳路由注册",
      "跳响应正文",
      "压制如嘈杂健康检查的选定请求不出日志",
      "跳认证中间件"
    ],
    "correctIndex": 2,
    "explanation": "谓词可排除可预测高频探测。它让访问日志专注有意义流量。",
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
    "question": "morgan immediate: true 时有何变化？",
    "options": [
      "请求绕他中间件",
      "正文被日志捕获",
      "状态 token 更早确切",
      "行在到达时记，而非响应完成时"
    ],
    "correctIndex": 3,
    "explanation": "Immediate 模式只记入时事实。影响 status 和响应时间的 token 在该早行不可得。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "大 Express 服务为何偏带级别结构化 JSON 日志？",
    "options": [
      "级别字段让收集器机械过滤错误并合并请求上下文",
      "JSON 日志总更短",
      "JSON 禁用时间戳",
      "级别取代健康端点"
    ],
    "correctIndex": 0,
    "explanation": "机读记录干净过聚合器。严重级别把值得 paging 的失败与日常访问追踪分开。",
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
    "question": "correlation request-id 给跨 Express 日志增加什么？",
    "options": [
      "更快静态服务",
      "一标识绑定单请求中间件、处理函数与下游日志行",
      "自动重试",
      "用户间 cookie 共享"
    ],
    "correctIndex": 1,
    "explanation": "生成或传播 id 让散行可 join。多层请求调试变查表，而非时间戳考古。",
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
    "question": "哪些请求数据绝不能写访问或应用日志？",
    "options": [
      "HTTP 方法与路径",
      "状态码",
      "密码、authorization 头、令牌和 session 密钥",
      "响应时间"
    ],
    "correctIndex": 2,
    "explanation": "日志广泛留存复制。日志行凭据材料在数据库本身外建第二泄漏面。",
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
    "question": "请求日志为何早注册中间件栈？",
    "options": [
      "早日志禁用压缩",
      "无 logger 路由不能跑",
      "早层先收静态资产",
      "它捕获其后注册路由的下游错误和完整响应时序"
    ],
    "correctIndex": 3,
    "explanation": "响应完成日志须包它量的处理函数。先注册 morgan 保证路由内失败仍产行。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware",
      "error-handling"
    ]
  }
,
  {
    "id": 881,
    "type": "theoretical",
    "question": "compression 中间件如何决定 gzip 响应？",
    "options": [
      "编码前查 Accept-Encoding 与大小阈值",
      "每响应无条件压缩",
      "只有静态文件压缩",
      "压缩忽略客户端支持"
    ],
    "correctIndex": 0,
    "explanation": "中间件先协商编码能力，再应用经济合理大小阈值。不支持客户端收 identity 正文。",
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
    "question": "为何跳小响应压缩？",
    "options": [
      "小正文不能 gzip",
      "极小载荷头开销和 CPU 可超节省",
      "客户端拒绝小压缩正文",
      "阈值 HTTP 要求"
    ],
    "correctIndex": 1,
    "explanation": "压缩框加字节和工作。阈值下 identity 交付比编码几字节便宜。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "response"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "压缩过滤为何通常跳图片和归档？",
    "options": [
      "太大不能流",
      "浏览器禁其压缩",
      "已压缩二进制格式收益小还浪费 CPU 试",
      "过滤只为 JSON 存在"
    ],
    "correctIndex": 2,
    "explanation": "熵编码媒体已近大小底。重 gzip 烧 CPU，收益可忽略甚至负。",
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
    "question": "生产视图缓存重复渲染省何资源？",
    "options": [
      "数据库连接",
      "TLS 握手",
      "Cookie 解析",
      "引擎模板文件读与编译工作"
    ],
    "correctIndex": 3,
    "explanation": "缓存引擎复用已编译模板，而非每请求重读重编译。生产模式默认启用。",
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
    "question": "处理函数同步文件或加密工作为何害每并发用户？",
    "options": [
      "它阻塞单线程事件循环，他请求无一进展",
      "用更多磁盘空间",
      "禁用 keep-alive",
      "强制 JSON 解析"
    ],
    "correctIndex": 0,
    "explanation": "Node 处理函数每进程共一事件循环。同步长工作冻计时器、套接字和其后全请求。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "无额外核异步 IO 如何提 Express 吞吐？",
    "options": [
      "使磁盘驱动更快",
      "一请求等 IO 时事件循环服务他者而非空闲",
      "预计算响应",
      "免除数据库需要"
    ],
    "correctIndex": 1,
    "explanation": "非阻塞操作等待时放线程。并发来自重叠而非并行 CPU 执行。",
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
    "question": "数据库连接池给忙 Express app 买什么？",
    "options": [
      "自动重写查询",
      "无限并发查询",
      "复用连接避每请求重复 TCP 与认证设置",
      "自动 schema 迁移"
    ],
    "correctIndex": 2,
    "explanation": "池持有有界温连接集并借出。它削设置延迟同时限数据库压力。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "deployment"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "HTTP keep-alive 如何降资产与 API 延迟？",
    "options": [
      "压缩头",
      "增大响应",
      "内存缓存路由",
      "套接字跨请求复用，跳重复 TCP TLS 设置"
    ],
    "correctIndex": 3,
    "explanation": "连接复用把握手成本摊多请求。浏览器并行资产抓取收益最明显。",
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
    "question": "禁用 ETag 有何权衡？",
    "options": [
      "省哈希 CPU，丢条件请求带宽节省",
      "处处更快 TLS",
      "仅增大静态文件",
      "无权衡存在"
    ],
    "correctIndex": 0,
    "explanation": "ETag 生成每响应哈希成本，但验证符重复省整正文传输。忙静态端点通常保留验证符。",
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
    "question": "为何大列表端点分页而非全序列化？",
    "options": [
      "分页更好压缩 JSON",
      "有界载荷封每请求序列化、内存和传输时间",
      "客户端法律要求分page",
      "数据库禁全选"
    ],
    "correctIndex": 1,
    "explanation": "无界结果随数据线性增长惩众人。LIMIT/OFFSET 或游标页保持响应成本可预测。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "response",
      "json"
    ]
  }
,
  {
    "id": 891,
    "type": "theoretical",
    "question": "核心 Express 请求与响应 TypeScript 接口源出何处？",
    "options": [
      "在 express 包运行时源码",
      "由 tsc 从 app.listen 生成",
      "在 @types/express-serve-static-core，经 @types/express 再导出",
      "仅 Node.js 内置类型"
    ],
    "correctIndex": 2,
    "explanation": "Express 交付 JavaScript，社区类型在 DefinitelyTyped。serve-static-core 包持 Request 与 Response，@types/express 在其上层叠 app API。",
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
    "question": "近期 @types/express 中主要 Request 泛型按何序出现？",
    "options": [
      "Body、params、query、response",
      "Query、body、params、locals",
      "只有一个泛型，其余推断",
      "Params、响应正文、请求正文、请求 query"
    ],
    "correctIndex": 3,
    "explanation": "签名是 Request<P, ResBody, ReqBody, ReqQuery, LocalsObj>。多数混淆源于响应正文第二，在请求正文前。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "@types/express 中 RequestHandler 类型描述什么？",
    "options": [
      "在类型化 req、res、next 参数上的处理函数或中间件",
      "仅 listen callback",
      "静态文件服务选项",
      "模板引擎函数"
    ],
    "correctIndex": 0,
    "explanation": "RequestHandler<P, ResBody, ReqBody, ReqQuery, Locals> 建模路由处理函数签名。用它注变量在赋值时查处理函数兼容。",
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
    "question": "如何给 Express Request 类型加如 req.user 自定义属性？",
    "options": [
      "每用处 cast req 为 any",
      "在 express-serve-static-core 的 declare module 块接口合并",
      "扩展 Response 接口",
      "给 app.locals 类型加字段"
    ],
    "correctIndex": 1,
    "explanation": "声明合并以新成员增补核心 Request 接口。别处代码然后见 req.user 恰当类型化而非 any。",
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
    "question": "Response<ResBody> 如何编译时约束 res.json？",
    "options": [
      "全模式接受任意值",
      "运行时转换不合正文",
      "供应泛型时 json 参数须可赋给 ResBody",
      "只影响状态码"
    ],
    "correctIndex": 2,
    "explanation": "类型化响应把契约漂移变编译错误。供应泛型让 json() 按声明正文形态查载荷。",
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
    "question": "express NextFunction 参数形态何在？",
    "options": [
      "(err?: Error)，但声明接受任意下一参数",
      "返回下一路由路径字符串",
      "要求响应参数",
      "取可选错误返回 void 的可调用"
    ],
    "correctIndex": 3,
    "explanation": "NextFunction 建模传给层的续延。裸调它普通推进，传错误切换进错误处理。",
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
    "question": "TypeScript 注解中 express() 工厂返回何类型？",
    "options": [
      "Application（也导出为 Express 接口别名时代）",
      "Router",
      "http.Server",
      "RequestHandler"
    ],
    "correctIndex": 0,
    "explanation": "app 对象类型化 Application，带 get、use、set、listen 方法。http.Server 只从 listen 调用返回值出现。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "app"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "TypeScript 声明中 express.Router() 返回什么？",
    "options": [
      "Application 实例",
      "带动词与 use 方法 Router 对象，可挂为中间件",
      "无方法普通函数",
      "须 await 的 Promise<Router>"
    ],
    "correctIndex": 1,
    "explanation": "Router 是区别 Application 的自身接口。其动词方法注册路由，无 listen 等 app 级设置。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "router"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "默认 ParamsDictionary 中路由参数值何类型？",
    "options": [
      "数字片段为 number",
      "每参数 string[]",
      "按参数名索引 string 值",
      "哪都需 cast 的 unknown"
    ],
    "correctIndex": 2,
    "explanation": "Params 是捕获文本，由字符串索引签名镜像。处理函数需要算术时显式转换。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "装 @types/express 后现代 TypeScript 为何写 import express from \"express\"？",
    "options": [
      "Express 5 只交付原生 ESM 命名导出",
      "仅类型进口替代运行时进口",
      "类型捆绑运行时实现",
      "CommonJS 互操作镜像 export-assigned 模块为默认进口"
    ],
    "correctIndex": 3,
    "explanation": "声明用 export = express，现代模块设置合成默认绑定。运行时行为不变，只有绑定语法不同。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "app"
    ]
  }
,
  {
    "id": 901,
    "type": "practical",
    "question": "环境中 PORT=8080 时，这段代码绑什么端口？\n\n```\napp.set(\"port\", process.env.PORT || 3000);\napp.listen(app.get(\"port\"));\n```",
    "options": [
      "8080，启动时从 port 设置读回",
      "3000，因为兜底总胜",
      "随机临时端口",
      "失败，因为 listen 需字面数字"
    ],
    "correctIndex": 0,
    "explanation": "process.env.PORT 提供 8080，存入 port 设置后由 app.get 读回供 listen，服务器因此绑 8080。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 902,
    "type": "practical",
    "question": "这套配置下 GET /flag 发什么？\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/flag\", (req, res) => res.send(String(app.enabled(\"trust proxy\"))));\n```",
    "options": [
      "\"undefined\"",
      "\"true\"，因为 enable 设了布尔设置",
      "\"false\"，因为无代理头到达",
      "enabled() 的 500 错误"
    ],
    "correctIndex": 1,
    "explanation": "enable() 为同名设置存 true，enabled() 把该布尔报告为字符串 true。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "proxy"
    ]
  },
  {
    "id": 903,
    "type": "practical",
    "question": "此子应用中 GET /admin/info 发什么？\n\n```\nconst admin = express();\nadmin.get(\"/info\", (req, res) => res.send(admin.path() || \"root\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"root\"，因为子应用报告空路径",
      "\"/info\"，来自匹配路由",
      "\"/admin\"，子应用挂载路径",
      "\"/admin/info\"，完整请求路径"
    ],
    "correctIndex": 2,
    "explanation": "挂载把 /admin 记录为子应用挂载路径，子处理函数内 app.path() 返回它，不论匹配内路由。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 904,
    "type": "practical",
    "question": "此处理函数运行且 views/page.pug 不存在时发生什么？\n\n```\napp.render(\"page\", { title: \"Hi\" }, (err, html) => {\n  if (err) return res.status(500).send(\"render failed\");\n  res.send(html);\n});\n```",
    "options": [
      "Express 自动发 404",
      "进程崩，因为 render 无 callback 形式",
      "发空 200 页",
      "callback 收 err，处理函数发 500 render failed"
    ],
    "correctIndex": 3,
    "explanation": "app.render 经其 callback 错误参报告模板查找失败。处理函数按 err 分支，以自身消息答 500。",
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
    "question": "子应用挂在 /admin 时记什么日志？\n\n```\nadmin.on(\"mount\", (parent) => console.log(\"parent ready\", Boolean(parent)));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"parent ready true\" 一次，传入父 app",
      "无，mount 事件仅启动发",
      "每请求 \"parent ready false\"",
      "报错，因为 on() 不是 app 方法"
    ],
    "correctIndex": 0,
    "explanation": "挂载在子应用上发出 mount 事件一次并传入父 application，日志行中 Boolean(parent) 为真。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 906,
    "type": "practical",
    "question": "服务器启动后这段代码打印什么？\n\n```\nconst server = app.listen(0);\nserver.on(\"listening\", () => console.log(server.address().port > 0));\n```",
    "options": [
      "false，因为 0 端口意无监听",
      "true，因为 OS 分配 0 以上具体临时端口",
      "0，作为绑端口打印",
      "永不打印，因为 listening 从不发"
    ],
    "correctIndex": 1,
    "explanation": "0 端口向 OS 要免费临时端口。listening 发后 address().port 持分配号，大于零。",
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
    "question": "此设置下 GET /data 正文如何格式化？\n\n```\napp.set(\"json spaces\", 4);\napp.get(\"/data\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "紧凑，完全无空格",
      "包进 jsonp callback",
      "四空格缩进美化打印",
      "状态 400 发，因为空格需头"
    ],
    "correctIndex": 2,
    "explanation": "json spaces 设置控制 res.json 缩进。设 4 让载荷每级四空格美化打印。",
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
    "question": "此配置下 GET /data 缺什么头？\n\n```\napp.set(\"etag\", false);\napp.get(\"/data\", (req, res) => res.send(\"hello\"));\n```",
    "options": [
      "Content-Type",
      "Content-Length",
      "Date",
      "ETag，因为生成被禁用"
    ],
    "correctIndex": 3,
    "explanation": "设 etag false 关闭响应 ETag 生成，正文照常发也不出 ETag 头。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 909,
    "type": "practical",
    "question": "服务器成功绑定时 ready callback 见什么？\n\n```\napp.listen(3000, \"127.0.0.1\", () => console.log(\"ready\", app.get(\"env\")));\n```",
    "options": [
      "监听后运行一次，打印 ready 加 env 设置",
      "套接字绑定前运行",
      "仅首请求后运行",
      "永不运行，因为主机是第三参数"
    ],
    "correctIndex": 0,
    "explanation": "listen 接受可选主机名和 listening 事件时调的 callback。那时 app.get(\"env\") 仍返回已配置环境名。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 910,
    "type": "practical",
    "question": "装此自定义生成器后条件重复请求收什么？\n\n```\napp.set(\"etag fn\", (body) => `\"v${body.length}\"`);\napp.get(\"/d\", (req, res) => res.send(\"abc\"));\n```",
    "options": [
      "Express 默认由字节长派生的弱 ETag",
      "强标签 \"v3\"，自定义函数应用于正文得到",
      "无 ETag，因为自定义函数只适用 res.json",
      "500，因为 etag fn 期望字符串设置"
    ],
    "correctIndex": 1,
    "explanation": "etag fn 设置取代默认生成器并接收正文。三字符正文返回标签 \"v3\"。",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response",
      "performance"
    ]
  }
,
  {
    "id": 911,
    "type": "practical",
    "question": "此注册下 GET /two 发什么？\n\n```\napp.get([\"/one\", \"/two\"], (req, res) => res.send(\"either\"));\n```",
    "options": [
      "404，因为数组是无效路由路径",
      "\"one\"，数组首条目",
      "\"either\"，因为两路径共处理函数",
      "重定向到 /one"
    ],
    "correctIndex": 2,
    "explanation": "数组路径把同一处理函数注册到每模式下，所以 /two 像 /one 一样匹配，收 either 响应。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 912,
    "type": "practical",
    "question": "此受约束参数下 GET /user/abc 收什么？\n\n```\napp.get(\"/user/:id(\\d+)\", (req, res) => res.send(req.params.id));\napp.use((req, res) => res.status(404).send(\"no user route\"));\n```",
    "options": [
      "200 正文 abc",
      "400 参数校验错误",
      "200 空 id",
      "404 正文 no user route，因为数字约束失败"
    ],
    "correctIndex": 3,
    "explanation": "内联 (\\d+) 表达式是匹配一部分：abc 非全数字，路由跳过，请求穿到 404 处理函数。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 913,
    "type": "practical",
    "question": "这里 POST /book 发什么？\n\n```\napp.route(\"/book\")\n  .get((req, res) => res.send(\"show\"))\n  .post((req, res) => res.send(\"created\"));\n```",
    "options": [
      "\"created\"，来自同一 route 对象 post 处理函数",
      "\"show\"，因为 get 先链",
      "route() 助手 405",
      "404，因为 route() 只支持 GET"
    ],
    "correctIndex": 0,
    "explanation": "链式把每动词注册到 /book 共享路由。POST 请求分发到 post 处理函数发 created。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 914,
    "type": "practical",
    "question": "客户端发 HEAD /thing 且只有此处理函数存在。见什么？\n\n```\napp.get(\"/thing\", (req, res) => res.send(\"payload\"));\n```",
    "options": [
      "404 无处理函数头",
      "200 头 Content-Length 7 但无正文字节",
      "200 完整 payload 正文",
      "405 Method Not Allowed"
    ],
    "correctIndex": 1,
    "explanation": "HEAD 回落 GET 处理函数，但 HTTP 禁 HEAD 响应正文。客户端见处理函数头和零载荷字节。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request"
    ]
  },
  {
    "id": 915,
    "type": "practical",
    "question": "这里 GET /files/a/b.txt 时 req.params.splat 是什么？\n\n```\napp.get(\"/files/*splat\", (req, res) => res.send(req.params.splat));\n```",
    "options": [
      "仅 \"a\"，首额外片段",
      "\"*.txt\"，未匹配扩展名",
      "\"a/b.txt\"，/files/ 之后全部",
      "undefined，因为通配符不捕获"
    ],
    "correctIndex": 2,
    "explanation": "命名通配符在 splat 下捕获路径整个剩余，包括斜杠。这里剩余是 a/b.txt。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 916,
    "type": "practical",
    "question": "Express 5 此可选片段路由下 GET /users 发什么？\n\n```\napp.get(\"/users/{:id}\", (req, res) => res.send(req.params.id || \"list\"));\n```",
    "options": [
      "404，因为缺 id 片段",
      "空 200 正文",
      "花括号语法启动错误",
      "\"list\"，因为可选组匹配空"
    ],
    "correctIndex": 3,
    "explanation": "花括号在 path-to-regexp v8 使片段可选。无 id 时处理函数运行，兜底表达式发 list。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 917,
    "type": "practical",
    "question": "两相同路由首响应时 GET /dup 发什么？\n\n```\napp.get(\"/dup\", (req, res) => res.send(\"first\"));\napp.get(\"/dup\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "\"first\"，因为匹配在响应处理函数停",
      "\"second\"，因为后注册胜",
      "\"firstsecond\"，正文拼接",
      "启动重复路由错误"
    ],
    "correctIndex": 0,
    "explanation": "路由按注册序查，首处理函数结束响应。该请求永不到达相同第二路由。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 918,
    "type": "practical",
    "question": "此 RegExp 路由下 GET /abe 发什么？\n\n```\napp.get(/^\\/ab(cd)?e$/, (req, res) => res.send(\"matched\"));\n```",
    "options": [
      "404，因为 RegExp 路径不能匹配",
      "\"matched\"，因为可选组可缺席",
      "Express 5 正则路由启动错误",
      "响应正文 {\"0\":\"cd\"}"
    ],
    "correctIndex": 1,
    "explanation": "(cd)? 组在表达式中可选，所以 /abe 仍匹配 RegExp 路由。处理函数运行发其 matched 正文。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 919,
    "type": "practical",
    "question": "首处理函数跳下一路由时 GET /item 发什么？\n\n```\napp.get(\"/item\", (req, res, next) => next(\"route\"));\napp.get(\"/item\", (req, res) => res.send(\"fallback\"));\n```",
    "options": [
      "404，因为 next(\"route\") 终止匹配",
      "错误页，因为 route 不是有效信号",
      "\"fallback\"，来自第二相同路由",
      "响应正文 \"route\""
    ],
    "correctIndex": 2,
    "explanation": "next(\"route\") 只放弃当前 route 层剩余处理函数。匹配继续，第二 GET /item 处理函数运行发 fallback。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 920,
    "type": "practical",
    "question": "此处理函数下 GET /thing 从 req.route 显示什么？\n\n```\napp.get(\"/thing/:id\", (req, res) => res.send(req.route.path));\n```",
    "options": [
      "\"/thing/42\"，具体请求路径",
      "undefined，因为 app 无 route 属性",
      "HTTP 方法名 GET",
      "\"/thing/:id\"，匹配路由声明模式"
    ],
    "correctIndex": 3,
    "explanation": "req.route.path 是路由声明模式，包括占位符。它不代入 req.params 捕获具体值。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request",
      "params"
    ]
  }
,
  {
    "id": 921,
    "type": "practical",
    "question": "此挂载中间件下 GET /api/items 记什么？\n\n```\napp.use(\"/api\", (req, res, next) => { console.log(req.baseUrl, req.url); next(); });\n```",
    "options": [
      "\"/api /items\"，baseUrl 留前缀 url 去前缀",
      "\"/api/items /api/items\"",
      "\" /api/items\"，baseUrl 空",
      "无，因为 use() 路径须斜杠结尾"
    ],
    "correctIndex": 0,
    "explanation": "在 /api 挂载对下游层从 req.url 去该前缀。被去前缀留作 req.baseUrl，/items 是剩余。",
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
    "question": "路由抛错且此三参数函数用 app.use 注册。它捕获错误吗？\n\n```\napp.use((err, req, res) => res.send(\"caught\"));\n```",
    "options": [
      "是，因为首参名 err",
      "否，三参数标普通中间件，错误跳过它",
      "是，但仅在其前抛错时",
      "仅 NODE_ENV development 时捕获错误"
    ],
    "correctIndex": 1,
    "explanation": "Express 用声明元数非参数名分类层。三参数此函数是普通中间件，在错误链跳过。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 923,
    "type": "practical",
    "question": "此工厂造中间件下 GET / 带什么头？\n\n```\nconst stamp = (value) => (req, res, next) => { res.set(\"X-Stamp\", value); next(); };\napp.use(stamp(\"v1\"));\n```",
    "options": [
      "无头，因为工厂不能设选项",
      "X-Stamp: undefined，因为 value 未捕获",
      "X-Stamp: v1，路由前返回中间件设置",
      "头 v1: X-Stamp，名值反转"
    ],
    "correctIndex": 2,
    "explanation": "工厂闭包 value 并返回中间件，每匹配请求在调 next 向路由前设该头。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "response"
    ]
  },
  {
    "id": 924,
    "type": "practical",
    "question": "Express 5 中此 async 中间件 reject 时 GET /a 由何响应？\n\n```\napp.use(async (req, res, next) => { throw new Error(\"mid fail\"); });\napp.get(\"/a\", (req, res) => res.send(\"ok\"));\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "\"ok\"，因为中间件错误被忽略",
      "无响应挂起连接",
      "404，因为路由从未匹配",
      "500 mid fail，转发错误中间件"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 把中间件 reject promise 转发错误链。四参数处理函数捕获并发 500 错误消息。",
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
    "question": "无 token 头时 GET /admin 发什么？\n\n```\napp.use(\"/admin\", (req, res, next) => {\n  if (!req.get(\"x-token\")) return res.status(401).send(\"no token\");\n  next();\n});\napp.get(\"/admin\", (req, res) => res.send(\"secret\"));\n```",
    "options": [
      "401 no token，路由处理函数从不运行",
      "\"secret\"，因为认证在路由后跑",
      "403 forbidden，因为令牌映射权限",
      "200 空正文"
    ],
    "correctIndex": 0,
    "explanation": "守卫中间件在路由前运行，不调 next 以 401 结束响应。控制永不到 secret 处理函数。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 926,
    "type": "practical",
    "question": "GET /x 时日志行按何序写？\n\n```\napp.use((req, res, next) => { console.log(\"a\"); next(); }, (req, res, next) => { console.log(\"b\"); next(); });\napp.get(\"/x\", (req, res) => res.send(\"done\"));\n```",
    "options": [
      "先 b 后 a，因为函数逆序运行",
      "先 a 后 b，按参数注册序",
      "只有 b，因为后函数取代先",
      "无日志，因为发送早结束链"
    ],
    "correctIndex": 1,
    "explanation": "一 use 调用多函数按序注册。首记日志调 next，后者然后记日志，路由响应前。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 927,
    "type": "practical",
    "question": "此装饰中间件下 GET /me 发什么？\n\n```\napp.use((req, res, next) => { req.user = { name: \"Ada\" }; next(); });\napp.get(\"/me\", (req, res) => res.send(req.user.name));\n```",
    "options": [
      "undefined，因为 req 属性不留",
      "TypeError，因为 req 冻结",
      "\"Ada\"，从上游加属性读",
      "空正文，因为 user 需 session"
    ],
    "correctIndex": 2,
    "explanation": "同一请求对象穿每层，中间件加属性在处理函数可见并发送 Ada。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "request"
    ]
  },
  {
    "id": 928,
    "type": "practical",
    "question": "中间件先结束响应时 GET /page 收什么？\n\n```\napp.use((req, res) => res.send(\"cached\"));\napp.get(\"/page\", (req, res) => res.send(\"fresh\"));\n```",
    "options": [
      "\"fresh\"，因为路由总优先",
      "两正文拼接",
      "500，因为中间件不能发",
      "\"cached\"，路由处理函数不可达"
    ],
    "correctIndex": 3,
    "explanation": "此中间件发响应从不调 next，后层路由完全跳过。每匹配请求收 cached。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 929,
    "type": "practical",
    "question": "此跳过中间件下 GET /public/doc 发什么？\n\n```\napp.use((req, res, next) => {\n  if (req.path.startsWith(\"/public\")) return next();\n  res.status(401).send(\"blocked\");\n});\napp.get(\"/public/doc\", (req, res) => res.send(\"doc\"));\n```",
    "options": [
      "\"doc\"，因为中间件对公共路径调 next()",
      "401 blocked，因为中间件先运行",
      "404，因为无路由 next() 丢路径",
      "重定向 /public"
    ],
    "correctIndex": 0,
    "explanation": "公共路径中间件以 next() 委托而非结束响应。路由然后匹配发文档。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 930,
    "type": "practical",
    "question": "此解析器下 POST text/plain 正文 hello 时 req.body 是什么？\n\n```\napp.use(express.text());\napp.post(\"/echo\", (req, res) => res.send(typeof req.body + \":\" + req.body));\n```",
    "options": [
      "解析为 JSON 对象",
      "\"string:hello\"，因为 text() 留解码字符串",
      "须 toString() 的 Buffer",
      "undefined，因为 text() 只读 GET 正文"
    ],
    "correctIndex": 1,
    "explanation": "express.text 把匹配正文解成 req.body 上字符串。处理函数因此报告字符串类型后跟 hello 载荷。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "body-parsers",
      "request"
    ]
  }
,
  {
    "id": 931,
    "type": "practical",
    "question": "此挂载中间件下 GET /api/items 记什么？\n\n```\napp.use(\"/api\", (req, res, next) => { console.log(req.originalUrl, \"|\", req.url); next(); });\n```",
    "options": [
      "\"/items | /items\"",
      "\"/api/items | /api/items\"",
      "\"/api/items | /items\"，originalUrl 留前缀",
      "\"undefined | /items\""
    ],
    "correctIndex": 2,
    "explanation": "req.originalUrl 保留完整传入 URL，req.url 对下游层去 /api 挂载前缀。日志显两者。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "mounting"
    ]
  },
  {
    "id": 932,
    "type": "practical",
    "question": "启用 trust proxy 且 X-Forwarded-For: 203.0.113.9, 10.0.0.1 时 GET /ips 发什么？\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ips\", (req, res) => res.send(req.ips.join(\",\")));\n```",
    "options": [
      "仅直接代理地址",
      "空字符串，因为 ips 需解析器",
      "\"10.0.0.1,203.0.113.9\"，逆序",
      "\"203.0.113.9,10.0.0.1\"，转发链按序"
    ],
    "correctIndex": 3,
    "explanation": "信任代理让 Express 把 X-Forwarded-For 解析进 ips 数组。join 它复现以原始客户端起的链。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 933,
    "type": "practical",
    "question": "Content-Type application/json 的 POST 下此处理函数发什么？\n\n```\napp.post(\"/in\", (req, res) => res.send(req.is(\"json\") ? \"json body\" : \"other\"));\n```",
    "options": [
      "\"json body\"，因为 Content-Type 匹配 json",
      "\"other\"，因为 is() 读已解析正文",
      "400，因为 is() 对 POST 抛错",
      "正文 undefined"
    ],
    "correctIndex": 0,
    "explanation": "json 简写展开为对 Content-Type 头的 application/json 比较。匹配使 req.is 为真，json body 分支运行。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 934,
    "type": "practical",
    "question": "Accept-Language: de, fr;q=0.8 时处理函数发什么？\n\n```\napp.get(\"/lang\", (req, res) => res.send(req.acceptsLanguages([\"fr\", \"en\"]) || \"none\"));\n```",
    "options": [
      "\"none\"，因为 de 首选但不支持",
      "\"fr\"，头中最佳支持匹配",
      "\"en\"，首支持兜底",
      "原始头 de, fr;q=0.8"
    ],
    "correctIndex": 1,
    "explanation": "协商按头质量序考虑支持语言。de 不支持，所以 q 0.8 的 fr 是最佳支持匹配，胜缺席 en。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 935,
    "type": "practical",
    "question": "客户端发 Referer: https://a.example/form 时 GET /from 发什么？\n\n```\napp.get(\"/from\", (req, res) => res.send(req.get(\"Referrer\") || \"direct\"));\n```",
    "options": [
      "\"direct\"，因为拼写不同",
      "空正文",
      "\"https://a.example/form\"，因为 Referrer 别名 Referer",
      "头查找 500"
    ],
    "correctIndex": 2,
    "explanation": "req.get 把 Referrer 当规范 Referer 头别名。正确拼写查找因此找到浏览器实际发的值。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 936,
    "type": "practical",
    "question": "可信 TLS 代理后带 X-Forwarded-Proto: https 时 GET /s 发什么？\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/s\", (req, res) => res.send(String(req.secure) + \":\" + req.protocol));\n```",
    "options": [
      "\"false:http\"，因为套接字明文 HTTP",
      "\"false:https\"，不一致对",
      "500，因为 secure 需证书",
      "\"true:https\"，取自转发 proto"
    ],
    "correctIndex": 3,
    "explanation": "一可信代理跳时 Express 信 X-Forwarded-Proto，有效协议 https，本请求 req.secure 报 true。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 937,
    "type": "practical",
    "question": "Host: example.com:8443 时 GET /h 发什么？\n\n```\napp.get(\"/h\", (req, res) => res.send(req.hostname));\n```",
    "options": [
      "\"example.com\"，去端口",
      "\"example.com:8443\"",
      "\"8443\"",
      "套接字远程地址"
    ],
    "correctIndex": 0,
    "explanation": "hostname 解析 Host 头并去掉任何端口后缀。处理函数因此尽管显式 8443 端口只发 example.com。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 938,
    "type": "practical",
    "question": "GET /a%20b?x=1 时 req.path 发什么？\n\n```\napp.get(\"/a b\", (req, res) => res.send(req.path));\n```",
    "options": [
      "\"/a b?x=1\"，含查询字符串",
      "\"/a%20b\"，无查询原始 pathname",
      "\"/a b\"，完全解码无查询",
      "空字符串，因为路径已编码"
    ],
    "correctIndex": 1,
    "explanation": "req.path 是当前 URL pathname 部分，不含查询。百分号编码在此原始形态保留。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 939,
    "type": "practical",
    "question": "DELETE 请求时此处理函数发什么？\n\n```\napp.delete(\"/thing\", (req, res) => res.send(req.method));\n```",
    "options": [
      "小写 \"delete\"",
      "undefined，因为 method 需 app.all",
      "\"DELETE\"，请求行方法",
      "路由路径 /thing"
    ],
    "correctIndex": 2,
    "explanation": "req.method 公开请求原样发送的大写 HTTP 动词。DELETE 处理函数因此回 DELETE 给客户端。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "routing"
    ]
  },
  {
    "id": 940,
    "type": "practical",
    "question": "客户端未供 x-token 头时 GET /hdr 发什么？\n\n```\napp.get(\"/hdr\", (req, res) => res.send(req.get(\"x-token\") || \"missing\"));\n```",
    "options": [
      "字符串 \"undefined\"",
      "空 200 正文",
      "req.get 的 500 错误",
      "\"missing\"，因为查找返回 undefined"
    ],
    "correctIndex": 3,
    "explanation": "缺头读为 undefined，假值。兜底表达式因此发字面 missing 响应。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  }
,
  {
    "id": 941,
    "type": "practical",
    "question": "GET /o 发何种内容类型与正文？\n\n```\napp.get(\"/o\", (req, res) => res.send({ ok: true }));\n```",
    "options": [
      "application/json 正文 {\"ok\":true}",
      "text/html 正文 [object Object]",
      "application/octet-stream 原始字节",
      "500，因为 send 需字符串"
    ],
    "correctIndex": 0,
    "explanation": "对象参数委托 res.send 的 JSON 路径。响应带 JSON 内容类型和序列化对象作正文。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 942,
    "type": "practical",
    "question": "此 Buffer 时 GET /bin 发什么？\n\n```\napp.get(\"/bin\", (req, res) => res.send(Buffer.from([1, 2, 3])));\n```",
    "options": [
      "text/html 文本 1,2,3",
      "application/octet-stream 三原始字节",
      "JSON [1,2,3]",
      "空正文，因为 Buffer 是对象"
    ],
    "correctIndex": 1,
    "explanation": "Buffer 以默认 octet-stream 类型作二进制发。三字节原样到客户端，而非 JSON 数组。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 943,
    "type": "practical",
    "question": "GET /j?callback=fn 收何正文？\n\n```\napp.get(\"/j\", (req, res) => res.jsonp({ ok: true }));\n```",
    "options": [
      "{\"ok\":true} 带 JSON 内容类型",
      "命名 fn 的重定向 Location 头",
      "fn({\"ok\":true}) 作 JavaScript",
      "空正文，因为此处不知 callback"
    ],
    "correctIndex": 2,
    "explanation": "jsonp 读 callback 查询参数并包载荷至其调用。正文因此 fn 后跟括号中 JSON。",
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
    "question": "此处理函数时 GET /report 带何处置头？\n\n```\napp.get(\"/report\", (req, res) => res.download(\"/data/report.csv\"));\n```",
    "options": [
      "inline，CSV 页内渲染",
      "根本无处置头",
      "重定向 /data/report.csv",
      "attachment 带文件名 report.csv，提示保存"
    ],
    "correctIndex": 3,
    "explanation": "download 设含 basename 的 Content-Disposition attachment。浏览器因此保存 CSV 而非尝试显示它。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 945,
    "type": "practical",
    "question": "Accept: application/json 请求在此收什么？\n\n```\napp.get(\"/item\", (req, res) => {\n  res.format({\n    \"application/json\": () => res.json({ id: 1 }),\n    \"text/html\": () => res.send(\"<p>1</p>\"),\n  });\n});\n```",
    "options": [
      "JSON 分支正文 {\"id\":1}",
      "HTML 分支，因为它列第二",
      "format() 的 406 Not Acceptable",
      "两正文拼接"
    ],
    "correctIndex": 0,
    "explanation": "format() 把 Accept 头对所供键协商。application/json 匹配首 callback，它以 JSON 正文回答。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 946,
    "type": "practical",
    "question": "同处理函数设头后 GET /t 发什么？\n\n```\napp.get(\"/t\", (req, res) => { res.set(\"X-Token\", \"abc\"); res.send(res.get(\"x-token\")); });\n```",
    "options": [
      "undefined，因为 get 读请求头",
      "\"abc\"，从响应头读回",
      "500，因为头已设",
      "改发客户端 x-token 请求头"
    ],
    "correctIndex": 1,
    "explanation": "res.set 把值存发出响应，res.get 大小写不敏感读回。处理函数以 abc 作正文发。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 947,
    "type": "practical",
    "question": "这两调用产生何 Vary 头？\n\n```\napp.get(\"/v\", (req, res) => { res.vary(\"Accept\"); res.vary(\"Accept-Encoding\"); res.send(\"x\"); });\n```",
    "options": [
      "只有 Accept-Encoding，第二调用覆盖",
      "Accept-Encoding, Accept 逆序",
      "Accept, Accept-Encoding，vary() 累积",
      "重复 Accept 值"
    ],
    "correctIndex": 2,
    "explanation": "每 vary() 调用把其字段加入现有 Vary 集不替换。最终头列 Accept 与 Accept-Encoding 两者。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "performance"
    ]
  },
  {
    "id": 948,
    "type": "practical",
    "question": "此处理函数中 GET /h 报告什么？\n\n```\napp.get(\"/h\", (req, res) => {\n  const before = res.headersSent;\n  res.send(\"body\");\n  console.log(before);\n});\n```",
    "options": [
      "true，因为 send 在读前已排队",
      "undefined，因为 headersSent 仅响应",
      "抛错，因为 headersSent 只读",
      "false，发任何头前捕获"
    ],
    "correctIndex": 3,
    "explanation": "该标志在 send() 刷新任何东西前捕获，那刻仍 false。只有头真正写出后变 true。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 949,
    "type": "practical",
    "question": "请求带 Referer https://a.example/form 到来。res.redirect(\"back\") 做什么？\n\n```\napp.get(\"/again\", (req, res) => res.redirect(\"back\"));\n```",
    "options": [
      "302 重定向到 Referer URL",
      "重定向 /，因为 back 需路由名",
      "200 发前页正文",
      "抛错，因为 back 不是路径"
    ],
    "correctIndex": 0,
    "explanation": "back 目标有 Referer 时经 Referer 头解析。这里 302 Location 指回 https://a.example/form。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 950,
    "type": "practical",
    "question": "GET /gone 收何状态与正文？\n\n```\napp.get(\"/gone\", (req, res) => res.sendStatus(404));\n```",
    "options": [
      "404 空正文",
      "404 文本 Not Found",
      "200 文本 Not Found",
      "404 JSON 错误对象"
    ],
    "correctIndex": 1,
    "explanation": "sendStatus 设状态码并以原因短语作纯文本正文。客户端因此见状态 404 和 Not Found 文本。",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  }
,
  {
    "id": 951,
    "type": "practical",
    "question": "一 router 挂两次时 GET /b/x 发什么？\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"x\"));\napp.use(\"/a\", r);\napp.use(\"/b\", r);\n```",
    "options": [
      "404，因为 router 被 /a 消耗",
      "\"a/x\"，首挂载前缀",
      "\"x\"，经第二挂载分发",
      "重复挂载启动错误"
    ],
    "correctIndex": 2,
    "explanation": "挂载在各前缀注册同一 router 中间件不消耗它。/b 挂载因此匹配 router 内 /x 并发 x。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "router 无匹配路由时 GET /api/other 发什么？\n\n```\nconst r = express.Router();\nr.get(\"/known\", (req, res) => res.send(\"known\"));\napp.use(\"/api\", r);\napp.use(\"/api/other\", (req, res) => res.send(\"app fallback\"));\n```",
    "options": [
      "Express 404，因为前缀匹配 router",
      "\"known\"，唯一 router 路由",
      "未匹配挂载 500",
      "\"app fallback\"，router 穿过后"
    ],
    "correctIndex": 3,
    "explanation": "无匹配 router 路由时控制回挂载后 app 栈。后 /api/other 层然后处理请求。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "此链式 router 路由下 POST /items 发什么？\n\n```\nconst r = express.Router();\nr.route(\"/items\").get((req, res) => res.send(\"list\")).post((req, res) => res.send(\"made\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "\"made\"，来自 route 对象 post 动词",
      "\"list\"，因为 get 先链",
      "404，因为 route() 只支持 GET",
      "router 405"
    ],
    "correctIndex": 0,
    "explanation": "route() 为 /items 建一 Route，链式在其上注册动词。POST 因此分发到 /api 挂载后 post 处理函数。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "哪些请求触发此 router param callback？\n\n```\nconst r = express.Router();\nr.param(\"id\", (req, res, next, id) => { req.seenId = id; next(); });\nr.get(\"/users/:id\", (req, res) => res.send(req.seenId));\nr.get(\"/teams/:name\", (req, res) => res.send(\"team\"));\napp.use(r);\n```",
    "options": [
      "两路由，因为 param callback 注册即全局",
      "只有 /users/:id，含 id 参数的 router 路由",
      "都无，因为 param 需 app 非 router",
      "仅路由注册时启动"
    ],
    "correctIndex": 1,
    "explanation": "router.param 在同 router 内声明 :id 的匹配路由前发。teams 路由用 :name，callback 从不为它运行。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "无路径 router 挂载时 GET /x 发什么？\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"root x\"));\napp.use(r);\n```",
    "options": [
      "404，因为需要前缀",
      "\"x\"，来自去前缀",
      "\"root x\"，挂在根前缀",
      "重定向 /x"
    ],
    "correctIndex": 2,
    "explanation": "无路径挂载把 router 放 /，其 /x 路由匹配完整请求路径发 root x。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "router 无错误处理函数时 GET /api/boom 由何回答？\n\n```\nconst r = express.Router();\nr.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\napp.use(\"/api\", r);\napp.use((err, req, res, next) => res.status(500).send(\"app caught\"));\n```",
    "options": [
      "只有默认 Express 错误页",
      "404，因为 router 错误被吞",
      "router boom 处理函数再运行",
      "500 app caught，来自挂载后 app 错误中间件"
    ],
    "correctIndex": 3,
    "explanation": "错误经其挂载层退出 router 进 app 栈。挂载后 app 四参数处理函数捕获并发 app caught。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "error-handling"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "此 router 本地守卫下 GET /panel 发什么？\n\n```\nconst r = express.Router();\nr.use(\"/admin\", (req, res, next) => { req.area = \"admin\"; next(); });\nr.get(\"/admin/panel\", (req, res) => res.send(req.area));\nr.get(\"/panel\", (req, res) => res.send(req.area || \"none\"));\n```",
    "options": [
      "\"none\"，因为守卫只匹配 /admin 子路径",
      "\"admin\"，因为 router 中间件适用全路由",
      "undefined 作空正文发",
      "守卫 401"
    ],
    "correctIndex": 0,
    "explanation": "守卫挂在 router 内 /admin，所以 /panel 绕它。req.area 从不设，发兜底 none。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "大小写敏感 router 下 GET /Users 收什么？\n\n```\nconst r = express.Router({ caseSensitive: true });\nr.get(\"/users\", (req, res) => res.send(\"users\"));\napp.use(\"/api\", r);\napp.use((req, res) => res.status(404).send(\"missing\"));\n```",
    "options": [
      "\"users\"，因为 router 忽略大小写选项",
      "404 missing，因为 /Users 大小写不同",
      "301 重定向 /users",
      "不合层 500"
    ],
    "correctIndex": 1,
    "explanation": "caseSensitive router 选项让本 router 内层匹配大小写敏感。/Users 因此错过路由穿到 404 处理函数。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "两顺序资源 router 下 GET /api/posts 发什么？\n\n```\nconst users = express.Router();\nusers.get(\"/users\", (req, res) => res.send(\"users\"));\nconst posts = express.Router();\nposts.get(\"/posts\", (req, res) => res.send(\"posts\"));\napp.use(\"/api\", users, posts);\n```",
    "options": [
      "404，因为前缀后只许一 router",
      "\"users\"，来自首挂载 router",
      "\"posts\"，穿 users router 进 posts",
      "多 router 启动错误"
    ],
    "correctIndex": 2,
    "explanation": "两 router 按序在 /api 注册为中间件。users router 找不到 /posts 路由，把控制传 posts router，它回答。",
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
    "question": "挂载 router 内 GET /api/x 从何发？\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(req.baseUrl + \" \" + req.url));\napp.use(\"/api\", r);\n```",
    "options": [
      "\"/api/x /api/x\"",
      "\" /api/x\" baseUrl 空",
      "\"/x /api\" 逆序",
      "\"/api /x\"，前缀在 baseUrl，剩余在 url"
    ],
    "correctIndex": 3,
    "explanation": "router 内 req.baseUrl 记录 /api 挂载前缀，req.url 去至剩余。拼接复现原始路径。",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting",
      "request"
    ]
  }
,
  {
    "id": 961,
    "type": "practical",
    "question": "两链错误处理函数下 GET /x 发什么？\n\n```\napp.get(\"/x\", (req, res, next) => next(new Error(\"first fail\")));\napp.use((err, req, res, next) => next(err));\napp.use((err, req, res, next) => res.status(500).send(\"second handled\"));\n```",
    "options": [
      "500 second handled，首错误处理函数委托后",
      "500 first fail，仅来自抛消息",
      "404，因为委托丢错误",
      "挂起，因为两错误处理函数冲突"
    ],
    "correctIndex": 0,
    "explanation": "首错误处理函数调 next(err)，推进下一四参数层。第二处理函数以自身消息结束响应。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "此带码错误且无自定义处理函数时 GET /admin 发何状态？\n\n```\napp.get(\"/admin\", (req, res, next) => { const e = new Error(\"no\"); e.status = 403; next(e); });\n```",
    "options": [
      "500，因为只有自定义处理函数读 status",
      "403，因为内置处理函数尊 err.status",
      "404，因为无路由匹配错误",
      "200 空正文"
    ],
    "correctIndex": 1,
    "explanation": "无自定义错误中间件时内置最终处理函数运行并取错误上附状态。响应因此用 403。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "首错误处理函数抛新错误时 GET /x 由何回答？\n\n```\napp.get(\"/x\", (req, res, next) => next(new Error(\"orig\")));\napp.use((err, req, res, next) => { throw new Error(\"handler fail\"); });\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "500 orig 来自首错误",
      "只有内置堆栈页",
      "500 handler fail 来自第二错误处理函数",
      "失败处理函数 404"
    ],
    "correctIndex": 2,
    "explanation": "错误处理函数内抛错在该层造新错误。下一错误处理函数收 handler fail 并以其作正文发。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "中间件先抛错误时 GET /thing 发什么？\n\n```\napp.use((req, res, next) => next(Object.assign(new Error(\"blocked\"), { status: 401 })));\napp.get(\"/thing\", (req, res) => res.send(\"thing\"));\n```",
    "options": [
      "\"thing\"，因为路由在错误检查前跑",
      "状态 200 \"blocked\"",
      "404 因为路由静默跳过",
      "401 来自用 err.status 的内置处理函数"
    ],
    "correctIndex": 3,
    "explanation": "next(err) 跳普通层包括路由。无自定义错误处理函数时内置处理函数用附 401 状态。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "错误处理函数前 JSON 兜底时 GET /missing 发什么？\n\n```\napp.get(\"/here\", (req, res) => res.send(\"here\"));\napp.use((req, res, next) => next(Object.assign(new Error(\"missing\"), { status: 404 })));\napp.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message }));\n```",
    "options": [
      "404 JSON {\"error\":\"missing\"}",
      "Express HTML 404 页",
      "500 带堆栈",
      "\"here\"，因为兜底匹配每路径"
    ],
    "correctIndex": 0,
    "explanation": "兜底造 404 错误并转发。最终处理函数读 err.status 并序列化消息为 JSON。",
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
    "question": "生产中此通用处理函数下 GET /db 发什么？\n\n```\napp.get(\"/db\", (req, res, next) => next(new Error(\"dsn leaked in message\")));\napp.use((err, req, res, next) => { console.error(err); res.status(500).send(\"server problem\"); });\n```",
    "options": [
      "500 带完整错误消息与堆栈",
      "500 server problem，细节留服务器日志",
      "404 server problem",
      "200 带已记错误"
    ],
    "correctIndex": 1,
    "explanation": "处理函数服务端记详细错误，发通用客户端消息。客户端只知服务器问题发生。",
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
    "question": "router 本地错误处理函数时 GET /r/boom 发什么？\n\n```\nconst r = express.Router();\nr.get(\"/boom\", () => { throw new Error(\"router boom\"); });\nr.use((err, req, res, next) => res.status(500).send(\"router caught\"));\napp.use(\"/r\", r);\napp.use((err, req, res, next) => res.send(\"app caught\"));\n```",
    "options": [
      "\"app caught\"，因为 app 处理函数总胜",
      "内置 Express 错误页",
      "500 router caught，先在 router 内处理",
      "404 因为抛错跳 router"
    ],
    "correctIndex": 2,
    "explanation": "同步 throw 在 router 层进错误链。其本地四参数处理函数先遇并发 router caught。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "router"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "此处理函数下 GET /busy 发何状态？\n\n```\napp.get(\"/busy\", (req, res, next) => next(Object.assign(new Error(\"later\"), { status: 503 })));\napp.use((err, req, res, next) => res.set(\"Retry-After\", \"30\").status(err.status || 500).send(\"try later\"));\n```",
    "options": [
      "500，因为 Retry-After 覆盖状态",
      "200 try later",
      "404 try later",
      "503 try later 带 Retry-After 头"
    ],
    "correctIndex": 3,
    "explanation": "处理函数链 Retry-After 头和取自 err.status 的状态。客户端见 503 try later 加重试指引。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "POST 带此解析器错误处理函数畸形 JSON 发来。由何响应？\n\n```\napp.use(express.json());\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"bad input\"));\n```",
    "options": [
      "400 bad input，来自到达处理函数的解析器错误",
      "路由以空正文发 in",
      "只有内置处理函数 500",
      "挂起，因为解析器吞错误"
    ],
    "correctIndex": 0,
    "explanation": "畸形 JSON 使 express.json 转发带状态 400 的 SyntaxError。错误处理函数读该状态并发 bad input。",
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
    "question": "处理函数委托前查 headersSent 时 GET /late 发什么？\n\n```\napp.get(\"/late\", (req, res, next) => next(new Error(\"late fail\")));\napp.use((err, req, res, next) => {\n  if (res.headersSent) return next(err);\n  res.status(500).send(\"handled early\");\n});\n```",
    "options": [
      "首响应后追加第二 500",
      "500 handled early，因为头未发",
      "404 handled early",
      "空 200，因为 headersSent 短路"
    ],
    "correctIndex": 1,
    "explanation": "错误处理函数运行时无头已写，所以 headersSent false。处理函数仍可设 500 正常发。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  }
,
  {
    "id": 971,
    "type": "practical",
    "question": "GET /assets/app.css 服务哪个文件？\n\n```\napp.use(\"/assets\", express.static(path.join(__dirname, \"public\")));\n```",
    "options": [
      "public/assets/app.css",
      "无文件，因为 static 不能挂路径",
      "public/app.css，挂载前缀去后",
      "项目根 app.css"
    ],
    "correctIndex": 2,
    "explanation": "/assets 前缀在 serve-static 解析剩余前去掉。它因此在 public 根目录直接找 app.css。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "mounting"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "只有 page.html 存在时 GET /page 服务什么？\n\n```\napp.use(express.static(\"public\", { extensions: [\"html\"] }));\n```",
    "options": [
      "404，因为 /page 无扩展名",
      "总重定向 /page.html",
      "目录列表",
      "经 extensions 兜底的 page.html"
    ],
    "correctIndex": 3,
    "explanation": "extensions 选项以每所列后缀重试查找。/page 因此解析到静态根内 page.html。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "dotfiles 忽略且有兜底路由时 GET /.secret 由何回答？\n\n```\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\napp.get(\"/.secret\", (req, res) => res.send(\"fallback\"));\n```",
    "options": [
      "\"fallback\"，因为 ignore 当文件缺席行",
      "serve-static 403",
      "public/.secret 内容",
      "404 无兜底咨询"
    ],
    "correctIndex": 0,
    "explanation": "ignore 让静态层把请求向后传而非拒绝。后路由因此处理 /.secret 并发 fallback。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "此 setHeaders 钩子下 GET /app.js 带何头？\n\n```\napp.use(express.static(\"public\", { setHeaders: (res) => res.set(\"X-Static\", \"yes\") }));\n```",
    "options": [
      "只有 X-Static，取代全部默认",
      "X-Static: yes 随正常静态头",
      "无头，因为 setHeaders 取代服务",
      "仅 POST 请求 X-Static"
    ],
    "correctIndex": 1,
    "explanation": "setHeaders 每服务文件加应用头，不禁用 serve-static 默认。响应保留通常缓存头加 X-Static。",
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
    "question": "etag 禁用时 GET /app.css 缺什么？\n\n```\napp.use(express.static(\"public\", { etag: false }));\n```",
    "options": [
      "Content-Type",
      "Content-Length",
      "ETag 验证符头",
      "文件正文本身"
    ],
    "correctIndex": 2,
    "explanation": "设 etag false 压制服务文件验证符生成。正文和内容头仍发，只是无 ETag。",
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
    "question": "匹配文件存在时 POST /style.css 由何处理？\n\n```\napp.use(express.static(\"public\"));\napp.post(\"/style.css\", (req, res) => res.send(\"posted\"));\n```",
    "options": [
      "静态文件，因为文件每方法胜",
      "serve-static 405",
      "静态空响应",
      "POST 路由，因为 static 只服务 GET HEAD"
    ],
    "correctIndex": 3,
    "explanation": "serve-static 忽略 POST 穿过。后同路径 POST 路由因此运行发 posted。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "routing"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "文件 public/exists 存在。GET /exists 发什么？\n\n```\napp.use(express.static(\"public\"));\napp.get(\"/exists\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "文件内容，因为 static 先注册并响应",
      "\"route\"，因为显式路由胜文件",
      "路由文件各半",
      "404，因为文件路由碰撞"
    ],
    "correctIndex": 0,
    "explanation": "静态中间件先运行，文件匹配时结束响应。文件存在时同路径后路由被遮。",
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
    "question": "这里 GET /app.css 带何 Cache-Control？\n\n```\napp.use(express.static(\"public\", { maxAge: 0 }));\n```",
    "options": [
      "max-age=31536000 immutable",
      "max-age=0，要求再验证",
      "无缓存头",
      "默认覆盖 max-age=3600"
    ],
    "correctIndex": 1,
    "explanation": "maxAge 选项作 max-age 发出。零标响应立即陈旧，缓存复用前须再验证。",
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
    "question": "public/docs/index.html 存在时 GET /docs（无尾斜杠）收什么？\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "直接 200 index 文件",
      "404，因为路径非目录请求",
      "重定向 /docs/，后继请求 index",
      "目录列表"
    ],
    "correctIndex": 2,
    "explanation": "默认重定向选项把无尾斜杠目录请求发斜杠形式。index 内相对链接因此正确解析。",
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
    "question": "public 无此文件时 GET /dynamic 由何回答？\n\n```\napp.use(express.static(\"public\"));\napp.get(\"/dynamic\", (req, res) => res.send(\"dynamic\"));\n```",
    "options": [
      "serve-static 404，默认禁穿过",
      "空 200 正文",
      "public 的 index.html",
      "\"dynamic\"，因为静态默认未命中穿过"
    ],
    "correctIndex": 3,
    "explanation": "默认穿过让未匹配请求继续后层。动态路由然后匹配并发其响应。",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware",
      "routing"
    ]
  }
,
  {
    "id": 981,
    "type": "practical",
    "question": "类型检查下 GET /user/42 发什么？\n\n```\napp.get(\"/user/:id\", (req, res) => res.send(typeof req.params.id));\n```",
    "options": [
      "\"string\"，因为捕获是文本",
      "\"number\"，因为 42 似数字",
      "\"undefined\"，因为 params 需解析",
      "\"object\"，因为 params 是对象"
    ],
    "correctIndex": 0,
    "explanation": "捕获片段不论内容都以字符串到达。typeof 检查因此对 42 捕获报 string。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "request"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "GET /a/1/b/2 发何 JSON？\n\n```\napp.get(\"/a/:x/b/:y\", (req, res) => res.json(req.params));\n```",
    "options": [
      "{\"x\":\"1\"} 只有首参数",
      "{\"x\":\"1\",\"y\":\"2\"} 两命名捕获全",
      "{\"0\":\"1\",\"1\":\"2\"} 位置式",
      "数组 [\"1\",\"2\"]"
    ],
    "correctIndex": 1,
    "explanation": "模式每命名片段成一键。处理函数序列化 x 与 y 及其捕获字符串值两者。",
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
    "question": "此可选片段下 GET /user 发什么？\n\n```\napp.get(\"/user/{:id}\", (req, res) => res.send(req.params.id || \"anonymous\"));\n```",
    "options": [
      "404 因为片段缺席",
      "空正文",
      "\"anonymous\"，因为可选 id undefined",
      "字符串 \"undefined\""
    ],
    "correctIndex": 2,
    "explanation": "花括号片段可全省略，留 params.id undefined。兜底表达式因此发 anonymous。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "通配符下 GET /files/x/y/z.txt 发什么？\n\n```\napp.get(\"/files/*splat\", (req, res) => res.send(req.params.splat));\n```",
    "options": [
      "\"z.txt\"，仅最后片段",
      "\"*.txt\"，未匹配尾模式",
      "undefined",
      "\"x/y/z.txt\"，/files/ 后全剩余"
    ],
    "correctIndex": 3,
    "explanation": "命名通配符捕获含斜杠整个剩余。此 URL 剩余是 x/y/z.txt。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "捕获词下 GET /q/a+b 发什么？\n\n```\napp.get(\"/q/:term\", (req, res) => res.send(req.params.term));\n```",
    "options": [
      "\"a+b\"，路径保留字面加号",
      "\"a b\"，加号解空格",
      "加号字符 400",
      "空词"
    ],
    "correctIndex": 0,
    "explanation": "加号解码适用表单和查询数据，非路径片段。捕获词因此保留加号完好。",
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
    "question": "GET /user/7?id=99 时 params 发什么？\n\n```\napp.get(\"/user/:id\", (req, res) => res.send(req.params.id + \"/\" + req.query.id));\n```",
    "options": [
      "\"99/7\"，因为 query 覆盖路径",
      "\"7/99\"，每来源自有对象",
      "\"7/7\"，参数复制",
      "undefined/99"
    ],
    "correctIndex": 1,
    "explanation": "路径与查询值即同名也在单独请求对象。处理函数打印路径捕获 7 后跟查询值 99。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "query"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "此实体守卫 param callback 下 GET /item/404 发什么？\n\n```\nconst items = { 1: \"pen\" };\napp.param(\"id\", (req, res, next, id) => {\n  if (!items[id]) return res.status(404).send(\"no item\");\n  next();\n});\napp.get(\"/item/:id\", (req, res) => res.send(items[req.params.id]));\n```",
    "options": [
      "200 正文 undefined 来自处理函数",
      "缺键 500",
      "404 no item，处理函数从不运行",
      "兜底查找 \"pen\""
    ],
    "correctIndex": 2,
    "explanation": "param callback 调 next 前响应拒绝未知 id。该请求处理函数全跳过。",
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
    "question": "param callback 转换后 GET /n/21 发何 JSON？\n\n```\napp.param(\"id\", (req, res, next, id) => { req.doubled = Number(id) * 2; next(); });\napp.get(\"/n/:id\", (req, res) => res.json({ doubled: req.doubled, type: typeof req.doubled }));\n```",
    "options": [
      "{\"doubled\":\"42\",\"type\":\"string\"}",
      "{\"doubled\":null,\"type\":\"object\"}",
      "500，因为 param callback 不能存数字",
      "{\"doubled\":42,\"type\":\"number\"}"
    ],
    "correctIndex": 3,
    "explanation": "callback 用 Number 转字符串捕获并把结果存 req。处理函数然后序列化数字 42 类型 number。",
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
    "question": "子启用 mergeParams 时 GET /org/9/todos 发什么？\n\n```\nconst child = express.Router({ mergeParams: true });\nchild.get(\"/todos\", (req, res) => res.send(req.params.orgId));\napp.use(\"/org/:orgId\", child);\n```",
    "options": [
      "\"9\"，继承自挂载路径参数",
      "undefined，因为父 params 从不继承",
      "404 因为子无 orgId 路由",
      "完整路径 /org/9/todos"
    ],
    "correctIndex": 0,
    "explanation": "mergeParams true 把挂载路径捕获参数带入子 router。处理函数因此见 orgId 为 9。",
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
    "question": "数字约束捕获下 GET /n/007 发什么？\n\n```\napp.get(\"/n/:id(\\d+)\", (req, res) => res.send(req.params.id));\n```",
    "options": [
      "\"7\"，数字归一",
      "\"007\"，原样保留捕获文本",
      "404 因为前导零无效",
      "空正文"
    ],
    "correctIndex": 1,
    "explanation": "数字约束匹配，Express 存原始片段文本。前导零存活，因为不做数值转换。",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  }
,
  {
    "id": 991,
    "type": "practical",
    "question": "默认解析器下 GET /s?a[b][c]=1 发何 JSON？\n\n```\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "{\"a[b][c]\":\"1\"} 一扁平键",
      "{} 因为深键被丢",
      "{\"a\":{\"b\":{\"c\":\"1\"}}} 按括号嵌套",
      "[\"1\"] 数组"
    ],
    "correctIndex": 2,
    "explanation": "默认 extended qs 解析器从方括号记法建嵌套对象。值落三层深为字符串 1。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "GET /s?tags[]=a&tags[]=b 从拼接值发什么？\n\n```\napp.get(\"/s\", (req, res) => res.send((req.query.tags || []).join(\"-\")));\n```",
    "options": [
      "\"a\" 只保留最后一个 tags",
      "空字符串，因为 tags 此处扁平",
      "TypeError，因为 join 需正文",
      "\"a-b\" 从两括号值收集"
    ],
    "correctIndex": 3,
    "explanation": "空括号把值累积进 tags 下数组。join 该数组为两提交值产生 a-b。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "自定义解析函数下 GET /s?x=9 发什么？\n\n```\napp.set(\"query parser\", () => ({ fixed: 1 }));\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "{\"fixed\":1} 自定义解析器返回",
      "{\"x\":\"9\"} 来自真实查询串",
      "{} 因为自定义解析器禁用 query",
      "函数解析器启动错误"
    ],
    "correctIndex": 0,
    "explanation": "函数查询解析器完全取代内置解析，其返回值成 req.query。处理函数因此序列化固定对象。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "GET /s?page=2 从类型与值发什么？\n\n```\napp.get(\"/s\", (req, res) => res.send(typeof req.query.page + \":\" + req.query.page));\n```",
    "options": [
      "\"number:2\"",
      "\"string:2\"，因为查询值是文本",
      "\"undefined:2\"",
      "\"object:2\""
    ],
    "correctIndex": 1,
    "explanation": "解析器标量产字符串，所以文本似数字 typeof 仍报 string。处理函数然后打印 string:2。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "无查询串时 GET /s 发何 JSON？\n\n```\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "null",
      "空字符串",
      "{} 空对象",
      "500 因为 query undefined"
    ],
    "correctIndex": 2,
    "explanation": "Express 在 URL 无查询串时仍公开对象。序列化它得空对象 {} 而非 null。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "严格检查下 GET /s?active=true 发什么？\n\n```\napp.get(\"/s\", (req, res) => res.send(req.query.active === true ? \"bool\" : typeof req.query.active));\n```",
    "options": [
      "\"bool\"，因为 true 解析为布尔",
      "\"undefined\"，因为布尔需正文",
      "解析器 400",
      "\"string\"，因为值保持文本"
    ],
    "correctIndex": 3,
    "explanation": "文本 true 不强制转布尔，严格比较失败。typeof 分支因此报 string 代替。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "GET /s?q=node&q=express 从数组长发什么？\n\n```\napp.get(\"/s\", (req, res) => res.send(String(req.query.q.length) + \":\" + req.query.q[1]));\n```",
    "options": [
      "\"2:express\"，两收集字符串值",
      "\"5:express\"，单字符串 node 长",
      "\"1:express\"，只保留最后",
      "TypeError，因为 q 不可索引"
    ],
    "correctIndex": 0,
    "explanation": "重复 q 把两值收成长度二数组。索引 1 是第二次提交 express。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "简单解析器下 GET /s?a=1&a=2 发什么？\n\n```\napp.set(\"query parser\", \"simple\");\napp.get(\"/s\", (req, res) => res.send(Array.isArray(req.query.a) ? req.query.a.join(\"+\") : req.query.a));\n```",
    "options": [
      "\"1\"，只保留首值",
      "\"1+2\"，querystring 也把重复收成数组",
      "嵌套对象",
      "空正文"
    ],
    "correctIndex": 1,
    "explanation": "Node querystring 像 qs 一样把重复键收成数组，主要在括号嵌套不同。join 因此得 1+2。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "POST /s?q=fromurl 携 JSON 正文 {\"q\":\"frombody\"} 时此处理函数发什么？\n\n```\napp.use(express.json());\napp.post(\"/s\", (req, res) => res.send(req.query.q + \"/\" + req.body.q));\n```",
    "options": [
      "\"frombody/frombody\" 从正文合并",
      "\"fromurl/fromurl\"",
      "\"fromurl/frombody\"，query 与正文分开",
      "undefined 值因为基础冲突"
    ],
    "correctIndex": 2,
    "explanation": "req.query 从 URL 解析，req.body 来自 JSON 解析器。拼接它们显 fromurl 先，frombody 后。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "body-parsers"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "简单解析器下 GET /s?user[name]=Ada 发什么？\n\n```\napp.set(\"query parser\", \"simple\");\napp.get(\"/s\", (req, res) => res.send(req.query[\"user[name]\"] || \"flat missing\"));\n```",
    "options": [
      "\"Ada\"，仅键嵌套后",
      "\"flat missing\"，因为 simple 丢方括号",
      "对象打印 [object Object]",
      "\"Ada\"，保留字面扁平键 user[name]"
    ],
    "correctIndex": 3,
    "explanation": "简单解析器不解释括号，完整键 user[name] 持值。读该字面键返回 Ada。",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  }
,
  {
    "id": 1001,
    "type": "practical",
    "question": "路由在解析器前注册时 JSON POST 发什么？\n\n```\napp.post(\"/in\", (req, res) => res.send(typeof req.body));\napp.use(express.json());\n```",
    "options": [
      "\"undefined\"，因为路由在解析器前跑",
      "\"object\" 带已解析 JSON 字段",
      "400 语法错误",
      "原始 JSON 字符串"
    ],
    "correctIndex": 0,
    "explanation": "路由在解析器层到达前响应，req.body 从未填充。typeof 因此报 undefined。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "25 字节 JSON 正文贴到 10 字节限额时错误状态变何？\n\n```\napp.use(express.json({ limit: \"10b\" }));\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"too big\"));\n```",
    "options": [
      "200 in，截至 10 字节",
      "413 too big，来自解析器限额错误",
      "400 too big",
      "500 too big 因为限额是服务器错误"
    ],
    "correctIndex": 1,
    "explanation": "解析器字节超限时中止并转发 413 错误。处理函数读 err.status 以该码答 too big。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "error-handling"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "Content-Type application/vnd.api+json 且此解析器 POST 时 req.body.a 是什么？\n\n```\napp.use(express.json({ type: \"application/vnd.api+json\" }));\napp.post(\"/in\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "undefined，因为只有 application/json 解析",
      "原始正文字符串",
      "\"1\" 供应商类型下解析为 JSON",
      "415 Unsupported Media Type 错误"
    ],
    "correctIndex": 2,
    "explanation": "type 选项重定义 JSON 解析器接受哪种内容类型。供应商类型因此解析，body.a 读 1 的字符串形态。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "客户端贴 gzip 压缩 JSON 正文 {\"a\":5} 带 Content-Encoding gzip 时处理函数读什么？\n\n```\napp.use(express.json());\napp.post(\"/in\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "undefined 因为 gzip 字节不是 JSON 文本",
      "压缩字节语法错误 400",
      "压缩长为数字",
      "\"5\"，解析前自动胀回"
    ],
    "correctIndex": 3,
    "explanation": "body-parser 默认解析前胀 gzip 载荷。处理函数因此见解压对象 a 等于 5。",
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
    "question": "verify 抛错时 JSON POST 由何回答？\n\n```\napp.use(express.json({ verify: () => { throw new Error(\"bad signature\"); } }));\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "错误处理函数 400 bad signature",
      "200 in，因为 verify 错误被忽略",
      "verify 钩子 413",
      "待路由处理挂起"
    ],
    "correctIndex": 0,
    "explanation": "verify 内异常像解析失败转发，跳路由。错误处理函数发 400 抛消息。",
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
    "question": "此 reviver 下 {\"name\":\"ada\"} 时 req.body.name 变何？\n\n```\nconst reviver = (k, v) => (k === \"name\" ? String(v).toUpperCase() : v);\napp.use(express.json({ reviver }));\napp.post(\"/in\", (req, res) => res.send(req.body.name));\n```",
    "options": [
      "\"ada\" 不变",
      "\"ADA\"，解析时 reviver 转换",
      "undefined，因为 reviver 破解析",
      "reviver 选项 500"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse 每成员调 reviver，name 分支把值大写。处理函数因此收 ADA。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "两解析器都注册时 POST text/plain 正文 hello 时 req.body 是什么？\n\n```\napp.use(express.json());\napp.use(express.text());\napp.post(\"/in\", (req, res) => res.send(typeof req.body + \":\" + req.body));\n```",
    "options": [
      "\"object:[object Object]\" 来自 JSON 解析器",
      "undefined，因为首解析器消耗它",
      "\"string:hello\" 来自 JSON 跳过后 text 解析器",
      "415 错误因为类型冲突"
    ],
    "correctIndex": 2,
    "explanation": "JSON 解析器不读流跳过 text/plain，留给 express.text。处理函数因此报 hello 文本字符串正文。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "raw 解析器下 POST 正文 abc 时此处理函数收什么？\n\n```\napp.use(express.raw({ type: \"*/*\" }));\napp.post(\"/in\", (req, res) => res.send(req.body.toString() + \":\" + req.body.length));\n```",
    "options": [
      "\"[object Object]:undefined\" 来自已解析对象",
      "JSON 语法错误",
      "undefined 因为 raw 需 multipart",
      "\"abc:3\" 来自 Buffer 正文"
    ],
    "correctIndex": 3,
    "explanation": "express.raw 把匹配正文留 Buffer。转它显 abc 载荷和三字节长。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "POST 带空格 JSON { \"a\" : 1 } 时 verify 见什么？\n\n```\nlet seen = 0;\napp.use(express.json({ verify: (req, res, buf) => { seen = buf.length; } }));\napp.post(\"/in\", (req, res) => res.send(String(seen)));\n```",
    "options": [
      "11，含空格原始缓冲字节数",
      "0，因为 verify 在处理函数后跑",
      "7，紧凑 JSON 长",
      "字符串 undefined"
    ],
    "correctIndex": 0,
    "explanation": "verify 钩子解析前收未碰原始 buffer，含空格。该载荷 buffer 十一字节长。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "只有路径作用 JSON 解析器存在时 POST /form 怎样？\n\n```\napp.use(\"/api\", express.json());\napp.post(\"/form\", (req, res) => res.send(typeof req.body));\napp.post(\"/api/form\", (req, res) => res.send(typeof req.body));\n```",
    "options": [
      "两处理 typeof object，解析器全 app 适用",
      "/form 处理函数无已解析正文运行，/api/form 已解析",
      "两处理都 undefined 因为路径挂载禁用解析器",
      "Express 未解析路由 500"
    ],
    "correctIndex": 1,
    "explanation": "解析器只挂 /api 下，该前缀外跳过它。只有 /api/form 处理函数收已填正文。",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "mounting",
      "middleware"
    ]
  }
,
  {
    "id": 1011,
    "type": "practical",
    "question": "此处理函数对 JSON 数组正文 [1,2,3] 发什么？\n\n```\napp.use(express.json());\napp.post(\"/arr\", (req, res) => res.send(String(req.body[2])));\n```",
    "options": [
      "undefined，因为 strict 模式拒数组",
      "400 语法错误",
      "\"3\"，索引顶层数组正文",
      "\"[object Object]\" 来自对象正文"
    ],
    "correctIndex": 2,
    "explanation": "Strict 模式接受数组作顶层正文。已解析数组索引 2 是数字 3，以字符串形态发。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "strict 禁用时已贴 JSON 字符串 \"hello\" 产生什么？\n\n```\napp.use(express.json({ strict: false }));\napp.post(\"/s\", (req, res) => res.send(typeof req.body + \":\" + req.body));\n```",
    "options": [
      "400 错误来自此处关闭的 strict 模式",
      "包字符串的对象",
      "undefined 因为字符串需 urlencoded",
      "\"string:hello\" 作原始值正文"
    ],
    "correctIndex": 3,
    "explanation": "设 strict false 解除只容器规则，解码字符串原始值成 req.body。处理函数报其类型与文本。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "此处理函数对正文 {\"a\":1,\"a\":2} 发什么？\n\n```\napp.use(express.json());\napp.post(\"/dup\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "\"2\"，最后重复覆盖",
      "\"1\"，首重复胜",
      "400 重复键错误",
      "\"1,2\" 合并值"
    ],
    "correctIndex": 0,
    "explanation": "JSON.parse 顺序赋成员，第二 a 取代第一。处理函数读存活值 2。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "POST 发 Content-Type application/json; charset=utf-8 带正文 {\"a\":7} 时 req.body.a 是什么？\n\n```\napp.use(express.json());\napp.post(\"/c\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "undefined，因为 charset 挡匹配",
      "\"7\"，尽管有 charset 参数仍解析",
      "415 不支持媒体类型错误",
      "\"application/json\" 作正文"
    ],
    "correctIndex": 1,
    "explanation": "媒体类型匹配忽略如 charset 参数。正文因此解析，a 读 7。",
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
    "question": "处理函数发循环对象时 GET /circ 由何回答？\n\n```\napp.get(\"/circ\", (req, res) => { const o = {}; o.self = o; res.json(o); });\napp.use((err, req, res, next) => res.status(500).send(\"json failed\"));\n```",
    "options": [
      "200，self 键丢弃",
      "截断循环的 JSON 正文",
      "500 json failed，stringify 抛并作错误捕获",
      "无响应进程崩"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify 对循环结构抛错，同步 throw 到达错误中间件。处理函数回 500 json failed。",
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
    "question": "此带 toJSON 对象时 GET /me 发何正文？\n\n```\napp.get(\"/me\", (req, res) => res.json({ name: \"Ada\", toJSON() { return { display: this.name }; } }));\n```",
    "options": [
      "{\"name\":\"Ada\"} 忽略 toJSON",
      "空对象",
      "500 因为函数不能序列化",
      "{\"display\":\"Ada\"} 来自自定义 toJSON 结果"
    ],
    "correctIndex": 3,
    "explanation": "res.json 用 JSON.stringify，有时调 toJSON。序列化正文因此只含 display 字段。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "JSON 正文带 UTF-8 BOM 前缀到达时此处理函数发什么？\n\n```\napp.use(express.json());\napp.post(\"/bom\", (req, res) => res.send(String(req.body.ok)));\n```",
    "options": [
      "\"true\"，因为解析器先去 BOM",
      "BOM 畸形 JSON 400",
      "undefined 因为 BOM 正文跳解析",
      "BOM 字符作正文"
    ],
    "correctIndex": 0,
    "explanation": "body-parser 调 JSON.parse 前去开头 BOM。ok 字段因此正常读真值。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "空白围 JSON 正文在此产生什么？\n\n```\napp.use(express.json());\napp.post(\"/w\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "边空白 400 错误",
      "已解析 a 值，因为 JSON 允许周围空白",
      "undefined 因为边空白挡解析",
      "边空白复制进字符串字段"
    ],
    "correctIndex": 1,
    "explanation": "文档周围不显著空白是合法 JSON。解析器接受带边空白正文，a 持通常值。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "此处理函数对已贴正文 {\"note\":null} 发什么？\n\n```\napp.use(express.json());\napp.post(\"/n\", (req, res) => res.send(String(req.body.note) + \":\" + (req.body.note === null)));\n```",
    "options": [
      "\"undefined:false\"，因为 null 成员被丢",
      "\"object:true\" 对已解析 null",
      "\"null:true\"，保留显式 null",
      "400 因为 null 不是合法 JSON"
    ],
    "correctIndex": 2,
    "explanation": "JSON null 成员以 null 值存活解析。字符串转换打印 null，严格相等分支报 true。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "json spaces 设 0 时 GET /flat 正文如何格式化？\n\n```\napp.set(\"json spaces\", 0);\napp.get(\"/flat\", (req, res) => res.json({ a: 1, b: 2 }));\n```",
    "options": [
      "多行美化打印",
      "包成带边 callback 调用",
      "每键 HTML 转义发",
      "一行紧凑无加缩进"
    ],
    "correctIndex": 3,
    "explanation": "json spaces 0 在 stringify 禁美化缩进。载荷因此一行紧凑发。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response",
      "app"
    ]
  }
,
  {
    "id": 1021,
    "type": "practical",
    "question": "扁平解析下表单正文 a[b]=c 时此处理函数发什么？\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(req.body[\"a[b]\"] || \"missing\"));\n```",
    "options": [
      "\"c\"，保留字面扁平键 a[b] 下",
      "\"missing\"，因为括号从不形成键",
      "对象打印 [object Object]",
      "方括号键 400"
    ],
    "correctIndex": 0,
    "explanation": "querystring 模式不解释括号，完整提交名即键。字面读它返回 c 值。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "扩展解析下 POST user[addr][city]=Oslo 发什么？\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(req.body.user.addr.city));\n```",
    "options": [
      "undefined，因为表单总扁平",
      "\"Oslo\"，括号三层嵌套",
      "扁平键查找结果代替",
      "整正文序列化"
    ],
    "correctIndex": 1,
    "explanation": "qs 从每对括号建嵌套对象。city 叶子因此在 body.user.addr.city 可达。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "POST a[0]=x&a[1]=y 从拼接数组发什么？\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(req.body.a.join(\"-\")));\n```",
    "options": [
      "\"x\" 只保留索引 0",
      "错误，因为此处 a 是对象",
      "\"x-y\" 来自两索引值",
      "处理函数错误拼两扁平键"
    ],
    "correctIndex": 2,
    "explanation": "数字括号在 a 下产生真数组。join 其两条目得 x-y。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "POST name=John+Doe 从解码字段发什么？\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(req.body.name));\n```",
    "options": [
      "\"John+Doe\" 加号保留",
      "\"JohnDoe\" 去加号",
      "400 因为表单加号非法",
      "\"John Doe\" 加号解空格"
    ],
    "correctIndex": 3,
    "explanation": "表单编码用加号表空格，解析器逆它。处理函数发两部分间真空格的名称。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "默认字符集下 POST city=Z%C3%BCrich 发什么？\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(req.body.city));\n```",
    "options": [
      "\"Zürich\" 解为 UTF-8 文本",
      "\"ZC3BCrich\" 转义字面留",
      "空，因为非 ASCII 字节被丢",
      "百分号转义 400"
    ],
    "correctIndex": 0,
    "explanation": "默认 utf-8 字符集把百分号字节解成预期 u-变音字符。处理函数因此发 Zürich。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "表单贴三字段到 parameterLimit 2 时由何响应？\n\n```\napp.use(express.urlencoded({ extended: false, parameterLimit: 2 }));\napp.post(\"/f\", (req, res) => res.send(\"ok\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"form rejected\"));\n```",
    "options": [
      "200 ok，第三字段丢弃",
      "413 form rejected，来自限额错误",
      "400 form rejected",
      "等更多参数挂起"
    ],
    "correctIndex": 1,
    "explanation": "超 parameterLimit 以 413 类错误中止解析。错误处理函数以该状态答 form rejected。",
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
    "question": "POST flag&x=1 从 flag 长度检查发什么？\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(String(req.body.flag.length))); \n```",
    "options": [
      "\"undefined\" 因为 flag 无值",
      "TypeError 因为 flag 缺席",
      "\"0\"，空字符串长",
      "\"4\" 数 flag 字母"
    ],
    "correctIndex": 2,
    "explanation": "无值字段解析为空字符串，长零。处理函数因此发 0 而非失败。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "只注册 urlencoded 解析器时 JSON POST 发什么？\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(String(req.body && req.body.a)));\n```",
    "options": [
      "JSON 已解析 a 字段",
      "urlencoded 解析器 415",
      "原始 JSON 字符串",
      "\"undefined\"，因为表单解析器跳 JSON 正文"
    ],
    "correctIndex": 3,
    "explanation": "urlencoded 解析器只匹配自身媒体类型，JSON 不碰。无已解析正文，防护读打印 undefined。",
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
    "question": "扩展解析下 POST items[][id]=1&items[][id]=2 发何 JSON？\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body.items));\n```",
    "options": [
      "[{\"id\":\"1\"},{\"id\":\"2\"}] 数组两对象",
      "{\"id\":\"2\"} 只保留最后对象",
      "[\"1\",\"2\"] ids 压平",
      "扁平键 items[][id]"
    ],
    "correctIndex": 0,
    "explanation": "qs 把 [] 读为每组新数组元素。两提交因此成顺序两单字段对象。",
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
    "question": "只经 urlencoded 解析器时带 Content-Type application/json 的 POST a[b]=c 发什么？\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(String(req.body && req.body.a)));\n```",
    "options": [
      "a 下对象 {b:\"c\"}",
      "\"undefined\"，因为媒体类型不合",
      "顶层字符串 c",
      "400 方括号语法错误"
    ],
    "correctIndex": 1,
    "explanation": "Content-Type 匹配在任何括号逻辑前把关解析器。JSON 型正文跳过，防护读打印 undefined。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers",
      "json"
    ]
  }
,
  {
    "id": 1031,
    "type": "practical",
    "question": "multipart POST 发 avatar 文件 me.png 时此处理函数发什么？\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file.originalname));\n```",
    "options": [
      "undefined，因为 single 藏文件名",
      "服务器生成磁盘文件名",
      "\"me.png\"，客户端供原名",
      "内存存储空字符串"
    ],
    "correctIndex": 2,
    "explanation": "内存存储时文件元数据仍记部件头里的 originalname。处理函数把 me.png 发回客户端。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "两照片 a.jpg 与 b.jpg 贴到 photos 字段时此发什么？\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.array(\"photos\"), (req, res) => res.send(req.files.map((f) => f.originalname).join(\",\")));\n```",
    "options": [
      "\"a.jpg\" 只保留首文件",
      "对象打印 [object Object]",
      "错误，因为 array 需 fields()",
      "\"a.jpg,b.jpg\" 提交序"
    ],
    "correctIndex": 3,
    "explanation": "array 按到达序把 photos 字段每文件收进 req.files。映射 originalname 并 join 得两名。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "fields 上传贴 cover 文件 front.png 时此发什么？\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.fields([{ name: \"avatar\" }, { name: \"cover\" }]), (req, res) => res.send(req.files.cover[0].originalname));\n```",
    "options": [
      "\"front.png\" 来自 cover 组",
      "undefined，因为 fields 返回扁平数组",
      "avatar 文件名",
      "混合字段名 500"
    ],
    "correctIndex": 0,
    "explanation": "fields 按字段名分组文件，每组数组。cover 条目因此索引零持 front.png。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "multipart 表单只贴文本字段 title=Hello 时此发什么？\n\n```\nconst upload = multer();\napp.post(\"/note\", upload.none(), (req, res) => res.send(req.body.title));\n```",
    "options": [
      "undefined，因为 none() 禁用解析",
      "\"Hello\" 来自已解析文本字段",
      "400 意外字段错误",
      "原始 multipart 正文字符串"
    ],
    "correctIndex": 1,
    "explanation": "none() 不预期文件运行 multipart 文本字段解析。title 字段落 req.body 发回。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "PDF 贴到报错的仅图片过滤器时由何响应？\n\n```\nconst upload = multer({ fileFilter: (req, file, cb) => cb(new Error(\"images only\")) });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(\"accepted\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "200 accepted，因为过滤器只记日志",
      "文件静默跳过 accepted 发",
      "错误处理函数 400 images only",
      "过滤器错误 413"
    ],
    "correctIndex": 2,
    "explanation": "以错误调 fileFilter callback 把它转发过路由。错误处理函数因此发 400 images only。",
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
    "question": "过滤器以 cb(null, false) 跳文本文件时处理函数发什么？\n\n```\nconst upload = multer({ storage: multer.memoryStorage(), fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith(\"image/\")) });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file ? req.file.originalname : \"no file\"));\n```",
    "options": [
      "文本文件名，因为跳过仅建议",
      "过滤器 400 错误",
      "空 200 正文",
      "\"no file\"，因为跳过上传留 req.file 未设"
    ],
    "correctIndex": 3,
    "explanation": "cb(null, false) 不抛错丢文件，single 因此留 req.file undefined。处理函数回 no file 消息。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "validation"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "此 disk storage 时处理函数发何文件名？\n\n```\nconst storage = multer.diskStorage({\n  destination: \"uploads\",\n  filename: (req, file, cb) => cb(null, \"fixed.png\"),\n});\nconst upload = multer({ storage });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file.filename));\n```",
    "options": [
      "\"fixed.png\" 由 filename callback 生成",
      "总是客户端原名",
      "忽略 callback 的随机 multer 名",
      "undefined 因为磁盘名留服务端"
    ],
    "correctIndex": 0,
    "explanation": "filename callback 为每上传选存名。req.file.filename 因此反映它供 fixed.png 值。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "deployment"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "三字节文件 abc 以内存存储上传时此发什么？\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.single(\"doc\"), (req, res) => res.send(String(req.file.size) + \":\" + req.file.buffer.toString()));\n```",
    "options": [
      "\"undefined:abc\" 无大小",
      "\"3:abc\" 来自 size 与 buffer 元数据",
      "\"0:abc\" 因为内存后设 size",
      "500 因为 buffer 不可用"
    ],
    "correctIndex": 1,
    "explanation": "内存存储公开字节数和内容 buffer 两者。处理函数对该上传发 3:abc。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "客户端为纯文本字节部件声明 image/png 时 req.file.mimetype 报什么？\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file.mimetype));\n```",
    "options": [
      "实际字节嗅探 text/plain",
      "multer 归一 application/octet-stream",
      "\"image/png\" 客户端部件头声明",
      "声明字节不合错误"
    ],
    "correctIndex": 2,
    "explanation": "Multer 信声明部件 mimetype 而非嗅内容。处理函数因此收 image/png，尽管字节是文本。",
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
    "question": "dest uploads 下存上传时此处理函数发什么？\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/u\", upload.single(\"doc\"), (req, res) => res.send(String(req.file.path.startsWith(\"uploads/\"))));\n```",
    "options": [
      "\"false\"，因为 dest 只适用响应",
      "改为 OS 临时目录",
      "500 因为 dest 需显式 diskStorage",
      "\"true\"，存路径以 dest 目录始"
    ],
    "correctIndex": 3,
    "explanation": "dest 简写配磁盘存储进该目录生成名。req.file.path 因此以 uploads/ 始。",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "deployment"
    ]
  }
,
  {
    "id": 1041,
    "type": "practical",
    "question": "此处理函数下 GET /list?page=abc 发什么？\n\n```\napp.get(\"/list\", query(\"page\").isInt(), (req, res) => {\n  const errors = validationResult(req);\n  if (!errors.isEmpty()) return res.status(400).send(\"bad page\");\n  res.send(\"listed\");\n});\n```",
    "options": [
      "400 bad page，因为 abc 不是整数字符串",
      "\"listed\"，因为查询值逃校验",
      "isInt 链 500",
      "重定向 page 1"
    ],
    "correctIndex": 0,
    "explanation": "查询校验器对非整数 page 值记失败。处理函数见非空错误答 400 bad page。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "query"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "此 param 链下 GET /u/not-a-uuid 发什么？\n\n```\napp.get(\"/u/:id\", param(\"id\").isUUID(), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"uuid ok\" : \"bad id\");\n});\n```",
    "options": [
      "\"uuid ok\"，因为 params 可信",
      "\"bad id\"，因为值不是 UUID",
      "router 404",
      "500 因为 param 需 body()"
    ],
    "correctIndex": 1,
    "explanation": "param() 针对捕获 id 片段，此处未过 UUID 检查。处理函数因此分支 bad id 响应。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "params"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "请求无 x-token 头到达时此发什么？\n\n```\napp.get(\"/h\", header(\"x-token\").notEmpty(), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"has token\" : \"no token\");\n});\n```",
    "options": [
      "\"has token\"，因为缺头过 notEmpty",
      "express-validator 自身 401",
      "\"no token\"，因为缺头为空",
      "挂起因为 header() 需解析器"
    ],
    "correctIndex": 2,
    "explanation": "header() 对请求头校验，缺失 x-token 不过 notEmpty。处理函数经错误分支报 no token。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "request"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "POST 发 {\"password\":\"secret\",\"confirm\":\"nope\"} 时此发什么？\n\n```\napp.post(\"/pw\", body(\"confirm\").custom((value, { req }) => value === req.body.password), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"match\" : \"mismatch\");\n});\n```",
    "options": [
      "\"match\"，因为 confirm 字段存在",
      "custom() 自动 400",
      "500 因为 custom 不能读同级",
      "\"mismatch\"，因为自定义检查比 password"
    ],
    "correctIndex": 3,
    "explanation": "自定义校验器收请求元数据并比 confirm 与 password 字段。不同值失败，处理函数发 mismatch。",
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
    "question": "POST 既无 email 也无 phone 时此发什么？\n\n```\napp.post(\"/contact\", oneOf([body(\"email\").isEmail(), body(\"phone\").isMobilePhone()]), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"contact ok\" : \"need contact\");\n});\n```",
    "options": [
      "\"need contact\"，因为两备选都不过",
      "\"contact ok\"，因为 oneOf 空时过",
      "只有 email 错误作 500",
      "重定向因为 oneOf 跳中间件"
    ],
    "correctIndex": 0,
    "explanation": "oneOf 要求至少一备选链通过。两字段都缺时每备选失败，处理函数发 need contact。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "POST name \"  Ada  \"（带空格）时此发什么？\n\n```\napp.post(\"/n\", body(\"name\").trim().isLength({ min: 3 }), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? req.body.name : \"bad name\");\n});\n```",
    "options": [
      "\"bad name\"，因为原长含空格",
      "\"Ada\"，校验存储前修剪",
      "未修剪带边字符串",
      "trim 序 500"
    ],
    "correctIndex": 1,
    "explanation": "trim 先运行链，在长度检查前清洗值并改 req.body。处理函数因此发已清洗 Ada。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "已贴 age 字符串 \"41\" 时此处理函数发什么？\n\n```\napp.post(\"/age\", body(\"age\").toInt(), (req, res) => res.send(typeof req.body.age + \":\" + req.body.age));\n```",
    "options": [
      "\"string:41\"，因为净化器从不转换",
      "\"undefined:41\"",
      "\"number:41\"，toInt 净化器转换",
      "校验错误因为 toInt 先需 isInt"
    ],
    "correctIndex": 2,
    "explanation": "toInt 是就地把字段重写数字的净化器。处理函数因此报数字类型带 41 值。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "空 JSON 正文 POST 命中此 optional 链时发什么？\n\n```\napp.post(\"/opt\", body(\"nickname\").optional().isLength({ min: 2 }), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"ok\" : \"bad nickname\");\n});\n```",
    "options": [
      "\"bad nickname\"，因为缺失不过 isLength",
      "链自身 400",
      "500 因为 nickname undefined",
      "\"ok\"，因为 optional 对缺席字段跳链"
    ],
    "correctIndex": 3,
    "explanation": "字段 undefined 时 optional 短路其余步骤。不记错误，处理函数发 ok。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "POST 发 {\"email\":\"nope\",\"age\":\"x\"} 时此发何计数？\n\n```\napp.post(\"/v\", body(\"email\").isEmail(), body(\"age\").isInt(), (req, res) => {\n  res.send(String(validationResult(req).array().length));\n});\n```",
    "options": [
      "\"2\"，每失败链一错误",
      "\"1\"，首失败停",
      "\"0\"，因为数组收成功",
      "500 因为两链冲突"
    ],
    "correctIndex": 0,
    "explanation": "除非 bail 介入每链记自身失败。两字段都无效时 errors 数组长二。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "POST 发 {\"age\":\"12\"} 对此 schema 时处理函数发什么？\n\n```\nconst schema = { age: { isInt: { options: { min: 18 } } } };\napp.post(\"/s\", checkSchema(schema), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"adult\" : \"underage\");\n});\n```",
    "options": [
      "\"adult\"，因为 schema 选项仅建议",
      "\"underage\"，因为 12 违 min 18 规则",
      "500 因为 checkSchema 需数据库",
      "\"12\" 回显原字段"
    ],
    "correctIndex": 1,
    "explanation": "checkSchema 把声明规则编译成链，12 不过最小值。处理函数因此走 underage 分支。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  }
,
  {
    "id": 1051,
    "type": "practical",
    "question": "无 cookie-parser 时 typeof req.cookies 下 GET /c 发什么？\n\n```\napp.get(\"/c\", (req, res) => res.send(typeof req.cookies));\n```",
    "options": [
      "\"object\" Express 核心解析",
      "\"string\" 带原始头",
      "\"undefined\"，因为无解析中间件运行",
      "500，因为 cookie 需密钥"
    ],
    "correctIndex": 2,
    "explanation": "Express 不自解析 cookie，该属性未设。只有 cookie-parser 把 req.cookies 填为对象。",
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
    "question": "maxAge 60000 毫秒时出现何 Max-Age？\n\n```\napp.get(\"/set\", (req, res) => { res.cookie(\"theme\", \"dark\", { maxAge: 60000 }); res.send(\"set\"); });\n```",
    "options": [
      "Max-Age=60000 当秒处理",
      "无 Max-Age，只有 Expires",
      "Express 拒畸形头",
      "Max-Age=60，毫秒转来"
    ],
    "correctIndex": 3,
    "explanation": "Express 以毫秒解释 maxAge，以秒发 Max-Age。六万毫秒因此成 Max-Age=60。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "登出路由对 path \"/app\" 设的 cookie 调 clearCookie(\"sid\", { path: \"/\" }) 时浏览器怎样？\n\n```\n// login earlier: res.cookie(\"sid\", \"x\", { path: \"/app\" });\napp.post(\"/logout\", (req, res) => { res.clearCookie(\"sid\", { path: \"/\" }); res.send(\"bye\"); });\n```",
    "options": [
      "不同根路径 cookie 过期，/app sid 存活",
      "/app cookie 被删",
      "两 cookie 按名删",
      "Express 合并路径删两者"
    ],
    "correctIndex": 0,
    "explanation": "Cookie 按名加路径和域分键。清除 path / 不合已存 /app cookie，原始留在浏览器。",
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
    "question": "此 cookie 浏览器往返后 GET /c 发什么？\n\n```\napp.get(\"/set\", (req, res) => { res.cookie(\"label\", \"a b;c\"); res.send(\"set\"); });\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => res.send(req.cookies.label));\n```",
    "options": [
      "\"a\" 空格截",
      "\"a b;c\" 解回原文本",
      "百分号编码线上形态",
      "undefined 因为分号破解析"
    ],
    "correctIndex": 1,
    "explanation": "res.cookie 为头百分号编码值，cookie-parser 回程解码。处理函数因此见原始 a b;c 文本。",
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
    "question": "请求带 Cookie: theme=dark; lang=en 时此发什么？\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => res.send(req.cookies.lang));\n```",
    "options": [
      "\"dark\"，首 cookie",
      "undefined 因为只解析一 cookie",
      "\"en\"，从已解析 cookies 对象读",
      "原始头字符串"
    ],
    "correctIndex": 2,
    "explanation": "cookie-parser 按 cookie 名把头拆成对象。lang 条目因此独立 theme 读 en。",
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
    "question": "浏览器从他站链接到 GET /home 时 sid SameSite=Strict 何 cookie 到达？\n\n```\nres.cookie(\"sid\", \"x\", { sameSite: \"strict\" });\n```",
    "options": [
      "Strict cookie 顶层 GET 导航发",
      "Strict 类 Lax 发它",
      "请求在 cookie 前失败",
      "跨站导航上 strict sid 被扣"
    ],
    "correctIndex": 3,
    "explanation": "Strict 即顶层 GET 跨站请求也扣 cookie。到达请求因此无 sid cookie。",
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
    "question": "HTTPS 上此加固 cookie 在 Set-Cookie 中出现何标志？\n\n```\napp.get(\"/set\", (req, res) => { res.cookie(\"sid\", \"x\", { httpOnly: true, secure: true, sameSite: \"lax\" }); res.send(\"set\"); });\n```",
    "options": [
      "HttpOnly、Secure、SameSite=Lax 属性",
      "只有名值",
      "Expires 因为 secure 蕴持久",
      "Domain=.example  扩范围"
    ],
    "correctIndex": 0,
    "explanation": "每选项映射 Set-Cookie 头其属性。响应因此同时带 HttpOnly、Secure、SameSite=Lax。",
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
    "question": "下 cookie 周一设。浏览器重启后何时仍发？\n\n```\nres.cookie(\"theme\", \"dark\", { maxAge: 7 * 24 * 60 * 60 * 1000 });\n```",
    "options": [
      "从不；cookie 随浏览器 session 死",
      "至多七天，作持久 cookie",
      "仅设它的标签页保持打开时",
      "直至服务器重启"
    ],
    "correctIndex": 1,
    "explanation": "一周 maxAge 使之持久 cookie 浏览器存。它活过重启直至过期时刻过。",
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
    "question": "明文 HTTP 响应设此 cookie 时现代浏览器做什么？\n\n```\nres.cookie(\"__Host-sid\", \"x\", { path: \"/\" });\n```",
    "options": [
      "存它，因为前缀只是装饰",
      "存它但改名 sid",
      "拒它因为 __Host- 要求 Secure",
      "降为 session cookie"
    ],
    "correctIndex": 2,
    "explanation": "__Host- 契约要求 Secure、Path=/、无 Domain。HTTP 缺 Secure 浏览器因此全拒该 cookie。",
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
    "question": "解析器密钥已配时有效签名用户 cookie 到达后发什么？\n\n```\napp.use(cookieParser(\"s3cret\"));\napp.get(\"/me\", (req, res) => res.send(String(req.signedCookies.user)));\n```",
    "options": [
      "undefined 因为签名 cookie 需 session",
      "false 因为验后签名总失败",
      "原始签名字符串",
      "req.signedCookies 已验用户值"
    ],
    "correctIndex": 3,
    "explanation": "同密钥下 cookie-parser 验签名并在 signedCookies 公开可信值。处理函数发该用户值。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security",
      "request"
    ]
  }
,
  {
    "id": 1061,
    "type": "practical",
    "question": "view engine 为 pug 时此调用渲染哪个文件？\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"/srv/views\");\napp.get(\"/admin\", (req, res) => res.render(\"users/list\"));\n```",
    "options": [
      "/srv/views/users/list.pug 保留子目录",
      "/srv/views/list.pug 在根",
      "名为 users/list 路由",
      "无文件，因为斜杠需编码"
    ],
    "correctIndex": 0,
    "explanation": "视图名在 views 根下保留相对子目录。users/list 因此解析到 /srv/views/users/list.pug。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "无 view engine 设置时 res.render(\"index\") 怎样？\n\n```\napp.get(\"/\", (req, res, next) => res.render(\"index\", {}, (err) => next(err)));\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "index.json 渲染为 HTML",
      "500 带 callback 错误无默认引擎消息",
      "缺引擎模块 404",
      "空 200 页"
    ],
    "correctIndex": 1,
    "explanation": "无默认引擎无扩展名无法定如何渲染。callback 收该错误，处理函数转发它。",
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
    "question": "两 views 目录都有 home.pug 时 GET / 服务哪个文件？\n\n```\napp.set(\"views\", [\"/srv/a\", \"/srv/b\"]);\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "/srv/b/home.pug，因为后目录胜",
      "两者渲染拼接",
      "/srv/a/home.pug，因为目录按数组序搜",
      "重复视图名启动错误"
    ],
    "correctIndex": 2,
    "explanation": "查找沿 views 数组首条起走，首匹配停。a 目录模板因此遮 b 的。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "app"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "callback 渲染形式时 GET /card 发何状态正文？\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/card\", (req, res) => {\n  res.render(\"card\", { title: \"Hi\" }, (err, html) => res.status(201).send(html));\n});\n```",
    "options": [
      "200，因为 render 忽略手动状态",
      "自动 200 加第二 201 正文",
      "500 因为 callback 不能设状态",
      "201 带 callback 发的已渲染 card HTML"
    ],
    "correctIndex": 3,
    "explanation": "供 callback 把发送责任转应用代码。处理函数自设 201 发收到 HTML 字符串。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "callback 形式对缺模板收错误时此处理函数发什么？\n\n```\napp.get(\"/gone\", (req, res) => {\n  res.render(\"missing\", {}, (err, html) => {\n    if (err) return res.status(500).send(\"template missing\");\n    res.send(html);\n  });\n});\n```",
    "options": [
      "500 template missing 来自 callback 分支",
      "空白 200 页",
      "Express 默认错误页",
      "render 自动 404"
    ],
    "correctIndex": 0,
    "explanation": "有 callback 时查找失败以 err 到达而非自动响应。该分支发自身 500 template missing 消息。",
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
    "question": "布局文件 html/body 含 block content，index.pug extends 它带 p Hello 时 GET / 发什么？\n\n```\n// views/index.pug: extends layout  /  block content  /    p Hello\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "只有字面 p Hello 行无标记",
      "布局 body block 内 Hello 的完整 HTML 页",
      "500 因为 Express 无布局概念",
      "只有布局文件无 block 内容"
    ],
    "correctIndex": 1,
    "explanation": "继承由 Pug 引擎处理：index 填布局 block。Express 渲染 index，客户端收组合完整页。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "进程从 /srv 启动而 views 相对设为 views 时搜哪个目录？\n\n```\napp.set(\"views\", \"views\");\napp.set(\"view engine\", \"pug\");\n```",
    "options": [
      "入口文件目录",
      "node_modules/views",
      "/srv/views，相对于工作目录解析",
      "无目录，因为相对 views 无效"
    ],
    "correctIndex": 2,
    "explanation": "相对 views 值运行时从 process.cwd() 解析。/srv 启动因此搜 /srv/views 模板。",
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
    "question": "模板 index.pug 含 h1= title 时 GET / 显什么？\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\", { title: \"Welcome\" }));\n```",
    "options": [
      "空标题，因为 render 丢选项",
      "字面文本 = title",
      "500 除非 title 也在 app.locals",
      "渲染 locals 的 h1 内 Welcome"
    ],
    "correctIndex": 3,
    "explanation": "传给 res.render 选项成模板 locals。引擎把 title 代入标题产生 Welcome。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "locals"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "客户端请求 /page?view=../secret 时此处理函数有何安全问题？\n\n```\napp.get(\"/page\", (req, res) => res.render(req.query.view));\n```",
    "options": [
      "穿越名解析 views 目录外，客户端可挑选非意模板",
      "无；Express 去视图名全部点片段",
      "查询视图总渲染 JSON 而非模板",
      "处理函数每输入安全 500"
    ],
    "correctIndex": 0,
    "explanation": "视图名拼成路径，../ 片段爬出 views 根。接受原始查询输入让外人渲染 app 从不意公开文件。",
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
    "question": "成功 GET / 时客户端见何 Content-Type？\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "application/json 带 HTML 正文",
      "text/html; charset=utf-8 带已渲染页",
      "无 Content-Type 头",
      "text/plain 因为模板是标记文本"
    ],
    "correctIndex": 1,
    "explanation": "res.render 把输出当 HTML 文档设对应类型。客户端因此收 text/html; charset=utf-8。",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  }
,
  {
    "id": 1071,
    "type": "practical",
    "question": "注册此引擎时 GET / 渲染什么？\n\n```\napp.engine(\"tmpl\", (file, opts, cb) => cb(null, \"tmpl:\" + opts.title));\napp.set(\"view engine\", \"tmpl\");\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"News\" }));\n```",
    "options": [
      "缺 tmpl 包 require 错误",
      "未处理 home.tmpl 文件内容",
      "\"tmpl:News\" 自定义引擎产生",
      "空正文，因为引擎需 Express 4"
    ],
    "correctIndex": 2,
    "explanation": "注册把 tmpl 扩展映射供函数。引擎收渲染 locals，其 callback 字符串成响应。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "模块导出 __express 注册于 .up 时 page.up 经何渲染？\n\n```\nconst upEngine = { __express: (file, opts, cb) => cb(null, \"UP:\" + opts.word) };\napp.engine(\"up\", upEngine.__express);\napp.set(\"view engine\", \"up\");\napp.get(\"/\", (req, res) => res.render(\"page\", { word: \"hi\" }));\n```",
    "options": [
      "Express 忽略 __express 属性",
      "回落文本渲染",
      "对象引擎启动错误",
      "__express 函数，发 UP:hi"
    ],
    "correctIndex": 3,
    "explanation": "__express 属性持可调引擎实现。为 up 扩展注册它经它路由 page.up 渲染。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "pug 包已装但从未调 app.engine 时何渲染 index.pug？\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "pug 引擎，require pug 包载入",
      "注册前什么都不",
      "模板源纯复制",
      "从模板文件建 JSON"
    ],
    "correctIndex": 0,
    "explanation": "Express 以扩展名 require 模块解析未注册引擎。已装 pug 包供渲染 __express。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "引擎读文件内容 hi 并在 callback 大写时 GET / 发什么？\n\n```\napp.engine(\"up\", (file, opts, cb) => fs.readFile(file, \"utf8\", (e, data) => cb(e, data.toUpperCase())));\napp.set(\"view engine\", \"up\");\napp.get(\"/\", (req, res) => res.render(\"note\"));\n```",
    "options": [
      "\"hi\" 因为引擎不能转换输出",
      "\"HI\" 来自 callback 转换字符串",
      "500 因为额外 callback 工作无效",
      "空输出因为读异步"
    ],
    "correctIndex": 1,
    "explanation": "引擎在 callback 前控制输出组装，包括转换。Express 以回调字符串 HI 作页正文发。",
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
    "question": "hbs 注册 handlebars 适配器时何渲染 page.hbs？\n\n```\napp.engine(\"hbs\", hbsEngine);\napp.get(\"/\", (req, res) => res.render(\"page.hbs\", { name: \"Ada\" }));\n```",
    "options": [
      "若他处早配默认 pug 引擎",
      "扩展不能显式 require 错误",
      ".hbs 扩展选已注册 hbs 引擎",
      "page.hbs 静态文件内容"
    ],
    "correctIndex": 2,
    "explanation": "视图名显式扩展选其注册引擎。渲染因此以 Ada locals 经 hbs 适配器。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "此渲染时引擎在 options.settings 见什么？\n\n```\napp.set(\"view engine\", \"tmpl\");\napp.engine(\"tmpl\", (file, opts, cb) => cb(null, opts.settings[\"view engine\"]));\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "undefined 因为 settings 留 app",
      "路由路径 /",
      "访问 settings 错误",
      "\"tmpl\" 从注入 settings 对象读"
    ],
    "correctIndex": 3,
    "explanation": "Express 把 application 设置合并进引擎 options 的 settings 下。引擎可把 view engine 读回 tmpl。",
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
    "question": "无 xyz 包且无引擎注册时 GET / 由何回答？\n\n```\napp.get(\"/\", (req, res, next) => res.render(\"page.xyz\", {}, (err) => next(err)));\napp.use((err, req, res, next) => res.status(500).send(\"engine missing\"));\n```",
    "options": [
      "500 engine missing，require 失败到 callback 后",
      "模板作纯文本渲染",
      "200 带原始文件内容",
      "未知扩展 404"
    ],
    "correctIndex": 0,
    "explanation": "引擎解析试 require xyz 模块失败。callback 收该错误，处理函数转发它，错误中间件回。",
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
    "question": "引擎以 setTimeout 完工后调 callback 时客户端收什么？\n\n```\napp.engine(\"slow\", (file, opts, cb) => setTimeout(() => cb(null, \"slow done\"), 20));\napp.set(\"view engine\", \"slow\");\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "立即空响应",
      "\"slow done\" callback 发时",
      "500 因为引擎须同步",
      "模板文件路径作正文"
    ],
    "correctIndex": 1,
    "explanation": "引擎可异步完成只要最终调回。Express 等 callback 到达发 slow done。",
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
    "question": "生产视图缓存开时此引擎收何 cache 标志？\n\n```\nprocess.env.NODE_ENV = \"production\";\napp.engine(\"tmpl\", (file, opts, cb) => cb(null, String(opts.cache)));\napp.set(\"view engine\", \"tmpl\");\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "\"undefined\" 因为 cache 留 Express",
      "\"false\" 直至第二请求来",
      "\"true\"，示已编译模板可复用",
      "500 因为 cache 需引擎 opt-in"
    ],
    "correctIndex": 2,
    "explanation": "生产默认启用 Express 视图缓存，反映引擎 options。callback 因此对该渲染报 true。",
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
    "question": "consolidate 的 ejs 适配器注册于 .ejs 时 GET / 由何渲染？\n\n```\nimport consolidate from \"consolidate\";\napp.engine(\"ejs\", consolidate.ejs);\napp.set(\"view engine\", \"ejs\");\napp.get(\"/\", (req, res) => res.render(\"index\", { name: \"Ada\" }));\n```",
    "options": [
      "require 错误，因为 consolidate 不是 pug",
      "JSON 因为 consolidate 序列化 locals",
      "空页因为适配器须手动发",
      "EJS 模板经整合适配器渲染"
    ],
    "correctIndex": 3,
    "explanation": "Consolidate 为 EJS 供统一 __express 兼容函数。注册它让 Express 带所供 locals 渲染 index.ejs。",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  }
,
  {
    "id": 1081,
    "type": "practical",
    "question": "模板 home.pug 含 p= site 时 GET / 显什么？\n\n```\napp.set(\"view engine\", \"pug\");\napp.locals.site = \"Docs\";\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "\"Docs\" 从 app.locals 合并",
      "空段落",
      "缺渲染选项 500",
      "字面文本 = site"
    ],
    "correctIndex": 0,
    "explanation": "Application locals 默认合并进每渲染。模板因此无处理函数参与收 site Docs。",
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
    "question": "模板含 span= role 且请求头 x-role: editor 到达时显什么？\n\n```\napp.use((req, res, next) => { res.locals.role = req.get(\"x-role\"); next(); });\napp.get(\"/\", (req, res) => res.render(\"badge\"));\n```",
    "options": [
      "空，因为中间件不能设 locals",
      "\"editor\" 路由前复制进 res.locals",
      "原始头行",
      "500 因为 role 非渲染选项"
    ],
    "correctIndex": 1,
    "explanation": "中间件处理函数渲染前把头复制到 response locals。模板因此打印 editor。",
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
    "question": "模板打印 title 且三层设不同值时哪个显？\n\n```\napp.locals.title = \"App\";\napp.use((req, res, next) => { res.locals.title = \"Response\"; next(); });\napp.get(\"/\", (req, res) => res.render(\"page\", { title: \"Render\" }));\n```",
    "options": [
      "\"App\" 来自最低层",
      "\"Response\" 因为中间件后跑",
      "\"Render\" 来自显式渲染选项胜合并",
      "三者拼接"
    ],
    "correctIndex": 2,
    "explanation": "合并序渲染选项在 res.locals 上，res.locals 在 app.locals 上。显式 Render 值因此胜 title。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "模板打印 theme，中间件设 light 渲染选项设 dark 时显什么？\n\n```\napp.use((req, res, next) => { res.locals.theme = \"light\"; next(); });\napp.get(\"/\", (req, res) => res.render(\"page\", { theme: \"dark\" }));\n```",
    "options": [
      "\"light\"，因为 res.locals 覆盖渲染选项",
      "冲突空值",
      "500 重复 local 错误",
      "\"dark\"，因为渲染选项后合并"
    ],
    "correctIndex": 3,
    "explanation": "显式渲染选项坐合并栈顶。它们的 theme 值对该渲染取代 response-local 的。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "两顺序 GET /count 请求到达时第二显什么？\n\n```\napp.use((req, res, next) => { res.locals.n = (res.locals.n || 0) + 1; next(); });\napp.get(\"/count\", (req, res) => res.send(String(res.locals.n)));\n```",
    "options": [
      "\"1\"，因为 res.locals 每请求重建",
      "\"2\"，跨请求累积",
      "第二 undefined",
      "共享 locals 500"
    ],
    "correctIndex": 0,
    "explanation": "Response locals 请求间不留。中间件每回从新鲜对象起，计数器总算 1。",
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
    "question": "首 GET /rename 把 site 设 New 时下一 GET / 模板显什么？\n\n```\napp.locals.site = \"Old\";\napp.get(\"/rename\", (req, res) => { app.locals.site = \"New\"; res.send(\"renamed\"); });\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "\"Old\" 启动冻结",
      "\"New\" 因为 app.locals 是活共享对象",
      "空因为改动破渲染",
      "403 因为处理函数不能写 app.locals"
    ],
    "correctIndex": 1,
    "explanation": "处理函数改共享 app.locals 对象，后续渲染合并其当前内容。home 模板因此显 New。",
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
    "question": "模板含 p= shout(word) 时 GET / 显什么？\n\n```\napp.locals.shout = (s) => s.toUpperCase();\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"yell\", { word: \"hey\" }));\n```",
    "options": [
      "500 因为函数不能作 locals",
      "字面函数源文本",
      "\"HEY\" 来自调 app.locals 助手",
      "空段落"
    ],
    "correctIndex": 2,
    "explanation": "Locals 可载函数，模板像任何值收它们。以 hey 调 shout 产生输出 HEY。",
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
    "question": "模板打印 late 时 locals 路由后设下 GET /a 显什么？\n\n```\napp.get(\"/a\", (req, res) => res.render(\"page\"));\napp.use((req, res, next) => { res.locals.late = \"too late\"; next(); });\n```",
    "options": [
      "\"too late\"，因为中间件序灵活",
      "\"page\" 作打印模板名",
      "重定向中间件",
      "空或引擎错，因为渲染已在中间件前发生"
    ],
    "correctIndex": 3,
    "explanation": "路由渲染结束响应先于后中间件运行。其 late local 因此永不到该模板。",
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
    "question": "中间件把 res.locals.theme 设 dark 时 GET /api 发何正文？\n\n```\napp.use((req, res, next) => { res.locals.theme = \"dark\"; next(); });\napp.get(\"/api\", (req, res) => res.send(\"plain\"));\n```",
    "options": [
      "仅 \"plain\"，locals 不影响 res.send 文本",
      "自动附加 {\"theme\":\"dark\"}",
      "theme 值代替 plain",
      "500 因为 locals 需视图"
    ],
    "correctIndex": 0,
    "explanation": "res.send 绕模板管道 locals 为之存在。正文恰 plain 字符串，尽管 theme 已存。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "response"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "模板打印 theme 与 user，渲染选项只供 user 时还显什么？\n\n```\napp.use((req, res, next) => { res.locals.theme = \"dark\"; next(); });\napp.get(\"/\", (req, res) => res.render(\"page\", { user: \"Ada\" }));\n```",
    "options": [
      "Theme 错误因为渲染选项取代全部 locals",
      "\"dark\" 从 res.locals 继承随选项 Ada",
      "只有 Ada，theme 被合并清空",
      "合并 JSON 字符串原样打印"
    ],
    "correctIndex": 1,
    "explanation": "层合并而非取代，response locals 在渲染选项下留存。模板见 dark theme 与 Ada user 两者。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views",
      "middleware"
    ]
  }
,
  {
    "id": 1091,
    "type": "practical",
    "question": "一小时 maxAge 时 GET /app.css 带何 Cache-Control？\n\n```\napp.use(express.static(\"public\", { maxAge: 3600000 }));\n```",
    "options": [
      "max-age=3600000 秒",
      "无 Cache-Control",
      "max-age=3600 毫秒转来",
      "max-age=60 一分钟"
    ],
    "correctIndex": 2,
    "explanation": "该选项为毫秒而指令为秒。一小时因此响应中现 max-age=3600。",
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
    "question": "哈希包 app-9f2.js 以 setHeaders immutable 缓存服务时 Cache-Control 含什么？\n\n```\napp.use(express.static(\"public\", { setHeaders: (res) => res.set(\"Cache-Control\", \"public, max-age=31536000, immutable\") }));\n```",
    "options": [
      "max-age=0 要求再验证",
      "no-store",
      "只有 ETag 无指令",
      "public, max-age=31536000, immutable"
    ],
    "correctIndex": 3,
    "explanation": "钩子为指纹文件写入预期长命 immutable 政策。客户端可无再验证留该 URL 缓存包。",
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
    "question": "重复 GET 的 If-Modified-Since 等于文件 Last-Modified 时回何状态？\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "304 Not Modified 无正文",
      "200 再全文件",
      "404 因为条件头需路由",
      "412 Precondition Failed"
    ],
    "correctIndex": 0,
    "explanation": "验证符合已存修改时间，证明客户端副本现行。静态回答因此返回无正文 304。",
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
    "question": "用户专属报告资产经 setHeaders private 缓存时发何指令？\n\n```\napp.use(\"/reports\", express.static(\"private-reports\", { setHeaders: (res) => res.set(\"Cache-Control\", \"private, no-cache\") }));\n```",
    "options": [
      "public, max-age=31536000 给共享缓存",
      "private, no-cache，限浏览器存储加再验证",
      "immutable 一年",
      "无指令因为报告动态"
    ],
    "correctIndex": 1,
    "explanation": "钩子把响应标 private 且可再验证。共享缓存不得为他人存该用户报告资产。",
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
    "question": "no-cache 再验证资产政策复用时要求什么？\n\n```\napp.use(express.static(\"public\", { setHeaders: (res) => res.set(\"Cache-Control\", \"no-cache\") }));\n```",
    "options": [
      "浏览器立即删已存副本",
      "不查永远服务副本",
      "复用已存副本前向源站条件检查",
      "每请求新 URL 文件名"
    ],
    "correctIndex": 2,
    "explanation": "no-cache 允许存储但用前要求再验证。验证符让该检查以条件请求便宜。",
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
    "question": "dotfiles 忽略且最终 404 路由时 GET /.env 到达由何回答？\n\n```\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\napp.use((req, res) => res.status(404).send(\"not here\"));\n```",
    "options": [
      "public/.env 内容",
      "ignore 设置 403",
      "目录列表",
      "404 not here，因为文件当缺席处理"
    ],
    "correctIndex": 3,
    "explanation": "ignore 让 serve-static 对 dotfile 穿过而非服务。兜底路由因此以其 404 回答。",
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
    "question": "客户端发 Accept-Encoding: gzip 且 public/app.js.gz 也存在时 express.static 发什么？\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "app.js 原样，因为静态不做变体协商",
      "app.js.gz 带 Content-Encoding gzip 自动",
      "406 因为请求 gzip",
      "两文件拼接"
    ],
    "correctIndex": 0,
    "explanation": "serve-static 不从兄弟文件选编码变体。普通 app.js 以 identity 编码服务，除非压缩层介入。",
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
    "question": "媒体客户端对静态文本文件发 Range: bytes=0-3 时回什么？\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "200 整文件",
      "206 Partial Content 前四字节带 Content-Range",
      "416 总是，因为范围需路由",
      "重定向文件 URL"
    ],
    "correctIndex": 1,
    "explanation": "静态文件发送原生尊范围请求。客户端收 206 响应只带所请求字节切片。",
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
    "question": "/app.css 的 HEAD 请求从静态中间件收什么？\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "404 因为 HEAD 路由未注册",
      "全 CSS 正文像 GET",
      "含长度头，无正文字节",
      "重定向 GET 表示"
    ],
    "correctIndex": 2,
    "explanation": "静态服务回答 HEAD 时算与 GET 同头而压载荷字节。客户端可廉价探大小和验证符。",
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
    "question": "部署后 HTML 引 app-77.css 而非 app-11.css 时长缓存客户端取何？\n\n```\n<link rel=\"stylesheet\" href=\"/app-11.css\">\n<!-- changes at deploy to -->\n<link rel=\"stylesheet\" href=\"/app-77.css\">\n```",
    "options": [
      "陈旧 app-11.css 永远，因为缓存忽略 HTML",
      "404 因为哈希 URL 立即过期",
      "两样式表同时",
      "无冲突缓存副本新 app-77.css URL"
    ],
    "correctIndex": 3,
    "explanation": "改文件名改缓存键。客户端全新取新哈希 URL，旧条目只未用老化。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance",
      "deployment"
    ]
  }
,
  {
    "id": 1101,
    "type": "practical",
    "question": "上游中间件未附凭据时 GET /private 发什么？\n\n```\nconst requireAuth = (req, res, next) => req.user ? next() : res.status(401).send(\"login required\");\napp.get(\"/private\", requireAuth, (req, res) => res.send(\"private data\"));\n```",
    "options": [
      "401 login required，处理函数从不运行",
      "\"private data\"，守卫在处理函数后跑",
      "403 forbidden",
      "空正文重定向"
    ],
    "correctIndex": 0,
    "explanation": "守卫在保护处理函数执行前结束未认证请求。客户端收 401 login required 而非私有数据。",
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
    "question": "密码哈希后此检查打印什么？\n\n```\nimport bcrypt from \"bcrypt\";\nconst hash = await bcrypt.hash(\"correct horse\", 12);\nconsole.log(hash === \"correct horse\", hash.startsWith(\"$2\"));\n```",
    "options": [
      "true true，哈希回显输入",
      "false true，不等明文带 bcrypt 标识前缀",
      "false false，bcrypt 输出无前缀",
      "抛错因为 hash 仅同步"
    ],
    "correctIndex": 1,
    "explanation": "Bcrypt 哈希产生以 $2 开头模块 crypt 字符串，永非明文。相等失败而前缀检成功。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "候选令牌长与秘密不同时此比较应做什么？\n\n```\nimport { timingSafeEqual } from \"node:crypto\";\napp.post(\"/check\", (req, res) => {\n  const ok = req.body.token.length === SECRET.length && timingSafeEqual(Buffer.from(req.body.token), Buffer.from(SECRET));\n  res.send(ok ? \"ok\" : \"no\");\n});\n```",
    "options": [
      "抛错因为 timingSafeEqual 接受任意长",
      "前缀合时发 ok",
      "恒时比较前长度守卫发 no",
      "不合崩 worker"
    ],
    "correctIndex": 2,
    "explanation": "timingSafeEqual 要求等长 buffer，长度守卫先短路。不等候选因此答 no 不抛。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "已认证编辑命中仅管理员路由时发何状态？\n\n```\nconst requireRole = (role) => (req, res, next) => !req.user ? res.status(401).send(\"login\") : req.user.role === role ? next() : res.status(403).send(\"forbidden\");\napp.get(\"/admin\", (req, res) => res.send(\"admin panel\"));\n```",
    "options": [
      "200 admin panel，因为已认证意授权",
      "401 login，因为角色检查是认证",
      "重定向 /admin",
      "403 forbidden，身份知但角色不足"
    ],
    "correctIndex": 3,
    "explanation": "用户已认证但缺管理员角色。授权因此以 403 停请求而非运行处理函数。",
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
    "question": "过期访问令牌到达此 API 检查时由何响应？\n\n```\napp.get(\"/data\", (req, res) => {\n  const user = verifyAccessToken(req.get(\"authorization\"));\n  if (!user) return res.status(401).send(\"token expired\");\n  res.send(\"data\");\n});\n```",
    "options": [
      "401 token expired，提示刷新流",
      "200 data，因为过期仅建议",
      "403 forbidden 对过期令牌",
      "验证器 500"
    ],
    "correctIndex": 0,
    "explanation": "验证拒过期令牌，处理函数映 401。客户端知刷新而非重试同令牌。",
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
    "question": "密码过但第二因素待定时此发什么？\n\n```\napp.post(\"/login\", (req, res) => {\n  req.session.mfaPending = true;\n  res.redirect(\"/verify-code\");\n});\n```",
    "options": [
      "立即完全认证 session",
      "重定向码输入步，未完成登录",
      "保护主页",
      "500 因为 MFA 需 passport"
    ],
    "correctIndex": 1,
    "explanation": "Session 记仅第一阶段完。重定向码输入保持保护访问关，直至第二因素验完。",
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
    "question": "提供者 callback 建 req.user Ada 时此处理函数发什么？\n\n```\napp.get(\"/auth/callback\", (req, res) => res.send(\"welcome \" + req.user.name));\n```",
    "options": [
      "空 welcome 因为 OAuth 需密码",
      "401 因为 callback 跳认证",
      "\"welcome Ada\" 来自提供者填充用户",
      "重定向环到 callback"
    ],
    "correctIndex": 2,
    "explanation": "委托认证把已验提供者 profile 附请求。callback 处理函数可按名问候 Ada。",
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
    "question": "HTTPS 上 Basic 凭据解出错密码时此应答什么？\n\n```\napp.get(\"/basic\", (req, res) => {\n  const ok = checkBasic(req.get(\"authorization\"));\n  if (!ok) return res.status(401).set(\"WWW-Authenticate\", \"Basic\").send(\"auth required\");\n  res.send(\"inside\");\n});\n```",
    "options": [
      "200 inside 对任意供凭据",
      "403 因为 Basic 是授权",
      "重定向 HTTPS",
      "401 auth required 带 WWW-Authenticate 挑战"
    ],
    "correctIndex": 3,
    "explanation": "失败凭据得 401 挑战，客户端可再提示。处理函数永不到达 inside 保护响应。",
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
    "question": "已消耗 reset token 再呈时此发什么？\n\n```\napp.post(\"/reset\", (req, res) => {\n  const used = consumeResetToken(req.body.token);\n  res.send(used ? \"password reset\" : \"invalid token\");\n});\n```",
    "options": [
      "\"invalid token\"，单用令牌消耗后死",
      "再 \"password reset\"，令牌可复用",
      "双消耗 500",
      "登录重定向"
    ],
    "correctIndex": 0,
    "explanation": "Reset 令牌是一次性凭据，消耗使其失效。重播同令牌因此不过检查。",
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
    "question": "此登录处理函数中 session 标识怎样？\n\n```\napp.post(\"/login\", (req, res) => {\n  req.session.regenerate(() => { req.session.userId = 7; res.send(\"logged in\"); });\n});\n```",
    "options": [
      "匿名浏览固定不变",
      "存 userId 前新鲜重生成，防 fixation",
      "删后从不替代",
      "成 userId 值 7"
    ],
    "correctIndex": 1,
    "explanation": "重生成在特权边界发新 session id。处理函数只在新鲜 session 存在后存 userId。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "sessions",
      "security"
    ]
  }
,
  {
    "id": 1111,
    "type": "practical",
    "question": "此路由前何须运行才能有 req.login？\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\napp.use(passport.initialize());\napp.post(\"/login\", (req, res) => req.login({ id: 1 }, () => res.send(\"in\")));\n```",
    "options": [
      "单 passport.session()，initialize 可选",
      "只有 express.json()，session 无关",
      "passport.initialize()，在请求安 req.login",
      "无；req.login 是 Express 内置"
    ],
    "correctIndex": 2,
    "explanation": "initialize 以包括 login 的 Passport 方法增补请求。上游注册后处理函数可建 session 登录。",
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
    "question": "有登录 session 的浏览器请求 /me 时何填充 req.user？\n\n```\napp.use(passport.initialize());\napp.use(passport.session());\napp.get(\"/me\", (req, res) => res.send(req.user ? req.user.name : \"anon\"));\n```",
    "options": [
      "路由处理函数自身查 session",
      "本地策略静默重跑",
      "express.json() 读 cookie",
      "passport.session() 把已存 id 反序列化进 req.user"
    ],
    "correctIndex": 3,
    "explanation": "session 中间件把登录存的序列化 id 解析回 user 对象。处理函数因此读恢复名。",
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
    "question": "有效本地凭据到达此路由时客户端得什么？\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", { session: false }), (req, res) => res.send(\"token for \" + req.user.id));\n```",
    "options": [
      "200 正文命名已认证用户 id，无 session 登录",
      "重定向失败页",
      "401 因为 session false 禁认证",
      "响应新密码哈希"
    ],
    "correctIndex": 0,
    "explanation": "session false 只本请求验凭据并传 req.user 向后。处理函数直接答而非建登录 session。",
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
    "question": "密码错、verify callback done(null, false)、无失败重定向配置时由何响应？\n\n```\napp.post(\"/login\", passport.authenticate(\"local\"));\n```",
    "options": [
      "307 自动到 /login",
      "Passport 默认失败处理 401 Unauthorized",
      "200 空 user",
      "假 user 500"
    ],
    "correctIndex": 1,
    "explanation": "无重定向选项 Passport 自完成失败 401。verify 假 user 触发该默认响应。",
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
    "question": "成功时此自定义 callback 做什么？\n\n```\napp.post(\"/login\", (req, res, next) => {\n  passport.authenticate(\"local\", (err, user, info) => {\n    if (!user) return res.status(401).json({ error: info.message });\n    res.json({ id: user.id });\n  })(req, res, next);\n});\n```",
    "options": [
      "不能查失败，因为重定向强制",
      "自动登录用户进 session",
      "成功 user id JSON，失败 401 消息返",
      "抛错因为 callback 需策略"
    ],
    "correctIndex": 2,
    "explanation": "callback 形式把每结果控制权交应用代码。成功发 id JSON，失败发自身 401 载荷。",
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
    "question": "此序列化器下登录时何值最终存 session？\n\n```\npassport.serializeUser((user, done) => done(null, user.id));\n```",
    "options": [
      "含密码哈希完整 user 对象",
      "原始密码",
      "无；序列化器只记日志",
      "仅 user.id 紧凑 session 值"
    ],
    "correctIndex": 3,
    "explanation": "serializeUser 挑请求间持久何。存 id 让 session 小且避敏感记录字段入 cookie 或 store。",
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
    "question": "登出运行后 GET /me 对 req.user 见何？\n\n```\napp.post(\"/logout\", (req, res) => req.logout(() => res.send(\"out\")));\napp.get(\"/me\", (req, res) => res.send(req.user ? \"in\" : \"anon\"));\n```",
    "options": [
      "\"anon\"，因为登出清除 session 中 Passport 状态",
      "浏览器关前仍 \"in\"",
      "500 因为登出删用户",
      "序列化 id 直接打印"
    ],
    "correctIndex": 0,
    "explanation": "req.logout 从 session 删 Passport 登录数据。passport.session() 因此下一请求无可恢复。",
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
    "question": "API 用此注册序时有效登录产生什么？\n\n```\napp.use(passport.initialize());\napp.post(\"/login\", passport.authenticate(\"local\", { session: false }), (req, res) => res.send(\"stateless ok\"));\n```",
    "options": [
      "后续请求 session cookie",
      "200 stateless ok 无登录 session 建",
      "401 因为单 initialize 不能认证",
      "重定向 /login"
    ],
    "correctIndex": 1,
    "explanation": "session false 适合令牌 API：凭据逐请求验，不写 session 状态。initialize 仍供请求管道。",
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
    "question": "verify callback 无匹配用户并调 done(null, false, { message: \"bad creds\" }) 时自定义 callback 可发何？\n\n```\n// inside custom authenticate callback:\nres.status(401).json({ error: info.message });\n```",
    "options": [
      "无；info 无消息",
      "200 带假 user",
      "401 带 info 对象 {\"error\":\"bad creds\"}",
      "重定向因为 info 强制"
    ],
    "correctIndex": 2,
    "explanation": "第三 verify 参数在自定义 callback 成 info。处理函数可在自身错误格式浮现其消息。",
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
    "question": "OAuth 策略完成设 req.user 时此路由发什么？\n\n```\napp.get(\"/auth/google/callback\", passport.authenticate(\"google\", { session: false }), (req, res) => res.send(\"hello \" + req.user.displayName));\n```",
    "options": [
      "401 因为 OAuth 需本地密码",
      "提供者访问令牌作正文",
      "回 Google 重定向环",
      "带 req.user 提供者 displayName 问候"
    ],
    "correctIndex": 3,
    "explanation": "OAuth 认证成功从提供者 profile 填 req.user。处理函数以该 displayName 问候用户。",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  }
,
  {
    "id": 1121,
    "type": "practical",
    "question": "rolling true 一小时 cookie 时每活跃响应过期怎样？\n\n```\napp.use(session({ secret: \"s\", rolling: true, cookie: { maxAge: 3600000 } }));\n```",
    "options": [
      "每响应从现在重启一小时窗口",
      "过期固定自首登录不变",
      "Cookie 成永久",
      "每请求毁 session"
    ],
    "correctIndex": 0,
    "explanation": "Rolling 每响应重发过期倒数。活跃用户不断前推截止，闲置者失效。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "与默认 session 设置比此处首响应有何不同？\n\n```\napp.use(session({ secret: \"s\", saveUninitialized: false }));\napp.get(\"/login\", (req, res) => { req.session.userId = 5; res.send(\"in\"); });\n```",
    "options": [
      "登录用户从不设 cookie",
      "现设 cookie，因为改 session 值得存",
      "无 saveUninitialized 登录失败",
      "session id 正文打印"
    ],
    "correctIndex": 1,
    "explanation": "saveUninitialized false 只扣未碰 session。写 userId 标记已改，Express 持久它设 cookie。",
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
    "question": "一浏览器两请求命中此计数器时第二发什么？\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\napp.get(\"/n\", (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(req.sessionID.slice(0, 8) + \":\" + req.session.count); });\n```",
    "options": [
      "每回新随机前缀和 count 1",
      "空前缀因为 id 每请求变",
      "同 session id 前缀 count 2",
      "500 因为 sessionID 需 store"
    ],
    "correctIndex": 2,
    "explanation": "浏览器回 session cookie，express-session 载同记录。id 前缀重复，自增计数到 2。",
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
    "question": "同请求 destroy 完后 req.session 是什么？\n\n```\napp.get(\"/out\", (req, res) => req.session.destroy(() => res.send(typeof req.session)));\n```",
    "options": [
      "仍旧对象带其数据",
      "同 id 空对象",
      "到 store 字符串隧道",
      "\"undefined\"，因为 destroy 从请求删 session"
    ],
    "correctIndex": 3,
    "explanation": "destroy 删 store 记录并卸 req.session。callback 时处理函数对后续读报 undefined。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "request"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "改后重定向时此代码为何先调 save？\n\n```\napp.post(\"/theme\", (req, res) => {\n  req.session.theme = \"dark\";\n  req.session.save(() => res.redirect(\"/home\"));\n});\n```",
    "options": [
      "等 store 写完，重定向请求可靠读 dark",
      "save() 加密 theme 值",
      "装饰；重定向总竞态",
      "save() 重生成 session id"
    ],
    "correctIndex": 0,
    "explanation": "重定向目标导航后立即读 session。先保存保证后继请求载入前 store 持 dark。",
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
    "question": "密钥轮到 [\"newSecret\", \"oldSecret\"] 时旧密钥签 cookie 怎样？\n\n```\napp.use(session({ secret: [\"newSecret\", \"oldSecret\"], resave: false, saveUninitialized: false }));\n```",
    "options": [
      "被拒用户登出",
      "轮换期仍验，新 cookie 以 newSecret 签",
      "客户端自动重签",
      "每响应设两 cookie"
    ],
    "correctIndex": 1,
    "explanation": "密钥数组验时试用，分阶段轮换。现有 session 活，刷新 cookie 移新密钥。",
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
    "question": "浏览器明文 HTTP 访问用此 secure session cookie 的站时下一请求到何？\n\n```\napp.use(session({ secret: \"s\", cookie: { secure: true } }));\napp.get(\"/n\", (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(String(req.session.count)); });\n```",
    "options": [
      "Count HTTP 正常增",
      "服务器自动降 secure 明文",
      "Secure cookie HTTP 不发，每请求新 session 自 1 起",
      "Express 不安全 session 读抛错"
    ],
    "correctIndex": 2,
    "explanation": "浏览器拒在 http origin 发 Secure cookie。无回 id 每访建新鲜 session 计数器重启。",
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
    "question": "touch() 对此少改 session 完成何？\n\n```\napp.use(session({ secret: \"s\", resave: false }));\napp.get(\"/ping\", (req, res) => { req.session.touch(); res.send(\"pong\"); });\n```",
    "options": [
      "删 session 数据",
      "轮换 session id",
      "安全登出用户",
      "不改数据刷新已存 session 过期"
    ],
    "correctIndex": 3,
    "explanation": "touch 推现有记录 store TTL。数据不动，服务端寿命延长。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "此计数器首访发何并设何？\n\n```\napp.use(session({ secret: \"s\", saveUninitialized: false }));\napp.get(\"/n\", (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(String(req.session.count)); });\n```",
    "options": [
      "正文 1 带 session cookie，因为 session 已改",
      "正文 0 无 cookie 因为未初始化",
      "正文 undefined 带 cookie",
      "500 因为 count 起 undefined"
    ],
    "correctIndex": 0,
    "explanation": "赋 count 改新鲜 session，尽管 saveUninitialized false 它被存。响应带正文 1 与新 cookie 两者。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "session 存 Date 下请求序列化 store 读回时到何类型？\n\n```\napp.get(\"/set\", (req, res) => { req.session.when = new Date(); res.send(\"stored\"); });\napp.get(\"/get\", (req, res) => res.send(typeof req.session.when));\n```",
    "options": [
      "\"object\" Date 方法完好",
      "\"string\"，因为 store JSON 序列化 Date 转文本",
      "undefined，因为 Date 不能存",
      "自动数字时间戳"
    ],
    "correctIndex": 1,
    "explanation": "服务端 store 序列化 session 载荷，通常 JSON。Date 等类实例复活为普通字符串，除非安排自定义 reviver。",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "json"
    ]
  }
,
  {
    "id": 1131,
    "type": "practical",
    "question": "默认 cors() 下 Origin https://a.example 简单 GET 到达时何头回答？\n\n```\napp.use(cors());\napp.get(\"/x\", (req, res) => res.send(\"x\"));\n```",
    "options": [
      "简单请求无 CORS 头",
      "Access-Control-Allow-Origin: https://a.example 反射",
      "Access-Control-Allow-Origin: *",
      "预检重定向"
    ],
    "correctIndex": 2,
    "explanation": "默认配置通配值许任意 origin。简单跨源 GET 响应因此带 Access-Control-Allow-Origin: *。",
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
    "question": "一允许 origin 带凭据配置回答该 origin fetch 时出现何头？\n\n```\napp.use(cors({ origin: \"https://app.example\", credentials: true }));\n```",
    "options": [
      "通配 origin 加凭据浏览器禁",
      "无 CORS 头因为凭据禁用 CORS",
      "只有 Vary 头",
      "Access-Control-Allow-Origin: https://app.example 与 Access-Control-Allow-Credentials: true"
    ],
    "correctIndex": 3,
    "explanation": "凭据模式要求具体 origin 回显。那对头让浏览器把响应公开带凭据脚本。",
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
    "question": "origin 函数经 callback 错误拒 https://evil.example 时浏览器见何？\n\n```\nconst corsFn = cors({ origin: (origin, cb) => origin === \"https://ok.example\" ? cb(null, true) : cb(new Error(\"denied\")) });\napp.use(corsFn);\n```",
    "options": [
      "无许可错误路径，浏览器挡读",
      "Access-Control-Allow-Origin: * 兜底",
      "供调试回显 evil origin",
      "总 204 预检成功"
    ],
    "correctIndex": 0,
    "explanation": "callback 错误跳许可头进错误处理。无匹配 allow-origin 授权，浏览器脚本不能读响应。",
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
    "question": "此配置 X-Token 请求头预检公告时 allow-headers 由何回答？\n\n```\napp.use(cors({ allowedHeaders: [\"Content-Type\", \"X-Token\"] }));\n```",
    "options": [
      "只有 Content-Type，自定义头从不许",
      "Access-Control-Allow-Headers 列 Content-Type 与 X-Token",
      "所请求头回显无授权",
      "根本无预检处理"
    ],
    "correctIndex": 1,
    "explanation": "allowedHeaders 白名单在预检授权中返回。浏览器然后可在真跨源请求发 X-Token。",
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
    "question": "methods 配置时 DELETE 预检到达时何授权含 DELETE？\n\n```\napp.use(cors({ methods: [\"GET\", \"DELETE\"] }));\n```",
    "options": [
      "只有 GET 授权",
      "DELETE 预检规则总拒",
      "Access-Control-Allow-Methods 含 GET 与 DELETE",
      "Methods 从路由处理函数读"
    ],
    "correctIndex": 2,
    "explanation": "methods 选项供预检答 Access-Control-Allow-Methods。真请求发前 DELETE 因此过协商。",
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
    "question": "maxAge 600 时何预检缓存寿命适用？\n\n```\napp.use(cors({ maxAge: 600 }));\n```",
    "options": [
      "600 毫秒预检缓存",
      "预检不能缓存",
      "600 秒 session cookie 过期",
      "Access-Control-Max-Age: 600 秒"
    ],
    "correctIndex": 3,
    "explanation": "浏览器缓存该预检授权六百秒。那窗内重复调用跳 OPTIONS 往返。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "performance"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "此响应设 X-Request-Id 时配置须加何让浏览器 JS 跨源读它？\n\n```\napp.use(cors({ exposedHeaders: [\"X-Request-Id\"] }));\napp.get(\"/x\", (req, res) => { res.set(\"X-Request-Id\", \"r1\"); res.send(\"x\"); });\n```",
    "options": [
      "exposedHeaders 授权已在，经 Access-Control-Expose-Headers 返回它",
      "无；跨源全头可读",
      "单独 credentials true 公开一切",
      "重定向同源副本"
    ],
    "correctIndex": 0,
    "explanation": "自定义响应头跨源藏，公开除外。此配置把 X-Request-Id 列白名单，fetch 代码可读 r1 值。",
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
    "question": "带凭据 fetch 用通配 origin 配置时浏览器怎样？\n\n```\napp.use(cors({ origin: \"*\", credentials: true }));\n```",
    "options": [
      "现代浏览器通配凭据可用",
      "浏览器拒带凭据读响应因为此处通配无效",
      "Express 把 * 重写请求 origin",
      "Cookie 服务端剥"
    ],
    "correctIndex": 1,
    "explanation": "带凭据响应必须命名具体 origin，永非 *。浏览器因此挡脚本读该通配带凭据答。",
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
    "question": "反射 origin 的 cors 回答请求时何 Vary 值护共享缓存？\n\n```\napp.use(cors({ origin: true, credentials: true }));\napp.get(\"/x\", (req, res) => res.send(\"x\"));\n```",
    "options": [
      "反射 origin 不需 Vary",
      "Vary: Cookie 代替",
      "cors 中间件加 Vary: Origin",
      "cors 强制 Cache-Control private"
    ],
    "correctIndex": 2,
    "explanation": "逐请求反射 origin 使响应 origin 专属。cors 加 Vary: Origin，缓存单独存每变体。",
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
    "question": "preflightContinue true 时谁回答 OPTIONS 预检？\n\n```\napp.use(cors({ preflightContinue: true }));\napp.options(\"*splat\", (req, res) => res.status(200).send(\"custom options\"));\n```",
    "options": [
      "cors 中间件终止它发 204 不论",
      "Express 404 因为 OPTIONS 不能路由",
      "下一 GET 处理函数运行",
      "控制向后传，自定义 OPTIONS 处理函数响应"
    ],
    "correctIndex": 3,
    "explanation": "preflightContinue 阻止 cors 终止预检。应用 OPTIONS 路由然后可造自定义预检响应。",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "routing",
      "response"
    ]
  }
,
  {
    "id": 1141,
    "type": "practical",
    "question": "默认 helmet() 下 GET / 带何头？\n\n```\napp.use(helmet());\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "默认加固头中 Content-Security-Policy",
      "只有带 Node 版本 Server 头",
      "无头因为 helmet 只启动行",
      "helmet session 的 Set-Cookie"
    ],
    "correctIndex": 0,
    "explanation": "默认 helmet 应用包包括 Content-Security-Policy 头。此后注册每路由响应带那些默认。",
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
    "question": "frameguard deny 时 X-Frame-Options 发什么？\n\n```\napp.use(helmet({ frameguard: { action: \"deny\" } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "ALLOWALL",
      "DENY，处处拒框架",
      "不论 deny 总 SAMEORIGIN",
      "无头因为 deny 禁框架检查"
    ],
    "correctIndex": 1,
    "explanation": "deny 动作映 DENY 指令。浏览器因此拒在任何框内渲染该页。",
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
    "question": "HTTPS 上此配置 Strict-Transport-Security 值产生何？\n\n```\napp.use(helmet({ hsts: { maxAge: 31536000, includeSubDomains: true } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "max-age=0 禁用 HSTS",
      "只有 includeSubDomains 无年龄",
      "max-age=31536000; includeSubDomains",
      "重定向完全取代头"
    ],
    "correctIndex": 2,
    "explanation": "数字标志原样成指令列表。浏览器一年子域含地钉 HTTPS。",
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
    "question": "此设置发何 Referrer-Policy？\n\n```\napp.use(helmet({ referrerPolicy: { policy: \"no-referrer\" } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "unsafe-url 发完整 referrer",
      "默认覆盖 origin-when-cross-origin",
      "无头因为政策对象禁用它",
      "no-referrer 压披露 referrer"
    ],
    "correctIndex": 3,
    "explanation": "已配政策原样发出。本页导航根本不发 Referer 头。",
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
    "question": "CSP 显式禁用时 GET / 缺什么？\n\n```\napp.use(helmet({ contentSecurityPolicy: false }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "只有 Content-Security-Policy 头，其余留",
      "删全部 helmet 头",
      "只有 X-Frame-Options 留",
      "响应正文被压"
    ],
    "correctIndex": 0,
    "explanation": "禁用一保护只删其头。余 Helmet 默认仍适用响应。",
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
    "question": "此配置设何 opener 政策头？\n\n```\napp.use(helmet({ crossOriginOpenerPolicy: { policy: \"same-origin\" } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "Cross-Origin-Opener-Policy: unsafe-none",
      "Cross-Origin-Opener-Policy: same-origin",
      "Access-Control-Allow-Origin: *",
      "无 opener 头因为 Helmet 无 COOP"
    ],
    "correctIndex": 1,
    "explanation": "已配政策值作 Cross-Origin-Opener-Policy 发出。跨源 opener 句柄因此对该页切断。",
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
    "question": "此 dnsPrefetchControl 设置发什么？\n\n```\napp.use(helmet({ dnsPrefetchControl: { allow: false } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "X-DNS-Prefetch-Control: on",
      "无头因为 false 禁 Helmet",
      "X-DNS-Prefetch-Control: off",
      "DNS 重定向头"
    ],
    "correctIndex": 2,
    "explanation": "allow false 转 off 值。浏览器然后不对页面链接推测 DNS 查询。",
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
    "question": "noSniff 禁用时缺何头？\n\n```\napp.use(helmet({ noSniff: false }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "Content-Type",
      "Content-Security-Policy 总同消失",
      "Date",
      "X-Content-Type-Options"
    ],
    "correctIndex": 3,
    "explanation": "设 noSniff false 只删 nosniff 头。余默认留，MIME 嗅探保护缺席。",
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
    "question": "页面带 CSP script-src self 及内联 script 块时浏览器怎样？\n\n```\napp.use(helmet({ contentSecurityPolicy: { directives: { scriptSrc: [\"'self'\"] } } }));\napp.get(\"/\", (req, res) => res.send(\"<script>alert(1)</script>\"));\n```",
    "options": [
      "浏览器在政策下挡内联脚本",
      "标记可信内联脚本运行",
      "Express 服务端剥 script 标签",
      "500 响应取代页面"
    ],
    "correctIndex": 0,
    "explanation": "script-src self 无 nonce 或 hash 许不准内联执行。浏览器拒运行内联块。",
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
    "question": "helmet 先跑后路由抛错时错误响应加固头怎样？\n\n```\napp.use(helmet());\napp.get(\"/boom\", () => { throw new Error(\"boom\"); });\n```",
    "options": [
      "头消失因为错误跳中间件",
      "它们已在路由前由 helmet 设，错误响应保留它们",
      "Express 错误时重生成全部头",
      "只有状态变，毒余者"
    ],
    "correctIndex": 1,
    "explanation": "头在中间件过时写响应。到后处理函数的错误因此仍带早设 Helmet 值。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security",
      "error-handling"
    ]
  }
,
  {
    "id": 1151,
    "type": "practical",
    "question": "同窗口第三请求到达 max 2 时由何响应？\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2 });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "200 ok，窗口仅建议",
      "限额耗尽 503",
      "429 Too Many Requests 处理函数不运行",
      "重定向稍后重试"
    ],
    "correctIndex": 2,
    "explanation": "前两请求耗桶，第三处理函数前被拒。客户端见默认 429 响应。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "skipFailedRequests 下 max 2 后三失败请求时第三怎样？\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2, skipFailedRequests: true });\napp.get(\"/x\", limiter, (req, res) => res.status(500).send(\"broken\"));\n```",
    "options": [
      "429，因为失败总计",
      "200 ok 因为限流器当成功过它",
      "未计请求挂起",
      "处理函数仍运行发 500，配额不因失败动"
    ],
    "correctIndex": 3,
    "explanation": "此选项错误响应排除计数。第三请求因此到处理函数再回其 500。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "error-handling"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "配额用尽自定义处理函数运行时客户端收什么？\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 1, handler: (req, res) => res.status(429).json({ error: \"slow down\" }) });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "处理函数 429 JSON {\"error\":\"slow down\"}",
      "纯文本 Too Many Requests",
      "200 ok 带警告头",
      "重定向 /slow"
    ],
    "correctIndex": 0,
    "explanation": "处理函数取代默认拒绝正文。超限客户端收其 JSON 形态状态 429。",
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
    "question": "两设备共 user 7 且桶键 user id 时第三合并请求撞何？\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2, keyGenerator: (req) => String(req.userId) });\n```",
    "options": [
      "无；一用户设备各预算",
      "429 跨两设备用户账户",
      "IP 不同新桶",
      "只有第二设备限"
    ],
    "correctIndex": 1,
    "explanation": "按 user id 键把全设备汇一预算。第三合并请求超它被拒。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "authentication"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "首响应剩余预算计数器带何？\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 5, standardHeaders: true });\napp.get(\"/x\", limiter, (req, res) => res.send(res.get(\"RateLimit-Remaining\") || \"none\"));\n```",
    "options": [
      "\"none\"，因为头只在 429 到",
      "\"5\"，失败前不动",
      "\"4\"，五预算耗一",
      "改为原始重置时间戳"
    ],
    "correctIndex": 2,
    "explanation": "标准头在处理函数前限流运行时设。耗五中一后剩 4。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "请求间一秒窗口过期后 max-1 客户端之后怎样？\n\n```\nconst limiter = rateLimit({ windowMs: 1000, limit: 1 });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "仍挡至重启",
      "默认退避挡一分钟",
      "每窗口限额双倍",
      "再允许，因为计数器窗口重置"
    ],
    "correctIndex": 3,
    "explanation": "固定窗口过期清计数器。一秒过后同客户端新预算起。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "失败登录以 skipSuccessfulRequests 计时 max 2 第三坏尝试怎样？\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2, skipSuccessfulRequests: true });\napp.post(\"/login\", limiter, (req, res) => res.status(401).send(\"bad credentials\"));\n```",
    "options": [
      "429，因为两失败尝试耗预算",
      "401 再，因为成功跳过",
      "200 ok 后忽略失败",
      "状态代锁 cookie"
    ],
    "correctIndex": 0,
    "explanation": "只有成功豁免，每 401 失败增计数器。第三尝试凭据查前以 429 节流。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "authentication"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "limit 0 时首请求收什么？\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 0 });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "200 ok，零意无限",
      "429 立即，窗起预算耗尽",
      "无效限额校验 500",
      "零禁用路由重定向"
    ],
    "correctIndex": 1,
    "explanation": "限额零窗内不额度。首请求也被 429 拒。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "更严登录限流器许每窗五尝试时第六由何答？\n\n```\nconst loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: true });\napp.post(\"/login\", loginLimiter, (req, res) => res.send(\"trying\"));\n```",
    "options": [
      "再凭据查 200 trying",
      "限流器插验证码挑战",
      "登录处理函数运行前 429",
      "延迟慢响应"
    ],
    "correctIndex": 2,
    "explanation": "逐路由更严限额紧节流凭据猜测。窗内第六尝试永不到登录逻辑。",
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
    "question": "两实例共一 Redis store 时已用客户端第二实例见何？\n\n```\nconst limiterA = rateLimit({ store: redisStore, windowMs: 60000, limit: 1 });\nconst limiterB = rateLimit({ store: redisStore, windowMs: 60000, limit: 1 });\n```",
    "options": [
      "新预算因为进程不同",
      "头合并双限额",
      "共享 store 启动错误",
      "共享计数器，客户端已到限额"
    ],
    "correctIndex": 3,
    "explanation": "两限流器读写同 Redis 计数器。无论哪实例收请求全机队预算因此守。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "deployment",
      "clustering"
    ]
  }
,
  {
    "id": 1161,
    "type": "practical",
    "question": "处理函数拼接 req.query.id 建 SQL 时输入 \"1 OR 1=1\" 启用何攻击？\n\n```\nconst sql = \"SELECT * FROM users WHERE id = \" + req.query.id;\ndb.query(sql);\n```",
    "options": [
      "SQL 注入改 WHERE 子句倾全部用户",
      "无；拼接转义值",
      "只有更慢查询",
      "驱动自动参数化"
    ],
    "correctIndex": 0,
    "explanation": "载荷成 SQL 文法一部分而非一值。字符串拼查询把语句逻辑控制权给攻击者。",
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
    "question": "模板 h1= name 且用户提交 script 标签为 name 时渲染何？\n\n```\napp.get(\"/\", (req, res) => res.render(\"hello\", { name: req.query.name }));\n```",
    "options": [
      "页中可执行 script 元素",
      "自动转义脚本显为惰性文本",
      "数据尖括号 500",
      "因 render 意信任原始 HTML"
    ],
    "correctIndex": 1,
    "explanation": "Pug 式插值默认转义 HTML 元字符。提交标记因此显为文本而非执行。",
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
    "question": "此白名单重定向对 next=https://evil.example 做什么？\n\n```\napp.get(\"/go\", (req, res) => {\n  const next = req.query.next;\n  if (!next || !next.startsWith(\"/\") || next.startsWith(\"//\")) return res.status(400).send(\"bad next\");\n  res.redirect(next);\n});\n```",
    "options": [
      "总重定向 evil origin",
      "去域后本地重定向",
      "以 400 拒因为只本地路径过",
      "抛错因为重定向需绝对 URL"
    ],
    "correctIndex": 2,
    "explanation": "本地路径检查重定向前拒绝对和协议相对目标。evil URL 不过白名单得 400。",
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
    "question": "5 MB JSON 正文贴到 10 kb 限额解析器时由何响应？\n\n```\napp.use(express.json({ limit: \"10kb\" }));\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"rejected\"));\n```",
    "options": [
      "200 in 静默截断后",
      "400 rejected 因大小",
      "路由带部分对象运行",
      "413 rejected 来自解析器限额"
    ],
    "correctIndex": 3,
    "explanation": "字节限额以 413 错误早中止超大载荷。处理函数浮现该状态而非解析无界输入。",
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
    "question": "HTTP 请求命中重定向中间件后生产 app 时发何？\n\n```\napp.use((req, res, next) => req.secure ? next() : res.redirect(301, \"https://\" + req.get(\"host\") + req.originalUrl));\n```",
    "options": [
      "301 到同 URL https 上",
      "明文 HTTP 响应",
      "500 因为 secure false",
      "标降级 cookie"
    ],
    "correctIndex": 0,
    "explanation": "不安全请求弹到 TLS 并保留路径查询。只有安全流量进应用处理函数。",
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
    "question": "跨站伪造 POST 到达 SameSite=Strict session app 时处理函数见何？\n\n```\n// session cookie set with sameSite: \"strict\"\napp.post(\"/transfer\", (req, res) => res.send(req.session.userId ? \"moved\" : \"anonymous\"));\n```",
    "options": [
      "受害者 userId，启用伪造转移",
      "无 session cookie，处理函数当匿名",
      "自动附 CSRF 令牌",
      "Express 核心 403"
    ],
    "correctIndex": 1,
    "explanation": "Strict cookie 跨站 POST 扣。环境权威永不到处理函数，伪造转移不能骑 session。",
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
    "question": "npm audit 报已装依赖关键公告时安全响应为何？\n\n```\n$ npm audit\n3 vulnerabilities (1 critical, 2 moderate)\n```",
    "options": [
      "无网络暴露忽略公告",
      "删 package-lock.json 藏它们",
      "打补丁或更新受影响包并重审",
      "重启服务器清公告"
    ],
    "correctIndex": 2,
    "explanation": "生产已知脆弱代码是可补丁风险。更新被标包消除暴露，而非绕它重启。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "此参数化处理函数对 id \"1 OR 1=1\" 做什么？\n\n```\napp.get(\"/user\", async (req, res) => {\n  const rows = await db.query(\"SELECT * FROM users WHERE id = ?\", [req.query.id]);\n  res.json(rows);\n});\n```",
    "options": [
      "跑注入 OR 子句返回全部用户",
      "驱动语法错误抛",
      "双引号自动转义",
      "整字符串当一 id 值，不合任何用户"
    ],
    "correctIndex": 3,
    "explanation": "驱动把值与 SQL 文本分开绑定。恶意字符串只能当数据比较，无行合它。",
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
    "question": "此处理函数原始查询输入回显为 HTML 时风险何在？\n\n```\napp.get(\"/hi\", (req, res) => res.send(\"<h1>Hello \" + req.query.name + \"</h1>\"));\n```",
    "options": [
      "反射 XSS：构造 name 可注可执行脚本",
      "无，因为 send 转字符串",
      "仅长名大响应",
      "Express 自动 CSP 保护"
    ],
    "correctIndex": 0,
    "explanation": "未转输入拼 HTML 让攻击者跳出标题。受害者跟构造链接在 origin 执行注入脚本。",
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
    "question": "响应因无人禁用而广告 X-Powered-By: Express 时泄何信息？\n\n```\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Session 密钥",
      "攻击者针对已知问题用的框架指纹提示",
      "数据库连接串",
      "头中用户密码"
    ],
    "correctIndex": 1,
    "explanation": "powered-by 横幅免费命名栈。删它是简单卫生，拒攻击者即时指纹。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "app",
      "response"
    ]
  }
,
  {
    "id": 1171,
    "type": "practical",
    "question": "子应用模板打印 title，父在挂载后设它时显何？\n\n```\nconst admin = express();\nadmin.set(\"view engine\", \"pug\");\nadmin.get(\"/\", (req, res) => res.render(\"dash\"));\napp.use(\"/admin\", admin);\napp.locals.title = \"ParentTitle\";\n```",
    "options": [
      "空，因为子应用忽略父 locals",
      "晚 locals 启动错误",
      "\"ParentTitle\" 经挂载时设置链继承",
      "改显字面 app 名"
    ],
    "correctIndex": 2,
    "explanation": "挂载把子应用配置查找链到父。父后设值对子渲染可见。",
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
    "question": "GET /admin/who 从 req.app 发什么？\n\n```\nconst admin = express();\nadmin.set(\"name\", \"admin-sub\");\napp.set(\"name\", \"parent\");\nadmin.get(\"/who\", (req, res) => res.send(req.app.get(\"name\")));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"parent\"，因为 req.app 总外层 app",
      "undefined，因为子应用藏设置",
      "挂载路径 /admin",
      "\"admin-sub\"，层执行中的 app"
    ],
    "correctIndex": 3,
    "explanation": "子应用路由内 req.app 指向子应用。其自身 name 设置因此胜父值。",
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
    "question": "此子应用挂载时记什么？\n\n```\nadmin.on(\"mount\", (parent) => console.log(parent === app));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "true 一次，处理函数传入父 app",
      "无；mount 事件只 router",
      "每请求 false",
      "报错因为 on() 需 server"
    ],
    "correctIndex": 0,
    "explanation": "挂载在子发出事件一次带父引用。与 app 严格相等因此记 true。",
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
    "question": "GET /admin/unknown 子应用无匹配时由何答？\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(\"panel\"));\napp.use(\"/admin\", admin);\napp.use((req, res) => res.status(404).send(\"parent missing\"));\n```",
    "options": [
      "子应用内置 404 页立即",
      "\"parent missing\"，挂载穿过后",
      "\"panel\" 作兜底",
      "挂起因为穿过禁用"
    ],
    "correctIndex": 1,
    "explanation": "未匹配子应用请求回控制父栈。后兜底然后产生其 404 响应。",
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
    "question": "父日志中间件挂载前注册时子应用响应带何头？\n\n```\napp.use((req, res, next) => { res.set(\"X-Parent\", \"seen\"); next(); });\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(\"panel\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "无头，子应用跳父中间件",
      "仅穿过响应",
      "X-Parent: seen 向内分发前设",
      "两 app 重复头"
    ],
    "correctIndex": 2,
    "explanation": "早父中间件在挂载层交控制子应用前运行。其头留进子应用响应。",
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
    "question": "中间件挂载后注册且子应用响应时缺何头？\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(\"panel\"));\napp.use(\"/admin\", admin);\napp.use((req, res, next) => { res.set(\"X-Late\", \"no\"); next(); });\n```",
    "options": [
      "X-Late 在，序从不重要",
      "两头都出现",
      "请求在晚中间件 404",
      "X-Late 缺因响应在子应用内结束"
    ],
    "correctIndex": 3,
    "explanation": "子应用结束响应不调对外 next，后父层从不运行。X-Late 因此缺该答。",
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
    "question": "两子应用在 /admin 与 /shop 时 GET /shop/cart 由何答？\n\n```\nconst shop = express();\nshop.get(\"/cart\", (req, res) => res.send(\"cart\")); app.use(\"/shop\", shop);\nconst admin = express();\nadmin.get(\"/cart\", (req, res) => res.send(\"admin cart\")); app.use(\"/admin\", admin);\n```",
    "options": [
      "\"cart\" 按前缀分发进 shop 子应用",
      "\"admin cart\" 来自首注册子应用",
      "404 因为只许一子应用挂",
      "两 cart 合并"
    ],
    "correctIndex": 0,
    "explanation": "前缀分发为 /shop/cart 选 shop app。其相对 /cart 路由然后处理去前缀剩余。",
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
    "question": "子应用无路径挂载时 GET /home 发什么？\n\n```\nconst site = express();\nsite.get(\"/home\", (req, res) => res.send(\"home\"));\napp.use(site);\n```",
    "options": [
      "404，因为子应用需前缀",
      "\"home\" 挂根分发完整路径",
      "重定向 /site/home",
      "改父 index 路由"
    ],
    "correctIndex": 1,
    "explanation": "无路径挂载把子应用放 /，其路由见完整请求路径。/home 因此直接匹配。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "子应用本地覆盖 title 时其模板显何？\n\n```\nconst admin = express();\nadmin.locals.title = \"Admin\";\napp.locals.title = \"Parent\";\nadmin.set(\"view engine\", \"pug\");\nadmin.get(\"/\", (req, res) => res.render(\"dash\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"Parent\"，因为父总覆盖子",
      "空，因为 locals 不能覆盖",
      "\"Admin\" 来自子应用本地 locals 胜",
      "重复 title 启动错误"
    ],
    "correctIndex": 2,
    "explanation": "执行子应用为其渲染合自身 locals 层。其 Admin 值因此遮继承父默认。",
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
    "question": "GET /admin/panel/x 从子应用内发什么？\n\n```\nconst admin = express();\nadmin.get(\"/panel/x\", (req, res) => res.send(req.baseUrl + \"|\" + req.path));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"/admin/panel/x|/admin/panel/x\"",
      "\"|/admin/panel/x\" 无挂载记录",
      "\"/panel/x|/admin\" 逆序",
      "\"/admin|/panel/x\" 前缀在 baseUrl 剩余在 path"
    ],
    "correctIndex": 3,
    "explanation": "子应用内 baseUrl 记挂载前缀，path 是去前缀剩余。以竖线拼接显 /admin|/panel/x。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting",
      "request"
    ]
  }
,
  {
    "id": 1181,
    "type": "practical",
    "question": "/api 挂载中间件对恰 GET /api 记什么？\n\n```\napp.use(\"/api\", (req, res, next) => { console.log(JSON.stringify(req.url)); next(); });\napp.get(\"/api\", (req, res) => res.send(\"root\"));\n```",
    "options": [
      "\"/\" 去前缀剩余",
      "\"\" 空字符串",
      "\"/api\" 未去前缀",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "从精确挂载 URL 去 /api 前缀剩下单斜杠。日志因此打印带引号斜杠剩余。",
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
    "question": "挂载中间件调 next 后父路由运行，路由见何路径？\n\n```\napp.use(\"/api\", (req, res, next) => next());\napp.get(\"/api/items\", (req, res) => res.send(req.url));\n```",
    "options": [
      "\"/items\" 挂载外仍去前缀",
      "\"/api/items\" 离挂载层后恢复",
      "只有 \"/api\"",
      "空 url"
    ],
    "correctIndex": 1,
    "explanation": "去前缀只在挂载层内适用。其后父路由匹配并再见完整原始路径。",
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
    "question": "/api 挂载加兜底时 GET /apiary 由何答？\n\n```\napp.use(\"/api\", (req, res) => res.send(\"api zone\"));\napp.use((req, res) => res.send(\"outside\"));\n```",
    "options": [
      "\"api zone\" 因为前缀是文本",
      "挂载匹配 404",
      "\"outside\"，因为 /apiary 越片段边界",
      "\"apiary\" 路径回显"
    ],
    "correctIndex": 2,
    "explanation": "挂载匹配要求前缀后片段边界。/apiary 是兄弟名，控制穿到 outside 兜底。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "routing"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "数组挂载时 GET /b/x 发什么？\n\n```\napp.use([\"/a\", \"/b\"], (req, res) => res.send(\"zone:\" + req.baseUrl));\n```",
    "options": [
      "404 因为数组不能挂中间件",
      "总用首条目 \"zone:/a\"",
      "多路径挂载错误",
      "\"zone:/b\" 第二挂载下分发"
    ],
    "correctIndex": 3,
    "explanation": "数组每条目为其前缀注册层。/b 挂载匹配并把 /b 记 baseUrl。",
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
    "question": "嵌套挂载 /api 然后 /v1 到达处理函数时记何 baseUrl 与 url？\n\n```\nconst v1 = express.Router();\nv1.get(\"/x\", (req, res) => res.send(req.baseUrl + \"|\" + req.url));\nconst api = express.Router();\napi.use(\"/v1\", v1);\napp.use(\"/api\", api);\n```",
    "options": [
      "\"/api/v1|/x\" 累积前缀与剩余",
      "\"/v1|/api/x\" 仅最内挂载",
      "\"|/api/v1/x\" 无 baseUrl",
      "\"/api|/v1/x\" 仅首挂载"
    ],
    "correctIndex": 0,
    "explanation": "每挂载把前缀追加 baseUrl 并去其前缀自 url。最内处理函数因此见 /api/v1 与 /x。",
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
    "question": "/api 路由抛错且有路径挂错误处理函数存在时由何答？\n\n```\napp.get(\"/api/boom\", () => { throw new Error(\"api\"); });\napp.use(\"/api\", (err, req, res, next) => res.send(\"api handler\"));\napp.use((err, req, res, next) => res.send(\"global handler\"));\n```",
    "options": [
      "\"global handler\" 因为路径挂跳错误",
      "\"api handler\" 限定 /api 子树",
      "内置错误页",
      "404 not found"
    ],
    "correctIndex": 1,
    "explanation": "错误在 /api 挂载下产生，其限定错误层先匹配。该处理函数发 api handler 响应。",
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
    "question": "此参数化挂载下 GET /org/42/members 发什么？\n\n```\nconst child = express.Router({ mergeParams: true });\nchild.get(\"/members\", (req, res) => res.send(req.params.orgId));\napp.use(\"/org/:orgId\", child);\n```",
    "options": [
      "undefined 因为挂载不能捕获",
      "404 因为子路由缺 id",
      "\"42\" mergeParams 带进来",
      "完整路径字符串"
    ],
    "correctIndex": 2,
    "explanation": "挂载模式捕获 orgId，mergeParams 向子公开父捕获。处理函数因此发 42。",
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
    "question": "两挂载共 /api 首调 next 时 GET /api/x 发何？\n\n```\napp.use(\"/api\", (req, res, next) => next());\napp.use(\"/api\", (req, res) => res.send(\"second mount\"));\n```",
    "options": [
      "404，因为重复挂载冲突",
      "\"first mount\" 来自 next() 调用正文",
      "两合响应",
      "\"second mount\" 穿过到达"
    ],
    "correctIndex": 3,
    "explanation": "注册序运行首挂载，它向后委托。第二 /api 层然后匹配发其响应。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "默认设置适用时 /API 挂载下 GET /api/x 由何答？\n\n```\napp.use(\"/API\", (req, res) => res.send(\"zone\"));\napp.use((req, res) => res.send(\"outside\"));\n```",
    "options": [
      "\"zone\" 因为默认匹配忽略大小写",
      "\"outside\" 因为挂载大小写须合",
      "301 到 /API/x",
      "不合层 500"
    ],
    "correctIndex": 0,
    "explanation": "除非启用该设置，否则层大小写不敏感匹配。小写请求因此进大写挂载。",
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
    "question": "挂载声明带尾斜杠时 GET /api/x 由何答？\n\n```\napp.use(\"/api/\", (req, res) => res.send(\"zone:\" + req.url));\n```",
    "options": [
      "404 因为尾斜杠使挂载无效",
      "\"zone:/x\"，像 /api 挂载去剩余般处理",
      "\"zone:/api/x\" 斜杠未去",
      "重定向 /api/x"
    ],
    "correctIndex": 1,
    "explanation": "尾斜杠挂载匹配时像普通前缀归一。/api 下请求向内分发以 /x 为剩余。",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware",
      "request"
    ]
  }
,
  {
    "id": 1191,
    "type": "practical",
    "question": "Express 5 中此 async 路由处理函数 reject 时由何答？\n\n```\napp.get(\"/down\", async (req, res) => { throw Object.assign(new Error(\"upstream down\"), { status: 503 }); });\napp.use((err, req, res, next) => res.status(err.status || 500).send(err.message));\n```",
    "options": [
      "挂起连接",
      "200 空正文",
      "错误处理函数 503 upstream down",
      "404 因为 async 路由跳匹配"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 捕获 reject promise 并转发。错误处理函数读附 503 状态与消息。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "Express 4 中 async 处理函数 reject 无 catch 附着时请求怎样？\n\n```\napp.get(\"/x\", async (req, res) => { await Promise.reject(new Error(\"nope\")); });\n```",
    "options": [
      "Express 4 发内置 500 错误页",
      "Express 5 转发追溯适用",
      "处理函数自动重试",
      "Express 不驱动响应，留未处理 reject"
    ],
    "correctIndex": 3,
    "explanation": "Express 4 从不观察返回 promise，无东西把该 reject 转响应。请求停滞，Node 报未处理 rejection。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "链式 catch 转发此失败时由何答？\n\n```\napp.get(\"/feed\", (req, res, next) => {\n  loadFeed().then((data) => res.json(data)).catch(next);\n});\napp.use((err, req, res, next) => res.status(502).send(\"feed failed\"));\n```",
    "options": [
      "错误处理函数 502 feed failed",
      "200 undefined JSON",
      "等 loadFeed 永远挂起请求",
      "404 因为 then 链跳路由"
    ],
    "correctIndex": 0,
    "explanation": "catch(next) 把 reject 理由传错误链。处理函数因此答 502 feed failed。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "此刻意 catch 内 awaited 数据库调 reject 时发何？\n\n```\napp.get(\"/items\", async (req, res) => {\n  try { res.json(await db.all()); }\n  catch { res.status(503).send(\"db unavailable\"); }\n});\n```",
    "options": [
      "Express 5 转发 reject 页",
      "503 db unavailable 本地处理",
      "200 空列表",
      "未捕获 await 崩"
    ],
    "correctIndex": 1,
    "explanation": "本地 catch 在 Express 转发要紧前截 reject。处理函数刻意答 503 db unavailable。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "第二 loader 失败时 Promise.all reject 时 Express 5 发何？\n\n```\napp.get(\"/both\", async (req, res) => {\n  const [a, b] = await Promise.all([loadA(), Promise.reject(new Error(\"b failed\"))]);\n  res.json({ a, b });\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "200 只载 a",
      "部分 JSON 响应",
      "500 b failed，来自 reject Promise.all 转发",
      "404 因为一 loader 缺"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all 以失败理由 reject，await 抛它。Express 5 把该 reject 转错误处理函数。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "此 Express 5 处理函数 await 成功 resolve 时发何？\n\n```\napp.get(\"/slow\", async (req, res) => { const v = await pause(10).then(() => 42); res.send(String(v)); });\n```",
    "options": [
      "await 前立即空 200",
      "500 因为 async 处理函数不能发",
      "next() 穿到 404",
      "\"42\" awaited 值 resolve 后"
    ],
    "correctIndex": 3,
    "explanation": "await 只暂停处理逻辑，不暂停响应生命周期。值 resolve 后处理函数正常发 42。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "response"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "此 async 函数内普通 throw 在 Express 5 成何？\n\n```\napp.get(\"/t\", async (req, res) => { throw new Error(\"async throw\"); });\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "reject promise 转错误处理函数发 async throw",
      "同步启动崩",
      "错误被吞挂请求",
      "抛错路由 404"
    ],
    "correctIndex": 0,
    "explanation": "async 函数内 throw 使其 promise reject。Express 5 观察该 reject，错误处理函数发消息。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "catch 显式转发映射错误时由何响应？\n\n```\napp.get(\"/pay\", async (req, res, next) => {\n  try { await charge(); res.send(\"charged\"); }\n  catch (e) { next(Object.assign(new Error(\"payment failed\"), { status: 402 })); }\n});\napp.use((err, req, res, next) => res.status(err.status || 500).send(err.message));\n```",
    "options": [
      "200 charged 尽管失败",
      "映射错误处理函数 402 payment failed",
      "原始 charge 错误 500",
      "挂起因为 next 来自 catch"
    ],
    "correctIndex": 1,
    "explanation": "catch 把失败转带状态 402 领域错误。next(err) 递给处理函数，它发该码与消息。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "第二顺序 await 抛错时 Express 5 由何答？\n\n```\napp.get(\"/seq\", async (req, res) => {\n  const a = await stepOne();\n  const b = await stepTwo(a);\n  res.send(b);\n});\napp.use((err, req, res, next) => res.status(500).send(\"step failed\"));\n```",
    "options": [
      "首步结果总照发",
      "200 空正文",
      "500 step failed，来自转发的 reject",
      "重定向因为 await 重启路由"
    ],
    "correctIndex": 2,
    "explanation": "任一 await throw 在该点 reject 处理函数 promise。Express 5 转发它，错误处理函数发 step failed。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "awaited 查询 rows resolve 时 GET /rows 发何正文？\n\n```\napp.get(\"/rows\", async (req, res) => { const rows = await db.query(\"SELECT 1\"); res.json(rows); });\n```",
    "options": [
      "pending promise 序列化 {}",
      "500 因为 JSON 需 callback",
      "回显查询串",
      "resolve rows 作 JSON"
    ],
    "correctIndex": 3,
    "explanation": "await 在 res.json 运行前产真 rows 值。响应因此带序列化 JSON 的查询结果。",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "response",
      "json"
    ]
  }
,
  {
    "id": 1201,
    "type": "practical",
    "question": "文件 note.txt 含 head 时 GET /f 发何正文？\n\n```\napp.get(\"/f\", (req, res) => {\n  fs.createReadStream(\"note.txt\").pipe(res, { end: false });\n  res.end(\"-tail\");\n});\n```",
    "options": [
      "流后手动 end 追加的 \"head-tail\"",
      "\"head\" 仅，因为 pipe 结束响应",
      "空正文",
      "write-after-end 错误"
    ],
    "correctIndex": 0,
    "explanation": "end: false 在文件排完后保持响应开。后续 res.end 追加 -tail，产生 head-tail。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "这些写组装何正文？\n\n```\napp.get(\"/w\", (req, res) => { res.write(\"one-\"); res.write(\"two\"); res.end(); });\n```",
    "options": [
      "\"two\" 只保留最后写",
      "\"one-two\" 块载荷拼接",
      "数组打印 one-,two",
      "500 因为 write 需 pipe"
    ],
    "correctIndex": 1,
    "explanation": "每 write 按序向外流追加一块。客户端收 one-two 作完整正文。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "此处理函数 end 后写时浮现什么？\n\n```\napp.get(\"/late\", (req, res) => { res.end(\"done\"); res.write(\"late\"); });\napp.use((err, req, res, next) => console.log(err.code));\n```",
    "options": [
      "\"donelate\" 一正文",
      "第二 200 响应",
      "完成 writable 记的 ERR_STREAM_WRITE_AFTER_END",
      "无，迟写静默丢"
    ],
    "correctIndex": 2,
    "explanation": "迟写尝试时 writable 已完成。Node 同步把 write-after-end stream 错误抛入处理。",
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
    "question": "延迟写前 flushHeaders 运行时客户端先见何？\n\n```\napp.get(\"/events\", async (req, res) => {\n  res.flushHeaders();\n  await pause(50);\n  res.write(\"data: ready\\n\\n\");\n  res.end();\n});\n```",
    "options": [
      "头只在 50 ms 正文写后",
      "头需正文超时",
      "分块编码错",
      "状态头立即，然后数据帧"
    ],
    "correctIndex": 3,
    "explanation": "flushHeaders 在任何正文存在前提交头块。客户端立即建立流，50 ms 后收帧。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "EventSource 连此端点时到何消息数据？\n\n```\napp.get(\"/sse\", (req, res) => {\n  res.set(\"Content-Type\", \"text/event-stream\");\n  res.write(\"data: hello\\n\\n\");\n});\n```",
    "options": [
      "data hello 的 message 事件",
      "无，因为 res.write 缺 JSON",
      "HTTP 错误帧",
      "字面文本 data: hello 作页面 HTML"
    ],
    "correctIndex": 0,
    "explanation": "data 字段加空行是一 SSE 帧。EventSource 因此分发 data 为 hello 的消息。",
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
    "question": "背压下这些日志行按何序打印？\n\n```\napp.get(\"/bp\", (req, res) => {\n  if (!res.write(\"chunk\")) res.once(\"drain\", () => { console.log(\"drained\"); res.end(); });\n  console.log(\"after write\");\n});\n```",
    "options": [
      "总 drained 先于 after write",
      "先 after write，buffer 空时才 drained",
      "无行因为 write 失败",
      "drain 处理代错误"
    ],
    "correctIndex": 1,
    "explanation": "同步日志在 write 返回 false 后立即运行。drain 监听器套接字空间恢复时稍后发。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "客户端流中途断开时此清理完成何？\n\n```\nconst src = fs.createReadStream(\"big.bin\");\nreq.on(\"close\", () => src.destroy());\nsrc.pipe(res);\n```",
    "options": [
      "永向死套接字尝试写",
      "自动重启下载",
      "毁文件流，停无用磁盘读",
      "响转重定向"
    ],
    "correctIndex": 2,
    "explanation": "close 监听器消费者消失时拆生产者。文件读停而非在死响应烧资源。",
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
    "question": "源发任何字节前出错且处理函数监听它时由何答？\n\n```\napp.get(\"/f\", (req, res) => {\n  const s = makeFailingStream();\n  s.on(\"error\", () => res.status(500).send(\"stream failed\"));\n  s.pipe(res);\n});\n```",
    "options": [
      "200 空正文",
      "挂起因为 pipe 藏错误",
      "静态穿过 404",
      "源错误监听器 500 stream failed"
    ],
    "correctIndex": 3,
    "explanation": "pipe 不转发源错误，显式监听器重要。无字节写时它仍可干净答 500。",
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
    "question": "未设 Content-Length 两写出时客户端重组何？\n\n```\napp.get(\"/c\", (req, res) => { res.write(\"ab\"); res.end(\"cd\"); });\n```",
    "options": [
      "分块传输解码 \"abcd\"",
      "\"ab\" 截断正文",
      "JSON {\"0\":\"ab\"} framing",
      "错因为需长"
    ],
    "correctIndex": 0,
    "explanation": "未知长响应使用分块编码。客户端透明把 ab 与 cd 拼 abcd。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "transform 大写管块时输入 a 后 b 时 GET /up 发何正文？\n\n```\nimport { Transform } from \"node:stream\";\nconst up = new Transform({ transform(c, e, cb) { cb(null, c.toString().toUpperCase()); } });\napp.get(\"/up\", (req, res) => Readable.from([\"a\", \"b\"]).pipe(up).pipe(res));\n```",
    "options": [
      "\"ab\" transform 不变",
      "\"AB\" transform stream 每块大写后",
      "只首块 \"A\"",
      "500 因为 pipe 链无效"
    ],
    "correctIndex": 1,
    "explanation": "Stream 经 transform 管进 res 组合。每块交付前大写，得 AB。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  }
,
  {
    "id": 1211,
    "type": "practical",
    "question": "直接对端是代理且 X-Forwarded-For 列 203.0.113.9, 10.0.0.1 时 trust proxy 2 下 req.ip 是何？\n\n```\napp.set(\"trust proxy\", 2);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "10.0.0.1，只信最近跳",
      "直接对端套接字地址",
      "203.0.113.9，向外信两转发跳至客户端",
      "空值因为 2 超链"
    ],
    "correctIndex": 2,
    "explanation": "信两跳走过转发两条目到原始客户端。req.ip 因此解析 203.0.113.9。",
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
    "question": "自定义 trust 只接受 10.0.0.5 直接对端时他对端发 X-Forwarded-For 使 req.ip 何？\n\n```\napp.set(\"trust proxy\", (addr) => addr === \"10.0.0.5\");\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "转发客户端地址总照",
      "undefined",
      "X-Forwarded-Host 值",
      "直接对端地址，因为跳不可信"
    ],
    "correctIndex": 3,
    "explanation": "函数拒该对端，转发数据被忽略。req.ip 回落实际套接字对端地址。",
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
    "question": "一可信 HTTPS 代理后此发什么？\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/p\", (req, res) => res.send(req.protocol + \":\" + req.secure));\n```",
    "options": [
      "\"https:true\" 来自 X-Forwarded-Proto",
      "\"http:false\" 来自本地套接字",
      "\"https:false\" 头套接混",
      "500 因为 protocol 需本地 TLS"
    ],
    "correctIndex": 0,
    "explanation": "一可信跳让转发 proto 权威。protocol 与 secure 都描述外部 HTTPS 请求。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "代理不设 X-Forwarded-For 时 trust proxy 启用下 req.ip 报何？\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "cookie 猜末用户地址",
      "代理套接字对端，此部署 10.0.0.1",
      "空字符串",
      "服务器主机名"
    ],
    "correctIndex": 1,
    "explanation": "信任不能虚构缺头。无转发链时直接代理对端是 Express 唯一客户端地址。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "直接互联网客户端伪造 X-Forwarded-For 198.51.100.7 且 trust proxy true 时 req.ip 是何？\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "真套接字对端，防伪",
      "TLS 证链最后代理",
      "198.51.100.7，全面信任信伪造值",
      "undefined 因为直接客户端不能设它"
    ],
    "correctIndex": 2,
    "explanation": "全面信任原样接受客户端供转发头。这正是直接暴露 true 让客户端伪造表面地址原因。",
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
    "question": "可信代理转发两地址时 join req.ips 产生何？\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ips\", (req, res) => res.send(req.ips.join(\",\")));\n```",
    "options": [
      "只有 req.ip 重复两次",
      "含 Express 服务器套接字对端",
      "字母排序列表",
      "代理所发最近优先转发链"
    ],
    "correctIndex": 3,
    "explanation": "req.ips 按代理序公开已解析转发链。join 它复现近 app 跳优先。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "trust 函数记其 addr 参数时首跳收何？\n\n```\napp.set(\"trust proxy\", (addr, hop) => { console.log(addr, hop); return hop === 0; });\n```",
    "options": [
      "hop 0 直接套接字对端地址",
      "Host 头值",
      "最左 XFF 条目原始客户端",
      "服务器监听地址"
    ],
    "correctIndex": 0,
    "explanation": "求值从套接字对端起向外走。hop 零因此函数决定直接连接地址。",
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
    "question": "可信终止代理后建外部 https URL 时出现何 scheme？\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/link\", (req, res) => res.send(req.protocol + \"://\" + req.get(\"host\") + \"/done\"));\n```",
    "options": [
      "代理到 app 套接字 http",
      "转发 proto https",
      "ftp 因为代理终止 HTTP 动词",
      "冒号前空 scheme"
    ],
    "correctIndex": 1,
    "explanation": "可信转发 proto 即使本地跳明文也驱动 req.protocol。生成链接因此用公共 https scheme。",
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
    "question": "req.ip 显可信代理后客户端时套接字对端报何？\n\n```\napp.get(\"/both\", (req, res) => res.send(req.socket.remoteAddress + \"/\" + req.ip));\n```",
    "options": [
      "斜杠两侧都是客户端",
      "服务器地址首，代理次",
      "代理对端首，转发客户端次",
      "代理后两者皆 undefined"
    ],
    "correctIndex": 2,
    "explanation": "套接字总命名连接者，req.ip 应用信任呈现客户端。那对因此读代理/客户端。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "X-Forwarded-For 带空格到达：\" 203.0.113.9 , 10.0.0.1 \" 全信时 req.ip 是何？\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "\" 203.0.113.9 \" 保空格",
      "10.0.0.1 因为空格反信任",
      "undefined 因为头畸形",
      "\"203.0.113.9\" 链头修剪"
    ],
    "correctIndex": 3,
    "explanation": "转发解析修剪逗号分隔条目周围空白。客户端地址因此干净出现 203.0.113.9。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  }
,
  {
    "id": 1221,
    "type": "practical",
    "question": "此 cluster 入口何分支启动 app？\n\n```\nimport cluster from \"node:cluster\";\nif (cluster.isPrimary) { cluster.fork(); } else { startServer(); }\n```",
    "options": [
      "Workers 跑 startServer，primary 只 fork",
      "每进程两分支都跑服务器启动",
      "Primary 服务请求 workers fork",
      "无运行因为 cluster 需 PM2"
    ],
    "correctIndex": 0,
    "explanation": "Primary 独占 fork 子进程，每 worker 走 else 分支。startServer 因此只在 workers 内跑。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "机器报 4 CPU 时此 fork 循环建多少 worker？\n\n```\nimport os from \"node:os\";\nfor (let i = 0; i < os.cpus().length; i++) cluster.fork();\n```",
    "options": [
      "一 worker 共",
      "四 workers，每报 CPU 一",
      "循环界八 workers",
      "无 workers 因为 cpus 需标志"
    ],
    "correctIndex": 1,
    "explanation": "循环界是 OS 报 CPU 数。4 核报时 fork 四 worker 进程。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "无亲和内存计数器跨 cluster worker 每请求增时何不可靠？\n\n```\nlet count = 0;\napp.get(\"/n\", (req, res) => res.send(String(++count)));\n```",
    "options": [
      "计数跨全请求单调升",
      "Express 共享数字抛错",
      "连续响应可重复低数因为独立 worker 持独立计数器",
      "Primary 自动合计数"
    ],
    "correctIndex": 2,
    "explanation": "每 worker 自有 count 变量，内核或把连续请求交不同 worker。单调总量需共享 store。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "worker 监听后发 ready IPC 消息时 primary 记何？\n\n```\n// worker: process.send({ ready: true });\n// primary:\ncluster.on(\"message\", (worker, msg) => console.log(\"worker\", worker.id, msg.ready));\n```",
    "options": [
      "无，IPC 需 HTTP",
      "fork 错误因为 send 只 worker",
      "最后客户端请求路径",
      "worker id 与其 ready 消息 true"
    ],
    "correctIndex": 3,
    "explanation": "process.send 经 IPC 通道把对象递 primary message 监听器。日志打印 worker id 带 true 就绪。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "Workers 都监听 3000 时重复 GET /pid 响应可显何？\n\n```\napp.get(\"/pid\", (req, res) => res.send(String(process.pid)));\n```",
    "options": [
      "随时间不同 worker pids，内核分发连接",
      "总是 primary pid",
      "409 因为只许一 pid 绑",
      "共享套接字空正文"
    ],
    "correctIndex": 0,
    "explanation": "全 workers 从共享套接字接受，连续连接或落不同进程。pid 因此在 worker id 间变化。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "pm2 start app.js -i 4 跑什么？\n\n```\n$ pm2 start app.js -i 4\n```",
    "options": [
      "一进程四 watcher",
      "app.js 四集群实例",
      "四顺序重启后退出",
      "四套件测试跑"
    ],
    "correctIndex": 1,
    "explanation": "-i 标志在 cluster 模式设实例数。PM2 因此 fork Express 入口脚本四受监管副本。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "worker 以码 1 退出时此 primary 处理函数做什么？\n\n```\ncluster.on(\"exit\", (worker, code) => { if (code !== 0) cluster.fork(); });\n```",
    "options": [
      "忽略缩小容量",
      "重启 Express 路由表",
      "崩容量 fork 替代 worker",
      "立即退出 primary"
    ],
    "correctIndex": 2,
    "explanation": "非零退出示值得替代崩溃。处理函数 fork 新 worker 恢复机队规模。",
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
    "question": "Sessions 活于全 workers 共 Redis 时计数器跨 workers 怎样？\n\n```\napp.get(\"/n\", async (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(String(req.session.count)); });\n```",
    "options": [
      "worker 变时重置",
      "每 worker 双倍",
      "抛错因为 session 不能集群",
      "一致增，因为 session 状态来自共享 store"
    ],
    "correctIndex": 3,
    "explanation": "Redis 支持 store 把 session 记录集中 worker 内存外。任一载 session 的 worker 继续同计数。",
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
    "question": "一 worker 跑长同步循环时他 workers 怎样？\n\n```\napp.get(\"/burn\", (req, res) => { const end = Date.now() + 5000; while (Date.now() < end) {} res.send(\"burned\"); });\n```",
    "options": [
      "只有烧的 worker 停，他者续接请求",
      "全 workers 同冻",
      "Primary 自动杀循环",
      "请求 primary 内存排队"
    ],
    "correctIndex": 0,
    "explanation": "每 worker 自有事件循环，阻塞工作饱和一进程核。同级 workers 在其核续服务。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "fork worker 进程内此打印何？\n\n```\nimport cluster from \"node:cluster\";\nconsole.log(cluster.isWorker, cluster.isPrimary);\n```",
    "options": [
      "true true",
      "true false 对 isWorker 与 isPrimary",
      "false true 仅 workers",
      "workers 中 undefined 值"
    ],
    "correctIndex": 1,
    "explanation": "Workers 报 isWorker true isPrimary false。Primary 反那对。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering"
    ]
  }
,
  {
    "id": 1231,
    "type": "practical",
    "question": "慢请求活跃时 SIGTERM 到达此处理函数让何发生？\n\n```\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n});\n```",
    "options": [
      "慢请求立即中止",
      "进程在 close callback 记账前退出",
      "新连接停，活跃请求完后退出",
      "无因为 SIGTERM 需标志"
    ],
    "correctIndex": 2,
    "explanation": "server.close() 排已建连接然后退出。在途慢请求完成而非被切。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "就绪在关机开始时翻转后 GET /ready 发何？\n\n```\nlet draining = false;\nprocess.on(\"SIGTERM\", () => { draining = true; server.close(); });\napp.get(\"/ready\", (req, res) => res.status(draining ? 503 : 200).send(draining ? \"draining\" : \"ready\"));\n```",
    "options": [
      "200 ready 永至进程死",
      "404 因为就绪路由在信号消失",
      "重定向 /health",
      "503 draining，均衡器停往此处路由"
    ],
    "correctIndex": 3,
    "explanation": "该标志在监听关前翻就绪。负载均衡器因此停发新工作，排水进行。",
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
    "question": "两 SIGTERM 快速到达此防护完成何？\n\n```\nlet shuttingDown = false;\nprocess.on(\"SIGTERM\", () => {\n  if (shuttingDown) return;\n  shuttingDown = true;\n  server.close(() => process.exit(0));\n});\n```",
    "options": [
      "清理运行一次；重复信号成无操作",
      "它在 OS 层挡第二信号",
      "无论如何两 close 竞安全跑",
      "它把第二信号转 SIGKILL"
    ],
    "correctIndex": 0,
    "explanation": "布尔让关机幂等。重复信号不能启动第二竞争 close 序。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "此设置排水超五秒后接下来怎样？\n\n```\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n  setTimeout(() => { server.closeAllConnections(); process.exit(1); }, 5000);\n});\n```",
    "options": [
      "close 自动取消计时器",
      "剩余连接毁进程退 1",
      "关机无限延长",
      "慢请求他处重试"
    ],
    "correctIndex": 1,
    "explanation": "截止期在优雅排水停滞时强制拆。活跃套接字毁，退出码 1 报强制路径。",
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
    "question": "终端 Ctrl-C 给此 app 发 SIGINT 时跑何？\n\n```\nprocess.on(\"SIGINT\", () => server.close(() => process.exit(0)));\n```",
    "options": [
      "无，终端默认 kill -9",
      "新鲜路由 Express 重启",
      "同 SIGTERM 处理优雅关序",
      "静态文件刷客户端"
    ],
    "correctIndex": 2,
    "explanation": "SIGINT 触发注册处理函数。服务器排水然后退 0，就像编排关机。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "在途响应待发时 close 开始其客户端收何？\n\n```\n// handler will res.send(\"done\") after its async work\nserver.close(() => console.log(\"drained\"));\n```",
    "options": [
      "无字节重置连接",
      "进程退后追加 done",
      "close 自行生成 503",
      "完整 done 响应，然后 drained 日志"
    ],
    "correctIndex": 3,
    "explanation": "排水时允许现有连接完成。callback 只在该响应发后记日志。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "response"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "callback 关池时关机日志行按何序出现？\n\n```\nserver.close(async () => { await pool.end(); console.log(\"pool closed\"); process.exit(0); });\nconsole.log(\"closing http\");\n```",
    "options": [
      "先 closing http，pool closed 排水完后",
      "先 pool closed 后 closing http",
      "同时两者",
      "无因为 pool.end 挡退出"
    ],
    "correctIndex": 0,
    "explanation": "同步日志在 close 开始时跑，callback 等连接。之后才关池退进程。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "排水时 liveness 保持 ready 失败时探针见何？\n\n```\napp.get(\"/live\", (req, res) => res.send(\"alive\"));\napp.get(\"/ready\", (req, res) => res.status(draining ? 503 : 200).send(\"state\"));\n```",
    "options": [
      "两者失败致立即重启杀",
      "Live 回 200 alive ready 回 503",
      "两者回 200 至退出",
      "Ready 回 200 live 失败"
    ],
    "correctIndex": 1,
    "explanation": "Liveness 答仍动进程健康，readiness 把关流量。分开它们防编排者过早杀排水实例。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "server.close() 开始后新客户端连接时怎样？\n\n```\nserver.close();\n```",
    "options": [
      "当新鲜 keep-alive 接受",
      "backlog 中永远等",
      "已关监听器拒新连接",
      "升 worker 套接字"
    ],
    "correctIndex": 2,
    "explanation": "close() 立即关监听套接字。新连接尝试因此被拒，旧连接排水。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "清理完此行运行时平台观察何退出状态？\n\n```\nserver.close(() => process.exit(0));\n```",
    "options": [
      "1 因为关机是错误",
      "无显式码，信号随机",
      "143 来自 SIGTERM 传播",
      "0 完成刻意关机"
    ],
    "correctIndex": 3,
    "explanation": "成功清理后显式 exit(0) 报成功。平台以该状态区分计划排水与崩溃。",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  }
,
  {
    "id": 1241,
    "type": "practical",
    "question": "--view=ejs 跑生成器 myapp 后出现何？\n\n```\n$ npx express-generator --view=ejs myapp\n```",
    "options": [
      "myapp 文件夹含 bin/www、app.js、routes 与 EJS 视图",
      "只有 server.js 带原始 http",
      "错误，因为 npx 不能取生成器",
      "Docker 镜像定义"
    ],
    "correctIndex": 0,
    "explanation": "CLI 建带常规布局和 EJS 启动视图的项目目录。可执行入口和接线文件是那脚手架一部分。",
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
    "question": "新鲜生成 app 运行中 GET /stylesheets/style.css 回何？\n\n```\n// scaffolded with the default CSS option\n```",
    "options": [
      "404，生成 app 无样式表交付",
      "200 带 public/stylesheets 启动样式表",
      "500 因为 CSS 需预处理器",
      "Pug 模板渲染为 CSS"
    ],
    "correctIndex": 1,
    "explanation": "脚手架含 public 下默认样式表。静态中间件开箱在 stylesheets 路径服务它。",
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
    "question": "pug 脚手架主页渲染其标题时 GET / 显何？\n\n```\n// routes/index.js passes title: \"Express\" to res.render(\"index\")\n```",
    "options": [
      "字面模板源",
      "JSON {\"title\":\"Express\"}",
      "Express 作启动视图页面标题",
      "500 因为 pug 需手动 app.engine 接线"
    ],
    "correctIndex": 2,
    "explanation": "生成器预接 Pug 引擎和 index 路由。启动模板打印其收到 Express 标题。",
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
    "question": "--css=sass 生成完后项目含何额外启动？\n\n```\n$ npx express-generator --css=sass styled\n```",
    "options": [
      "只有改名普通 CSS 文件",
      "样式数据库 schema",
      "Express 核心注入内联样式",
      "样式管道 Sass 工具链与启动 .scss 源"
    ],
    "correctIndex": 3,
    "explanation": "css 选项装与选择匹配预处理器支持。Sass 源与依赖随脚手架来。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "static-assets"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "生成器在已有 app.js 且文件冲突目录跑无 --force 时何护工作？\n\n```\n$ npx express-generator existing-app\n```",
    "options": [
      "生成拒绝或跳冲突文件除非强制",
      "冲突总静默覆盖",
      "Express 自动合文件",
      "目录先删"
    ],
    "correctIndex": 0,
    "explanation": "存在检查默认防护非空目标。手写文件活，除非操作者刻意传 --force。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "生成 app 启用 DEBUG namespace 输出时 npm start 显何？\n\n```\n$ DEBUG=myapp:* npm start\n```",
    "options": [
      "只有未捕获异常",
      "bin/www 与 app.js 接线 myapp namespace 调试行",
      "生产压缩报告",
      "生成器帮助文本"
    ],
    "correctIndex": 1,
    "explanation": "脚手架用带 namespace logger 的 debug 包。启用项目 namespace 浮现其启动与 HTTP 调试行。",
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
    "question": "npm install 后生成项目首 git status 时何把 node_modules 挡外？\n\n```\n$ git status --short\n```",
    "options": [
      "无，Express 提交 node_modules",
      "Git 默认忽略全文件夹",
      "生成 .gitignore 排除 node_modules",
      "package-lock.json 藏已装树"
    ],
    "correctIndex": 2,
    "explanation": "脚手架交付已装依赖忽略规则。node_modules 因此新鲜仓库未追踪。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "生成 routes/users.js 挂 /users 时新鲜脚手架中 GET /users/ 发何？\n\n```\n// routes/users.js starter handler\n```",
    "options": [
      "数据库支持用户列表",
      "404 因为 users 路由先需认证",
      "改 index 页",
      "users router 启动响应文本"
    ],
    "correctIndex": 3,
    "explanation": "启动 users router 以占位文本答其挂载路径。它演示挂载直至开发者换真处理函数。",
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
    "question": "新鲜生成 app 请求未知路径回何？\n\n```\n// app.js registers routes, then a 404 handler, then error handlers\n```",
    "options": [
      "生成 404 错误响应",
      "主页",
      "挂起因为未知路径跳中间件",
      "静态目录列表"
    ],
    "correctIndex": 0,
    "explanation": "脚手架在 router 后放兜底 404 层。未知路径因此收生成错误页。",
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
    "question": "给生成器 CLI 传 --help 时打印何？\n\n```\n$ npx express-generator --help\n```",
    "options": [
      "生成 app 运行中",
      "用法选项如 --view、--css、--force",
      "静默新项目",
      "Node 版本细节只有"
    ],
    "correctIndex": 1,
    "explanation": "帮助短路生成并列 CLI 面。开发者脚手架前确认引擎和预处理器选择。",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  }
,
  {
    "id": 1251,
    "type": "practical",
    "question": "登录设 session cookie 然后经 agent 调 /me 时怎样？\n\n```\nconst agent = request.agent(app);\nawait agent.post(\"/login\").send({ user: \"ada\" });\nconst res = await agent.get(\"/me\");\n```",
    "options": [
      "401，因为 agents 丢 cookie",
      "强制新匿名 session",
      "/me 处理函数见 session cookie 回用户",
      "登录请求隐式重复"
    ],
    "correctIndex": 2,
    "explanation": "agent 存登录 Set-Cookie 并在后调用重播。/me 因此对 ada 已认证运行。",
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
    "question": "此期望对未知路由验何？\n\n```\nawait request(app).get(\"/missing\").expect(404);\n```",
    "options": [
      "supertest 自身回 404 状态对象",
      "无，expect 只查正文",
      "/missing 注册了路由",
      "app 回其默认 404 处理"
    ],
    "correctIndex": 3,
    "explanation": "await 链跑请求并查状态码。app 对未知路径答 404 时测试过。",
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
    "question": "测试服务器 listen(0) 绑时测试如何知其地址？\n\n```\nconst server = app.listen(0);\nconst base = \"http://127.0.0.1:\" + server.address().port;\n```",
    "options": [
      "从 server.address() 读 OS 分配临时端口",
      "猜 3000 端口",
      "后解析请求 URL",
      "0 端口意测试不能连"
    ],
    "correctIndex": 0,
    "explanation": "临时绑定仍经 address() 报所选端口。测试从该具体号建 base URL。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "套件从不关其 listen(0) 服务器时运行结束现何症状？\n\n```\n// afterAll omitted: server stays listening\n```",
    "options": [
      "测试仍立即退",
      "runner 挂或警告未关句柄直至强制退",
      "断言重跑",
      "端口静默留给下套件"
    ],
    "correctIndex": 1,
    "explanation": "未关监听器断言完后扎根事件循环。runner 投诉或挂直至句柄关闭。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "此 supertest 调用处理函数读何头？\n\n```\nawait request(app).get(\"/me\").set(\"Authorization\", \"Bearer tok\").expect(200);\n```",
    "options": [
      "无，set() 只影响响应",
      "名 token 查询参数",
      "Bearer tok 经 req.get(\"authorization\")",
      "改 res.locals token"
    ],
    "correctIndex": 2,
    "explanation": "set() 像客户端一样加请求头。处理函数因此可从 authorization 头读 bearer 令牌。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "request"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "supertest .send 发 JSON 对象时处理函数收何？\n\n```\nawait request(app).post(\"/items\").send({ name: \"pen\" }).expect(201);\n```",
    "options": [
      "名 pen 查询串",
      "空正文除非表单编码",
      "res.locals 对象",
      "req.body 解析 { name: \"pen\" } 带 JSON 内容类型"
    ],
    "correctIndex": 3,
    "explanation": "对象 send() 序列化 JSON 并设内容类型。app 正解析器为处理函数重构同对象。",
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
    "question": "此处理函数观察何查询值？\n\n```\nawait request(app).get(\"/s\").query({ q: \"node\" }).expect(200);\n// handler reads req.query.q\n```",
    "options": [
      "\"node\" 来自构造查询串",
      "undefined，query() 设头",
      "正文字段代替 query",
      "路由路径 /s?query"
    ],
    "correctIndex": 0,
    "explanation": "query() 给测试请求附加编码查询串。handler 中 req.query.q 因此读 node。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "query"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "两链 expects 查状态正文时两者须满足何测试才过？\n\n```\nawait request(app).get(\"/data\").expect(200).expect({ ok: true });\n```",
    "options": [
      "只有最后期望运行",
      "状态 200 与正文深等 { ok: true }",
      "任一期望过够",
      "首 expect 注册路由"
    ],
    "correctIndex": 1,
    "explanation": "链式期望是同一响应累积断言。状态或正文任一失败都败 awaited 测试。",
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
    "question": "导入路由前 stub 服务放 app.locals 时处理函数用何？\n\n```\napp.locals.db = { all: async () => [{ id: 1 }] };\nawait request(app).get(\"/rows\").expect(200);\n```",
    "options": [
      "总真生产数据库",
      "错误因为 locals 不能持服务",
      "经 app.locals 注入 stubbed db",
      "supertest 建第二 app 实例"
    ],
    "correctIndex": 2,
    "explanation": "从 locals 读协作者的处理函数收测试替身。套件因此无真数据库连接运行。",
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
    "question": "此 callback 式测试对响应文本断言时查何？\n\n```\nrequest(app).get(\"/hi\").end((err, res) => {\n  expect(res.text).toContain(\"hello\");\n});\n```",
    "options": [
      "只有无网络错误发生",
      "只有状态行",
      "res.send 写文件",
      "响应文本含 hello，成功时 err null"
    ],
    "correctIndex": 3,
    "explanation": "响应完后 end 把 err 与 res 递 callback。读 res.text 验正文 hello 内容。",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "response"
    ]
  }
,
  {
    "id": 1261,
    "type": "practical",
    "question": "启动时必需密钥缺环境时应怎样？\n\n```\nif (!process.env.SESSION_SECRET) throw new Error(\"SESSION_SECRET required\");\n```",
    "options": [
      "启动快速失败而非误配运行",
      "app 以公开默认密钥启动",
      "Express 生成打印密钥",
      "Session 静默自禁用"
    ],
    "correctIndex": 0,
    "explanation": "快速失败防降级部署接流量。误配在启动浮现，而非后微妙认证 bug。",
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
    "question": "CI 跑 npm ci 但 package.json 与 lockfile 不合时怎样？\n\n```\n$ npm ci\n```",
    "options": [
      "npm ci 静默重生成 lockfile",
      "任何构建步前安装大声失败",
      "旧版本无论如何部署",
      "Express 路由回落缓存模块"
    ],
    "correctIndex": 1,
    "explanation": "npm ci 设计上拒不同步 manifest。该严谨防管道发无人测依赖树。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "滚动部署旧实例就绪翻假时新流量去何？\n\n```\n// /ready returns 503 on the draining instance\n```",
    "options": [
      "无论如何排排水实例",
      "全实例更新前流量停",
      "他就绪实例收，旧工作完成时",
      "排水实例立即重启"
    ],
    "correctIndex": 2,
    "explanation": "撤就绪把均衡器引向健康替代。旧实例在途请求排水时仍完成。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "数据库未 emit open 时此就绪端点发何？\n\n```\nlet dbReady = false;\ndb.once(\"open\", () => { dbReady = true; });\napp.get(\"/ready\", (req, res) => res.status(dbReady ? 200 : 503).send(dbReady ? \"ready\" : \"waiting\"));\n```",
    "options": [
      "200 ready 因为端口监听",
      "404 因为就绪需 router",
      "重定向 /health",
      "503 waiting 直至依赖信号 open"
    ],
    "correctIndex": 3,
    "explanation": "仅监听不证依赖工作。该端点扣就绪直至数据库 open 事件翻标志。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "Nginx 在 X-Forwarded-For 转发真客户端时正确信任下 req.ip 报何？\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "可信跳转发客户端地址",
      "总是 nginx 环回地址",
      "服务器主机名",
      "空值因为代理藏 IP"
    ],
    "correctIndex": 0,
    "explanation": "一可信代理跳让转发地址权威。req.ip 因此显末客户端而非 nginx。",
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
    "question": "session 密钥硬编码提交 app.js 中时私有仓库也错在何？\n\n```\napp.use(session({ secret: \"prod-secret-123\" }));\n```",
    "options": [
      "仓库永私则无事",
      "密钥活历史或泄；应属运行时配置",
      "硬编码密钥运行时更快",
      "Express 自动轮硬编码密钥"
    ],
    "correctIndex": 1,
    "explanation": "已提交凭据改版后仍在版本历史。运行时注入允许轮换，泄漏不变永久。",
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
    "question": "同构建工件不同 env 文件跑预发与生产时何保持相同？\n\n```\n# PORT and SESSION_SECRET differ; code and lockfile identical\n```",
    "options": [
      "密钥和主机名",
      "数据库内容",
      "共享构建的应用代码与依赖树",
      "TLS 证书"
    ],
    "correctIndex": 2,
    "explanation": "配置外化让一工件服务每环境。阶段间只改注入值如端口密钥。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "Liveness 在楔住实例上持续失败时平台做什么？\n\n```\n// GET /live times out repeatedly\n```",
    "options": [
      "往它路由更多流量",
      "也禁他实例",
      "删其 Express 路由",
      "重启实例望恢复"
    ],
    "correctIndex": 3,
    "explanation": "Liveness 失败示等待不能恢复的进程。平台重启它恢复健康实例。",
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
    "question": "部署在途请求时 SIGTERM 到达客户端应见何？\n\n```\nprocess.on(\"SIGTERM\", () => server.close(() => process.exit(0)));\n```",
    "options": [
      "响应完成，新连接停",
      "连接断总切",
      "Express 自盖重试",
      "部署中止全实例"
    ],
    "correctIndex": 0,
    "explanation": "优雅关在退出前排已建工作。滚动部署因此替换实例不断活跃请求。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "平台设 PORT=5000 时此 listen 调用用何号？\n\n```\nconst port = Number(process.env.PORT);\napp.listen(port);\n```",
    "options": [
      "3000 默认 Express 端口",
      "5000 环境字符串转来",
      "随机临时端口",
      "80 特权兜底"
    ],
    "correctIndex": 1,
    "explanation": "Number() 把注入字符串转数字端口。listen 因此绑平台要求 5000。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  }
,
  {
    "id": 1271,
    "type": "practical",
    "question": "dev 格式下 POST /items 产生何？\n\n```\napp.use(morgan(\"dev\"));\napp.post(\"/items\", (req, res) => res.status(201).send(\"made\"));\n```",
    "options": [
      "进程退前无输出",
      "只有 JSON 文档",
      "如 POST /items 201 带响应时间终端行",
      "错误因为 dev 需文件流"
    ],
    "correctIndex": 2,
    "explanation": "dev 格式每完成响应写简洁彩色访问行。201 POST 因此记方法、路径、状态和时序。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "自定义 token 读 x-request-id 头时 GET /x 对该头记何？\n\n```\nmorgan.token(\"rid\", (req) => req.get(\"x-request-id\"));\napp.use(morgan(\":rid :method :url\"));\n```",
    "options": [
      "路由路径两遍",
      "undefined 因为自定义 token 需 res",
      "无论头生成 UUID",
      "方法 url 前所供 request-id 值"
    ],
    "correctIndex": 3,
    "explanation": "已注册 token 函数读当前请求头。其值插每日志行开头。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "request"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "access.log 写流已配时 GET /x 行去何？\n\n```\nconst stream = fs.createWriteStream(\"access.log\", { flags: \"a\" });\napp.use(morgan(\"combined\", { stream }));\n```",
    "options": [
      "access.log 内追加行",
      "process.stdout 终端永远",
      "响应正文内",
      "combined 忽略 stream 丢弃"
    ],
    "correctIndex": 0,
    "explanation": "stream 选项取代默认 stdout 目的地。combined 格式行因此追加 access.log。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "skip 排除 /health 时 GET /health 与 GET /x 记何？\n\n```\napp.use(morgan(\"tiny\", { skip: (req) => req.url === \"/health\" }));\n```",
    "options": [
      "两行总是",
      "/health 无行，/x 一行",
      "只有 /health 行",
      "两者无 url 行"
    ],
    "correctIndex": 1,
    "explanation": "谓词完全压制匹配请求。健康探测安静，真流量仍记。",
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
    "question": "immediate 日志开时处理函数响应前记日志先来哪行？\n\n```\napp.use(morgan(\"tiny\", { immediate: true }));\napp.get(\"/x\", (req, res) => { console.log(\"handler\"); res.send(\"x\"); });\n```",
    "options": [
      "handler，然后 morgan 行",
      "只有 handler，immediate 禁 morgan",
      "morgan 行，然后 handler 响应仍待",
      "无，tiny 不能早记"
    ],
    "correctIndex": 2,
    "explanation": "Immediate 日志在下游处理函数前请求进入时写。morgan 行因此先于 handler 日志。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "格式 :method :url :response-time ms 对 3 ms 处理函数记何形态？\n\n```\napp.use(morgan(\":method :url :response-time ms\"));\napp.get(\"/x\", (req, res) => res.send(\"x\"));\n```",
    "options": [
      "GET /x 时间 token 空",
      "时间戳代替方法",
      "无行因为自定义格式需注册 token",
      "GET /x 3.xxx ms 带测毫秒"
    ],
    "correctIndex": 3,
    "explanation": "response-time 是测至完成的内置 token。该行按所写模式带插入毫秒数。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "错误 logger 收抛数据库错误时 level error 输出含何？\n\n```\nlogger.error({ err }, \"db failed\");\n```",
    "options": [
      "结构记录带 error 级、err 细节与消息",
      "只有字符串 db failed 无 err",
      "HTTP 访问行",
      "堆栈写响应"
    ],
    "correctIndex": 0,
    "explanation": "结构 logger 序列化消息旁字段。err 对象随 error 级记录供后搜索。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "error-handling"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "redaction 配置掩 authorization 时代替 bearer 令牌出现何？\n\n```\nconst logger = pino({ redact: [\"req.headers.authorization\"] });\nlogger.info({ req }, \"incoming\");\n```",
    "options": [
      "调试用完整令牌",
      "脱敏占位代替 authorization 值",
      "空日志行",
      "500 因为 redaction 抛"
    ],
    "correctIndex": 1,
    "explanation": "脱敏路径序列化前擦除。日志保留请求上下文而不留可盗凭据。",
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
    "question": "响应 GET 路由后注册 morgan 时该路由记何？\n\n```\napp.get(\"/x\", (req, res) => res.send(\"x\"));\napp.use(morgan(\"tiny\"));\n```",
    "options": [
      "发送后仍 tiny 行",
      "两层两行",
      "无，因为路由在 logger 层前结束",
      "行代警告"
    ],
    "correctIndex": 2,
    "explanation": "中间件序重要：响应路由从不调 next 进后 logger。该请求因此无访问行。",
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
    "question": "skip 只记失败时 200 /ok 与 500 /bad 怎样？\n\n```\napp.use(morgan(\"tiny\", { skip: (req, res) => res.statusCode < 400 }));\n```",
    "options": [
      "两者记，skip 被忽略",
      "只 200 记",
      "无运行因为 skip 需 skipSuccessfulRequests 代替",
      "200 跳过，500 记"
    ],
    "correctIndex": 3,
    "explanation": "谓词完成时压 sub-400 响应。错误流量可见，日常成功安静。",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "error-handling",
      "response"
    ]
  }
,
  {
    "id": 1281,
    "type": "practical",
    "question": "gzip 能力客户端请求 10 字节 JSON 正文时默认阈值下到何编码？\n\n```\napp.use(compression());\napp.get(\"/tiny\", (req, res) => res.json({ ok: 1 }));\n```",
    "options": [
      "Identity 正文，因为低于阈值",
      "gzip 正文尽管极小",
      "406 因为曾提供 gzip",
      "分块错误 framing"
    ],
    "correctIndex": 0,
    "explanation": "默认压缩跳约一千字节下正文。小 JSON 因此未压缩到达。",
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
    "question": "Accept-Encoding: gzip 请求大文本正文时何 Content-Encoding 回答？\n\n```\napp.use(compression());\napp.get(\"/big\", (req, res) => res.send(\"x\".repeat(5000)));\n```",
    "options": [
      "无编码头，压缩需静态文件",
      "大可压缩文本响应 gzip",
      "只有 br，gzip 不安全",
      "deflate 总重写 identity"
    ],
    "correctIndex": 1,
    "explanation": "大小与客户端支持都过，压缩编码正文。响应经 Content-Encoding 广告 gzip。",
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
    "question": "已压缩 PNG 过过滤排除中间件时保持何编码？\n\n```\napp.use(compression());\napp.get(\"/img\", (req, res) => res.sendFile(\"logo.png\"));\n```",
    "options": [
      "双 gzip PNG 字节",
      "过滤冲突 500",
      "Identity PNG，默认可压缩过滤排除",
      "二进制代 Base64 文本"
    ],
    "correctIndex": 2,
    "explanation": "默认过滤拒 image/png 为不可压缩。PNG 字节因此原样过。",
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
    "question": "引擎每渲染增视图计数时一模板两生产渲染后计数何？\n\n```\nprocess.env.NODE_ENV = \"production\";\n// engine increments global compileCount whenever invoked\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "2，每请求一编译",
      "0，生产跳引擎",
      "计数错误因为渲染不能重复",
      "1，首渲染后已编译模板缓存"
    ],
    "correctIndex": 3,
    "explanation": "生产视图缓存同文件复用已编译模板。引擎编译计数因此留一。",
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
    "question": "处理函数 A 用 readFileSync 而 B 等 1 ms async 时 A 进行中 B 怎样？\n\n```\napp.get(\"/sync\", (req, res) => { fs.readFileSync(\"big.txt\"); res.send(\"sync done\"); });\napp.get(\"/fast\", (req, res) => res.send(\"fast\"));\n```",
    "options": [
      "B 等阻塞事件循环至 A 完",
      "B 平行线程立即答",
      "B 自动路由他 cluster worker",
      "两处理函数同步锁步跑"
    ],
    "correctIndex": 0,
    "explanation": "同步读垄断唯一线程。平常请求也等阻塞调用返回。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "同浏览器一 keep-alive 套接字两请求时何设置成本重复？\n\n```\n// Connection: keep-alive negotiated by the HTTP server\n```",
    "options": [
      "TCP TLS 握手两次",
      "都不重复握手，套接字复用",
      "只跳 DNS",
      "每请求新 session cookie"
    ],
    "correctIndex": 1,
    "explanation": "Keep-alive 在请求间留已建套接字。第二次取因此完全跳连接设置。",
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
    "question": "查询对 1000 行问 limit=10 时序列化多少项？\n\n```\napp.get(\"/rows\", (req, res) => res.json(rows.slice(0, Number(req.query.limit || 10))));\n```",
    "options": [
      "全 1000 行不论 limit",
      "一行因为限额截首",
      "所求 limit 界 10 行",
      "错误因为 slice 需 SQL LIMIT 语法"
    ],
    "correctIndex": 2,
    "explanation": "处理函数序列化前封数组。恰十项因此离 JSON 响应。",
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
    "question": "重复请求回首响应强 ETag 时到何？\n\n```\napp.get(\"/doc\", (req, res) => res.send(\"stable body\"));\n```",
    "options": [
      "200 全正文再",
      "412 因为强标签禁条件",
      "重定向规范 URL",
      "304 无正文，验证符合"
    ],
    "correctIndex": 3,
    "explanation": "匹配 If-None-Match 证明客户端副本现行。Express 答 304 跳重发稳定正文。",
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
    "question": "压缩过滤排除 /already 时 GET /already/big 保持何编码？\n\n```\napp.use(compression({ filter: (req) => !req.path.startsWith(\"/already\") }));\napp.get(\"/already/big\", (req, res) => res.send(\"y\".repeat(5000)));\n```",
    "options": [
      "Identity，自定义过滤拒此路径",
      "gzip 因为大小胜过滤",
      "br 代兜底",
      "过滤签名 500"
    ],
    "correctIndex": 0,
    "explanation": "过滤对排除前缀否决压缩。大正文也未压缩行。",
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
    "question": "指纹包缓存一年时该年第二次访问传何？\n\n```\napp.use(\"/assets\", express.static(\"public\", { maxAge: \"1y\" }));\n```",
    "options": [
      "整包再传",
      "该资产无传，浏览器复用缓存副本",
      "只 ETag 头往返",
      "新鲜 HTML 壳加包"
    ],
    "correctIndex": 1,
    "explanation": "长 max-age 使缓存包新鲜无须联服务器。重复访问该资产零传输。",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "static-assets",
      "deployment"
    ]
  }
,
  {
    "id": 1291,
    "type": "practical",
    "question": "此类型化处理函数中 params.id 何类型？\n\n```\nimport type { Request } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res) => res.send(req.params.id));\n```",
    "options": [
      "URL 示例推断 number",
      "params 收片段 string[]",
      "string，来自所供 params 泛型",
      "注解不论 any"
    ],
    "correctIndex": 2,
    "explanation": "显式泛型描述 params 对象形态。访问 id 因此得编译器可验 string。",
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
    "question": "此不合类型化响应编译器做什么？\n\n```\nimport type { Response } from \"express\";\nconst handler = (req: unknown, res: Response<{ ok: boolean }>) => res.json({ ok: \"yes\" });\n```",
    "options": [
      "接受，运行时强制修类型",
      "静默把 yes 转布尔 true",
      "只 strict null 检查警告",
      "报类型错因为 ok 须布尔"
    ],
    "correctIndex": 3,
    "explanation": "ResBody 泛型约束 json() 参数为声明形态。字符串 ok 值运行前编译失败。",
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
    "question": "已增补 Request 声明 user 时处理函数编译何？\n\n```\ndeclare module \"express-serve-static-core\" {\n  interface Request { user?: { name: string } }\n}\napp.get(\"/me\", (req, res) => res.send(req.user?.name || \"anon\"));\n```",
    "options": [
      "req.user 类型化可选 name 访问",
      "user 属性无 cast 未知",
      "接口合并不能针对核心模块",
      "处理函数须内联重声明 user"
    ],
    "correctIndex": 0,
    "explanation": "合并把 user 加全程序每 Request 视图。可选链然后安全读声明 name 字段。",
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
    "question": "NextFunction 类型变量以错误调用时何类型合？\n\n```\nimport type { NextFunction } from \"express\";\nconst proceed: NextFunction = (err) => { /* forward */ };\nproceed(new Error(\"x\"));\n```",
    "options": [
      "编译错，NextFunction 无参",
      "有效，可选错误参数属 NextFunction",
      "只有字符串可传 next",
      "NextFunction 须回 Response"
    ],
    "correctIndex": 1,
    "explanation": "该类型建模裸和带错两种调用。传 Error 正是它描述的错误转发用法。",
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
    "question": "此处理函数注为 RequestHandler 时赋值查何？\n\n```\nconst handler: RequestHandler<{ id: string }> = (req, res) => res.send(req.params.id);\napp.get(\"/u/:id\", handler);\n```",
    "options": [
      "首请求前无",
      "函数回 Server",
      "handler params 接受声明 params 形态",
      "只有函数名拼写"
    ],
    "correctIndex": 2,
    "explanation": "RequestHandler 泛型流进参数类型。读者得全类型化 req.params.id，无需内联重复注解。",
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
    "question": "第四 Request 泛型类型化 query 时此处 req.query.q 是何？\n\n```\nimport type { Request } from \"express\";\ntype Q = { q?: string };\napp.get(\"/s\", (req: Request<unknown, unknown, unknown, Q>, res) => res.send(req.query.q || \"\"));\n```",
    "options": [
      "总 string[]",
      "查询文本解析 number",
      "绕泛型努力 any",
      "可选 q 字段 string 或 undefined"
    ],
    "correctIndex": 3,
    "explanation": "第四泛型槽描述 ReqQuery。其可选 q 成员使读为 string-or-undefined，故兜底。",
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
    "question": "app 类型 Application 时 app.get(\"env\") 回何？\n\n```\nimport type { Application } from \"express\";\nconst app: Application = express();\nconst env: string = app.get(\"env\");\n```",
    "options": [
      "环境设置字符串",
      "env 路由 Router",
      "NODE_ENV 解析数字",
      "Application 类型 undefined"
    ],
    "correctIndex": 0,
    "explanation": "单字符串参 Application.get 是设置重载。其声明返回带已配置环境名字符串。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "app"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "错误处理函数四参注解时何签名合类型？\n\n```\nimport type { NextFunction, Request, Response } from \"express\";\nconst onError = (err: Error, req: Request, res: Response, next: NextFunction) => {};\n```",
    "options": [
      "三参，err 按名检测",
      "Error 首四参，错误处理元数",
      "常处理函数样两参",
      "收全四参对象参"
    ],
    "correctIndex": 1,
    "explanation": "错误中间件类型化镜像运行时元数规则。Express 认四参数形态为其错误处理函数。",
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
    "question": "Response<{ id: number }> 上调 res.status(201).json 时强制何正文类型？\n\n```\nimport type { Response } from \"express\";\nconst send = (res: Response<{ id: number }>) => res.status(201).json({ id: 7 });\n```",
    "options": [
      "任意对象，状态重置泛型",
      "状态调后只有字符串",
      "{ id: number } 形态穿链携带",
      "编译错因为 status 破 Response 类型"
    ],
    "correctIndex": 2,
    "explanation": "status() 回同类型化 Response 供链。json() 因此仍强制声明正文形态。",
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
    "question": "挂载创建恰当类型化 Router 时编译何？\n\n```\nimport express from \"express\";\nimport type { Router } from \"express\";\nconst router: Router = express.Router();\nrouter.get(\"/x\", (req, res) => res.send(\"x\"));\napp.use(\"/api\", router);\n```",
    "options": [
      "无，Router 是值非类型",
      "编译错因为 router 需 Application",
      "只有 express() 工厂可挂",
      "app.use 在 /api 接受 Router 类型实例"
    ],
    "correctIndex": 3,
    "explanation": "Router 既工厂返回接口又注解类型。挂它为中间件正是其预期用途。",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "router",
      "mounting"
    ]
  }
];
