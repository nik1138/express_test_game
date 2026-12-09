// Express questions (zh), from the standalone question bank.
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
      "原始响应头行的数组"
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
    "explanation": "res.json 会用 JSON.stringify 序列化该值，并把 Content-Type 请求头设置为 application/json。",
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
    "explanation": "res.type 根据 MIME 类型或扩展名设置 Content-Type 请求头，因此 json 会映射为 application/json。",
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
      "它按设计要求每个处理函数都使用 try/catch",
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
    "question": "这段代码会做什么？\nconst express = require(\"express\");\nconst app = express();\napp.listen(3000);",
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
    "question": "在这样的配置下，响应会缺少哪个响应头？\nconst app = express();\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "当设置了下面的配置时，对于带 X-Forwarded-For 的请求，req.ip 返回什么？\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));",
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
    "question": "哪个处理函数会响应 GET /user？\napp.get(\"/user\", (req, res) => res.send(\"get\"));\napp.post(\"/user\", (req, res) => res.send(\"post\"));",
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
    "question": "DELETE /secret 会得到什么响应？\napp.all(\"/secret\", (req, res) => {\n  res.send(\"locked\");\n});",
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
    "question": "GET /book 会收到什么？\napp.route(\"/book\")\n  .get((req, res) => res.send(\"read\"))\n  .post((req, res) => res.send(\"write\"));",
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
    "question": "对于 GET /a/b/c，req.params.splat 是什么？\napp.get(\"/a/*splat\", (req, res) => {\n  res.json(req.params);\n});",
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
    "question": "GET /user/42 会以什么响应？\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id);\n});",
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
    "question": "GET /u/7 会以什么响应？\napp.param(\"id\", (req, res, next, val) => {\n  req.num = Number(val);\n  next();\n});\napp.get(\"/u/:id\", (req, res) => res.json(req.num));",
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
    "question": "对于 GET /f/a%20b，req.params.id 是什么？\napp.get(\"/f/:id\", (req, res) => {\n  res.json(req.params);\n});",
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
    "question": "对于 GET /s?tag=js&tag=node，响应中会以 JSON 编码什么？\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});",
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
    "question": "对于 GET /q?page=2 会发送什么？\napp.get(\"/q\", (req, res) => {\n  res.send(typeof req.query.page);\n});",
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
    "question": "带有请求头 X-Token: abc 的 GET /h 请求，响应体是什么？\napp.get(\"/h\", (req, res) => {\n  res.send(req.get(\"x-token\"));\n});",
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
    "question": "对于 GET /admin/users，res.send 会输出什么？\nconst r = express.Router();\nr.get(\"/users\", (req, res) => res.send(req.originalUrl));\napp.use(\"/admin\", r);",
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
    "question": "对于 GET /p?x=1，req.path 是什么？\napp.get(\"/p\", (req, res) => {\n  res.send(req.path);\n});",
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
    "question": "对于带 Cookie: theme=dark 的请求，这个端点会收到什么？\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});",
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
    "question": "它会发送什么状态和响应体？\napp.post(\"/item\", (req, res) => {\n  res.status(201).json({ ok: true });\n});",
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
    "question": "GET /old 会收到什么？\napp.get(\"/old\", (req, res) => {\n  res.redirect(301, \"/new\");\n});",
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
    "question": "这里发送的内容类型是什么？\napp.get(\"/html\", (req, res) => {\n  res.type(\"html\").send(\"<b>hi</b>\");\n});",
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
    "question": "为什么这个处理函数会失败？\napp.get(\"/file\", (req, res) => {\n  res.sendFile(\"report.pdf\");\n});",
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
    "question": "客户端会收到什么？\napp.get(\"/head\", (req, res) => {\n  res.set(\"X-A\", \"1\");\n  res.end();\n});",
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
    "question": "请求 GET / 时会记录什么日志？\napp.use((req, res, next) => {\n  console.log(\"before\");\n  next();\n});\napp.get(\"/\", (req, res) => {\n  console.log(\"route\");\n  res.send(\"ok\");\n});",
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
    "question": "GET /x 会得到什么响应？\napp.use((req, res, next) => {\n  res.send(\"stop\");\n});\napp.get(\"/x\", (req, res) => res.send(\"route\"));",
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
    "question": "哪些请求会运行这个函数？\napp.use(\"/api\", (req, res, next) => {\n  console.log(\"api\");\n  next();\n});",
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
    "question": "当 POST / 的请求体为 { bad json 时会发生什么？\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body));",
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
    "question": "GET /api/x 会以什么响应？\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"ok\"));\napp.use(\"/api\", r);",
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
    "question": "日志中间件什么时候运行？\nconst r = express.Router();\nr.use((req, res, next) => {\n  console.log(\"hit\");\n  next();\n});\nr.get(\"/a\", (req, res) => res.send(\"a\"));\napp.use(\"/r\", r);",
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
    "question": "子处理函数中缺少哪个 req.params 键？\nconst r = express.Router();\nr.get(\"/:tab\", (req, res) => res.json(req.params));\napp.use(\"/u/:id\", r);",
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
    "question": "PUT /item 会收到什么？\nconst r = express.Router();\nr.route(\"/item\")\n  .get((req, res) => res.send(\"get\"))\n  .put((req, res) => res.send(\"put\"));\napp.use(r);",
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
    "question": "GET /boom 会得到什么响应？\napp.get(\"/boom\", () => {\n  throw new Error(\"x\");\n});\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});",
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
    "question": "Express 5 会如何处理这个处理函数？\napp.get(\"/async\", async (req, res) => {\n  throw new Error(\"fail\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "调用 next(err) 后哪个函数会运行？\napp.get(\"/a\", (req, res, next) => next(new Error(\"bad\")));\napp.use((req, res) => res.send(\"normal\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));",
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
    "question": "GET /missing 会返回什么？\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\napp.use((req, res) => res.status(404).send(\"nope\"));",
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
    "question": "GET /style.css 会返回什么？\napp.use(express.static(\"public\"));\n\n// public/style.css exists",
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
    "question": "当 public/index.html 存在时，GET / 会返回什么？\napp.use(express.static(\"public\"));",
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
    "question": "静态文件会设置哪个 Cache-Control 指令？\napp.use(express.static(\"public\", { maxAge: \"1d\" }));",
    "options": [
      "no-cache",
      "max-age=86400",
      "max-age=1",
      "must-revalidate"
    ],
    "correctIndex": 1,
    "explanation": "maxAge 选项会被换算为秒，因此一天变成 Cache-Control 请求头中的 max-age=86400。",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "对于请求体为 {\"a\":1} 的 JSON POST，req.body.a 是什么？\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body.a));",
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
    "question": "对于 Content-Type 为 text/plain 的 POST 会发生什么？\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body ?? null));",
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
    "question": "GET /data 会发送什么？\napp.get(\"/data\", (req, res) => {\n  res.json({ a: 1 });\n});",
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
    "question": "响应体是如何格式化的？\napp.set(\"json spaces\", 2);\napp.get(\"/x\", (req, res) => res.json({ a: 1 }));",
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
    "question": "对于 POST a[b]=c，req.body.a.b 是什么？\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/\", (req, res) => res.send(req.body.a.b));",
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
    "question": "对于 POST a[b]=c，req.body 中存在哪个键？\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/\", (req, res) => res.json(Object.keys(req.body)));",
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
    "question": "哪个属性保存已上传的文件？\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/up\", upload.single(\"avatar\"), (req, res) => {\n  res.json({ name: req.file.originalname });\n});",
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
    "question": "上传两张照片时，req.files.length 是多少？\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/photos\", upload.array(\"photos\", 2), (req, res) => {\n  res.json(req.files.length);\n});",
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
    "question": "要让 res.render 找到 index 需要什么条件？\napp.set(\"view engine\", \"ejs\");\napp.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Hi\" });\n});",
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
    "question": "在模板中，site 在哪里可用？\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.render(\"page\");\n});",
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
    "question": "这段配置会给响应添加哪个请求头？\nconst cors = require(\"cors\");\napp.use(cors());",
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
    "question": "这个中间件会添加什么？\nconst helmet = require(\"helmet\");\napp.use(helmet());",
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
    "question": "这套配置对每个请求会产生什么？\nconst morgan = require(\"morgan\");\napp.use(morgan(\"combined\"));",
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
    "question": "这个会话中间件提供了什么？\nconst session = require(\"express-session\");\napp.use(session({ secret: \"key\", resave: false, saveUninitialized: false }));\napp.get(\"/\", (req, res) => {\n  res.send(typeof req.session);\n});",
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
    "question": "无效的电子邮件会收到什么状态码？\\nconst { body, validationResult } = require(\"express-validator\");\\napp.post(\"/signup\", body(\"email\").isEmail(), (req, res) => {\\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"invalid\");\\n  res.send(\"ok\");\\n});",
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
    "question": "对于 JSON 请求体为 {\"age\":17} 的 POST /age 请求会发生什么？\\napp.use(express.json());\\napp.post(\"/age\", check(\"age\").isInt({ min: 18 }), (req, res) => {\\n  if (!validationResult(req).isEmpty()) return res.status(422).json({ ok: false });\\n  res.json({ ok: true });\\n});",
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
    "question": "处理函数中 req.body.name 的值是什么？\\napp.use(express.urlencoded({ extended: false }));\\napp.post(\"/name\", body(\"name\").trim().escape(), (req, res) => {\\n  res.send(req.body.name);\\n});",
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
    "question": "对于带有 Cookie: theme=dark 的请求，GET /c 返回什么？\\napp.use(cookieParser());\\napp.get(\"/c\", (req, res) => {\\n  res.json(req.cookies);\\n});",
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
    "question": "对于有效的签名 cookie，req.signedCookies 包含什么？\\napp.use(cookieParser(\"secret\"));\\napp.get(\"/set\", (req, res) => res.cookie(\"role\", \"admin\", { signed: true }).send(\"set\"));\\napp.get(\"/get\", (req, res) => res.json(req.signedCookies));",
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
    "question": "res.clearCookie(\"token\") 会产生什么响应头？\\napp.get(\"/logout\", (req, res) => {\\n  res.clearCookie(\"token\");\\n  res.send(\"bye\");\\n});",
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
    "question": "同一客户端第三次请求 /count 时，响应体是什么？\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\\napp.get(\"/count\", (req, res) => {\\n  req.session.views = (req.session.views || 0) + 1;\\n  res.send(String(req.session.views));\\n});",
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
    "question": "此处将 saveUninitialized 设为 false 会有什么变化？\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\\napp.get(\"/plain\", (req, res) => res.send(\"hi\"));\\napp.get(\"/set\", (req, res) => { req.session.user = \"a\"; res.send(\"ok\"); });",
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
    "question": "/out 路由实现了什么功能？\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\\napp.get(\"/out\", (req, res) => {\\n  req.session.destroy(() => res.redirect(\"/\"));\\n});",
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
    "question": "GET / 会渲染哪个文件？\\napp.set(\"view engine\", \"pug\");\\napp.set(\"views\", \"./templates\");\\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"Hi\" }));",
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
    "question": "这段引擎注册代码允许做什么？\\napp.engine(\"tpl\", (file, options, callback) => {\\n  callback(null, \"<h1>\" + options.title + \"</h1>\");\\n});\\napp.set(\"view engine\", \"tpl\");",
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
    "question": "在渲染的模板中，user 在哪里可用？\\napp.get(\"/dash\", (req, res) => {\\n  res.locals.user = \"Ada\";\\n  res.render(\"dash\");\\n});",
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
    "question": "这套静态文件配置为 /app.css 发送了哪条 Cache-Control 指令？\\napp.use(express.static(\"public\", { maxAge: 3600000 }));",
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
    "question": "GET /.env 的响应是什么？\\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\\napp.get(\"*\", (req, res) => res.send(\"fallback\"));",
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
    "question": "这段密码校验代码做了什么？\\napp.post(\"/login\", async (req, res) => {\\n  const ok = await bcrypt.compare(req.body.password, user.hash);\\n  res.send(ok ? \"welcome\" : \"denied\");\\n});",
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
    "question": "要让 req.user 被填充，必须在此路由之前注册什么？\\napp.get(\"/me\", (req, res) => {\\n  res.json({ user: req.user || null });\\n});",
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
    "question": "本地登录失败后会被重定向到哪里？\\napp.post(\"/login\", passport.authenticate(\"local\", {\\n  failureRedirect: \"/login\",\\n  successRedirect: \"/dash\"\\n}));",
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
    "question": "来自其他源的浏览器会看到什么？\\napp.use(cors({ origin: \"https://client.example\" }));\\napp.get(\"/data\", (req, res) => res.json({ ok: true }));",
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
    "question": "默认的 cors() 中间件对跨源请求发送什么？\\napp.use(cors());\\napp.get(\"/api\", (req, res) => res.json({ ok: true }));",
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
    "question": "这套配置添加了哪个响应头？\\nconst helmet = require(\"helmet\");\\napp.use(helmet());\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "这段 Helmet 配置控制哪个响应头？\\napp.use(helmet.contentSecurityPolicy({\\n  directives: { defaultSrc: ['self'] }\\n}));",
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
    "question": "15 分钟内第 101 个请求会收到什么状态码？\\nconst limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });\\napp.use(\"/api\", limiter);\\napp.get(\"/api/x\", (req, res) => res.send(\"ok\"));",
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
    "question": "配额用尽后，这款限流器会发送什么？\\napp.use(rateLimit({\\n  windowMs: 60000,\\n  max: 5,\\n  message: \"slow down\"\\n}));",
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
    "question": "此响应缺少哪个响应头？\\napp.disable(\"x-powered-by\");\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "在单个受信任的 TLS 代理之后，req.protocol 是什么？\\napp.set(\"trust proxy\", 1);\\napp.get(\"/p\", (req, res) => res.send(req.protocol));",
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
    "question": "GET /boom 返回什么响应体？\\napp.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\\napp.use((err, req, res, next) => {\\n  res.status(500).send(err.message);\\n});",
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
    "question": "在 Express 5 中，GET /fail 会发生什么？\\napp.get(\"/fail\", async (req, res) => {\\n  throw new Error(\"nope\");\\n});\\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "GET /missing 发送什么状态码？\\napp.get(\"/missing\", (req, res, next) => {\\n  const err = new Error(\"missing\");\\n  err.status = 404;\\n  next(err);\\n});",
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
    "question": "哪个属性保存上传的文件？\\nconst upload = multer({ dest: \"uploads/\" });\\napp.post(\"/avatar\", upload.single(\"avatar\"), (req, res) => {\\n  res.send(req.file.filename);\\n});",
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
    "question": "对于请求体为 { bad json 的 POST /data 请求会发生什么？\\napp.use(express.json());\\napp.post(\"/data\", (req, res) => res.json(req.body));\\napp.use((err, req, res, next) => res.status(400).send(\"bad json\"));",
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
    "question": "对于 POST 的 a[b]=c，req.body.a.b 的值是什么？\\napp.use(express.urlencoded({ extended: false }));\\napp.post(\"/f\", (req, res) => res.json(req.body));",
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
    "question": "对于 Content-Type 为 text/plain 的 POST /raw 请求，req.body 是什么？\\napp.use(express.json());\\napp.post(\"/raw\", (req, res) => res.json(req.body || null));",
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
    "question": "GET /user/42 发送什么？\\napp.get(\"/user/:id\", (req, res) => {\\n  res.send(req.params.id + 1);\\n});",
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
    "question": "GET /s?tag=js&tag=node 时发送什么？\\napp.get(\"/s\", (req, res) => {\\n  res.json(req.query.tag);\\n});",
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
    "question": "GET /admin 由哪个处理函数运行？\\napp.get(\"/admin\", (req, res, next) => {\\n  next(\"route\");\\n  res.send(\"first\");\\n});\\napp.get(\"/admin\", (req, res) => res.send(\"second\"));",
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
    "question": "子路由器内部 req.params.id 是什么？\\nconst r = express.Router({ mergeParams: true });\\nr.get(\"/:id\", (req, res) => res.send(req.params.id));\\napp.use(\"/org/:id\", r);",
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
    "question": "未设置此项时，req.ip 返回什么？\\napp.set(\"trust proxy\", false);\\napp.get(\"/ip\", (req, res) => res.send(req.ip));",
    "options": [
      "伪造的 X-Forwarded-For 值",
      "始终为 127.0.0.1",
      "直接连接的远程套接字地址",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "禁用代理信任时，Express 会忽略转发过来的响应头，而使用直接连接的地址。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "GET /stream 的响应体是什么？\\napp.get(\"/stream\", (req, res) => {\\n  res.write(\"a\");\\n  res.write(\"b\");\\n  res.end(\"c\");\\n});",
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
    "question": "这个中间件提供了什么？\\napp.use(morgan(\"tiny\"));\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "这个测试需要什么条件？\\nconst request = require(\"supertest\");\\nconst app = require(\"../app\");\\ntest(\"ok\", async () => {\\n  const res = await request(app).get(\"/\");\\n  expect(res.status).toBe(200);\\n});",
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
    "question": "生成的应用中，bin/www 使用哪个文件来启动服务器？\\nconst app = require(\"../app\");\\nconst server = app.listen(app.get(\"port\"));",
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
    "question": "这个关机处理函数做了什么？\\nprocess.on(\"SIGTERM\", () => {\\n  server.close(() => process.exit(0));\\n});",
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
    "question": "这种模式的目标是什么？\\nconst cluster = require(\"cluster\");\\nif (cluster.isMaster) {\\n  for (let i = 0; i < 4; i++) cluster.fork();\\n} else { require(\"./app\").listen(3000); }",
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
    "question": "NODE_ENV=production 在此处改变了什么？\\napp.set(\"view engine\", \"pug\");\\napp.set(\"views\", \"./views\");\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "哪个导入为这个 TypeScript 处理函数提供类型？\\nimport type { Request, Response } from \"express\";\\nfunction home(req: Request, res: Response) {\\n  res.send(req.path);\\n}",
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
    "question": "第二次渲染会做什么？\\napp.set(\"view engine\", \"pug\");\\napp.get(\"/a\", (req, res) => res.render(\"page\"));\\napp.get(\"/b\", (req, res) => res.render(\"page\"));",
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
    "question": "该路由的模板会打印什么？\\napp.locals.site = \"Example\";\\napp.get(\"/\", (req, res) => {\\n  res.locals.page = \"Home\";\\n  res.render(\"index\");\\n});",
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
    "question": "GET / 在此处提供什么内容？\\napp.use(express.static(\"public\", { index: \"home.html\" }));",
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
    "question": "在生产环境中保护此 cookie 应替换 TODO 为何？\\napp.get(\"/set\", (req, res) => {\\n  res.cookie(\"sid\", value, { httpOnly: true,\\n    secure: true, sameSite: \"strict\" });\\n  res.send(\"ok\");\\n});",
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
    "question": "部署后该会话 cookie 可能为何未被发送？\\napp.set(\"trust proxy\", 1);\\napp.use(session({ secret: \"s\", resave: false,\\n  saveUninitialized: false,\\n  cookie: { secure: true } }));",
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
      "使 Express 信任代理传来的 X-Forwarded-* 响应头",
      "自动配置 TLS 证书",
      "响应压缩",
      "会话加密"
    ],
    "correctIndex": 0,
    "explanation": "默认情况下 Express 会忽略转发过来的响应头。启用 trust proxy 后，req.ip、req.protocol 和 req.secure 可反映受信任代理传来的值。",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "启用 trust proxy 后，哪个响应头可以决定 req.protocol？",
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
      "除非配置了 trust proxy，否则忽略转发过来的响应头",
      "将所有请求视为 HTTPS",
      "以 403 拒绝该请求"
    ],
    "correctIndex": 1,
    "explanation": "出于安全原因，trust proxy 默认值为 false，因此在显式启用该设置前，转发过来的响应头会被忽略。",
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
    "question": "调用 express.Router() 会创建什么？",
    "options": [
      "模板引擎",
      "模块化、可挂载的中间件和路由集合",
      "静态文件服务器",
      "数据库模型"
    ],
    "correctIndex": 1,
    "explanation": "Router 是可挂载到应用上的独立迷你应用，可按功能组织路由。",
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
    "question": "哪条陈述正确？\\nconst admin = express();\\nadmin.get(\"/users\", (req, res) => res.send(\"admin\"));\\napp.use(\"/admin\", admin);",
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
    "question": "GET /admin/panel 发送什么？\\nconst admin = express();\\nadmin.get(\"/panel\", (req, res) => res.send(admin.mountpath));\\napp.use(\"/admin\", admin);",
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
    "question": "GET /api/items 时会记录什么？\\napp.use(\"/api\", (req, res, next) => {\\n  console.log(req.url);\\n  next();\\n});",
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
    "question": "GET /secret 发送什么？\\napp.use((req, res) => res.send(\"first\"));\\napp.get(\"/secret\", (req, res) => res.send(\"route\"));",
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
    "question": "该路由被拒绝时（reject）会发生什么？\\napp.get(\"/x\", async (req, res) => {\\n  throw new Error(\"boom\");\\n});\\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "在 Express 4 中需要哪种包装？\\napp.get(\"/x\", wrap(async (req, res) => {\\n  await Promise.reject(new Error(\"boom\"));\\n}));",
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
    "question": "该路由发送什么响应体？\\napp.get(\"/stream\", (req, res) => {\\n  res.write(\"a\");\\n  res.write(\"b\");\\n  res.end();\\n});",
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
    "question": "响应如何投递？\\napp.get(\"/file\", (req, res) => {\\n  fs.createReadStream(\"big.txt\").pipe(res);\\n});",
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
    "question": "req.ip 返回什么？\\napp.set(\"trust proxy\", 1);\\napp.get(\"/ip\", (req, res) => res.send(req.ip));\\n// X-Forwarded-For: 203.0.113.9",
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
    "question": "req.protocol 是什么？\\napp.set(\"trust proxy\", true);\\napp.get(\"/p\", (req, res) => res.send(req.protocol));\\n// X-Forwarded-Proto: https",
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
    "question": "哪条命令运行四个 Express 实例？\\n// app.js exports the Express app\\npm2 start app.js -i 4",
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
    "question": "这个处理函数做了什么？\\nconst server = app.listen(3000);\\nprocess.on(\"SIGTERM\", () => server.close());",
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
    "question": "哪种改动可在关机期间报告 draining？\\nlet ready = true;\\napp.get(\"/health\", (req, res) =>\\n  res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));",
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
    "question": "生成器创建了哪些文件？\\n// express myapp\\n// cd myapp && npm install",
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
    "question": "哪条命令使用 EJS 模板？\\nexpress --view=ejs myapp",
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
    "question": "哪一行发起请求？\\nconst request = require(\"supertest\");\\nrequest(app).get(\"/\").expect(200, done);",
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
    "question": "这个断言检查什么？\\nrequest(app).post(\"/echo\").send({ a: 1 })\\n  .expect(200)\\n  .expect({ a: 1 }, done);",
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
    "question": "此应用在生产环境中应如何启动？\\n// app.js reads process.env.PORT\\napp.listen(process.env.PORT || 3000);",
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
    "question": "在 Nginx 之后，这项设置提供了什么？\\napp.set(\"trust proxy\", 1);\\napp.listen(3000);",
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
    "question": "哪种格式给出 Apache 风格日志？\\napp.use(morgan(\"combined\"));",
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
    "question": "morgan 默认写到哪里？\\napp.use(morgan(\"tiny\"));",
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
    "question": "这个中间件做什么？\\napp.use(compression());\\napp.get(\"/data\", (req, res) => res.json(bigObject));",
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
    "question": "哪一行缓存已编译模板？\\napp.set(\"view engine\", \"pug\");\\napp.set(\"view cache\", true);",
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
    "question": "哪个导入为下面的处理函数标注类型？\\nimport { Request, Response } from \"express\";\\napp.get(\"/\", (req: Request, res: Response) => {\\n  res.send(\"ok\");\\n});",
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
    "question": "GET /a 时会记录什么？\\napp.use((req, res, next) => { console.log(\"one\"); next(); });\\napp.get(\"/a\", (req, res) => { console.log(\"two\"); res.send(\"ok\"); });",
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
    "question": "哪个处理函数捕获这个错误？\\napp.get(\"/bad\", (req, res, next) => next(new Error(\"bad\")));\\napp.use((err, req, res, next) => res.status(400).send(err.message));",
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
    "question": "GET /api/users 返回什么？\\nconst router = express.Router();\\nrouter.get(\"/users\", (req, res) => res.json([]));\\napp.use(\"/api\", router);",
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
    "question": "GET /users/42 发送什么？\\napp.get(\"/users/:id\", (req, res) => res.send(req.params.id));",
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
    "question": "GET /search?q=node 发送什么？\\napp.get(\"/search\", (req, res) => res.send(req.query.q));",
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
    "question": "对于 JSON POST 请求，req.body 包含什么？\\napp.use(express.json());\\napp.post(\"/echo\", (req, res) => res.json(req.body));\\n// body: { \"x\": 1 }",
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
    "question": "哪个中间件解析 HTML 表单 POST？\\napp.use(express.urlencoded({ extended: true }));",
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
    "question": "哪个选项接受名为 avatar 的单个上传文件？\\nconst upload = multer({ dest: \"uploads/\" });\\napp.post(\"/upload\", upload.single(\"avatar\"), (req, res) => res.send(\"ok\"));",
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
    "question": "这个中间件为请求添加了什么？\\napp.use(session({ secret: \"s\", resave: false,\\n  saveUninitialized: false }));",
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
    "question": "默认添加哪个响应头？\\napp.use(cors());",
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
    "question": "helmet 可以设置哪个响应头？\\napp.use(helmet());",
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
    "question": "GET /style.css 提供什么内容？\\napp.use(express.static(\"public\"));",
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
    "question": "哪个引擎渲染视图？\\napp.set(\"view engine\", \"pug\");\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "哪个 cookie 无法被客户端 JavaScript 读取？\\nres.cookie(\"sid\", \"abc\", { httpOnly: true });",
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
    "question": "这项设置限制什么？\\napp.use(rateLimit({ windowMs: 60000, max: 5 }));",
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
    "question": "失败时该路由发送什么状态码？\\napp.post(\"/login\", (req, res) => {\\n  if (!valid(req.body)) return res.status(401).send(\"no\");\\n  res.send(\"yes\");\\n});",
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
    "question": "passport.use 注册了什么？\\npassport.use(new LocalStrategy(verify));",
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
    "question": "自定义引擎提供了哪个导出？\\n// my-engine.js\\nexports.__express = function (path, options, cb) {\\n  cb(null, \"<h1>ok</h1>\");\\n};",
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
    "question": "模板中可见哪个变量？\\napp.locals.site = \"Example\";\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "GET /a/b 发送什么？\\napp.get(\"/a/b\", (req, res) => res.send(req.path));",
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
    "question": "这一行定义了什么？\\napp.set(\"port\", process.env.PORT || 3000);",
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
    "question": "发送什么状态码？\\napp.get(\"/missing\", (req, res) => res.status(404).send(\"gone\"));",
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
    "question": "GET /err 发送什么？\\napp.get(\"/err\", (req, res, next) => next(\"oops\"));\\napp.use((err, req, res, next) => res.status(500).send(String(err)));",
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
    "question": "哪个响应头被移除？\\napp.disable(\"x-powered-by\");",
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
    "question": "这个端点提供了什么？\\napp.get(\"/healthz\", (req, res) => res.status(200).send(\"ok\"));",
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
  }
];
