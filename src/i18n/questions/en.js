// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "What does calling express() return?",
    "options": [
      "An application function with routing and middleware methods",
      "A listening HTTP server",
      "A Router already mounted at /api",
      "A JSON body parsing middleware"
    ],
    "correctIndex": 0,
    "explanation": "The express() factory creates an Express application, which is a function that also exposes methods such as get, use, set, and listen.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "What does app.listen(3000) do?",
    "options": [
      "Creates a new Router instance",
      "Sets the application port setting only",
      "Binds and listens on port 3000, returning the HTTP server",
      "Immediately closes the server"
    ],
    "correctIndex": 2,
    "explanation": "app.listen binds the application to a port and returns an http.Server instance that can be used for further configuration or shutdown.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Which method sets an application setting such as the environment?",
    "options": [
      "app.enable()",
      "app.locals()",
      "app.param()",
      "app.set()"
    ],
    "correctIndex": 3,
    "explanation": "app.set(name, value) assigns an application setting; app.enable and app.disable are shortcuts for boolean settings.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "What is app.locals used for?",
    "options": [
      "Registering error middleware",
      "Storing persistent local variables available throughout the app and in views",
      "Parsing request bodies",
      "Configuring static file caching"
    ],
    "correctIndex": 1,
    "explanation": "Properties assigned to app.locals persist for the life of the application and are merged into res.locals, making them available in templates.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "locals"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "What is the effect of app.disable(\"x-powered-by\")?",
    "options": [
      "It disables all middleware",
      "It turns off routing",
      "It removes the X-Powered-By response header",
      "It disables cookie parsing"
    ],
    "correctIndex": 2,
    "explanation": "Express sends an X-Powered-By header by default; disabling the x-powered-by setting removes it from responses.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "security"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "For an Express sub-app mounted with app.use(\"/admin\", admin), what does admin.mountpath contain?",
    "options": [
      "The full request URL",
      "The path or paths where the sub-app is mounted",
      "Always the root path /",
      "The port number"
    ],
    "correctIndex": 1,
    "explanation": "app.mountpath holds the mount path or paths of a sub-app, while req.baseUrl exposes the matched path on the request.",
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
    "question": "What is the signature of a normal Express middleware function?",
    "options": [
      "(req, res, next)",
      "(err, req, res, next)",
      "(req, res)",
      "(app, req, res)"
    ],
    "correctIndex": 0,
    "explanation": "Regular middleware takes request, response, and next; a four-argument function is recognized specifically as error-handling middleware.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "What does calling next() inside middleware do?",
    "options": [
      "Ends the response immediately",
      "Restarts the application",
      "Throws an error",
      "Passes control to the next matching middleware or route"
    ],
    "correctIndex": 3,
    "explanation": "next() continues the middleware chain; passing an error to next instead skips remaining non-error middleware and enters error handling.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "In which order are Express middleware functions executed?",
    "options": [
      "Alphabetically by name",
      "Reverse registration order",
      "Randomly per request",
      "In the order they are registered"
    ],
    "correctIndex": 3,
    "explanation": "Middleware is executed sequentially in registration order, so placement before or after routes determines whether a handler runs.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Which requests does app.use(\"/api\", fn) match?",
    "options": [
      "All HTTP methods whose path starts with /api",
      "Only GET /api",
      "Only requests with a JSON body",
      "Only error responses"
    ],
    "correctIndex": 0,
    "explanation": "app.use with a path matches every HTTP method and any path with that prefix, with the mount path stripped from req.url inside the callback.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "How does Express identify error-handling middleware?",
    "options": [
      "By a name starting with error",
      "By a function with four parameters (err, req, res, next)",
      "By registering it with app.error()",
      "By the HTTP status code it returns"
    ],
    "correctIndex": 1,
    "explanation": "Express distinguishes error middleware by arity: the function must declare four parameters even if next is unused.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Which of these is built-in middleware in Express?",
    "options": [
      "morgan()",
      "helmet()",
      "express.json()",
      "multer()"
    ],
    "correctIndex": 2,
    "explanation": "express.json, express.urlencoded, express.static, and express.Router are built in; morgan, helmet, and multer are separate packages.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "body-parsers"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Which method registers a handler for GET requests on a path?",
    "options": [
      "app.post()",
      "app.get()",
      "app.use()",
      "app.all()"
    ],
    "correctIndex": 1,
    "explanation": "app.get maps GET requests on the given path to one or more handler functions.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "What does app.all(\"/secret\", fn) do?",
    "options": [
      "Matches only ALL aggregate requests",
      "Matches only authenticated users",
      "Registers a fallback 404 handler",
      "Matches every HTTP method on /secret"
    ],
    "correctIndex": 3,
    "explanation": "app.all applies a handler to all HTTP verbs for a path, which is useful for shared guards or middleware on a route.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "What does app.route(\"/book\") provide?",
    "options": [
      "A new sub-application",
      "A static file directory",
      "A chainable route object for multiple methods on one path",
      "An error handler factory"
    ],
    "correctIndex": 2,
    "explanation": "app.route returns a single route instance that supports chained methods such as .get() and .post(), reducing duplicate path declarations.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "How does a route path declared with app.get differ from a prefix declared with app.use?",
    "options": [
      "A route path must match the whole path, while app.use matches a leading segment prefix",
      "They behave identically",
      "app.use only handles POST",
      "app.get only handles errors"
    ],
    "correctIndex": 0,
    "explanation": "Route paths are matched against the complete path, whereas app.use treats the path as a mount prefix and strips it from req.url.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "mounting"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "In Express 5, how must a wildcard route be written?",
    "options": [
      "app.get(\"*\", fn)",
      "app.get(\"**\", fn)",
      "app.get(\"/*splat\", fn)",
      "app.get(\"\", fn)"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 uses path-to-regexp v8, where wildcards must be named, for example /*splat or /{*splat}; the bare * form is no longer valid.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "What does req.params contain in a route handler?",
    "options": [
      "Query string values",
      "Named route parameters captured from the path",
      "Request headers",
      "Parsed cookies"
    ],
    "correctIndex": 1,
    "explanation": "req.params is an object whose keys are the named segments such as :id declared in the matched route path.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "When does an app.param(\"id\", fn) callback run?",
    "options": [
      "Only when no route matches",
      "Only once at application startup",
      "After the response is sent",
      "Before a route handler for a path containing :id, each time the parameter is present"
    ],
    "correctIndex": 3,
    "explanation": "The param callback runs whenever a route matches a path containing that parameter, before the route handlers, allowing validation or loading of data.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "What happens to a value captured in req.params when the URL contains percent-encoding?",
    "options": [
      "It is decoded automatically",
      "It is left percent-encoded",
      "It is converted to a number",
      "It is discarded"
    ],
    "correctIndex": 0,
    "explanation": "Express decodes path parameters automatically, so a segment such as a%20b is available as the string a b in req.params.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Which property gives the parsed query string of a request?",
    "options": [
      "req.query",
      "req.params",
      "req.body",
      "req.headers"
    ],
    "correctIndex": 0,
    "explanation": "req.query contains the parsed query string parameters; Express parses it using the configured query parser.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "In Express 5, what is true of req.query?",
    "options": [
      "It is a writable property that can be replaced",
      "It only exists for POST requests",
      "It is a getter and assignments to it are ignored or throw in strict mode",
      "It returns an array always"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 defines req.query as a getter, so values are parsed on access and code should read from it rather than assign to it.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "What populates req.body in an Express application?",
    "options": [
      "The route path",
      "The query string",
      "The response object",
      "Body parsing middleware such as express.json()"
    ],
    "correctIndex": 3,
    "explanation": "Express does not parse bodies by default; middleware such as express.json and express.urlencoded reads the stream and fills req.body.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "How are keys stored in req.headers?",
    "options": [
      "In original mixed case as sent by the client",
      "In lowercase",
      "In uppercase",
      "As an array of raw header lines"
    ],
    "correctIndex": 1,
    "explanation": "Express exposes request headers as an object with lowercase keys, while req.get can look them up case-insensitively.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Which request method reads a header case-insensitively?",
    "options": [
      "req.header() only",
      "req.headers.get()",
      "req.get()",
      "req.readHeader()"
    ],
    "correctIndex": 2,
    "explanation": "req.get(field), also available as req.header(field), returns the named header regardless of letter case.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Inside a router mounted at /admin, what does req.path return for GET /admin/users?",
    "options": [
      "/admin/users",
      "/users",
      "admin/users",
      "The full absolute URL"
    ],
    "correctIndex": 1,
    "explanation": "req.path reflects the trimmed req.url inside the mounted handler, while req.originalUrl keeps the original /admin/users value.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Which request property contains the mount path of a middleware or router?",
    "options": [
      "req.baseUrl",
      "req.path",
      "req.originalUrl",
      "req.route"
    ],
    "correctIndex": 0,
    "explanation": "req.baseUrl is the path on which a router or middleware was mounted, with the matched route path removed from req.url.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "What is required for req.ip to reflect a client address from an X-Forwarded-For header?",
    "options": [
      "Nothing, it is always used",
      "Adding a cookie parser",
      "Setting json spaces",
      "Enabling the trust proxy setting"
    ],
    "correctIndex": 3,
    "explanation": "Express only trusts proxy headers when the trust proxy setting is configured; otherwise req.ip is the direct socket address.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What Content-Type does res.send(\"hello\") set by default?",
    "options": [
      "application/json",
      "text/plain",
      "application/octet-stream",
      "text/html"
    ],
    "correctIndex": 3,
    "explanation": "When given a string, res.send defaults to text/html; passing a Buffer or object leads to different content types.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "What does res.json({ ok: true }) do?",
    "options": [
      "Sends a JSON string with application/json content type",
      "Redirects to /ok",
      "Sets a JSON cookie",
      "Parses the request body as JSON"
    ],
    "correctIndex": 0,
    "explanation": "res.json serializes the value with JSON.stringify and sets the Content-Type header to application/json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Which response method sets the HTTP status code before sending?",
    "options": [
      "res.code()",
      "res.status()",
      "res.httpStatus()",
      "res.header()"
    ],
    "correctIndex": 1,
    "explanation": "res.status(code) sets the status code and returns the response object, enabling chains such as res.status(404).send().",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "What status code does res.redirect(\"/login\") use by default?",
    "options": [
      "200",
      "301",
      "302",
      "404"
    ],
    "correctIndex": 2,
    "explanation": "res.redirect defaults to 302 Found; a different status can be supplied as the first argument.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "What path requirement applies to res.sendFile()?",
    "options": [
      "It must be a URL path",
      "It must be an absolute path unless the root option is set",
      "It must end in .html",
      "It must be inside public/"
    ],
    "correctIndex": 1,
    "explanation": "res.sendFile requires an absolute path or the root option to resolve a relative path, and it streams the file to the client.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "What does res.type(\"json\") do?",
    "options": [
      "Parses JSON from the request",
      "Sends a JSONP response",
      "Changes the response status",
      "Sets Content-Type to application/json"
    ],
    "correctIndex": 3,
    "explanation": "res.type sets the Content-Type header using a MIME type or extension, so json maps to application/json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "What does res.end() do?",
    "options": [
      "Closes the HTTP server",
      "Terminates the middleware chain with an error",
      "Ends the response process, optionally with a small body",
      "Flushes request headers only"
    ],
    "correctIndex": 2,
    "explanation": "res.end is the low-level Node response method used to finish the response; most handlers prefer res.send or res.json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "What does express.Router() create?",
    "options": [
      "A mini application with its own middleware and routes",
      "A standalone HTTP server",
      "A body parser",
      "A template engine"
    ],
    "correctIndex": 0,
    "explanation": "A Router is an isolated stack of middleware and routes that can be mounted into an app or another router.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "How is a path passed to router.use interpreted?",
    "options": [
      "As a full route that must match the entire URL",
      "As a regular expression only",
      "As a mount prefix relative to where the router is mounted",
      "As a response header filter"
    ],
    "correctIndex": 2,
    "explanation": "router.use paths are relative to the router mount point and act as prefixes for all methods.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Why create a router with express.Router({ mergeParams: true })?",
    "options": [
      "To disable middleware in the child router",
      "To share the parent router params with the child router",
      "To merge multiple request bodies",
      "To enable CORS automatically"
    ],
    "correctIndex": 1,
    "explanation": "By default a nested router cannot see params of its parent; mergeParams copies those values into the child req.params.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "What does router.param(\"id\", fn) affect?",
    "options": [
      "All applications in the process",
      "Only static file requests",
      "Only error responses",
      "Only routes defined on that router containing :id"
    ],
    "correctIndex": 3,
    "explanation": "Param callbacks are scoped to the router on which they are registered, unlike app.param which applies to the whole application.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "What does app.use(\"/api\", router) accomplish?",
    "options": [
      "Mounts the router so its routes are reachable under /api",
      "Deletes the router",
      "Converts the router to middleware that only handles errors",
      "Sends all requests to /api"
    ],
    "correctIndex": 0,
    "explanation": "Mounting a router at /api makes its paths relative to that prefix and sets req.baseUrl to /api inside the router.",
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
    "question": "What happens when a handler calls next(new Error(\"boom\"))?",
    "options": [
      "Express skips to error-handling middleware",
      "The next regular middleware runs",
      "The request is retried",
      "The server crashes"
    ],
    "correctIndex": 0,
    "explanation": "Passing any value other than \"route\" to next puts the stack in error mode and searches for four-argument error middleware.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Where should error-handling middleware be registered?",
    "options": [
      "Before all routes",
      "Inside the first route only",
      "After all routes and other middleware",
      "In a separate Express application"
    ],
    "correctIndex": 2,
    "explanation": "Error middleware must be placed after the routes it protects, otherwise errors from those routes cannot reach it.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "How does Express 5 handle an async handler that rejects?",
    "options": [
      "It ignores the rejection",
      "It always sends a 200 response",
      "It requires a try/catch in every handler by design",
      "It forwards the rejection to the error handling chain automatically"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 detects rejected promises returned by handlers and passes the error to next, so explicit try/catch is no longer required.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "What does the built-in Express error handler send when no custom error middleware handles an error?",
    "options": [
      "A 404 page",
      "A 500 response, with a stack trace only in development",
      "An empty 200 response",
      "A redirect to /error"
    ],
    "correctIndex": 1,
    "explanation": "The default final handler uses status 500 and writes the stack in development mode while hiding it in production.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Which status does Express produce when no route answers a request and no catch-all handler exists?",
    "options": [
      "200",
      "302",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "The final handler responds with 404 Not Found when no middleware or route has sent a response.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "What does app.use(express.static(\"public\")) do?",
    "options": [
      "Parses JSON bodies",
      "Serves files from the public directory",
      "Renders templates from public",
      "Sets the port to public"
    ],
    "correctIndex": 1,
    "explanation": "express.static serves static assets from the named directory and lets requests such as /style.css map to files on disk.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "What is the default behavior of express.static for a request to a directory?",
    "options": [
      "It tries to serve the directory index.html when the index option is enabled",
      "It always returns 403",
      "It streams a directory listing",
      "It redirects to the application root"
    ],
    "correctIndex": 0,
    "explanation": "By default the index option is index.html, so directory requests try that file; it can be disabled or changed via options.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Which Content-Type does express.json() parse by default?",
    "options": [
      "text/plain",
      "multipart/form-data",
      "application/x-www-form-urlencoded",
      "application/json"
    ],
    "correctIndex": 3,
    "explanation": "express.json only parses bodies whose Content-Type matches application/json; other types are left for other parsers or req.body stays undefined.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "What does the json spaces application setting control?",
    "options": [
      "The number of JSON parse retries",
      "The maximum body size",
      "The JSON response status code",
      "Indentation of JSON produced by res.json"
    ],
    "correctIndex": 3,
    "explanation": "When set to a number, json spaces pretty-prints JSON responses by indenting nested values with that many spaces.",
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
    "question": "What is the difference between extended true and false for express.urlencoded?",
    "options": [
      "Extended true uses qs and supports nested objects; false uses the querystring library and flat values",
      "There is no difference",
      "False disables body parsing entirely",
      "True only accepts JSON payloads"
    ],
    "correctIndex": 0,
    "explanation": "The extended option selects the qs library for rich nested object syntax, while false uses Node querystring parsing with plain string values.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "What does this code do?\n\n```\nconst express = require(\"express\");\nconst app = express();\napp.listen(3000);\n```",
    "options": [
      "Creates but does not start a server",
      "Starts an HTTP server listening on port 3000",
      "Mounts a router at /3000",
      "Sends a response to every request"
    ],
    "correctIndex": 1,
    "explanation": "app.listen creates and returns an http.Server bound to port 3000, ready to handle incoming requests.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "What header is missing from responses with this setup?\n\n```\nconst app = express();\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "Disabling the x-powered-by setting removes the X-Powered-By header that Express normally adds.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "security"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "What does req.ip return for a request with X-Forwarded-For when this is set?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "The direct socket address always",
      "The client address from the trusted proxy header",
      "An empty string",
      "The server port"
    ],
    "correctIndex": 1,
    "explanation": "Trusting one proxy hop makes Express read X-Forwarded-For and report the forwarded client address in req.ip.",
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
    "question": "Which handler responds to GET /user?\n\n```\napp.get(\"/user\", (req, res) => res.send(\"get\"));\napp.post(\"/user\", (req, res) => res.send(\"post\"));\n```",
    "options": [
      "The post handler",
      "Both handlers in order",
      "Neither, a 404 is sent",
      "The get handler"
    ],
    "correctIndex": 3,
    "explanation": "The request method selects the matching route, so GET hits the app.get handler and the body is \"get\".",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "What is the response to DELETE /secret?\n\n```\napp.all(\"/secret\", (req, res) => {\n  res.send(\"locked\");\n});\n```",
    "options": [
      "404 Not Found",
      "405 Method Not Allowed",
      "200 with body locked",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "app.all matches every HTTP method on the path, so DELETE is handled and receives the body locked with status 200.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "What does GET /book receive?\n\n```\napp.route(\"/book\")\n  .get((req, res) => res.send(\"read\"))\n  .post((req, res) => res.send(\"write\"));\n```",
    "options": [
      "read",
      "write",
      "404",
      "An empty response"
    ],
    "correctIndex": 0,
    "explanation": "app.route chains handlers for the same path; the GET request is served by the .get handler with body read.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "What is req.params.splat for GET /a/b/c?\n\n```\napp.get(\"/a/*splat\", (req, res) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "b",
      "undefined",
      "b/c",
      "a/b/c"
    ],
    "correctIndex": 2,
    "explanation": "A named Express 5 wildcard captures the remaining path segments, so splat equals b/c for /a/b/c.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "What does GET /user/42 respond with?\n\n```\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id);\n});\n```",
    "options": [
      "undefined",
      "42",
      "/user/42",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "The :id segment captures 42 as a string in req.params, and res.send writes that value to the response.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "What does GET /u/7 respond with?\n\n```\napp.param(\"id\", (req, res, next, val) => {\n  req.num = Number(val);\n  next();\n});\napp.get(\"/u/:id\", (req, res) => res.json(req.num));\n```",
    "options": [
      "\"7\"",
      "null",
      "NaN",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "The param callback runs before the route handler and stores the numeric 7, which res.json serializes as a JSON number.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "What is req.params.id for GET /f/a%20b?\n\n```\napp.get(\"/f/:id\", (req, res) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "a b",
      "a%20b",
      "a+b",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Express decodes path parameters, so the percent-encoded space becomes a literal space in the captured value.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "What is JSON-encoded in the response to GET /s?tag=js&tag=node?\n\n```\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});\n```",
    "options": [
      "[\"js\", \"node\"]",
      "\"js\"",
      "\"js,node\"",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Repeated query keys are parsed into an array, so tag equals [\"js\", \"node\"] and res.json sends that array.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "What is sent for GET /q?page=2?\n\n```\napp.get(\"/q\", (req, res) => {\n  res.send(typeof req.query.page);\n});\n```",
    "options": [
      "number",
      "object",
      "string",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Query string values are strings unless a custom parser converts them, so typeof req.query.page is string.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "What is the response body for GET /h with header X-Token: abc?\n\n```\napp.get(\"/h\", (req, res) => {\n  res.send(req.get(\"x-token\"));\n});\n```",
    "options": [
      "undefined",
      "x-token",
      "The full headers object",
      "abc"
    ],
    "correctIndex": 3,
    "explanation": "req.get is case-insensitive, so the lowercase lookup still finds the X-Token header value abc.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "What does res.send print for GET /admin/users?\n\n```\nconst r = express.Router();\nr.get(\"/users\", (req, res) => res.send(req.originalUrl));\napp.use(\"/admin\", r);\n```",
    "options": [
      "/users",
      "/admin/users",
      "admin",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "req.originalUrl preserves the full URL before the router mount path was stripped from req.url.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "What is req.path for GET /p?x=1?\n\n```\napp.get(\"/p\", (req, res) => {\n  res.send(req.path);\n});\n```",
    "options": [
      "/p?x=1",
      "?x=1",
      "/p",
      "x=1"
    ],
    "correctIndex": 2,
    "explanation": "req.path contains only the path component of the URL and excludes the query string.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "What does this endpoint receive for a request with Cookie: theme=dark?\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});\n```",
    "options": [
      "{}",
      "{\"theme\":\"dark\"}",
      "undefined",
      "\"theme=dark\""
    ],
    "correctIndex": 1,
    "explanation": "cookie-parser parses the Cookie header and populates req.cookies with the theme key set to dark.",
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
    "question": "What status and body does this send?\n\n```\napp.post(\"/item\", (req, res) => {\n  res.status(201).json({ ok: true });\n});\n```",
    "options": [
      "201 with {\"ok\":true}",
      "200 with {\"ok\":true}",
      "404 with empty body",
      "201 with text ok"
    ],
    "correctIndex": 0,
    "explanation": "res.status sets 201 and res.json serializes the object as JSON with the application/json content type.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "What does GET /old receive?\n\n```\napp.get(\"/old\", (req, res) => {\n  res.redirect(301, \"/new\");\n});\n```",
    "options": [
      "302 with Location /new",
      "301 with body /new only",
      "404",
      "301 with Location /new"
    ],
    "correctIndex": 3,
    "explanation": "Supplying 301 as the first argument overrides the default 302, and Location is set to /new.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "What content type is sent here?\n\n```\napp.get(\"/html\", (req, res) => {\n  res.type(\"html\").send(\"<b>hi</b>\");\n});\n```",
    "options": [
      "text/plain",
      "application/json",
      "application/xml",
      "text/html"
    ],
    "correctIndex": 3,
    "explanation": "res.type(\"html\") sets Content-Type to text/html before the string body is sent.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Why does this handler fail?\n\n```\napp.get(\"/file\", (req, res) => {\n  res.sendFile(\"report.pdf\");\n});\n```",
    "options": [
      "An absolute path or root option is required",
      "sendFile only accepts URLs",
      "sendFile cannot serve PDFs",
      "The route method must be post"
    ],
    "correctIndex": 0,
    "explanation": "sendFile requires an absolute path, or a root option against which a relative path is resolved.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "What does the client receive?\n\n```\napp.get(\"/head\", (req, res) => {\n  res.set(\"X-A\", \"1\");\n  res.end();\n});\n```",
    "options": [
      "Body \"X-A: 1\"",
      "Header X-A: 1 with an empty body",
      "A 404 response",
      "A JSON object"
    ],
    "correctIndex": 1,
    "explanation": "res.set writes the header and res.end finishes the response without a body, leaving status 200.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "What is logged when GET / is requested?\n\n```\napp.use((req, res, next) => {\n  console.log(\"before\");\n  next();\n});\napp.get(\"/\", (req, res) => {\n  console.log(\"route\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "route then before",
      "only route",
      "before then route",
      "only before"
    ],
    "correctIndex": 2,
    "explanation": "The app.use middleware is registered first, so it logs before calling next and passing control to the route.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "What is the response to GET /x?\n\n```\napp.use((req, res, next) => {\n  res.send(\"stop\");\n});\napp.get(\"/x\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "route",
      "stop",
      "stop then route",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "The middleware sends a response without calling next, so the chain stops and the route is never reached.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Which requests run the function?\n\n```\napp.use(\"/api\", (req, res, next) => {\n  console.log(\"api\");\n  next();\n});\n```",
    "options": [
      "Only GET /api",
      "Only POST /api",
      "Only requests with JSON bodies",
      "All methods under paths starting with /api"
    ],
    "correctIndex": 3,
    "explanation": "app.use with a path matches every method and any path prefix, so /api/users also triggers the middleware.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "What happens for POST / with body { bad json?\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body));\n```",
    "options": [
      "req.body is the raw string",
      "An empty 200 response",
      "A 400 response via an error handler or default handler",
      "The server restarts"
    ],
    "correctIndex": 2,
    "explanation": "express.json rejects malformed JSON with a SyntaxError carrying status 400, which is forwarded to the error handling chain.",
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
    "question": "What does GET /api/x respond with?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"ok\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "ok",
      "404",
      "Cannot GET /x",
      "A redirect to /api"
    ],
    "correctIndex": 0,
    "explanation": "The router path /x is relative to the /api mount point, so the route matches GET /api/x and sends ok.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "When does the log middleware run?\n\n```\nconst r = express.Router();\nr.use((req, res, next) => {\n  console.log(\"hit\");\n  next();\n});\nr.get(\"/a\", (req, res) => res.send(\"a\"));\napp.use(\"/r\", r);\n```",
    "options": [
      "Only for GET /r/a",
      "Only for errors",
      "For any request under /r, before route handlers",
      "After the response is sent"
    ],
    "correctIndex": 2,
    "explanation": "router.use with no path runs for every request entering the router before its routes, regardless of HTTP method.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Which req.params key is missing in the child handler?\n\n```\nconst r = express.Router();\nr.get(\"/:tab\", (req, res) => res.json(req.params));\napp.use(\"/u/:id\", r);\n```",
    "options": [
      "tab",
      "id",
      "Neither",
      "Both"
    ],
    "correctIndex": 1,
    "explanation": "Without mergeParams, the child router does not inherit the parent :id value, so only tab appears in req.params.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "What does PUT /item receive?\n\n```\nconst r = express.Router();\nr.route(\"/item\")\n  .get((req, res) => res.send(\"get\"))\n  .put((req, res) => res.send(\"put\"));\napp.use(r);\n```",
    "options": [
      "get",
      "404",
      "An error",
      "put"
    ],
    "correctIndex": 3,
    "explanation": "The chained route registers separate handlers per method, so PUT is answered by the put handler.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "What is the response to GET /boom?\n\n```\napp.get(\"/boom\", () => {\n  throw new Error(\"x\");\n});\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});\n```",
    "options": [
      "500 with body x",
      "404",
      "200 with body x",
      "The stack trace in production"
    ],
    "correctIndex": 0,
    "explanation": "The thrown error enters the four-argument error middleware, which sends status 500 with the message as the body.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "How does Express 5 treat this handler?\n\n```\napp.get(\"/async\", async (req, res) => {\n  throw new Error(\"fail\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "The rejection is forwarded to the error middleware",
      "The rejection is ignored and the request hangs",
      "It sends 200 automatically",
      "It requires next(err) to be written manually"
    ],
    "correctIndex": 0,
    "explanation": "Express 5 forwards rejected promises from handlers to the error chain, so the middleware responds with 500 and fail.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Which function runs after next(err)?\n\n```\napp.get(\"/a\", (req, res, next) => next(new Error(\"bad\")));\napp.use((req, res) => res.send(\"normal\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "The normal app.use handler",
      "Both",
      "The four-argument error handler",
      "Neither"
    ],
    "correctIndex": 2,
    "explanation": "next with an error skips ordinary middleware and enters error middleware, which responds with 400 and bad.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "What is returned for GET /missing?\n\n```\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\napp.use((req, res) => res.status(404).send(\"nope\"));\n```",
    "options": [
      "ok",
      "500",
      "302 redirect",
      "404 with body nope"
    ],
    "correctIndex": 3,
    "explanation": "The catch-all middleware placed last handles unmatched paths and explicitly sends a 404 response.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "What does GET /style.css return?\n\n```\napp.use(express.static(\"public\"));\n\n// public/style.css exists\n```",
    "options": [
      "404",
      "The contents of public/style.css",
      "A JSON object",
      "The index.html file"
    ],
    "correctIndex": 1,
    "explanation": "express.static maps the URL path to a file in the public directory and streams that file to the client.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "What is served for GET / when public/index.html exists?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "404",
      "A directory listing",
      "public/index.html",
      "An empty 200 response"
    ],
    "correctIndex": 2,
    "explanation": "The static middleware uses index.html as its default directory index, so the root URL serves that file.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Which Cache-Control directive is set for static files?\n\n```\napp.use(express.static(\"public\", { maxAge: \"1d\" }));\n```",
    "options": [
      "no-cache",
      "max-age=86400",
      "max-age=1",
      "must-revalidate"
    ],
    "correctIndex": 1,
    "explanation": "The maxAge option is converted to seconds, so one day becomes max-age=86400 in the Cache-Control header.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "What is req.body.a for a JSON POST with body {\"a\":1}?\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body.a));\n```",
    "options": [
      "1",
      "undefined",
      "\"1\"",
      "An error"
    ],
    "correctIndex": 0,
    "explanation": "express.json parses the application/json payload and places the object on req.body, so the numeric property a is 1.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "What happens to a POST with Content-Type text/plain?\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body ?? null));\n```",
    "options": [
      "The text is parsed into req.body",
      "A 400 error is always sent",
      "The text is converted to JSON",
      "req.body is not set by this middleware, so null is sent"
    ],
    "correctIndex": 3,
    "explanation": "express.json skips requests whose Content-Type does not match application/json, leaving req.body unset here.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "What does GET /data send?\n\n```\napp.get(\"/data\", (req, res) => {\n  res.json({ a: 1 });\n});\n```",
    "options": [
      "Text a: 1 with text/html",
      "An empty 200 response",
      "A 500 error",
      "JSON body {\"a\":1} with application/json"
    ],
    "correctIndex": 3,
    "explanation": "res.json serializes the object and sets the application/json content type, producing the body {\"a\":1}.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "How is the response body formatted?\n\n```\napp.set(\"json spaces\", 2);\napp.get(\"/x\", (req, res) => res.json({ a: 1 }));\n```",
    "options": [
      "Pretty-printed with two-space indentation",
      "Minified {\"a\":1}",
      "URL-encoded",
      "A plain string"
    ],
    "correctIndex": 0,
    "explanation": "The json spaces setting is passed to JSON.stringify as the indentation argument, so nested JSON is pretty-printed.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "app"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "What is req.body.a.b for POST a[b]=c?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/\", (req, res) => res.send(req.body.a.b));\n```",
    "options": [
      "undefined",
      "c",
      "a[b]",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "With extended true, the qs parser interprets bracket notation and creates the nested object a with property b equal to c.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Which key exists in req.body for POST a[b]=c?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/\", (req, res) => res.json(Object.keys(req.body)));\n```",
    "options": [
      "a",
      "b",
      "a[b]",
      "No keys"
    ],
    "correctIndex": 2,
    "explanation": "With extended false, the querystring parser does not expand brackets, so the literal key a[b] holds the value c.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "What property holds the uploaded file?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/up\", upload.single(\"avatar\"), (req, res) => {\n  res.json({ name: req.file.originalname });\n});\n```",
    "options": [
      "req.files[0]",
      "req.file",
      "req.body.avatar",
      "req.upload"
    ],
    "correctIndex": 1,
    "explanation": "multer single places the one uploaded file on req.file, including originalname and the stored path.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "What is req.files.length for two photos?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/photos\", upload.array(\"photos\", 2), (req, res) => {\n  res.json(req.files.length);\n});\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "multer array collects all files sent under the given field name into req.files, so two uploads give length 2.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "What is required for res.render to find index?\n\n```\napp.set(\"view engine\", \"ejs\");\napp.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Hi\" });\n});\n```",
    "options": [
      "A JSON body parser",
      "A static middleware",
      "An index.ejs file in the views directory",
      "A router named index"
    ],
    "correctIndex": 2,
    "explanation": "res.render resolves the view name under the configured views directory using the selected template engine, here views/index.ejs.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Where is site available in the template?\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.render(\"page\");\n});\n```",
    "options": [
      "In the rendered view as a local variable",
      "Only in req.params",
      "Only in the response header",
      "In the query string"
    ],
    "correctIndex": 0,
    "explanation": "app.locals values are merged into res.locals and exposed to templates rendered by res.render.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Which header does this add to responses?\n\n```\nconst cors = require(\"cors\");\napp.use(cors());\n```",
    "options": [
      "Content-Security-Policy",
      "X-Frame-Options",
      "Access-Control-Allow-Origin: *",
      "Cache-Control: no-store"
    ],
    "correctIndex": 2,
    "explanation": "The cors middleware with default options sets Access-Control-Allow-Origin to the wildcard value.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "What does this middleware add?\n\n```\nconst helmet = require(\"helmet\");\napp.use(helmet());\n```",
    "options": [
      "Request logging",
      "Several security-related HTTP headers",
      "JSON body parsing",
      "Session storage"
    ],
    "correctIndex": 1,
    "explanation": "Helmet sets multiple security headers such as X-Content-Type-Options and X-Frame-Options on responses.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "What does this setup produce for each request?\n\n```\nconst morgan = require(\"morgan\");\napp.use(morgan(\"combined\"));\n```",
    "options": [
      "A combined JSON body",
      "An automatic 404",
      "A compressed response",
      "A formatted access log line"
    ],
    "correctIndex": 3,
    "explanation": "morgan is HTTP request logger middleware, and the combined predefined format writes an Apache-style access log line.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "What does this session middleware provide?\n\n```\nconst session = require(\"express-session\");\napp.use(session({ secret: \"key\", resave: false, saveUninitialized: false }));\napp.get(\"/\", (req, res) => {\n  res.send(typeof req.session);\n});\n```",
    "options": [
      "\"object\"",
      "\"undefined\"",
      "\"string\"",
      "An error"
    ],
    "correctIndex": 0,
    "explanation": "express-session creates a session object on req for each request, so typeof req.session is object.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "middleware"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Where does Express list community middleware such as express-validator for request validation?",
    "options": [
      "Only in the Express 5 core package",
      "On the Express middleware resources page",
      "Inside the body-parser source code",
      "In the app.locals object"
    ],
    "correctIndex": 1,
    "explanation": "The Express middleware page catalogs third-party packages including express-validator, which is not part of the core framework.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "In express-validator, what does body(\"email\").isEmail() create?",
    "options": [
      "A cookie parsing middleware",
      "A route that emails the user",
      "A response header setter",
      "A validation chain that checks the email field on the request body"
    ],
    "correctIndex": 3,
    "explanation": "body() creates a validation chain targeting a body field, and isEmail() adds a validator that the chain runs before the route handler.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Which express-validator function collects the results of all validation chains for a request?",
    "options": [
      "validationResult(req)",
      "req.validate()",
      "res.validate()",
      "app.validator()"
    ],
    "correctIndex": 0,
    "explanation": "validationResult(req) gathers errors produced by the chains that already ran, exposing isEmpty() and array() for handling them.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "What does express-validator sanitizers such as trim() and escape() do?",
    "options": [
      "Delete the field from req.body",
      "Modify the value so downstream handlers receive a cleaned version",
      "Send a 400 response automatically",
      "Encrypt the request body"
    ],
    "correctIndex": 1,
    "explanation": "Sanitizers transform values in place on the request, so the route handler sees the normalized data rather than the raw input.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "What is the purpose of the limit option in express.json({ limit: \"1mb\" })?",
    "options": [
      "Set the response cache size",
      "Reject request bodies larger than the configured size",
      "Cap the number of JSON keys to one",
      "Delay parsing for one megabyte"
    ],
    "correctIndex": 1,
    "explanation": "The limit option controls the maximum accepted payload size; bodies that exceed it cause an error that reaches error-handling middleware.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "What does cookie-parser add to the request object?",
    "options": [
      "req.headers only",
      "res.locals with cookie values",
      "A session store instance",
      "req.cookies with parsed cookie name-value pairs"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser reads the Cookie header and populates req.cookies, and req.signedCookies when a signing secret is configured.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "What is required to read a cookie set with res.cookie(\"theme\", \"dark\", { signed: true })?",
    "options": [
      "express.json() must run first",
      "The cookie must be HTTP-only",
      "A session store must be configured",
      "cookieParser must be initialized with the same secret"
    ],
    "correctIndex": 3,
    "explanation": "Signed cookies are verified with the secret supplied to cookieParser, and their verified values appear in req.signedCookies.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Which cookie option prevents client-side JavaScript from reading a cookie?",
    "options": [
      "secure",
      "httpOnly",
      "sameSite",
      "path"
    ],
    "correctIndex": 1,
    "explanation": "The httpOnly flag tells the browser to withhold the cookie from document.cookie while still sending it with HTTP requests.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Where does express-session keep session data by default?",
    "options": [
      "Inside the session cookie on the client",
      "In memory on the server",
      "In req.query",
      "In res.locals"
    ],
    "correctIndex": 1,
    "explanation": "The default MemoryStore keeps session data in server memory and only sends a session identifier cookie to the browser; it is not suitable for production.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "What does saveUninitialized: false do in express-session?",
    "options": [
      "Prevents any session from being used",
      "Deletes all cookies on every response",
      "Avoids saving sessions that have not been modified",
      "Disables the session secret"
    ],
    "correctIndex": 2,
    "explanation": "With saveUninitialized false, a session is only persisted once it is changed, which reduces storage use and helps with cookie consent rules.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "What does app.set(\"view engine\", \"pug\") require to work when rendering?",
    "options": [
      "A Pug CDN script in the browser",
      "A route named /pug",
      "The express.static middleware only",
      "A Pug package installed and a Pug file in the views directory"
    ],
    "correctIndex": 3,
    "explanation": "Express resolves a template engine by requiring the matching package, then uses it for views with the corresponding extension.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Which setting changes the directory where res.render looks for templates?",
    "options": [
      "app.set(\"view engine\", dir)",
      "app.set(\"views\", dir)",
      "app.use(\"views\", dir)",
      "res.set(\"views\", dir)"
    ],
    "correctIndex": 1,
    "explanation": "The views setting holds the path to the template directory; the view engine setting selects which engine renders files from it.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "What happens when res.render(\"index\") is called with a configured view engine?",
    "options": [
      "A JSON object is returned",
      "The browser is redirected to /index",
      "A file named index with the engines extension is compiled and sent as HTML",
      "A static file is streamed without templating"
    ],
    "correctIndex": 2,
    "explanation": "res.render reads the view, compiles it with the configured engine, merges local variables, and sends the resulting HTML.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "What is the callback signature a template engine module must provide to Express?",
    "options": [
      "(path, options, callback)",
      "(req, res, next)",
      "(err, req, res, next)",
      "(app, path, settings)"
    ],
    "correctIndex": 0,
    "explanation": "Express calls an engine with the template file path, an options object including locals, and a callback that receives the rendered string or an error.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Which method registers a custom engine function for files with a given extension?",
    "options": [
      "app.engine(\"ext\", fn)",
      "app.view(\"ext\", fn)",
      "res.engine(\"ext\", fn)",
      "app.set(\"ext\", fn)"
    ],
    "correctIndex": 0,
    "explanation": "app.engine maps an extension to a render callback, allowing any template engine to be used with res.render.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "How do app.locals and res.locals differ in lifetime?",
    "options": [
      "Both are reset on every request",
      "res.locals persists for the app and app.locals is per request",
      "Neither is visible in templates",
      "app.locals persists for the app and res.locals is scoped to one response"
    ],
    "correctIndex": 3,
    "explanation": "app.locals lives for the application lifetime, while res.locals holds values for a single request and response cycle; both are merged for template rendering.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Which serve-static option sets the Cache-Control max-age value for assets?",
    "options": [
      "etag",
      "dotfiles",
      "maxAge",
      "index"
    ],
    "correctIndex": 2,
    "explanation": "maxAge is expressed in milliseconds and controls the max-age directive in the Cache-Control header for static files.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Why are static middleware registrations usually placed before route handlers?",
    "options": [
      "Static files can only be registered after listen()",
      "Routes cannot send files at all",
      "Earlier middleware can answer the request before later routes run",
      "Later middleware always runs first in Express"
    ],
    "correctIndex": 2,
    "explanation": "Middleware runs in registration order, so a matching static request is served immediately instead of falling through to later handlers.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "middleware"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Which practice is recommended for handling user passwords in an Express authentication flow?",
    "options": [
      "Hash passwords with a dedicated slow hashing function such as bcrypt or scrypt",
      "Store passwords in plain text for easy recovery",
      "Send passwords in query strings",
      "Use MD5 hashes for speed"
    ],
    "correctIndex": 0,
    "explanation": "The Express security guidance recommends strong adaptive hashes for credentials and avoiding fast general-purpose hashes such as MD5.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Which middleware must run before using Passport request methods such as req.login?",
    "options": [
      "express.json()",
      "cookieParser()",
      "passport.initialize()",
      "serve-static()"
    ],
    "correctIndex": 2,
    "explanation": "passport.initialize() sets up Passport on each request; session-based login additionally needs passport.session() after session middleware.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "What does passport.session() rely on to restore the logged-in user?",
    "options": [
      "The query string only",
      "A static file cache",
      "The view engine setting",
      "A session middleware placed before it"
    ],
    "correctIndex": 3,
    "explanation": "passport.session() reads the user identifier from the session created by express-session and deserializes the user onto req.user.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Which header does the cors middleware use to tell browsers that a cross-origin response is allowed?",
    "options": [
      "Content-Security-Policy",
      "X-Frame-Options",
      "Access-Control-Allow-Origin",
      "Set-Cookie"
    ],
    "correctIndex": 2,
    "explanation": "The cors middleware sets Access-Control-Allow-Origin and related CORS headers so browsers can expose the response to the requesting origin.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "What does app.use(cors({ origin: \"https://client.example\" })) do?",
    "options": [
      "Allows every origin with a wildcard",
      "Blocks all cross-origin requests without headers",
      "Allows only the specified origin in the CORS response header",
      "Sets a cookie for the client origin"
    ],
    "correctIndex": 2,
    "explanation": "The origin option configures which origin is echoed in Access-Control-Allow-Origin instead of the permissive default wildcard.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Which security header is set by helmet to stop browsers from sniffing MIME types?",
    "options": [
      "X-Powered-By",
      "Content-Length",
      "Server",
      "X-Content-Type-Options: nosniff"
    ],
    "correctIndex": 3,
    "explanation": "Helmet applies several protective headers, including X-Content-Type-Options with the nosniff value.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "What is the main purpose of express-rate-limit in an Express app?",
    "options": [
      "Reject clients that send too many requests in a time window",
      "Compress responses",
      "Parse cookies",
      "Render templates faster"
    ],
    "correctIndex": 0,
    "explanation": "Rate limiting tracks requests per client and returns an error status, commonly 429, when a configured threshold is exceeded.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Which Express security recommendation concerns dependencies?",
    "options": [
      "Pin no versions and update never",
      "Keep Express and other packages updated to patched versions",
      "Remove all middleware",
      "Disable HTTPS in production"
    ],
    "correctIndex": 1,
    "explanation": "The security best practices stress staying on supported versions and applying patches to avoid known vulnerabilities.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Why should the trust proxy setting be configured carefully?",
    "options": [
      "It changes the template engine",
      "It makes Express trust client-supplied forwarding headers that can be spoofed",
      "It disables all cookies",
      "It stops middleware from running"
    ],
    "correctIndex": 1,
    "explanation": "Trusting proxy headers lets clients influence values such as req.ip and req.secure, so only trusted hops should be counted.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "How does Express 5 treat a rejected promise returned from a route handler?",
    "options": [
      "It forwards the rejection to error-handling middleware",
      "It ignores the rejection",
      "It restarts the handler",
      "It converts the rejection to a 404"
    ],
    "correctIndex": 0,
    "explanation": "Express 5 supports promise-returning handlers and automatically passes rejected promises to next, so explicit try/catch wrappers are unnecessary.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Which error property can the built-in Express error handler use as the response status?",
    "options": [
      "err.code only",
      "err.status or err.statusCode",
      "err.name always",
      "err.stack only"
    ],
    "correctIndex": 1,
    "explanation": "The default handler uses err.status or err.statusCode when they are in a valid range, otherwise it falls back to 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Which pair of response methods can stream a body in multiple chunks?",
    "options": [
      "res.write and res.end",
      "res.json and res.send",
      "res.redirect and res.sendFile",
      "res.status and res.type"
    ],
    "correctIndex": 0,
    "explanation": "res.write sends individual chunks through the same response, and res.end finishes the stream; res.send closes the response in one call.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Which setting tells Express how many proxy hops stand between it and the client?",
    "options": [
      "app.set(\"proxy\", n)",
      "app.enable(\"forwarded\")",
      "res.set(\"X-Forwarded-For\", n)",
      "app.set(\"trust proxy\", n)"
    ],
    "correctIndex": 3,
    "explanation": "The trust proxy setting accepts a number of hops, booleans, or IP lists and controls how forwarded headers are interpreted.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "What performance approach does the Express guide recommend for CPU-bound workloads across cores?",
    "options": [
      "Disable all logging",
      "Use only synchronous middleware",
      "Increase the template cache size to zero",
      "Run one process per core with clustering or a process manager"
    ],
    "correctIndex": 3,
    "explanation": "The performance guide suggests clustering the application to use multiple CPU cores rather than relying on a single Node process.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "What should a graceful shutdown do when a Node HTTP server is no longer needed?",
    "options": [
      "Call process.exit immediately",
      "Close only the logging stream",
      "Stop accepting new connections and let in-flight requests finish before exiting",
      "Redirect all traffic to /health"
    ],
    "correctIndex": 2,
    "explanation": "Graceful shutdown closes the server so new connections stop arriving while existing requests are allowed to complete.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "What does the Express application generator create?",
    "options": [
      "A compiled binary only",
      "A database schema",
      "A starter scaffold with routes, views, and a bin/www launch script",
      "A set of unit tests only"
    ],
    "correctIndex": 2,
    "explanation": "express-generator produces a conventional project skeleton including an app module, router files, views, and a server startup script.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "What does an Express app export allow when it is tested with a library such as supertest?",
    "options": [
      "Only static assets can be tested",
      "The app must always listen on port 3000",
      "Tests cannot inspect response headers",
      "The app can be passed directly as a request handler without starting a listening port"
    ],
    "correctIndex": 3,
    "explanation": "An Express application is a request handling function, so HTTP test clients can supply it directly and manage the server internally.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Which environment variable should be set to production for deployed Express apps?",
    "options": [
      "PORT",
      "NODE_ENV",
      "VIEW_CACHE",
      "EXPRESS_MODE"
    ],
    "correctIndex": 1,
    "explanation": "Setting NODE_ENV to production enables optimizations such as view caching and avoids verbose debugging behavior.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "What is morgan commonly used for in an Express app?",
    "options": [
      "Logging HTTP requests",
      "Rendering templates",
      "Parsing cookies",
      "Compressing responses"
    ],
    "correctIndex": 0,
    "explanation": "morgan is HTTP request logger middleware that records method, URL, status, and timing information for each request.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Which package supplies TypeScript type definitions for Express?",
    "options": [
      "express-types",
      "type-express",
      "@types/express",
      "ts-express-core"
    ],
    "correctIndex": 2,
    "explanation": "The DefinitelyTyped package @types/express provides typings for the JavaScript Express API when the package itself does not ship them.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "What does router.use(\"/users\", fn) do inside an Express router?",
    "options": [
      "Matches only the exact path /users",
      "Sends a redirect to /users",
      "Removes the router from the app",
      "Mounts fn for paths beginning with /users and strips that prefix from req.path"
    ],
    "correctIndex": 3,
    "explanation": "router.use treats the path as a prefix, so the middleware runs for nested paths and req.baseUrl records the matched mount path.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "What type are values read from req.params?",
    "options": [
      "Always numbers",
      "Booleans",
      "Strings, even when the URL segment looks numeric",
      "Objects with a value property"
    ],
    "correctIndex": 2,
    "explanation": "Route parameters are extracted as strings from the URL, so numeric values must be converted explicitly when needed.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Which request property exposes the parsed query string in Express 5?",
    "options": [
      "req.params",
      "req.body",
      "req.cookies",
      "req.query"
    ],
    "correctIndex": 3,
    "explanation": "req.query holds the parsed query parameters; in Express 5 it is a getter and assigning to it does not work.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Which method reads a request header case-insensitively?",
    "options": [
      "req.headers.ACCEPT",
      "req.getHeader(\"Accept\")",
      "res.header(\"Accept\")",
      "req.header(\"Accept\")"
    ],
    "correctIndex": 3,
    "explanation": "req.get and its alias req.header look up headers regardless of capitalization, while direct property access on req.headers is case-sensitive.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "What does res.status(201).json({ id: 7 }) send?",
    "options": [
      "A 200 text response",
      "A 201 response with a JSON body",
      "A 201 redirect to /7",
      "A 404 response with a JSON body"
    ],
    "correctIndex": 1,
    "explanation": "res.status sets the status code and res.json sends a JSON body with the appropriate Content-Type.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "What does app.use(fn) without a path do?",
    "options": [
      "Runs fn only for the root path",
      "Registers an error handler",
      "Runs fn for every request in the application",
      "Creates a static file server"
    ],
    "correctIndex": 2,
    "explanation": "When no path is given, app.use treats the mount path as the root, so the middleware runs for all incoming requests.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "What does app.use(express.static(\"public\")) expose?",
    "options": [
      "Files in public under the site root",
      "Only files named index.html",
      "The source code of app.js",
      "A JSON API of directory listings"
    ],
    "correctIndex": 0,
    "explanation": "The static middleware serves files from the given directory at the root URL path, falling through when no file matches.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Which property does a mounted sub-app expose to describe where it is mounted?",
    "options": [
      "req.path",
      "res.baseUrl",
      "app.parent",
      "app.mountpath"
    ],
    "correctIndex": 3,
    "explanation": "app.mountpath holds the path or paths where a sub-app is mounted, whereas req.baseUrl is set on the request object.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "For a sub-app mounted at /admin, what does req.baseUrl contain inside that sub-app?",
    "options": [
      "The full URL including the query string",
      "Always an empty string",
      "/admin",
      "The port number"
    ],
    "correctIndex": 2,
    "explanation": "req.baseUrl is the matched mount path, while req.path is the remainder of the URL inside the mounted router or app.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "request"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Which object should hold a site-wide value that templates on every page need?",
    "options": [
      "req.query",
      "app.locals",
      "req.body",
      "res.status"
    ],
    "correctIndex": 1,
    "explanation": "app.locals values are merged into the render options for every view, making them ideal for persistent site-wide data.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "What does res.clearCookie(\"theme\") do?",
    "options": [
      "Sends a Set-Cookie header that expires the named cookie",
      "Deletes the cookie from the server store only",
      "Encrypts the cookie value",
      "Sets req.cookies to an empty object"
    ],
    "correctIndex": 0,
    "explanation": "res.clearCookie issues a Set-Cookie header with an expired date so the browser removes the cookie on the client.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Why should express-session be configured with a secret?",
    "options": [
      "To encrypt template files",
      "To sign the session ID cookie and detect tampering",
      "To increase the maximum request size",
      "To enable CORS preflight requests"
    ],
    "correctIndex": 1,
    "explanation": "The secret signs the session cookie so modifications to the session identifier can be detected before the session is loaded.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "security"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "What status does an invalid email receive?\n\n```\nconst { body, validationResult } = require(\"express-validator\");\napp.post(\"/signup\", body(\"email\").isEmail(), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"invalid\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "200 with body ok",
      "404 Not Found",
      "500 Internal Server Error",
      "400 with body invalid"
    ],
    "correctIndex": 3,
    "explanation": "The validation chain marks the request as invalid, validationResult reports an error, and the handler responds with 400.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "What happens for POST /age with JSON body {\"age\":17}?\n\n```\napp.use(express.json());\napp.post(\"/age\", check(\"age\").isInt({ min: 18 }), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(422).json({ ok: false });\n  res.json({ ok: true });\n});\n```",
    "options": [
      "200 with {\"ok\":true}",
      "400 because JSON parsing fails",
      "500 because check is undefined",
      "422 with {\"ok\":false}"
    ],
    "correctIndex": 3,
    "explanation": "The JSON parses correctly, but age 17 fails the minimum check, so the handler returns status 422 with ok false.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "What is req.body.name in the handler?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/name\", body(\"name\").trim().escape(), (req, res) => {\n  res.send(req.body.name);\n});\n```",
    "options": [
      "The trimmed value with HTML characters escaped",
      "The original unmodified value",
      "An empty string",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Sanitizers run as part of the chain and write the cleaned value back to req.body before the handler sends it.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "urlencoded"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "What does GET /c return for a request with Cookie: theme=dark?\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});\n```",
    "options": [
      "{}",
      "An error from cookieParser",
      "The full Cookie header as a string",
      "{\"theme\":\"dark\"}"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser parses the Cookie header into an object keyed by cookie name, so theme maps to dark.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "What does req.signedCookies contain for a valid signed cookie?\n\n```\napp.use(cookieParser(\"secret\"));\napp.get(\"/set\", (req, res) => res.cookie(\"role\", \"admin\", { signed: true }).send(\"set\"));\napp.get(\"/get\", (req, res) => res.json(req.signedCookies));\n```",
    "options": [
      "An empty object because signed cookies are not supported",
      "{\"role\":\"s:admin\"} with the signature prefix",
      "The signing secret",
      "{\"role\":\"admin\"} after visiting /set"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser verifies signed cookies with the secret and exposes the plain verified values in req.signedCookies without the signature prefix.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "What header does res.clearCookie(\"token\") produce?\n\n```\napp.get(\"/logout\", (req, res) => {\n  res.clearCookie(\"token\");\n  res.send(\"bye\");\n});\n```",
    "options": [
      "Set-Cookie with an expired token cookie",
      "Content-Type: application/json",
      "Location: /logout",
      "Cache-Control: no-store only"
    ],
    "correctIndex": 0,
    "explanation": "clearCookie sends a Set-Cookie header with a past expiration date so the client deletes the named cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "What is the body on the third request to /count by the same client?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/count\", (req, res) => {\n  req.session.views = (req.session.views || 0) + 1;\n  res.send(String(req.session.views));\n});\n```",
    "options": [
      "1",
      "3",
      "2",
      "An error because views is undefined"
    ],
    "correctIndex": 1,
    "explanation": "The session persists views between requests from the same client, so the counters read 1, 2, and then 3.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "What changes when saveUninitialized is false here?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\napp.get(\"/plain\", (req, res) => res.send(\"hi\"));\napp.get(\"/set\", (req, res) => { req.session.user = \"a\"; res.send(\"ok\"); });\n```",
    "options": [
      "No session cookie is saved for /plain until the session is modified",
      "Sessions are disabled for /set",
      "Responses from /plain become 500",
      "Cookies are encrypted"
    ],
    "correctIndex": 0,
    "explanation": "Unmodified sessions are not stored, so visiting /plain does not create a persisted session while /set does.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "What does the /out route accomplish?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/out\", (req, res) => {\n  req.session.destroy(() => res.redirect(\"/\"));\n});\n```",
    "options": [
      "Deletes the session data and then redirects",
      "Only deletes the cookie but keeps session data",
      "Creates a new session with the old ID",
      "Throws because destroy needs no callback"
    ],
    "correctIndex": 0,
    "explanation": "req.session.destroy removes the server-side session, and the callback redirects once that work is complete.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "response"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Which file is rendered by GET /?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"./templates\");\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"Hi\" }));\n```",
    "options": [
      "./templates/home.pug",
      "./views/home.pug",
      "./templates/index.html",
      "./public/home.pug"
    ],
    "correctIndex": 0,
    "explanation": "Express joins the configured views directory with the view name and the extension associated with the pug engine.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "What does this engine registration allow?\n\n```\napp.engine(\"tpl\", (file, options, callback) => {\n  callback(null, \"<h1>\" + options.title + \"</h1>\");\n});\napp.set(\"view engine\", \"tpl\");\n```",
    "options": [
      "Only .pug files can be rendered",
      "res.render(\"page\", { title: \"Hi\" }) uses the custom renderer",
      "Static files are compressed",
      "app.listen is called automatically"
    ],
    "correctIndex": 1,
    "explanation": "app.engine maps the tpl extension to the callback, and setting it as the default view engine makes res.render use that callback.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Where is user available in the rendered template?\n\n```\napp.get(\"/dash\", (req, res) => {\n  res.locals.user = \"Ada\";\n  res.render(\"dash\");\n});\n```",
    "options": [
      "Only inside the route handler",
      "In req.query automatically",
      "In app.settings only",
      "As a template variable named user during rendering"
    ],
    "correctIndex": 3,
    "explanation": "res.locals values are merged into the render options, so the template can reference user directly.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Which Cache-Control directive does this static setup send for /app.css?\n\n```\napp.use(express.static(\"public\", { maxAge: 3600000 }));\n```",
    "options": [
      "no-cache",
      "private",
      "must-revalidate",
      "max-age=3600"
    ],
    "correctIndex": 3,
    "explanation": "maxAge is given in milliseconds, so serve-static emits a max-age directive of 3600 seconds.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "What is the response for GET /.env?\n\n```\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\napp.get(\"*\", (req, res) => res.send(\"fallback\"));\n```",
    "options": [
      "The contents of .env",
      "The fallback body",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 1,
    "explanation": "With dotfiles set to ignore, serve-static skips the file and calls next, allowing the later catch-all route to respond.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "security"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "What does this password check do?\n\n```\napp.post(\"/login\", async (req, res) => {\n  const ok = await bcrypt.compare(req.body.password, user.hash);\n  res.send(ok ? \"welcome\" : \"denied\");\n});\n```",
    "options": [
      "Compares a hash with the submitted password and answers accordingly",
      "Stores the password in a cookie",
      "Redirects unconditionally",
      "Hashes the hash again"
    ],
    "correctIndex": 0,
    "explanation": "bcrypt.compare checks the plain password against the stored hash and returns a boolean used to build the response.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "What must be registered before this route for req.user to be populated?\n\n```\napp.get(\"/me\", (req, res) => {\n  res.json({ user: req.user || null });\n});\n```",
    "options": [
      "express.static only",
      "cors() only",
      "helmet() only",
      "express-session and passport.session()"
    ],
    "correctIndex": 3,
    "explanation": "Session middleware creates the session and passport.session() deserializes the user into req.user for later handlers.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Where does a failed local login go?\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", {\n  failureRedirect: \"/login\",\n  successRedirect: \"/dash\"\n}));\n```",
    "options": [
      "/dash",
      "/login",
      "A 500 error page",
      "The same /login handler again"
    ],
    "correctIndex": 1,
    "explanation": "Passport redirects failed authentication attempts to failureRedirect and successful ones to successRedirect.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "What does a browser see from another origin?\n\n```\napp.use(cors({ origin: \"https://client.example\" }));\napp.get(\"/data\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "Access-Control-Allow-Origin set to *",
      "No CORS headers at all",
      "Access-Control-Allow-Origin set to https://client.example",
      "A 403 status for every origin"
    ],
    "correctIndex": 2,
    "explanation": "The configured origin option is emitted in Access-Control-Allow-Origin rather than the wildcard default.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "What does the default cors() middleware send for cross-origin requests?\n\n```\napp.use(cors());\napp.get(\"/api\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "Access-Control-Allow-Origin: *",
      "Access-Control-Allow-Origin: null",
      "A preflight 204 for every request",
      "A Set-Cookie header"
    ],
    "correctIndex": 0,
    "explanation": "With no options, the cors middleware uses the permissive wildcard origin for Access-Control-Allow-Origin.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Which response header is added by this setup?\n\n```\nconst helmet = require(\"helmet\");\napp.use(helmet());\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "X-Powered-By: Express",
      "X-Content-Type-Options: nosniff",
      "Location: /",
      "Transfer-Encoding: chunked only"
    ],
    "correctIndex": 1,
    "explanation": "Helmet sets several security headers including X-Content-Type-Options with nosniff; X-Powered-By is not one of them.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Which header is controlled by this Helmet configuration?\n\n```\napp.use(helmet.contentSecurityPolicy({\n  directives: { defaultSrc: ['self'] }\n}));\n```",
    "options": [
      "Set-Cookie",
      "Allow",
      "Content-Security-Policy",
      "X-Powered-By"
    ],
    "correctIndex": 2,
    "explanation": "The contentSecurityPolicy helper builds the Content-Security-Policy header from the supplied directives.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "What status does the 101st request in 15 minutes receive?\n\n```\nconst limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });\napp.use(\"/api\", limiter);\napp.get(\"/api/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "200 with body ok",
      "403 Forbidden",
      "429 Too Many Requests",
      "404 Not Found"
    ],
    "correctIndex": 2,
    "explanation": "Beyond the configured maximum in the time window, express-rate-limit rejects requests with status 429 by default.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "What does this limiter send after the quota is exhausted?\n\n```\napp.use(rateLimit({\n  windowMs: 60000,\n  max: 5,\n  message: \"slow down\"\n}));\n```",
    "options": [
      "A 429 response with the body slow down",
      "A 200 response with an empty body",
      "A redirect to /",
      "A 500 error"
    ],
    "correctIndex": 0,
    "explanation": "The message option is used as the body of the rejection response, which still uses the 429 status by default.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Which header is absent from this response?\n\n```\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "Disabling the x-powered-by setting removes the X-Powered-By header that Express normally adds.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "app"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "What is req.protocol behind one trusted TLS proxy?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n```",
    "options": [
      "https",
      "http",
      "An empty string",
      "The proxy port"
    ],
    "correctIndex": 0,
    "explanation": "With one trusted proxy hop, Express reads X-Forwarded-Proto and reports the forwarded protocol https.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "What body does GET /boom return?\n\n```\napp.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});\n```",
    "options": [
      "boom with status 500",
      "An HTML stack trace by default",
      "404 Not Found",
      "An empty 200 response"
    ],
    "correctIndex": 0,
    "explanation": "next passes the error to the four-argument handler, which sends the error message with status 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "What happens in Express 5 for GET /fail?\n\n```\napp.get(\"/fail\", async (req, res) => {\n  throw new Error(\"nope\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "The process crashes",
      "A 404 is sent",
      "The error reaches the error handler and the body is nope",
      "The promise rejection is ignored"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 forwards rejected promises and thrown errors in async handlers to error middleware, which responds with nope.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "What status does GET /missing send?\n\n```\napp.get(\"/missing\", (req, res, next) => {\n  const err = new Error(\"missing\");\n  err.status = 404;\n  next(err);\n});\n```",
    "options": [
      "200",
      "500",
      "302",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "The default error handler honors err.status when it is a valid HTTP status, producing a 404 response.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Which property holds the uploaded file?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/avatar\", upload.single(\"avatar\"), (req, res) => {\n  res.send(req.file.filename);\n});\n```",
    "options": [
      "req.files[0]",
      "req.body.avatar",
      "req.upload",
      "req.file"
    ],
    "correctIndex": 3,
    "explanation": "multer single() places the single uploaded file on req.file, while array() and fields() fill req.files.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "What happens for POST /data with body { bad json?\n\n```\napp.use(express.json());\napp.post(\"/data\", (req, res) => res.json(req.body));\napp.use((err, req, res, next) => res.status(400).send(\"bad json\"));\n```",
    "options": [
      "The handler sends an empty object",
      "The error handler sends 400 with bad json",
      "The request reaches a 404",
      "Express retries parsing"
    ],
    "correctIndex": 1,
    "explanation": "Malformed JSON causes express.json to pass a parsing error to error middleware, which responds with 400.",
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
    "question": "What is req.body.a.b for POST a[b]=c?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.json(req.body));\n```",
    "options": [
      "\"c\"",
      "An array with one item",
      "undefined because bracket nesting is not parsed",
      "An error is thrown"
    ],
    "correctIndex": 2,
    "explanation": "With extended false, the querystring library does not parse bracket notation, so the literal key a[b] is used instead of nested objects.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "What is req.body for POST /raw with Content-Type text/plain?\n\n```\napp.use(express.json());\napp.post(\"/raw\", (req, res) => res.json(req.body || null));\n```",
    "options": [
      "The parsed text",
      "An array",
      "null",
      "A 415 response"
    ],
    "correctIndex": 2,
    "explanation": "express.json only parses matching JSON content types, so a text/plain body is ignored and req.body remains undefined.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "What does GET /user/42 send?\n\n```\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id + 1);\n});\n```",
    "options": [
      "43",
      "421",
      "42",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "req.params.id is the string \"42\", so adding the number 1 concatenates and produces the string \"421\".",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "What is sent for GET /s?tag=js&tag=node?\n\n```\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});\n```",
    "options": [
      "[\"js\",\"node\"]",
      "\"js\"",
      "\"node\"",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Repeated query keys are parsed into an array, so the response is a JSON array with both values.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Which handler runs for GET /admin?\n\n```\napp.get(\"/admin\", (req, res, next) => {\n  next(\"route\");\n  res.send(\"first\");\n});\napp.get(\"/admin\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "second",
      "first",
      "Both",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "next(\"route\") skips the remaining handlers of the current route and moves to the next matching route, which sends second.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "What is req.params.id inside the child router?\n\n```\nconst r = express.Router({ mergeParams: true });\nr.get(\"/:id\", (req, res) => res.send(req.params.id));\napp.use(\"/org/:id\", r);\n```",
    "options": [
      "undefined",
      "The literal string :id",
      "The id captured by the parent mount path",
      "An empty object"
    ],
    "correctIndex": 2,
    "explanation": "mergeParams copies parameters from the parent route into the child router so the id from the mount path is available.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "What does req.ip return without this setting?\n\n```\napp.set(\"trust proxy\", false);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "The forged X-Forwarded-For value",
      "Always 127.0.0.1",
      "The direct remote socket address",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "When proxy trust is disabled, Express ignores forwarded headers and uses the address of the direct connection.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "What is the response body for GET /stream?\n\n```\napp.get(\"/stream\", (req, res) => {\n  res.write(\"a\");\n  res.write(\"b\");\n  res.end(\"c\");\n});\n```",
    "options": [
      "a",
      "abc",
      "ab",
      "An empty body"
    ],
    "correctIndex": 1,
    "explanation": "All writes are appended to the same response stream and res.end finishes it, producing the body abc.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "What does this middleware provide?\n\n```\napp.use(morgan(\"tiny\"));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "A compact HTTP request log line per request",
      "A parsed request body",
      "A signed cookie",
      "A compressed response"
    ],
    "correctIndex": 0,
    "explanation": "The tiny predefined morgan format writes a short log line containing method, URL, status, and response size for each request.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "What does this test need?\n\n```\nconst request = require(\"supertest\");\nconst app = require(\"../app\");\ntest(\"ok\", async () => {\n  const res = await request(app).get(\"/\");\n  expect(res.status).toBe(200);\n});\n```",
    "options": [
      "app must listen on port 3000 first",
      "A browser must be running",
      "The view engine must be Pug",
      "app must export the Express application"
    ],
    "correctIndex": 3,
    "explanation": "supertest accepts an Express app function directly and starts a temporary server internally, so the module should export the app.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Which file does bin/www in a generated app use to start the server?\n\n```\nconst app = require(\"../app\");\nconst server = app.listen(app.get(\"port\"));\n```",
    "options": [
      "Only a static directory",
      "The exported app module and app.listen",
      "The package lock file",
      "A template engine callback"
    ],
    "correctIndex": 1,
    "explanation": "The generated startup script imports the app module and calls app.listen with the configured port to create the HTTP server.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "What does this shutdown handler do?\n\n```\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n});\n```",
    "options": [
      "Exits immediately without waiting",
      "Restarts the server on another port",
      "Stops new connections and exits after existing ones finish",
      "Closes only the database"
    ],
    "correctIndex": 2,
    "explanation": "server.close stops accepting new connections and its callback runs when outstanding requests are done, making the exit graceful.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "What is the goal of this pattern?\n\n```\nconst cluster = require(\"cluster\");\nif (cluster.isMaster) {\n  for (let i = 0; i < 4; i++) cluster.fork();\n} else { require(\"./app\").listen(3000); }\n```",
    "options": [
      "Only the master handles requests",
      "Four worker processes share the listening port",
      "Each request is sent to a different database",
      "The app runs in single user mode"
    ],
    "correctIndex": 1,
    "explanation": "Clustering forks worker processes that share the server port so requests can be handled across multiple CPU cores.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "What does NODE_ENV=production change here?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"./views\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "The route is removed",
      "Views are cached instead of recompiled on each render",
      "Cookies are disabled",
      "Static files are compressed"
    ],
    "correctIndex": 1,
    "explanation": "In production Express caches view templates, so repeated res.render calls reuse the compiled template rather than rereading the file.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "views"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Which import supplies types for this TypeScript handler?\n\n```\nimport type { Request, Response } from \"express\";\nfunction home(req: Request, res: Response) {\n  res.send(req.path);\n}\n```",
    "options": [
      "The Node fs module",
      "The morgan logger",
      "The express package type definitions",
      "The body-parser package"
    ],
    "correctIndex": 2,
    "explanation": "Express type definitions declare Request and Response interfaces, commonly supplied by the @types/express package.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "What does the second render do?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/a\", (req, res) => res.render(\"page\"));\napp.get(\"/b\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "Fails because the view was already used",
      "Redirects to /a",
      "Renders the same template again for a new response",
      "Returns the cached HTML from the first request"
    ],
    "correctIndex": 2,
    "explanation": "Each request gets its own render call; caching stores the compiled template, not the output HTML, so the view is rendered again.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "What is printed in the template for this route?\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.locals.page = \"Home\";\n  res.render(\"index\");\n});\n```",
    "options": [
      "Both site and page as local variables",
      "Only page",
      "Only site",
      "Neither variable"
    ],
    "correctIndex": 0,
    "explanation": "app.locals and res.locals are merged for rendering, so the template sees both the site-wide value and the per-request value.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "What is served for GET / here?\n\n```\napp.use(express.static(\"public\", { index: \"home.html\" }));\n```",
    "options": [
      "public/index.html",
      "public/home.html",
      "A directory listing",
      "404 Not Found"
    ],
    "correctIndex": 1,
    "explanation": "The index option changes the filename used when a request points at a directory, so home.html is served.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "What should replace the TODO to protect this cookie in production?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"sid\", value, { httpOnly: true,\n    secure: true, sameSite: \"strict\" });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "Nothing, these flags already protect the cookie",
      "Remove httpOnly",
      "Set secure to false",
      "Use a wildcard domain"
    ],
    "correctIndex": 0,
    "explanation": "httpOnly blocks script access, secure restricts transport to HTTPS, and sameSite limits cross-site sending of the cookie.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Why might this session cookie not be sent after deployment?\n\n```\napp.set(\"trust proxy\", 1);\napp.use(session({ secret: \"s\", resave: false,\n  saveUninitialized: false,\n  cookie: { secure: true } }));\n```",
    "options": [
      "saveUninitialized false deletes all sessions",
      "The secret must be numeric",
      "resave false prevents saving cookies",
      "secure cookies require an HTTPS request, so proxy trust must be set correctly"
    ],
    "correctIndex": 3,
    "explanation": "A secure cookie is only sent over HTTPS, so Express must correctly recognize the proxied secure connection via the trust proxy setting.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "proxy"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What is an Express sub-app?",
    "options": [
      "An express() instance mounted on another application with app.use",
      "A Router created by express.Router",
      "A second HTTP server bound to the same port",
      "A template engine instance"
    ],
    "correctIndex": 0,
    "explanation": "A sub-app is created with express() and can be mounted with app.use on a parent app. It has its own middleware and routes but shares the parent server.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Which property holds the path where a sub-app is mounted?",
    "options": [
      "req.baseUrl",
      "app.mountpath",
      "app.path",
      "req.originalUrl"
    ],
    "correctIndex": 1,
    "explanation": "app.mountpath contains the mount path of a sub-app, while req.baseUrl on the request gives the matched portion of the URL.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "request"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "When middleware is mounted with app.use(\"/admin\", fn), what happens to req.url inside fn?",
    "options": [
      "It stays the full request URL",
      "It is stripped of the mount path",
      "It becomes an empty string",
      "It is replaced by req.originalUrl"
    ],
    "correctIndex": 1,
    "explanation": "Express removes the matched mount path from req.url inside the mounted callback. The original URL remains available as req.originalUrl.",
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
    "question": "What does app.use(fn) with no path argument do?",
    "options": [
      "Matches only the root path /",
      "Skips all GET requests",
      "Runs fn for every request path",
      "Throws a routing error"
    ],
    "correctIndex": 2,
    "explanation": "When no path is supplied, app.use matches every path and the middleware runs on each request in registration order.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "How does Express 5 handle a rejected promise from an async route handler?",
    "options": [
      "It ignores the rejection",
      "It always sends a 404",
      "It restarts the process",
      "It forwards the error to error-handling middleware"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 detects rejected promises returned by async handlers and passes them to next automatically, so error middleware can respond.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Why is an async handler often wrapped in Express 4?",
    "options": [
      "To catch rejected promises and call next(err)",
      "To change the HTTP method",
      "To enable view caching",
      "To parse JSON bodies"
    ],
    "correctIndex": 0,
    "explanation": "Express 4 does not intercept promise rejections, so a wrapper with try/catch or .catch(next) is needed to forward errors.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "What does calling res.write() repeatedly before res.end() produce?",
    "options": [
      "Only the last chunk",
      "A JSON array of chunks",
      "Chunks streamed to the client, usually with chunked transfer encoding",
      "An automatic 500 error"
    ],
    "correctIndex": 2,
    "explanation": "res.write sends response chunks incrementally and res.end finishes the message. Without Content-Length, Node uses chunked transfer encoding.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "What is the result of piping a readable stream into res in Express?",
    "options": [
      "The whole file is buffered before being sent",
      "Data is sent to the client chunk by chunk as the stream emits it",
      "The response is always empty",
      "Express throws because res is not writable"
    ],
    "correctIndex": 1,
    "explanation": "res is a writable stream, so piping a readable stream into it forwards data incrementally without buffering the entire payload.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What does the trust proxy setting enable?",
    "options": [
      "Express to trust X-Forwarded-* headers from a proxy",
      "Automatic TLS certificates",
      "Response compression",
      "Session encryption"
    ],
    "correctIndex": 0,
    "explanation": "By default Express ignores forwarded headers. Enabling trust proxy lets req.ip, req.protocol and req.secure reflect values from a trusted proxy.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "With trust proxy enabled, which header can determine req.protocol?",
    "options": [
      "Content-Type",
      "Accept-Encoding",
      "Authorization",
      "X-Forwarded-Proto"
    ],
    "correctIndex": 3,
    "explanation": "When a proxy is trusted, Express reads X-Forwarded-Proto to set req.protocol, which is useful when TLS terminates at the proxy.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "How does Express treat X-Forwarded-For by default?",
    "options": [
      "It always trusts the leftmost address",
      "It ignores forwarded headers unless trust proxy is configured",
      "It treats all requests as HTTPS",
      "It rejects the request with 403"
    ],
    "correctIndex": 1,
    "explanation": "Trust proxy is false by default for security, so forwarded headers are ignored until the setting is explicitly enabled.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "What is the main idea behind clustering an Express app?",
    "options": [
      "Using one process for all requests",
      "Serving static files from memory",
      "Running multiple worker processes that share the same port",
      "Removing all middleware"
    ],
    "correctIndex": 2,
    "explanation": "The Node cluster module lets several worker processes handle requests on the same port, using multiple CPU cores for throughput.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "What does PM2 cluster mode do for an Express app?",
    "options": [
      "Runs multiple instances across available CPU cores",
      "Converts routes into static files",
      "Disables the event loop",
      "Sets NODE_ENV to test"
    ],
    "correctIndex": 0,
    "explanation": "PM2 cluster mode launches several instances of the app behind a load balancer, improving throughput on multi-core machines.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What does a graceful shutdown do?",
    "options": [
      "Kills all active requests immediately",
      "Stops accepting new work and lets in-flight requests finish",
      "Restarts the app automatically",
      "Deletes session data"
    ],
    "correctIndex": 1,
    "explanation": "Graceful shutdown stops new traffic, waits for ongoing requests to complete, then closes the server and resources cleanly.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "What does calling server.close() on an Express server do?",
    "options": [
      "Starts a second server",
      "Changes the listening port",
      "Forces all sockets to reset",
      "Stops accepting new connections and closes after existing ones finish"
    ],
    "correctIndex": 3,
    "explanation": "server.close stops new connections and invokes the callback once all existing connections have ended, which supports graceful shutdown.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "app"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "What does express-generator provide?",
    "options": [
      "A production load balancer",
      "A built-in database",
      "A scaffolded Express app skeleton with routes and views",
      "A TypeScript compiler"
    ],
    "correctIndex": 2,
    "explanation": "The generator creates a starter project with app.js, a bin/www launch script, routes and views directories.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Which file in a generated Express app starts the HTTP server?",
    "options": [
      "bin/www",
      "package-lock.json",
      "views/index",
      "routes/users"
    ],
    "correctIndex": 0,
    "explanation": "The generated bin/www script creates the server, sets the port from the environment and calls app.listen.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What is supertest mainly used for with Express?",
    "options": [
      "Compiling templates",
      "Making HTTP requests against an app without starting a listener",
      "Generating routes",
      "Managing sessions in production"
    ],
    "correctIndex": 1,
    "explanation": "Supertest can take an Express app function directly and issue requests in tests, so no separately listening server is required.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Which value can be passed directly to supertest request()?",
    "options": [
      "A path to a view file",
      "A Router only",
      "The Express app function",
      "A database connection string"
    ],
    "correctIndex": 2,
    "explanation": "Supertest accepts an Express application function and internally creates an ephemeral server for each test request.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Why set NODE_ENV=production for a deployed Express app?",
    "options": [
      "It disables all routing",
      "It changes the default port to 443",
      "It installs dependencies",
      "It enables optimizations such as view caching and fewer error details"
    ],
    "correctIndex": 3,
    "explanation": "Express checks the environment to enable production behavior, including template caching and less verbose error output.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "What is a common reason to put Express behind a reverse proxy?",
    "options": [
      "Terminating TLS and forwarding requests to the app",
      "Removing the need for routes",
      "Increasing the number of view engines",
      "Disabling HTTP entirely"
    ],
    "correctIndex": 0,
    "explanation": "A reverse proxy handles TLS, static assets and load balancing, forwarding application requests to Express on an internal port.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "proxy"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "What does the morgan middleware do?",
    "options": [
      "Parses JSON bodies",
      "Serves static files",
      "Logs HTTP requests",
      "Encrypts cookies"
    ],
    "correctIndex": 2,
    "explanation": "Morgan is an HTTP request logger that writes a log line for each request, commonly to stdout.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Which morgan format resembles Apache combined logs?",
    "options": [
      "tiny",
      "combined",
      "dev",
      "short"
    ],
    "correctIndex": 1,
    "explanation": "The combined format produces Apache-style combined log entries with remote address, user, date, request, status and referrer.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "What does the compression middleware add to responses?",
    "options": [
      "gzip or deflate compressed bodies",
      "Extra route parameters",
      "A session cookie",
      "An ETag only"
    ],
    "correctIndex": 0,
    "explanation": "Compression reduces response size with gzip or deflate, improving transfer time at the cost of some CPU work.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "What is cached when view caching is enabled in production?",
    "options": [
      "Rendered HTML for every user",
      "The request body",
      "The database connection",
      "Compiled templates"
    ],
    "correctIndex": 3,
    "explanation": "Express caches compiled view templates rather than the rendered output, so each request still renders with its own locals.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "views"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Which package provides TypeScript declarations for Express?",
    "options": [
      "morgan",
      "@types/express",
      "multer",
      "body-parser"
    ],
    "correctIndex": 1,
    "explanation": "Type definitions for Express are published as @types/express and declare types such as Request, Response and NextFunction.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "How are handler parameters typically typed in Express with TypeScript?",
    "options": [
      "As string values",
      "With any and unknown only",
      "As Request and Response imported from express",
      "With Buffer types"
    ],
    "correctIndex": 2,
    "explanation": "Annotating req as Request and res as Response gives IntelliSense and type checking for Express APIs.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "In what order do Express middleware run?",
    "options": [
      "In the order they are registered",
      "Alphabetically by function name",
      "Reverse order",
      "Randomly"
    ],
    "correctIndex": 0,
    "explanation": "Middleware execute sequentially in registration order, and each one can end the response or call next to continue.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "app"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "What is the signature of an Express error-handling middleware?",
    "options": [
      "(req, res)",
      "(req, res, next)",
      "(err, req, res, next)",
      "(err, req, next)"
    ],
    "correctIndex": 2,
    "explanation": "Error middleware is identified by four parameters: err, req, res and next, in that order.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "A child router mounted at /users/:userId needs the userId parameter from the mount path. How is that enabled?",
    "options": [
      "Pass { mergeParams: true } when creating the router",
      "Call app.use() twice",
      "Assign req.params manually in middleware",
      "It is impossible with routers"
    ],
    "correctIndex": 0,
    "explanation": "mergeParams merges the parent mount-path parameters into the child router req.params (the child wins on name collisions).",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "What does the route pattern /users/:id capture?",
    "options": [
      "Only the query string",
      "The request method",
      "The response status",
      "A path segment stored in req.params.id"
    ],
    "correctIndex": 3,
    "explanation": "Colon-prefixed segments are route parameters; their matched values are available on req.params.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Which method chain sets a status code before sending a body?",
    "options": [
      "res.status(404).send(\"not found\")",
      "res.code(404).send(\"not found\")",
      "res.sendStatus(404, \"not found\")",
      "res.http(404, \"not found\")"
    ],
    "correctIndex": 0,
    "explanation": "res.status sets the HTTP status code and returns res, allowing chained methods such as send or json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Which property holds parsed query string values?",
    "options": [
      "req.body",
      "req.params",
      "req.query",
      "req.headers"
    ],
    "correctIndex": 2,
    "explanation": "req.query exposes the parsed query string parameters from the request URL.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "What does express.json() do?",
    "options": [
      "Parses query strings",
      "Parses JSON request bodies into req.body",
      "Serves static files",
      "Logs requests"
    ],
    "correctIndex": 1,
    "explanation": "The built-in JSON body parser reads a request body with application/json content type and assigns the result to req.body.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Which middleware handles multipart/form-data file uploads?",
    "options": [
      "express.json",
      "express.static",
      "morgan",
      "multer"
    ],
    "correctIndex": 3,
    "explanation": "Express does not parse multipart bodies natively; multer is the commonly used middleware for file uploads.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Where does express-session store session data by default?",
    "options": [
      "In server-side memory keyed by a cookie id",
      "Only in the browser localStorage",
      "In the view template",
      "In the response headers"
    ],
    "correctIndex": 0,
    "explanation": "The default MemoryStore keeps session data on the server and sends only a session id cookie to the client. Production apps should use a persistent store.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Which header is set by the cors middleware to allow cross-origin access?",
    "options": [
      "Content-Encoding",
      "Cache-Control",
      "Access-Control-Allow-Origin",
      "X-Frame-Options"
    ],
    "correctIndex": 2,
    "explanation": "CORS middleware sets Access-Control-Allow-Origin and related headers so browsers permit cross-origin requests.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "What is the main purpose of helmet?",
    "options": [
      "Parsing form bodies",
      "Setting security-related HTTP response headers",
      "Caching templates",
      "Routing requests"
    ],
    "correctIndex": 1,
    "explanation": "Helmet sets headers such as X-Content-Type-Options and Strict-Transport-Security to reduce common web vulnerabilities.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "What does express.static(\"public\") do?",
    "options": [
      "Serves files from the public directory",
      "Renders public templates",
      "Parses JSON bodies",
      "Enables HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "The built-in static middleware serves files from the given directory and handles index files and caching headers.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "What does res.render(\"index\") do?",
    "options": [
      "Redirects to /index",
      "Serves index.html statically",
      "Parses the request body",
      "Renders a view template and sends the resulting HTML"
    ],
    "correctIndex": 3,
    "explanation": "res.render compiles the named template with the configured engine and sends the rendered HTML response.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "What does the httpOnly flag on a cookie prevent?",
    "options": [
      "Sending the cookie over HTTPS",
      "Client-side JavaScript from reading the cookie",
      "The server from setting the cookie",
      "The cookie from expiring"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly limits the cookie to HTTP requests, reducing the impact of cross-site scripting attacks.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "What problem does rate limiting mainly address?",
    "options": [
      "Slow template rendering",
      "Missing CORS headers",
      "Abusive or excessive requests from a client",
      "Unparsed request bodies"
    ],
    "correctIndex": 2,
    "explanation": "Rate limiting caps how many requests a client may make in a window, helping defend against brute force and denial of service.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "What does authentication verify?",
    "options": [
      "The identity of a user or client",
      "The syntax of a request body",
      "The presence of a view engine",
      "The response status code"
    ],
    "correctIndex": 0,
    "explanation": "Authentication establishes who is making the request, while authorization decides what that identity may do.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "In Passport, what does a strategy do?",
    "options": [
      "Renders views",
      "Serves static files",
      "Compresses responses",
      "Authenticates requests using a specific mechanism"
    ],
    "correctIndex": 3,
    "explanation": "Passport strategies such as LocalStrategy or OAuth implement a particular way of verifying credentials.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Which function must a custom Express template engine export?",
    "options": [
      "render",
      "compile",
      "__express",
      "engine"
    ],
    "correctIndex": 2,
    "explanation": "Express looks for an exported __express(path, options, callback) function when loading a custom template engine.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "How do app.locals and res.locals differ?",
    "options": [
      "They are identical aliases",
      "app.locals persist app-wide while res.locals are per request",
      "res.locals persist app-wide while app.locals are per request",
      "Neither is visible in views"
    ],
    "correctIndex": 1,
    "explanation": "app.locals hold values for the application lifetime; res.locals are scoped to a single response. Both are available to templates.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "What does req.baseUrl represent?",
    "options": [
      "The path on which a router or sub-app was mounted",
      "The query string",
      "The response status",
      "The remote IP address"
    ],
    "correctIndex": 0,
    "explanation": "req.baseUrl is the matched mount path, while req.path contains the remaining path within the mounted router.",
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
    "question": "Which method configures an application setting such as view engine?",
    "options": [
      "app.param()",
      "app.locals()",
      "app.use()",
      "app.set()"
    ],
    "correctIndex": 3,
    "explanation": "app.set assigns application settings; app.enable and app.disable are shortcuts for boolean settings.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "What does app.param(\"id\", fn) do?",
    "options": [
      "Deletes the id parameter",
      "Sets a default response status",
      "Runs fn when a route contains the named parameter id",
      "Creates a new router"
    ],
    "correctIndex": 2,
    "explanation": "app.param registers callback logic for named route parameters, running before the matching route handler.",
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
    "question": "What is a benefit of ETags for static assets?",
    "options": [
      "They compress responses automatically",
      "They let browsers revalidate cached files with conditional requests",
      "They rename files",
      "They disable caching entirely"
    ],
    "correctIndex": 1,
    "explanation": "serve-static generates ETags so clients can send If-None-Match and receive 304 responses when the file is unchanged.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Which statement is true?\n\n```\nconst admin = express();\nadmin.get(\"/users\", (req, res) => res.send(\"admin\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "GET /admin/users is handled by admin with req.baseUrl \"/admin\"",
      "GET /users is handled by admin",
      "GET /admin/users always returns 404",
      "admin must call listen() separately"
    ],
    "correctIndex": 0,
    "explanation": "Mounting the sub-app at /admin makes its /users route reachable at /admin/users and sets req.baseUrl to /admin.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "What is sent for GET /admin/panel?\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(admin.mountpath));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "/admin/panel",
      "/panel",
      "/admin",
      "An empty string"
    ],
    "correctIndex": 2,
    "explanation": "app.mountpath is the path where the sub-app was mounted, so it is /admin regardless of the inner route.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "What is logged for GET /api/items?\n\n```\napp.use(\"/api\", (req, res, next) => {\n  console.log(req.url);\n  next();\n});\n```",
    "options": [
      "/api/items",
      "/items",
      "undefined",
      "/api"
    ],
    "correctIndex": 1,
    "explanation": "Inside a mounted callback the mount path is removed from req.url, leaving /items.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "request"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "What is sent for GET /secret?\n\n```\napp.use((req, res) => res.send(\"first\"));\napp.get(\"/secret\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "route",
      "404 Not Found",
      "500 Internal Server Error",
      "first"
    ],
    "correctIndex": 3,
    "explanation": "The app.use middleware is registered first and never calls next, so it ends the response before the route runs.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "What happens when this route rejects?\n\n```\napp.get(\"/x\", async (req, res) => {\n  throw new Error(\"boom\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "The process crashes with an unhandled rejection",
      "A 404 is returned",
      "The error middleware sends 500 with boom",
      "The response hangs forever"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 forwards the rejected promise to error middleware, which sends the error message with status 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Which wrapper is needed in Express 4?\n\n```\napp.get(\"/x\", wrap(async (req, res) => {\n  await Promise.reject(new Error(\"boom\"));\n}));\n```",
    "options": [
      "A wrapper that catches rejections and calls next(err)",
      "A wrapper that ignores the promise",
      "A wrapper that sets view cache",
      "No wrapper is needed"
    ],
    "correctIndex": 0,
    "explanation": "Express 4 does not handle promise rejections, so the wrapper must catch them and pass the error to next.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "What body does this route send?\n\n```\napp.get(\"/stream\", (req, res) => {\n  res.write(\"a\");\n  res.write(\"b\");\n  res.end();\n});\n```",
    "options": [
      "a only",
      "ab",
      "b only",
      "An empty body"
    ],
    "correctIndex": 1,
    "explanation": "Each res.write appends a chunk and res.end completes the response, so the client receives ab.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "How is the response delivered?\n\n```\napp.get(\"/file\", (req, res) => {\n  fs.createReadStream(\"big.txt\").pipe(res);\n});\n```",
    "options": [
      "The whole file is buffered first",
      "Only the first chunk is sent",
      "Express throws a TypeError",
      "Chunks are sent as the stream reads them"
    ],
    "correctIndex": 3,
    "explanation": "Piping a readable stream into res writes each chunk to the response as it arrives.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "What does req.ip return?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n// X-Forwarded-For: 203.0.113.9\n```",
    "options": [
      "203.0.113.9",
      "The proxy socket address",
      "An empty string",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Trusting one proxy hop makes Express use X-Forwarded-For, so req.ip is the forwarded client address.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "What is req.protocol?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n// X-Forwarded-Proto: https\n```",
    "options": [
      "http",
      "ws",
      "https",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "With a trusted proxy, Express reads X-Forwarded-Proto to set req.protocol to https.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Which command runs four Express instances?\n\n```\n// app.js exports the Express app\npm2 start app.js -i 4\n```",
    "options": [
      "node app.js -i 4",
      "pm2 start app.js -i 4",
      "pm2 start app.js --workers 4",
      "npm cluster app.js 4"
    ],
    "correctIndex": 1,
    "explanation": "The -i flag tells PM2 how many instances to launch, distributing requests across them.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "What does this handler do?\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => server.close());\n```",
    "options": [
      "Immediately kills active requests",
      "Restarts the server on another port",
      "Deletes all sessions",
      "Stops new connections and closes after active ones finish"
    ],
    "correctIndex": 3,
    "explanation": "server.close stops accepting new connections and waits for existing ones before closing, which allows a graceful shutdown.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "app"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Which change reports draining during shutdown?\n\n```\nlet ready = true;\napp.get(\"/health\", (req, res) =>\n  res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));\n```",
    "options": [
      "Set ready to false before closing the server",
      "Keep returning 200 always",
      "Remove the health route",
      "Call process.exit immediately"
    ],
    "correctIndex": 0,
    "explanation": "Flipping ready to false makes the health endpoint return 503 so load balancers stop sending new traffic.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Which files does the generator create?\n\n```\n// express myapp\n// cd myapp && npm install\n```",
    "options": [
      "Only index.js and package.json",
      "app.js, bin/www, routes/ and views/",
      "Only a Dockerfile",
      "A database schema and routes only"
    ],
    "correctIndex": 1,
    "explanation": "The generated skeleton includes app.js, a bin/www launcher, routes and views directories.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Which command uses EJS templates?\n\n```\nexpress --view=ejs myapp\n```",
    "options": [
      "express myapp ejs",
      "express -ejs myapp",
      "express --view=ejs myapp",
      "express --engine=ejs myapp"
    ],
    "correctIndex": 2,
    "explanation": "The --view option selects the template engine used by the generated application.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Which line issues the request?\n\n```\nconst request = require(\"supertest\");\nrequest(app).get(\"/\").expect(200, done);\n```",
    "options": [
      "request(app).get(\"/\")",
      "app.listen(3000)",
      "http.createServer(app)",
      "express.Router()"
    ],
    "correctIndex": 0,
    "explanation": "Supertest takes the app function and builds a request for the given path and method.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "What does this assertion check?\n\n```\nrequest(app).post(\"/echo\").send({ a: 1 })\n  .expect(200)\n  .expect({ a: 1 }, done);\n```",
    "options": [
      "Only the status code",
      "Only the Content-Type header",
      "That the route is missing",
      "Status 200 and a JSON body of { a: 1 }"
    ],
    "correctIndex": 3,
    "explanation": "The first expect checks the status, and the second compares the parsed response body to the given object.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "json"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "How should this app be started in production?\n\n```\n// app.js reads process.env.PORT\napp.listen(process.env.PORT || 3000);\n```",
    "options": [
      "node --inspect app.js",
      "NODE_ENV=production node app.js",
      "npm install production",
      "NODE_ENV=test node app.js"
    ],
    "correctIndex": 1,
    "explanation": "Setting NODE_ENV to production enables Express optimizations such as template caching and less verbose errors.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "What does this setting provide behind Nginx?\n\n```\napp.set(\"trust proxy\", 1);\napp.listen(3000);\n```",
    "options": [
      "It disables the proxy",
      "It changes the port to 80",
      "It lets Express honor the forwarded client address",
      "It compresses responses"
    ],
    "correctIndex": 2,
    "explanation": "Trust proxy lets request properties reflect the original client information forwarded by the reverse proxy.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "proxy"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Which format gives Apache-style logs?\n\n```\napp.use(morgan(\"combined\"));\n```",
    "options": [
      "combined",
      "tiny",
      "short",
      "dev"
    ],
    "correctIndex": 0,
    "explanation": "The combined preset logs requests in the Apache combined log format.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Where does morgan write by default?\n\n```\napp.use(morgan(\"tiny\"));\n```",
    "options": [
      "The response body",
      "A file named access.log",
      "stderr",
      "stdout"
    ],
    "correctIndex": 3,
    "explanation": "Morgan defaults to process.stdout, though a custom stream can be supplied.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "What does this middleware do?\n\n```\napp.use(compression());\napp.get(\"/data\", (req, res) => res.json(bigObject));\n```",
    "options": [
      "Encrypts the response",
      "Compresses the response body",
      "Caches the route result",
      "Limits the request size"
    ],
    "correctIndex": 1,
    "explanation": "Compression gzips response bodies when the client supports it, reducing payload size.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Which line caches compiled templates?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"view cache\", true);\n```",
    "options": [
      "app.set(\"etag\", false)",
      "app.use(express.static(\"views\"))",
      "app.set(\"view cache\", true)",
      "app.disable(\"view cache\")"
    ],
    "correctIndex": 2,
    "explanation": "Enabling view cache stores compiled templates so they are not recompiled on every request.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "views"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Which import types the handler below?\n\n```\nimport { Request, Response } from \"express\";\napp.get(\"/\", (req: Request, res: Response) => {\n  res.send(\"ok\");\n});\n```",
    "options": [
      "Request and Response from express",
      "fs and path",
      "string and number",
      "any and void"
    ],
    "correctIndex": 0,
    "explanation": "Express type declarations provide Request and Response interfaces for typed route handlers.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Which package installs type definitions?\\nnpm install --save-dev @types/express",
    "options": [
      "express-types",
      "typescript-express",
      "@types/express",
      "@express/types"
    ],
    "correctIndex": 2,
    "explanation": "The DefinitelyTyped package @types/express supplies TypeScript declarations for Express.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "What is logged for GET /a?\n\n```\napp.use((req, res, next) => { console.log(\"one\"); next(); });\napp.get(\"/a\", (req, res) => { console.log(\"two\"); res.send(\"ok\"); });\n```",
    "options": [
      "two then one",
      "only two",
      "only one",
      "one then two"
    ],
    "correctIndex": 3,
    "explanation": "Middleware run in registration order, so the logger prints one before the route prints two.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Which handler catches the error?\n\n```\napp.get(\"/bad\", (req, res, next) => next(new Error(\"bad\")));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "The route handler itself",
      "The four-argument middleware",
      "express.static",
      "A template engine"
    ],
    "correctIndex": 1,
    "explanation": "Calling next with an Error skips regular middleware and reaches the four-argument error handler.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "What does GET /api/users return?\n\n```\nconst router = express.Router();\nrouter.get(\"/users\", (req, res) => res.json([]));\napp.use(\"/api\", router);\n```",
    "options": [
      "An empty JSON array",
      "404 Not Found",
      "The string api",
      "A 500 error"
    ],
    "correctIndex": 0,
    "explanation": "The router route is mounted under /api, so GET /api/users runs the handler and returns an empty array.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "What is sent for GET /users/42?\n\n```\napp.get(\"/users/:id\", (req, res) => res.send(req.params.id));\n```",
    "options": [
      ":id",
      "undefined",
      "42",
      "404 Not Found"
    ],
    "correctIndex": 2,
    "explanation": "The :id segment captures 42, which is read from req.params.id.",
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
    "question": "What is sent for GET /search?q=node?\n\n```\napp.get(\"/search\", (req, res) => res.send(req.query.q));\n```",
    "options": [
      "?q=node",
      "node",
      "undefined",
      "A 500 error"
    ],
    "correctIndex": 1,
    "explanation": "req.query.q contains the parsed query string value node.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "What does req.body contain for a JSON post?\n\n```\napp.use(express.json());\napp.post(\"/echo\", (req, res) => res.json(req.body));\n// body: { \"x\": 1 }\n```",
    "options": [
      "An empty object",
      "undefined",
      "A raw string",
      "An object with x equal to 1"
    ],
    "correctIndex": 3,
    "explanation": "express.json parses the JSON body into req.body, so the response echoes the object.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Which middleware parses HTML form posts?\n\n```\napp.use(express.urlencoded({ extended: true }));\n```",
    "options": [
      "express.urlencoded",
      "express.json",
      "express.static",
      "morgan"
    ],
    "correctIndex": 0,
    "explanation": "The urlencoded parser handles application/x-www-form-urlencoded bodies and fills req.body.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Which option accepts one uploaded file named avatar?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/upload\", upload.single(\"avatar\"), (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "upload.none()",
      "upload.array(\"avatar\")",
      "upload.single(\"avatar\")",
      "upload.fields(\"avatar\")"
    ],
    "correctIndex": 2,
    "explanation": "single() accepts exactly one file field and exposes it as req.file.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "What does this middleware add to the request?\n\n```\napp.use(session({ secret: \"s\", resave: false,\n  saveUninitialized: false }));\n```",
    "options": [
      "req.cookies",
      "req.session",
      "req.user",
      "req.body"
    ],
    "correctIndex": 1,
    "explanation": "express-session creates req.session so handlers can read and write per-user session data.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Which header is added by default?\n\n```\napp.use(cors());\n```",
    "options": [
      "Content-Encoding: gzip",
      "X-Powered-By: Express",
      "Set-Cookie: sid",
      "Access-Control-Allow-Origin: *"
    ],
    "correctIndex": 3,
    "explanation": "The cors middleware allows all origins by default by setting Access-Control-Allow-Origin to *.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Which header can helmet set?\n\n```\napp.use(helmet());\n```",
    "options": [
      "X-Content-Type-Options: nosniff",
      "X-Powered-By: Express",
      "Server: nginx",
      "Allow: GET"
    ],
    "correctIndex": 0,
    "explanation": "Helmet sets X-Content-Type-Options to nosniff along with other protective headers.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "What is served for GET /style.css?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "views/style.css",
      "404 Not Found",
      "public/style.css",
      "The root route response"
    ],
    "correctIndex": 2,
    "explanation": "The static middleware maps the URL path to a file in the configured directory.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Which engine renders the view?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "ejs",
      "pug",
      "handlebars",
      "mustache"
    ],
    "correctIndex": 1,
    "explanation": "The view engine setting selects pug for res.render calls without an explicit extension.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Which cookie cannot be read by client JavaScript?\n\n```\nres.cookie(\"sid\", \"abc\", { httpOnly: true });\n```",
    "options": [
      "None",
      "All cookies",
      "Only secure cookies",
      "sid"
    ],
    "correctIndex": 3,
    "explanation": "The httpOnly flag restricts the sid cookie to HTTP requests, hiding it from document.cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "What does this limit?\n\n```\napp.use(rateLimit({ windowMs: 60000, max: 5 }));\n```",
    "options": [
      "Five requests per minute per client",
      "Five requests per second globally",
      "Sixty requests per minute",
      "Only failed logins"
    ],
    "correctIndex": 0,
    "explanation": "windowMs is 60000 milliseconds and max is 5, so each client may send five requests per minute.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "What status does this route send on failure?\n\n```\napp.post(\"/login\", (req, res) => {\n  if (!valid(req.body)) return res.status(401).send(\"no\");\n  res.send(\"yes\");\n});\n```",
    "options": [
      "200 OK",
      "301 Moved",
      "401 Unauthorized",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "Status 401 indicates that authentication is required or failed.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "What does passport.use register?\n\n```\npassport.use(new LocalStrategy(verify));\n```",
    "options": [
      "A view engine",
      "A strategy",
      "A static directory",
      "A request logger"
    ],
    "correctIndex": 1,
    "explanation": "passport.use registers an authentication strategy that verifies credentials for requests.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Which export does a custom engine provide?\n\n```\n// my-engine.js\nexports.__express = function (path, options, cb) {\n  cb(null, \"<h1>ok</h1>\");\n};\n```",
    "options": [
      "render",
      "compile",
      "engine",
      "__express"
    ],
    "correctIndex": 3,
    "explanation": "Express loads custom engines through their exported __express function with a callback signature.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Which variable is visible in the template?\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "site",
      "Nothing",
      "Only built-in locals",
      "Only req"
    ],
    "correctIndex": 0,
    "explanation": "app.locals values are merged into the template locals, so site is available during rendering.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "What is sent for GET /a/b?\n\n```\napp.get(\"/a/b\", (req, res) => res.send(req.path));\n```",
    "options": [
      "/b",
      "a/b",
      "/a/b",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "req.path is the path portion of the request URL without the query string, so it is /a/b.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "What does this line define?\n\n```\napp.set(\"port\", process.env.PORT || 3000);\n```",
    "options": [
      "A route parameter",
      "An application setting named port",
      "A response header",
      "A cookie option"
    ],
    "correctIndex": 1,
    "explanation": "app.set stores a named setting on the application that other code can read with app.get.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "What status is sent?\n\n```\napp.get(\"/missing\", (req, res) => res.status(404).send(\"gone\"));\n```",
    "options": [
      "200",
      "302",
      "500",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "res.status sets the status code to 404 before send writes the body.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "What is sent for GET /err?\n\n```\napp.get(\"/err\", (req, res, next) => next(\"oops\"));\napp.use((err, req, res, next) => res.status(500).send(String(err)));\n```",
    "options": [
      "500 with oops",
      "404 Not Found",
      "200 with oops",
      "An uncaught exception"
    ],
    "correctIndex": 0,
    "explanation": "Passing a value to next invokes error middleware, which sends the string as the 500 response body.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Which header is removed?\n\n```\napp.disable(\"x-powered-by\");\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "Disabling the x-powered-by setting stops Express from adding the X-Powered-By response header.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "app"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "What does this endpoint provide?\n\n```\napp.get(\"/healthz\", (req, res) => res.status(200).send(\"ok\"));\n```",
    "options": [
      "A 404 handler",
      "A liveness response with status 200",
      "A redirect to /",
      "A shutdown signal"
    ],
    "correctIndex": 1,
    "explanation": "A health endpoint returning 200 lets orchestrators know the process is alive and ready to serve traffic.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "How does app.get distinguish reading a setting from registering a route?",
    "options": [
      "One argument reads a setting; a path plus handler registers a GET route",
      "The number of arguments never matters, both register routes",
      "A setting is read only when the handler is a string",
      "app.get always registers a route and settings use app.set only"
    ],
    "correctIndex": 0,
    "explanation": "app.get(name) with a single argument returns an application setting, while app.get(path, handler) registers a GET route. The arity of the call decides which behaviour applies.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "What happens after app.set(\"case sensitive routing\", true)?",
    "options": [
      "All routes are deleted and must be re-registered",
      "Paths /Users and /users are treated as different routes",
      "Query strings become case-sensitive",
      "Only POST routes keep working"
    ],
    "correctIndex": 1,
    "explanation": "Enabling case sensitive routing makes Express compare path segments case-sensitively. By default, routing is case-insensitive, so casing differences in a path are ignored.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "What does next(\"route\") do inside a route handler?",
    "options": [
      "It restarts the whole middleware stack from the first layer",
      "It sends the matched route handler response immediately",
      "It skips the remaining handlers of the current route and continues to the next matching route",
      "It throws an error handled as a 500 response"
    ],
    "correctIndex": 2,
    "explanation": "Passing the string \"route\" to next skips the rest of the current route callbacks for that request. Express then looks for the next matching route instead of the next middleware.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Where does req.hostname come from in a proxied deployment?",
    "options": [
      "Always from the TCP connection peer address",
      "Only from a body field named host",
      "From the request path segment before the first slash",
      "From the Host header, or X-Forwarded-Host when trust proxy honours it"
    ],
    "correctIndex": 3,
    "explanation": "req.hostname is parsed from the Host header. When trust proxy is enabled, Express instead trusts X-Forwarded-Host, so the value reflects the host seen by clients.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "What body does res.sendStatus(200) send?",
    "options": [
      "The plain text reason phrase OK with status 200",
      "An empty body with status 200",
      "A JSON object describing the status",
      "The request path with status 200"
    ],
    "correctIndex": 0,
    "explanation": "sendStatus sets the status code and sends the standard reason phrase as the body, so 200 produces the text OK. It is a shorthand for setting the status and sending that phrase.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Why can a Router be passed directly to app.use(\"/api\", router)?",
    "options": [
      "app.use converts plain objects into routers automatically",
      "A Router is itself a middleware function with the (req, res, next) signature",
      "Routers only work after app.listen is called",
      "app.use registers a separate HTTP server for the router"
    ],
    "correctIndex": 1,
    "explanation": "express.Router() returns a middleware function that internally manages its own route stack. Because it has the middleware signature, app.use can mount it like any other middleware.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "What does the default error handler do differently when NODE_ENV is production?",
    "options": [
      "It returns a 200 status for every error",
      "It disables all error-handling middleware",
      "It omits the stack trace from the HTML error response",
      "It automatically retries the failed handler"
    ],
    "correctIndex": 2,
    "explanation": "The built-in final handler hides the stack trace in production so internals are not leaked to clients. In development it includes the stack to help debugging.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "deployment"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "What goes wrong if the static folder is given as a bare relative name like \"public\"?",
    "options": [
      "It is always resolved relative to the file that calls express.static",
      "Express refuses relative paths entirely",
      "It searches the node_modules folder first",
      "It resolves against process.cwd(), so the working directory must be the project root"
    ],
    "correctIndex": 3,
    "explanation": "express.static resolves a relative root against the current working directory, not the source file location. Applications therefore usually build an absolute path with path.join(__dirname, \"public\") to be launch-directory independent.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "What does a named parameter such as :id capture in /user/:id?",
    "options": [
      "Exactly one path segment, up to the next slash",
      "Everything after /user/ including slashes",
      "The whole query string",
      "Only numeric text, never words"
    ],
    "correctIndex": 0,
    "explanation": "A named route parameter matches a single path segment and stops at the next slash. Capturing the remainder including slashes requires a wildcard pattern instead.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "What does app.set(\"query parser\", \"simple\") change?",
    "options": [
      "It disables route parameters entirely",
      "Query parsing uses the flat querystring module instead of nested qs parsing",
      "It encodes query values before handlers see them",
      "It moves query values into req.params"
    ],
    "correctIndex": 1,
    "explanation": "The simple parser uses Node querystring, producing flat keys. The extended default uses qs, which understands nested bracket syntax such as a[b]=1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Which built-in body parser leaves the body as a Buffer?",
    "options": [
      "express.json()",
      "express.urlencoded()",
      "express.raw()",
      "express.text()"
    ],
    "correctIndex": 2,
    "explanation": "express.raw() collects the body without decoding it and exposes req.body as a Buffer. express.text() instead decodes it into a string.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "What does the strict option of express.json() (its default) reject?",
    "options": [
      "Any JSON body larger than 100kb",
      "JSON sent without a charset",
      "Duplicate keys in a JSON object",
      "Top-level primitives such as 42 or \"text\", allowing only objects and arrays"
    ],
    "correctIndex": 3,
    "explanation": "With strict enabled, the JSON parser only accepts top-level arrays and objects. A bare primitive body is rejected as invalid JSON for this parser.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "What does the parameterLimit option of express.urlencoded() control?",
    "options": [
      "The maximum number of key=value pairs accepted in one body",
      "The length of the longest single value",
      "How many routes may read the body",
      "The maximum size of the uploaded file"
    ],
    "correctIndex": 0,
    "explanation": "parameterLimit caps how many parameters the urlencoded parser will process from a single body. Bodies exceeding it are rejected, limiting abuse through huge form posts.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "What does multer memory storage keep for an uploaded file?",
    "options": [
      "Only the original filename",
      "The file contents in req.file.buffer held in memory",
      "A temporary path on disk",
      "A resized thumbnail image"
    ],
    "correctIndex": 1,
    "explanation": "With memory storage, multer stores the uploaded bytes in req.file.buffer instead of writing them to disk. That suits pipelines that process or forward the file without persisting it.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "In express-validator, what does matchedData(req) return?",
    "options": [
      "Every header sent with the request",
      "The raw unparsed request body",
      "Only the fields covered by validation chains, after sanitizers have run",
      "A list of database records matching the query"
    ],
    "correctIndex": 2,
    "explanation": "matchedData extracts the fields that validation chains actually handled, with sanitizers applied. Unvalidated extra fields from the client are left out.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "request"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "What appears in req.signedCookies when a signed cookie fails verification?",
    "options": [
      "The decoded value as if it were unsigned",
      "The cookie is silently moved into req.cookies",
      "An exception is thrown for the whole request",
      "The key with the value false, marking the signature as invalid"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser verifies signed cookies and reports failures by setting that key to false in req.signedCookies. Handlers can use that to reject tampered cookies.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "What can the views setting contain besides a single directory string?",
    "options": [
      "An array of directories searched in order for the template",
      "A port number for the template server",
      "Only a URL pointing at a CDN",
      "A function that renders templates itself"
    ],
    "correctIndex": 0,
    "explanation": "The views setting accepts an array of folders, and Express searches them in order when resolving a view name. This allows layering theme templates over application templates.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "How does Express find the engine for res.render(\"index\") when no engine was registered for the extension?",
    "options": [
      "It uses a built-in HTML renderer",
      "It requires the module named by the view engine setting and uses its __express export",
      "It downloads the engine at runtime",
      "It treats the template as plain text unchanged"
    ],
    "correctIndex": 1,
    "explanation": "For an unregistered extension, Express loads the package named by the view engine setting, for example pug, and calls its __express function. Registering with app.engine overrides that lookup.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Why set values on res.locals inside middleware registered before the routes?",
    "options": [
      "They are shared with every later request",
      "They are written into a database by Express",
      "They become available to templates rendered later in the same request",
      "They replace the request headers"
    ],
    "correctIndex": 2,
    "explanation": "res.locals is scoped to one response cycle, so middleware can populate values that route handlers and their templates then read during that same request.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "middleware"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "What does the index option of express.static set to false accomplish?",
    "options": [
      "It disables the whole static middleware",
      "It forbids index.html files anywhere",
      "It stops ETag generation",
      "A request for a directory no longer serves an index file and falls through or 403s"
    ],
    "correctIndex": 3,
    "explanation": "By default serve-static serves index.html for directory requests. Setting index to false disables that behaviour so directory requests are not answered with an index file.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Why should a session identifier be regenerated when a user logs in?",
    "options": [
      "To defend against session fixation with a pre-login identifier",
      "To change the database schema automatically",
      "To make cookies larger and harder to steal",
      "To remove the need for a session secret"
    ],
    "correctIndex": 0,
    "explanation": "Regenerating the session id at login prevents an attacker who fixated the earlier anonymous id from reusing it after authentication. The authenticated session gets a fresh identifier.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "What does passport.serializeUser decide?",
    "options": [
      "Which OAuth scopes to request",
      "What minimal value is stored in the session to identify the user later",
      "The password hashing algorithm",
      "Which routes require login"
    ],
    "correctIndex": 1,
    "explanation": "serializeUser chooses the value, commonly the user id, written into the session. On later requests deserializeUser turns that stored value back into a user object.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "When does a session cookie without an explicit maxAge expire?",
    "options": [
      "After exactly 24 hours",
      "When the server restarts",
      "When the browser closes, as a browser-session cookie",
      "Never, HTTP cookies are permanent without maxAge"
    ],
    "correctIndex": 2,
    "explanation": "Without Expires or Max-Age, a cookie is a session cookie kept only while the browser runs. The session store may keep server data longer, but the browser drops the cookie on close.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Why does a credentialed cross-origin request fail with cors origin set to the wildcard?",
    "options": [
      "Browsers ignore CORS for credentialed requests entirely",
      "The cors package refuses to start with a wildcard",
      "Credentialed responses must use JSON bodies",
      "Browsers reject Access-Control-Allow-Origin * together with credentials, so a specific origin must be reflected"
    ],
    "correctIndex": 3,
    "explanation": "For requests with credentials, browsers will not accept a wildcard allow-origin. The server must echo one specific trusted origin and send the credentials allowance header.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "What does helmet frameguard (X-Frame-Options) protect against?",
    "options": [
      "Clickjacking by pages framing this site in an iframe",
      "SQL injection in route handlers",
      "Brute-force login attempts",
      "Slow loris style connection holding"
    ],
    "correctIndex": 0,
    "explanation": "X-Frame-Options tells browsers whether the page may be framed. Denying framing prevents clickjacking attacks that overlay the real page inside an attacker frame.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "What does the standardHeaders option of express-rate-limit add to responses?",
    "options": [
      "A free tier of extra requests",
      "RateLimit headers describing limit, remaining count and reset time",
      "An automatic 200 response after the limit",
      "Session cookies for limited clients"
    ],
    "correctIndex": 1,
    "explanation": "With standardHeaders enabled, the limiter sends RateLimit-Limit, RateLimit-Remaining and RateLimit-Reset headers. Clients can adapt before being throttled instead of only discovering the limit from a 429.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Where is TLS usually terminated for a deployed Express application?",
    "options": [
      "Inside every route handler",
      "By installing certificates in express.json options",
      "At a reverse proxy in front of the app, which forwards plain HTTP to Express",
      "By the view engine before rendering"
    ],
    "correctIndex": 2,
    "explanation": "A reverse proxy such as Nginx or a cloud load balancer commonly terminates TLS and forwards HTTP to Express on a private port. Express then runs normally without managing certificates itself.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "When a sub-app is mounted with app.use(\"/admin\", admin), what happens to parent middleware registered after that mount?",
    "options": [
      "It always runs before the sub-app",
      "It is copied into the sub-app permanently",
      "Express rejects middleware after a sub-app mount",
      "It runs only if the sub-app yields back control by calling next out to the parent"
    ],
    "correctIndex": 3,
    "explanation": "Registration order still governs execution across the mount boundary. Middleware after the mount runs only when the sub-app does not answer and passes the request back out.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Which paths can one app.use call cover by passing an array of mount paths?",
    "options": [
      "Several prefixes at once, such as [\"/a\", \"/b\"], for the same middleware or router",
      "Only paths that contain a URL fragment",
      "Paths in a completely different application",
      "Only the exact root path repeated"
    ],
    "correctIndex": 0,
    "explanation": "app.use accepts an array of paths and mounts the middleware or router at each of them. A path segment boundary still applies, so \"/a\" matches \"/a\" and \"/a/...\" but not \"/ab\".",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "In Express 5, does automatic promise rejection handling also apply to async middleware passed to app.use?",
    "options": [
      "No, async middleware is silently ignored",
      "Yes, rejected async middleware is forwarded to error handlers like route handlers",
      "Only when the middleware is registered with app.get",
      "Only in production mode"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 forwards rejected promises from layers generally, including async middleware registered with app.use. The error then flows to the next error-handling middleware.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "middleware"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "When res.write(chunk) returns false while streaming a large response, what should the sender do?",
    "options": [
      "Immediately call res.end() to flush",
      "Repeat writes faster ignoring the return value",
      "Pause writing until the drain event, respecting backpressure",
      "Convert the stream into a single res.send call"
    ],
    "correctIndex": 2,
    "explanation": "A false return from write signals the internal buffer is above its high-water mark. Waiting for drain avoids buffering the whole payload in memory.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "What predefined subnet names can trust proxy accept as strings?",
    "options": [
      "\"internal\", \"external\" and \"cloud\"",
      "\"local\", \"remote\" and \"global\"",
      "\"private\" and \"public\" only",
      "\"loopback\", \"linklocal\" and \"uniquelocal\""
    ],
    "correctIndex": 3,
    "explanation": "Besides explicit addresses, Express accepts the predefined names loopback, linklocal and uniquelocal for trusted proxy ranges. These cover 127.0.0.0/8, link-local and private address blocks respectively.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "In modern Node, which cluster property tells whether the current process is the primary that forks workers?",
    "options": [
      "cluster.isPrimary (cluster.isMaster is its older alias)",
      "cluster.isWorkerOnly",
      "cluster.isLeader",
      "process.isPrimary"
    ],
    "correctIndex": 0,
    "explanation": "cluster.isPrimary is the current name for the forking process, with isMaster kept as an alias. Workers check the opposite condition and proceed to run the application.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "How should readiness and liveness checks differ while an Express process is shutting down?",
    "options": [
      "Both must fail as soon as any signal arrives",
      "Readiness should fail so load balancers stop sending traffic, while liveness stays healthy until exit",
      "Liveness should fail early and readiness stay healthy",
      "Neither endpoint matters during shutdown"
    ],
    "correctIndex": 1,
    "explanation": "During draining, readiness probes should start failing so no new traffic arrives, while liveness remains up until the process actually exits. Conflating them causes premature restarts or traffic to a dying instance.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "In a generated Express app, where does the entry point bin/www put the listening code?",
    "options": [
      "Inside the view template",
      "In every router file",
      "In bin/www itself, which requires the app and starts the HTTP server",
      "In package.json scripts only"
    ],
    "correctIndex": 2,
    "explanation": "The generator places server bootstrap in bin/www: it requires the app, normalizes the port, creates the HTTP server and calls listen. The app module itself stays listen-free and testable.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Why separate the Express app module from the listen call when using supertest?",
    "options": [
      "supertest requires a database connection first",
      "It makes every test run in production mode",
      "It is needed for view rendering in tests",
      "Tests can bind an ephemeral port through the exported app and avoid port conflicts"
    ],
    "correctIndex": 3,
    "explanation": "An exported app with no listen call lets supertest drive it in-process on an ephemeral port. Fixed ports in tests cause collisions and flaky parallel runs.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Why must a deployed Express app read its port from process.env.PORT?",
    "options": [
      "Hosting platforms assign the port dynamically and expect the app to bind it",
      "Express forbids literal ports above 1024",
      "The PORT variable enables HTTPS automatically",
      "It switches the app to cluster mode"
    ],
    "correctIndex": 0,
    "explanation": "Platforms such as PaaS providers inject a chosen port through PORT and route traffic to it. Hardcoding 3000 means the platform cannot reach the process.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "What does the morgan token :response-time report?",
    "options": [
      "Time since the server started",
      "How long the response took to generate, in milliseconds",
      "The TTL of the session cookie",
      "The rate limit window remaining"
    ],
    "correctIndex": 1,
    "explanation": "The :response-time token measures elapsed handling time for the request. Including it in a custom format string helps spot slow endpoints in logs.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Why do fingerprinted static assets suit very long Cache-Control lifetimes?",
    "options": [
      "Long lifetimes disable ETags automatically",
      "Browsers refuse to cache non-fingerprinted files",
      "A new deploy changes the filename, so cached copies under old names are simply never requested again",
      "Express requires long lifetimes in production"
    ],
    "correctIndex": 2,
    "explanation": "When a content hash is part of the filename, changed content gets a new URL. Old cached copies become unreachable by name, so assets can use immutable long caching safely.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "static-assets"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "For Response<T> in TypeScript Express types, what does the first type argument describe?",
    "options": [
      "The request query shape",
      "The HTTP method union",
      "The route parameter names",
      "The response body type"
    ],
    "correctIndex": 3,
    "explanation": "The generics of Response are ordered ResBody, ReqBody, ReqParams and Query. The first argument therefore types what will be sent through res.json and related methods.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "response"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "What value does app.get(\"env\") return when NODE_ENV is not set?",
    "options": [
      "\"development\"",
      "\"production\"",
      "\"test\"",
      "undefined in all cases"
    ],
    "correctIndex": 0,
    "explanation": "The env setting defaults to the NODE_ENV environment variable, falling back to development. Many behaviours, such as view caching and error stacks, branch on this value.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "How are trailing slashes treated by default in Express routing?",
    "options": [
      "/users/ always returns 404",
      "A trailing slash is ignored unless strict routing is enabled",
      "It redirects permanently to the slash-less path",
      "It is kept as an empty route parameter"
    ],
    "correctIndex": 1,
    "explanation": "Non-strict routing treats /users and /users/ as equivalent. Enabling strict routing makes the trailing slash significant and the two paths distinct.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "What happens to normal (non-error) middleware after next(err) is called?",
    "options": [
      "It runs anyway before the error handler",
      "It is re-run from the first layer",
      "It is skipped until an error-handling middleware matches",
      "It converts back into an error handler automatically"
    ],
    "correctIndex": 2,
    "explanation": "Once an error is in flight, Express skips ordinary layers and looks for four-argument error middleware. Normal middleware resumes only if an error handler calls next() with no error.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "What does req.accepts(\"json\") do?",
    "options": [
      "Parses a JSON request body",
      "Sends a JSON response immediately",
      "Validates the session content type",
      "Checks the Accept header and reports whether JSON is acceptable, returning the matched type or false"
    ],
    "correctIndex": 3,
    "explanation": "req.accepts performs server-driven content negotiation against the Accept header. Handlers can branch between representations based on its result.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "What does res.location(\"/users/7\") do on its own?",
    "options": [
      "Sets the Location header without sending a redirect response",
      "Immediately redirects the client to that path",
      "Stores the path in a cookie",
      "Rewrites the request URL for later middleware"
    ],
    "correctIndex": 0,
    "explanation": "location() only sets the Location header. Combined with a 201 status it is the standard way to point at a newly created resource while still sending a body.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "What does express.Router({ strict: true }) change for routes inside that router?",
    "options": [
      "It merges parent route parameters",
      "Trailing slashes become significant for the router paths",
      "It disables query parsing in the router",
      "It requires an absolute mount path"
    ],
    "correctIndex": 1,
    "explanation": "Router options apply to the routes declared on that router. With strict enabled, /items and /items/ are different paths within the router.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "What happens when error-handling middleware calls next() with no argument?",
    "options": [
      "The process exits with the error",
      "The original error is rethrown to the client",
      "Normal middleware registered after it resumes for this request",
      "Express sends a 500 response automatically"
    ],
    "correctIndex": 2,
    "explanation": "Calling next() without an error clears the error state. Processing then continues with ordinary middleware and routes registered after the error handler.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "With its default fallthrough behaviour, what does express.static do when no file matches?",
    "options": [
      "It sends a 404 response itself",
      "It throws an uncaught exception",
      "It serves the directory listing",
      "It calls next(), letting later middleware or routes handle the request"
    ],
    "correctIndex": 3,
    "explanation": "serve-static falls through by default when the file is absent. That lets an app place static serving before routes yet still let its own 404 handling run for missing files.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "If two app.param callbacks are registered for the same name, in what order do they run?",
    "options": [
      "In registration order, once per request that includes the parameter",
      "In reverse registration order",
      "Only the last registered callback ever runs",
      "Alphabetically by callback function name"
    ],
    "correctIndex": 0,
    "explanation": "Param callbacks for a name execute in the order they were defined, each receiving the captured value. They run when a route containing that parameter matches.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "params",
      "app"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "What happens when the query parser setting is disabled with app.set(\"query parser\", false)?",
    "options": [
      "All query values are merged into req.params",
      "req.query is left as an empty object because parsing is skipped",
      "The server refuses requests with query strings",
      "Query values are parsed from the request body instead"
    ],
    "correctIndex": 1,
    "explanation": "Disabling the query parser stops Express from populating req.query, leaving an empty object. Applications needing raw query handling can then parse req.url themselves.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "What is sent for a POST with body abc handled this way?\n\n```\napp.use(express.raw());\napp.post(\"/raw\", (req, res) => res.send(Buffer.isBuffer(req.body)));\n```",
    "options": [
      "false, because raw bodies stay strings",
      "A 415 error since there is no content type",
      "true, because req.body is a Buffer holding the bytes",
      "The string abc unchanged"
    ],
    "correctIndex": 2,
    "explanation": "express.raw() collects the request stream into a Buffer without decoding. Therefore Buffer.isBuffer(req.body) is true, and the bytes are available for manual parsing.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "What is typeof req.body for a POST whose JSON body is 42 with this setup?\n\n```\napp.use(express.json({ strict: false }));\napp.post(\"/n\", (req, res) => res.send(typeof req.body));\n```",
    "options": [
      "\"string\"",
      "\"object\"",
      "A SyntaxError reaches the error handler",
      "\"number\", because strict false allows top-level primitives"
    ],
    "correctIndex": 3,
    "explanation": "Disabling strict lets the JSON parser accept primitives at the top level. The body 42 is parsed into the number 42, so typeof reports number.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "What does POST user[name]=Ada&tags[]=a&tags[]=b produce here?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body));\n```",
    "options": [
      "{\"user\":{\"name\":\"Ada\"},\"tags\":[\"a\",\"b\"]}",
      "{\"user[name]\":\"Ada\",\"tags[]\":[\"a\",\"b\"]}",
      "{\"user\":\"Ada\",\"tags\":\"a\"} with duplicate keys overwriting earlier values",
      "A parser error sent to error middleware"
    ],
    "correctIndex": 0,
    "explanation": "Extended parsing uses qs, so bracket notation builds nested objects and arrays. The name lands under user.name and the two tag values form an array.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "What can the handler read from an uploaded file with memory storage?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/up\", upload.single(\"doc\"), (req, res) => {\n  res.send(req.file.buffer.length > 0);\n});\n```",
    "options": [
      "Only a temporary disk path for the file",
      "The bytes in req.file.buffer, kept in memory",
      "A URL on the static file server",
      "Nothing until the file is moved manually"
    ],
    "correctIndex": 1,
    "explanation": "Memory storage keeps uploaded bytes in a Buffer exposed as req.file.buffer. The handler checks its length directly without touching the filesystem.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "What is sent for a JSON POST {\"age\":\"41\"} with this chain?\n\n```\napp.use(express.json());\napp.post(\"/age\", body(\"age\").toInt(), (req, res) => {\n  res.json({ value: req.body.age, type: typeof req.body.age });\n});\n```",
    "options": [
      "{\"value\":\"41\",\"type\":\"string\"}",
      "A 400 validation error response",
      "{\"value\":41,\"type\":\"number\"}",
      "The value is deleted from the body"
    ],
    "correctIndex": 2,
    "explanation": "The toInt sanitizer converts the submitted string \"41\" into the number 41 in place. The handler therefore reports a numeric value with typeof number.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "What does GET /c send when the client sends an unsigned cookie theme=dark?\n\n```\napp.use(cookieParser(\"s3cret\"));\napp.get(\"/c\", (req, res) => res.json(req.signedCookies));\n```",
    "options": [
      "{\"theme\":\"dark\"}",
      "{\"theme\":false}",
      "A 500 error from the parser",
      "An empty object, because unsigned cookies are not in signedCookies"
    ],
    "correctIndex": 3,
    "explanation": "signedCookies only contains cookies that were set signed and pass verification. An unsigned cookie appears in req.cookies instead, leaving signedCookies empty.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Which file renders when home exists only in the second views directory?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", [\"./theme\", \"./views\"]);\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "./views/home.pug, after ./theme/home.pug is not found",
      "./theme/home.pug, created automatically",
      "A 500 error because views must be one directory",
      "The first file alphabetically in either directory"
    ],
    "correctIndex": 0,
    "explanation": "With an array of view directories, Express tries each in order. Since home is absent from ./theme, it resolves to ./views/home.pug.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "What does GET / rely on for files with the .hbs extension?\n\n```\napp.engine(\"hbs\", hbsEngine);\napp.set(\"view engine\", \"hbs\");\napp.get(\"/\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "The built-in HTML engine of Express",
      "The custom hbsEngine registered for that extension",
      "A module named page installed from npm",
      "Express refuses unknown extensions"
    ],
    "correctIndex": 1,
    "explanation": "app.engine registers hbsEngine for the hbs extension, and the view engine setting makes it the default. Rendering page therefore looks up page.hbs through that custom engine.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Which title does the template for /a use?\n\n```\napp.locals.title = \"Site\";\napp.get(\"/a\", (req, res) => res.render(\"page\", { title: \"Page A\" }));\napp.get(\"/b\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "\"Site\" for both routes",
      "\"Page A\" for both routes",
      "\"Page A\" for /a, while /b falls back to the app.locals title \"Site\"",
      "An error, since locals and options cannot share a key"
    ],
    "correctIndex": 2,
    "explanation": "Options passed to res.render override app.locals values for that render. Route /b passes no title, so it inherits the app.locals value Site.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "What Cache-Control does this static setup send for /app.css?\n\n```\napp.use(express.static(\"public\", { maxAge: \"7d\", immutable: true }));\n```",
    "options": [
      "no-store",
      "max-age=0, must-revalidate",
      "private, no-cache",
      "public, max-age=604800, immutable"
    ],
    "correctIndex": 3,
    "explanation": "A 7d maxAge becomes 604800 seconds, and immutable marks the response as reusable without revalidation. serve-static combines those into a public immutable cache directive.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "What happens to the session identifier in this login handler?\n\n```\napp.post(\"/login\", (req, res) => {\n  req.session.regenerate(() => {\n    req.session.userId = 7;\n    res.send(\"in\");\n  });\n});\n```",
    "options": [
      "A new session id is issued and the user is stored in the fresh session",
      "The pre-login id is retained intentionally",
      "The session is destroyed without a replacement",
      "The user id is written into a cookie instead"
    ],
    "correctIndex": 0,
    "explanation": "regenerate discards the old session data and id, then the callback stores the user id in the new session. This prevents fixation of the anonymous pre-login identifier.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "What does a client receive when the verify callback calls done(null, false) with no failure redirect configured?\n\n```\npassport.use(new LocalStrategy((u, p, done) => done(null, false)));\napp.post(\"/login\", passport.authenticate(\"local\"));\n```",
    "options": [
      "A redirect to / with a session",
      "401 Unauthorized from the default failure handling",
      "A 500 stack trace response",
      "The request continues with req.user set to false"
    ],
    "correctIndex": 1,
    "explanation": "A false user from a strategy is an authentication failure. Without success or failure redirects, Passport ends the response with 401 Unauthorized.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Does the first GET /count response here set a session cookie?\n\n```\napp.use(session({ secret: \"s\", saveUninitialized: false, resave: false }));\napp.get(\"/count\", (req, res) => {\n  req.session.views = (req.session.views || 0) + 1;\n  res.send(String(req.session.views));\n});\n```",
    "options": [
      "No, saveUninitialized false never sets a cookie",
      "No, a cookie is set only on the second request",
      "Yes, because modifying req.session makes the session initialized and worth saving",
      "Only if the handler also calls res.cookie manually"
    ],
    "correctIndex": 2,
    "explanation": "saveUninitialized false skips brand-new untouched sessions, but assigning req.session.views modifies the session. Express-session therefore persists it and sends the cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "What happens to a preflight for a POST from https://a.example with this CORS setup?\n\n```\napp.use(cors({ origin: \"https://a.example\", methods: [\"GET\"] }));\n```",
    "options": [
      "The preflight allows POST because origin matched",
      "All methods are allowed once the origin matches",
      "The browser sends the POST without a preflight",
      "POST is not in Access-Control-Allow-Methods, so the browser blocks the actual request"
    ],
    "correctIndex": 3,
    "explanation": "The origin matches, but the configured methods list contains only GET. A preflight asking for POST therefore fails and the browser never sends the real request.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "What is missing from responses with this Helmet configuration?\n\n```\napp.use(helmet({ contentSecurityPolicy: false }));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "The Content-Security-Policy header, while other Helmet headers remain",
      "Every security header Helmet sets",
      "Only the X-Powered-By header",
      "Nothing changes, the option is ignored"
    ],
    "correctIndex": 0,
    "explanation": "Disabling the contentSecurityPolicy submodule removes just that header. The remaining default Helmet protections such as nosniff and frameguard still apply.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "With max 2 and skipSuccessfulRequests true, what happens on the third successful GET /ok?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, max: 2, skipSuccessfulRequests: true });\napp.use(limiter);\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "It is rejected with 429 like any third request",
      "It still passes, because successful requests were not counted",
      "It passes only twice more per minute",
      "The limiter resets after the second success"
    ],
    "correctIndex": 1,
    "explanation": "skipSuccessfulRequests excludes responses below the error threshold from the counter. Repeated 200 responses therefore never consume the quota.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "middleware"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "What happens to this cookie when the site is served over plain HTTP in production?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"sid\", \"abc\", { httpOnly: true, secure: true });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "Browsers send it over HTTP and HTTPS alike",
      "Express strips the secure flag automatically",
      "Browsers refuse to send it back over HTTP, so it only travels over HTTPS",
      "The cookie is rejected by the server on the next request"
    ],
    "correctIndex": 2,
    "explanation": "The Secure attribute restricts the cookie to HTTPS transport. Over plain HTTP a conforming browser withholds it, which is why HTTPS termination must be in place.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "cookies"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "What does GET /admin/panel send here?\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(req.user || \"anon\"));\napp.use((req, res, next) => { req.user = \"root\"; next(); });\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"anon\", because sub-apps cannot see parent middleware",
      "A 404, since middleware before a mount is skipped",
      "The mount path \"/admin\"",
      "root, because parent middleware ran before the sub-app handled the request"
    ],
    "correctIndex": 3,
    "explanation": "Middleware registered in the parent before the mount runs first and annotates the request. When the sub-app then handles /panel, req.user from the parent is visible.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "What responds to GET /apix with this mount?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"in\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "No router route, because /api matches only on a segment boundary and the request falls through",
      "The router route \"in\", since /api is a prefix of /apix",
      "A redirect to /api/x",
      "The router with req.url equal to x"
    ],
    "correctIndex": 0,
    "explanation": "Mount paths match whole path segments, not raw string prefixes. /apix belongs to a different segment than /api, so the router is never entered.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "router"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "What status and body does GET /down produce in Express 5?\n\n```\napp.get(\"/down\", async (req, res) => {\n  const err = new Error(\"down\");\n  err.status = 503;\n  throw err;\n});\napp.use((err, req, res, next) => res.status(err.status || 500).send(err.message));\n```",
    "options": [
      "200 with an empty body",
      "503 with the body down",
      "500 with the body down, status ignored",
      "The request hangs until timeout"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 forwards the rejected async handler to the error middleware. It reads err.status 503 and sends that status with the message down.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "What body does the client receive from this streaming handler?\n\n```\napp.get(\"/s\", async (req, res) => {\n  for (const part of [\"a\", \"b\", \"c\"]) {\n    res.write(part);\n    await delay(10);\n  }\n  res.end();\n});\n```",
    "options": [
      "Only c, the final chunk",
      "Nothing until a redirect happens",
      "abc, delivered as successive chunks",
      "A JSON array of the three parts"
    ],
    "correctIndex": 2,
    "explanation": "Each res.write appends to the response stream in call order, and res.end finishes it. The client therefore assembles the concatenated body abc.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "What is req.ip for X-Forwarded-For: 203.0.113.9, 10.0.0.1 with this setting?\n\n```\napp.set(\"trust proxy\", [\"10.0.0.1\"]);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "10.0.0.1, the nearest proxy address",
      "An empty string, because the proxy is trusted",
      "The server own address",
      "203.0.113.9, because 10.0.0.1 is the one trusted hop revealing the client"
    ],
    "correctIndex": 3,
    "explanation": "Trusting only 10.0.0.1 means Express walks the forwarding chain past that trusted hop to the first untrusted address. That yields the original client 203.0.113.9.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "With two cluster workers both calling listen(3000), who accepts an incoming connection?\n\n```\nif (cluster.isPrimary) {\n  cluster.fork();\n  cluster.fork();\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "Whichever worker the operating system hands the shared listening socket to",
      "Always the first forked worker",
      "Only the primary process, workers are idle",
      "A separate load balancer process Express creates"
    ],
    "correctIndex": 0,
    "explanation": "Cluster workers share the same server handle, so the operating system distributes accepted connections among them. That spreads CPU-bound request handling across cores.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "What happens if a keep-alive connection stays open past the forced timeout here?\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n  setTimeout(() => process.exit(0), 5000).unref();\n});\n```",
    "options": [
      "server.close force-closes idle sockets instantly",
      "The process exits at the timeout once the fallback timer fires",
      "Shutdown is cancelled and SIGTERM ignored",
      "The port is rebound for a rolling restart"
    ],
    "correctIndex": 1,
    "explanation": "server.close stops accepting new connections but waits for existing ones. The unref timer guarantees the process still exits after five seconds even if a connection lingers.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "What does npm start run in an app produced by the Express generator?\n\n```\n// package.json generated by express-generator\n\"scripts\": { \"start\": \"node ./bin/www\" }\n```",
    "options": [
      "Only the test suite",
      "A webpack development server",
      "bin/www, which requires the app and starts the HTTP server",
      "The generator again with the same flags"
    ],
    "correctIndex": 2,
    "explanation": "The generated start script launches bin/www. That file creates the HTTP server from the exported app and begins listening, keeping app.js free of listen calls.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "What outcome does this supertest case have?\n\n```\nconst request = require(\"supertest\");\napp.post(\"/echo\", (req, res) => res.json(req.body));\ntest(\"echo\", async () => {\n  await request(app).post(\"/echo\").send({ a: 1 }).expect(200).expect({ a: 1 });\n});\n```",
    "options": [
      "It fails because supertest cannot POST",
      "It fails because no server was listening",
      "It fails because JSON bodies need a header set manually",
      "It passes, the echoed JSON matches the expectation"
    ],
    "correctIndex": 3,
    "explanation": "supertest drives the exported app in process and sends a JSON body. The echo route returns that same object, so the status and body expectations both pass.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "json"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Which port does this process bind on a platform that sets PORT=8080?\n\n```\napp.listen(process.env.PORT || 3000);\n```",
    "options": [
      "8080, taken from the environment",
      "3000 always, because the fallback wins",
      "A random free port",
      "It refuses to start without a literal port"
    ],
    "correctIndex": 0,
    "explanation": "process.env.PORT is 8080 on that platform, so the listener binds 8080. The 3000 fallback only applies when the variable is unset.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "What log line does GET /x produce with this morgan format?\n\n```\napp.use(morgan(\":method :url :status :response-time ms\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Only the word ok",
      "A line like GET /x 200 followed by a millisecond value ms",
      "The full request headers",
      "Nothing, custom formats are unsupported"
    ],
    "correctIndex": 1,
    "explanation": "Morgan replaces each token for the finished request: method, url, status and elapsed time. The line therefore starts with GET /x 200 and ends with the measured milliseconds.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "What does a gzip-capable client receive for GET /data with compression enabled?\n\n```\napp.use(compression());\napp.get(\"/data\", (req, res) => res.json(bigPayload));\n```",
    "options": [
      "An uncompressed body with no extra headers",
      "A 406 response asking for identity encoding",
      "A gzipped body with Content-Encoding gzip when accepted",
      "Only the response headers, no body"
    ],
    "correctIndex": 2,
    "explanation": "The compression middleware gzips eligible responses when the client sends Accept-Encoding gzip. The payload arrives smaller with a Content-Encoding gzip header.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "What type does req.params.id have in this TypeScript handler?\n\n```\nimport type { Request } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res) => {\n  res.send(req.params.id);\n});\n```",
    "options": [
      "number",
      "string[]",
      "unknown",
      "string, matching the declared params shape"
    ],
    "correctIndex": 3,
    "explanation": "The generic declares params as an object with id of type string. Route parameters are strings at runtime, and the annotation tells the compiler the same.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "What does GET /p send with X-Forwarded-Proto https when this is set?\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n```",
    "options": [
      "https, taken from the trusted forwarded header",
      "http, always the direct connection scheme",
      "The value of app.get(\"trust proxy\")",
      "An error because enable needs a numeric value"
    ],
    "correctIndex": 0,
    "explanation": "Enabling trust proxy makes Express honour X-Forwarded-Proto when computing req.protocol. Behind a TLS-terminating proxy the handler therefore sees https.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "proxy"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "What responds to GET /Users with this configuration?\n\n```\napp.set(\"case sensitive routing\", true);\napp.get(\"/users\", (req, res) => res.send(\"list\"));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "list, because routing stays case-insensitive",
      "The custom 404 handler, because /Users differs from /users",
      "A redirect to /users with status 301",
      "A 500 error from the router"
    ],
    "correctIndex": 1,
    "explanation": "With case sensitive routing enabled, the capitalised path no longer matches the lowercase route. The request falls through to the 404 handler.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "In what order are these logged for GET /api/x?\n\n```\napp.use((req, res, next) => { console.log(\"one\"); next(); });\nconst r = express.Router();\nr.use((req, res, next) => { console.log(\"two\"); next(); });\nr.get(\"/x\", (req, res) => { console.log(\"three\"); res.send(\"ok\"); });\napp.use(\"/api\", r);\n```",
    "options": [
      "three, two, one",
      "one, three, two",
      "one, two, three",
      "two, one, three"
    ],
    "correctIndex": 2,
    "explanation": "Execution follows registration order down the stack: the app logger first, then the router logger, then the route handler. Each calls next or responds in turn.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "router"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "What is sent for a JSON POST handled this way?\n\n```\napp.post(\"/ct\", (req, res) => res.send(req.get(\"content-type\")));\n```",
    "options": [
      "text/html",
      "undefined, because headers cannot be read",
      "application/x-www-form-urlencoded",
      "application/json"
    ],
    "correctIndex": 3,
    "explanation": "req.get reads request headers case-insensitively. A JSON client sends Content-Type application/json, and that value is returned as the body.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "json"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "What response does this handler produce?\n\n```\napp.post(\"/jobs\", (req, res) => {\n  res.status(202).location(\"/jobs/1\").send(\"queued\");\n});\n```",
    "options": [
      "Status 202, a Location header of /jobs/1 and body queued",
      "A 302 redirect to /jobs/1 with no body",
      "Status 201 with no Location header",
      "Status 202 with the request body echoed"
    ],
    "correctIndex": 0,
    "explanation": "status sets 202, location only sets the Location header, and send dispatches the body. The client gets an accepted response pointing at the job resource.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "What is sent for GET /org/9/items without mergeParams?\n\n```\nconst r = express.Router();\nr.get(\"/items\", (req, res) => res.send(String(req.params.id)));\napp.use(\"/org/:id\", r);\n```",
    "options": [
      "9, merged from the mount path",
      "undefined, because parent params are not merged by default",
      "The whole path /org/9/items",
      "A routing error is thrown"
    ],
    "correctIndex": 1,
    "explanation": "A child router only sees parameters declared in its own routes unless mergeParams is enabled. The mount path id is therefore undefined inside the handler.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "What answers GET /boom when the error handler is registered first?\n\n```\napp.use((err, req, res, next) => res.status(500).send(\"custom\"));\napp.get(\"/boom\", () => { throw new Error(\"x\"); });\n```",
    "options": [
      "The custom handler sends custom",
      "The request hangs because no handler matches",
      "The default Express error handler, since the custom one sits before the throwing route",
      "The route handler result is sent with status 500"
    ],
    "correctIndex": 2,
    "explanation": "Error flow moves forward through layers after the throwing route. An error handler registered earlier is behind the route in the stack, so the default final handler responds.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "What responds to GET /missing.css with fallthrough disabled?\n\n```\napp.use(express.static(\"public\", { fallthrough: false }));\napp.use((req, res) => res.status(404).send(\"app404\"));\n```",
    "options": [
      "app404 from the application handler",
      "The directory index of public",
      "A redirect to /missing.css",
      "A 404 generated by serve-static itself"
    ],
    "correctIndex": 3,
    "explanation": "With fallthrough false, serve-static ends the request with its own 404 when the file is missing. Later application middleware never runs for that path.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "What JSON is sent for GET /user/4/book/9?\n\n```\napp.get(\"/user/:uid/book/:bid\", (req, res) => res.json(req.params));\n```",
    "options": [
      "{\"uid\":\"4\",\"bid\":\"9\"}",
      "{\"0\":\"user\",\"1\":\"4\"}",
      "{\"uid\":4,\"bid\":9} as numbers",
      "Only {\"bid\":\"9\"}, earlier params overwritten"
    ],
    "correctIndex": 0,
    "explanation": "Each named segment is captured under its declared name. The values remain strings, so the JSON shows uid 4 and bid 9 as quoted text.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "What is sent for GET /s?q=node&q=express?\n\n```\napp.get(\"/s\", (req, res) => res.json(req.query.q));\n```",
    "options": [
      "The single string node",
      "The array [\"node\",\"express\"]",
      "The single string express",
      "undefined, because duplicate keys are rejected"
    ],
    "correctIndex": 1,
    "explanation": "The extended query parser collects repeated keys into an array. Both q values are preserved in order as node and express.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "What does POST /f receive when a form body is sent but only the JSON parser is registered?\n\n```\napp.use(express.json());\napp.post(\"/f\", (req, res) => res.json(req.body || {}));\n// Content-Type: application/x-www-form-urlencoded, body a=1\n```",
    "options": [
      "{\"a\":\"1\"} parsed from the form",
      "A 415 error from express.json",
      "An empty object, because the JSON parser skips this content type",
      "The raw string a=1"
    ],
    "correctIndex": 2,
    "explanation": "express.json only parses requests whose Content-Type matches JSON. A urlencoded body passes through unparsed, so req.body is empty for this handler.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "urlencoded"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "What happens when a 2kb JSON body is posted with a 1kb limit?\n\n```\napp.use(express.json({ limit: \"1kb\" }));\napp.post(\"/big\", (req, res) => res.json(req.body));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"err\"));\n```",
    "options": [
      "The body is silently truncated to 1kb",
      "The route runs with a partial object",
      "Express automatically raises the limit",
      "The parser errors with status 413 and the error handler sends 413"
    ],
    "correctIndex": 3,
    "explanation": "Exceeding the configured limit makes body-parser reject with a payload-too-large error carrying status 413. That error reaches the error middleware, which sends 413.",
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
    "question": "What is req.body.a for POST a=1&a=2 with flat urlencoded parsing?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.json(req.body.a));\n```",
    "options": [
      "The array [\"1\",\"2\"]",
      "Only the string 1",
      "Only the string 2",
      "An object { \"0\": \"1\", \"1\": \"2\" }"
    ],
    "correctIndex": 0,
    "explanation": "The flat querystring parser turns repeated keys into an array of their values. req.body.a therefore holds both submitted values in order.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Where is the avatar file after a multipart POST with fields configuration?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/p\", upload.fields([{ name: \"avatar\", maxCount: 1 }, { name: \"cover\", maxCount: 1 }]), (req, res) => {\n  res.send(req.files.avatar[0].originalname);\n});\n```",
    "options": [
      "In req.file, as with single upload",
      "In req.files.avatar[0], keyed by field name",
      "In req.body under the field name",
      "Nowhere, fields uploads are discarded"
    ],
    "correctIndex": 1,
    "explanation": "upload.fields groups files by field name in req.files. The avatar entry is an array whose first element describes the uploaded avatar file.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "What status does POST /opt with an empty JSON body receive?\n\n```\napp.use(express.json());\napp.post(\"/opt\", body(\"email\").optional().isEmail(), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"bad\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "400 bad, because email is missing",
      "500, because optional throws",
      "200 ok, because an absent optional field skips its validators",
      "422 with a validation error list"
    ],
    "correctIndex": 2,
    "explanation": "optional() tells the chain to skip its validators when the field is absent. An empty body therefore validates cleanly and the handler sends ok.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "What does the Set-Cookie header contain for this cookie?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"theme\", \"dark\", { maxAge: 60000, path: \"/prefs\" });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "theme=dark with no attributes",
      "theme=dark; Expires only, never Max-Age",
      "A signed value because a secret is implied",
      "theme=dark with Max-Age=60 and Path=/prefs"
    ],
    "correctIndex": 3,
    "explanation": "maxAge is given in milliseconds, so 60000 becomes Max-Age 60 seconds in the header. The path option adds Path=/prefs alongside the value.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Which template file serves GET /card in this setup?\n\n```\napp.set(\"views\", \"./v\");\napp.set(\"view engine\", \"ejs\");\napp.get(\"/card\", (req, res) => res.render(\"card\", { item: 1 }));\n```",
    "options": [
      "./v/card.ejs",
      "./views/card.ejs under the project root",
      "./v/card.html",
      "A file named card with no extension"
    ],
    "correctIndex": 0,
    "explanation": "Express joins the views directory, the view name and the configured engine extension. Rendering card therefore resolves to ./v/card.ejs.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "What happens when the custom engine reports an error through its callback?\n\n```\napp.engine(\"tpl\", (file, options, cb) => cb(new Error(\"bad tpl\")));\napp.set(\"view engine\", \"tpl\");\napp.get(\"/\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "The template is sent anyway with empty content",
      "The error is forwarded to error-handling middleware",
      "Express retries with the default engine",
      "The server process crashes immediately"
    ],
    "correctIndex": 1,
    "explanation": "A template engine signals failure by calling its callback with an error. Express forwards that error like any next(err), so error middleware or the default handler responds.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "error-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "What does the template print for a request carrying header x-user: Ada?\n\n```\napp.use((req, res, next) => { res.locals.user = req.get(\"x-user\"); next(); });\napp.get(\"/\", (req, res) => res.render(\"page\"));\n// page template prints <%= user %>\n```",
    "options": [
      "A ReferenceError, because locals are not template variables",
      "The app.locals value of user",
      "Ada, from res.locals populated for this request",
      "An empty string, because headers cannot feed locals"
    ],
    "correctIndex": 2,
    "explanation": "Middleware copies the header into res.locals before the route renders. Locals are merged into template data, so the template prints Ada for this request only.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "request"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "What does a conditional GET with a matching If-None-Match receive here?\n\n```\napp.use(express.static(\"public\"));\n// client sends If-None-Match with the current ETag for /app.css\n```",
    "options": [
      "200 with the full CSS body",
      "404 from the static middleware",
      "A redirect to /app.css",
      "304 Not Modified with no body"
    ],
    "correctIndex": 3,
    "explanation": "serve-static generates ETags by default and honours conditional requests. A matching If-None-Match yields 304 so the client reuses its cached copy.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "An API returns 401 for a missing token but 403 for a valid token without permission. Why the different codes?",
    "options": [
      "401 means unauthenticated while 403 means authenticated but forbidden",
      "401 is for expired sessions and 403 for expired passwords",
      "403 is always a server configuration error",
      "Both codes mean the same and are interchangeable"
    ],
    "correctIndex": 0,
    "explanation": "401 signals the client has not authenticated, so credentials are needed. 403 means identity is known but the resource is still off limits.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "What does the session: false option of passport.authenticate change?",
    "options": [
      "It disables the strategy and always fails",
      "It authenticates without creating or using a login session, suiting stateless APIs",
      "It forces a redirect after login",
      "It stores the password in the session"
    ],
    "correctIndex": 1,
    "explanation": "With session false, Passport verifies credentials for this request only and does not log the user into a session. Token based APIs use that stateless mode.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Why is the default MemoryStore unsuitable for express-session in production?",
    "options": [
      "It requires TLS to function",
      "It stores data only in cookies",
      "It leaks memory, loses sessions on restart, and cannot be shared across instances",
      "It does not support signed cookies"
    ],
    "correctIndex": 2,
    "explanation": "The in-memory store keeps sessions in the process, so restarts drop them and multiple instances diverge. Production apps use a shared store such as Redis or a database backed store.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "deployment"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "What is a CORS preflight request?",
    "options": [
      "A GET request sent before the real request to fetch a session",
      "The server asking the browser for permission to log",
      "A request the client sends only after a 401 response",
      "An OPTIONS request the browser sends first, carrying Access-Control-Request-Method, to check permission"
    ],
    "correctIndex": 3,
    "explanation": "For non-simple requests the browser first sends an OPTIONS preflight describing method and headers. Only a suitable allow response lets the real request proceed.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "What does helmet referrerPolicy control?",
    "options": [
      "How much Referer information pages send to other origins",
      "Which routes require a referrer check",
      "The order of middleware execution",
      "Session cookie lifetimes"
    ],
    "correctIndex": 0,
    "explanation": "The Referrer-Policy header governs whether and how the Referer header is included on outbound requests. Strict policies reduce leakage of sensitive URL paths to third parties.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "By default, what key does express-rate-limit use to bucket clients?",
    "options": [
      "The user agent string only",
      "The client IP address from req.ip",
      "A random session identifier",
      "The full request URL"
    ],
    "correctIndex": 1,
    "explanation": "The default key generator buckets by IP, so each source address gets its own quota. Custom keyGenerator functions can key by user id or API key instead.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "request"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Which attack is a Content Security Policy mainly meant to mitigate?",
    "options": [
      "Brute-force password guessing",
      "DNS spoofing of the server",
      "Cross-site scripting through injected scripts",
      "Slow request header attacks"
    ],
    "correctIndex": 2,
    "explanation": "CSP restricts which script, style and resource origins a page may load or execute. That limits the impact of injected markup that tries to run attacker scripts.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "helmet"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "If a mounted sub-app has no error-handling middleware of its own, where does an error from its route go?",
    "options": [
      "It is swallowed and the request hangs",
      "It always crashes the parent process",
      "It is automatically converted to a 404",
      "It propagates out to the parent application error-handling middleware"
    ],
    "correctIndex": 3,
    "explanation": "A mounted app participates in the parent middleware chain, so an unhandled error calling next(err) exits the sub-app. Parent error middleware registered after the mount can then respond.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "error-handling"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "A router is mounted at /api and inside it a sub-router at /v1. What is req.baseUrl in the innermost handler?",
    "options": [
      "/api/v1, accumulating each mount prefix",
      "Only /v1, the innermost mount",
      "The entire original URL including the route",
      "Always an empty string inside routers"
    ],
    "correctIndex": 0,
    "explanation": "baseUrl accumulates the matched mount path at every level of nesting. Nested mounts therefore yield the combined prefix up to the current router.",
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
    "question": "In Express 4 and 5 alike, must a synchronous throw inside a plain (non-async) handler be wrapped manually to reach error middleware?",
    "options": [
      "Yes, Express never catches synchronous throws",
      "No, the framework catches synchronous throws itself; wrappers are only for promise rejections in Express 4",
      "Only if the handler is registered with app.use",
      "Only in production mode"
    ],
    "correctIndex": 1,
    "explanation": "Express has always caught synchronous exceptions thrown by handlers and forwarded them to error middleware. Manual catching is needed for asynchronous failures, which Express 4 could not see.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "When a readable stream is piped into res, what ends the response?",
    "options": [
      "A manual res.end call is always required",
      "The JSON parser finishing the body",
      "The source stream ending normally, which ends the destination response",
      "A timeout after the last chunk"
    ],
    "correctIndex": 2,
    "explanation": "pipe ends the destination writable when the source finishes by default. Piping a file read stream into res therefore streams the file and finishes the response automatically.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Why is trust proxy true dangerous when the Express port is directly reachable from the internet?",
    "options": [
      "It disables HTTPS entirely",
      "It makes routing case-sensitive",
      "It parses JSON bodies twice",
      "Clients can forge X-Forwarded-For values and spoof their apparent IP and protocol"
    ],
    "correctIndex": 3,
    "explanation": "With trust proxy enabled Express believes forwarded headers from any peer. Directly exposed apps must only trust specific proxy addresses so clients cannot forge their origin.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Why do in-memory sessions break when an Express server runs as several cluster workers?",
    "options": [
      "Each worker keeps its own session copy, so requests balanced elsewhere lose the login state",
      "Workers cannot share a listening port",
      "Sessions require a single view engine",
      "Clustering disables cookies in workers"
    ],
    "correctIndex": 0,
    "explanation": "Cluster workers are separate processes with separate heaps. A session created in one worker is invisible to another, so a shared external session store is required.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "sessions"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Which signal do orchestrators typically send first when stopping a container, that a graceful shutdown handler listens for?",
    "options": [
      "SIGKILL, which cannot be handled",
      "SIGTERM, then SIGKILL after a grace period if the process lingers",
      "SIGHUP only",
      "SIGPIPE"
    ],
    "correctIndex": 1,
    "explanation": "Platforms send SIGTERM to ask for an orderly stop and escalate to SIGKILL after a timeout. Handling SIGTERM lets the server close listeners and finish in-flight work.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "What does the generator flag --view=pug arrange in a newly scaffolded app?",
    "options": [
      "It installs Pug and disables routing",
      "It removes the public folder",
      "It scaffolds Pug templates and lists pug as a dependency of the generated app",
      "It starts a Pug development server"
    ],
    "correctIndex": 2,
    "explanation": "The view flag chooses the template engine at generation time. Pug is the generator default, and its package plus views are written into the scaffold.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "How does supertest support async test code without callbacks?",
    "options": [
      "It requires a running external server",
      "It only supports synchronous assertions",
      "It launches a browser per test",
      "Its request object is thenable, so tests can await the response directly"
    ],
    "correctIndex": 3,
    "explanation": "The supertest chain implements then, making it awaitable in async tests. Assertions in expect still run and failures reject the awaited promise.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "async-handlers"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "For horizontal scaling of an Express app, what must move out of process memory?",
    "options": [
      "Session data and uploaded files, into a shared store and object storage",
      "The route definitions",
      "The templates",
      "The package dependencies"
    ],
    "correctIndex": 0,
    "explanation": "Interchangeable instances cannot rely on per-process memory for state. Sessions go to a shared store and uploads to shared storage so any instance can serve any request.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "sessions"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "What is morgan skip option used for?",
    "options": [
      "Skipping middleware execution for errors",
      "Conditionally omitting the log line, for example for health-check noise",
      "Skipping authentication on a route",
      "Skipping the JSON body parser"
    ],
    "correctIndex": 1,
    "explanation": "The skip function receives req and res and can suppress logging per request. Teams often use it to keep frequent health-check probes out of access logs.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Why should request handlers avoid long synchronous CPU work or blocking file APIs?",
    "options": [
      "They make Express use HTTP/2 only",
      "They disable the view cache",
      "They block the event loop, stalling every other request on the process",
      "They require extra route registration"
    ],
    "correctIndex": 2,
    "explanation": "Node runs handlers on a single event loop thread per process. A blocking call freezes all concurrent requests until it returns, so heavy work belongs in workers or async APIs.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "For Request<Params, ResBody, ReqBody> in TypeScript, what does the third generic describe?",
    "options": [
      "The query string shape",
      "The session object type",
      "The HTTP method union",
      "The request body type"
    ],
    "correctIndex": 3,
    "explanation": "Request generics are ordered Params, ResBody, ReqBody and Query. The third argument therefore types req.body for handlers whose bodies need checking.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "What ETag form does Express generate for responses by default?",
    "options": [
      "A weak ETag validator",
      "No ETag unless explicitly enabled",
      "A strong ETag derived from the body hash",
      "The current timestamp as the validator"
    ],
    "correctIndex": 0,
    "explanation": "The etag setting defaults to weak, so res.send generates a weak validator for the body. Conditional requests carrying that value can be answered 304 when fresh.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "What does passing an array of handlers to app.get(path, [fn1, fn2]) produce?",
    "options": [
      "Parallel execution of all handlers",
      "A chain run in order, each calling next to reach the next or ending by responding",
      "Only the last handler is kept",
      "An error at registration time"
    ],
    "correctIndex": 1,
    "explanation": "Handler arrays are flattened into the route stack for that path. Each function must call next to pass control along or send a response to stop the chain.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "How do application-level and router-level middleware differ in Express?",
    "options": [
      "Router middleware cannot call next",
      "Application middleware only runs for POST",
      "They use the same mechanism, but router middleware is scoped to that router stack and its mount path",
      "Router middleware requires authentication first"
    ],
    "correctIndex": 2,
    "explanation": "Both are ordinary middleware functions. Router-level registration confines execution to requests entering that router, while app-level middleware applies from the point of registration in the app.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "router"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "What does req.fresh report for a conditional request?",
    "options": [
      "Whether the session was just created",
      "Whether the body passed validation",
      "Whether the client passed rate limiting",
      "Whether validators in the request mean the cached response is still fresh"
    ],
    "correctIndex": 3,
    "explanation": "req.fresh compares If-None-Match and If-Modified-Since against response validators already set. Handlers can use it to answer 304 instead of resending a body.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "How does res.append differ from res.set for a header such as Link?",
    "options": [
      "append adds a value while keeping earlier values of the same header",
      "append can only be used before express() runs",
      "set is limited to Content-Type only",
      "append removes the header after setting it"
    ],
    "correctIndex": 0,
    "explanation": "append adds to any existing header values instead of replacing them, which suits multi-value headers like Link or Set-Cookie. set overwrites the previous value.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Where does an error-handling middleware registered on a Router apply?",
    "options": [
      "To every route in the whole parent application",
      "Only to requests passing through that router after its registration point",
      "Only to routes registered before it on the same router with GET",
      "It is promoted to app level automatically"
    ],
    "correctIndex": 1,
    "explanation": "Router error middleware lives in the router stack, so it sees errors from routes in that router reached through its mount. Parent app routes outside the router are unaffected.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "router",
      "error-handling"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Which error properties does the default Express handler consult to pick a status?",
    "options": [
      "err.code and err.message only",
      "Only err.stack",
      "err.status or err.statusCode when they are valid HTTP codes",
      "err.name mapped through a fixed table"
    ],
    "correctIndex": 2,
    "explanation": "The final handler derives the response status from err.status or err.statusCode, falling back to 500. Setting either property lets errors carry intentional HTTP statuses.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "What does the serve-static dotfiles option set to deny do for /.git/config?",
    "options": [
      "It serves the file normally",
      "It falls through to the next middleware",
      "It redirects to the directory index",
      "It responds 403 instead of serving or falling through"
    ],
    "correctIndex": 3,
    "explanation": "The deny setting actively forbids dotfiles with a 403 response. Ignore instead falls through quietly, which is why deny suits protecting sensitive folders.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "For a RegExp route such as app.get(/\\/ab(cd)?e/, handler), where do captured groups appear?",
    "options": [
      "As numbered entries in req.params, such as req.params[0]",
      "Only in req.query",
      "Discarded, RegExp routes capture nothing",
      "In a header named X-Capture"
    ],
    "correctIndex": 0,
    "explanation": "Express exposes RegExp capture groups through numeric keys of req.params. The first group is available as req.params[0] inside the handler.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "What value does the query flag in /search?flag receive in req.query?",
    "options": [
      "The string \"flag\"",
      "An empty string, since no value follows the key",
      "The boolean true",
      "undefined, the key is dropped"
    ],
    "correctIndex": 1,
    "explanation": "A query key written without an equals sign parses to an empty string value. Handlers can detect its presence by checking the key exists on req.query.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "What does the type option of a body parser accept to decide which requests to parse?",
    "options": [
      "Only a port number",
      "A view engine name",
      "A string, array of content types, or a function(req) returning whether to parse",
      "A session secret"
    ],
    "correctIndex": 2,
    "explanation": "The type option selects requests by Content-Type or via a predicate function. That lets one parser handle custom media types without a separate middleware stack.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "What is the verify option of express.json() for?",
    "options": [
      "Verifying user passwords before parsing",
      "Checking view engine versions",
      "Verifying session signatures",
      "Inspecting or rejecting the raw body bytes before they are parsed"
    ],
    "correctIndex": 3,
    "explanation": "verify receives the raw buffer and encoding before parsing, so handlers can capture raw bytes for signature checks or reject suspicious payloads early.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "With extended urlencoded parsing, what key results from the field name a.b?",
    "options": [
      "A flat key \"a.b\", because dots are not nest syntax by default",
      "A nested object a inside b",
      "An array named a",
      "The key is rejected as invalid"
    ],
    "correctIndex": 0,
    "explanation": "qs builds nesting from bracket syntax, not dots, unless allowDots is enabled. A field named a.b therefore stays a single flat key in req.body.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "What goes wrong when an upload exceeds a multer limits fileSize setting and no error handling catches it?",
    "options": [
      "The file is silently truncated",
      "A MulterError LIMIT_FILE_SIZE is passed to error middleware or the default handler",
      "Express automatically compresses the file",
      "The request is retried with a larger limit"
    ],
    "correctIndex": 1,
    "explanation": "Exceeding limits makes multer pass a coded error onward. Without an error handler the default response replaces the friendly rejection the route intended.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "What does bail() do in an express-validator chain?",
    "options": [
      "Skips the entire route",
      "Stops validation of all remaining fields",
      "Ends the chain at the first failure instead of collecting later errors for that field",
      "Automatically sanitizes passing values"
    ],
    "correctIndex": 2,
    "explanation": "Without bail a chain keeps running and accumulates errors. With bail, the first failure ends that chain, which avoids cascading messages about one bad field.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "When is a cookie with sameSite lax withheld by a browser?",
    "options": [
      "On every HTTPS request",
      "When the value contains spaces",
      "Whenever JavaScript reads it",
      "On cross-site POST requests, while top-level GET navigations still send it"
    ],
    "correctIndex": 3,
    "explanation": "Lax sends the cookie on same-site requests and top-level cross-site GET navigations, but not on cross-site POSTs. That blunts CSRF while keeping normal link navigation signed in.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "What happens when res.render is given an explicit extension such as page.ejs?",
    "options": [
      "It resolves that exact file using the engine registered for .ejs",
      "Express appends the default extension anyway",
      "It ignores the views directory",
      "It always throws a configuration error"
    ],
    "correctIndex": 0,
    "explanation": "An explicit extension selects the matching engine directly instead of appending the view engine extension. The file is then resolved inside the views directory as named.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "With view caching enabled, how often is a template engine invoked for the same file?",
    "options": [
      "On every request, caching only affects Express itself",
      "Once per file until the process restarts, after which compiled output is reused",
      "Only in development mode",
      "Twice per render as a safety check"
    ],
    "correctIndex": 1,
    "explanation": "View caching stores the compiled template function keyed by resolved file. Later renders reuse it without rereading or recompiling, which is why template edits need a restart when caching is on.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "performance"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "In what precedence order are template values merged by res.render?",
    "options": [
      "app.locals only, render options are ignored",
      "Render options first, then app.locals, then res.locals",
      "Render options win, then res.locals, then app.locals",
      "All three must be identical or rendering fails"
    ],
    "correctIndex": 2,
    "explanation": "Express merges app.locals, then res.locals, then the render options object, with later sources winning per key. A per-render option therefore overrides request and application defaults.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "What does the serve-static redirect option (default true) do for a directory request without a trailing slash?",
    "options": [
      "It serves the directory listing inline",
      "It deletes the index file",
      "It falls through to routes",
      "It redirects to the same path with a trailing slash added"
    ],
    "correctIndex": 3,
    "explanation": "Redirecting to the slash-terminated URL lets relative links inside the directory resolve correctly. Disabling it keeps the request at the slash-less path for later handling.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Why should a failed login return one generic message for unknown user and wrong password alike?",
    "options": [
      "To avoid revealing whether the account exists",
      "To make brute force succeed faster",
      "Because distinct messages break sessions",
      "Because password hashes cannot be compared"
    ],
    "correctIndex": 0,
    "explanation": "Different messages let attackers enumerate valid usernames before guessing passwords. A single invalid credentials response removes that oracle.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "What does passing a custom callback to passport.authenticate enable?",
    "options": [
      "Direct storage of passwords",
      "Handling success, failure and errors in route code, for example for token APIs",
      "Automatic view rendering",
      "Bypassing every strategy"
    ],
    "correctIndex": 1,
    "explanation": "The callback form gives the route err, user and info directly instead of the default redirect or 401 behaviour. API handlers use it to issue tokens or custom error bodies.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "What does req.session.touch() accomplish?",
    "options": [
      "It destroys the session immediately",
      "It rotates the session secret",
      "It refreshes the stored session expiry without changing its data",
      "It copies the session into a cookie"
    ],
    "correctIndex": 2,
    "explanation": "touch marks the session as active so its store entry rolls forward expiry. With resave disabled, that keeps idle-but-present users signed in without rewriting data.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "What does the cors exposedHeaders option make possible?",
    "options": [
      "Sending cookies cross-origin",
      "Allowing every origin",
      "Skipping preflight checks",
      "Letting browser JavaScript read custom response headers such as Link or total-count"
    ],
    "correctIndex": 3,
    "explanation": "Cross-origin scripts can only read CORS-safelisted headers by default. exposedHeaders whitelists additional response headers through Access-Control-Expose-Headers.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "What does helmet hsts do where it is respected by browsers?",
    "options": [
      "It tells browsers to reach the site over HTTPS for the configured period",
      "It hashes session cookies",
      "It rate-limits login attempts",
      "It disables HTTP keep-alive"
    ],
    "correctIndex": 0,
    "explanation": "Strict-Transport-Security instructs browsers to upgrade future visits to HTTPS for max-age seconds. That prevents downgrade interception after the first secure visit.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Behind a reverse proxy without trust proxy set, how are rate-limit buckets formed?",
    "options": [
      "One bucket per user agent",
      "Every client shares the proxy IP bucket, so one heavy client can exhaust the quota for all",
      "Buckets key by session cookie correctly",
      "Rate limiting is automatically disabled"
    ],
    "correctIndex": 1,
    "explanation": "Without trusting the proxy, req.ip is the proxy address seen by the server. All proxied clients then share one bucket unless keying or trust proxy is configured.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "rate-limiting",
      "proxy"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Where should user uploads be stored so a malicious file cannot be executed by the web server?",
    "options": [
      "Inside the views folder",
      "In res.locals for the request",
      "Outside the web root, with size and type limits enforced",
      "In the same folder as route handlers"
    ],
    "correctIndex": 2,
    "explanation": "Storing uploads outside the served tree and validating type and size prevents uploaded content being reached or executed as code. The app streams validated files back explicitly.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "file-upload"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Which statement about a mounted sub-app is true?",
    "options": [
      "Sub-apps cannot define their own routes",
      "Mounting a sub-app consumes a second port",
      "Sub-apps have no middleware support",
      "A sub-app is a full Express app that can also listen standalone as well as being mounted"
    ],
    "correctIndex": 3,
    "explanation": "express() creates the same kind of application whether it ends up mounted or listening. An instance can therefore be mounted in a parent during development and run standalone in its own deployment.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Other than strings, what kind of value can app.use accept as a mount path?",
    "options": [
      "A regular expression matched against the request path",
      "A port number",
      "A Promise resolving to a path",
      "A Buffer of the path bytes"
    ],
    "correctIndex": 0,
    "explanation": "Mount paths may be strings, arrays of strings, or regular expressions. A RegExp mount lets middleware run for paths matching a pattern rather than a fixed prefix.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "In Express 5, which failures from a handler reach error middleware without manual next(err) calls?",
    "options": [
      "Only database connection errors",
      "Both synchronous throws and rejected promises from async handlers",
      "Only errors carrying a status property",
      "Failures after res.send has already been called"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 treats a synchronous throw and a rejected returned promise uniformly by forwarding to error-handling middleware. Express 4 needed manual catching only for the promise case.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "What does GET /f send when the streamed file is missing?\n\n```\napp.get(\"/f\", (req, res) => {\n  const stream = fs.createReadStream(\"no.txt\");\n  stream.on(\"error\", () => res.status(500).send(\"read fail\"));\n  stream.pipe(res);\n});\n```",
    "options": [
      "An empty 200 response",
      "A hanging connection with no response",
      "500 with the body read fail, from the stream error handler",
      "404 from the static middleware"
    ],
    "correctIndex": 2,
    "explanation": "The read stream emits an error event that pipe does not forward. The registered handler answers 500 before any file bytes were written to the response.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "What is req.ip when the direct peer is loopback and the forwarded client is public?\n\n```\napp.set(\"trust proxy\", \"loopback\");\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n// X-Forwarded-For: 203.0.113.9, peer 127.0.0.1\n```",
    "options": [
      "127.0.0.1, the direct peer",
      "An empty string",
      "The name loopback itself",
      "203.0.113.9, because the loopback peer is trusted to report it"
    ],
    "correctIndex": 3,
    "explanation": "Trusting loopback allows Express to walk past the local proxy address in the forwarding chain. The first untrusted address, the public client, becomes req.ip.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "What does the primary do when a worker exits in this setup?\n\n```\nif (cluster.isPrimary) {\n  cluster.fork();\n  cluster.on(\"exit\", () => cluster.fork());\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "It forks a replacement worker to keep serving",
      "It exits with the worker",
      "It waits for both workers to finish",
      "It restarts the whole machine"
    ],
    "correctIndex": 0,
    "explanation": "The exit listener runs in the primary when any worker dies. Forking again replaces it, restoring the worker count without restarting the surviving workers.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "What does GET /health answer after SIGTERM begins the drain?\n\n```\nlet ready = true;\nprocess.on(\"SIGTERM\", () => { ready = false; server.close(); });\napp.get(\"/health\", (req, res) => res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));\n```",
    "options": [
      "200 ok, because health checks ignore readiness",
      "503 draining, so balancers stop routing new traffic",
      "A redirect to /",
      "Connection refused from Express itself with no handler run"
    ],
    "correctIndex": 1,
    "explanation": "The signal handler flips ready before closing the listener. Health requests during the drain therefore receive 503, signalling balancers to stop sending new work.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "What is served at / by a freshly generated app after npm start?\n\n```\n// generated routes/index.js\nrouter.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Express\" });\n});\n```",
    "options": [
      "A 404, because generated apps ship no routes",
      "Only the word Express as plain text",
      "The generated index template rendered with title Express",
      "A JSON object { \"title\": \"Express\" }"
    ],
    "correctIndex": 2,
    "explanation": "The scaffold registers an index router whose GET handler renders the index view. Starting via bin/www therefore serves the generated home page at the root.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "What outcome does this supertest case have when only GET / is defined?\n\n```\ntest(\"missing gives 404\", async () => {\n  await request(app).get(\"/missing\").expect(404);\n});\n```",
    "options": [
      "It fails because app was never listened",
      "It times out waiting for a port",
      "It sends a 500 from the default handler",
      "It passes, because no route matches /missing"
    ],
    "correctIndex": 3,
    "explanation": "supertest supplies its own ephemeral transport for the exported app. An unmatched path produces a 404, exactly as the expectation requires.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "routing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "What changes for the second render when NODE_ENV=production is set before starting?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "Compiled templates are cached, so later renders reuse the first compilation",
      "Templates are rendered as plain text",
      "The views directory becomes ./templates",
      "Rendering is disabled in production"
    ],
    "correctIndex": 0,
    "explanation": "Production mode enables the view cache by default. The first render compiles index.pug and subsequent requests reuse the compiled function until restart.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "views"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "What appears in the terminal for each request with this logger?\n\n```\napp.use(morgan(\"dev\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Full request and response headers",
      "A colour-coded line with method, path, status and response time",
      "Nothing, dev format is silent",
      "Only errors above status 500"
    ],
    "correctIndex": 1,
    "explanation": "The dev format prints a compact coloured line per request, colouring by status class on supporting terminals. It is aimed at local development rather than production aggregation.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "What does a repeat GET /x with the returned strong ETag receive?\n\n```\napp.set(\"etag\", \"strong\");\napp.get(\"/x\", (req, res) => res.send(\"hi\"));\n// request sends If-None-Match with the strong ETag from the first response\n```",
    "options": [
      "200 with body hi again",
      "404 because ETags expire instantly",
      "304 Not Modified with no body",
      "500 from ETag generation"
    ],
    "correctIndex": 2,
    "explanation": "A strong ETag exactly matching If-None-Match tells Express the cached body is current. It answers 304 so the client reuses its copy instead of downloading hi again.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "performance",
      "response"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "What is the type of req.query.q in this handler?\n\n```\nimport type { RequestHandler } from \"express\";\nconst handler: RequestHandler<{}, {}, {}, { q: string }> = (req, res) => {\n  res.send(req.query.q);\n};\n```",
    "options": [
      "unknown at compile time",
      "string[] always",
      "number, coerced by the generic",
      "string, from the declared query shape"
    ],
    "correctIndex": 3,
    "explanation": "The fourth RequestHandler generic types the query object. With { q: string } declared, req.query.q is a string to the compiler.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "query"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "What does a conditional repeat request receive when etags are disabled?\n\n```\napp.disable(\"etag\");\napp.get(\"/x\", (req, res) => res.send(\"hi\"));\n// repeat request sends If-None-Match: \"abc\"\n```",
    "options": [
      "200 with the full body hi, since no ETag is generated to match",
      "304, because disabling etag forces revalidation success",
      "404 from the send helper",
      "A strong ETag anyway from the default"
    ],
    "correctIndex": 0,
    "explanation": "Disabling the etag setting stops Express generating validators for send responses. Without a current ETag to compare, the conditional request is answered with the full 200 body.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "What responds to GET /users/ with strict routing enabled?\n\n```\napp.set(\"strict routing\", true);\napp.get(\"/users\", (req, res) => res.send(\"list\"));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "list, trailing slash still ignored",
      "The custom 404, because /users/ differs from /users under strict routing",
      "A redirect to /users",
      "A 500 from the trailing slash"
    ],
    "correctIndex": 1,
    "explanation": "Strict routing makes the trailing slash significant. The path /users/ no longer matches the /users route and falls through to the 404 handler.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "What does GET /a send here?\n\n```\napp.get(\"/a\", (req, res, next) => next(\"route\"), (req, res) => res.send(\"first\"));\napp.get(\"/a\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "first, from the skipped sibling handler",
      "Nothing, next(\"route\") ends the request",
      "second, from the next matching route",
      "A 500 error response"
    ],
    "correctIndex": 2,
    "explanation": "next(\"route\") skips the remaining handlers attached to the current route. Express then continues matching and reaches the second GET /a handler.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "What is sent for a request with Accept: text/html and this handler?\n\n```\napp.get(\"/negotiate\", (req, res) => {\n  res.send(req.accepts([\"json\", \"html\"]) || \"none\");\n});\n```",
    "options": [
      "json, the first listed type",
      "application/json, the first listed type",
      "none",
      "html, the type matching the Accept header"
    ],
    "correctIndex": 3,
    "explanation": "req.accepts checks offered types against the Accept header and returns the matching one. text/html matches the offered html entry, so html is sent.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Which branch runs for a request with Accept: application/json?\n\n```\napp.get(\"/doc\", (req, res) => {\n  res.format({\n    \"text/plain\": () => res.send(\"plain\"),\n    \"application/json\": () => res.json({ ok: true })\n  });\n});\n```",
    "options": [
      "The application/json branch, sending {\"ok\":true}",
      "The text/plain branch by default",
      "A 406 response, format never matches",
      "Both branches in registration order"
    ],
    "correctIndex": 0,
    "explanation": "res.format performs content negotiation over the supplied keys and invokes the matching callback. An application/json Accept therefore runs the JSON branch once.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "What does GET /api/v1/x send from the innermost router?\n\n```\nconst inner = express.Router();\ninner.get(\"/x\", (req, res) => res.send(req.baseUrl));\nconst outer = express.Router();\nouter.use(\"/v1\", inner);\napp.use(\"/api\", outer);\n```",
    "options": [
      "Only /v1, from the innermost mount",
      "/api/v1, accumulated from both mounts",
      "The full path /api/v1/x",
      "An empty string"
    ],
    "correctIndex": 1,
    "explanation": "baseUrl accumulates each mount prefix as control descends through nested routers. Inside the inner handler it therefore equals /api/v1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "What does GET /a send when the error handler recovers with a bare next()?\n\n```\napp.get(\"/a\", (req, res, next) => next(new Error(\"x\")));\napp.use((err, req, res, next) => next());\napp.use((req, res) => res.send(\"resumed\"));\n```",
    "options": [
      "500 with body x",
      "Nothing, bare next() in an error handler hangs",
      "resumed, from normal middleware after the error handler",
      "custom from the error handler body"
    ],
    "correctIndex": 2,
    "explanation": "Calling next() with no argument clears the error state and resumes ordinary layers after the handler. The following normal middleware then sends resumed.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "What responds to GET /.hidden.txt with dotfiles denied?\n\n```\napp.use(express.static(\"public\", { dotfiles: \"deny\" }));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "The file content from public",
      "nf from the fallback handler",
      "A redirect to /",
      "403 from serve-static"
    ],
    "correctIndex": 3,
    "explanation": "The deny setting makes serve-static refuse dotfiles outright with 403. The later fallback handler is never reached for this path.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "What is sent for GET /w/abc with this param callback?\n\n```\napp.param(\"word\", (req, res, next, val) => {\n  req.checkedWord = val.toUpperCase();\n  next();\n});\napp.get(\"/w/:word\", (req, res) => res.send(req.checkedWord));\n```",
    "options": [
      "ABC, uppercased by the param callback before the handler",
      "abc, param callbacks cannot modify data",
      "A 500 because app.param runs after handlers",
      "undefined, the callback runs only for POST"
    ],
    "correctIndex": 0,
    "explanation": "Param callbacks run when the route matches, before the handler, with the captured string as val. Stashing the uppercased value lets the handler send ABC.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "params",
      "app"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "What JSON is sent for GET /s?a[b]=1 with the simple query parser?\n\n```\napp.set(\"query parser\", \"simple\");\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "{\"a\":{\"b\":\"1\"}} nested by bracket parsing",
      "{\"a[b]\":\"1\"} kept as a flat key",
      "An empty object because simple parsing fails",
      "{\"b\":\"1\"} with the prefix dropped"
    ],
    "correctIndex": 1,
    "explanation": "The simple parser uses flat querystring semantics, so brackets carry no nesting meaning. The whole a[b] text remains the key with value 1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "What is req.body for a text/csv POST with this parser?\n\n```\napp.use(express.text({ type: \"text/csv\" }));\napp.post(\"/csv\", (req, res) => res.send(String(req.body)));\n```",
    "options": [
      "{\"a\":\"b\"} parsed as JSON",
      "An empty object",
      "The raw CSV text as a string",
      "undefined, text parser cannot run"
    ],
    "correctIndex": 2,
    "explanation": "The type option routes text/csv requests to the text parser, which decodes the stream to a string. The handler therefore receives the CSV payload unchanged.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "What exact string does GET /raw-echo return after a POST with spaced JSON?\n\n```\napp.use(express.json({\n  verify: (req, res, buf) => { req.rawBody = buf.toString(); }\n}));\napp.post(\"/raw-echo\", (req, res) => res.send(req.rawBody));\n// body bytes: {  \"a\": 1 }\n```",
    "options": [
      "{\"a\":1} re-serialised without spaces",
      "undefined because verify runs too late",
      "A parser error sent to error middleware",
      "The original bytes {  \"a\": 1 } with spacing intact"
    ],
    "correctIndex": 3,
    "explanation": "verify runs on the untouched buffer before JSON parsing, so rawBody preserves the exact submitted bytes. Echoing it returns the spaced JSON verbatim.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "What is req.body.items for POST items[]=x&items[]=y with extended parsing?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body.items));\n```",
    "options": [
      "The array [\"x\",\"y\"]",
      "Only the string y",
      "An object {\"0\":\"x\",\"1\":\"y\"}",
      "undefined, empty brackets are invalid"
    ],
    "correctIndex": 0,
    "explanation": "qs interprets empty brackets as array push syntax under extended parsing. Both submitted values collect into items in submission order.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "What does this route answer when three files are posted to a two-file limit?\n\n```\nconst upload = multer({ dest: \"uploads/\", limits: { files: 2 } });\napp.post(\"/many\", upload.array(\"photos\"), (req, res) => res.send(\"ok\"));\napp.use((err, req, res, next) => res.status(400).send(err.code));\n```",
    "options": [
      "ok, extra files are silently dropped",
      "400 with LIMIT_FILE_COUNT from the multer error",
      "500 from an uncaught token error",
      "201 created with all three files"
    ],
    "correctIndex": 1,
    "explanation": "Multer enforces the files limit while streaming and passes a coded MulterError onward. The error middleware therefore answers 400 with LIMIT_FILE_COUNT as the body.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "What status and body result from POST /opt with an empty JSON body?\n\n```\napp.use(express.json());\napp.post(\"/opt\", body(\"q\").isLength({ min: 1 }).withMessage(\"q required\"), (req, res) => {\n  const errors = validationResult(req);\n  if (!errors.isEmpty()) return res.status(422).json({ msg: errors.array()[0].msg });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "200 ok, missing fields always pass",
      "500 from validationResult",
      "422 with {\"msg\":\"q required\"}",
      "400 with an empty body"
    ],
    "correctIndex": 2,
    "explanation": "The missing q fails the minimum length check and records the custom message. The handler sees a non-empty result and replies 422 carrying that message.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "What does document.cookie contain after this response, on the page that set it?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"pref\", \"dark\", { httpOnly: true });\n  res.send(\"ok\");\n});\n// page script then reads document.cookie\n```",
    "options": [
      "pref=dark is included because the cookie was just set",
      "The full Set-Cookie header text",
      "An error thrown when reading document.cookie",
      "It does not include pref=dark, because httpOnly hides it from JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "An httpOnly cookie is still sent by the browser to the server, but client-side JavaScript cannot read it through document.cookie. Page scripts therefore never see the pref value.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "What answers GET / when the view file does not exist?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"missing\"));\napp.use((err, req, res, next) => res.status(500).send(\"render fail\"));\n```",
    "options": [
      "500 with body render fail from the error handler",
      "200 with an empty page",
      "404 with body render fail",
      "The default Express error page showing the stack"
    ],
    "correctIndex": 0,
    "explanation": "A failed template lookup makes res.render pass an error onward as if next(err) had been called. The error-handling middleware registered after the route receives it and sends the 500 reply.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "What does the second GET /count send?\n\n```\napp.locals.count = 0;\napp.get(\"/count\", (req, res) => {\n  app.locals.count += 1;\n  res.send(String(app.locals.count));\n});\n```",
    "options": [
      "\"0\" on every request, because locals reset per request",
      "\"2\", because app.locals is shared across requests",
      "\"1\" on the second request too",
      "A 500, because app.locals is read-only"
    ],
    "correctIndex": 1,
    "explanation": "app.locals is a single object living on the application, so every handler mutates the same count. The first request sends 1 and the second sends 2.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "What responds to GET / when public/index.html exists but the index option is disabled?\n\n```\napp.use(express.static(\"public\", { index: false }));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "public/index.html served by serve-static",
      "A redirect to /index.html",
      "404 with body nf from the fallthrough handler",
      "403 from serve-static"
    ],
    "correctIndex": 2,
    "explanation": "Setting index to false stops serve-static from looking up a directory index file. The request falls through to the later handler, which answers 404.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "What status does POST /admin get from a signed-in editor?\n\n```\napp.post(\"/admin\", (req, res) => {\n  if (!req.user) return res.status(401).send(\"login\");\n  if (req.user.role !== \"admin\") return res.status(403).send(\"forbidden\");\n  res.send(\"panel\");\n});\n// req.user is { role: \"editor\" }\n```",
    "options": [
      "200 with body panel",
      "401 with body login",
      "404 because /admin is not a real resource",
      "403 with body forbidden, because the editor is authenticated but not authorized"
    ],
    "correctIndex": 3,
    "explanation": "req.user is present, so the authentication check passes. The role check then fails for an editor and the handler answers 403.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "What does this handler send after valid local credentials?\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", { session: false }), (req, res) => {\n  res.send(String(req.user.id));\n});\n// strategy calls done(null, { id: 8 })\n```",
    "options": [
      "\"8\", from req.user set for this request even without a session",
      "\"undefined\", because session false leaves req.user empty",
      "A redirect to /login",
      "401 with an empty body"
    ],
    "correctIndex": 0,
    "explanation": "Successful authentication populates req.user before the next handler runs, whichever session option is used. session false only skips persisting a login session, so the id is still available here.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "What does GET /out send after destroying the session?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/out\", (req, res) => {\n  req.session.destroy(() => res.send(req.session === undefined ? \"gone\" : \"present\"));\n});\n```",
    "options": [
      "\"present\", because destroy only clears the stored data",
      "\"gone\", because destroy unsets req.session",
      "A 500 from destroying an undefined session",
      "A 302 redirect issued by express-session"
    ],
    "correctIndex": 1,
    "explanation": "req.session.destroy() removes the session and unsets req.session on the request. Inside its callback the session is therefore undefined and the handler sends gone.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Which headers accompany a simple GET from https://app.example?\n\n```\napp.use(cors({ origin: \"https://app.example\", credentials: true }));\napp.get(\"/me\", (req, res) => res.json({ ok: true }));\n// Origin: https://app.example\n```",
    "options": [
      "Access-Control-Allow-Origin: * together with credentials allowed",
      "No CORS headers, because credentials disables the cors middleware",
      "Access-Control-Allow-Origin: https://app.example and Access-Control-Allow-Credentials: true",
      "Only Access-Control-Allow-Methods, with no origin header"
    ],
    "correctIndex": 2,
    "explanation": "With a specific origin configured, cors echoes that origin instead of a wildcard. credentials true adds the allow-credentials header that credentialed browser requests require.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Which header does GET / carry with this setup?\n\n```\napp.use(helmet.frameguard({ action: \"deny\" }));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "X-Frame-Options: SAMEORIGIN",
      "Content-Security-Policy: frame-ancestors none",
      "X-Content-Type-Options: nosniff",
      "X-Frame-Options: DENY"
    ],
    "correctIndex": 3,
    "explanation": "helmet.frameguard is the standalone middleware for clickjacking protection, and the deny action forbids framing by any origin. It sets X-Frame-Options to DENY on the response.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "What does a request with x-api-key k2 receive after k1 used the quota?\n\n```\nconst limiter = rateLimit({\n  windowMs: 60000,\n  max: 1,\n  keyGenerator: (req) => req.get(\"x-api-key\") || req.ip\n});\napp.use(limiter);\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n// k1 already made one successful request in this window\n```",
    "options": [
      "200 ok, because k2 has its own bucket",
      "429, because a max of 1 is global for all keys",
      "401, because the limiter rejects API keys",
      "500, because req.get cannot be used in keyGenerator"
    ],
    "correctIndex": 0,
    "explanation": "keyGenerator replaces the default IP-based key with the API key header value. Each distinct key gets a separate counter, so k2 is unaffected by the request k1 already made.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "middleware"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Where does GET /go?next=https://evil.example send the browser?\n\n```\napp.get(\"/go\", (req, res) => {\n  const next = req.query.next || \"/\";\n  if (!next.startsWith(\"/\")) return res.redirect(\"/\");\n  res.redirect(next);\n});\n```",
    "options": [
      "To https://evil.example, because next is honoured as given",
      "To \"/\", because absolute external targets fall back to the home page",
      "Nowhere, it answers 500 because startsWith fails on a query string",
      "To /go itself, causing a redirect loop"
    ],
    "correctIndex": 1,
    "explanation": "The guard rejects any next value that does not start with a slash, which blocks absolute external URLs. Such requests are redirected to the home page instead.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "request"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "What answers GET /admin/boom?\n\n```\nconst admin = express();\nadmin.get(\"/boom\", () => { throw new Error(\"x\"); });\napp.use(\"/admin\", admin);\napp.use((err, req, res, next) => res.status(500).send(\"parent-err\"));\n```",
    "options": [
      "500 with body x from the sub-app default handler",
      "404 nf from the parent fallthrough",
      "500 with body parent-err from the parent error handler",
      "200 ok, because the throw is swallowed by the mount"
    ],
    "correctIndex": 2,
    "explanation": "The sub-app registers no error-handling middleware of its own, so the thrown error propagates out of the mount. Error middleware registered in the parent after the mount then answers.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "What does GET /dogs send?\n\n```\napp.use([\"/cats\", \"/dogs\"], (req, res, next) => { req.animal = true; next(); });\napp.get(\"/dogs\", (req, res) => res.send(String(req.animal)));\n```",
    "options": [
      "\"undefined\", because arrays only work on routes",
      "\"false\", because the middleware runs after the route",
      "404, because mounting at /dogs strips the route path",
      "\"true\", because the /dogs mount entry matched and set the flag"
    ],
    "correctIndex": 3,
    "explanation": "app.use accepts an array of mount paths, and /dogs includes the requested path. The middleware therefore runs before the route and sets req.animal to true.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "What answers GET /api/x in Express 5?\n\n```\napp.use(\"/api\", async (req, res, next) => {\n  await Promise.reject(new Error(\"mw fail\"));\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "500 with body mw fail from the error handler",
      "The request hangs until it times out",
      "500 from the default handler showing a stack trace",
      "200 ok, because rejections in middleware are ignored"
    ],
    "correctIndex": 0,
    "explanation": "In Express 5 a rejected promise from middleware is forwarded to error-handling middleware just like a route rejection. The custom handler registered afterwards therefore sends the 500 reply.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "What body does the client receive?\n\n```\napp.get(\"/lines\", (req, res) => {\n  for (const n of [1, 2]) res.write(`id:${n}\\n`);\n  res.end();\n});\n```",
    "options": [
      "id:1id:2 with no separators between the chunks",
      "Two lines, \"id:1\" and \"id:2\", each ended by a newline",
      "{\"id\":1}{\"id\":2} as JSON objects",
      "undefined, because res.write after a loop is invalid"
    ],
    "correctIndex": 1,
    "explanation": "Each res.write appends its chunk to the streamed body, and the template literal adds a newline after every id. res.end() then terminates the response after both lines.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "What does GET /h send with X-Forwarded-Host: example.org?\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/h\", (req, res) => res.send(req.hostname));\n// Host: internal.local\n```",
    "options": [
      "internal.local, taken from the Host header",
      "example.org:443, including the forwarded port",
      "example.org, taken from X-Forwarded-Host",
      "undefined, because hostname ignores forwarded headers"
    ],
    "correctIndex": 2,
    "explanation": "When trust proxy is enabled, Express derives req.hostname from X-Forwarded-Host when that header is present. The internal Host header is therefore not used.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "How many processes run the listen branch in this setup?\n\n```\nif (cluster.isPrimary) {\n  for (let i = 0; i < 4; i++) cluster.fork();\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "1, only the first worker listens",
      "5, including the primary process",
      "0, because workers cannot share a port",
      "4 workers listen, and the primary itself does not listen"
    ],
    "correctIndex": 3,
    "explanation": "The primary only forks workers and never enters the listen branch. Each of the four forked workers runs the else branch and binds the shared port.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "What happens to idle keep-alive sockets when SIGTERM arrives?\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => {\n  server.close();\n  server.closeIdleConnections();\n});\n```",
    "options": [
      "Idle sockets close at once while in-flight requests can finish",
      "Every socket, active or idle, is destroyed immediately",
      "The server keeps accepting new connections indefinitely",
      "The process is killed instantly with SIGKILL"
    ],
    "correctIndex": 0,
    "explanation": "server.close() stops new connections, and closeIdleConnections() ends keep-alive sockets with no active request. Requests already in flight are left to complete normally.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "What does GET /users send in a freshly generated app?\n\n```\n// generated routes/users.js\nrouter.get(\"/\", (req, res) => {\n  res.send(\"respond with a resource\");\n});\n```",
    "options": [
      "The Express home page title",
      "\"respond with a resource\" from the generated users route",
      "404, because generated apps ship no users route",
      "The static index.html file from public"
    ],
    "correctIndex": 1,
    "explanation": "The generator scaffolds a users router and mounts it at /users. Its index route replies with the stock respond with a resource text.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "router"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "What outcome does this supertest case have?\n\n```\nconst request = require(\"supertest\");\ntest(\"home is 200\", async () => {\n  await request(app).get(\"/missing\").expect(200);\n});\n// only GET / is defined\n```",
    "options": [
      "It passes, because 404 satisfies any status expectation",
      "It passes, with the 404 asserted implicitly",
      "It fails, because the response is 404 but the test expects 200",
      "It hangs awaiting a done callback"
    ],
    "correctIndex": 2,
    "explanation": "supertest expect(status) throws an assertion error when the actual status differs. Only GET / is defined, so /missing answers 404 and the awaited expectation rejects.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "What does GET /ready send before the database emits open?\n\n```\nlet ready = false;\nmongoose.connection.once(\"open\", () => { ready = true; });\napp.get(\"/ready\", (req, res) => res.status(ready ? 200 : 503).send(ready ? \"ready\" : \"not ready\"));\n```",
    "options": [
      "200 ready, because readiness is assumed at startup",
      "404, because /ready is not a route",
      "500 db error, because the connection is not open yet",
      "503 not ready, because the ready flag is still false"
    ],
    "correctIndex": 3,
    "explanation": "Until the connection emits open, the flag stays false and the handler takes the 503 branch. An orchestrator therefore keeps traffic away until the database is actually usable.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "What log output does GET /x produce with this logger?\n\n```\napp.use(morgan(\":res[content-length]\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "A line containing 2, the length of the ok body",
      "A line containing ok",
      "No log line, because the token selects a request header",
      "A line containing GET /x 200"
    ],
    "correctIndex": 0,
    "explanation": "The :res[content-length] token reads the response Content-Length header, which res.send sets to 2 for the body ok. Morgan therefore logs that number for the request.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "What does a gzip-capable client receive for GET /small with this setup?\n\n```\napp.use(compression({ threshold: 0 }));\napp.get(\"/small\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Plain ok with no encoding header, because the body is below any threshold",
      "Gzipped ok with Content-Encoding gzip, because a threshold of 0 lets tiny bodies compress",
      "406, because compression rejects tiny bodies",
      "500, because threshold must be at least 1024"
    ],
    "correctIndex": 1,
    "explanation": "The threshold option is the minimum body size worth compressing, so 0 disables that minimum. Even the two-byte ok body is therefore gzipped for a client that accepts gzip.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "What JSON body does GET /u/9 send?\n\n```\nimport type { Request, Response } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res: Response<{ id: string }>) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "{\"id\":9} with a numeric id",
      "{\"name\":\"9\"} under a different key",
      "{\"id\":\"9\"} with the route capture as a string",
      "undefined, because typed params are erased at runtime"
    ],
    "correctIndex": 2,
    "explanation": "Route parameters are captured from the URL as strings, which is exactly what the { id: string } generic declares. res.json therefore sends the id as the string \"9\".",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "What does GET /env send when NODE_ENV=test is set before startup?\n\n```\napp.get(\"/env\", (req, res) => res.send(app.get(\"env\")));\n```",
    "options": [
      "\"development\", the fixed Express default",
      "\"production\", because test mode is treated as production",
      "undefined, because env is not a readable setting",
      "\"test\", because app.get(\"env\") reads NODE_ENV"
    ],
    "correctIndex": 3,
    "explanation": "Express initializes the env setting from NODE_ENV, falling back to development when it is unset. With NODE_ENV=test the handler therefore sends test.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  }
];
