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
    "question": "这段配置会给响应添加哪个响应头？",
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
    "question": "```\nres.clearCookie(\"token\") 会产生什么响应头？\napp.get(\"/logout\", (req, res) => {\n  res.clearCookie(\"token\");\n  res.send(\"bye\");\n});\n```",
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
    "question": "```\nNODE_ENV=production 在此处改变了什么？\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"./views\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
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
];
