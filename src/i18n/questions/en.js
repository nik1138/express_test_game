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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "What does app.enable(\"case sensitive routing\") do compared with app.set(\"case sensitive routing\", true)?",
    "options": [
      "It is shorthand for setting the same boolean setting to true",
      "It only works for routers, never for the app",
      "It enables case-sensitive JSON parsing instead",
      "It mounts the app at a case-sensitive path"
    ],
    "correctIndex": 0,
    "explanation": "enable() is sugar for set(name, true) and disable() for set(name, false), so both forms change the same setting consulted when routes are compiled.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "routing"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "What does app.path() return when called inside an application mounted as a sub-app?",
    "options": [
      "The full URL of the current request",
      "The mount path of this app within its parent, or an empty string at the top level",
      "The first registered route path",
      "The value of the views setting"
    ],
    "correctIndex": 1,
    "explanation": "app.path() reports where the app itself is mounted. A top-level app has no mount point, so it returns an empty string rather than a request URL.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "How does app.render(view, options, callback) differ from res.render(view, options)?",
    "options": [
      "app.render writes directly to the response",
      "app.render only works for JSON views",
      "app.render renders a view and delivers the HTML through its callback without sending a response",
      "app.render ignores the options object entirely"
    ],
    "correctIndex": 2,
    "explanation": "app.render is the low-level API: it renders the template and passes the resulting string to the callback. res.render uses it internally and then sends the result.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "views"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "What does setting \"subdomain offset\" to 2 change about req.subdomains?",
    "options": [
      "It allows two extra subdomains in cookies",
      "It truncates the path by two segments",
      "It makes the offset apply only to IPv4 hosts",
      "It removes two leading labels from the hostname before listing subdomains"
    ],
    "correctIndex": 3,
    "explanation": "The offset skips that many labels from the right when splitting the hostname, which matters when the public suffix has several parts such as co.uk.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "request"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "When does the callback passed as the last argument to app.listen(port, callback) run?",
    "options": [
      "Once the server is listening and ready to accept connections",
      "After the first request is handled",
      "Immediately, before binding",
      "Only if the port is already in use"
    ],
    "correctIndex": 0,
    "explanation": "The callback is registered for the listening event, so it runs when binding succeeds. Further readiness work belongs there instead of at module load time.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "What event does a sub-app emit on itself when it is mounted into a parent with app.use(path, subApp)?",
    "options": [
      "A \"ready\" event with the port number",
      "A \"mount\" event carrying the parent app",
      "A \"route\" event for every request",
      "No event at all; mounting is silent"
    ],
    "correctIndex": 1,
    "explanation": "Mounting triggers the mount event on the sub-app and passes the parent. Sub-apps use it to inherit parent settings and middleware at mount time.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "What does app.enabled(\"trust proxy\") return after app.enable(\"trust proxy\") is called?",
    "options": [
      "A string describing the proxy subnet",
      "false, until a request arrives",
      "true, reflecting the boolean setting value",
      "undefined, because enable only affects routing"
    ],
    "correctIndex": 2,
    "explanation": "enabled() reads the setting back as a boolean. After enable() the value is true, so enabled() returns true instead of the raw setting value.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "proxy"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Which setting controls the callback parameter name used by res.jsonp(), and what is its default?",
    "options": [
      "\"json spaces\", default 2",
      "\"query parser\", default extended",
      "\"etag\", default weak",
      "\"jsonp callback name\", default \"callback\""
    ],
    "correctIndex": 3,
    "explanation": "res.jsonp looks for the callback query parameter using the jsonp callback name setting, which defaults to callback, so ?callback=fn wraps the JSON.",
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
    "question": "How can a custom function be supplied for ETag generation through application settings?",
    "options": [
      "app.set(\"etag fn\", fn), where fn receives the body and returns the tag",
      "app.set(\"etag\", \"strong\") with a function as second argument to app.get",
      "app.engine(\"etag\", fn) registers it like a template engine",
      "ETag generation cannot be customised at all"
    ],
    "correctIndex": 0,
    "explanation": "Setting etag fn replaces the weak or strong generator. The function receives the response body and returns the ETag value to send and compare.",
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
    "question": "What startup value does setting a numeric port via app.set(\"port\", 3000) give you by itself?",
    "options": [
      "It starts listening automatically",
      "Nothing is bound until app.listen() is called with that value",
      "It only affects static file serving",
      "It binds port 3000 on all interfaces immediately"
    ],
    "correctIndex": 1,
    "explanation": "app.set merely stores a value. The common pattern app.listen(app.get(\"port\")) reads it back at startup, so storing a port never opens a socket on its own.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "What does chaining on app.route(\"/book\").get(fn).post(fn2) give you?",
    "options": [
      "One handler that runs for both methods",
      "A router mounted at /book",
      "Separate method handlers registered on the same path through a single route object",
      "A route that always rejects the second method"
    ],
    "correctIndex": 2,
    "explanation": "app.route returns a route object whose verb methods register handlers for that one path. Calling get and post on it attaches both verbs without repeating the path.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "How does Express handle a HEAD request when only a GET handler exists for the path?",
    "options": [
      "It returns 404 because no HEAD route was declared",
      "It runs the GET handler and sends the full body anyway",
      "It redirects the request to a GET request",
      "It runs the GET handler and drops the body while keeping headers"
    ],
    "correctIndex": 3,
    "explanation": "Express falls back from HEAD to the GET handler, and the HTTP layer suppresses the body. Clients still receive headers such as Content-Length without payload bytes.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "What does app.get([\"/one\", \"/two\"], fn) register?",
    "options": [
      "A single route matching either path, served by the same handler",
      "Two routers, one per path",
      "A redirect from /one to /two",
      "One route that matches only the literal string /one"
    ],
    "correctIndex": 0,
    "explanation": "A route path may be an array of patterns. Express registers the handler for each entry, so a request to either path runs the same function.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Besides strings, what can be passed as the path argument to app.get?",
    "options": [
      "Only arrays of strings",
      "A regular expression tested against the request path",
      "A function returning the path string",
      "An options object with a path property"
    ],
    "correctIndex": 1,
    "explanation": "The path argument accepts a RegExp as well as strings and arrays. Express tests the expression against the pathname when deciding whether the layer matches.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "How is a named parameter constrained to digits in a route pattern?",
    "options": [
      "By writing :id<number> after the segment",
      "By wrapping the segment in a RegExp literal",
      "By appending (\\d+) after the parameter name, as in /user/:id(\\d+)",
      "Constraints are not possible in Express paths"
    ],
    "correctIndex": 2,
    "explanation": "A parameter can carry an inline regular expression. /user/:id(\\d+) captures only digit segments, so other values simply do not match the route.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "In Express 5, how is an optional path segment such as an id written with path-to-regexp v8?",
    "options": [
      "/user/:id?",
      "Prefixing the whole pattern with a question mark",
      "The old :id? form is required and braces are invalid",
      "Braces around the segment group, as in /user/{:id}"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 uses path-to-regexp v8, where optionality is expressed by grouping: /user/{:id} matches with or without the segment. The old suffix form belongs to earlier versions.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Two identical GET routes are registered and the first handler ends the response. What happens to the second?",
    "options": [
      "The second never runs unless the first calls next()",
      "The second replaces the first at registration time",
      "Both run and their bodies are concatenated",
      "Express throws a duplicate route error at startup"
    ],
    "correctIndex": 0,
    "explanation": "Routing is tried in registration order and stops once a handler responds. The later duplicate is reachable only if the first handler passes control onward with next().",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "What does req.route contain inside a matched route handler?",
    "options": [
      "The full request headers object",
      "Information about the matched route, including its path pattern",
      "The parent application settings",
      "The list of all registered routes"
    ],
    "correctIndex": 1,
    "explanation": "Express attaches the matched layer route to req.route, exposing the declared path pattern. Handlers can use it for logging generic route information.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "What does app.all(\"/thing\", fn) match that app.get(\"/thing\", fn) does not?",
    "options": [
      "Only requests with a JSON body",
      "Requests to any sub-path of /thing",
      "Every HTTP method, including POST, PUT and DELETE",
      "Only requests without a query string"
    ],
    "correctIndex": 2,
    "explanation": "app.all registers the handler for all verbs on the path. That suits catch-all endpoints where the method must not matter for matching.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Why does a wildcard Express 5 route need a name such as *splat?",
    "options": [
      "Unnamed wildcards are interpreted as regular expressions",
      "The name becomes the route path itself",
      "Wildcards without names match only the root path",
      "Named wildcards store the captured remainder under that parameter name in req.params"
    ],
    "correctIndex": 3,
    "explanation": "In Express 5 the wildcard captures the rest of the path under its declared name, accessible as req.params.splat. Bare star patterns from Express 4 no longer compile.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "How does Express decide a function passed to app.use is error-handling middleware?",
    "options": [
      "By its declared parameter count being four",
      "By a property set on the function object",
      "By the name of its first parameter",
      "By registering it with app.error instead of app.use"
    ],
    "correctIndex": 0,
    "explanation": "Express inspects function length. A four-parameter handler receives errors, while a three-parameter function is treated as normal middleware regardless of parameter names.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Why do packages expose middleware through a factory such as cors() or express.json()?",
    "options": [
      "Calling them mounts the middleware automatically",
      "The factory performs options validation once and returns the configured middleware function",
      "Factories are required for async middleware",
      "They let one call register several named routes"
    ],
    "correctIndex": 1,
    "explanation": "The factory closes over the options and returns a middleware function configured with them. Options are resolved once, while the returned function runs per request.",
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
    "question": "What happens to req.url inside middleware mounted at app.use(\"/api\", fn)?",
    "options": [
      "It keeps the full path /api/items",
      "It becomes the matched route pattern",
      "The mount prefix is stripped, leaving /items, while req.baseUrl records /api",
      "It is emptied until the response ends"
    ],
    "correctIndex": 2,
    "explanation": "Path-mounted middleware sees the remainder of the URL after the prefix. The stripped part is preserved in req.baseUrl so handlers can reconstruct the full path.",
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
    "question": "In Express 5, what happens when an async middleware function rejects?",
    "options": [
      "The rejection is ignored and the request hangs",
      "Express 5 crashes and only Express 4 forwards rejections",
      "The rejection becomes a 404 response",
      "Express forwards it to error-handling middleware like next(err)"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 catches promises returned by handlers and middleware and forwards rejections to the error chain. Manual try and catch with next(err) is no longer required for async failures.",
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
    "question": "What happens to later middleware if an early middleware ends the response without calling next()?",
    "options": [
      "The chain stops, so later middleware and routes are skipped for that request",
      "Later middleware still run but cannot write",
      "Express automatically calls next() after sending",
      "Later middleware run in parallel with the response"
    ],
    "correctIndex": 0,
    "explanation": "Middleware execution is driven by next(). Ending the response without advancing means control never reaches subsequent layers, even though they were registered.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "response"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "How do middleware commonly pass computed data such as the authenticated user to route handlers?",
    "options": [
      "By writing to res.locals only",
      "By attaching properties to req, which downstream layers can read",
      "By returning values from next()",
      "By storing data in app settings per request"
    ],
    "correctIndex": 1,
    "explanation": "The same req object flows through the chain, so middleware can decorate it with fields like req.user. Route handlers then read those fields from the request.",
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
    "question": "What does app.use(fn1, fn2) with two functions register?",
    "options": [
      "Only fn2, because later arguments overwrite earlier ones",
      "A route with two handlers, not middleware",
      "Both functions in the given order for matching requests",
      "An error unless the functions are wrapped in an array"
    ],
    "correctIndex": 2,
    "explanation": "app.use accepts several middleware functions and registers them in order. Each runs when the previous one calls next(), just as if they were registered separately.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Why does normal middleware registered after a route not run when that route already sent the response?",
    "options": [
      "Post-route middleware is deleted at startup",
      "Middleware order is reversed for post-route layers",
      "Express buffers responses until all middleware finish",
      "Sending a response without next() stops the chain before later layers"
    ],
    "correctIndex": 3,
    "explanation": "Layer execution depends on next() calls. A responding route that does not call next() prevents any later layers, including middleware registered after it, from running.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "What is the scope of next(\"route\") called from inside a route handler?",
    "options": [
      "It skips only the remaining handlers of the current route, then matching continues",
      "It skips all remaining middleware in the app",
      "It ends the response with a 500 error",
      "It restarts matching from the first middleware"
    ],
    "correctIndex": 0,
    "explanation": "The route signal abandons the rest of the current route layer. Subsequent matching layers, including other routes for the same path, are still considered.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Which of these is also built-in body-parsing middleware shipped with Express 5?",
    "options": [
      "express.multipart(), for file uploads",
      "express.text() and express.raw(), alongside json() and urlencoded()",
      "express.post(), for form handling",
      "No other parser is built in beyond json()"
    ],
    "correctIndex": 1,
    "explanation": "Express bundles text and raw parsers next to the json and urlencoded ones. Multipart handling remains delegated to third-party middleware such as multer.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "body-parsers"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "How does req.originalUrl differ from req.url inside path-mounted middleware?",
    "options": [
      "originalUrl drops the query string",
      "originalUrl is only set on the first middleware",
      "originalUrl keeps the full URL including the mount prefix, while url is stripped",
      "originalUrl excludes the HTTP method"
    ],
    "correctIndex": 2,
    "explanation": "Express preserves the incoming URL in originalUrl for the whole request. req.url changes as layers strip mount prefixes, so logging needs originalUrl for the true path.",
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
    "question": "What does req.ips contain when trust proxy is enabled and X-Forwarded-For lists several hops?",
    "options": [
      "Only the direct TCP peer address",
      "The Host header entries",
      "An empty array until a body parser runs",
      "The forwarded addresses parsed from X-Forwarded-For, closest proxy first"
    ],
    "correctIndex": 3,
    "explanation": "With trust proxy on, Express parses the forwarded chain into req.ips. The nearest proxy is first, and req.ip is the first entry of that list when trust applies.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "What does req.is(\"application/json\") tell a handler?",
    "options": [
      "Whether the request Content-Type matches the given type or types",
      "Whether the response can be JSON",
      "Whether the client IP is trusted",
      "Whether the body has already been parsed"
    ],
    "correctIndex": 0,
    "explanation": "req.is checks the Content-Type header against the supplied types, returning the matching type or false. It inspects headers only and never parses the body.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "What does req.acceptsLanguages([\"en\", \"fr\"]) return for Accept-Language: fr, en?",
    "options": [
      "The full header string unchanged",
      "The best matching language from the supplied list, here fr",
      "false whenever more than one language is offered",
      "The server default language en"
    ],
    "correctIndex": 1,
    "explanation": "acceptsLanguages negotiates against the client quality values and returns the preferred supported language. Quality ordering makes fr win over en in this header.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Why does req.get(\"Referrer\") work even though the HTTP header is spelled Referer?",
    "options": [
      "Both spellings are stored separately and Referrer wins",
      "The method adds typos to the headers object",
      "Express treats Referer and Referrer as the same header name",
      "Referrer support only exists behind a proxy"
    ],
    "correctIndex": 2,
    "explanation": "The historical header misspelling Referer is canonical, but req.get special-cases the correctly spelled Referrer so callers can use either spelling safely.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "When is req.secure true for a request arriving over plain HTTP through a TLS-terminating proxy?",
    "options": [
      "Only with direct TLS sockets",
      "Whenever NODE_ENV is production",
      "When the Host header uses port 443",
      "When the connection is TLS, or trust proxy sees X-Forwarded-Proto https"
    ],
    "correctIndex": 3,
    "explanation": "req.secure reflects the effective protocol. Direct TLS sets it, and behind a trusted proxy the forwarded proto header determines it instead of the local socket.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "What does req.hostname return for Host: example.com:8443?",
    "options": [
      "example.com with the port removed",
      "example.com:8443 including the port",
      "8443, the port part only",
      "The first X-Forwarded-Host entry verbatim"
    ],
    "correctIndex": 0,
    "explanation": "hostname derives from the Host header, or X-Forwarded-Host behind a trusted proxy, with any port stripped. IPv6 literals keep their brackets without a port.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "What does req.path contain for GET /a/b?x=1 inside a deeply mounted router?",
    "options": [
      "The full URL including the query string",
      "The pathname only, relative to the current mount point",
      "originalUrl with the host prepended",
      "Only the final path segment"
    ],
    "correctIndex": 1,
    "explanation": "req.path is the parsed pathname of the current (mount-stripped) URL, so queries are excluded. Inside a router it reflects the remainder below the mount prefix.",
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
    "question": "How does req.socket.remoteAddress differ from req.ip behind a trusted proxy?",
    "options": [
      "They are always identical",
      "remoteAddress uses X-Forwarded-For instead",
      "remoteAddress is the direct TCP peer, while req.ip follows the forwarded chain",
      "remoteAddress is available only on secure connections"
    ],
    "correctIndex": 2,
    "explanation": "The socket always reports who actually connected, typically the proxy. req.ip applies trust proxy rules to present the original client address.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "What does req.get(\"x-missing\") return when the client sent no such header?",
    "options": [
      "An empty string",
      "null, which then throws on string comparison",
      "The string \"undefined\"",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Header lookup returns undefined for absent headers, matching plain object access on the lowercased headers. Handlers must test for undefined before using the value.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "What does res.send({ ok: true }) do differently from res.send(\"ok\")?",
    "options": [
      "It delegates to res.json and sends application/json",
      "It throws, because send only accepts strings",
      "It sends the object inspected as text",
      "It sets status 201 for object bodies"
    ],
    "correctIndex": 0,
    "explanation": "When the argument is an object or array, res.send behaves like res.json: it serializes the value and sets a JSON content type before sending.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "What Content-Type does res.send(buffer) choose for a Buffer argument?",
    "options": [
      "text/html, like strings",
      "application/octet-stream",
      "application/json",
      "No Content-Type header at all"
    ],
    "correctIndex": 1,
    "explanation": "Buffers are treated as binary data. Express defaults their content type to application/octet-stream unless the handler set a type beforehand.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "What does res.jsonp({ ok: true }) add when the query contains ?callback=fn?",
    "options": [
      "A redirect to the callback URL",
      "An HTML page embedding the JSON",
      "JavaScript wrapping such as fn({...}) with a JavaScript content type",
      "Nothing; jsonp is identical to json"
    ],
    "correctIndex": 2,
    "explanation": "jsonp pads the JSON payload into a function call named by the callback parameter, letting legacy cross-origin script tags consume the data.",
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
    "question": "How does res.download(path) differ from res.sendFile(path)?",
    "options": [
      "download always redirects to the file URL",
      "download only works for .zip files",
      "download compresses the file before sending",
      "download sets Content-Disposition attachment so browsers save instead of display"
    ],
    "correctIndex": 3,
    "explanation": "Both transfer a file from disk, but download adds an attachment disposition with a filename. Browsers then offer save-as rather than rendering inline.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "What does res.format(map) select based on?",
    "options": [
      "The Accept header, choosing a matching handler from the map",
      "The request method",
      "The query string format parameter only",
      "The authenticated user role"
    ],
    "correctIndex": 0,
    "explanation": "res.format performs content negotiation: it matches Accept against the offered types and runs the corresponding callback, or the default handler if none matches.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "What does res.get(\"X-Token\") return inside a handler?",
    "options": [
      "The request header with that name",
      "The response header previously set under that name",
      "The app setting with that name",
      "undefined unless the header was also sent by the client"
    ],
    "correctIndex": 1,
    "explanation": "res.get reads headers stored on the outgoing response, case-insensitively. It is the counterpart of res.set and does not look at incoming request headers.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Why use res.vary(\"Accept-Encoding\") instead of res.set(\"Vary\", \"Accept-Encoding\") in middleware?",
    "options": [
      "set() cannot write the Vary header",
      "vary() also compresses the response",
      "vary() appends without duplicating values already present",
      "set() would overwrite values added by other middleware"
    ],
    "correctIndex": 2,
    "explanation": "vary manages the header as a set: it adds the field if absent and leaves existing entries intact. Using set per middleware could clobber earlier vary values.",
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
    "question": "What does res.headersSent report after res.send() has been called?",
    "options": [
      "false until the client reads the body",
      "It reports the Content-Length instead",
      "It stays undefined for streamed responses",
      "true once headers have been written to the socket"
    ],
    "correctIndex": 3,
    "explanation": "headersSent flips to true when the header block is flushed. Error handlers check it to decide whether they may still change status or must just close.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "error-handling"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "What does res.redirect(\"back\") redirect to?",
    "options": [
      "The Referer URL if present, otherwise the fallback path /",
      "The previous route registered in the app",
      "The request path without its query string",
      "/login always"
    ],
    "correctIndex": 0,
    "explanation": "The special back target resolves through the Referer header. With no referer, Express falls back to / unless a second argument supplies another fallback.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "What body does res.sendStatus(404) send?",
    "options": [
      "An empty body",
      "The status reason phrase Not Found as plain text",
      "A JSON error object",
      "The same body as res.json would produce"
    ],
    "correctIndex": 1,
    "explanation": "sendStatus sets the status code and sends the standard reason phrase as the body. For 404 that text is Not Found, with a text content type.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "What happens when one Router instance is mounted at both /a and /b with app.use?",
    "options": [
      "The second mount throws a duplicate router error",
      "Only the first prefix works; the second is ignored",
      "Both prefixes dispatch into the same router and its routes",
      "The router copies itself per mount with separate state"
    ],
    "correctIndex": 2,
    "explanation": "Mounting does not clone a router; app.use simply registers it as middleware at each prefix. Requests to either prefix enter the same shared route stack.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "What continues after a mounted router finds no matching route for a request?",
    "options": [
      "Express immediately returns 404",
      "The first router route handles it as a catch-all",
      "An error is passed to the error middleware",
      "Control falls through to app layers registered after the mount point"
    ],
    "correctIndex": 3,
    "explanation": "A router is middleware: unmatched requests call their outward next() and resume the app stack. Layers after the mount can still answer or produce the final 404.",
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
    "question": "How does router.route(\"/users\") support organizing several verbs?",
    "options": [
      "It creates one route object on which get, post and other verbs can be chained",
      "It merges all verbs into a single handler",
      "It requires one router per verb instead",
      "It converts the router into an app"
    ],
    "correctIndex": 0,
    "explanation": "route() returns a Route for the path, and verb methods on it register handlers for the same pattern. This keeps one path definition beside all its method handlers.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "What defaults apply to express.Router() when called with no options?",
    "options": [
      "caseSensitive true, strict true, mergeParams true",
      "caseSensitive false, strict false, mergeParams false",
      "All options inherit dynamically from the mounting app",
      "Options default only when the router is mounted"
    ],
    "correctIndex": 1,
    "explanation": "A bare Router is case-insensitive, non-strict about trailing slashes, and does not merge parent params. Each behaviour must be opted into explicitly via options.",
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
    "question": "Where does a callback registered with router.param(\"id\", fn) fire?",
    "options": [
      "For every route in the app containing :id",
      "At mount time, once per registration",
      "Only before routes inside this router whose path contains :id",
      "Only when the handler calls next(\"route\")"
    ],
    "correctIndex": 2,
    "explanation": "param callbacks are scoped to the router that registered them and to its routes using that parameter. App routes elsewhere never trigger this router callback.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "How does a router handler access application settings if routers have no settings of their own?",
    "options": [
      "Through router.get(name) like app.get",
      "Settings are unavailable inside routers",
      "Through a global Express settings object",
      "Through req.app.get(name), the app that mounted the router"
    ],
    "correctIndex": 3,
    "explanation": "Requests carry a reference to the mounting application as req.app. Router handlers read settings from there, keeping configuration centralized on the app.",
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
    "question": "Why split routes into separate Router instances per resource in larger apps?",
    "options": [
      "Each module owns its paths, middleware and param callbacks behind one mount prefix",
      "Routers impose a maximum number of routes per file",
      "Apps cannot register routes directly at all",
      "Separate routers bypass the middleware chain"
    ],
    "correctIndex": 0,
    "explanation": "A router per resource localizes a feature behind a prefix such as /users. Its middleware and param logic travel with the module when the app mounts it.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "What does router.all(\"/ping\", fn) match inside a router?",
    "options": [
      "Only GET follow-ups after a first request",
      "Any HTTP method for that path within the router",
      "All paths below /ping",
      "Only methods with no registered verb handler"
    ],
    "correctIndex": 1,
    "explanation": "all registers the handler for every verb on the path, scoped to requests that entered this router. Method-agnostic endpoints such as health checks use it.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "A router route calls next(err) and the router has no error middleware. Where does the error go?",
    "options": [
      "It is swallowed and the router returns 404",
      "Express crashes because routers cannot forward errors",
      "It propagates outward to error middleware registered on the app",
      "It retries the same route handler"
    ],
    "correctIndex": 2,
    "explanation": "Unhandled router errors exit through the mounted layer into the surrounding app error chain. App-level handlers after the mount receive them as usual.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "error-handling"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "What does app.use(router) without a path prefix mount?",
    "options": [
      "Nothing, because routers require a prefix",
      "The router under /router by default",
      "An error unless mergeParams was enabled",
      "The router at the root, matching its routes against full request paths"
    ],
    "correctIndex": 3,
    "explanation": "Omitting the path mounts at /, so router routes see complete paths. This suits apps that use a router as the entire top-level route table.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "How do several error-handling middleware cooperate on one error?",
    "options": [
      "Each may handle it or call next(err) to pass it to the next error handler",
      "Only the first registered ever runs",
      "They run in parallel and race to respond",
      "Error handlers must be merged into one function"
    ],
    "correctIndex": 0,
    "explanation": "Error middleware form their own chain after an error is raised. A handler that calls next(err) delegates, letting specialized handlers pass to a final fallback.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "What happens if an error-handling middleware itself throws while handling an error?",
    "options": [
      "Express re-runs the original route handler",
      "The new error replaces handling and moves to the next error handler or default handler",
      "The response already sent is retracted",
      "The process always exits immediately"
    ],
    "correctIndex": 1,
    "explanation": "Failures inside error handlers are treated as fresh errors at that point in the chain. Control advances to the next error handler, with the built-in handler as the final fallback.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "How can application code control the status the built-in error handler sends for a custom error?",
    "options": [
      "By naming the error class Error404",
      "The built-in handler always sends 500 regardless",
      "By setting err.status or err.statusCode before passing it on",
      "By returning the status from next()"
    ],
    "correctIndex": 2,
    "explanation": "The final handler consulted by Express reads status data from the error object. Attaching status or statusCode lets domain errors produce deliberate codes such as 403.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "When should an error handler log before responding instead of only responding?",
    "options": [
      "Never; logging errors slows responses permanently",
      "Only when err.status is 404",
      "Logging belongs exclusively in route handlers",
      "To record unexpected failures for diagnosis while clients still receive a safe reply"
    ],
    "correctIndex": 3,
    "explanation": "Responding ends the request, so the error handler is the last reliable place to record context. Logging first preserves diagnostics without leaking internals to clients.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "logging"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Where should a catch-all 404 middleware sit relative to the final error middleware?",
    "options": [
      "Before the error middleware, as normal middleware that calls next with a 404 error or responds itself",
      "After the error middleware, so errors become 404s",
      "In place of error middleware entirely",
      "Its position is irrelevant once routes exist"
    ],
    "correctIndex": 0,
    "explanation": "The 404 catch-all is normal three-parameter middleware placed after routes. It either responds directly or forwards a 404 error to the final error handler after it.",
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
    "question": "What does the built-in handler do when headers were already sent and another error arrives?",
    "options": [
      "It tries to set a new status anyway",
      "It delegates to the default error handling, typically closing the connection without a new response",
      "It buffers the second response after the first",
      "It converts the error into a redirect"
    ],
    "correctIndex": 1,
    "explanation": "Once headers are flushed, status and headers can no longer change. Express leaves such errors to the final default handling, which closes the socket instead of corrupting output.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Why attach a stable code property to domain errors before they reach the error handler?",
    "options": [
      "Codes are sent automatically as HTTP headers",
      "Express requires codes to recognize errors",
      "Handlers can branch on code reliably instead of parsing message text",
      "Codes make thrown values serializable by res.json"
    ],
    "correctIndex": 2,
    "explanation": "Error messages are for humans and may change wording. A machine-readable code gives the error chain a stable switching key for mapping failures to responses.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "In Express 5, what happens when an async error-handling middleware rejects?",
    "options": [
      "It is ignored because error handlers are synchronous by contract",
      "It becomes the response body verbatim",
      "The original error is always re-sent to the client",
      "The rejection is forwarded onward like other async failures"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 applies its promise forwarding to async layers generally. A rejecting error handler advances the chain with the new rejection reason.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "How should handlers distinguish expected client errors from unexpected server faults before calling next(err)?",
    "options": [
      "By HTTP status range and a code, not by parsing stack traces",
      "Expected errors must never reach error middleware",
      "Only unexpected errors may carry a status",
      "The distinction is impossible in Express"
    ],
    "correctIndex": 0,
    "explanation": "Expected failures get deliberate 4xx statuses and codes, while unexpected faults become generic 500s. Encoding that intent on the error lets one handler respond appropriately.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Why must error middleware that sends a response not also call next(err) afterwards?",
    "options": [
      "It is harmless and always ignored",
      "Calling next(err) after responding forwards to later handlers that may try writing a second response",
      "It deletes the response already sent",
      "next(err) is only legal before routes run"
    ],
    "correctIndex": 1,
    "explanation": "Once a handler ends the response, advancing with an error sends the request down the remaining error chain. Later handlers may attempt illegal writes on a finished response.",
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
    "question": "What file resolves for GET /assets/style.css when static is mounted at /assets?",
    "options": [
      "public/assets/style.css, prefix retained on disk",
      "app root /assets/style.css as a route pattern",
      "public/style.css, because the mount prefix is stripped before lookup",
      "Nothing; mounted static only serves the mount path itself"
    ],
    "correctIndex": 2,
    "explanation": "Path-mounted middleware receives the stripped remainder of the URL. serve-static therefore looks up style.css inside the configured root directory.",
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
    "question": "What does the extensions option of express.static do?",
    "options": [
      "It renames files on disk when served",
      "It limits serving to files with those extensions already present in the URL",
      "It adds downloadable extensions to Content-Disposition",
      "It appends the listed extensions when no exact file matches, such as serving page.html for /page"
    ],
    "correctIndex": 3,
    "explanation": "extensions provides fallback suffixes for extensionless paths. With extensions set to html, /page can resolve to page.html inside the static root.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "How does dotfiles: \"ignore\" differ from dotfiles: \"deny\"?",
    "options": [
      "ignore falls through as if the file were absent, while deny actively rejects with 403",
      "ignore serves the file, deny hides it from listings",
      "deny falls through and ignore rejects with 403",
      "Both options delete dotfiles from disk"
    ],
    "correctIndex": 0,
    "explanation": "ignore makes serve-static behave as though the dotfile does not exist, so later middleware can answer. deny instead refuses the request outright.",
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
    "question": "What is the setHeaders callback of express.static for?",
    "options": [
      "Replacing serve-static entirely with custom logic",
      "Adding or adjusting response headers for each served file",
      "Setting request headers before routing",
      "Configuring the root directory per request"
    ],
    "correctIndex": 1,
    "explanation": "setHeaders runs per file with the response object, so applications can add headers such as X-Content-Type-Options while keeping the default static handling.",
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
    "question": "What does etag: false change for files served by express.static?",
    "options": [
      "It disables caching headers entirely",
      "It forces weak ETags instead of strong ones",
      "It stops generating ETag validators, so conditional requests rely on other headers or refetch",
      "It removes the file extension from serving"
    ],
    "correctIndex": 2,
    "explanation": "The etag option controls validator generation for static responses. Disabling it removes ETag headers even though files are still served normally.",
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
    "question": "Which methods does express.static answer, and what happens to POST requests?",
    "options": [
      "All methods are served from disk",
      "POST is converted to GET internally",
      "Static serving is available only for HEAD",
      "Only GET and HEAD are served; other methods fall through"
    ],
    "correctIndex": 3,
    "explanation": "serve-static passes non-GET and non-HEAD requests onward, since static retrieval is a read operation. A POST route later in the stack can still handle uploads to the same path.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "routing"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "What does maxAge: 0 produce in Cache-Control for static files?",
    "options": [
      "max-age=0, forcing revalidation before reuse",
      "A permanently cacheable response",
      "No Cache-Control header at all",
      "An immutable response that never expires"
    ],
    "correctIndex": 0,
    "explanation": "maxAge is converted to the max-age directive. Zero tells caches the response is immediately stale, so they must revalidate it before serving again.",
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
    "question": "What does the index option default to for directory requests?",
    "options": [
      "false, directories always fall through",
      "index.html, served when a request targets a directory",
      "A directory listing page",
      "The first file alphabetically in the directory"
    ],
    "correctIndex": 1,
    "explanation": "By default serve-static tries index.html inside a requested directory. Disabling the index option makes such requests fall through instead.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Why can static middleware registered before routes shadow a route for the same path?",
    "options": [
      "Routes are deleted when a file exists with the same name",
      "Static runs after routes regardless of registration order",
      "If a file matches, static ends the response and later route layers never run",
      "Shadowing only happens for POST requests"
    ],
    "correctIndex": 2,
    "explanation": "Middleware run in registration order and static sends matching files immediately. A route declared later for the same path is unreachable while the file exists.",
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
    "question": "How should a static root be expressed so it does not depend on the working directory?",
    "options": [
      "As a bare relative name like public",
      "As a URL string starting with https",
      "Relative names are always resolved from the app file",
      "As an absolute path built from the module location, such as path.join(__dirname, \"public\")"
    ],
    "correctIndex": 3,
    "explanation": "Relative roots resolve against process.cwd(), which changes with the launch directory. Anchoring the path to the source file keeps serving stable anywhere.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "deployment"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "What JavaScript type do captured route parameters have when a handler reads them?",
    "options": [
      "Always strings, requiring explicit conversion for numeric use",
      "Numbers when the captured text is numeric",
      "Parsed according to the query parser setting",
      "Booleans for segments that look like flags"
    ],
    "correctIndex": 0,
    "explanation": "Path segments arrive as text, so Express stores strings in req.params even for numeric-looking ids. Handlers convert with Number or parseInt before numeric comparisons.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "request"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "What is the signature of an app.param(\"id\", fn) callback?",
    "options": [
      "Only (value), returning the converted value",
      "(req, res, next, value, name) with the captured value fourth",
      "(req, res) with no way to continue the chain",
      "Identical to error-handling middleware with four response parameters"
    ],
    "correctIndex": 1,
    "explanation": "Param callbacks receive the request, response and next plus the captured value and parameter name. Calling next continues to the handler, while responding ends the request.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "middleware"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "How do multiple named parameters appear in one route match?",
    "options": [
      "Only the last captured parameter is kept",
      "As an array in declaration order with no keys",
      "As separate keys on req.params, one per declared name",
      "Merged into a single concatenated string"
    ],
    "correctIndex": 2,
    "explanation": "Each named segment becomes its own property. A route like /org/:orgId/book/:bookId yields both orgId and bookId entries on req.params.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "What is req.params.id when an optional Express 5 segment groups as /user/{:id} and matches without an id?",
    "options": [
      "The empty string always",
      "null, which JSON encodes as null in params",
      "The literal text {undefined}",
      "undefined, because the segment did not participate"
    ],
    "correctIndex": 3,
    "explanation": "Non-participating optional segments leave the parameter undefined rather than inventing a value. Handlers commonly fall back with || when building responses.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "What does a named wildcard parameter capture from the path remainder?",
    "options": [
      "The whole remaining remainder, slashes included, under its name",
      "Only the final segment after the last slash",
      "Nothing unless the path ends in a file extension",
      "Each segment as a separate numeric key array"
    ],
    "correctIndex": 0,
    "explanation": "A wildcard like *splat consumes everything left in the pathname as one string. Handlers split it themselves when they need individual segments.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "How do route parameters relate to query values that reuse the same name, such as ?id=9 on /user/7?",
    "options": [
      "Query values overwrite params with the same key",
      "They live in separate objects: req.params.id is 7 and req.query.id is 9",
      "Express merges both into req.params",
      "The query value is dropped when names collide"
    ],
    "correctIndex": 1,
    "explanation": "Params come from the path pattern and query from the query string, stored on different request properties. Colliding names coexist without overwriting each other.",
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
    "question": "What role can a param callback play for entity-loading routes?",
    "options": [
      "It only logs and can never affect the response",
      "It replaces the route handler entirely",
      "It can fetch the entity and end with 404 when missing, before the handler runs",
      "It runs after the response is sent"
    ],
    "correctIndex": 2,
    "explanation": "Because param callbacks run before the matched handler, they are natural places to load an entity by id. Missing entities can be rejected there with a 404 response.",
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
    "question": "How is a plus sign inside a path segment treated in req.params?",
    "options": [
      "Decoded to a space, like query strings",
      "Rejected as an invalid character",
      "Converted to a slash separator",
      "Kept as a literal plus, because path decoding differs from form decoding"
    ],
    "correctIndex": 3,
    "explanation": "Plus-as-space is a query and form encoding rule, not a path rule. In a pathname segment, Express keeps the plus character in the captured value.",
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
    "question": "Why might a handler receive req.params from a parent mount when mergeParams is false?",
    "options": [
      "They do not: without mergeParams the child sees only its own route parameters",
      "Parent params always leak into child routers",
      "mergeParams only affects query merging",
      "Parent params appear only in error handlers"
    ],
    "correctIndex": 0,
    "explanation": "The default isolates each router layer: params are those captured by the matched route in that router. Opting into mergeParams is what carries parent values inward.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "router"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "What happens if a param callback sends a response and never calls next()?",
    "options": [
      "The handler still runs after the response",
      "The chain stops, so the route handler is not executed",
      "Express calls the handler on the next tick regardless",
      "The callback is retried until it calls next"
    ],
    "correctIndex": 1,
    "explanation": "Param callbacks gate the handler through next(). Ending the response inside one, such as answering 404 for a missing entity, prevents the handler from running.",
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
    "question": "Which query parser does Express use by default with the extended setting?",
    "options": [
      "Node querystring, producing only flat keys",
      "URLSearchParams with manual nesting",
      "The qs library, parsing bracket notation into nested objects and arrays",
      "No parser until one is installed separately"
    ],
    "correctIndex": 2,
    "explanation": "The default extended mode delegates to qs, so keys like a[b]=1 and tags[]=x build nested structures. The simple mode is the alternative based on querystring.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "What does the simple query parser setting change about bracket keys?",
    "options": [
      "Bracket keys become deeply nested objects",
      "Bracket keys are rejected with 400",
      "Bracket keys are converted to arrays only",
      "Bracket keys stay literal flat names such as \"a[b]\""
    ],
    "correctIndex": 3,
    "explanation": "Simple parsing uses Node querystring, which treats the whole key as one flat name. Nesting behaviour is exclusive to the extended qs-based parser.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "How can an application supply a fully custom query parser?",
    "options": [
      "app.set(\"query parser\", fn) with a function receiving the raw query string",
      "app.use(express.query(fn)) in Express 5",
      "By assigning req.query inside middleware",
      "Custom parsers are not supported at all"
    ],
    "correctIndex": 0,
    "explanation": "The query parser setting accepts a function, which receives the raw query string and returns the object exposed as req.query. This is the hook for bespoke formats.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Why must handlers treat a query value as string-or-array rather than always a string?",
    "options": [
      "Parsers coerce single values to arrays at random",
      "Repeating a key collects its values into an array, while a single key stays a string",
      "Query values alternate type per request",
      "Arrays appear only when the body parser runs"
    ],
    "correctIndex": 1,
    "explanation": "The same key yields a scalar once and an array when repeated. Defensive handlers normalize with Array.isArray before assuming string operations are safe.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "What is req.query for a request whose URL has no query string?",
    "options": [
      "undefined",
      "An empty string",
      "An empty object {}",
      "null, which must be guarded before access"
    ],
    "correctIndex": 2,
    "explanation": "Express always exposes an object for the parsed query, empty when nothing follows the ?. Handlers can destructure it without a presence check.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "What shape does ?tags[]=a&tags[]=b produce with the extended parser?",
    "options": [
      "{\"tags[]\":\"b\"} keeping only the last value",
      "Two separate keys tags_0 and tags_1",
      "A comma-joined string a,b",
      "{\"tags\":[\"a\",\"b\"]} collected in order"
    ],
    "correctIndex": 3,
    "explanation": "Empty brackets are qs array syntax. Both values are collected under tags in submission order, unlike a repeated plain key which also arrays but reads differently in code.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "How are numeric-looking query values represented, such as ?page=2?",
    "options": [
      "As the string \"2\" until the handler converts it",
      "As the number 2 automatically",
      "As booleans when they parse cleanly",
      "Kept raw only with the simple parser"
    ],
    "correctIndex": 0,
    "explanation": "Query parsing works on text and never guesses types. Number conversion is the handler responsibility, which is why comparisons with loose operators often surprise beginners.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "What does the extended parser produce for deeply nested ?a[b][c]=1?",
    "options": [
      "A flat key \"a[b][c]\"",
      "{\"a\":{\"b\":{\"c\":\"1\"}}} nested objects",
      "An error because nesting depth is unsupported",
      "An array containing the string 1"
    ],
    "correctIndex": 1,
    "explanation": "qs interprets each bracket pair as another nesting level. The result mirrors the bracket structure with the string value at the deepest leaf.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Why is trusting arbitrary nested query keys a caution for the extended parser?",
    "options": [
      "Nested keys are always flattened before handlers see them",
      "qs executes key expressions as code",
      "User-controlled bracket keys shape object structure, demanding allow-listing before merging into models",
      "Query keys can set HTTP response headers directly"
    ],
    "correctIndex": 2,
    "explanation": "Bracket notation lets clients dictate object shape. Applications should pick known fields instead of merging req.query wholesale into objects or database filters.",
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
    "question": "Does a POST JSON body key appear in req.query when the URL also has a query string?",
    "options": [
      "Yes, body keys merge into req.query automatically",
      "Only when no body parser is registered",
      "Only for urlencoded bodies",
      "No, req.query reflects only the URL query string; body data lives on req.body"
    ],
    "correctIndex": 3,
    "explanation": "The request sources stay separate: query parsing reads the URL after ?, while body parsers read the payload. Handlers choose the property matching the data they need.",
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
    "question": "Why must body-parsing middleware be registered before the routes that read req.body?",
    "options": [
      "Middleware run in order, so a route registered earlier responds before any parser can populate the body",
      "Parsers only activate after the first route responds",
      "Express loads parsers lazily on restart",
      "Routes copy req.body at registration time"
    ],
    "correctIndex": 0,
    "explanation": "The chain executes in registration order and a responding route stops it. Registering parsers first ensures req.body is populated before handlers inspect it.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "What does the inflate option of a body parser control?",
    "options": [
      "Whether responses are gzipped",
      "Whether compressed request bodies such as gzip are decompressed before parsing",
      "Whether large bodies are streamed to disk",
      "Whether JSON is pretty-printed"
    ],
    "correctIndex": 1,
    "explanation": "With inflate enabled, body-parser checks Content-Encoding and decompresses gzip or deflate payloads before parsing. Clients can therefore send compressed bodies safely.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "performance"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "When does the verify option callback of express.json() run?",
    "options": [
      "After the route handler finishes",
      "Only when parsing fails",
      "After the full raw body is read but before parsing, receiving the buffer",
      "At application startup to validate options"
    ],
    "correctIndex": 2,
    "explanation": "verify receives the raw buffer and encoding before JSON.parse runs. Applications use it to hash payloads for signatures or reject bodies early by throwing.",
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
    "question": "Which forms can the type option of a body parser take to decide what to parse?",
    "options": [
      "Only an exact application/json string",
      "A regular expression over the body content",
      "A boolean enabling or disabling parsing",
      "A string, an array of types, or a matcher function"
    ],
    "correctIndex": 3,
    "explanation": "The matcher can be a single media type, several types in an array, or a function of the request. That flexibility covers vendor JSON types and custom conditions.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "What error status does a body parser produce when the payload exceeds its limit?",
    "options": [
      "413 Payload Too Large, forwarded to error handling",
      "400 Bad Request for every oversized body",
      "500, because limits are server faults",
      "No error; the body is silently truncated"
    ],
    "correctIndex": 0,
    "explanation": "Exceeding the configured limit aborts parsing with a 413 entity-too-large error. Error middleware can map that status to a client-facing response.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "error-handling"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "What happens when express.json() receives malformed JSON?",
    "options": [
      "It leaves req.body empty and continues to the route",
      "It forwards a syntax error with status 400 to error handling",
      "It automatically repairs common JSON mistakes",
      "It sends a 413 response itself"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse failures are wrapped and passed onward as a 400 error. Without error middleware, clients see the built-in error response instead of the route.",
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
    "question": "How do several body parsers coexist for different content types?",
    "options": [
      "Only the first registered parser ever runs",
      "Types must be merged into one parser call",
      "Each parser skips content types it does not match, allowing later parsers to handle theirs",
      "Express routes bodies by path automatically"
    ],
    "correctIndex": 2,
    "explanation": "Matching is by Content-Type, so non-matching parsers call next() without consuming the stream. A JSON parser and a text parser can therefore serve one app.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "What does the reviver option of express.json() receive during parsing?",
    "options": [
      "The raw request stream",
      "The response object for formatting",
      "HTTP headers controlling revival",
      "Each key and value during JSON.parse, allowing transformation of parsed values"
    ],
    "correctIndex": 3,
    "explanation": "reviver is forwarded to JSON.parse as its reviver function. It can convert date strings, uppercase fields, or drop unwanted keys while the object is built.",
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
    "question": "What memory behaviour protects an app that uses the default body parsers with a limit?",
    "options": [
      "The parser buffers the whole matching body in memory up to the limit before parsing",
      "Bodies stream directly to routes without buffering",
      "Bodies are stored on disk automatically",
      "Memory use is unrelated to body size"
    ],
    "correctIndex": 0,
    "explanation": "Built-in parsers accumulate the payload so they can parse and validate it. The limit option is the safeguard that bounds how much one request can buffer.",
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
    "question": "Why does a GET request normally pass through express.json() without error even though it has no body?",
    "options": [
      "The parser invents an empty JSON body for download routes",
      "There is no payload to read or parse, so no syntax error is raised",
      "GET requests are rejected by parsers with 405",
      "The parser only runs on POST routes explicitly"
    ],
    "correctIndex": 1,
    "explanation": "Body parsers read the request stream when a body is present. A bodyless GET simply continues the chain instead of failing JSON parsing.",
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
    "question": "With the default strict mode of express.json(), which top-level JSON values are accepted?",
    "options": [
      "Any JSON value including bare numbers and strings",
      "Only objects, never arrays",
      "Only objects and arrays; primitives are rejected",
      "Only arrays, never objects"
    ],
    "correctIndex": 2,
    "explanation": "Strict mode guards against primitive top-level payloads by requiring an object or array. Bare numbers and strings must opt out with strict false.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Does Content-Type application/json; charset=utf-8 match the default express.json() parser?",
    "options": [
      "No, parameters make the type mismatch",
      "Only when a reviver is supplied",
      "Only for bodies above a minimum size",
      "Yes, matching ignores charset parameters"
    ],
    "correctIndex": 3,
    "explanation": "Media-type matching compares the essence of the header, so charset parameters do not block parsing. Typical clients sending a charset still get parsed bodies.",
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
    "question": "What happens when res.json() is given a circular object graph?",
    "options": [
      "JSON.stringify throws a TypeError that synchronous handling forwards to error middleware",
      "Express detects cycles and breaks them automatically",
      "The circular keys are silently dropped",
      "Express sends a truncated body with 200"
    ],
    "correctIndex": 0,
    "explanation": "res.json relies on JSON.stringify, which cannot serialize cycles. The thrown TypeError inside the handler is caught by Express error handling.",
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
    "question": "How does JSON parsing resolve duplicate member names in one object, such as {\"a\":1,\"a\":2}?",
    "options": [
      "The first value wins and later ones are ignored",
      "The last value wins, as standard JSON.parse semantics dictate",
      "Parsing fails with a duplicate-key error",
      "Both values form an array under the key"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse assigns members in order, so a repeated name overwrites the earlier value. Handlers therefore see only the final 2 for such payloads.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "What does the JSON body parser do with a leading byte-order mark in the payload?",
    "options": [
      "It rejects the body as malformed",
      "It keeps the BOM as part of the first key",
      "It strips the BOM before parsing so the JSON still parses",
      "It forwards the BOM to route handlers"
    ],
    "correctIndex": 2,
    "explanation": "body-parser removes a leading BOM from the buffered text before JSON.parse. Files saved with a BOM therefore parse like ordinary JSON.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "How does res.json() interact with a custom toJSON method on the value being sent?",
    "options": [
      "toJSON is ignored in favour of own enumerable keys",
      "toJSON runs only for Date objects",
      "Express throws when toJSON is present",
      "JSON.stringify honours toJSON, so its return value is serialized"
    ],
    "correctIndex": 3,
    "explanation": "Because res.json delegates to JSON.stringify, standard toJSON hooks apply. Objects can therefore control their wire representation just as with plain stringify.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Outside the strict top-level rule, how are arrays treated by express.json()?",
    "options": [
      "Arrays are accepted as valid top-level bodies",
      "Arrays are rejected like primitives",
      "Arrays are converted to objects with numeric keys",
      "Arrays require the urlencoded parser instead"
    ],
    "correctIndex": 0,
    "explanation": "Strict mode permits both container shapes. A top-level JSON array arrives on req.body as a real array handlers can iterate directly.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Does leading and trailing whitespace around a JSON payload affect parsing?",
    "options": [
      "Whitespace makes the payload malformed",
      "JSON.parse tolerates surrounding whitespace, so padded payloads parse normally",
      "Only trailing whitespace is tolerated",
      "Whitespace is copied into the first string value"
    ],
    "correctIndex": 1,
    "explanation": "The JSON grammar permits insignificant whitespace around the value. Parsers therefore accept padded payloads without changing the resulting data.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "How does media-type matching handle case in Content-Type values for the JSON parser?",
    "options": [
      "Uppercase types never match the parser",
      "Case only matters for vendor suffixes",
      "Type matching is case-insensitive for the media type",
      "The header value is compared byte for byte"
    ],
    "correctIndex": 2,
    "explanation": "MIME essences are case-insensitive and type-is normalizes before comparing. Application/JSON therefore matches the json parser just like the lowercase form.",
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
    "question": "Why can very large integers in a JSON body lose precision in a handler?",
    "options": [
      "Express rounds all numbers in bodies",
      "The parser stores numbers as strings by default",
      "Precision loss happens only in responses",
      "JSON.parse converts numbers to doubles, so integers beyond the safe range lose exactness"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript numbers are IEEE doubles, so integers past 2^53 cannot all be represented exactly. APIs needing big ids should send them as strings.",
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
    "question": "Which Content-Type does express.urlencoded() parse by default?",
    "options": [
      "application/x-www-form-urlencoded",
      "application/json",
      "multipart/form-data",
      "text/plain"
    ],
    "correctIndex": 0,
    "explanation": "The urlencoded parser matches form submissions encoded as name=value pairs. Other media types are skipped for their dedicated parsers to handle.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "What does extended: true delegate parsing to in express.urlencoded()?",
    "options": [
      "Node querystring with flat keys",
      "The qs library, enabling nested objects and arrays from brackets",
      "A hand-written loop splitting on semicolons",
      "The JSON parser as a fallback"
    ],
    "correctIndex": 1,
    "explanation": "Extended mode reuses qs, the same engine behind the extended query parser. Bracket notation therefore builds nested structures from flat form fields.",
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
    "question": "What error arises when a form exceeds the parameterLimit of express.urlencoded()?",
    "options": [
      "400 Bad Request for too many parameters",
      "Silent truncation of extra parameters",
      "413 Payload Too Large forwarded to error handling",
      "A 500 because limits are misconfigured"
    ],
    "correctIndex": 2,
    "explanation": "Crossing parameterLimit aborts parsing with an entity-too-large style error. Error middleware typically maps it to 413 so clients know the form was rejected whole.",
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
    "question": "What does the charset option of express.urlencoded() determine?",
    "options": [
      "The response charset Express sends back",
      "Which content types the parser accepts",
      "The maximum characters per field",
      "How percent-encoded field bytes are decoded into strings"
    ],
    "correctIndex": 3,
    "explanation": "Percent-encoded bytes must be decoded with a character set. The charset option sets that decoding, defaulting to utf-8 for modern form posts.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "How is a plus sign in a urlencoded form value decoded?",
    "options": [
      "Decoded to a space, per form encoding rules",
      "Kept as a literal plus character",
      "Rejected as an invalid value",
      "Converted to a newline"
    ],
    "correctIndex": 0,
    "explanation": "The urlencoded format reserves plus for spaces in field data. That is why names submitted from HTML forms arrive with plus turned back into blanks.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "What value does a bare form field without an equals sign receive, as in flag&x=1?",
    "options": [
      "undefined, and the key is omitted",
      "An empty string value for that key",
      "The literal text flag",
      "true as a boolean flag"
    ],
    "correctIndex": 1,
    "explanation": "A field name with no equals sign still registers, holding an empty string. Presence checks therefore work while content checks see an empty value.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "What shape do indexed keys such as a[0]=x&a[1]=y take under extended parsing?",
    "options": [
      "A flat key literally named a[0]",
      "Separate top-level keys 0 and 1",
      "An array under a, in index order",
      "A nested object with string numeric keys only"
    ],
    "correctIndex": 2,
    "explanation": "qs interprets numeric brackets as array indices. The parsed body thus exposes a real array under a that handlers can iterate positionally.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Why can deeply bracketed form fields be a liability in extended mode?",
    "options": [
      "Brackets force responses to serialize as XML",
      "qs executes bracket contents as JavaScript code",
      "Nested forms cannot be validated at all",
      "Clients dictate nested object shapes, so handlers should allow-list fields before trusting them"
    ],
    "correctIndex": 3,
    "explanation": "Extended parsing turns attacker-controlled key structure into nested objects. Safe handlers extract known fields instead of merging req.body into models wholesale.",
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
    "question": "What does extended: false use instead of qs for form bodies?",
    "options": [
      "Node querystring, keeping bracket keys as literal flat names",
      "The JSON parser with a form fallback",
      "URLSearchParams manually nested",
      "No parser; extended false disables parsing"
    ],
    "correctIndex": 0,
    "explanation": "Non-extended mode parses with querystring, which never interprets brackets. Field names arrive exactly as submitted, brackets included.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Which parser choice fits a classic HTML form posting only flat fields?",
    "options": [
      "express.json() with strict false",
      "express.urlencoded({ extended: false }) for flat querystring parsing",
      "express.raw() plus manual splitting",
      "No parser is needed for form posts"
    ],
    "correctIndex": 1,
    "explanation": "Classic forms send flat name=value pairs, which querystring handles directly. Extended mode adds nesting power those forms do not need.",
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
    "question": "What does upload.single(\"avatar\") populate on the request?",
    "options": [
      "req.files as an array of every file",
      "req.body.avatar containing the file bytes",
      "req.file for the one file sent in the avatar field",
      "A keyed object per field name"
    ],
    "correctIndex": 2,
    "explanation": "single expects exactly one file under the named field and exposes it as req.file. Additional files under other names are not part of this contract.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "How does upload.array(\"photos\", 4) differ from upload.single when files arrive?",
    "options": [
      "It stores files under four different field names",
      "It creates one req.file per request segment",
      "It streams files directly to the response",
      "It collects up to four files from one field into the req.files array"
    ],
    "correctIndex": 3,
    "explanation": "array gathers repeated uploads from a single field into one list, capped by the optional maximum. Handlers iterate req.files for each uploaded file.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "What shape does req.files take after upload.fields([{ name: \"avatar\" }, { name: \"cover\", maxCount: 2 }])?",
    "options": [
      "An object keyed by field name, each value an array of that field files",
      "A flat array of all files",
      "A single req.file for the first field only",
      "req.body entries named avatar and cover"
    ],
    "correctIndex": 0,
    "explanation": "fields groups uploads by their declared names. Code reaches for example the cover files as req.files.cover without mixing fields together.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "What is multer upload.none() for?",
    "options": [
      "Disabling multer for a route entirely",
      "Parsing multipart text fields when no files are expected",
      "Rejecting every multipart request with 400",
      "Deleting uploaded files after handling"
    ],
    "correctIndex": 1,
    "explanation": "none runs the multipart parser for text fields only, populating req.body. Routes accepting forms-with-fields but no attachments use it instead of a generic parser.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "What do the destination and filename callbacks of diskStorage control?",
    "options": [
      "Response headers for the download",
      "Which routes multer applies to",
      "The directory files are written to and the stored filename generated per upload",
      "The multipart boundary string"
    ],
    "correctIndex": 2,
    "explanation": "diskStorage defers those decisions to callbacks receiving the request and file. Together they decide where each upload lands and under what name.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "deployment"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "How can fileFilter reject an upload outright in multer?",
    "options": [
      "By returning false from the route handler",
      "By setting req.file to null afterwards",
      "By throwing inside the route after parsing",
      "By calling its callback with an error, which enters error handling"
    ],
    "correctIndex": 3,
    "explanation": "fileFilter receives a callback: an error value-forward rejects through Express error middleware, while false silently skips the file. Returning values does not drive the decision.",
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
    "question": "How can error middleware tell a file-size rejection from other upload failures?",
    "options": [
      "By checking error.code values such as LIMIT_FILE_SIZE on the MulterError",
      "By comparing the error message text",
      "By inspecting req.file.size afterwards",
      "Errors of different kinds are indistinguishable"
    ],
    "correctIndex": 0,
    "explanation": "MulterError carries a stable code per limit kind. Handlers branch on code, for example LIMIT_FILE_SIZE, instead of fragile message matching.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "What does req.file.mimetype actually guarantee about an upload?",
    "options": [
      "It is sniffed from the file bytes by multer",
      "It is the client-declared part type, which can lie and needs independent validation",
      "It always equals the stored file extension",
      "It is generated from the filename by Express"
    ],
    "correctIndex": 1,
    "explanation": "Multer copies the mimetype declared in the multipart part headers. Because clients control that declaration, security checks must inspect real content too.",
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
    "question": "What is the main operational caution with memoryStorage for uploads?",
    "options": [
      "Files persist across restarts automatically",
      "Multer cannot process images from memory",
      "Whole files buffer in RAM, so size limits are essential",
      "Memory storage skips fileFilter callbacks"
    ],
    "correctIndex": 2,
    "explanation": "Memory storage holds each file buffer in process memory for the handler to consume. Without tight size limits, large uploads can exhaust RAM.",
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
    "question": "Where does a multipart parser get the boundary needed to split form parts?",
    "options": [
      "From a query parameter named boundary",
      "Generated fresh by multer per request",
      "From the first file field name",
      "From the request Content-Type header"
    ],
    "correctIndex": 3,
    "explanation": "Browsers place the boundary token in the multipart Content-Type header. The parser uses it to delimit fields and files inside the body stream.",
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
    "question": "Which request locations can express-validator chains target besides the body?",
    "options": [
      "Query string, route params and headers via query(), param() and header()",
      "Only cookies, because other locations are parsed already",
      "Only the response object",
      "Any location once a body parser has run"
    ],
    "correctIndex": 0,
    "explanation": "Chains select a location explicitly: body(), query(), param(), header() and cookie(). That allows validating ids in the path and filters in the query.",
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
    "question": "What does each error object inside validationResult(req).array() describe?",
    "options": [
      "Only a message string with no context",
      "The failed field path, its value, location and message",
      "A stack trace for the handler",
      "The full request headers"
    ],
    "correctIndex": 1,
    "explanation": "Collected errors carry structured context: where the value came from, which field failed, what was submitted and why it failed. Clients can map messages per field.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "error-handling"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "How does a custom() validator in express-validator signal failure?",
    "options": [
      "By calling res.status() itself",
      "By setting req.invalid = true",
      "By returning false or throwing/rejecting with a message",
      "Custom validators cannot fail a chain"
    ],
    "correctIndex": 2,
    "explanation": "Custom logic reports through its return value or a thrown error, which the chain converts into a validation error. Returning true accepts the value.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "What does oneOf([chainA, chainB]) require for a request to pass?",
    "options": [
      "Both chains must pass completely",
      "Exactly the first chain must be present",
      "No chain may run any sanitizers",
      "At least one of the alternative chains must pass"
    ],
    "correctIndex": 3,
    "explanation": "oneOf expresses either-or input requirements, such as email or phone contact details. Failure of every alternative produces the grouped validation errors.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "What does checkSchema(schemaObject) provide express-validator users?",
    "options": [
      "A declarative object describing fields and their validators and sanitizers",
      "Database schema generation from routes",
      "Automatic HTML form rendering",
      "OpenAPI document generation"
    ],
    "correctIndex": 0,
    "explanation": "checkSchema builds chains from a plain object map of field rules. It suits keeping a whole payload contract readable in one declarative structure.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Why does chain order between trim() and a length validator matter?",
    "options": [
      "Validators always run before sanitizers regardless of order",
      "Steps run left to right, so trimming first validates the trimmed value",
      "Sanitizers are collected and applied after all validation",
      "Order never matters in express-validator"
    ],
    "correctIndex": 1,
    "explanation": "A chain is a pipeline executed in declaration order. Placing trim before isLength measures the cleaned string, while the reverse measures the raw one.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "How does body(\"age\").isInt({ min: 18 }) treat the string \"41\" from JSON or forms?",
    "options": [
      "It fails because age must be a JSON number",
      "It converts and stores a number automatically",
      "It passes, because integer validation accepts numeric strings within the range",
      "It only checks real integers, not strings"
    ],
    "correctIndex": 2,
    "explanation": "Validator.js integer checks work on the string form, so \"41\" satisfies the range test. Conversion to a number remains a separate toInt sanitizer step.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "What does optional() do to the rest of a chain when the field is undefined?",
    "options": [
      "It fails the field as required-missing",
      "It replaces the value with an empty string",
      "It stops the whole middleware chain",
      "It skips the remaining validators and sanitizers for that field"
    ],
    "correctIndex": 3,
    "explanation": "optional marks a field as allowed to be absent. Absent values bypass the following steps instead of producing errors, while present values are still checked.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Do validation chains respond to the client automatically when a value fails?",
    "options": [
      "No, they record errors that a handler must inspect via validationResult",
      "Yes, they send 400 with all errors immediately",
      "Only in production mode",
      "Only when bail() is present"
    ],
    "correctIndex": 0,
    "explanation": "Chains are ordinary middleware that collect failures onto the request. Sending a response is left to application code after checking validationResult(req).",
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
    "question": "What is the role of matchedData(req) after successful validation in a handler?",
    "options": [
      "It returns the entire unfiltered request body",
      "It returns only fields covered by chains, sanitized and ready to trust",
      "It re-runs all validators and reports errors",
      "It serializes errors for the response"
    ],
    "correctIndex": 1,
    "explanation": "matchedData extracts the declared fields after sanitizers have run. Handlers can persist that subset without accepting unvalidated extra properties.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "What is req.cookies when cookie-parser middleware was never registered?",
    "options": [
      "An empty object parsed by Express itself",
      "A raw string of all cookies",
      "undefined, because Express core does not parse Cookie headers into an object",
      "The app.locals cookies by default"
    ],
    "correctIndex": 2,
    "explanation": "Cookie parsing is middleware work, not core Express behaviour. Without cookie-parser, handlers must read the raw header via req.get(\"cookie\") themselves.",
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
    "question": "What default Path does res.cookie give a cookie when no path option is set?",
    "options": [
      "The current route path only",
      "No Path attribute, limited to the setting page document",
      "The value of app.locals.path",
      "Root path /, so it is sent for matching paths site-wide"
    ],
    "correctIndex": 3,
    "explanation": "Express defaults cookie path to /. Browsers consequently attach the cookie to requests across the site rather than only below the responding route.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Why must res.clearCookie repeat the original path option to remove a cookie?",
    "options": [
      "Browsers key cookies by name, path and domain, so mismatched attributes create a different cookie instead of deleting",
      "Clearing ignores options entirely",
      "clearCookie only works on the same route handler",
      "Path is required to sign the deletion"
    ],
    "correctIndex": 0,
    "explanation": "Deletion is itself a Set-Cookie with an expired date for a specific name-path-domain triple. A different path misses the stored cookie and leaves it alive.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "When is a SameSite=Strict cookie withheld by browsers?",
    "options": [
      "Only on cross-site POST requests",
      "On cross-site requests generally, including top-level navigations from another site",
      "Only when the cookie is signed",
      "Never; Strict behaves like Lax with extra flags"
    ],
    "correctIndex": 1,
    "explanation": "Strict forbids cross-site sending in (almost) all contexts, so the classic linked-from-email first visit arrives cookieless. Lax is the variant permitting safe top-level GETs.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "What must accompany SameSite=None for browsers to accept a cookie in modern rules?",
    "options": [
      "httpOnly must be false",
      "A signed value",
      "The Secure attribute, so the cookie only travels over HTTPS",
      "Max-Age under one hour"
    ],
    "correctIndex": 2,
    "explanation": "None is reserved for cross-site contexts such as embeds and requires Secure. A None cookie without Secure is rejected outright by current browsers.",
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
    "question": "How is the maxAge cookie option interpreted by Express?",
    "options": [
      "In seconds, like the Max-Age header value",
      "As an absolute Unix timestamp",
      "Ignored unless expires is also set",
      "In milliseconds, converted to an Expires date and Max-Age seconds"
    ],
    "correctIndex": 3,
    "explanation": "Express accepts maxAge in milliseconds and derives both Expires and Max-Age for the Set-Cookie header. Values like 60000 therefore mean one minute, not hours.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "How are cookie values containing spaces or semicolons handled by res.cookie?",
    "options": [
      "Percent-encoded on setting and decoded back by cookie-parser on reading",
      "Sent raw, breaking header parsing",
      "Rejected with a TypeError",
      "Split into multiple cookies automatically"
    ],
    "correctIndex": 0,
    "explanation": "Express encodes values for safe transport in the header. cookie-parser reverses the encoding, so handlers see the original text with spaces intact.",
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
    "question": "What conditions must a __Host- prefixed cookie satisfy for browsers to accept it?",
    "options": [
      "Signed value and Lax SameSite",
      "Secure set, Path=/, and no Domain attribute",
      "httpOnly false and a short Max-Age",
      "A subdomain-scoped Domain value"
    ],
    "correctIndex": 1,
    "explanation": "The prefix is a browser-enforced contract: HTTPS-only, host-scoped to the exact origin, and sent everywhere on that host. Servers forgery-proof first-party cookies this way.",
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
    "question": "How does a signed cookie protect its value from tampering?",
    "options": [
      "By encrypting the value with the secret",
      "By storing the value server-side",
      "By appending a signature that fails verification if the value changes; the value stays readable",
      "By hashing the cookie name"
    ],
    "correctIndex": 2,
    "explanation": "Signing adds integrity, not confidentiality: anyone can read the value, but altered copies fail verification. Sensitive data still belongs server-side behind an opaque id.",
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
    "question": "What distinguishes a persistent cookie from a session cookie in res.cookie options?",
    "options": [
      "Persistent cookies are always signed",
      "Session cookies live in server memory",
      "Only the cookie name decides persistence",
      "An Expires or Max-Age beyond browser close makes it persistent; omitting both makes a session cookie"
    ],
    "correctIndex": 3,
    "explanation": "Without expiry attributes the browser discards the cookie at session end. Setting Max-Age or Expires extends that lifetime across restarts.",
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
    "question": "How does res.render(\"users/list\") locate its template file?",
    "options": [
      "It resolves users/list inside the views directories and appends the engine extension",
      "It searches the request path segments",
      "It asks the router for a matching route",
      "It loads the file from app.locals.views"
    ],
    "correctIndex": 0,
    "explanation": "View names are file paths relative to the configured views locations. Subdirectories are preserved, and the registered engine extension is appended when omitted.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "What error arises from res.render(\"index\") when no default view engine is set and the name has no extension?",
    "options": [
      "Express renders with JSON automatically",
      "No default engine was specified and no extension was provided",
      "A 404 from the template engine",
      "The process exits at startup"
    ],
    "correctIndex": 1,
    "explanation": "Without an extension Express cannot infer an engine, and without the view engine setting there is no default. Rendering fails until one of the two is supplied.",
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
    "question": "What changes when res.render is given a callback as its third argument?",
    "options": [
      "The callback replaces the template engine",
      "Rendering becomes asynchronous in a different thread",
      "Express hands the rendered HTML or error to the callback instead of sending automatically",
      "Data merging is bypassed entirely"
    ],
    "correctIndex": 2,
    "explanation": "The callback form is the manual mode: the caller decides status, headers and sending after receiving the markup. Omitting it restores automatic sending by res.render.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "In what order are directories searched when the views setting is an array?",
    "options": [
      "Reverse registration order",
      "Parallel lookup with the newest file winning",
      "Only the last directory is ever searched",
      "Array order, using the first directory that contains the view"
    ],
    "correctIndex": 3,
    "explanation": "Express tries each views directory in the order given and uses the first hit. Earlier entries therefore shadow identically named templates in later ones.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "app"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Why must view names in res.render come from server-controlled code rather than raw user input?",
    "options": [
      "Names resolve as file paths, so ../ segments could escape the views area and render unintended templates",
      "User input is always HTML-escaped by engines",
      "Express rejects all userland view names at parse time",
      "Rendering user names only affects the title"
    ],
    "correctIndex": 0,
    "explanation": "A view name becomes a filesystem path under the views directories. Untrusted ../ input can point outside them, making allow-listed template names necessary.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "security"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Who provides layouts and partials in an Express view setup?",
    "options": [
      "Express core merges layout files automatically",
      "The template engine syntax, such as extends and include, composes them from templates",
      "app.locals defines layout files",
      "The router supplies parent templates"
    ],
    "correctIndex": 1,
    "explanation": "Express only finds and renders the named template. Composition features like inheritance and includes belong to the engine language the template is written in.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "In what form is the view engine setting value written?",
    "options": [
      "The full module path including package name",
      "A file name including its extension",
      "An extension without a leading dot, such as pug",
      "A URL to the engine documentation"
    ],
    "correctIndex": 2,
    "explanation": "The setting holds just the extension Express should append and match. It uses that string to find or load the engine for extensionless view names.",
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
    "question": "What Content-Type does a successful res.render response carry?",
    "options": [
      "application/json regardless of template output",
      "No content type, leaving clients to sniff",
      "The template file extension as the type",
      "text/html; charset=utf-8 written before the markup"
    ],
    "correctIndex": 3,
    "explanation": "Rendered views are HTML documents, so Express defaults the response type to text/html with utf-8. Handlers overriding it must do so deliberately.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "How does the views directory relate to the process working directory when set as a relative path?",
    "options": [
      "A relative value resolves against process.cwd(), like other relative paths",
      "It resolves relative to the app entry file automatically",
      "It resolves against the first route file",
      "Relative views settings are rejected"
    ],
    "correctIndex": 0,
    "explanation": "Relative filesystem settings in Express anchor to the current working directory. Deployments therefore prefer absolute joins to avoid cwd surprises.",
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
    "question": "What does rendering a view do about values not present in any locals layer?",
    "options": [
      "Express injects request and response objects automatically",
      "Undefined variables are engine errors or empty output depending on the engine, not supplied by Express",
      "Missing values default to route parameters",
      "Express reads them from query parameters"
    ],
    "correctIndex": 1,
    "explanation": "Express passes merged locals but invents nothing else. Whether a missing name errors or prints blank is decided by the template engine semantics.",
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
    "question": "What property does Express look for on a template engine module to use as its render function?",
    "options": [
      "renderFile",
      "engine",
      "__express",
      "compile"
    ],
    "correctIndex": 2,
    "explanation": "Engine modules expose their file-rendering function as __express. Express calls that property with the path, options and callback when rendering files of its extension.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "What is the first argument passed to a custom engine function?",
    "options": [
      "The template source string",
      "The request object",
      "The response object",
      "The absolute file path of the resolved template"
    ],
    "correctIndex": 3,
    "explanation": "Express hands engines a filesystem path, not contents. The engine reads and compiles the file itself before invoking the callback with output.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "How does a custom engine report a successful render through its callback?",
    "options": [
      "By calling callback(null, html) once rendering completes",
      "By returning the HTML string synchronously",
      "By writing directly to res",
      "By setting options.output"
    ],
    "correctIndex": 0,
    "explanation": "The callback contract is (err, renderedString). Engines invoke it asynchronously when needed and let Express send or forward the result accordingly.",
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
    "question": "What happens when rendering a .pug file with no engine registered, provided the pug package is installed?",
    "options": [
      "Express fails until app.engine is called",
      "Express requires the module named after the extension and uses its __express",
      "Express falls back to plain text rendering",
      "Express downloads the engine from npm automatically"
    ],
    "correctIndex": 1,
    "explanation": "Unregistered extensions are resolved by requiring a package with the extension as its name. Installed engines like pug or ejs therefore work without explicit registration.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Which part of the template file name selects the engine during res.render?",
    "options": [
      "The views directory name",
      "The route that renders it",
      "The file extension, falling back to the default view engine",
      "The first locals key"
    ],
    "correctIndex": 2,
    "explanation": "Engine lookup keys off the resolved file extension. An explicit extension in the view name overrides the default engine setting.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "What extra data do engines receive inside their options argument from Express?",
    "options": [
      "Only the template locals",
      "HTTP headers for the request",
      "The full middleware stack",
      "Settings including views and view engine, plus cache and _locals information"
    ],
    "correctIndex": 3,
    "explanation": "Express augments options with app settings and render metadata before calling the engine. Engines can honour settings.cache to decide compiled-template reuse.",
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
    "question": "What problem does the consolidate.js library solve for Express template engines?",
    "options": [
      "It wraps many engines behind one consistent __express-style interface",
      "It replaces the Express router",
      "It compiles routes into templates",
      "It serves static views directories"
    ],
    "correctIndex": 0,
    "explanation": "Different engines expose different APIs. Consolidate normalizes them so app.engine can register any supported engine through a uniform contract.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "How must an engine that performs asynchronous file reading complete its work?",
    "options": [
      "By returning a promise Express awaits in all versions",
      "By invoking its callback exactly once when reading finishes",
      "By writing to stdout for Express to capture",
      "By calling next() on the request"
    ],
    "correctIndex": 1,
    "explanation": "The engine contract is callback-based. As async work completes, the engine invokes the callback once with either an error or the rendered string.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "async-handlers"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "How does Express signal template caching expectations to an engine in production?",
    "options": [
      "With a special environment header on responses",
      "It never informs engines about caching",
      "Through the cache flag in engine options when view caching is enabled",
      "By setting NODE_ENV inside options only"
    ],
    "correctIndex": 2,
    "explanation": "When view caching is on, Express passes that fact in options so engines can reuse compiled templates. Remote development usually runs with the flag off.",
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
    "question": "Where does an error passed to an engine callback end up in a normal res.render call?",
    "options": [
      "It is printed and rendering continues with empty HTML",
      "It becomes the response body with status 200",
      "It is swallowed if a template partially rendered",
      "It is forwarded to error handling instead of sending a response"
    ],
    "correctIndex": 3,
    "explanation": "Engine callback errors abort rendering and flow into Express error handling. Clients therefore receive an error response rather than partial markup.",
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
    "question": "What is the lifetime of values stored on res.locals?",
    "options": [
      "A single request-response cycle, then discarded",
      "Process lifetime, shared by all visitors",
      "Until the server restarts",
      "Stored in a browser cookie automatically"
    ],
    "correctIndex": 0,
    "explanation": "Each response gets a fresh locals object for its rendering cycle. Values set for one visitor never leak into another visitor request.",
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
    "question": "Why is mutating app.locals from request handlers risky?",
    "options": [
      "app.locals is frozen after startup",
      "app.locals is shared process-wide, so one request mutation affects every later request",
      "Mutations throw in strict mode",
      "app.locals only accepts strings"
    ],
    "correctIndex": 1,
    "explanation": "Application locals live on the long-lived app object. Writing per-request data there races between concurrent users and contaminates later renders.",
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
    "question": "When the same key exists in app.locals, res.locals and render options, which value wins in the template?",
    "options": [
      "app.locals, as the oldest value",
      "res.locals always wins over render options",
      "The render call options, layered last over the others",
      "The first key inserted in object order across all layers"
    ],
    "correctIndex": 2,
    "explanation": "Express merges app locals, then response locals, then the explicit render options. Later layers override earlier ones for duplicate keys.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "How can template helper functions be shared with every view?",
    "options": [
      "Helpers must be inlined in each template",
      "Express exposes helpers via res.locals only per route",
      "Helpers are registered on the router stack",
      "By attaching functions to app.locals"
    ],
    "correctIndex": 3,
    "explanation": "Locals are ordinary values, including functions. Putting a formatter on app.locals makes it callable from all templates for the app lifetime.",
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
    "question": "What pattern supplies the current user to all templates after authentication middleware?",
    "options": [
      "Setting res.locals.currentUser in middleware before routes",
      "Storing users in app.locals at login",
      "Passing locals through the query string",
      "Reading sessions inside templates"
    ],
    "correctIndex": 0,
    "explanation": "An auth middleware can copy the user onto res.locals once per request. Every subsequent render then sees currentUser without per-handler plumbing.",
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
    "question": "What happens to changes made to app.locals after the server starts handling requests?",
    "options": [
      "Later renders are unaffected because locals snapshot at startup",
      "Subsequent renders see the new values because the same object is merged each time",
      "Changes require a restart to register",
      "app.locals becomes read-only after listen"
    ],
    "correctIndex": 1,
    "explanation": "Express reads the live app.locals object during each render merge. Mutations therefore take effect on following requests without any restart.",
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
    "question": "Do res.locals values appear anywhere in a plain res.send(\"text\") response?",
    "options": [
      "Yes, Express appends locals diagnostics",
      "Only if the text matches a view name",
      "No, locals only feed template rendering merging",
      "Locals are serialized into JSON responses too"
    ],
    "correctIndex": 2,
    "explanation": "Locals exist for the render pipeline. Sending a literal string bypasses templates entirely, so stored locals have no effect on that body.",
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
    "question": "Which locals layer suits a one-off page title passed by one handler?",
    "options": [
      "app.locals.title, changed per_handler",
      "res.render settings on the app",
      "Query parameters named title",
      "The options argument of that specific res.render call"
    ],
    "correctIndex": 3,
    "explanation": "Render options are scoped to a single template invocation and win precedence. They are the right vehicle for values unique to that page render.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "How does Express combine app.locals when a sub-app renders through its parent?",
    "options": [
      "The rendering app locals participate in the merged defaults for its views",
      "Sub-app locals completely replace parent locals including settings",
      "Parent locals are unavailable inside sub-apps",
      "Locals merge only on the first request"
    ],
    "correctIndex": 0,
    "explanation": "Rendering merges the locals of the application performing the render. Sub-apps supply their own defaults while parent layers can still align request-scoped values.",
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
    "question": "What happens if res.locals is assigned a non-object such as a string in middleware?",
    "options": [
      "Express converts it to an object automatically",
      "Merging expects an object, so templates may fail or behave unexpectedly",
      "Assignments are silently ignored",
      "It becomes app.locals for all requests"
    ],
    "correctIndex": 1,
    "explanation": "res.locals is created as an object whose properties become template variables. Replacing it wholesale breaks the property-based contract Express relies on.",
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
    "question": "Why do hashed static filenames pair well with very long cache lifetimes?",
    "options": [
      "Hashes compress better than plain names",
      "Hashed files bypass the static middleware",
      "A content change produces a new filename, so cached copies under the old name are never stale for new deploys",
      "Only hashed files may carry ETags"
    ],
    "correctIndex": 2,
    "explanation": "Fingerprinting makes the URL change exactly when content changes. Caches can therefore keep an asset for a year without serving outdated bytes after deploy.",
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
    "question": "How does the maxAge option you pass express.static relate to the Cache-Control header?",
    "options": [
      "It is emitted verbatim as seconds",
      "It sets only the Expires header date",
      "It disables caching when nonzero",
      "Milliseconds in, seconds out in max-age"
    ],
    "correctIndex": 3,
    "explanation": "serve-static accepts maxAge in milliseconds for JavaScript convenience. The emitted Cache-Control max-age directive is converted to whole seconds.",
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
    "question": "What do ETag and Last-Modified validators buy a repeat static-asset request?",
    "options": [
      "A cheap 304 when the cached copy is still current, avoiding re-download",
      "Automatic compression of the file",
      "Server-side rendering of the asset",
      "Permanent storage in the browser"
    ],
    "correctIndex": 0,
    "explanation": "Validators let caches ask whether their copy is fresh. Matching validators yield a bodyless 304, saving transfer while still checking freshness.",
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
    "question": "What is the risk of a one-year Cache-Control on an unhashed stylesheet name?",
    "options": [
      "Browsers reject lifetimes over a day",
      "After a deploy, users keep the stale cached stylesheet because the URL never changed",
      "The server cannot log hits any more",
      "Express deletes the file after a year"
    ],
    "correctIndex": 1,
    "explanation": "Long lifetimes trust the URL to be versioned. Without a fingerprint, deploys cannot force clients to refetch the changed file promptly.",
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
    "question": "Why should public and private asset caching directives differ?",
    "options": [
      "Private assets cannot be compressed",
      "CDNs only cache private responses",
      "Shared caches may store public responses for everyone, while user-specific assets need private or no-store handling",
      "Public assets must be fingerprinted always"
    ],
    "correctIndex": 2,
    "explanation": "Cache-Control visibility tells intermediaries what they may store. Marking personalized assets public risks leaking one user asset to another through a shared cache.",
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
    "question": "What does Cache-Control: no-cache actually permit caches to do?",
    "options": [
      "Never store anything at all",
      "Skip storing only images",
      "Serve stale copies forever",
      "Store the response but revalidate before reuse"
    ],
    "correctIndex": 3,
    "explanation": "no-cache is a revalidation directive, unlike no-store which forbids storage. Stored copies remain usable after a successful freshness check with the origin.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "performance"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Does express.static automatically negotiate a precompressed .gz sibling for Accept-Encoding: gzip?",
    "options": [
      "No, static serving sends the file as-is; compression needs other handling",
      "Yes, it serves filename.gz when present",
      "Only for .js files",
      "Only when maxAge is set"
    ],
    "correctIndex": 0,
    "explanation": "serve-static has no content-encoding variant negotiation. Precompressed siblings require either a compression middleware or CDN rules in front of Express.",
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
    "question": "What capability do static file responses provide for media seeking clients?",
    "options": [
      "Only whole-file GET downloads",
      "Range request support returning partial content with 206",
      "Server-side transcoding on the fly",
      "Automatic chunked streaming of every file"
    ],
    "correctIndex": 1,
    "explanation": "The underlying sender honours Range headers, returning byte ranges with Content-Range. Media players use that to seek without downloading entire files.",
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
    "question": "Why keep secrets and source files out of the static root directory?",
    "options": [
      "Static roots are slower with many files",
      "Express uploads static roots to npm registries",
      "Anything placed there becomes downloadable by URL guesswork from the internet",
      "Secrets slow compression of assets"
    ],
    "correctIndex": 2,
    "explanation": "The static root is a publication boundary: its contents are served verbatim. Configuration and source trees belong elsewhere so they are never web-reachable.",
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
    "question": "How do query-string cache busters such as /app.css?v=2 compare with hashed filenames?",
    "options": [
      "They are identical and interchangeable",
      "Query busters are ignored by all caches",
      "Hashed files cannot be long-cached",
      "Both change the URL on content change, but hashed names also convey content identity in the path itself"
    ],
    "correctIndex": 3,
    "explanation": "Either trick versions the URL, yet fingerprints tie the name to the bytes themselves and survive query-stripping proxies. Both aim to retire stale cached copies on deploy.",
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
    "question": "What is the difference between authentication and authorization in an Express API?",
    "options": [
      "Authentication verifies identity; authorization decides what that identity may do",
      "They are synonyms with different spellings",
      "Authorization verifies passwords and authentication assigns roles",
      "Neither belongs in middleware"
    ],
    "correctIndex": 0,
    "explanation": "Authentication answers who you are, producing statuses like 401 when absent. Authorization answers whether that identity may act, producing 403 when permission is lacking.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "Why are adaptive password hashes such as bcrypt or argon2 preferred over fast hashes like SHA-256?",
    "options": [
      "Fast hashes are longer and harder to store",
      "Adaptive hashes can be made deliberately expensive, slowing offline guessing after a breach",
      "They encrypt passwords reversibly for recovery",
      "They remove the need for salts entirely"
    ],
    "correctIndex": 1,
    "explanation": "Password hashing cost is tunable so each guess is expensive. Fast general-purpose hashes let attackers test billions of candidates per second against a stolen database.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "Why must passwords never be stored in plain text or reversibly encrypted?",
    "options": [
      "Plain text is too long for databases",
      "Encryption is illegal for password storage",
      "A database leak then directly exposes every credential, enabling immediate account takeover",
      "Plain passwords break sessions"
    ],
    "correctIndex": 2,
    "explanation": "Breaches must not hand attackers usable passwords. One-way adaptive hashing means a leaked database yields only expensive guessing work, not instant logins.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "Why do password verification routines avoid early-exit string comparison of secrets?",
    "options": [
      "Early exit is measurably slower in JavaScript",
      "String comparison changes hash values",
      "Early exit corrupts the stored hash",
      "Short-circuit timing can leak how much of a secret matched, so comparisons use constant-time operations"
    ],
    "correctIndex": 3,
    "explanation": "Per-character timing differences can be measured across many attempts. Constant-time comparison and library compare functions deny attackers that side channel.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "What happens to a supplied password during login verification with a bcrypt hash?",
    "options": [
      "It is hashed with the stored salt parameters and compared against the stored hash",
      "It is decrypted and compared as text",
      "It is stored in the session for later checks",
      "It is sent to the database for equality matching"
    ],
    "correctIndex": 0,
    "explanation": "Verification recomputes the candidate hash using parameters embedded in the stored hash. Equality of hashes proves knowledge of the password without ever revealing it.",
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
    "question": "What should a route-guard middleware do when credentials are absent or invalid?",
    "options": [
      "Call next() and let handlers decide",
      "End the response with 401 before protected handlers run",
      "Redirect to the login page for every API client",
      "Set a cookie and continue"
    ],
    "correctIndex": 1,
    "explanation": "Guards short-circuit unauthenticated requests so protected code never executes. APIs answer 401 while browser apps may redirect instead, but the handler still must not run.",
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
    "question": "Why are access tokens typically short-lived beside a separate refresh mechanism?",
    "options": [
      "Short tokens are smaller to transmit",
      "Refresh tokens never need storage",
      "Compromise window shrinks; stolen access expires quickly while refresh grants renewal under control",
      "Expiry removes the need for authorization checks"
    ],
    "correctIndex": 2,
    "explanation": "Bearer tokens act like passwords until expiry. Short access lifetimes bound abuse from a leak, and refresh flows allow silent renewal for legitimate users.",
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
    "question": "What does a second factor add after a correct password in login flows?",
    "options": [
      "A second password stored in the same field",
      "Automatic role elevation",
      "Encryption of the session cookie",
      "Independent proof such as a code from an authenticator app, so a stolen password alone is insufficient"
    ],
    "correctIndex": 3,
    "explanation": "Multi-factor authentication combines knowledge with possession or inherence. Breaching one factor still leaves the attacker blocked at the second check.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "In an OAuth or OpenID Connect login, where is identity actually verified?",
    "options": [
      "By the external identity provider, whose tokens or callbacks the app trusts",
      "By the Express app comparing a local password",
      "By the browser cookie alone without checks",
      "By static file serving"
    ],
    "correctIndex": 0,
    "explanation": "Delegated login outsources credential handling to the provider. Express receives authenticated assertions and maps them to local users or sessions.",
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
    "question": "Why do equal passwords for two users produce different stored bcrypt hashes?",
    "options": [
      "Hashes include the username automatically",
      "Bcrypt includes a unique random salt per hash, so outputs differ even for identical passwords",
      "Bcrypt appends timestamps to outputs",
      "Outputs are randomized by Express sessions"
    ],
    "correctIndex": 1,
    "explanation": "Per-password salts defeat rainbow tables and hide password reuse across accounts. Two users choosing the same password therefore store unrelated hashes.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "What does passport.initialize() add to the Express request pipeline?",
    "options": [
      "It parses cookies for sessions",
      "It registers all strategies automatically",
      "It installs Passport methods such as req.login and req.logout on the request",
      "It starts listening for OAuth callbacks"
    ],
    "correctIndex": 2,
    "explanation": "initialize attaches Passport request helpers and per-request auth state. Strategy execution and session restoration are separate middleware steps built on it.",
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
    "question": "What does passport.session() do on each request after login?",
    "options": [
      "It re-verifies the password every time",
      "It refreshes the strategy access token",
      "It serializes the user again for storage",
      "It restores req.user from the serialized id stored in the session"
    ],
    "correctIndex": 3,
    "explanation": "Login stores a compact user id in the session. session() middleware exchanges that id back into a full req.user via the registered deserializer.",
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
    "question": "What does a Passport strategy encapsulate?",
    "options": [
      "One authentication mechanism such as local passwords or OAuth tokens",
      "Express routing and view rendering",
      "Session cookie signing",
      "Static file serving"
    ],
    "correctIndex": 0,
    "explanation": "Each strategy knows how to extract credentials and verify them for a single scheme. Passport orchestrates strategies uniformly behind authenticate().",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "When does passport.serializeUser run in a password login?",
    "options": [
      "On every incoming request",
      "At login, to choose the value stored in the session",
      "Only during logout",
      "At application startup for all users"
    ],
    "correctIndex": 1,
    "explanation": "Serialization happens once when the session is established. Its output, usually a user id, is what later requests deserialize back into req.user.",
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
    "question": "What does deserializeUser receive on subsequent requests?",
    "options": [
      "The raw password",
      "The full session cookie",
      "The serialized identifier previously stored in the session",
      "The strategy access token"
    ],
    "correctIndex": 2,
    "explanation": "Passport pairs the two functions: serialize picks the stored key at login, deserialize resolves that key to a user on each later request.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "What does passport.authenticate(\"local\", { successRedirect, failureRedirect }) configure?",
    "options": [
      "Only a JSON API response, never redirects",
      "Static asset caching for login pages",
      "The session secret value",
      "Redirect destinations for successful and failed local logins"
    ],
    "correctIndex": 3,
    "explanation": "Options let the middleware complete browser flows itself: successes go one way, failures another. API flows usually omit redirects and handle outcomes manually.",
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
    "question": "What does the success and failure information object in a custom authenticate callback contain?",
    "options": [
      "The authenticated user or failure details such as info messages",
      "HTTP headers only",
      "Router layer internals",
      "Static file metadata"
    ],
    "correctIndex": 0,
    "explanation": "Custom callbacks receive err, user and info arguments. Applications use them to craft errors, audit failures, or return tokens without redirects.",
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
    "question": "Why is passport.session() useless without session middleware registered before it?",
    "options": [
      "Strategies refuse to run globally",
      "It reads the login state from req.session, which only session middleware provides",
      "Cookie parsing replaces sessions entirely",
      "Express mounts sessions automatically in production"
    ],
    "correctIndex": 1,
    "explanation": "Passport stores its serialized user inside the session. Without an upstream session providing req.session, there is nowhere for that state to live.",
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
    "question": "What does req.logout() do in a Passport session flow?",
    "options": [
      "It deletes the user account",
      "It expires all static assets",
      "It clears Passport login state from the session, typically leaving req.user unset",
      "It rotates the app secret"
    ],
    "correctIndex": 2,
    "explanation": "Logout ends the authenticated association for this session. The underlying session may persist, but Passport no longer restores a user from it.",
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
    "question": "How do OAuth strategies in Passport differ from the local strategy at verify time?",
    "options": [
      "They verify stored password hashes",
      "They skip callback confirmation entirely",
      "They store provider passwords locally",
      "They exchange codes or tokens with the provider and verify the returned profile assertions"
    ],
    "correctIndex": 3,
    "explanation": "OAuth strategies delegate credential proof to the provider handshake. Their verify callbacks receive profile data instead of a locally checked password.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "What does the resave option of express-session do when true?",
    "options": [
      "It forces the session to be saved back to the store on every request, even if unmodified",
      "It resends cookies on every static asset",
      "It regenerates the session id per request",
      "It disables the in-memory store"
    ],
    "correctIndex": 0,
    "explanation": "resave true rewrites session data each time, which can keep stores with TTLs from expiring entries. Modern stores usually prefer false and only write changes.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "middleware"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "What does rolling: true change about session cookie expiry?",
    "options": [
      "It deletes cookies after one request",
      "It resets the cookie maxAge on every response, extending active sessions",
      "It makes sessions permanent",
      "It rolls secret values daily"
    ],
    "correctIndex": 1,
    "explanation": "Rolling reissues the cookie with a fresh expiry window while the user is active. Idle sessions still lapse, but busy users are not cut off mid-work.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "What does req.sessionID expose that req.session does not?",
    "options": [
      "The serialized session data object",
      "The store connection details",
      "The current session identifier string for this request",
      "The password hash of the logged-in user"
    ],
    "correctIndex": 2,
    "explanation": "req.session is the data bag; req.sessionID is its key. Logging and debugging commonly print the id beside the data values.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "request"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "What is the default httpOnly behaviour of the express-session cookie?",
    "options": [
      "httpOnly false, scripts may read the id",
      "httpOnly is unsupported in session cookies",
      "It follows SameSite only",
      "httpOnly true by default, hiding the session id from client JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "Session cookies default to HttpOnly so page scripts cannot steal the identifier. That limits exposure if injected script runs on a page.",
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
    "question": "Why call req.session.save(callback) before sending a redirect after mutating the session?",
    "options": [
      "It ensures the store write finishes before the next request that follows the redirect reads it",
      "save() encrypts the session data",
      "save() signs the cookie with a second secret",
      "It is required before any res.send session writes"
    ],
    "correctIndex": 0,
    "explanation": "Store writes are async, so mutating and immediately redirecting can race the follow-up request. Explicit save closes that gap deterministically.",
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
    "question": "What does the unset option with value \"destroy\" control in express-session?",
    "options": [
      "Whether static files are deleted",
      "Whether removing session data deletes the store entry when the session becomes empty",
      "How secrets rotate",
      "Cookie path scoping"
    ],
    "correctIndex": 1,
    "explanation": "When request code deletes properties until the session is empty, unset decides if the store record is destroyed outright. The alternative merely deletes keys from the stored object.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "How can express-session secrets be rotated without logging everyone out?",
    "options": [
      "Secrets cannot be changed safely",
      "Store old secrets in cookies",
      "Pass an array of secrets: new cookies sign with the first while old ones still verify",
      "Regenerate every session at deploy"
    ],
    "correctIndex": 2,
    "explanation": "An array parameter is tried in order for verification while signing uses the current secret. That phasing rotates keys without invalidating live sessions.",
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
    "question": "What is the security purpose of calling req.session.regenerate() at login?",
    "options": [
      "It extends the cookie lifetime",
      "It copies anonymous cart data automatically",
      "It signs the session with a new store",
      "It issues a fresh session id so a pre-login fixation id cannot become the authenticated session"
    ],
    "correctIndex": 3,
    "explanation": "Attackers who plant a known session id before login lose that advantage when the id rotates. Privilege changes deserve a new identifier.",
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
    "question": "What does a server-side session store TTL govern that the cookie cannot?",
    "options": [
      "How long the stored session record survives on the server",
      "How long the browser keeps a session cookie",
      "TCP keep-alive timeouts",
      "Static asset cache lifetimes"
    ],
    "correctIndex": 0,
    "explanation": "Stores expire records independently of browser cookies. A long-lived cookie pointing at an expired record simply starts a fresh empty session.",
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
    "question": "Why can a secure session cookie seem to vanish behind an HTTPS-terminating proxy?",
    "options": [
      "Proxies strip Secure automatically",
      "The app thinks a request is HTTP unless trust proxy is set, so secure cookies and redirects can misbehave",
      "Session stores reject proxied ids",
      "Cookies expire at proxy boundaries"
    ],
    "correctIndex": 1,
    "explanation": "Secure cookies require knowing the external scheme. Without trust proxy, Express sees the plain proxy socket and secure-aware logic keys off the wrong protocol.",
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
    "question": "What does Access-Control-Allow-Methods advertise during a CORS preflight?",
    "options": [
      "Methods the server just used",
      "Only GET by specification",
      "HTTP methods the origin is allowed to use in cross-origin requests",
      "Methods the browser forbids"
    ],
    "correctIndex": 2,
    "explanation": "Preflight responses list permitted verbs so browsers know whether DELETE or PUT may proceed. The cors middleware derives the list from its methods option defaults.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "What role does Access-Control-Request-Headers play in preflight negotiation?",
    "options": [
      "It lists response headers to expose",
      "It carries the origin of the page",
      "It sets cookies for the target",
      "The browser announces non-simple request headers it intends to send"
    ],
    "correctIndex": 3,
    "explanation": "Before sending custom headers, browsers declare them in the preflight. The server answers with Access-Control-Allow-Headers covering what it accepts.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "Why does the cors middleware add Vary: Origin to its responses?",
    "options": [
      "So caches key responses per Origin and never serve one origin allowance to another",
      "To compress origin values",
      "To block the Origin header at proxies",
      "To make preflights redirect"
    ],
    "correctIndex": 0,
    "explanation": "When allowed origins vary per request, shared caches must partition by Origin. Vary instructs them to do exactly that instead of reusing an admission for everyone.",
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
    "question": "What does credentials: true add for allowed cross-origin requests?",
    "options": [
      "A wildcard origin automatically",
      "Access-Control-Allow-Credentials: true so cookies and auth headers may be exposed",
      "Basic auth prompts",
      "Longer cache lifetimes"
    ],
    "correctIndex": 1,
    "explanation": "Credentialed browser requests need explicit permission on both origin and credentials. Combined with a specific allowed origin, cookies can ride cross-origin fetches.",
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
    "question": "What does the maxAge option of cors control?",
    "options": [
      "Session cookie lifetime",
      "Token expiry",
      "How long browsers may cache the preflight result via Access-Control-Max-Age",
      "Static asset caching"
    ],
    "correctIndex": 2,
    "explanation": "Preflight caching reduces round trips for repeated cross-origin calls. maxAge sets that browser-side lifetime in seconds.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "performance"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "How can cors make per-request origin decisions?",
    "options": [
      "Only static strings are supported",
      "Decisions are read from query parameters",
      "Per-request logic requires separate apps",
      "An origin function receives the request origin and decides via callback"
    ],
    "correctIndex": 3,
    "explanation": "The origin option may be a function that inspects the incoming Origin and more. Database-backed allow-lists and subdomain patterns use that hook.",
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
    "question": "What does optionsSuccessStatus on cors configure?",
    "options": [
      "The status code used answering OPTIONS preflights, default 204",
      "Status for successful login routes",
      "Static file success codes",
      "Redirect targets after preflight"
    ],
    "correctIndex": 0,
    "explanation": "Some legacy clients mishandled 204 preflight responses, so the status is configurable. Modern defaults keep the conventional 204 No Content.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "What does CORS not protect against?",
    "options": [
      "Browser JavaScript reading cross-origin responses",
      "Non-browser clients sending requests directly with curl or servers",
      "Exposing custom response headers",
      "Credentialed cross-origin cookie use"
    ],
    "correctIndex": 1,
    "explanation": "CORS is a browser reading policy, not request authentication. Command-line clients ignore it, so authorization must still be enforced server-side.",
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
    "question": "Which origin option forms support matching beyond one exact string?",
    "options": [
      "Only a boolean true wildcard",
      "Objects are the sole supported form",
      "Strings, regular expressions, arrays of either, and callback functions",
      "Origin matching cannot be customized"
    ],
    "correctIndex": 2,
    "explanation": "The cors option accepts several shapes for the same decision. Regexes and arrays cover subdomain families while callbacks handle dynamic allow-lists.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "What does the exposedHeaders option of cors unlock for browser JavaScript?",
    "options": [
      "Sending request cookies cross-origin",
      "Caching preflight answers",
      "Bypassing origin checks entirely",
      "Reading custom response headers such as X-Request-Id from fetch results"
    ],
    "correctIndex": 3,
    "explanation": "Cross-origin scripts see only simple response headers unless others are exposed. exposedHeaders whitelists custom headers for reading.",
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
    "question": "What does a Content-Security-Policy header principally restrict?",
    "options": [
      "Which origins and inline forms may load scripts, styles and other resources in the page",
      "Static asset file sizes",
      "Database query shapes",
      "TLS certificate authorities only"
    ],
    "correctIndex": 0,
    "explanation": "CSP is an allow-list delivered to browsers for resource loading. Tight script-src policies blunt injected script even when markup injection occurs.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "What does Strict-Transport-Security with a long max-age accomplish after a first HTTPS visit?",
    "options": [
      "It encrypts response bodies",
      "It tells browsers to reach the host only over HTTPS for the window",
      "It disables HTTP/2",
      "It signs cookies automatically"
    ],
    "correctIndex": 1,
    "explanation": "HSTS pins future visits to TLS, defeating protocol downgrade tricks. Browsers remember the policy locally for max-age seconds.",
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
    "question": "How do frame protections in Helmet counter clickjacking?",
    "options": [
      "By resizing embedded iframes",
      "By blocking all POST forms",
      "By denying or same-origin-restricting framing through X-Frame-Options or CSP frame-ancestors",
      "By setting cookies HttpOnly"
    ],
    "correctIndex": 2,
    "explanation": "Clickjacking hides a trusted page in a deceptive frame. Frame policies refuse framing except where explicitly allowed.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "What attack shape does X-Content-Type-Options: nosniff prevent?",
    "options": [
      "SQL injection through uploads",
      "Cookie theft via XSS",
      "DNS rebinding",
      "Browsers second-guessing a declared safe type and executing uploaded content as script"
    ],
    "correctIndex": 3,
    "explanation": "Without nosniff, browsers may sniff an uploaded text file as HTML or script. The header orders them to honour the declared type strictly.",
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
    "question": "What privacy leak does Referrer-Policy reduce on outbound navigation?",
    "options": [
      "Full URLs including sensitive path and query data leaking to third-party referrers",
      "Response header exposure to proxies",
      "Cookie sizes on requests",
      "Certificate transparency logs"
    ],
    "correctIndex": 0,
    "explanation": "Referrers can carry tokens and private paths to destination sites. Policies like no-referrer or strict-origin trim what browsers disclose.",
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
    "question": "What does Cross-Origin-Opener-Policy: same-origin accomplish for a served page?",
    "options": [
      "It allows any window to script it",
      "It severs window.opener communication with cross-origin documents, enabling isolation",
      "It compresses responses",
      "It sets session cookie scope"
    ],
    "correctIndex": 1,
    "explanation": "COOP stops cross-origin documents retaining opener handles into the page. Paired with COEP it enables cross-origin isolation features.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "What does Cross-Origin-Embedder-Policy require for cross-origin subresources?",
    "options": [
      "Plain HTTP delivery",
      "No cookies at all",
      "That they send CORP or CORS credentials permission headers",
      "Inline rendering only"
    ],
    "correctIndex": 2,
    "explanation": "COEP blocks embedding no-cors cross-origin resources unless they opt in with CORP or CORS headers. That prevents data exfiltration through crafted embeds.",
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
    "question": "What does the X-DNS-Prefetch-Control header managed by Helmet govern?",
    "options": [
      "DNS record publishing",
      "Static asset expiry",
      "Origin redirect rules",
      "Whether browsers may prefetch DNS for links on the page, defaulted off by Helmet"
    ],
    "correctIndex": 3,
    "explanation": "Prefetches can leak page activity to resolvers before clicks happen. Helmet can switch the whole feature off by default.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "Why package headers behind one helmet() middleware call?",
    "options": [
      "A tested bundle sets many hardening headers consistently before routes respond",
      "One call can set only CSP",
      "Helmet removes the need for HTTPS",
      "It replaces authentication middleware"
    ],
    "correctIndex": 0,
    "explanation": "Hardening headers are easy to miss individually. Helmet applies its sensible defaults as one early layer so routes inherit them.",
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
    "question": "How is an individual Helmet protection disabled or tuned?",
    "options": [
      "By editing node_modules defaults",
      "Through the helmet options object, for example contentSecurityPolicy: false or custom directives",
      "Only with an environment variable",
      "Protections cannot be changed once enabled"
    ],
    "correctIndex": 1,
    "explanation": "Each protection accepts false to disable or an options object to configure. Applications tune CSP directives and HSTS windows this way.",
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
    "question": "What status and default behaviour does express-rate-limit produce once a client exceeds its limit?",
    "options": [
      "A redirect to a pricing page",
      "Silent dropping of the connection with a defined error",
      "429 Too Many Requests and the handler is not run",
      "A 503 from the load balancer layer"
    ],
    "correctIndex": 2,
    "explanation": "Exceeded clients receive 429 before the protected handler executes. The default message explains too many requests were made.",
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
    "question": "How do fixed-window counters in express-rate-limit reset?",
    "options": [
      "Sliding per-request expiry of each hit",
      "Only on server restart",
      "Whenever a response succeeds",
      "At the end of the configured windowMs period for that counter key"
    ],
    "correctIndex": 3,
    "explanation": "Each key counter lives inside a time window and clears when that window elapses. Bursts straddling the boundary can briefly double the effective allowance.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "performance"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "What does the keyGenerator option of express-rate-limit decide?",
    "options": [
      "Which value buckets a client into its own counter, IP by default",
      "The window length per client",
      "The 429 response body",
      "Which routes skip limiting"
    ],
    "correctIndex": 0,
    "explanation": "Default bucketing keys on client IP address. Custom generators key on user ids, api keys, or composites for fairer per-account limits.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "What does skipSuccessfulRequests: true change about counting?",
    "options": [
      "Successful responses bypass the limiter entirely before handlers",
      "2xx responses are not counted toward the limit",
      "Successful clients get higher limits",
      "Failed requests stop being logged"
    ],
    "correctIndex": 1,
    "explanation": "With the option on, only non-successful outcomes consume quota. Login throttles commonly count failures while enjoying free successful sign-ins.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "authentication"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "What does skipFailedRequests: true change about counting?",
    "options": [
      "Errors never reach handlers",
      "Failed clients are never limited",
      "Responses with error status do not consume quota",
      "Counters reset after each error"
    ],
    "correctIndex": 2,
    "explanation": "The mirror option excludes failures from the tally. It suits protecting successful operations while server errors should not punish clients.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "error-handling"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "What headers does standardHeaders: true add to limited responses?",
    "options": [
      "Only a Retry-After timer",
      "Session expiry headers",
      "Static cache directives",
      "RateLimit-Limit, RateLimit-Remaining and RateLimit-Reset style fields"
    ],
    "correctIndex": 3,
    "explanation": "Standard headers tell clients their budget and reset timing in-band. That lets well-behaved clients back off before hitting 429.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "Why do horizontally scaled deployments move rate-limit counters to a shared store?",
    "options": [
      "Per-process counters multiply the effective limit by the instance count",
      "Memory stores cannot count requests",
      "Shared stores compress responses",
      "Redis removes the need for limits"
    ],
    "correctIndex": 0,
    "explanation": "Each process with its own memory counter enforces the limit independently. A shared store makes one budget apply across the whole fleet.",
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
    "question": "Why can IP-based rate limiting be gamed when trust proxy is misconfigured?",
    "options": [
      "IPs cannot be counted",
      "Forged X-Forwarded-For values create fresh buckets per request when overly trusted",
      "Every client shares one bucket",
      "Proxies strip rate limit headers"
    ],
    "correctIndex": 1,
    "explanation": "Trusting client-supplied forwarded headers lets attackers rotate their apparent IP. Correct proxy trust keeps buckets tied to real peers.",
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
    "question": "What does a custom handler option on the limiter replace?",
    "options": [
      "The counting engine",
      "Route registration",
      "The default 429 response with application-shaped output",
      "The window timer"
    ],
    "correctIndex": 2,
    "explanation": "Handlers receive the request when quota is spent. Applications use it to return localized JSON, audit events, or login-specific messaging.",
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
    "question": "What does the validate option in modern express-rate-limit guard against?",
    "options": [
      "Slow database queries",
      "Large static files",
      "CORS origin mistakes",
      "Misconfigurations such as invalid options or unsafe trust-proxy/IPv6 setups"
    ],
    "correctIndex": 3,
    "explanation": "Built-in validation warns or throws on configurations that silently weaken limits. That surfaces proxy and key mistakes at startup instead of under attack.",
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
    "question": "How do parameterized queries prevent SQL injection in Express handlers?",
    "options": [
      "By sending values separately from SQL text so the database never parses them as commands",
      "By escaping quotes in user input manually",
      "By encrypting the whole query string",
      "By limiting query lengths only"
    ],
    "correctIndex": 0,
    "explanation": "Placeholders keep code and data apart at the protocol level. Injection payloads then remain inert values instead of becoming SQL syntax.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "validation"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Why validate and allow-list input types, ranges and lengths at the boundary?",
    "options": [
      "Validation improves JSON formatting",
      "Boundaries keep malformed or oversized data from reaching logic that assumes sane shapes",
      "It removes the need for databases",
      "Validators encrypt sensitive fields"
    ],
    "correctIndex": 1,
    "explanation": "Handlers and queries are safest when fed known shapes. Early allow-list checks convert hostile surprises into ordinary 400 responses.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "validation"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "How do template engines help prevent reflected and stored XSS?",
    "options": [
      "They strip all HTML tags from output",
      "They sandbox the browser",
      "Auto-escaping encodes text insertions so user markup renders as inert characters in HTML contexts",
      "They sign emitted HTML"
    ],
    "correctIndex": 2,
    "explanation": "Contextual escaping neutralizes angle brackets and quotes in interpolated values. Attacker script becomes visible text instead of executable markup.",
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
    "question": "What makes cookie-authenticated state-changing routes attractive CSRF targets?",
    "options": [
      "Cookies are visible to all scripts",
      "Sessions lack expiry",
      "Forms cannot send cookies",
      "Browsers attach cookies automatically, so forged cross-site posts can ride the victim session"
    ],
    "correctIndex": 3,
    "explanation": "Forged requests carry ambient authority without the attacker reading anything. SameSite attributes and anti-CSRF tokens break that automatic trust.",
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
    "question": "What role does npm audit play in keeping an Express app secure?",
    "options": [
      "It reports known vulnerabilities in installed packages so they can be patched",
      "It penalizes large dependencies",
      "It replaces penetration testing",
      "It optimizes bundle sizes"
    ],
    "correctIndex": 0,
    "explanation": "Advisory databases map versions to published flaws. Auditing turns dependency risk into an actionable upgrade list instead of silent exposure.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Why hide stack traces and internals from production error responses?",
    "options": [
      "Stacks are too long for browsers",
      "They reveal file paths, query shapes and library details useful to attackers",
      "Node disables stacks in production automatically",
      "Traces leak through cookies only"
    ],
    "correctIndex": 1,
    "explanation": "Detailed errors are reconnaissance gifts. Production handlers log details server-side and return generic client messages.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "error-handling"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "Why enforce HTTPS redirects or HSTS for production Express sites?",
    "options": [
      "HTTPS makes cookies unnecessary",
      "Redirects speed up static files",
      "Plain HTTP exposes sessions and allows downgrade interception of credentials",
      "HSTS encrypts database traffic"
    ],
    "correctIndex": 2,
    "explanation": "First visits over HTTP can be intercepted before any protections apply. Redirects plus HSTS move traffic onto TLS and keep it there.",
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
    "question": "How do request body size limits reduce denial-of-service risk?",
    "options": [
      "They compress large payloads",
      "They increase timeouts safely",
      "They disable slow routes",
      "They cap memory and work per request before parsing expensive bodies"
    ],
    "correctIndex": 3,
    "explanation": "Unbounded bodies let single requests consume arbitrary memory and CPU. Parser limits make oversized input fail fast and cheaply.",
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
    "question": "What is the principle behind least-privilege database accounts for Express apps?",
    "options": [
      "The app account should hold only permissions its queries need, shrinking breach blast radius",
      "One superuser simplifies operations",
      "Accounts should share the operating system user",
      "Privilege grants improve query speed"
    ],
    "correctIndex": 0,
    "explanation": "A compromised app should not be able to drop tables or read unrelated schemas. Minimal grants turn catastrophic flaws into contained incidents.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "Why store uploads under random generated names outside the executable web root?",
    "options": [
      "Random names compress better",
      "Attackers cannot guess or overwrite paths, and stored files never execute as server code",
      "Generated names sort alphabetically",
      "Express requires random names for multipart"
    ],
    "correctIndex": 1,
    "explanation": "Predictable upload paths invite overwriting and direct execution tricks. Random opaque names plus non-web storage neutralize both.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "file-upload"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "In Express, what is a sub-app?",
    "options": [
      "A separate Node process",
      "A static file directory",
      "An Express application instance mounted inside a parent app as middleware",
      "A compiled template engine"
    ],
    "correctIndex": 2,
    "explanation": "Calling express() twice creates a normal app that can be handed to app.use. The parent then dispatches matching requests into the child application.",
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
    "question": "How do settings resolve inside a mounted sub-app for values it never set itself?",
    "options": [
      "They are always undefined in sub-apps",
      "Sub-apps copy the parent settings object by reference at creation",
      "Only NODE_ENV is inherited",
      "Unset values fall through to the parent app settings after mounting"
    ],
    "correctIndex": 3,
    "explanation": "Mounting links the sub-app settings lookup to the parent. A child can still override individual values locally without losing parent defaults.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "Which app is normally the one calling listen when a sub-app is mounted?",
    "options": [
      "The parent app, which serves requests that dispatch into the sub-app",
      "The sub-app on its own port",
      "Both must listen on the same port",
      "Neither; routers listen themselves"
    ],
    "correctIndex": 0,
    "explanation": "Mounting makes the sub-app middleware inside the parent server. Production entry points listen on the parent and let dispatch route inward.",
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
    "question": "What does req.app refer to inside a sub-app route handler?",
    "options": [
      "Always the outermost parent app",
      "The sub-app handling the current route layer",
      "The router instance",
      "undefined inside sub-apps"
    ],
    "correctIndex": 1,
    "explanation": "Express points req.app at the application whose layer is executing. Sub-app handlers therefore read sub-app settings first, with parent fallback.",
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
    "question": "What happens to requests under a sub-app mount prefix that match no sub-app route?",
    "options": [
      "The sub-app returns its own 404 immediately",
      "The parent restarts matching from the top",
      "They fall through the mount to later parent layers",
      "An error is raised into the parent"
    ],
    "correctIndex": 2,
    "explanation": "A sub-app behaves as middleware, so unmatched requests invoke their outward next. Parent layers registered after the mount can still answer them.",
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
    "question": "How do route paths inside a sub-app relate to the mount prefix?",
    "options": [
      "Routes must repeat the full prefix",
      "The prefix becomes a route parameter",
      "Sub-app routes ignore prefixes entirely",
      "Routes are declared relative to the mount point, with the prefix stripped for matching"
    ],
    "correctIndex": 3,
    "explanation": "Mounting strips the prefix before the sub-app matches its routes. A /panel route inside an app mounted at /admin serves /admin/panel.",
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
    "question": "What does app.use(\"/admin\", adminApp) do to adminApp.locals during renders inside it?",
    "options": [
      "The sub-app locals layer merges for its own renders, with parent values as fallback context",
      "Parent locals replace child locals completely",
      "Locals are disabled in sub-apps",
      "Only the first mounted app may render"
    ],
    "correctIndex": 0,
    "explanation": "Each app keeps its locals object, and rendering uses the executing app layer. Sub-app values therefore lead while inherited settings fill gaps.",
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
    "question": "Why do parent middleware registered before a sub-app mount run for sub-app requests?",
    "options": [
      "Mounting reorders the parent stack",
      "Execution follows registration order, and earlier parent layers run before dispatch inward",
      "Sub-apps replay the whole parent stack",
      "Only error middleware runs before mounts"
    ],
    "correctIndex": 1,
    "explanation": "The parent chain is linear: earlier middleware executes, calls next, then the mount layer hands off. Logging or auth registered first therefore wraps sub-app traffic.",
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
    "question": "Can one parent mount several independent sub-apps at different prefixes?",
    "options": [
      "No, only one sub-app per parent",
      "Only at the root prefix",
      "Yes, each prefix dispatches into its own sub-app",
      "Yes, but they must share one router"
    ],
    "correctIndex": 2,
    "explanation": "Mounting is ordinary middleware registration. Admin, shop and blog sub-apps can coexist under distinct prefixes in one parent.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "What event lets a sub-app adapt itself when mounted into a parent?",
    "options": [
      "listening",
      "route",
      "finish",
      "mount, emitted with the parent app argument"
    ],
    "correctIndex": 3,
    "explanation": "The mount event fires once at app.use time with the parent passed in. Sub-apps use it to inherit configuration or register parent-aware behavior.",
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
    "question": "Which request paths does app.use(\"/api\", fn) match?",
    "options": [
      "/api itself and anything below it, but not /apix",
      "Only the exact path /api",
      "Any path containing the text api",
      "Only paths ending in api"
    ],
    "correctIndex": 0,
    "explanation": "Mount matching respects segment boundaries. The prefix covers the mount point and its subtree while sibling names sharing letters are excluded.",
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
    "question": "What happens to req.url after path-mounted middleware calls next() back to the parent?",
    "options": [
      "It stays stripped of the mount prefix forever",
      "The full original path is restored for subsequent parent layers",
      "It becomes the mount path alone",
      "Express throws away the query string"
    ],
    "correctIndex": 1,
    "explanation": "Stripping is scoped to the mounted layer execution. When control returns outward, Express restores the unstripped URL for the remaining parent stack.",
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
    "question": "Besides a single string, what mount path forms can app.use accept?",
    "options": [
      "Only strings, arrays are invalid",
      "Functions returning booleans",
      "Arrays of paths and regular expressions",
      "Objects with a path property"
    ],
    "correctIndex": 2,
    "explanation": "The path argument shares route-path flexibility: strings, arrays of strings, and RegExp values. Each form matches layers by the same dispatch rules.",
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
    "question": "What is app.use(fn) without a path equivalent to mounting at?",
    "options": [
      "The empty string, matching nothing",
      "/index by default",
      "A fixed /all prefix",
      "Root /, matching every path"
    ],
    "correctIndex": 3,
    "explanation": "Omitting the path defaults to root mounting. Such middleware sees the full unstripped URL and runs for every request reaching it.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "How does mounting an error handler at a path scope its reach?",
    "options": [
      "It only receives errors raised while dispatching under that mount prefix",
      "It catches errors from every route in the app",
      "Mount paths are ignored for error handlers",
      "It catches errors only from static files"
    ],
    "correctIndex": 0,
    "explanation": "Error layers honour their mount path like normal layers. Errors outside the subtree skip a path-mounted handler entirely.",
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
    "question": "What URL does middleware mounted at /api see for a request to exactly /api?",
    "options": [
      "The empty string",
      "A single slash /, the stripped remainder",
      "/api unchanged",
      "undefined until a route matches"
    ],
    "correctIndex": 1,
    "explanation": "Stripping the prefix from the exact mount URL leaves the root remainder. Handlers inside therefore observe url as /. ",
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
    "question": "Can a mount path capture parameters such as app.use(\"/org/:id\", router)?",
    "options": [
      "No, mounts are literal strings only",
      "Only query strings can be captured at mounts",
      "Yes, parameter segments capture values usable downstream when routers merge params",
      "Parameters in mounts always throw"
    ],
    "correctIndex": 2,
    "explanation": "Mount paths are route patterns, so named segments capture like route params. Child routers opting into mergeParams can read those parent captures.",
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
    "question": "How is case treated in mount path matching by default?",
    "options": [
      "Mounts are always case-sensitive",
      "Case matters only for regex mounts",
      "Uppercase mounts never match",
      "Matching is case-insensitive unless case sensitive routing is enabled"
    ],
    "correctIndex": 3,
    "explanation": "Express routing defaults to case-insensitive matching at every layer kind. The case sensitive routing setting tightens mounts and routes alike.",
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
    "question": "Can the same middleware function be mounted at two prefixes in one app?",
    "options": [
      "Yes, each mount registers it independently for its prefix",
      "No, registration consumes the function",
      "Only with a router wrapper",
      "Only sub-apps may mount twice"
    ],
    "correctIndex": 0,
    "explanation": "app.use simply appends layers referencing the function. Mounting twice creates two layers that both invoke it for their respective subtrees.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "What determines which of two overlapping mounts sees a request first?",
    "options": [
      "Longest prefix wins regardless of order",
      "Registration order, subject to fallthrough via next()",
      "Alphabetical mount order",
      "Random dispatch among matches"
    ],
    "correctIndex": 1,
    "explanation": "Layers run in the order registered. An earlier broad mount can intercept or pass control to a later narrower one depending on next().",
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
    "question": "What must Express 4 code do with a rejected promise from an async handler?",
    "options": [
      "Nothing; Express 4 forwards rejections automatically",
      "Return the promise from app.listen",
      "Catch it manually and pass it to next(err), or use an async wrapper",
      "Register it as error middleware"
    ],
    "correctIndex": 2,
    "explanation": "Express 4 does not observe handler promises, so rejections become unhandled. The .catch(next) pattern or wrapper libraries bridge them into the error chain.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "What does Express 5 do differently with promises returned by handlers and middleware?",
    "options": [
      "It ignores returned promises entirely",
      "It converts rejections into 404 responses",
      "It requires explicit .catch(next) still",
      "It forwards rejections to error-handling middleware automatically"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 wraps layer invocation and captures promise rejections. Async code can simply throw or reject and the error chain takes over.",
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
    "question": "How do synchronous throws inside plain handlers behave across Express 4 and 5?",
    "options": [
      "Both versions catch synchronous throws and route them to error middleware",
      "Only Express 5 catches them",
      "Neither version catches throws",
      "Throws crash the process in both"
    ],
    "correctIndex": 0,
    "explanation": "Layer invocation is wrapped in try/catch in both majors. A synchronous throw never needs a manual next(err) to reach error handlers.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "In Express 5, where does a rejection inside an async error-handling middleware go?",
    "options": [
      "It is swallowed completely",
      "Onward to the next error handler or the default handler",
      "Back to the original route handler",
      "To the static file layer"
    ],
    "correctIndex": 1,
    "explanation": "Error handlers are layers too, so their rejections advance the error chain. A fallback error handler or Express default ends the sequence.",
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
    "question": "Why wrap an await in try/catch inside an Express handler even on Express 5?",
    "options": [
      "Express 5 forbids throws in handlers",
      "Catches make promises synchronous",
      "To convert expected failures into deliberate responses instead of generic error handling",
      "It registers error middleware inline"
    ],
    "correctIndex": 2,
    "explanation": "Automatic forwarding is a safety net, not a response design. Local catches let expected failures produce precise statuses and messages.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "What does handlerPromise.catch(next) accomplish in Express 4 async code?",
    "options": [
      "It swallows the rejection silently",
      "It retries the operation once",
      "It converts the promise to a callback API",
      "It forwards the rejection reason into the error chain via next(err)"
    ],
    "correctIndex": 3,
    "explanation": "Attaching catch(next) is the manual bridge Express 4 expects. The rejection reason becomes the argument error handlers receive.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "What can an uncaught async rejection do in an Express 4 app?",
    "options": [
      "Leave the request hanging and potentially crash under Node unhandled-rejection defaults",
      "Always produce a clean 500 automatically",
      "Become a 404 response",
      "Restart the failed route only"
    ],
    "correctIndex": 0,
    "explanation": "Nobody observes the rejected promise, so no response logic runs for that request. Modern Node may also terminate the process on unhandled rejections.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "What is the relationship between async/await throws and rejected promises in handlers?",
    "options": [
      "Awaits convert throws into next(err) automatically in all versions",
      "Throws in async functions reject the returned promise rather than throwing synchronously to the caller",
      "Async functions cannot throw",
      "Throws become syntax errors"
    ],
    "correctIndex": 1,
    "explanation": "An async function always returns a promise, and failures settle it as rejected. Express 5 observes that promise; Express 4 needs the manual catch bridge.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "How does Promise.all failure inside an Express 5 handler surface?",
    "options": [
      "It resolves with partial results and an error array",
      "Express waits for all promises to succeed regardless",
      "It rejects with the failing reason, forwarded to error handling",
      "Failures inside Promise.all are ignored"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all rejects as soon as any member rejects. Awaiting it in the handler therefore throws that reason into the Express 5 error path.",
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
    "question": "Which explicit technique works for async failures in both Express 4 and Express 5?",
    "options": [
      "Returning the error object as JSON",
      "Setting res.status(500) without ending response",
      "Throwing strings instead of Errors",
      "Calling next(err) from a catch block"
    ],
    "correctIndex": 3,
    "explanation": "Manual catch plus next(err) is version-portable error forwarding. It remains the pattern to use when precise control over failures is required.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "What kind of Node stream is an Express response object for streaming purposes?",
    "options": [
      "A writable stream accepting write() chunks and end() completion",
      "A readable stream of request data",
      "A duplex socket wrapper only",
      "Neither readable nor writable"
    ],
    "correctIndex": 0,
    "explanation": "Express responses extend the Node HTTP outgoing message writable stream. Handlers may write chunks incrementally and signal completion with end().",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "When a readable is piped into res with default options, when does the response end?",
    "options": [
      "Only when the handler explicitly calls end later",
      "When the source ends, because pipe defaults end: true for the destination",
      "After the first chunk only",
      "When the client closes the tab"
    ],
    "correctIndex": 1,
    "explanation": "Default pipe finishes the writable when the readable completes. That is why file piping needs no manual res.end() in the common case.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "What does res.flushHeaders() enable before any body chunk is written?",
    "options": [
      "Compression of later chunks",
      "Reading the request body faster",
      "Sending status and headers early, as SSE and progress endpoints require",
      "Ending the response without a body"
    ],
    "correctIndex": 2,
    "explanation": "Flushing commits the header block to the socket immediately. Streaming endpoints use it to establish connections before the first data event arrives.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "Which transfer encoding is used when a streamed response has no known Content-Length?",
    "options": [
      "None, chunking is forbidden",
      "Base64 wrapping of the whole body",
      "HTTP/2 trailers only",
      "Chunked transfer encoding framing each write"
    ],
    "correctIndex": 3,
    "explanation": "Unknown-length HTTP/1.1 bodies stream as chunks until the terminating chunk. Clients reassemble the pieces transparently.",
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
    "question": "What should a sender wait for after res.write(chunk) returns false?",
    "options": [
      "The drain event signalling socket buffer space recovered",
      "The next request",
      "Response finish forever",
      "A timeout of one second always"
    ],
    "correctIndex": 0,
    "explanation": "A false return applies backpressure from the writable side. Respecting drain keeps producer memory bounded under slow clients.",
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
    "question": "Why destroy an upstream readable when the streaming client disconnects?",
    "options": [
      "To send a final chunk",
      "To stop wasted disk and CPU work for a response nobody will read",
      "To trigger Express retries",
      "To reuse the socket for keep-alive bodies"
    ],
    "correctIndex": 1,
    "explanation": "Pipes do not automatically cancel sources on client loss in every setup. Destroying the readable releases file handles and aborts futile generation work.",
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
    "question": "What wire format does a Server-Sent Events producer write per message?",
    "options": [
      "JSON lines only",
      "HTTP trailers per message",
      "event/data field lines terminated by a blank line",
      "Base64 blobs"
    ],
    "correctIndex": 2,
    "explanation": "EventSource parses field lines such as data: payload and dispatches on the empty line. Producers must terminate each frame with a blank separator.",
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
    "question": "Why stream a large file instead of reading it wholly into memory first?",
    "options": [
      "Streaming is always faster on disk",
      "Streaming compresses automatically",
      "Clients receive files only via streams",
      "Memory stays near-constant regardless of file size as chunks flow through"
    ],
    "correctIndex": 3,
    "explanation": "Piping moves bounded chunks from disk to socket without materializing the file. That keeps huge downloads from exhausting process memory.",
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
    "question": "What error does writing to a response raise after res.end() completed it?",
    "options": [
      "ERR_STREAM_WRITE_AFTER_END from the writable stream",
      "It silently appends a second body",
      "A 404 for the finished route",
      "Nothing; end is idempotent for writes"
    ],
    "correctIndex": 0,
    "explanation": "Finished writables reject further writes with a stream error. Handlers guard late callbacks to avoid writing after completion.",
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
    "question": "How does Node stream pipeline() improve on a manual pipe for Express responses?",
    "options": [
      "It buffers everything before sending",
      "It propagates errors and destroys all involved streams on failure, reporting through its callback",
      "It disables backpressure handling",
      "It only works for files"
    ],
    "correctIndex": 1,
    "explanation": "pipeline wires cleanup semantics pipes traditionally lack. Failures anywhere tear down the chain and surface once through the callback.",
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
    "question": "What does a numeric trust proxy setting such as 1 mean?",
    "options": [
      "Trust any number of proxy hops",
      "Trust proxies on port 1",
      "Trust only the nearest single hop before taking forwarded values",
      "Disable forwarded headers entirely"
    ],
    "correctIndex": 2,
    "explanation": "The number counts trusted hops outward from the socket peer. With 1, Express believes the closest proxy and derives client data from its forwarded chain position.",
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
    "question": "What form can a custom trust proxy function take?",
    "options": [
      "It receives response objects only",
      "A string naming one domain",
      "No custom logic is supported",
      "A function of address and optional ip returning whether that hop is trusted"
    ],
    "correctIndex": 3,
    "explanation": "Function form delegates each hop decision to application code. It receives the candidate address so policies can trust specific networks only.",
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
    "question": "Which predefined subnet names may trust proxy accept?",
    "options": [
      "loopback, linklocal and uniquelocal",
      "internal, public and global",
      "localhost, intranet, extranet",
      "Home, office, vpn"
    ],
    "correctIndex": 0,
    "explanation": "Express understands named ranges covering loopback, link-local and unique-local addresses. They are handy when proxies live on those private spans.",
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
    "question": "Why is trust proxy true unsafe when Express is directly internet-facing?",
    "options": [
      "It slows forwarded parsing",
      "Any client can forge X-Forwarded-* headers and appear as arbitrary IPs, protocols or hosts",
      "It exposes the session secret",
      "It disables secure cookies globally"
    ],
    "correctIndex": 1,
    "explanation": "Blanket trust treats client-supplied headers as fact. Attackers exploit that to spoof identities in logs, quotas and access checks.",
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
    "question": "Under what condition does X-Forwarded-Proto determine req.protocol?",
    "options": [
      "Always, even with no trust setting",
      "Only for websocket upgrades",
      "When the hop transmitting it is trusted by the trust proxy setting",
      "Only on port 443 sockets"
    ],
    "correctIndex": 2,
    "explanation": "Forwarded proto is believed only across trusted hops. That lets TLS termination report https correctly without opening spoofing to untrusted clients.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "Which forwarded header supplies req.hostname behind a trusted proxy?",
    "options": [
      "X-Forwarded-For",
      "X-Real-IP",
      "Forwarded-Proto",
      "X-Forwarded-Host"
    ],
    "correctIndex": 3,
    "explanation": "The host variant carries the public authority the client used. Trusted deployments surface it as hostname with any port removed.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "In req.ips, which end of the chain appears first?",
    "options": [
      "The closest proxy, with the list walking outward to the client",
      "The original client, always last to first reversed",
      "Alphabetical address order",
      "Direct socket peer excluded or included by trust rules"
    ],
    "correctIndex": 0,
    "explanation": "proxyaddr orders forwarded addresses from the nearest hop outward. req.ip then picks the first entry still considered trustworthy under the setting.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "What does properly configuring trust proxy enable besides req.ip?",
    "options": [
      "Only faster static serving",
      "req.protocol, req.secure and req.hostname reflecting external values",
      "Automatic CORS approval",
      "Database connection pooling"
    ],
    "correctIndex": 1,
    "explanation": "The same trust decision governs the forwarded header family. Correct hops make protocol, host and client IP all describe the external request.",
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
    "question": "What must the reverse proxy itself send for trust proxy to have anything to read?",
    "options": [
      "The Express port number",
      "Session cookies for clients",
      "X-Forwarded-For, X-Forwarded-Proto and X-Forwarded-Host headers set by the proxy",
      "The app secret in headers"
    ],
    "correctIndex": 2,
    "explanation": "Express can only trust data that arrives. Proxy configuration must append the forwarded headers or the app merely sees the proxy peer.",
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
    "question": "How does req.socket.remoteAddress behave behind a trusted proxy?",
    "options": [
      "It follows X-Forwarded-For like req.ip",
      "It becomes undefined behind proxies",
      "It equals Server header values",
      "It remains the direct TCP peer, typically the proxy, regardless of trust"
    ],
    "correctIndex": 3,
    "explanation": "Trust settings affect Express header interpretation, not the underlying socket. The direct connection peer stays visible through the socket address.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "How do Node cluster workers share one listening port for an Express app?",
    "options": [
      "Workers share the server handle from the primary and the kernel distributes connections",
      "Each worker binds a different port and the primary proxies",
      "Only the primary accepts sockets and forwards requests",
      "Workers take turns binding over time"
    ],
    "correctIndex": 0,
    "explanation": "Forked workers inherit the listening socket, so all can accept on the same port. The operating system scheduler hands each connection to a worker.",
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
    "question": "How many workers is a CPU-bound Express cluster commonly forked with?",
    "options": [
      "One per incoming connection",
      "Roughly one per CPU core",
      "Twice the number of routes",
      "A fixed hundred regardless of hardware"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript executes on one core per worker, so matching cores uses the machine without obvious oversubscription. IO-bound apps may tune beyond that baseline.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "Why does per-process in-memory state become unreliable across cluster workers?",
    "options": [
      "Workers cannot hold variables",
      "Cluster serializes all state through the primary",
      "Each worker has separate memory, so requests landing elsewhere see different state",
      "State is shared through the listening socket"
    ],
    "correctIndex": 2,
    "explanation": "Connections are distributed without affinity guarantees. Counters, caches and memory sessions therefore diverge unless moved to shared stores.",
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
    "question": "What can a cluster primary do when a worker exits unexpectedly?",
    "options": [
      "Nothing; the port closes permanently",
      "Restart the whole machine",
      "Promote a route handler to primary",
      "Fork a replacement worker to restore capacity"
    ],
    "correctIndex": 3,
    "explanation": "The primary supervises children via exit events. Respawning replacements is the standard self-healing pattern for crashed workers.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "How do cluster primary and workers communicate short messages?",
    "options": [
      "Through IPC process.send and message events",
      "Through shared HTTP routes",
      "Via static files on disk",
      "Through environment variables after startup"
    ],
    "correctIndex": 0,
    "explanation": "Forked workers get an IPC channel to the primary. Coordination messages such as worker-ready notices ride that channel.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "Which properties identify a process role in modern Node cluster code?",
    "options": [
      "primary is set on workers only",
      "cluster.isPrimary in the primary and cluster.isWorker in workers",
      "process.role strings",
      "app.isCluster booleans"
    ],
    "correctIndex": 1,
    "explanation": "Modern Node exposes isPrimary and isWorker predicates on the cluster module. Entry points branch server startup on the primary check.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "What does a graceful worker disconnect do in cluster terms?",
    "options": [
      "It immediately kills in-flight sockets",
      "It promotes the worker to primary",
      "It stops the worker accepting new connections while finishing current work",
      "It duplicates the worker"
    ],
    "correctIndex": 2,
    "explanation": "Disconnect severs IPC and new-connection intake without aborting active requests. Supervisors use it during rolling restarts and shutdowns.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "graceful-shutdown"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "What does clustering not fix for a single slow synchronous Express handler?",
    "options": [
      "CPU saturation across the fleet",
      "Port sharing",
      "Worker supervision",
      "The blocked event loop of the worker handling that request"
    ],
    "correctIndex": 3,
    "explanation": "Other workers stay responsive, but the unlucky worker stalls until the blocking code finishes. Fixing synchronous bottlenecks still matters locally.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "How does PM2 cluster mode relate to the Node cluster module?",
    "options": [
      "PM2 forks multiple app instances across cores with its own supervision, outside in-process cluster code",
      "PM2 replaces Express routing",
      "PM2 only runs tests",
      "PM2 disables worker processes"
    ],
    "correctIndex": 0,
    "explanation": "Process managers can fork N copies of the app script themselves. That achieves core utilization without application code calling cluster.fork.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "How are connections balanced among cluster workers sharing a socket?",
    "options": [
      "Express routes round-robin by user id",
      "The kernel accepts pending connections across waiting workers without app-level guarantees",
      "The primary forwards each request manually",
      "Workers bid based on queue length"
    ],
    "correctIndex": 1,
    "explanation": "Shared-socket accept distribution happens below Express. Affinity for a given client is therefore not guaranteed by vanilla clustering.",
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
    "question": "Which signal do containers and orchestrators typically send first when stopping an Express process?",
    "options": [
      "SIGKILL, with no chance to clean up",
      "SIGHUP always",
      "SIGTERM, requesting graceful termination",
      "SIGPIPE"
    ],
    "correctIndex": 2,
    "explanation": "SIGTERM asks the process to shut down voluntarily. Only after a grace timeout does the platform escalate to SIGKILL.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "What does server.close(callback) change about new connections?",
    "options": [
      "It instantly destroys every socket",
      "It pauses the event loop",
      "It redirects traffic to other ports",
      "It stops accepting new connections and calls back when existing ones finish"
    ],
    "correctIndex": 3,
    "explanation": "close() drains rather than aborts: listeners shut while established connections complete. The callback signals that the socket is fully drained.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "What is the risk of calling server.closeAllConnections() during shutdown?",
    "options": [
      "It destroys active connections, aborting in-flight requests clients may retry",
      "It only removes idle sockets",
      "It extends the grace period",
      "It duplicates responses"
    ],
    "correctIndex": 0,
    "explanation": "Forceful socket destruction trades correctness for speed at the deadline. It is a fallback after draining had its chance, not the opening move.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "performance"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "What does server.closeIdleConnections() close during draining?",
    "options": [
      "Database pools",
      "Idle keep-alive sockets between requests, leaving active ones alone",
      "Listening ports on other processes",
      "Static file handles"
    ],
    "correctIndex": 1,
    "explanation": "Idle keep-alive sockets can otherwise hold server.close open indefinitely. Closing only idle ones unblocks shutdown without interrupting work.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "performance"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "Why should a readiness endpoint start failing as soon as shutdown begins?",
    "options": [
      "To trigger a crash loop",
      "To delete health records",
      "So load balancers stop sending new traffic while in-flight work drains",
      "To rotate session secrets"
    ],
    "correctIndex": 2,
    "explanation": "Draining works best when inflow stops early. Failing readiness removes the instance from rotation before the listener even closes.",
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
    "question": "What role does a shutdown timeout play after SIGTERM?",
    "options": [
      "It lengthens every request",
      "It retries the same request",
      "It disables signal handling",
      "After it expires, remaining connections are forced closed or the process is killed"
    ],
    "correctIndex": 3,
    "explanation": "Grace periods bound how long draining may take. Expiry escalates to forceful teardown so deploys cannot hang forever.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "What ordering keeps database pools safe during Express shutdown?",
    "options": [
      "Drain HTTP requests first, then close pools used by those handlers",
      "Close pools first, then HTTP",
      "Both orders are equivalent always",
      "Pools should never be closed"
    ],
    "correctIndex": 0,
    "explanation": "In-flight handlers may still query while responses finish. Closing the pool after the HTTP drain avoids spurious query failures mid-request.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "Why guard signal handlers against running shutdown twice?",
    "options": [
      "Signals cannot repeat",
      "A second signal during draining should not restart cleanup or exit mid-drain inconsistently",
      "Guards speed up signal delivery",
      "Node deduplicates listeners automatically"
    ],
    "correctIndex": 1,
    "explanation": "Operators and platforms may signal repeatedly. Idempotent handlers turn repeats into no-ops or immediate exits by policy rather than double cleanup.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "When should an Express shutdown handler call process.exit explicitly?",
    "options": [
      "Immediately on signal, before draining",
      "Never; event loops always empty promptly",
      "After cleanup completes or a forced timeout expires",
      "Only on SIGINT from a terminal"
    ],
    "correctIndex": 2,
    "explanation": "Explicit exit is the final step once servers and pools are closed. Calling it early defeats the purpose of graceful draining.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "What happens to a brand-new connection arriving after server.close() begins?",
    "options": [
      "It is accepted and queued indefinitely",
      "It is routed to another worker automatically",
      "It becomes a websocket upgrade",
      "The listener is closed, so new connections are refused"
    ],
    "correctIndex": 3,
    "explanation": "Closing stops intake at the socket level. Only pre-existing connections continue until they finish or the deadline forces them closed.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "What is express-generator actually for?",
    "options": [
      "A scaffolding CLI that creates an Express project skeleton with conventional structure",
      "A production runtime dependency",
      "A replacement for app.listen",
      "A database migration tool"
    ],
    "correctIndex": 0,
    "explanation": "The generator writes starter files once; applications do not depend on it afterwards. It encodes conventions for app wiring, routes, views and static assets.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "What role does bin/www play in a generated application?",
    "options": [
      "It renders all templates",
      "It is the executable entry point that creates the HTTP server and starts listening",
      "It stores uploaded files",
      "It defines every route"
    ],
    "correctIndex": 1,
    "explanation": "bin/www requires app.js, normalizes the port, creates the http.Server and handles listen errors. Separating it keeps app.js testable without binding a port.",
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
    "question": "What does the generated app.js typically wire up out of the box?",
    "options": [
      "Only a JSON API with database models",
      "Authentication and sessions by default",
      "Views, logging, parsers, static files, routers, 404 and error handlers in conventional order",
      "Cluster workers"
    ],
    "correctIndex": 2,
    "explanation": "The scaffold demonstrates the standard middleware sequence for a server-rendered app. Developers then prune or extend those layers for their product.",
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
    "question": "What does the generator --view option choose?",
    "options": [
      "The production hostname",
      "The port bin/www binds",
      "The CSS preprocessor",
      "The template engine dependencies and starter views included in the scaffold"
    ],
    "correctIndex": 3,
    "explanation": "View choices such as pug or ejs install the matching engine package and add example templates. Without the option, no templating is preconfigured.",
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
    "question": "What kind of starter wiring does the generator --css option influence?",
    "options": [
      "Whether a CSS preprocessor such as Sass is set up with starter stylesheets",
      "Response compression",
      "Cookie encryption",
      "Session storage"
    ],
    "correctIndex": 0,
    "explanation": "CSS options include the chosen preprocessor tooling and compiled stylesheet layout. The default plain CSS scaffold remains available without it.",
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
    "question": "How are starter routes organized in a generated app?",
    "options": [
      "All routes inside bin/www",
      "Small router modules under routes/, such as index and users",
      "One file per HTTP header",
      "Generated SQL files"
    ],
    "correctIndex": 1,
    "explanation": "routes/index.js and routes/users.js show the modular router pattern the generator promotes. app.js mounts each at its prefix.",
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
    "question": "What does the generated npm start script execute?",
    "options": [
      "nodemon watching views",
      "The generator CLI again",
      "node ./bin/www to boot the scaffolded server",
      "A production cluster supervisor"
    ],
    "correctIndex": 2,
    "explanation": "The start script points at the generated executable entry. Running npm start therefore starts the HTTP server on the configured port.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "What caution applies to generator --force use in an existing directory?",
    "options": [
      "It speeds up scaffolding safely",
      "It deletes node_modules automatically",
      "It forces production mode",
      "It can overwrite existing files with fresh scaffold content"
    ],
    "correctIndex": 3,
    "explanation": "Force overcomes exists checks that protect prior work. Running it blindly in a tended project can clobber hand-written files.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Why keep generated app.js separate from its listening code?",
    "options": [
      "So tests can import the app without binding a port, while bin/www owns startup",
      "So templates render faster",
      "So routes register twice",
      "So static files compress"
    ],
    "correctIndex": 0,
    "explanation": "Importing app.js must be side-effect-light for supertest and similar tools. Listening belongs to the entry executable, not the wiring module.",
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
    "question": "What supporting files does the generator commonly drop into a new project?",
    "options": [
      "Only package.json",
      "A .gitignore alongside manifest and folders for views, public assets and routes",
      "Compiled dist bundles",
      "Production certificates"
    ],
    "correctIndex": 1,
    "explanation": "Scaffolds include housekeeping files so a fresh repo starts sensibly. The ignore file keeps local artifacts such as node_modules out of commits.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "Why should tests import an Express app without binding a listening port?",
    "options": [
      "Ports slow down supertest",
      "Supertest cannot read listening apps",
      "Importing a listening server collides across parallel suites and hangs test runs",
      "Apps must listen before any route registers"
    ],
    "correctIndex": 2,
    "explanation": "A pure app export lets supertest drive requests in memory with no socket management. Keeping listen() in the entry point avoids port conflicts and open handles.",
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
    "question": "What extra state does a supertest agent maintain between requests?",
    "options": [
      "Database connections",
      "Template caches",
      "Session store contents server-side",
      "Cookies, like a tiny browser jar for the test session"
    ],
    "correctIndex": 3,
    "explanation": "Plain request calls are stateless, while an agent remembers Set-Cookie values. Login flows that rely on cookies therefore test correctly through agents.",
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
    "question": "Why bind test servers to port 0 when a real socket is needed?",
    "options": [
      "The OS assigns a free ephemeral port, avoiding collisions between parallel suites",
      "Port 0 is always fastest",
      "Express ignores port 0 and uses lan discovery",
      "Port 0 enables HTTPS in tests"
    ],
    "correctIndex": 0,
    "explanation": "Fixed ports clash when suites run concurrently. Ephemeral assignment guarantees each server gets its own reachable address.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Why must test servers be closed in teardown?",
    "options": [
      "Close speeds up assertions",
      "Open listeners and keep-alive sockets keep Jest-style runners alive after assertions finish",
      "Closing updates routes automatically",
      "Servers leak memory per assertion"
    ],
    "correctIndex": 1,
    "explanation": "A listening socket is an open handle that prevents process exit. Closing it in afterAll lets the runner finish instead of timing out.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "graceful-shutdown"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "What do dependency seams such as app.locals services enable in Express tests?",
    "options": [
      "Faster template rendering",
      "Automatic route discovery",
      "Handlers can run against stub databases and services injected per suite",
      "Cookie-free authentication"
    ],
    "correctIndex": 2,
    "explanation": "Reading collaborators from a replaceable location lets tests swap real infrastructure for fakes. The same handlers then run deterministically offline.",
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
    "question": "Why chain multiple .expect calls in one supertest assertion flow?",
    "options": [
      "Each expect gets ignored in favor of the last",
      "Expects register routes",
      "Chaining closes the server automatically",
      "Status, headers and body can all be verified in one readable request assertion"
    ],
    "correctIndex": 3,
    "explanation": "Supertest expectations accumulate on the fluent chain until awaited or ended. That keeps status and payload checks together at the call site.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "response"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Which non-happy paths deserve explicit Express route tests?",
    "options": [
      "404s, validation failures, auth rejections and 500 error handling",
      "Only successful GETs matter",
      "Only static assets",
      "Error paths cannot be tested with supertest"
    ],
    "correctIndex": 0,
    "explanation": "Bugs concentrate at boundaries where contracts become errors. Covering statuses and error bodies pins behavior users actually depend on.",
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
    "question": "How does awaiting a supertest chain differ from using .end(callback)?",
    "options": [
      "Awaiting is only for non-Express servers",
      "The chain is thenable, so tests can await it (or pass it the same end callback style)",
      "Awaiting skips assertions",
      "Callbacks are required in modern supertest"
    ],
    "correctIndex": 1,
    "explanation": "Supertest requests implement a thenable interface for async tests. Either style completes the request and runs expectations before assertions continue.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "async-handlers"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "What kind of tests do supertest route checks represent?",
    "options": [
      "Pure unit tests of math helpers",
      "Browser end-to-end tests with rendering",
      "HTTP-level integration tests exercising middleware, routing and handlers together",
      "Load tests"
    ],
    "correctIndex": 2,
    "explanation": "Supertest drives the real app stack over HTTP semantics without a browser. It validates contracts between layers rather than isolated functions.",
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
    "question": "Why set deterministic environment values before importing the app in tests?",
    "options": [
      "Tests ignore configuration files",
      "Environment only affects deployment",
      "Imports snapshot process.env automatically",
      "Settings like env, secrets and view paths are read at import and startup time"
    ],
    "correctIndex": 3,
    "explanation": "Modules often capture configuration when loaded. Establishing test env first prevents suites from inheriting developer machine settings.",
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
    "question": "Why should deployed Express config such as port and secrets come from environment variables?",
    "options": [
      "Platforms inject differing values per environment without rebuilding or editing code",
      "Environment variables are faster to parse",
      "Code cannot contain numbers larger than limits",
      "Express requires env reads for routing"
    ],
    "correctIndex": 0,
    "explanation": "Twelve-factor style config separates deployment values from the artifact. The same build runs on laptop, staging and production by changing only its environment.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "What does npm ci guarantee that npm install does not in CI deploys?",
    "options": [
      "It skips lockfile verification",
      "It installs exactly the locked tree and fails loudly on lockfile drift",
      "It compiles native modules twice as fast",
      "It ignores devDependencies"
    ],
    "correctIndex": 1,
    "explanation": "Clean installs from the lockfile make builds reproducible. Mismatches fail fast instead of silently deploying untested dependency combinations.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "How do rolling deploys avoid downtime for Express instances?",
    "options": [
      "All instances stop at once briefly",
      "Traffic halts during route registration",
      "New instances start and take traffic while old ones drain and retire",
      "The port is rebound by each version sequentially"
    ],
    "correctIndex": 2,
    "explanation": "Replacement instances overlap with predecessors under the balancer. In-flight work drains from old processes while new ones already serve.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "Where should production secrets for a deployed Express app live?",
    "options": [
      "Committed in app.js constants",
      "Inside public static files",
      "As default values in README examples",
      "In environment or secret stores injected at runtime, never in source control"
    ],
    "correctIndex": 3,
    "explanation": "Repositories leak and persist in history. Runtime injection keeps credentials out of commits and allows rotation without code changes.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "What does NODE_ENV=production change inside Express behavior?",
    "options": [
      "It enables view caching defaults and hides error stack details",
      "It starts clustering automatically",
      "It disables all middleware",
      "It forces HTTPS locally"
    ],
    "correctIndex": 0,
    "explanation": "Production mode trades debuggability for speed and safety. Template caching turns on and final-handler output becomes generic.",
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
    "question": "What must be externalized before an Express app can scale horizontally statelessly?",
    "options": [
      "Route definitions",
      "Sessions, uploads and caches that were held in process memory",
      "The package.json scripts",
      "Static template files only"
    ],
    "correctIndex": 1,
    "explanation": "Any instance must be able to serve any request. Shared stores for session and file state make instances interchangeable behind a balancer.",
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
    "question": "How does TLS termination at a reverse proxy change the deployed Express socket?",
    "options": [
      "Express must still terminate TLS itself",
      "TLS is disabled entirely",
      "The proxy handles HTTPS externally while Express listens plain HTTP internally",
      "Sessions become insecure automatically"
    ],
    "correctIndex": 2,
    "explanation": "Many platforms terminate certificates at the edge proxy. Express then needs trust proxy and forwarded headers to reconstruct external facts.",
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
    "question": "Why pin a Node.js version in engines or .nvmrc for deploys?",
    "options": [
      "Newer Node is always slower",
      "Express routes require fixed versions",
      "Pinning enables clustering",
      "CI, local machines and production then run the same runtime semantics"
    ],
    "correctIndex": 3,
    "explanation": "Runtime drift creates works-on-my-machine failures. A declared version makes every environment provision the same Node.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "Why log Express production output to stdout/stderr instead of rotating files locally?",
    "options": [
      "Platforms collect standard streams centrally and containers are ephemeral",
      "Files cannot store logs",
      "Stdout compresses logs",
      "Files slow down responses"
    ],
    "correctIndex": 0,
    "explanation": "Deployed instances are replaced freely, so local files disappear with them. Streaming to the platform collector survives instance churn.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "logging"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "What belongs in a deployment health strategy beyond a bare 200?",
    "options": [
      "Only process existence",
      "Liveness for restart decisions plus readiness reflecting dependencies and draining state",
      "Database contents echoed publicly",
      "Static file listings"
    ],
    "correctIndex": 1,
    "explanation": "Different consumers need different signals. Liveness decides restarts while readiness decides traffic routing during startup and shutdown.",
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
    "question": "What kind of logging does morgan specialize in for Express apps?",
    "options": [
      "Database query tracing",
      "Static asset minification reports",
      "HTTP request access logging, one line per response cycle",
      "Template compile errors only"
    ],
    "correctIndex": 2,
    "explanation": "Morgan is request-logging middleware emitting method, path, status and timing lines. It complements application logs rather than replacing them.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "Which fields does the morgan combined format add beyond common?",
    "options": [
      "Request body JSON",
      "Session contents",
      "Response ETags",
      "Referrer and user-agent fields in Apache combined style"
    ],
    "correctIndex": 3,
    "explanation": "Combined extends the common log line with referer and user-agent. That extra context helps analyze traffic sources and client types.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "How are custom morgan tokens declared for custom formats?",
    "options": [
      "morgan.token(name, fn) registers a named token usable in formats",
      "app.set(\"morgan token\", fn)",
      "Tokens must be edited into morgan source",
      "Tokens are read from environment variables"
    ],
    "correctIndex": 0,
    "explanation": "The token registry is the extension point for request-derived values. Once named, formats can interpolate them like built-in tokens.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "What does the morgan stream option control?",
    "options": [
      "Request body streaming",
      "The writable destination lines are written to instead of process.stdout",
      "Response chunk sizes",
      "Static file serving"
    ],
    "correctIndex": 1,
    "explanation": "A stream option redirects log output to files or other writable objects. That is how file-based access logs are produced in deployments.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "What is morgan skip used for in production setups?",
    "options": [
      "Skipping route registration",
      "Skipping response bodies",
      "Suppressing selected requests such as noisy health checks from the log",
      "Skipping authentication middleware"
    ],
    "correctIndex": 2,
    "explanation": "A predicate can exclude predictable high-frequency probes. That keeps access logs focused on meaningful traffic.",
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
    "question": "What changes with morgan immediate: true?",
    "options": [
      "Requests bypass other middleware",
      "Bodies are captured in logs",
      "Status tokens become exact earlier",
      "The line logs on arrival instead of when the response finishes"
    ],
    "correctIndex": 3,
    "explanation": "Immediate mode records entry-time facts only. Response-dependent tokens such as status and response-time are unavailable in that early line.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "Why prefer structured JSON logs with levels in larger Express services?",
    "options": [
      "Levels and fields let collectors filter errors and join request context mechanically",
      "JSON logs are shorter always",
      "JSON disables timestamps",
      "Levels replace health endpoints"
    ],
    "correctIndex": 0,
    "explanation": "Machine-readable records route cleanly through aggregators. Severity levels separate paging-worthy failures from routine access traces.",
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
    "question": "What does a correlation request-id add across Express logs?",
    "options": [
      "Faster static serving",
      "One identifier tying middleware, handler and downstream log lines for a single request",
      "Automatic retries",
      "Cookie sharing between users"
    ],
    "correctIndex": 1,
    "explanation": "Generated or propagated ids make scattered lines joinable. Debugging multi-layer requests becomes a lookup instead of timestamp archaeology.",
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
    "question": "Which request data must never be written to access or application logs?",
    "options": [
      "HTTP methods and paths",
      "Status codes",
      "Passwords, authorization headers, tokens and session secrets",
      "Response times"
    ],
    "correctIndex": 2,
    "explanation": "Logs are widely retained and copied. Credential material in log lines creates a second breach surface beyond the database itself.",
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
    "question": "Why register request logging early in the middleware stack?",
    "options": [
      "Early logging disables compression",
      "Routes cannot run without loggers",
      "Early layers receive static assets first",
      "It captures downstream errors and full response timing for routes registered after it"
    ],
    "correctIndex": 3,
    "explanation": "Logging on response finish needs to wrap the handlers it measures. Registering morgan first ensures failures inside routes still produce lines.",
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
    "question": "How does the compression middleware decide to gzip a response?",
    "options": [
      "It checks Accept-Encoding and size against its threshold before encoding",
      "It compresses every response unconditionally",
      "Only static files are ever compressed",
      "Compression ignores client support"
    ],
    "correctIndex": 0,
    "explanation": "The middleware negotiates encoding capability first, then applies an economically sensible size threshold. Unsupported clients receive identity bodies.",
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
    "question": "Why skip compression for tiny responses?",
    "options": [
      "Tiny bodies cannot be gzipped",
      "Header overhead and CPU can exceed savings on very small payloads",
      "Clients reject small compressed bodies",
      "Thresholds are required by HTTP"
    ],
    "correctIndex": 1,
    "explanation": "Compression framing adds bytes and work. Below the threshold, identity delivery is cheaper than encoding a handful of bytes.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "response"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Why does compression filtering usually skips images and archives?",
    "options": [
      "They are too large to stream",
      "Browsers forbid their compression",
      "Already-compressed binary formats gain little and waste CPU trying",
      "Filters exist only for JSON"
    ],
    "correctIndex": 2,
    "explanation": "Entropy-coded media is already near its floor size. Attempting gzip again burns CPU for negligible or negative gains.",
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
    "question": "What resource does production view caching save on repeated renders?",
    "options": [
      "Database connections",
      "TLS handshakes",
      "Cookie parsing",
      "Template file reads and compilation work in the engine"
    ],
    "correctIndex": 3,
    "explanation": "Cached engines reuse compiled templates instead of re-reading and recompiling per request. Production mode enables that by default.",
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
    "question": "Why does synchronous file or crypto work in handlers hurt every concurrent user?",
    "options": [
      "It blocks the single-threaded event loop so no other request progresses",
      "It uses more disk space",
      "It disables keep-alive",
      "It forces JSON parsing"
    ],
    "correctIndex": 0,
    "explanation": "Node handlers share one event loop per process. Synchronous long work freezes timers, sockets and all other requests behind it.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "How does asynchronous IO improve Express throughput without extra cores?",
    "options": [
      "It makes disk drives faster",
      "While one request waits on IO, the event loop serves others instead of idling",
      "It precomputes responses",
      "It removes the need for databases"
    ],
    "correctIndex": 1,
    "explanation": "Non-blocking operations release the thread during waits. Concurrency comes from overlap rather than parallel CPU execution.",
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
    "question": "What does a database connection pool buy a busy Express app?",
    "options": [
      "Rewritten queries automatically",
      "Unlimited concurrent queries",
      "Reused connections avoid repeated TCP and auth setup per request",
      "Automatic schema migrations"
    ],
    "correctIndex": 2,
    "explanation": "Pools keep a bounded set of warm connections and lend them out. That cuts setup latency while capping database pressure.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "deployment"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "How does HTTP keep-alive reduce latency for assets and APIs?",
    "options": [
      "It compresses headers",
      "It enlarges responses",
      "It caches routes in memory",
      "Sockets are reused across requests, skipping repeated TCP and TLS setup"
    ],
    "correctIndex": 3,
    "explanation": "Connection reuse amortizes handshake costs over many requests. Browsers opening parallel asset fetches benefit most clearly.",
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
    "question": "What tradeoff does disabling ETags make?",
    "options": [
      "Saving hash CPU while losing conditional-request bandwidth savings",
      "Faster TLS everywhere",
      "Larger static files only",
      "No tradeoff exists"
    ],
    "correctIndex": 0,
    "explanation": "ETag generation costs a hash per response, but validators save full-body transfers on repeats. Busy static endpoints usually keep the validators.",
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
    "question": "Why paginate large list endpoints instead of serializing everything?",
    "options": [
      "Pagination compresses JSON better",
      "Bounded payloads cap serialization, memory and transfer time per request",
      "Clients legally require pages",
      "Databases forbid full selects"
    ],
    "correctIndex": 1,
    "explanation": "Unbounded results grow linearly with data and punish everyone. LIMIT/OFFSET or cursor pages keep response cost predictable.",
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
    "question": "Where do the core Express request and response TypeScript interfaces originate?",
    "options": [
      "In the express package runtime source",
      "Generated by tsc from app.listen",
      "In @types/express-serve-static-core, re-exported through @types/express",
      "In the Node.js built-in types only"
    ],
    "correctIndex": 2,
    "explanation": "Express ships JavaScript, so community types live in DefinitelyTyped. The serve-static-core package holds Request and Response, with @types/express layering app APIs above them.",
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
    "question": "In what order do the main Request generics appear in recent @types/express?",
    "options": [
      "Body, params, query, response",
      "Query, body, params, locals",
      "Only one generic exists, the rest are inferred",
      "Params, response body, request body, request query"
    ],
    "correctIndex": 3,
    "explanation": "The signature is Request<P, ResBody, ReqBody, ReqQuery, LocalsObj>. Most confusion comes from the response body sitting second, before the request body.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "What does the RequestHandler type describe in @types/express?",
    "options": [
      "A handler or middleware function over typed req, res and next parameters",
      "Only the listen callback",
      "Static file serving options",
      "Template engine functions"
    ],
    "correctIndex": 0,
    "explanation": "RequestHandler<P, ResBody, ReqBody, ReqQuery, Locals> models a route handler signature. Annotating variables with it checks handler compatibility at assignment time.",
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
    "question": "How is a custom property such as req.user added to the Express Request type?",
    "options": [
      "By casting req to any at every use",
      "By interface merging in a declare module block for express-serve-static-core",
      "By extending the Response interface",
      "By adding fields to app.locals types"
    ],
    "correctIndex": 1,
    "explanation": "Declaration merging augments the core Request interface with new members. Code elsewhere then sees req.user as properly typed instead of any.",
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
    "question": "How does Response<ResBody> constrain res.json at compile time?",
    "options": [
      "It accepts any value in all modes",
      "It converts mismatched bodies at runtime",
      "The json argument must be assignable to ResBody when the generic is supplied",
      "It only affects status codes"
    ],
    "correctIndex": 2,
    "explanation": "Typed responses turn contract drift into compile errors. Supplying the generic makes json() check payloads against the declared body shape.",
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
    "question": "What is the parameter shape of express NextFunction?",
    "options": [
      "(err?: Error) but declared to accept any next argument",
      "It returns the next route path string",
      "It requires a response argument",
      "A callable taking an optional error and returning void"
    ],
    "correctIndex": 3,
    "explanation": "NextFunction models the continuation passed to layers. Calling it bare advances normally, while passing an error switches into error handling.",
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
    "question": "What type does the express() factory return in TypeScript annotations?",
    "options": [
      "Application (also exported as the Express interface alias era)",
      "Router",
      "http.Server",
      "RequestHandler"
    ],
    "correctIndex": 0,
    "explanation": "The app object is typed as Application with get, use, set and listen methods. http.Server appears only from the listen call return value.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "app"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "What does express.Router() return in the TypeScript declarations?",
    "options": [
      "An Application instance",
      "A Router object with verb and use methods, mountable as middleware",
      "A plain function with no methods",
      "A Promise<Router> needing await"
    ],
    "correctIndex": 1,
    "explanation": "Router is its own interface distinct from Application. Its verb methods register routes without app-level settings like listen.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "router"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "What type do route parameter values have in the default ParamsDictionary?",
    "options": [
      "number for numeric segments",
      "string[] for every parameter",
      "string values indexed by parameter name",
      "unknown requiring casts everywhere"
    ],
    "correctIndex": 2,
    "explanation": "Params are captured text, mirrored by an index signature of strings. Handlers convert explicitly when arithmetic is needed.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "Why does modern TypeScript code write import express from \"express\" with @types/express installed?",
    "options": [
      "Express 5 ships native ESM named exports only",
      "Type-only imports replace runtime imports",
      "The types bundle the runtime implementation",
      "CommonJS interop settings map the export-assigned module to a default import"
    ],
    "correctIndex": 3,
    "explanation": "The declarations use export = express, and modern module settings synthesize the default binding. Runtime behavior is unchanged; only binding syntax differs.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "app"
    ]
  },
  {
    "id": 901,
    "type": "practical",
    "question": "With PORT=8080 in the environment, which port does this code bind?\n\n```\napp.set(\"port\", process.env.PORT || 3000);\napp.listen(app.get(\"port\"));\n```",
    "options": [
      "8080, read back from the port setting at startup",
      "3000, because the fallback always wins",
      "A random ephemeral port",
      "It fails because listen needs a literal number"
    ],
    "correctIndex": 0,
    "explanation": "process.env.PORT supplies 8080, which is stored in the port setting and then read back by app.get for listen, so the server binds 8080.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 902,
    "type": "practical",
    "question": "What does GET /flag send with this setup?\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/flag\", (req, res) => res.send(String(app.enabled(\"trust proxy\"))));\n```",
    "options": [
      "\"undefined\"",
      "\"true\", because enable set the boolean setting",
      "\"false\", because no proxy header arrived",
      "A 500 error from enabled()"
    ],
    "correctIndex": 1,
    "explanation": "enable() stores true for the setting with the same name, and enabled() reports that boolean back as the string true.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "proxy"
    ]
  },
  {
    "id": 903,
    "type": "practical",
    "question": "What does GET /admin/info send for this sub-app?\n\n```\nconst admin = express();\nadmin.get(\"/info\", (req, res) => res.send(admin.path() || \"root\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"root\", because sub-apps report an empty path",
      "\"/info\", from the matched route",
      "\"/admin\", the path where the sub-app was mounted",
      "\"/admin/info\", the full request path"
    ],
    "correctIndex": 2,
    "explanation": "Mounting records /admin as the sub-app mount path, which app.path() returns inside its handlers regardless of the inner route matched.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 904,
    "type": "practical",
    "question": "What happens when this handler runs and views/page.pug does not exist?\n\n```\napp.render(\"page\", { title: \"Hi\" }, (err, html) => {\n  if (err) return res.status(500).send(\"render failed\");\n  res.send(html);\n});\n```",
    "options": [
      "Express sends a 404 automatically",
      "The process crashes because render has no callback form",
      "An empty 200 page is sent",
      "The callback receives err and the handler sends 500 render failed"
    ],
    "correctIndex": 3,
    "explanation": "app.render reports template lookup failures through its callback error argument. The handler branches on err and answers 500 with its own message.",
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
    "question": "What is logged when this sub-app is mounted at /admin?\n\n```\nadmin.on(\"mount\", (parent) => console.log(\"parent ready\", Boolean(parent)));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"parent ready true\", once, with the parent app passed in",
      "Nothing, mount events fire only at startup",
      "\"parent ready false\" on every request",
      "An error because on() is not an app method"
    ],
    "correctIndex": 0,
    "explanation": "Mounting emits the mount event a single time on the sub-app and passes the parent application, so Boolean(parent) is true in the log line.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "sub-apps"
    ]
  },
  {
    "id": 906,
    "type": "practical",
    "question": "What does this code print after the server starts?\n\n```\nconst server = app.listen(0);\nserver.on(\"listening\", () => console.log(server.address().port > 0));\n```",
    "options": [
      "false, because port 0 means no listener",
      "true, because the OS assigned a concrete ephemeral port above 0",
      "0, printed as the bound port",
      "It never prints because listening never fires"
    ],
    "correctIndex": 1,
    "explanation": "Port 0 asks the OS for a free ephemeral port. Once listening fires, address().port holds the assigned number, which is greater than zero.",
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
    "question": "How is the body of GET /data formatted with this setting?\n\n```\napp.set(\"json spaces\", 4);\napp.get(\"/data\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "Compact, with no spaces at all",
      "Wrapped in the jsonp callback",
      "Pretty-printed with four-space indentation",
      "Sent with status 400 because spaces need a header"
    ],
    "correctIndex": 2,
    "explanation": "The json spaces setting controls res.json indentation. Setting it to 4 makes the payload pretty-printed with four spaces per level.",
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
    "question": "What header is absent from GET /data with this configuration?\n\n```\napp.set(\"etag\", false);\napp.get(\"/data\", (req, res) => res.send(\"hello\"));\n```",
    "options": [
      "Content-Type",
      "Content-Length",
      "Date",
      "ETag, because generation was disabled"
    ],
    "correctIndex": 3,
    "explanation": "Setting etag to false turns off ETag generation for responses, so no ETag header is emitted even though the body is still sent normally.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 909,
    "type": "practical",
    "question": "What does the ready callback observe when this server binds successfully?\n\n```\napp.listen(3000, \"127.0.0.1\", () => console.log(\"ready\", app.get(\"env\")));\n```",
    "options": [
      "It runs once listening, printing ready plus the env setting",
      "It runs before the socket is bound",
      "It runs only after the first request",
      "It never runs because host is the third argument"
    ],
    "correctIndex": 0,
    "explanation": "listen accepts an optional hostname and a callback invoked on the listening event. By then app.get(\"env\") still returns the configured environment name.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 910,
    "type": "practical",
    "question": "What does a conditional repeat request receive after this custom generator is installed?\n\n```\napp.set(\"etag fn\", (body) => `\"v${body.length}\"`);\napp.get(\"/d\", (req, res) => res.send(\"abc\"));\n```",
    "options": [
      "A weak ETag derived from the byte length by Express defaults",
      "The strong tag \"v3\", from the custom function applied to the body",
      "No ETag, because custom functions only apply to res.json",
      "A 500 because etag fn expects a string setting"
    ],
    "correctIndex": 1,
    "explanation": "The etag fn setting replaces the default generator and receives the body. For the three-character body it returns the tag \"v3\".",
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
    "question": "What does GET /two send with this registration?\n\n```\napp.get([\"/one\", \"/two\"], (req, res) => res.send(\"either\"));\n```",
    "options": [
      "404, because arrays are invalid route paths",
      "\"one\", the first entry of the array",
      "\"either\", because both paths share the handler",
      "A redirect to /one"
    ],
    "correctIndex": 2,
    "explanation": "An array path registers the same handler under each pattern, so /two matches just like /one and receives the either response.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 912,
    "type": "practical",
    "question": "What does GET /user/abc receive with this constrained parameter?\n\n```\napp.get(\"/user/:id(\\d+)\", (req, res) => res.send(req.params.id));\napp.use((req, res) => res.status(404).send(\"no user route\"));\n```",
    "options": [
      "200 with body abc",
      "400 with a parameter validation error",
      "200 with an empty id",
      "404 with body no user route, because the digits constraint fails"
    ],
    "correctIndex": 3,
    "explanation": "The inline (\\d+) expression is part of matching: abc is not all digits, so the route is skipped and the request falls through to the 404 handler.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 913,
    "type": "practical",
    "question": "What does POST /book send here?\n\n```\napp.route(\"/book\")\n  .get((req, res) => res.send(\"show\"))\n  .post((req, res) => res.send(\"created\"));\n```",
    "options": [
      "\"created\", from the post handler on the same route object",
      "\"show\", because get was chained first",
      "405 from the route() helper",
      "404, because route() only supports GET"
    ],
    "correctIndex": 0,
    "explanation": "Chaining registers each verb on the shared route for /book. A POST request dispatches to the post handler and sends created.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 914,
    "type": "practical",
    "question": "A client sends HEAD /thing and only this handler exists. What does it observe?\n\n```\napp.get(\"/thing\", (req, res) => res.send(\"payload\"));\n```",
    "options": [
      "404 with no headers from the handler",
      "200 headers with Content-Length 7 but no body bytes",
      "200 with the full payload body",
      "405 Method Not Allowed"
    ],
    "correctIndex": 1,
    "explanation": "HEAD falls back to the GET handler, but HTTP forbids a body in HEAD responses. The client sees the handler headers and zero payload bytes.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "request"
    ]
  },
  {
    "id": 915,
    "type": "practical",
    "question": "What is req.params.splat for GET /files/a/b.txt here?\n\n```\napp.get(\"/files/*splat\", (req, res) => res.send(req.params.splat));\n```",
    "options": [
      "\"a\" only, the first extra segment",
      "\"*.txt\", the unmatched extension",
      "\"a/b.txt\", everything after /files/",
      "undefined, because wildcards capture nothing"
    ],
    "correctIndex": 2,
    "explanation": "The named wildcard captures the whole remainder of the path, including slashes, under splat. Here that remainder is a/b.txt.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 916,
    "type": "practical",
    "question": "What does GET /users send with this optional-segment route in Express 5?\n\n```\napp.get(\"/users/{:id}\", (req, res) => res.send(req.params.id || \"list\"));\n```",
    "options": [
      "404, because the id segment is missing",
      "An empty 200 body",
      "A startup error for the brace syntax",
      "\"list\", because the optional group matched empty"
    ],
    "correctIndex": 3,
    "explanation": "The braces make the segment optional in path-to-regexp v8. Without an id the handler runs and the fallback expression sends list.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 917,
    "type": "practical",
    "question": "What does GET /dup send with two identical routes where the first responds?\n\n```\napp.get(\"/dup\", (req, res) => res.send(\"first\"));\napp.get(\"/dup\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "\"first\", because matching stops at the responding handler",
      "\"second\", because later registrations win",
      "\"firstsecond\", concatenated bodies",
      "A duplicate route error at startup"
    ],
    "correctIndex": 0,
    "explanation": "Routes are consulted in registration order and the first handler ends the response. The identical second route is never reached for this request.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 918,
    "type": "practical",
    "question": "What does GET /abe send with this RegExp route?\n\n```\napp.get(/^\\/ab(cd)?e$/, (req, res) => res.send(\"matched\"));\n```",
    "options": [
      "404, because RegExp paths cannot match",
      "\"matched\", because the optional group may be absent",
      "A startup error for regex routes in Express 5",
      "{\"0\":\"cd\"} as the response body"
    ],
    "correctIndex": 1,
    "explanation": "The (cd)? group is optional in the expression, so /abe still matches the RegExp route. The handler runs and sends its matched body.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 919,
    "type": "practical",
    "question": "What does GET /item send when the first handler skips to the next route?\n\n```\napp.get(\"/item\", (req, res, next) => next(\"route\"));\napp.get(\"/item\", (req, res) => res.send(\"fallback\"));\n```",
    "options": [
      "404, because next(\"route\") terminates matching",
      "An error page, because route is not a valid signal",
      "\"fallback\", from the second identical route",
      "\"route\" as the response body"
    ],
    "correctIndex": 2,
    "explanation": "next(\"route\") abandons the remaining handlers of the current route layer only. Matching continues, so the second GET /item handler runs and sends fallback.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 920,
    "type": "practical",
    "question": "What does GET /thing display from req.route with this handler?\n\n```\napp.get(\"/thing/:id\", (req, res) => res.send(req.route.path));\n```",
    "options": [
      "\"/thing/42\", the concrete request path",
      "undefined, because apps have no route property",
      "The HTTP method name GET",
      "\"/thing/:id\", the declared pattern of the matched route"
    ],
    "correctIndex": 3,
    "explanation": "req.route.path is the pattern the route was declared with, placeholders included. It does not substitute the concrete values captured in req.params.",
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
    "question": "What does GET /api/items log from this mounted middleware?\n\n```\napp.use(\"/api\", (req, res, next) => { console.log(req.baseUrl, req.url); next(); });\n```",
    "options": [
      "\"/api /items\", baseUrl keeps the prefix and url is stripped",
      "\"/api/items /api/items\"",
      "\" /api/items\", with an empty baseUrl",
      "Nothing, because use() paths must end in a slash"
    ],
    "correctIndex": 0,
    "explanation": "Mounting at /api strips that prefix from req.url for downstream layers. The stripped prefix remains available as req.baseUrl, and /items is the remainder.",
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
    "question": "A route throws and this three-parameter function is registered with app.use. Does it catch the error?\n\n```\napp.use((err, req, res) => res.send(\"caught\"));\n```",
    "options": [
      "Yes, because the first parameter is named err",
      "No, three parameters mark it as normal middleware, so the error skips it",
      "Yes, but only for errors thrown before it",
      "It catches errors only when NODE_ENV is development"
    ],
    "correctIndex": 1,
    "explanation": "Express uses declared arity, not parameter names, to classify layers. With three parameters this function is normal middleware and is skipped in the error chain.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 923,
    "type": "practical",
    "question": "What header does GET / carry with this factory-made middleware?\n\n```\nconst stamp = (value) => (req, res, next) => { res.set(\"X-Stamp\", value); next(); };\napp.use(stamp(\"v1\"));\n```",
    "options": [
      "No header, because factories cannot set options",
      "X-Stamp: undefined, because value is not captured",
      "X-Stamp: v1, set by the returned middleware before the route",
      "Header v1: X-Stamp, with name and value reversed"
    ],
    "correctIndex": 2,
    "explanation": "The factory closes over value and returns middleware that sets the header on every matching request before calling next() toward the route.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "response"
    ]
  },
  {
    "id": 924,
    "type": "practical",
    "question": "In Express 5, what responds to GET /a when this async middleware rejects?\n\n```\napp.use(async (req, res, next) => { throw new Error(\"mid fail\"); });\napp.get(\"/a\", (req, res) => res.send(\"ok\"));\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "\"ok\", because middleware errors are ignored",
      "A hanging connection with no response",
      "404, because the route never matched",
      "500 mid fail, forwarded to the error middleware"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 forwards rejected promises from middleware into the error chain. The four-parameter handler catches it and sends 500 with the error message.",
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
    "question": "What does GET /admin send when no token header is present?\n\n```\napp.use(\"/admin\", (req, res, next) => {\n  if (!req.get(\"x-token\")) return res.status(401).send(\"no token\");\n  next();\n});\napp.get(\"/admin\", (req, res) => res.send(\"secret\"));\n```",
    "options": [
      "401 no token, and the route handler never runs",
      "\"secret\", because auth runs after the route",
      "403 forbidden, because tokens map to permissions",
      "200 with an empty body"
    ],
    "correctIndex": 0,
    "explanation": "The guard middleware runs before the route and ends the response with 401 without calling next(). Control never reaches the secret handler.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 926,
    "type": "practical",
    "question": "In what order are the log lines written for GET /x?\n\n```\napp.use((req, res, next) => { console.log(\"a\"); next(); }, (req, res, next) => { console.log(\"b\"); next(); });\napp.get(\"/x\", (req, res) => res.send(\"done\"));\n```",
    "options": [
      "b then a, because functions run in reverse",
      "a then b, in argument registration order",
      "Only b, because the last function replaces the first",
      "No logs, because sending ends the chain early"
    ],
    "correctIndex": 1,
    "explanation": "Multiple functions passed to one use call are registered in order. The first logs and calls next(), then the second logs before the route responds.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 927,
    "type": "practical",
    "question": "What does GET /me send with this decorating middleware?\n\n```\napp.use((req, res, next) => { req.user = { name: \"Ada\" }; next(); });\napp.get(\"/me\", (req, res) => res.send(req.user.name));\n```",
    "options": [
      "undefined, because req properties do not persist",
      "A TypeError, because req is frozen",
      "\"Ada\", read from the property added upstream",
      "An empty body, because user needs a session"
    ],
    "correctIndex": 2,
    "explanation": "The same request object passes through every layer, so the property added by middleware is visible in the handler and sends Ada.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "request"
    ]
  },
  {
    "id": 928,
    "type": "practical",
    "question": "What does GET /page receive when middleware ends the response first?\n\n```\napp.use((req, res) => res.send(\"cached\"));\napp.get(\"/page\", (req, res) => res.send(\"fresh\"));\n```",
    "options": [
      "\"fresh\", because routes always take precedence",
      "Both bodies concatenated",
      "A 500 because middleware cannot send",
      "\"cached\", and the route handler is unreachable"
    ],
    "correctIndex": 3,
    "explanation": "This middleware sends a response and never calls next(), so the later route layer is skipped entirely. Every matching request receives cached.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 929,
    "type": "practical",
    "question": "What does GET /public/doc send with this skipping middleware?\n\n```\napp.use((req, res, next) => {\n  if (req.path.startsWith(\"/public\")) return next();\n  res.status(401).send(\"blocked\");\n});\napp.get(\"/public/doc\", (req, res) => res.send(\"doc\"));\n```",
    "options": [
      "\"doc\", because the middleware calls next() for public paths",
      "401 blocked, because middleware runs first",
      "404, because next() without a route loses the path",
      "A redirect to /public"
    ],
    "correctIndex": 0,
    "explanation": "For public paths the middleware delegates with next() instead of ending the response. The route then matches and sends the document.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 930,
    "type": "practical",
    "question": "What is req.body for a POST text/plain body hello with this parser?\n\n```\napp.use(express.text());\napp.post(\"/echo\", (req, res) => res.send(typeof req.body + \":\" + req.body));\n```",
    "options": [
      "An object parsed as JSON",
      "\"string:hello\", because text() leaves the decoded string",
      "A Buffer needing toString()",
      "undefined, because text() only reads GET bodies"
    ],
    "correctIndex": 1,
    "explanation": "express.text decodes matching bodies into a string on req.body. The handler therefore reports the string type followed by the hello payload.",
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
    "question": "What does GET /api/items log from this mounted middleware?\n\n```\napp.use(\"/api\", (req, res, next) => { console.log(req.originalUrl, \"|\", req.url); next(); });\n```",
    "options": [
      "\"/items | /items\"",
      "\"/api/items | /api/items\"",
      "\"/api/items | /items\", originalUrl keeps the prefix",
      "\"undefined | /items\""
    ],
    "correctIndex": 2,
    "explanation": "req.originalUrl preserves the complete incoming URL, while req.url is stripped of the /api mount prefix for downstream layers. The log shows both forms.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "mounting"
    ]
  },
  {
    "id": 932,
    "type": "practical",
    "question": "What does GET /ips send with trust proxy enabled and X-Forwarded-For: 203.0.113.9, 10.0.0.1?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ips\", (req, res) => res.send(req.ips.join(\",\")));\n```",
    "options": [
      "Only the direct proxy address",
      "An empty string because ips needs a parser",
      "\"10.0.0.1,203.0.113.9\", reversed",
      "\"203.0.113.9,10.0.0.1\", the forwarded chain in order"
    ],
    "correctIndex": 3,
    "explanation": "Trusting the proxy makes Express parse X-Forwarded-For into the ips array. Joining it reproduces the chain starting with the original client.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 933,
    "type": "practical",
    "question": "What does this handler send for a POST with Content-Type application/json?\n\n```\napp.post(\"/in\", (req, res) => res.send(req.is(\"json\") ? \"json body\" : \"other\"));\n```",
    "options": [
      "\"json body\", because the Content-Type matches json",
      "\"other\", because is() reads the parsed body",
      "400, because is() throws on POST",
      "undefined as the body"
    ],
    "correctIndex": 0,
    "explanation": "The json shorthand expands to application/json comparison against the Content-Type header. A match makes req.is truthy, so the json body branch runs.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 934,
    "type": "practical",
    "question": "What does the handler send for Accept-Language: de, fr;q=0.8?\n\n```\napp.get(\"/lang\", (req, res) => res.send(req.acceptsLanguages([\"fr\", \"en\"]) || \"none\"));\n```",
    "options": [
      "\"none\", because de was preferred but unsupported",
      "\"fr\", the best supported match from the header",
      "\"en\", the first supported fallback",
      "The raw header de, fr;q=0.8"
    ],
    "correctIndex": 1,
    "explanation": "Negotiation considers supported languages in header quality order. de is unsupported, so fr at q 0.8 is the best supported match, ahead of the absent en.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 935,
    "type": "practical",
    "question": "What does GET /from send when the client sends Referer: https://a.example/form?\n\n```\napp.get(\"/from\", (req, res) => res.send(req.get(\"Referrer\") || \"direct\"));\n```",
    "options": [
      "\"direct\", because the spellings differ",
      "An empty body",
      "\"https://a.example/form\", because Referrer aliases Referer",
      "A 500 from the header lookup"
    ],
    "correctIndex": 2,
    "explanation": "req.get treats Referrer as an alias of the canonical Referer header. The correctly spelled lookup therefore finds the value the browser actually sent.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 936,
    "type": "practical",
    "question": "What does GET /s send behind a trusted TLS proxy with X-Forwarded-Proto: https?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/s\", (req, res) => res.send(String(req.secure) + \":\" + req.protocol));\n```",
    "options": [
      "\"false:http\", because the socket is plain HTTP",
      "\"false:https\", an inconsistent pair",
      "A 500 because secure needs a certificate",
      "\"true:https\", taken from the forwarded proto"
    ],
    "correctIndex": 3,
    "explanation": "With one trusted proxy hop, Express trusts X-Forwarded-Proto, so the effective protocol is https and req.secure reports true for this request.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 937,
    "type": "practical",
    "question": "What does GET /h send for Host: example.com:8443?\n\n```\napp.get(\"/h\", (req, res) => res.send(req.hostname));\n```",
    "options": [
      "\"example.com\", with the port stripped",
      "\"example.com:8443\"",
      "\"8443\"",
      "The socket remote address"
    ],
    "correctIndex": 0,
    "explanation": "hostname parses the Host header and removes any port suffix. The handler therefore sends only example.com despite the explicit 8443 port.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 938,
    "type": "practical",
    "question": "What does GET /a%20b?x=1 send from req.path?\n\n```\napp.get(\"/a b\", (req, res) => res.send(req.path));\n```",
    "options": [
      "\"/a b?x=1\", including the query string",
      "\"/a%20b\", the raw pathname without the query",
      "\"/a b\", fully decoded without a query",
      "An empty string because the path is encoded"
    ],
    "correctIndex": 1,
    "explanation": "req.path is the pathname portion of the current URL with the query excluded. Percent-encoding is preserved in this raw form.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 939,
    "type": "practical",
    "question": "What does this handler send for a DELETE request?\n\n```\napp.delete(\"/thing\", (req, res) => res.send(req.method));\n```",
    "options": [
      "\"delete\" in lowercase",
      "undefined, because method needs app.all",
      "\"DELETE\", the method from the request line",
      "The route path /thing"
    ],
    "correctIndex": 2,
    "explanation": "req.method exposes the uppercase HTTP verb exactly as sent. The DELETE handler therefore echoes DELETE back to the client.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "routing"
    ]
  },
  {
    "id": 940,
    "type": "practical",
    "question": "What does GET /hdr send when the client provides no x-token header?\n\n```\napp.get(\"/hdr\", (req, res) => res.send(req.get(\"x-token\") || \"missing\"));\n```",
    "options": [
      "The string \"undefined\"",
      "An empty 200 body",
      "A 500 error from req.get",
      "\"missing\", because the lookup returned undefined"
    ],
    "correctIndex": 3,
    "explanation": "Absent headers read as undefined, which is falsy. The fallback expression therefore sends the literal missing response.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 941,
    "type": "practical",
    "question": "What content type and body does GET /o send?\n\n```\napp.get(\"/o\", (req, res) => res.send({ ok: true }));\n```",
    "options": [
      "application/json with body {\"ok\":true}",
      "text/html with body [object Object]",
      "application/octet-stream with raw bytes",
      "A 500 because send needs a string"
    ],
    "correctIndex": 0,
    "explanation": "Object arguments delegate to the JSON path of res.send. The response carries a JSON content type and the serialized object as its body.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 942,
    "type": "practical",
    "question": "What does GET /bin send for this Buffer?\n\n```\napp.get(\"/bin\", (req, res) => res.send(Buffer.from([1, 2, 3])));\n```",
    "options": [
      "The text 1,2,3 with text/html",
      "Three raw bytes with application/octet-stream",
      "JSON [1,2,3]",
      "An empty body because Buffer is objects"
    ],
    "correctIndex": 1,
    "explanation": "Buffers are sent as binary data with the default octet-stream type. The three bytes reach the client unchanged rather than as a JSON array.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 943,
    "type": "practical",
    "question": "What body does GET /j?callback=fn receive?\n\n```\napp.get(\"/j\", (req, res) => res.jsonp({ ok: true }));\n```",
    "options": [
      "{\"ok\":true} with a JSON content type",
      "A redirect Location header naming fn",
      "fn({\"ok\":true}) as JavaScript",
      "An empty body because callback is unknown here"
    ],
    "correctIndex": 2,
    "explanation": "jsonp reads the callback query parameter and wraps the payload in a call to it. The body is therefore fn followed by the JSON in parentheses.",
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
    "question": "What disposition header does GET /report carry for this handler?\n\n```\napp.get(\"/report\", (req, res) => res.download(\"/data/report.csv\"));\n```",
    "options": [
      "inline with the CSV rendered in-page",
      "No disposition header at all",
      "A redirect to /data/report.csv",
      "attachment with filename report.csv, prompting a save"
    ],
    "correctIndex": 3,
    "explanation": "download sets Content-Disposition attachment including the basename. Browsers consequently save the CSV instead of trying to display it.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 945,
    "type": "practical",
    "question": "What does a request with Accept: application/json receive here?\n\n```\napp.get(\"/item\", (req, res) => {\n  res.format({\n    \"application/json\": () => res.json({ id: 1 }),\n    \"text/html\": () => res.send(\"<p>1</p>\"),\n  });\n});\n```",
    "options": [
      "The JSON branch with body {\"id\":1}",
      "The HTML branch, because it is listed second",
      "406 Not Acceptable from format()",
      "Both bodies concatenated"
    ],
    "correctIndex": 0,
    "explanation": "format() negotiates the Accept header against the offered keys. application/json matches the first callback, which answers with the JSON body.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 946,
    "type": "practical",
    "question": "What does GET /t send after the header is set in the same handler?\n\n```\napp.get(\"/t\", (req, res) => { res.set(\"X-Token\", \"abc\"); res.send(res.get(\"x-token\")); });\n```",
    "options": [
      "undefined, because get reads request headers",
      "\"abc\", read back from the response headers",
      "A 500 because the header was already set",
      "The client x-token request header instead"
    ],
    "correctIndex": 1,
    "explanation": "res.set stores the value on the outgoing response and res.get reads it back case-insensitively. The handler sends abc as the body.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 947,
    "type": "practical",
    "question": "What Vary header results from these two calls?\n\n```\napp.get(\"/v\", (req, res) => { res.vary(\"Accept\"); res.vary(\"Accept-Encoding\"); res.send(\"x\"); });\n```",
    "options": [
      "Only Accept-Encoding, overwritten by the second call",
      "Accept-Encoding, Accept in reverse order",
      "Accept, Accept-Encoding, accumulated by vary()",
      "A duplicated Accept value"
    ],
    "correctIndex": 2,
    "explanation": "Each vary() call adds its field to the existing Vary set without replacing it. The final header lists both Accept and Accept-Encoding.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "performance"
    ]
  },
  {
    "id": 948,
    "type": "practical",
    "question": "What does GET /h report in this handler?\n\n```\napp.get(\"/h\", (req, res) => {\n  const before = res.headersSent;\n  res.send(\"body\");\n  console.log(before);\n});\n```",
    "options": [
      "true, because send is queued before reading",
      "undefined, because headersSent is response-only",
      "It throws because headersSent is read-only",
      "false, captured before any headers were written"
    ],
    "correctIndex": 3,
    "explanation": "The flag is captured before send() flushes anything, so it is still false at that moment. It becomes true only once headers are actually written.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 949,
    "type": "practical",
    "question": "A request arrives with Referer https://a.example/form. What does res.redirect(\"back\") do?\n\n```\napp.get(\"/again\", (req, res) => res.redirect(\"back\"));\n```",
    "options": [
      "Redirects 302 to the Referer URL",
      "Redirects to / because back needs a route name",
      "Sends 200 with the previous page body",
      "Throws because back is not a path"
    ],
    "correctIndex": 0,
    "explanation": "The back target resolves through the Referer header when present. Here the 302 Location points back to https://a.example/form.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 950,
    "type": "practical",
    "question": "What status and body does GET /gone receive?\n\n```\napp.get(\"/gone\", (req, res) => res.sendStatus(404));\n```",
    "options": [
      "404 with an empty body",
      "404 with the text Not Found",
      "200 with the text Not Found",
      "404 with a JSON error object"
    ],
    "correctIndex": 1,
    "explanation": "sendStatus sets the code and uses the reason phrase as a plain-text body. Clients therefore see status 404 and the Not Found text.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "What does GET /b/x send when one router is mounted twice?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"x\"));\napp.use(\"/a\", r);\napp.use(\"/b\", r);\n```",
    "options": [
      "404, because the router was consumed by /a",
      "\"a/x\", the first mount prefix",
      "\"x\", dispatched through the second mount",
      "A startup error for duplicate mounts"
    ],
    "correctIndex": 2,
    "explanation": "Mounting registers the same router middleware at each prefix without consuming it. The /b mount therefore matches /x inside the router and sends x.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "What does GET /api/other send when the router has no matching route?\n\n```\nconst r = express.Router();\nr.get(\"/known\", (req, res) => res.send(\"known\"));\napp.use(\"/api\", r);\napp.use(\"/api/other\", (req, res) => res.send(\"app fallback\"));\n```",
    "options": [
      "404 from Express, because the prefix matched the router",
      "\"known\", the only router route",
      "A 500 from the unmatched mount",
      "\"app fallback\", after the router falls through"
    ],
    "correctIndex": 3,
    "explanation": "With no matching router route, control returns to the app stack after the mount. The later /api/other layer then handles the request.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "What does POST /items send with this chained router route?\n\n```\nconst r = express.Router();\nr.route(\"/items\").get((req, res) => res.send(\"list\")).post((req, res) => res.send(\"made\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "\"made\", from the post verb on the route object",
      "\"list\", because get was chained first",
      "404, because route() supports only GET",
      "405 from the router"
    ],
    "correctIndex": 0,
    "explanation": "route() creates one Route for /items and chaining registers the verbs on it. A POST therefore dispatches to the post handler behind the /api mount.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "Which requests trigger this router param callback?\n\n```\nconst r = express.Router();\nr.param(\"id\", (req, res, next, id) => { req.seenId = id; next(); });\nr.get(\"/users/:id\", (req, res) => res.send(req.seenId));\nr.get(\"/teams/:name\", (req, res) => res.send(\"team\"));\napp.use(r);\n```",
    "options": [
      "Both routes, because param callbacks are global once registered",
      "Only /users/:id, the router route containing the id parameter",
      "Neither, because param needs an app not a router",
      "Only at startup when routes are registered"
    ],
    "correctIndex": 1,
    "explanation": "router.param fires before matching routes inside that same router that declare :id. The teams route uses :name instead, so the callback never runs for it.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "What does GET /x send with a pathless router mount?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"root x\"));\napp.use(r);\n```",
    "options": [
      "404, because a prefix is required",
      "\"x\", from the stripped prefix",
      "\"root x\", mounted at the root prefix",
      "A redirect to /x"
    ],
    "correctIndex": 2,
    "explanation": "Mounting without a path places the router at /, so its /x route matches the full request path and sends root x.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "What answers GET /api/boom when the router defines no error handler?\n\n```\nconst r = express.Router();\nr.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\napp.use(\"/api\", r);\napp.use((err, req, res, next) => res.status(500).send(\"app caught\"));\n```",
    "options": [
      "The default Express error page only",
      "404, because router errors are swallowed",
      "The router boom handler runs again",
      "500 app caught, from the app error middleware after the mount"
    ],
    "correctIndex": 3,
    "explanation": "The error exits the router through its mount layer into the app stack. The app four-parameter handler after the mount catches it and sends app caught.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "error-handling"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "What does GET /panel send with this router-local guard?\n\n```\nconst r = express.Router();\nr.use(\"/admin\", (req, res, next) => { req.area = \"admin\"; next(); });\nr.get(\"/admin/panel\", (req, res) => res.send(req.area));\nr.get(\"/panel\", (req, res) => res.send(req.area || \"none\"));\n```",
    "options": [
      "\"none\", because the guard only matches the /admin sub-path",
      "\"admin\", because router middleware applies to all routes",
      "undefined sent as an empty body",
      "401 from the guard"
    ],
    "correctIndex": 0,
    "explanation": "The guard is mounted at /admin inside the router, so /panel bypasses it. req.area is never set and the fallback none is sent.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "What does GET /Users receive with a case-sensitive router?\n\n```\nconst r = express.Router({ caseSensitive: true });\nr.get(\"/users\", (req, res) => res.send(\"users\"));\napp.use(\"/api\", r);\napp.use((req, res) => res.status(404).send(\"missing\"));\n```",
    "options": [
      "\"users\", because routers ignore case options",
      "404 missing, because /Users differs in case",
      "A 301 redirect to /users",
      "500 from the mismatched layer"
    ],
    "correctIndex": 1,
    "explanation": "The caseSensitive router option makes layer matching case-sensitive inside this router. /Users therefore misses the route and falls through to the 404 handler.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "What does GET /api/posts send with two sequential resource routers?\n\n```\nconst users = express.Router();\nusers.get(\"/users\", (req, res) => res.send(\"users\"));\nconst posts = express.Router();\nposts.get(\"/posts\", (req, res) => res.send(\"posts\"));\napp.use(\"/api\", users, posts);\n```",
    "options": [
      "404, because only one router may follow a prefix",
      "\"users\", from the first mounted router",
      "\"posts\", falling through the users router into posts",
      "A startup error for multiple routers"
    ],
    "correctIndex": 2,
    "explanation": "Both routers are registered as middleware at /api in order. The users router finds no /posts route and passes control to the posts router, which answers.",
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
    "question": "What does GET /api/x send from inside the mounted router?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(req.baseUrl + \" \" + req.url));\napp.use(\"/api\", r);\n```",
    "options": [
      "\"/api/x /api/x\"",
      "\" /api/x\" with an empty baseUrl",
      "\"/x /api\" reversed",
      "\"/api /x\", prefix in baseUrl and remainder in url"
    ],
    "correctIndex": 3,
    "explanation": "Inside the router, req.baseUrl records the /api mount prefix and req.url is stripped to the remainder. Concatenating them reproduces the original path.",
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
    "question": "What does GET /x send with two chained error handlers?\n\n```\napp.get(\"/x\", (req, res, next) => next(new Error(\"first fail\")));\napp.use((err, req, res, next) => next(err));\napp.use((err, req, res, next) => res.status(500).send(\"second handled\"));\n```",
    "options": [
      "500 second handled, after the first error handler delegates",
      "500 first fail from the thrown message only",
      "404, because delegating loses the error",
      "A hang, because two error handlers conflict"
    ],
    "correctIndex": 0,
    "explanation": "The first error handler calls next(err), advancing to the next four-parameter layer. That second handler ends the response with its own message.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "What status does GET /admin send with this coded error and no custom handler?\n\n```\napp.get(\"/admin\", (req, res, next) => { const e = new Error(\"no\"); e.status = 403; next(e); });\n```",
    "options": [
      "500, because only custom handlers read status",
      "403, because the built-in handler honours err.status",
      "404, because no route matched the error",
      "200 with an empty body"
    ],
    "correctIndex": 1,
    "explanation": "Without custom error middleware the built-in final handler runs and picks up the status attached to the error. The response therefore uses 403.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "What answers GET /x when the first error handler throws a new error?\n\n```\napp.get(\"/x\", (req, res, next) => next(new Error(\"orig\")));\napp.use((err, req, res, next) => { throw new Error(\"handler fail\"); });\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "500 orig from the first error",
      "The built-in stack page only",
      "500 handler fail from the second error handler",
      "404 from the failed handler"
    ],
    "correctIndex": 2,
    "explanation": "Throwing inside an error handler creates a new error at that layer. The next error handler receives handler fail and sends it as the body.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "What does GET /thing send when middleware raises the error first?\n\n```\napp.use((req, res, next) => next(Object.assign(new Error(\"blocked\"), { status: 401 })));\napp.get(\"/thing\", (req, res) => res.send(\"thing\"));\n```",
    "options": [
      "\"thing\", because routes run before error checks",
      "\"blocked\" with status 200",
      "404 because the route was skipped silently",
      "401 from the built-in handler using err.status"
    ],
    "correctIndex": 3,
    "explanation": "next(err) skips normal layers including the route. With no custom error handler, the built-in handler uses the attached 401 status.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "What does GET /missing send with a JSON catch-all before the error handler?\n\n```\napp.get(\"/here\", (req, res) => res.send(\"here\"));\napp.use((req, res, next) => next(Object.assign(new Error(\"missing\"), { status: 404 })));\napp.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message }));\n```",
    "options": [
      "404 with JSON {\"error\":\"missing\"}",
      "The Express HTML 404 page",
      "500 with a stack trace",
      "\"here\", because the catch-all matches every path"
    ],
    "correctIndex": 0,
    "explanation": "The catch-all creates a 404 error and forwards it. The final handler reads err.status and serializes the message as JSON.",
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
    "question": "What does GET /db send in production with this generic handler?\n\n```\napp.get(\"/db\", (req, res, next) => next(new Error(\"dsn leaked in message\")));\napp.use((err, req, res, next) => { console.error(err); res.status(500).send(\"server problem\"); });\n```",
    "options": [
      "500 with the full error message and stack",
      "500 server problem, while the detail stays in the server log",
      "404 server problem",
      "200 with the logged error"
    ],
    "correctIndex": 1,
    "explanation": "The handler logs the detailed error server-side and sends a generic client message. Clients learn only that a server problem occurred.",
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
    "question": "What does GET /r/boom send with a router-local error handler?\n\n```\nconst r = express.Router();\nr.get(\"/boom\", () => { throw new Error(\"router boom\"); });\nr.use((err, req, res, next) => res.status(500).send(\"router caught\"));\napp.use(\"/r\", r);\napp.use((err, req, res, next) => res.send(\"app caught\"));\n```",
    "options": [
      "\"app caught\", because app handlers always win",
      "The built-in Express error page",
      "500 router caught, handled inside the router first",
      "404 because thrown errors skip routers"
    ],
    "correctIndex": 2,
    "explanation": "The synchronous throw enters the error chain at the router layer. Its local four-parameter handler is encountered first and sends router caught.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "router"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "What status does GET /busy send from this handler?\n\n```\napp.get(\"/busy\", (req, res, next) => next(Object.assign(new Error(\"later\"), { status: 503 })));\napp.use((err, req, res, next) => res.set(\"Retry-After\", \"30\").status(err.status || 500).send(\"try later\"));\n```",
    "options": [
      "500, because Retry-After overrides status",
      "200 try later",
      "404 try later",
      "503 try later with a Retry-After header"
    ],
    "correctIndex": 3,
    "explanation": "The handler chains a Retry-After header and the status taken from err.status. Clients see 503 try later plus the retry guidance.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "A POST sends malformed JSON with this parser and error handler. What responds?\n\n```\napp.use(express.json());\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"bad input\"));\n```",
    "options": [
      "400 bad input, from the parser error reaching the handler",
      "The route sends in with an empty body",
      "500 from the built-in handler only",
      "A hang because parsers swallow errors"
    ],
    "correctIndex": 0,
    "explanation": "Malformed JSON makes express.json forward a SyntaxError carrying status 400. The error handler reads that status and sends bad input.",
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
    "question": "What does GET /late send when the handler checks headersSent before delegating?\n\n```\napp.get(\"/late\", (req, res, next) => next(new Error(\"late fail\")));\napp.use((err, req, res, next) => {\n  if (res.headersSent) return next(err);\n  res.status(500).send(\"handled early\");\n});\n```",
    "options": [
      "A second 500 appended after a first response",
      "500 handled early, because headers were not sent yet",
      "404 handled early",
      "An empty 200 because headersSent short-circuits"
    ],
    "correctIndex": 1,
    "explanation": "No headers have been written when the error handler runs, so headersSent is false. The handler may still set status 500 and send normally.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "Which file is served for GET /assets/app.css?\n\n```\napp.use(\"/assets\", express.static(path.join(__dirname, \"public\")));\n```",
    "options": [
      "public/assets/app.css",
      "No file, because static cannot be mounted at a path",
      "public/app.css, after the mount prefix is stripped",
      "app.css from the project root"
    ],
    "correctIndex": 2,
    "explanation": "The /assets prefix is stripped before serve-static resolves the remainder. It therefore finds app.css directly inside the public root directory.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "mounting"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "What does GET /page serve when only page.html exists?\n\n```\napp.use(express.static(\"public\", { extensions: [\"html\"] }));\n```",
    "options": [
      "404, because /page has no extension",
      "A redirect to /page.html always",
      "The directory listing",
      "page.html via the extensions fallback"
    ],
    "correctIndex": 3,
    "explanation": "The extensions option retries the lookup with each listed suffix. /page consequently resolves to page.html inside the static root.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "What answers GET /.secret with dotfiles ignored and a fallback route?\n\n```\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\napp.get(\"/.secret\", (req, res) => res.send(\"fallback\"));\n```",
    "options": [
      "\"fallback\", because ignore acts as if the file were absent",
      "403 from serve-static",
      "The contents of public/.secret",
      "404 with no fallback consulted"
    ],
    "correctIndex": 0,
    "explanation": "ignore makes the static layer pass the request onward rather than rejecting it. The later route therefore handles /.secret and sends fallback.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "What headers does GET /app.js carry with this setHeaders hook?\n\n```\napp.use(express.static(\"public\", { setHeaders: (res) => res.set(\"X-Static\", \"yes\") }));\n```",
    "options": [
      "Only X-Static, replacing all defaults",
      "X-Static: yes alongside the normal static headers",
      "No headers, because setHeaders replaces serving",
      "X-Static only on POST requests"
    ],
    "correctIndex": 1,
    "explanation": "setHeaders adds application headers per served file without disabling serve-static defaults. The response keeps its usual caching headers plus X-Static.",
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
    "question": "What is missing from GET /app.css with etag disabled?\n\n```\napp.use(express.static(\"public\", { etag: false }));\n```",
    "options": [
      "Content-Type",
      "Content-Length",
      "The ETag validator header",
      "The file body itself"
    ],
    "correctIndex": 2,
    "explanation": "Setting etag to false suppresses validator generation for served files. The body and content headers are still sent, just without an ETag.",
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
    "question": "What handles POST /style.css when a matching file exists?\n\n```\napp.use(express.static(\"public\"));\napp.post(\"/style.css\", (req, res) => res.send(\"posted\"));\n```",
    "options": [
      "The static file, because files win for every method",
      "405 from serve-static",
      "An empty response from static",
      "The POST route, because static serves only GET and HEAD"
    ],
    "correctIndex": 3,
    "explanation": "serve-static ignores POST and falls through. The later POST route for the same path therefore runs and sends posted.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "routing"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "A file public/exists exists. What does GET /exists send?\n\n```\napp.use(express.static(\"public\"));\napp.get(\"/exists\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "The file contents, because static was registered first and responds",
      "\"route\", because explicit routes beat files",
      "Equal parts route and file",
      "404 because file and route collide"
    ],
    "correctIndex": 0,
    "explanation": "Static middleware runs first and ends the response when a file matches. The later route for the same path is shadowed while the file exists.",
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
    "question": "What Cache-Control does GET /app.css carry here?\n\n```\napp.use(express.static(\"public\", { maxAge: 0 }));\n```",
    "options": [
      "max-age=31536000 immutable",
      "max-age=0, requiring revalidation",
      "No cache header",
      "max-age=3600 by default override"
    ],
    "correctIndex": 1,
    "explanation": "The maxAge option is emitted as max-age. Zero marks the response immediately stale, so caches must revalidate before reuse.",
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
    "question": "What does GET /docs (no trailing slash) receive when public/docs/index.html exists?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "The index file directly with 200",
      "404 because the path is not a directory request",
      "A redirect to /docs/, then the index on the follow-up request",
      "A directory listing"
    ],
    "correctIndex": 2,
    "explanation": "The default redirect option sends directory requests without a trailing slash to the slashed form. Relative links in the index then resolve correctly.",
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
    "question": "What answers GET /dynamic when no such file exists in public?\n\n```\napp.use(express.static(\"public\"));\napp.get(\"/dynamic\", (req, res) => res.send(\"dynamic\"));\n```",
    "options": [
      "404 from serve-static with fallthrough disabled by default",
      "An empty 200 body",
      "The index.html of public",
      "\"dynamic\", because static falls through on a miss by default"
    ],
    "correctIndex": 3,
    "explanation": "Default fallthrough lets unmatched requests continue to later layers. The dynamic route then matches and sends its response.",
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
    "question": "What does GET /user/42 send from the type check?\n\n```\napp.get(\"/user/:id\", (req, res) => res.send(typeof req.params.id));\n```",
    "options": [
      "\"string\", because captures are text",
      "\"number\", because 42 looks numeric",
      "\"undefined\", because params need parsing",
      "\"object\", because params is an object"
    ],
    "correctIndex": 0,
    "explanation": "Captured segments arrive as strings regardless of their content. The typeof check therefore reports string for the 42 capture.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "request"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "What JSON does GET /a/1/b/2 send?\n\n```\napp.get(\"/a/:x/b/:y\", (req, res) => res.json(req.params));\n```",
    "options": [
      "{\"x\":\"1\"} with only the first parameter",
      "{\"x\":\"1\",\"y\":\"2\"} with both named captures",
      "{\"0\":\"1\",\"1\":\"2\"} positional",
      "An array [\"1\",\"2\"]"
    ],
    "correctIndex": 1,
    "explanation": "Every named segment in the pattern becomes a key. The handler serializes both x and y with their captured string values.",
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
    "question": "What does GET /user send with this optional segment?\n\n```\napp.get(\"/user/{:id}\", (req, res) => res.send(req.params.id || \"anonymous\"));\n```",
    "options": [
      "404 because the segment is absent",
      "An empty body",
      "\"anonymous\", because the optional id is undefined",
      "The string \"undefined\""
    ],
    "correctIndex": 2,
    "explanation": "The braced segment may be omitted entirely, leaving params.id undefined. The fallback expression therefore sends anonymous.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "What does GET /files/x/y/z.txt send from the wildcard?\n\n```\napp.get(\"/files/*splat\", (req, res) => res.send(req.params.splat));\n```",
    "options": [
      "\"z.txt\", only the final segment",
      "\"*.txt\", the unmatched tail pattern",
      "undefined",
      "\"x/y/z.txt\", the full remainder after /files/"
    ],
    "correctIndex": 3,
    "explanation": "The named wildcard captures the entire remainder including slashes. For this URL that remainder is x/y/z.txt.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "What does GET /q/a+b send from the captured term?\n\n```\napp.get(\"/q/:term\", (req, res) => res.send(req.params.term));\n```",
    "options": [
      "\"a+b\" with the plus kept literal in the path",
      "\"a b\" with plus decoded as space",
      "400 for the plus character",
      "An empty term"
    ],
    "correctIndex": 0,
    "explanation": "Plus decoding applies to form and query data, not path segments. The captured term therefore keeps its plus sign intact.",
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
    "question": "What does GET /user/7?id=99 send from params?\n\n```\napp.get(\"/user/:id\", (req, res) => res.send(req.params.id + \"/\" + req.query.id));\n```",
    "options": [
      "\"99/7\", because query overwrites path",
      "\"7/99\", each source in its own object",
      "\"7/7\", duplicated from params",
      "undefined/99"
    ],
    "correctIndex": 1,
    "explanation": "Path and query values occupy separate request objects even with equal names. The handler prints the path capture 7 followed by the query value 99.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "query"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "What does GET /item/404 send with this entity-guard param callback?\n\n```\nconst items = { 1: \"pen\" };\napp.param(\"id\", (req, res, next, id) => {\n  if (!items[id]) return res.status(404).send(\"no item\");\n  next();\n});\napp.get(\"/item/:id\", (req, res) => res.send(items[req.params.id]));\n```",
    "options": [
      "200 with body undefined from the handler",
      "500 from the missing key",
      "404 no item, and the handler never runs",
      "\"pen\" from a fallback lookup"
    ],
    "correctIndex": 2,
    "explanation": "The param callback rejects unknown ids by responding before calling next(). The handler is skipped entirely for this request.",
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
    "question": "What JSON does GET /n/21 send after the conversion in the param callback?\n\n```\napp.param(\"id\", (req, res, next, id) => { req.doubled = Number(id) * 2; next(); });\napp.get(\"/n/:id\", (req, res) => res.json({ doubled: req.doubled, type: typeof req.doubled }));\n```",
    "options": [
      "{\"doubled\":\"42\",\"type\":\"string\"}",
      "{\"doubled\":null,\"type\":\"object\"}",
      "A 500 because param callbacks cannot store numbers",
      "{\"doubled\":42,\"type\":\"number\"}"
    ],
    "correctIndex": 3,
    "explanation": "The callback converts the string capture with Number and stores the result on req. The handler then serializes a numeric 42 with type number.",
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
    "question": "What does GET /org/9/todos send with mergeParams enabled on the child?\n\n```\nconst child = express.Router({ mergeParams: true });\nchild.get(\"/todos\", (req, res) => res.send(req.params.orgId));\napp.use(\"/org/:orgId\", child);\n```",
    "options": [
      "\"9\", inherited from the mount path parameter",
      "undefined, because parent params never inherit",
      "404 because the child has no orgId route",
      "The full path /org/9/todos"
    ],
    "correctIndex": 0,
    "explanation": "mergeParams true carries parameters captured by the mount path into the child router. The handler therefore sees orgId as 9.",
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
    "question": "What does GET /n/007 send from the digit-constrained capture?\n\n```\napp.get(\"/n/:id(\\d+)\", (req, res) => res.send(req.params.id));\n```",
    "options": [
      "\"7\", normalized as a number",
      "\"007\", preserved exactly as captured text",
      "404 because leading zeros are invalid",
      "An empty body"
    ],
    "correctIndex": 1,
    "explanation": "The digits constraint matches and Express stores the raw segment text. Leading zeros survive because no numeric conversion is performed.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "What JSON does GET /s?a[b][c]=1 send with the default parser?\n\n```\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "{\"a[b][c]\":\"1\"} as one flat key",
      "{} because deep keys are dropped",
      "{\"a\":{\"b\":{\"c\":\"1\"}}} nested by brackets",
      "[\"1\"] as an array"
    ],
    "correctIndex": 2,
    "explanation": "The default extended qs parser builds nested objects from bracket notation. The value lands three levels deep as the string 1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "What does GET /s?tags[]=a&tags[]=b send from the joined value?\n\n```\napp.get(\"/s\", (req, res) => res.send((req.query.tags || []).join(\"-\")));\n```",
    "options": [
      "\"a\" keeping only the last tag",
      "An empty string because tags is flat here",
      "A TypeError because join needs a body",
      "\"a-b\" collected from both bracket values"
    ],
    "correctIndex": 3,
    "explanation": "Empty brackets accumulate values into an array under tags. Joining that array produces a-b for the two submitted values.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "What does GET /s?x=9 send with a custom parser function?\n\n```\napp.set(\"query parser\", () => ({ fixed: 1 }));\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "{\"fixed\":1} returned by the custom parser",
      "{\"x\":\"9\"} from the real query string",
      "{} because custom parsers disable query",
      "A startup error for function parsers"
    ],
    "correctIndex": 0,
    "explanation": "A function query parser fully replaces the built-in parsing and its return value becomes req.query. The handler therefore serializes the fixed object.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "What does GET /s?page=2 send from the type and value?\n\n```\napp.get(\"/s\", (req, res) => res.send(typeof req.query.page + \":\" + req.query.page));\n```",
    "options": [
      "\"number:2\"",
      "\"string:2\", because query values are text",
      "\"undefined:2\"",
      "\"object:2\""
    ],
    "correctIndex": 1,
    "explanation": "Parsers produce strings for scalar values, so typeof reports string even though the text looks numeric. The handler then prints string:2.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "What JSON does GET /s with no query string send?\n\n```\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "null",
      "An empty string",
      "{} an empty object",
      "A 500 because query is undefined"
    ],
    "correctIndex": 2,
    "explanation": "Express exposes an object even when the URL carries no query string. Serializing it yields the empty object {} rather than null.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "What does GET /s?active=true send from the strict check?\n\n```\napp.get(\"/s\", (req, res) => res.send(req.query.active === true ? \"bool\" : typeof req.query.active));\n```",
    "options": [
      "\"bool\", because true parses to boolean",
      "\"undefined\", because booleans need a body",
      "A 400 from the parser",
      "\"string\", because the value stays text"
    ],
    "correctIndex": 3,
    "explanation": "The text true is not coerced to a boolean, so the strict comparison fails. The typeof branch reports string instead.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "What does GET /s?q=node&q=express send from the array length?\n\n```\napp.get(\"/s\", (req, res) => res.send(String(req.query.q.length) + \":\" + req.query.q[1]));\n```",
    "options": [
      "\"2:express\", two collected string values",
      "\"5:express\", length of the single string node",
      "\"1:express\", keeping only the last",
      "A TypeError because q is not indexable"
    ],
    "correctIndex": 0,
    "explanation": "Repeating q collects both values into an array of length two. Index 1 is the second submission, express.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "What does GET /s?a=1&a=2 send with the simple parser?\n\n```\napp.set(\"query parser\", \"simple\");\napp.get(\"/s\", (req, res) => res.send(Array.isArray(req.query.a) ? req.query.a.join(\"+\") : req.query.a));\n```",
    "options": [
      "\"1\", only the first value kept",
      "\"1+2\", querystring also collects repeats into an array",
      "A nested object",
      "An empty body"
    ],
    "correctIndex": 1,
    "explanation": "Node querystring collects repeated keys into arrays just like qs, differing mainly on bracket nesting. The join therefore yields 1+2.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "A POST /s?q=fromurl carries JSON body {\"q\":\"frombody\"}. What does this handler send?\n\n```\napp.use(express.json());\napp.post(\"/s\", (req, res) => res.send(req.query.q + \"/\" + req.body.q));\n```",
    "options": [
      "\"frombody/frombody\" merged from the body",
      "\"fromurl/fromurl\"",
      "\"fromurl/frombody\", query and body kept separate",
      "undefined values because basics conflict"
    ],
    "correctIndex": 2,
    "explanation": "req.query is parsed from the URL while req.body comes from the JSON parser. Concatenating them shows fromurl first and frombody second.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "body-parsers"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "What does GET /s?user[name]=Ada send with the simple parser?\n\n```\napp.set(\"query parser\", \"simple\");\napp.get(\"/s\", (req, res) => res.send(req.query[\"user[name]\"] || \"flat missing\"));\n```",
    "options": [
      "\"Ada\" only after nesting the key",
      "\"flat missing\", because simple drops brackets",
      "An object printed as [object Object]",
      "\"Ada\", kept as the literal flat key user[name]"
    ],
    "correctIndex": 3,
    "explanation": "The simple parser does not interpret brackets, so the full key user[name] holds the value. Reading that literal key returns Ada.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "What does a JSON POST send when the route is registered before the parser?\n\n```\napp.post(\"/in\", (req, res) => res.send(typeof req.body));\napp.use(express.json());\n```",
    "options": [
      "\"undefined\", because the route ran before the parser",
      "\"object\" with the parsed JSON fields",
      "A 400 syntax error",
      "The raw JSON string"
    ],
    "correctIndex": 0,
    "explanation": "The route responds before the parser layer is ever reached, so req.body was never populated. Typeof therefore reports undefined.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "A 25-byte JSON body is posted to a 10-byte limit. What does the error status become?\n\n```\napp.use(express.json({ limit: \"10b\" }));\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"too big\"));\n```",
    "options": [
      "200 in, truncated to 10 bytes",
      "413 too big, from the parser limit error",
      "400 too big",
      "500 too big because limits are server errors"
    ],
    "correctIndex": 1,
    "explanation": "The parser aborts once the byte limit is exceeded and forwards a 413 error. The handler reads err.status and answers too big with that code.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "error-handling"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "What is req.body.a for a POST with Content-Type application/vnd.api+json and this parser?\n\n```\napp.use(express.json({ type: \"application/vnd.api+json\" }));\napp.post(\"/in\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "undefined, because only application/json parses",
      "The raw body string",
      "\"1\" parsed as JSON under the vendor type",
      "A 415 Unsupported Media Type error"
    ],
    "correctIndex": 2,
    "explanation": "The type option redefines which content type the JSON parser accepts. The vendor type therefore parses and body.a reads as the string form of 1.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "A client posts a gzip-compressed JSON body {\"a\":5} with Content-Encoding gzip. What does the handler read?\n\n```\napp.use(express.json());\napp.post(\"/in\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "undefined because gzip bytes are not JSON text",
      "A 400 syntax error from compressed bytes",
      "The compressed length as a number",
      "\"5\", after automatic inflation before parsing"
    ],
    "correctIndex": 3,
    "explanation": "body-parser inflates gzip payloads by default before parsing. The handler therefore sees the decompressed object with a equal to 5.",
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
    "question": "What answers a JSON POST when verify throws?\n\n```\napp.use(express.json({ verify: () => { throw new Error(\"bad signature\"); } }));\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "400 bad signature from the error handler",
      "200 in, because verify errors are ignored",
      "413 from the verify hook",
      "A hang pending route handling"
    ],
    "correctIndex": 0,
    "explanation": "An exception inside verify is forwarded like a parse failure, skipping the route. The error handler sends 400 with the thrown message.",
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
    "question": "What does req.body.name become for {\"name\":\"ada\"} with this reviver?\n\n```\nconst reviver = (k, v) => (k === \"name\" ? String(v).toUpperCase() : v);\napp.use(express.json({ reviver }));\napp.post(\"/in\", (req, res) => res.send(req.body.name));\n```",
    "options": [
      "\"ada\" unchanged",
      "\"ADA\", transformed during parsing by the reviver",
      "undefined, because revivers break parsing",
      "A 500 from the reviver option"
    ],
    "correctIndex": 1,
    "explanation": "JSON.parse invokes the reviver for each member, and the name branch uppercases the value. The handler therefore receives ADA.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "What is req.body for a POST text/plain body hello with both parsers registered?\n\n```\napp.use(express.json());\napp.use(express.text());\napp.post(\"/in\", (req, res) => res.send(typeof req.body + \":\" + req.body));\n```",
    "options": [
      "\"object:[object Object]\" from the JSON parser",
      "undefined, because the first parser consumed it",
      "\"string:hello\" from the text parser after JSON skips",
      "A 415 error because types conflict"
    ],
    "correctIndex": 2,
    "explanation": "The JSON parser skips text/plain without reading the stream, leaving it for express.text. The handler therefore reports a string body with the hello text.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "middleware"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "What does this handler receive for a POST body abc with the raw parser?\n\n```\napp.use(express.raw({ type: \"*/*\" }));\napp.post(\"/in\", (req, res) => res.send(req.body.toString() + \":\" + req.body.length));\n```",
    "options": [
      "\"[object Object]:undefined\" from a parsed object",
      "A JSON syntax error",
      "undefined because raw needs multipart",
      "\"abc:3\" from a Buffer body"
    ],
    "correctIndex": 3,
    "explanation": "express.raw leaves matching bodies as a Buffer. Converting it shows the abc payload and its three-byte length.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "What does verify observe for a POST of the spaced JSON { \"a\" : 1 }?\n\n```\nlet seen = 0;\napp.use(express.json({ verify: (req, res, buf) => { seen = buf.length; } }));\napp.post(\"/in\", (req, res) => res.send(String(seen)));\n```",
    "options": [
      "11, the raw buffered byte count including spaces",
      "0, because verify runs after the handler",
      "7, the compact JSON length",
      "undefined as a string"
    ],
    "correctIndex": 0,
    "explanation": "The verify hook receives the untouched raw buffer before parsing, spaces included. That buffer for the payload described is eleven bytes long.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "What happens to a POST /form when only a path-scoped JSON parser exists?\n\n```\napp.use(\"/api\", express.json());\napp.post(\"/form\", (req, res) => res.send(typeof req.body));\napp.post(\"/api/form\", (req, res) => res.send(typeof req.body));\n```",
    "options": [
      "Both handlers typeof object, parser applies app-wide",
      "The /form handler runs without a parsed body, while /api/form is parsed",
      "Both handlers are undefined because path mounting disables parsers",
      "Express 500s on the unparsed route"
    ],
    "correctIndex": 1,
    "explanation": "The parser is mounted only under /api, so requests outside that prefix skip it. Only the /api/form handler receives a populated body.",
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
    "question": "What does this handler send for a JSON array body [1,2,3]?\n\n```\napp.use(express.json());\napp.post(\"/arr\", (req, res) => res.send(String(req.body[2])));\n```",
    "options": [
      "undefined, because arrays are rejected in strict mode",
      "A 400 syntax error",
      "\"3\", indexing the top-level array body",
      "\"[object Object]\" from an object body"
    ],
    "correctIndex": 2,
    "explanation": "Strict mode accepts arrays as top-level bodies. Index 2 of the parsed array is the number 3, sent as its string form.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "What does a posted JSON string \"hello\" produce with strict disabled?\n\n```\napp.use(express.json({ strict: false }));\napp.post(\"/s\", (req, res) => res.send(typeof req.body + \":\" + req.body));\n```",
    "options": [
      "A 400 error from strict mode, which is off here",
      "An object wrapping the string",
      "undefined because strings need urlencoded",
      "\"string:hello\" as a primitive body"
    ],
    "correctIndex": 3,
    "explanation": "Setting strict false lifts the container-only rule, so the decoded string primitive becomes req.body. The handler reports its type and text.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "What does this handler send for body {\"a\":1,\"a\":2}?\n\n```\napp.use(express.json());\napp.post(\"/dup\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "\"2\", the last duplicate overwrites",
      "\"1\", the first duplicate wins",
      "A 400 duplicate key error",
      "\"1,2\" combined values"
    ],
    "correctIndex": 0,
    "explanation": "JSON.parse assigns members sequentially, so the second a replaces the first. The handler reads the surviving value 2.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "A POST sends Content-Type application/json; charset=utf-8 with body {\"a\":7}. What is req.body.a?\n\n```\napp.use(express.json());\napp.post(\"/c\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "undefined, because the charset blocks matching",
      "\"7\", parsed despite the charset parameter",
      "A 415 unsupported media type error",
      "\"application/json\" as the body"
    ],
    "correctIndex": 1,
    "explanation": "Media-type matching ignores parameters such as charset. The body therefore parses and a reads as 7.",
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
    "question": "What answers GET /circ when the handler sends a circular object?\n\n```\napp.get(\"/circ\", (req, res) => { const o = {}; o.self = o; res.json(o); });\napp.use((err, req, res, next) => res.status(500).send(\"json failed\"));\n```",
    "options": [
      "200 with the self key dropped",
      "A truncated JSON body with the cycle cut",
      "500 json failed, raised by stringify and caught as an error",
      "The process crashes with no response"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify throws on circular structures, and the synchronous throw reaches error middleware. The handler replies 500 json failed.",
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
    "question": "What body does GET /me send for this object with toJSON?\n\n```\napp.get(\"/me\", (req, res) => res.json({ name: \"Ada\", toJSON() { return { display: this.name }; } }));\n```",
    "options": [
      "{\"name\":\"Ada\"} ignoring toJSON",
      "An empty object",
      "A 500 because functions cannot serialize",
      "{\"display\":\"Ada\"} from the custom toJSON result"
    ],
    "correctIndex": 3,
    "explanation": "res.json uses JSON.stringify, which invokes toJSON when present. The serialized body therefore contains only the display field.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "A JSON body arrives prefixed with a UTF-8 BOM. What does this handler send?\n\n```\napp.use(express.json());\napp.post(\"/bom\", (req, res) => res.send(String(req.body.ok)));\n```",
    "options": [
      "\"true\", because the parser strips the BOM first",
      "400 malformed JSON from the BOM",
      "undefined because BOM bodies skip parsing",
      "The BOM character as the body"
    ],
    "correctIndex": 0,
    "explanation": "body-parser strips a leading BOM before invoking JSON.parse. The ok field is therefore read normally as true.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "What does a whitespace-padded JSON body produce here?\n\n```\napp.use(express.json());\napp.post(\"/w\", (req, res) => res.send(String(req.body.a)));\n```",
    "options": [
      "A 400 error for the padding",
      "The parsed a value, because JSON allows surrounding whitespace",
      "undefined because padding blocks parsing",
      "The padding copied into a string field"
    ],
    "correctIndex": 1,
    "explanation": "Insignificant whitespace around the document is legal JSON. The parser accepts the padded body and a holds its usual value.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "What does this handler send for a posted body {\"note\":null}?\n\n```\napp.use(express.json());\napp.post(\"/n\", (req, res) => res.send(String(req.body.note) + \":\" + (req.body.note === null)));\n```",
    "options": [
      "\"undefined:false\", because null members are dropped",
      "\"object:true\" for parsed nulls",
      "\"null:true\", preserving the explicit null",
      "A 400 because null is invalid JSON"
    ],
    "correctIndex": 2,
    "explanation": "JSON null members survive parsing as the null value. String conversion prints null and the strict equality branch reports true.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "How is the body of GET /flat formatted with json spaces set to 0?\n\n```\napp.set(\"json spaces\", 0);\napp.get(\"/flat\", (req, res) => res.json({ a: 1, b: 2 }));\n```",
    "options": [
      "Pretty-printed across several lines",
      "Wrapped as a padded callback call",
      "Sent with HTML escaping on every key",
      "Compact on one line with no added indentation"
    ],
    "correctIndex": 3,
    "explanation": "A json spaces value of 0 disables pretty indentation in stringify. The payload is therefore emitted compactly on a single line.",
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
    "question": "What does this handler send for form body a[b]=c with flat parsing?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(req.body[\"a[b]\"] || \"missing\"));\n```",
    "options": [
      "\"c\", kept under the literal flat key a[b]",
      "\"missing\", because brackets never form keys",
      "An object printed as [object Object]",
      "A 400 from the bracket key"
    ],
    "correctIndex": 0,
    "explanation": "querystring mode does not interpret brackets, so the whole submitted name is the key. Reading it literally returns the c value.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "What does POST user[addr][city]=Oslo send with extended parsing?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(req.body.user.addr.city));\n```",
    "options": [
      "undefined, because forms are always flat",
      "\"Oslo\", nested three levels by brackets",
      "A flat key lookup result instead",
      "The whole body serialized"
    ],
    "correctIndex": 1,
    "explanation": "qs builds nested objects from each bracket pair. The city leaf is therefore reachable at body.user.addr.city.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "What does POST a[0]=x&a[1]=y send from the joined array?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(req.body.a.join(\"-\")));\n```",
    "options": [
      "\"x\" keeping only index 0",
      "An error because a is an object here",
      "\"x-y\" from both indexed values",
      "Two flat keys joined by the handler incorrectly"
    ],
    "correctIndex": 2,
    "explanation": "Numeric brackets produce a true array under a. Joining its two entries yields x-y.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "What does POST name=John+Doe send from the decoded field?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(req.body.name));\n```",
    "options": [
      "\"John+Doe\" with the plus preserved",
      "\"JohnDoe\" with plus removed",
      "A 400 because plus is invalid in forms",
      "\"John Doe\" with plus decoded to a space"
    ],
    "correctIndex": 3,
    "explanation": "Form encoding uses plus for spaces, and the parser reverses it. The handler sends the name with a real space between the parts.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "What does POST city=Z%C3%BCrich send with the default charset?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(req.body.city));\n```",
    "options": [
      "\"Zürich\" decoded as UTF-8 text",
      "\"ZC3BCrich\" with escapes left literal",
      "Empty because non-ASCII bytes are dropped",
      "A 400 for the percent escapes"
    ],
    "correctIndex": 0,
    "explanation": "The default utf-8 charset decodes the percent-bytes into the intended u-umlaut character. The handler therefore sends Zürich.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "A form posts three fields to a parameterLimit of 2. What responds?\n\n```\napp.use(express.urlencoded({ extended: false, parameterLimit: 2 }));\napp.post(\"/f\", (req, res) => res.send(\"ok\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"form rejected\"));\n```",
    "options": [
      "200 ok with the third field dropped",
      "413 form rejected from the limit error",
      "400 form rejected",
      "A hang waiting for more parameters"
    ],
    "correctIndex": 1,
    "explanation": "Exceeding parameterLimit aborts parsing with a 413-class error. The error handler answers form rejected with that status.",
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
    "question": "What does POST flag&x=1 send from the flag length check?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.send(String(req.body.flag.length))); \n```",
    "options": [
      "\"undefined\" because flag has no value",
      "A TypeError because flag is absent",
      "\"0\", the empty string length",
      "\"4\" counting the letters of flag"
    ],
    "correctIndex": 2,
    "explanation": "A valueless field parses to an empty string, whose length is zero. The handler therefore sends 0 rather than failing.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "What does a JSON POST send when only the urlencoded parser is registered?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(String(req.body && req.body.a)));\n```",
    "options": [
      "The parsed a field from the JSON",
      "A 415 from the urlencoded parser",
      "The raw JSON string",
      "\"undefined\", because the form parser skips JSON bodies"
    ],
    "correctIndex": 3,
    "explanation": "The urlencoded parser matches only its own media type and leaves JSON untouched. No parsed body exists, so the guarded read prints undefined.",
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
    "question": "What JSON does POST items[][id]=1&items[][id]=2 send with extended parsing?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body.items));\n```",
    "options": [
      "[{\"id\":\"1\"},{\"id\":\"2\"}] as two objects in an array",
      "{\"id\":\"2\"} keeping only the last object",
      "[\"1\",\"2\"] with ids flattened",
      "A flat key items[][id]"
    ],
    "correctIndex": 0,
    "explanation": "qs reads [] as a new array element for each group. The two submissions therefore become two one-field objects in order.",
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
    "question": "What does POST a[b]=c with Content-Type application/json send through only the urlencoded parser?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.send(String(req.body && req.body.a)));\n```",
    "options": [
      "An object {b:\"c\"} under a",
      "\"undefined\", because the media type does not match",
      "The string c at top level",
      "A 400 bracket syntax error"
    ],
    "correctIndex": 1,
    "explanation": "Content-Type matching gates the parser before any bracket logic runs. A JSON-typed body is skipped, so the guarded read prints undefined.",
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
    "question": "A multipart POST sends avatar file me.png. What does this handler send?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file.originalname));\n```",
    "options": [
      "undefined, because single hides filenames",
      "The server generated disk filename",
      "\"me.png\", the client supplied original name",
      "An empty string from memory storage"
    ],
    "correctIndex": 2,
    "explanation": "With memory storage the file metadata still records originalname from the part headers. The handler sends me.png back to the client.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "Two photos a.jpg and b.jpg are posted to the photos field. What does this send?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.array(\"photos\"), (req, res) => res.send(req.files.map((f) => f.originalname).join(\",\")));\n```",
    "options": [
      "\"a.jpg\" keeping only the first file",
      "A keyed object printed as [object Object]",
      "An error because array needs fields()",
      "\"a.jpg,b.jpg\" in submission order"
    ],
    "correctIndex": 3,
    "explanation": "array collects every file from the photos field into req.files in arrival order. Mapping originalname and joining yields both names.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "A cover file front.png is posted with fields upload. What does this send?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.fields([{ name: \"avatar\" }, { name: \"cover\" }]), (req, res) => res.send(req.files.cover[0].originalname));\n```",
    "options": [
      "\"front.png\" from the cover group",
      "undefined, because fields returns a flat array",
      "The avatar file name",
      "A 500 from mixed field names"
    ],
    "correctIndex": 0,
    "explanation": "fields groups files under their field names, each group an array. The cover entry therefore holds front.png at index zero.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "A multipart form posts only the text field title=Hello. What does this send?\n\n```\nconst upload = multer();\napp.post(\"/note\", upload.none(), (req, res) => res.send(req.body.title));\n```",
    "options": [
      "undefined, because none() disables parsing",
      "\"Hello\" from the parsed text fields",
      "A 400 unexpected field error",
      "The raw multipart body string"
    ],
    "correctIndex": 1,
    "explanation": "none() runs multipart parsing for text fields without expecting files. The title field lands on req.body and is sent back.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "A PDF is posted to an images-only filter that errors. What responds?\n\n```\nconst upload = multer({ fileFilter: (req, file, cb) => cb(new Error(\"images only\")) });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(\"accepted\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "200 accepted, because filters only log",
      "The file silently skipped with accepted sent",
      "400 images only from the error handler",
      "413 from the filter error"
    ],
    "correctIndex": 2,
    "explanation": "Calling the fileFilter callback with an error forwards it past the route. The error handler therefore sends 400 images only.",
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
    "question": "The filter skips a text file with cb(null, false). What does the handler send?\n\n```\nconst upload = multer({ storage: multer.memoryStorage(), fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith(\"image/\")) });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file ? req.file.originalname : \"no file\"));\n```",
    "options": [
      "The text filename, because skipping is advisory",
      "A 400 error from the filter",
      "An empty 200 body",
      "\"no file\", because the skipped upload leaves req.file unset"
    ],
    "correctIndex": 3,
    "explanation": "cb(null, false) discards the file without raising an error, so single leaves req.file undefined. The handler falls back to the no file message.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "validation"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "What filename does the handler send with this disk storage?\n\n```\nconst storage = multer.diskStorage({\n  destination: \"uploads\",\n  filename: (req, file, cb) => cb(null, \"fixed.png\"),\n});\nconst upload = multer({ storage });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file.filename));\n```",
    "options": [
      "\"fixed.png\" generated by the filename callback",
      "The client original name always",
      "A random multer name ignoring callbacks",
      "undefined because disk names stay server-side"
    ],
    "correctIndex": 0,
    "explanation": "The filename callback chooses the stored name for each upload. req.file.filename therefore reflects the fixed.png value it supplied.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "deployment"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "A three-byte file abc is uploaded with memory storage. What does this send?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.single(\"doc\"), (req, res) => res.send(String(req.file.size) + \":\" + req.file.buffer.toString()));\n```",
    "options": [
      "\"undefined:abc\" without a size",
      "\"3:abc\" from size and buffer metadata",
      "\"0:abc\" because memory sets size later",
      "A 500 because buffer is unavailable"
    ],
    "correctIndex": 1,
    "explanation": "Memory storage exposes both the byte count and the contents buffer. The handler sends 3:abc for this upload.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "A client declares image/png for a part whose bytes are plain text. What does req.file.mimetype report?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/u\", upload.single(\"avatar\"), (req, res) => res.send(req.file.mimetype));\n```",
    "options": [
      "text/plain sniffed from the actual bytes",
      "application/octet-stream normalized by multer",
      "\"image/png\" as declared by the client part header",
      "An error because declaration and bytes disagree"
    ],
    "correctIndex": 2,
    "explanation": "Multer trusts the declared part mimetype rather than sniffing content. The handler therefore receives image/png even though the bytes are text.",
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
    "question": "What does this handler send for an upload stored under dest uploads?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/u\", upload.single(\"doc\"), (req, res) => res.send(String(req.file.path.startsWith(\"uploads/\"))));\n```",
    "options": [
      "\"false\", because dest applies only to responses",
      "The temp directory of the OS instead",
      "A 500 because dest needs diskStorage explicit",
      "\"true\", the stored path begins with the dest directory"
    ],
    "correctIndex": 3,
    "explanation": "The dest shorthand configures disk storage into that directory with generated names. req.file.path consequently starts with uploads/.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "deployment"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "What does GET /list?page=abc send with this handler?\n\n```\napp.get(\"/list\", query(\"page\").isInt(), (req, res) => {\n  const errors = validationResult(req);\n  if (!errors.isEmpty()) return res.status(400).send(\"bad page\");\n  res.send(\"listed\");\n});\n```",
    "options": [
      "400 bad page, because abc is not an integer string",
      "\"listed\", because query values escape validation",
      "500 from the isInt chain",
      "A redirect to page 1"
    ],
    "correctIndex": 0,
    "explanation": "The query validator records a failure for the non-integer page value. The handler sees non-empty errors and answers 400 bad page.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "query"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "What does GET /u/not-a-uuid send with this param chain?\n\n```\napp.get(\"/u/:id\", param(\"id\").isUUID(), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"uuid ok\" : \"bad id\");\n});\n```",
    "options": [
      "\"uuid ok\", because params are trusted",
      "\"bad id\", because the value is not a UUID",
      "404 from the router",
      "A 500 because param needs body()"
    ],
    "correctIndex": 1,
    "explanation": "param() targets the captured id segment, which fails the UUID check here. The handler therefore branches to the bad id response.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "params"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "A request arrives without the x-token header. What does this send?\n\n```\napp.get(\"/h\", header(\"x-token\").notEmpty(), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"has token\" : \"no token\");\n});\n```",
    "options": [
      "\"has token\", because missing headers pass notEmpty",
      "401 from express-validator itself",
      "\"no token\", because the absent header is empty",
      "A hang because header() needs a parser"
    ],
    "correctIndex": 2,
    "explanation": "header() validates against request headers, and a missing x-token fails notEmpty. The handler reports no token through the errors branch.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "request"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "A POST sends {\"password\":\"secret\",\"confirm\":\"nope\"}. What does this send?\n\n```\napp.post(\"/pw\", body(\"confirm\").custom((value, { req }) => value === req.body.password), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"match\" : \"mismatch\");\n});\n```",
    "options": [
      "\"match\", because confirm exists as a field",
      "400 automatically from custom()",
      "A 500 because custom cannot read siblings",
      "\"mismatch\", because the custom check compares against password"
    ],
    "correctIndex": 3,
    "explanation": "The custom validator receives the request metadata and compares confirm with the password field. The differing values fail, so the handler sends mismatch.",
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
    "question": "A POST sends neither email nor phone. What does this send?\n\n```\napp.post(\"/contact\", oneOf([body(\"email\").isEmail(), body(\"phone\").isMobilePhone()]), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"contact ok\" : \"need contact\");\n});\n```",
    "options": [
      "\"need contact\", because neither alternative passes",
      "\"contact ok\", because oneOf passes when empty",
      "Only the email error as a 500",
      "A redirect because oneOf skips middleware"
    ],
    "correctIndex": 0,
    "explanation": "oneOf requires at least one alternative chain to pass. With both fields missing, every alternative fails and the handler sends need contact.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "A POST sends name \"  Ada  \" (with spaces). What does this send?\n\n```\napp.post(\"/n\", body(\"name\").trim().isLength({ min: 3 }), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? req.body.name : \"bad name\");\n});\n```",
    "options": [
      "\"bad name\", because the raw length includes spaces",
      "\"Ada\", trimmed before validation and storage on req.body",
      "The untrimmed padded string",
      "A 500 from trim ordering"
    ],
    "correctIndex": 1,
    "explanation": "trim runs first in the chain, cleaning the value before the length check and mutating req.body. The handler therefore sends the cleaned Ada.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "What does this handler send for a posted age of \"41\" as a string?\n\n```\napp.post(\"/age\", body(\"age\").toInt(), (req, res) => res.send(typeof req.body.age + \":\" + req.body.age));\n```",
    "options": [
      "\"string:41\", because sanitizers never convert",
      "\"undefined:41\"",
      "\"number:41\", converted by the toInt sanitizer",
      "A validation error because toInt needs isInt first"
    ],
    "correctIndex": 2,
    "explanation": "toInt is a sanitizer that rewrites the field as a number in place. The handler therefore reports number type with the 41 value.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "A POST with an empty JSON body hits this optional chain. What sends?\n\n```\napp.post(\"/opt\", body(\"nickname\").optional().isLength({ min: 2 }), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"ok\" : \"bad nickname\");\n});\n```",
    "options": [
      "\"bad nickname\", because missing fails isLength",
      "400 from the chain itself",
      "A 500 because nickname is undefined",
      "\"ok\", because optional skips the chain for absent fields"
    ],
    "correctIndex": 3,
    "explanation": "optional short-circuits the remaining steps when the field is undefined. No error is recorded, so the handler sends ok.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "A POST sends {\"email\":\"nope\",\"age\":\"x\"}. What count does this send?\n\n```\napp.post(\"/v\", body(\"email\").isEmail(), body(\"age\").isInt(), (req, res) => {\n  res.send(String(validationResult(req).array().length));\n});\n```",
    "options": [
      "\"2\", one error per failing chain",
      "\"1\", stopping at the first failure",
      "\"0\", because arrays collect successes",
      "A 500 because two chains conflict"
    ],
    "correctIndex": 0,
    "explanation": "Each chain records its own failure unless bail intervenes. With both fields invalid, the errors array has length two.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "A POST sends {\"age\":\"12\"} against this schema. What does the handler send?\n\n```\nconst schema = { age: { isInt: { options: { min: 18 } } } };\napp.post(\"/s\", checkSchema(schema), (req, res) => {\n  res.send(validationResult(req).isEmpty() ? \"adult\" : \"underage\");\n});\n```",
    "options": [
      "\"adult\", because schema options are advisory",
      "\"underage\", because 12 violates the min 18 rule",
      "A 500 because checkSchema needs a database",
      "\"12\" echoing the raw field"
    ],
    "correctIndex": 1,
    "explanation": "checkSchema compiles the declarative rule into a chain, and 12 fails the minimum. The handler therefore takes the underage branch.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "What does GET /c send for typeof req.cookies without cookie-parser?\n\n```\napp.get(\"/c\", (req, res) => res.send(typeof req.cookies));\n```",
    "options": [
      "\"object\" parsed by Express core",
      "\"string\" with the raw header",
      "\"undefined\", because no parser middleware ran",
      "A 500 because cookies need a secret"
    ],
    "correctIndex": 2,
    "explanation": "Express does not parse cookies itself, so the property is unset. Only cookie-parser populates req.cookies as an object.",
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
    "question": "What Max-Age appears when maxAge is 60000 milliseconds?\n\n```\napp.get(\"/set\", (req, res) => { res.cookie(\"theme\", \"dark\", { maxAge: 60000 }); res.send(\"set\"); });\n```",
    "options": [
      "Max-Age=60000 treated as seconds",
      "No Max-Age, only Expires",
      "Malformed header rejected by Express",
      "Max-Age=60, converted from milliseconds"
    ],
    "correctIndex": 3,
    "explanation": "Express interprets maxAge in milliseconds and emits Max-Age in seconds. Sixty thousand milliseconds therefore become Max-Age=60.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "A logout route calls clearCookie(\"sid\", { path: \"/\" }) for a cookie set with path \"/app\". What happens in the browser?\n\n```\n// login earlier: res.cookie(\"sid\", \"x\", { path: \"/app\" });\napp.post(\"/logout\", (req, res) => { res.clearCookie(\"sid\", { path: \"/\" }); res.send(\"bye\"); });\n```",
    "options": [
      "A different root-path cookie expires, and the /app sid survives",
      "The /app cookie is deleted",
      "Both cookies are deleted by name alone",
      "Express merges the paths and deletes both"
    ],
    "correctIndex": 0,
    "explanation": "Cookies are keyed by name plus path and domain. Clearing path / does not match the stored /app cookie, so the original remains in the browser.",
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
    "question": "What does GET /c send after this cookie round-trips through the browser?\n\n```\napp.get(\"/set\", (req, res) => { res.cookie(\"label\", \"a b;c\"); res.send(\"set\"); });\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => res.send(req.cookies.label));\n```",
    "options": [
      "\"a\" truncated at the space",
      "\"a b;c\" decoded back to the original text",
      "The percent-encoded wire form",
      "undefined because semicolons break parsing"
    ],
    "correctIndex": 1,
    "explanation": "res.cookie percent-encodes the value for the header and cookie-parser decodes it on the way back in. The handler therefore sees the original a b;c text.",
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
    "question": "A request carries Cookie: theme=dark; lang=en. What does this send?\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => res.send(req.cookies.lang));\n```",
    "options": [
      "\"dark\", the first cookie",
      "undefined because only one cookie parses",
      "\"en\", read from the parsed cookies object",
      "The raw header string"
    ],
    "correctIndex": 2,
    "explanation": "cookie-parser splits the header into an object by cookie name. The lang entry therefore reads en independently of theme.",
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
    "question": "A browser follows a link from another site to GET /home. Which cookies arrive when sid is SameSite=Strict?\n\n```\nres.cookie(\"sid\", \"x\", { sameSite: \"strict\" });\n```",
    "options": [
      "Strict cookies are sent on top-level GET navigations",
      "Strict behaves like Lax and sends it",
      "The request fails before cookies are considered",
      "The strict sid is withheld on this cross-site navigation"
    ],
    "correctIndex": 3,
    "explanation": "Strict withholds cookies on cross-site requests even for top-level GETs. The arrival request therefore carries no sid cookie.",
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
    "question": "What flags appear in Set-Cookie for this hardened cookie over HTTPS?\n\n```\napp.get(\"/set\", (req, res) => { res.cookie(\"sid\", \"x\", { httpOnly: true, secure: true, sameSite: \"lax\" }); res.send(\"set\"); });\n```",
    "options": [
      "HttpOnly, Secure and SameSite=Lax attributes",
      "Only the name and value",
      "Expires because secure implies persistence",
      "Domain=.example for widening scope"
    ],
    "correctIndex": 0,
    "explanation": "Each option maps to its attribute in the Set-Cookie header. The response consequently carries HttpOnly, Secure and SameSite=Lax together.",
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
    "question": "The cookie below is set on Monday. When is it still sent after the browser restarts?\n\n```\nres.cookie(\"theme\", \"dark\", { maxAge: 7 * 24 * 60 * 60 * 1000 });\n```",
    "options": [
      "Never; cookies die with the browser session",
      "For up to seven days, as a persistent cookie",
      "Only while the tab that set it stays open",
      "Until the server restarts"
    ],
    "correctIndex": 1,
    "explanation": "A week-long maxAge makes this a persistent cookie stored by the browser. It survives restarts until the expiry instant passes.",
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
    "question": "A response over plain HTTP sets this cookie. What does a modern browser do?\n\n```\nres.cookie(\"__Host-sid\", \"x\", { path: \"/\" });\n```",
    "options": [
      "Stores it because the prefix is cosmetic",
      "Stores it but renames it to sid",
      "Rejects it because __Host- requires Secure",
      "Downcasts it to a session cookie"
    ],
    "correctIndex": 2,
    "explanation": "The __Host- contract demands Secure, Path=/ and no Domain. Missing Secure over HTTP causes the browser to refuse the cookie entirely.",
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
    "question": "A valid signed user cookie arrives with the parser secret configured. What sends?\n\n```\napp.use(cookieParser(\"s3cret\"));\napp.get(\"/me\", (req, res) => res.send(String(req.signedCookies.user)));\n```",
    "options": [
      "undefined because signed cookies need sessions",
      "false because verification always fails after signing",
      "The raw signature string",
      "The verified user value from req.signedCookies"
    ],
    "correctIndex": 3,
    "explanation": "With the same secret, cookie-parser verifies the signature and exposes the trusted value in signedCookies. The handler sends that user value.",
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
    "question": "Which file renders for this call when view engine is pug?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"/srv/views\");\napp.get(\"/admin\", (req, res) => res.render(\"users/list\"));\n```",
    "options": [
      "/srv/views/users/list.pug preserving the subdirectory",
      "/srv/views/list.pug at the root",
      "A route named users/list",
      "No file, because slashes need encoding"
    ],
    "correctIndex": 0,
    "explanation": "View names keep their relative subdirectories under the views root. users/list therefore resolves to /srv/views/users/list.pug.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "No view engine setting exists. What happens on res.render(\"index\")?\n\n```\napp.get(\"/\", (req, res, next) => res.render(\"index\", {}, (err) => next(err)));\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "index.json is rendered as HTML",
      "500 with a no default engine message from the callback error",
      "A 404 for the missing engine module",
      "An empty 200 page"
    ],
    "correctIndex": 1,
    "explanation": "An extensionless name with no default engine cannot determine how to render. The callback receives that error and the handler forwards it.",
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
    "question": "Both views directories contain home.pug. Which file serves GET /?\n\n```\napp.set(\"views\", [\"/srv/a\", \"/srv/b\"]);\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "/srv/b/home.pug, because later directories win",
      "Both rendered and concatenated",
      "/srv/a/home.pug, because directories are searched in array order",
      "A startup error for duplicate view names"
    ],
    "correctIndex": 2,
    "explanation": "Lookup walks the views array from the first entry onward and stops at the first match. The a directory template therefore shadows the b one.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "app"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "What status and body does GET /card send with the callback render form?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/card\", (req, res) => {\n  res.render(\"card\", { title: \"Hi\" }, (err, html) => res.status(201).send(html));\n});\n```",
    "options": [
      "200, because render ignores manual status",
      "An automatic 200 plus a second 201 body",
      "500 because callbacks cannot set status",
      "201 with the rendered card HTML sent by the callback"
    ],
    "correctIndex": 3,
    "explanation": "Supplying a callback transfers sending responsibility to application code. The handler sets 201 itself and sends the HTML string it received.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "The callback form receives an error for a missing template. What does this handler send?\n\n```\napp.get(\"/gone\", (req, res) => {\n  res.render(\"missing\", {}, (err, html) => {\n    if (err) return res.status(500).send(\"template missing\");\n    res.send(html);\n  });\n});\n```",
    "options": [
      "500 template missing from the callback branch",
      "A blank 200 page",
      "The Express default error page",
      "404 automatically from render"
    ],
    "correctIndex": 0,
    "explanation": "With a callback, lookup failures arrive as err instead of an automatic response. The branch sends its own 500 template missing message.",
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
    "question": "Layout file says html/body contains block content, and index.pug extends it with p Hello. What does GET / send?\n\n```\n// views/index.pug: extends layout  /  block content  /    p Hello\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "Only the literal p Hello line without markup",
      "A full HTML page with Hello inside the layout body block",
      "A 500 because Express has no layout concept",
      "The layout file alone without the block content"
    ],
    "correctIndex": 1,
    "explanation": "Inheritance is handled by the Pug engine: index fills the layout block. Express renders index and the client receives the composed full page.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "The process is launched from /srv while views is set relatively to views. Which directory is searched?\n\n```\napp.set(\"views\", \"views\");\napp.set(\"view engine\", \"pug\");\n```",
    "options": [
      "The directory of the entry file",
      "node_modules/views",
      "/srv/views, resolved against the working directory",
      "No directory, because relative views are invalid"
    ],
    "correctIndex": 2,
    "explanation": "Relative views values resolve from process.cwd() at runtime. Launching in /srv therefore searches /srv/views for templates.",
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
    "question": "Template index.pug contains h1= title. What does GET / show?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\", { title: \"Welcome\" }));\n```",
    "options": [
      "An empty heading because render drops options",
      "The literal text = title",
      "A 500 unless title is also in app.locals",
      "Welcome inside the h1 from the render locals"
    ],
    "correctIndex": 3,
    "explanation": "Options passed to res.render become template locals. The engine substitutes title into the heading, producing Welcome.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "locals"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "A client requests /page?view=../secret. What is the security problem with this handler?\n\n```\napp.get(\"/page\", (req, res) => res.render(req.query.view));\n```",
    "options": [
      "The traversal name resolves outside the views directory, letting clients choose unintended templates",
      "None; Express strips all dot segments from view names",
      "Query views always render JSON instead of templates",
      "The handler 500s safely on every input"
    ],
    "correctIndex": 0,
    "explanation": "View names are joined as paths, so ../ fragments climb out of the views root. Accepting raw query input lets outsiders render files the app never intended to expose.",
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
    "question": "What Content-Type does the client observe for a successful GET /?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "application/json with an HTML body",
      "text/html; charset=utf-8 with the rendered page",
      "No Content-Type header",
      "text/plain because templates are markup text"
    ],
    "correctIndex": 1,
    "explanation": "res.render treats its output as an HTML document and sets the corresponding type. Clients therefore receive text/html; charset=utf-8.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "response"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "What does GET / render with this registered engine?\n\n```\napp.engine(\"tmpl\", (file, opts, cb) => cb(null, \"tmpl:\" + opts.title));\napp.set(\"view engine\", \"tmpl\");\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"News\" }));\n```",
    "options": [
      "A require error for missing tmpl package",
      "The file contents of home.tmpl unprocessed",
      "\"tmpl:News\" produced by the custom engine",
      "An empty body because engines need Express 4"
    ],
    "correctIndex": 2,
    "explanation": "Registration maps the tmpl extension to the supplied function. The engine receives render locals and its callback string becomes the response.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "A module exports.__express is registered for .up. What does page.up render through?\n\n```\nconst upEngine = { __express: (file, opts, cb) => cb(null, \"UP:\" + opts.word) };\napp.engine(\"up\", upEngine.__express);\napp.set(\"view engine\", \"up\");\napp.get(\"/\", (req, res) => res.render(\"page\", { word: \"hi\" }));\n```",
    "options": [
      "Express ignores __express properties",
      "A fallback to text rendering",
      "A startup error for object engines",
      "The __express function, sending UP:hi"
    ],
    "correctIndex": 3,
    "explanation": "The __express property holds the callable engine implementation. Registering it for the up extension routes page.up rendering through it.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "The pug package is installed but app.engine was never called. What renders index.pug?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "The pug engine, loaded by requiring the pug package",
      "Nothing until registration happens",
      "A plain copy of the template source",
      "JSON built from the template file"
    ],
    "correctIndex": 0,
    "explanation": "Express resolves unregistered engines by requiring a module named for the extension. The installed pug package supplies __express for the render.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "The engine reads file contents hi and uppercases them in its callback. What does GET / send?\n\n```\napp.engine(\"up\", (file, opts, cb) => fs.readFile(file, \"utf8\", (e, data) => cb(e, data.toUpperCase())));\napp.set(\"view engine\", \"up\");\napp.get(\"/\", (req, res) => res.render(\"note\"));\n```",
    "options": [
      "\"hi\" because engines cannot transform output",
      "\"HI\" from the callback transformed string",
      "A 500 because extra callback work is invalid",
      "Empty output because reads are async"
    ],
    "correctIndex": 1,
    "explanation": "The engine controls output assembly, including transforms, before calling back. Express sends the callback string HI as the page body.",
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
    "question": "What renders page.hbs when hbs is registered to a handlebars adapter?\n\n```\napp.engine(\"hbs\", hbsEngine);\napp.get(\"/\", (req, res) => res.render(\"page.hbs\", { name: \"Ada\" }));\n```",
    "options": [
      "The default pug engine if configured earlier elsewhere",
      "A require error because extensions cannot be explicit",
      "The registered hbs engine selected by the .hbs extension",
      "Static file contents of page.hbs"
    ],
    "correctIndex": 2,
    "explanation": "An explicit extension in the view name selects the engine registered for it. Rendering therefore goes through the hbs adapter with the Ada local.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "What does the engine observe in options.settings for this render?\n\n```\napp.set(\"view engine\", \"tmpl\");\napp.engine(\"tmpl\", (file, opts, cb) => cb(null, opts.settings[\"view engine\"]));\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "undefined because settings stay on the app",
      "The route path /",
      "An error accessing settings",
      "\"tmpl\" read from the injected settings object"
    ],
    "correctIndex": 3,
    "explanation": "Express merges application settings into engine options under settings. The engine can read view engine back as tmpl.",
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
    "question": "No xyz package exists and no engine is registered. What answers GET /?\n\n```\napp.get(\"/\", (req, res, next) => res.render(\"page.xyz\", {}, (err) => next(err)));\napp.use((err, req, res, next) => res.status(500).send(\"engine missing\"));\n```",
    "options": [
      "500 engine missing after the require failure reaches the callback",
      "The template rendered as plain text",
      "200 with the raw file contents",
      "404 for the unknown extension"
    ],
    "correctIndex": 0,
    "explanation": "Engine resolution tries to require an xyz module and fails. The callback receives that error, the handler forwards it, and the error middleware replies.",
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
    "question": "An engine finishes work with setTimeout before calling back. What does the client receive?\n\n```\napp.engine(\"slow\", (file, opts, cb) => setTimeout(() => cb(null, \"slow done\"), 20));\napp.set(\"view engine\", \"slow\");\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "An immediate empty response",
      "\"slow done\" once the callback fires",
      "A 500 because engines must be synchronous",
      "The template file path as body"
    ],
    "correctIndex": 1,
    "explanation": "Engines may complete asynchronously so long as they eventually call back. Express waits for the callback and sends slow done when it arrives.",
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
    "question": "In production with view caching on, what cache flag does this engine receive?\n\n```\nprocess.env.NODE_ENV = \"production\";\napp.engine(\"tmpl\", (file, opts, cb) => cb(null, String(opts.cache)));\napp.set(\"view engine\", \"tmpl\");\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "\"undefined\" because cache stays on Express",
      "\"false\" until a second request arrives",
      "\"true\", signalling compiled templates may be reused",
      "A 500 because cache needs engine opt-in"
    ],
    "correctIndex": 2,
    "explanation": "Production enables view caching by default in Express, which is reflected in engine options. The callback therefore reports true for this render.",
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
    "question": "An ejs adapter from consolidate is registered for .ejs. What renders GET /?\n\n```\nimport consolidate from \"consolidate\";\napp.engine(\"ejs\", consolidate.ejs);\napp.set(\"view engine\", \"ejs\");\napp.get(\"/\", (req, res) => res.render(\"index\", { name: \"Ada\" }));\n```",
    "options": [
      "A require error because consolidate is not pug",
      "JSON because consolidate serializes locals",
      "An empty page because adapters need manual sends",
      "The EJS template rendered through the consolidated adapter"
    ],
    "correctIndex": 3,
    "explanation": "Consolidate supplies a uniform __express-compatible function for EJS. Registering it lets Express render index.ejs with the provided locals.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "Template home.pug contains p= site. What does GET / show?\n\n```\napp.set(\"view engine\", \"pug\");\napp.locals.site = \"Docs\";\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "\"Docs\" merged from app.locals",
      "An empty paragraph",
      "A 500 for the missing render option",
      "The literal text = site"
    ],
    "correctIndex": 0,
    "explanation": "Application locals are merged into every render by default. The template therefore receives site as Docs without handler involvement.",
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
    "question": "Template contains span= role. Request header x-role: editor arrives. What shows?\n\n```\napp.use((req, res, next) => { res.locals.role = req.get(\"x-role\"); next(); });\napp.get(\"/\", (req, res) => res.render(\"badge\"));\n```",
    "options": [
      "Empty, because middleware cannot set locals",
      "\"editor\" copied into res.locals before the route",
      "The raw header line",
      "A 500 because role is not a render option"
    ],
    "correctIndex": 1,
    "explanation": "The middleware copies the header onto response locals before the handler renders. The template therefore prints editor.",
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
    "question": "Template prints title. All three layers set different values. Which shows?\n\n```\napp.locals.title = \"App\";\napp.use((req, res, next) => { res.locals.title = \"Response\"; next(); });\napp.get(\"/\", (req, res) => res.render(\"page\", { title: \"Render\" }));\n```",
    "options": [
      "\"App\" from the lowest layer",
      "\"Response\" because middleware runs last",
      "\"Render\" from the explicit render options winning the merge",
      "All three concatenated"
    ],
    "correctIndex": 2,
    "explanation": "Merge order layers render options above res.locals above app.locals. The explicit Render value therefore wins for title.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "Template prints theme. Middleware sets light and render options set dark. What shows?\n\n```\napp.use((req, res, next) => { res.locals.theme = \"light\"; next(); });\napp.get(\"/\", (req, res) => res.render(\"page\", { theme: \"dark\" }));\n```",
    "options": [
      "\"light\", because res.locals overrides render options",
      "An empty value from the conflict",
      "A 500 duplicate local error",
      "\"dark\", because render options merge last"
    ],
    "correctIndex": 3,
    "explanation": "Explicit render options sit on top of the merge stack. Their theme value replaces the response-local one for this render.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "Two sequential GET /count requests arrive. What does the second show?\n\n```\napp.use((req, res, next) => { res.locals.n = (res.locals.n || 0) + 1; next(); });\napp.get(\"/count\", (req, res) => res.send(String(res.locals.n)));\n```",
    "options": [
      "\"1\", because res.locals is recreated per request",
      "\"2\", accumulating across requests",
      "undefined on the second request",
      "A 500 from shared locals"
    ],
    "correctIndex": 0,
    "explanation": "Response locals do not persist between requests. The middleware starts from a fresh object each time, so the counter always computes 1.",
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
    "question": "First GET /rename sets site to New. What does the next GET / show in the template?\n\n```\napp.locals.site = \"Old\";\napp.get(\"/rename\", (req, res) => { app.locals.site = \"New\"; res.send(\"renamed\"); });\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "\"Old\" frozen at startup",
      "\"New\" because app.locals is the live shared object",
      "Empty because mutations break rendering",
      "A 403 because handlers cannot write app.locals"
    ],
    "correctIndex": 1,
    "explanation": "The handler mutates the shared app.locals object, and later renders merge its current contents. The home template therefore shows New.",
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
    "question": "Template contains p= shout(word). What does GET / show?\n\n```\napp.locals.shout = (s) => s.toUpperCase();\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"yell\", { word: \"hey\" }));\n```",
    "options": [
      "A 500 because functions cannot be locals",
      "The literal function source text",
      "\"HEY\" from calling the app.locals helper",
      "An empty paragraph"
    ],
    "correctIndex": 2,
    "explanation": "Locals can carry functions, and templates receive them like any value. Calling shout with hey produces HEY in the output.",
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
    "question": "Template prints late. What does GET /a show with locals set after the route?\n\n```\napp.get(\"/a\", (req, res) => res.render(\"page\"));\napp.use((req, res, next) => { res.locals.late = \"too late\"; next(); });\n```",
    "options": [
      "\"too late\", because middleware order is flexible",
      "\"page\" as the template name printed",
      "A redirect to the middleware",
      "Empty or engine error, because rendering already happened before the middleware"
    ],
    "correctIndex": 3,
    "explanation": "The route renders and ends the response before the later middleware can run. Its late local therefore never reaches this template.",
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
    "question": "Middleware sets res.locals.theme to dark. What body does GET /api send?\n\n```\napp.use((req, res, next) => { res.locals.theme = \"dark\"; next(); });\napp.get(\"/api\", (req, res) => res.send(\"plain\"));\n```",
    "options": [
      "\"plain\" only, locals do not affect res.send text",
      "{\"theme\":\"dark\"} automatically appended",
      "The theme value instead of plain",
      "A 500 because locals need a view"
    ],
    "correctIndex": 0,
    "explanation": "res.send bypasses the template pipeline locals exist for. The body is exactly the plain string despite theme being stored.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "response"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "Template prints theme and user. Render options supply only user. What else shows?\n\n```\napp.use((req, res, next) => { res.locals.theme = \"dark\"; next(); });\napp.get(\"/\", (req, res) => res.render(\"page\", { user: \"Ada\" }));\n```",
    "options": [
      "Theme errors because render options replace all locals",
      "\"dark\" inherited from res.locals alongside Ada from options",
      "Only Ada, with theme blanked by the merge",
      "A merged JSON string printed raw"
    ],
    "correctIndex": 1,
    "explanation": "Layers merge rather than replace, so response locals persist under render options. The template sees both dark theme and Ada user.",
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
    "question": "What Cache-Control does GET /app.css carry with a one-hour maxAge?\n\n```\napp.use(express.static(\"public\", { maxAge: 3600000 }));\n```",
    "options": [
      "max-age=3600000 seconds",
      "No Cache-Control",
      "max-age=3600 converted from milliseconds",
      "max-age=60 for one minute"
    ],
    "correctIndex": 2,
    "explanation": "The option is milliseconds while the directive is seconds. One hour therefore appears as max-age=3600 on the response.",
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
    "question": "A hashed bundle app-9f2.js is served with immutable caching set via setHeaders. What does its Cache-Control contain?\n\n```\napp.use(express.static(\"public\", { setHeaders: (res) => res.set(\"Cache-Control\", \"public, max-age=31536000, immutable\") }));\n```",
    "options": [
      "max-age=0 requiring revalidation",
      "no-store",
      "Only an ETag and no directive",
      "public, max-age=31536000, immutable"
    ],
    "correctIndex": 3,
    "explanation": "The hook writes the intended long-lived immutable policy for fingerprinted files. Clients may keep this URL-cached bundle without revalidation.",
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
    "question": "A repeat GET sends If-Modified-Since equal to the file Last-Modified. What status returns?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "304 Not Modified with no body",
      "200 with the full file again",
      "404 because conditional headers need routes",
      "412 Precondition Failed"
    ],
    "correctIndex": 0,
    "explanation": "The validator matches the stored modification time, proving the client copy current. Static answering therefore returns a bodyless 304.",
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
    "question": "A user-specific report asset gets private caching via setHeaders. What directive is sent?\n\n```\napp.use(\"/reports\", express.static(\"private-reports\", { setHeaders: (res) => res.set(\"Cache-Control\", \"private, no-cache\") }));\n```",
    "options": [
      "public, max-age=31536000 for shared caches",
      "private, no-cache, limiting storage to the browser with revalidation",
      "immutable for a year",
      "No directive because reports are dynamic"
    ],
    "correctIndex": 1,
    "explanation": "The hook marks the response private and revalidatable. Shared caches must not store this user report asset for others.",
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
    "question": "What does a revalidating asset policy of no-cache require on reuse?\n\n```\napp.use(express.static(\"public\", { setHeaders: (res) => res.set(\"Cache-Control\", \"no-cache\") }));\n```",
    "options": [
      "The browser deletes the stored copy immediately",
      "Serving the copy forever without checks",
      "A conditional check with the origin before the stored copy is reused",
      "A new URL filename on every request"
    ],
    "correctIndex": 2,
    "explanation": "no-cache permits storage but demands revalidation before use. Validators make that check cheap with a conditional request.",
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
    "question": "GET /.env arrives with dotfiles ignored and a final 404 route. What answers?\n\n```\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\napp.use((req, res) => res.status(404).send(\"not here\"));\n```",
    "options": [
      "The contents of public/.env",
      "403 from the ignore setting",
      "A directory listing",
      "404 not here, because the file was treated as absent"
    ],
    "correctIndex": 3,
    "explanation": "ignore makes serve-static fall through for dotfiles rather than serving them. The catch-all route therefore answers with its 404.",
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
    "question": "Client sends Accept-Encoding: gzip and public/app.js.gz also exists. What does express.static send?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "app.js as-is, because static does no variant negotiation",
      "app.js.gz with Content-Encoding gzip automatically",
      "A 406 because gzip was requested",
      "Both files concatenated"
    ],
    "correctIndex": 0,
    "explanation": "serve-static does not select encoding variants from sibling files. The plain app.js is served identity-coded unless compression layers intervene.",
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
    "question": "A media client sends Range: bytes=0-3 for a static text file. What returns?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "200 with the entire file",
      "206 Partial Content with the first four bytes and Content-Range",
      "416 always, because ranges need routes",
      "A redirect to the file URL"
    ],
    "correctIndex": 1,
    "explanation": "Static file sending honours range requests natively. The client receives a 206 response carrying only the requested byte slice.",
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
    "question": "What does a HEAD request for /app.css receive from static middleware?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "A 404 because HEAD routes are not registered",
      "The full CSS body like GET",
      "Headers including length, with no body bytes",
      "A redirect to the GET representation"
    ],
    "correctIndex": 2,
    "explanation": "Static serving answers HEAD by computing the same headers as GET while suppressing payload bytes. Clients can probe size and validators cheaply.",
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
    "question": "After deploy the HTML references app-77.css instead of app-11.css. What do long-cached clients fetch?\n\n```\n<link rel=\"stylesheet\" href=\"/app-11.css\">\n<!-- changes at deploy to -->\n<link rel=\"stylesheet\" href=\"/app-77.css\">\n```",
    "options": [
      "The stale app-11.css forever because caches ignore HTML",
      "A 404 because hashed URLs expire instantly",
      "Both stylesheets at once",
      "The new app-77.css URL with no conflicting cached copy"
    ],
    "correctIndex": 3,
    "explanation": "Changing the filename changes the cache key. Clients fetch the new hashed URL fresh while old entries simply age out unused.",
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
    "question": "No credentials are attached by the upstream middleware. What does GET /private send?\n\n```\nconst requireAuth = (req, res, next) => req.user ? next() : res.status(401).send(\"login required\");\napp.get(\"/private\", requireAuth, (req, res) => res.send(\"private data\"));\n```",
    "options": [
      "401 login required, and the handler never runs",
      "\"private data\", guards run after handlers",
      "403 forbidden",
      "A redirect with an empty body"
    ],
    "correctIndex": 0,
    "explanation": "The guard ends unauthenticated requests before the protected handler executes. Clients receive 401 login required instead of any private data.",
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
    "question": "What does this check print after hashing a password?\n\n```\nimport bcrypt from \"bcrypt\";\nconst hash = await bcrypt.hash(\"correct horse\", 12);\nconsole.log(hash === \"correct horse\", hash.startsWith(\"$2\"));\n```",
    "options": [
      "true true, hashes echo their input",
      "false true, unequal to plaintext with a bcrypt identifier prefix",
      "false false, bcrypt output has no prefix",
      "It throws because hash is synchronous only"
    ],
    "correctIndex": 1,
    "explanation": "Bcrypt hashing produces a modular crypt string beginning with $2, never the plaintext. Equality fails while the prefix check succeeds.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "A candidate token has a different length than the secret. What should this comparison do?\n\n```\nimport { timingSafeEqual } from \"node:crypto\";\napp.post(\"/check\", (req, res) => {\n  const ok = req.body.token.length === SECRET.length && timingSafeEqual(Buffer.from(req.body.token), Buffer.from(SECRET));\n  res.send(ok ? \"ok\" : \"no\");\n});\n```",
    "options": [
      "Throw because timingSafeEqual accepts any lengths",
      "Send ok when prefixes match",
      "Send no via the length guard before constant-time compare",
      "Crash the worker on mismatch"
    ],
    "correctIndex": 2,
    "explanation": "timingSafeEqual requires equal-length buffers, so the length guard short-circuits first. Unequal candidates therefore answer no without throwing.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "An authenticated editor hits an admin-only route. What status sends?\n\n```\nconst requireRole = (role) => (req, res, next) => !req.user ? res.status(401).send(\"login\") : req.user.role === role ? next() : res.status(403).send(\"forbidden\");\napp.get(\"/admin\", (req, res) => res.send(\"admin panel\"));\n```",
    "options": [
      "200 admin panel, because authenticated means authorized",
      "401 login, because role checks are authentication",
      "A redirect to /admin",
      "403 forbidden, identity known but role insufficient"
    ],
    "correctIndex": 3,
    "explanation": "The user is authenticated but lacks the admin role. Authorization therefore stops the request with 403 instead of running the handler.",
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
    "question": "An expired access token arrives at this API check. What responds?\n\n```\napp.get(\"/data\", (req, res) => {\n  const user = verifyAccessToken(req.get(\"authorization\"));\n  if (!user) return res.status(401).send(\"token expired\");\n  res.send(\"data\");\n});\n```",
    "options": [
      "401 token expired, prompting a refresh flow",
      "200 data, because expiry is advisory",
      "403 forbidden for expired tokens",
      "500 from the verifier"
    ],
    "correctIndex": 0,
    "explanation": "Verification rejects expired tokens, and the handler maps that to 401. Clients know to refresh rather than retrying the same token.",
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
    "question": "Password passes but the second factor is pending. What does this send?\n\n```\napp.post(\"/login\", (req, res) => {\n  req.session.mfaPending = true;\n  res.redirect(\"/verify-code\");\n});\n```",
    "options": [
      "A fully authenticated session immediately",
      "A redirect to the code entry step without completing login",
      "The protected home page",
      "A 500 because MFA needs passport"
    ],
    "correctIndex": 1,
    "explanation": "The session records that only stage one completed. Redirecting to code entry keeps protected access closed until the second factor verifies.",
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
    "question": "A provider callback creates req.user Ada. What does this handler send?\n\n```\napp.get(\"/auth/callback\", (req, res) => res.send(\"welcome \" + req.user.name));\n```",
    "options": [
      "An empty welcome because OAuth needs passwords",
      "401 because callbacks skip authentication",
      "\"welcome Ada\" from the provider-populated user",
      "A redirect loop to the callback"
    ],
    "correctIndex": 2,
    "explanation": "Delegated authentication attaches the verified provider profile to the request. The callback handler can greet Ada by name.",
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
    "question": "Basic credentials decode to the wrong password over HTTPS. What should this answer?\n\n```\napp.get(\"/basic\", (req, res) => {\n  const ok = checkBasic(req.get(\"authorization\"));\n  if (!ok) return res.status(401).set(\"WWW-Authenticate\", \"Basic\").send(\"auth required\");\n  res.send(\"inside\");\n});\n```",
    "options": [
      "200 inside for any supplied credentials",
      "403 because Basic is authorization",
      "A redirect to HTTPS",
      "401 auth required with a WWW-Authenticate challenge"
    ],
    "correctIndex": 3,
    "explanation": "Failed credentials get a 401 challenge so clients can prompt again. The handler never reaches the protected inside response.",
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
    "question": "A reset token already consumed is presented again. What does this send?\n\n```\napp.post(\"/reset\", (req, res) => {\n  const used = consumeResetToken(req.body.token);\n  res.send(used ? \"password reset\" : \"invalid token\");\n});\n```",
    "options": [
      "\"invalid token\", single-use tokens die after consumption",
      "\"password reset\" again, tokens are reusable",
      "A 500 from double consumption",
      "A login redirect"
    ],
    "correctIndex": 0,
    "explanation": "Reset tokens are one-time credentials, so consumption invalidates them. Replaying the same token therefore fails the check.",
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
    "question": "What happens to the session identifier in this login handler?\n\n```\napp.post(\"/login\", (req, res) => {\n  req.session.regenerate(() => { req.session.userId = 7; res.send(\"logged in\"); });\n});\n```",
    "options": [
      "It stays fixed from anonymous browsing",
      "It is regenerated fresh before userId is stored, defeating fixation",
      "It is deleted and never replaced",
      "It becomes the userId value 7"
    ],
    "correctIndex": 1,
    "explanation": "Regeneration issues a new session id at the privilege boundary. The handler stores userId only after that fresh session exists.",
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
    "question": "What must run before this route for req.login to exist?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\napp.use(passport.initialize());\napp.post(\"/login\", (req, res) => req.login({ id: 1 }, () => res.send(\"in\")));\n```",
    "options": [
      "passport.session() alone, initialize is optional",
      "Only express.json(), sessions are irrelevant",
      "passport.initialize(), which installs req.login on the request",
      "Nothing; req.login is built into Express"
    ],
    "correctIndex": 2,
    "explanation": "initialize augments requests with Passport methods including login. With it registered upstream, the handler can establish a session login.",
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
    "question": "A browser with a login session requests /me. What populates req.user here?\n\n```\napp.use(passport.initialize());\napp.use(passport.session());\napp.get(\"/me\", (req, res) => res.send(req.user ? req.user.name : \"anon\"));\n```",
    "options": [
      "The route handler itself querying the session",
      "The local strategy re-running silently",
      "express.json() reading a cookie",
      "passport.session() deserializing the stored id into req.user"
    ],
    "correctIndex": 3,
    "explanation": "session middleware resolves the serialized id stored at login back into a user object. The handler therefore reads the restored name.",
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
    "question": "Valid local credentials arrive at this route. What does the client get?\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", { session: false }), (req, res) => res.send(\"token for \" + req.user.id));\n```",
    "options": [
      "A 200 body naming the authenticated user id, with no session login",
      "A redirect to a failure page",
      "401 because session false disables auth",
      "A new password hash in the response"
    ],
    "correctIndex": 0,
    "explanation": "session false verifies credentials for this request only and passes req.user onward. The handler answers directly instead of establishing a login session.",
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
    "question": "Wrong password, verify callback done(null, false), no failure redirect configured. What responds?\n\n```\napp.post(\"/login\", passport.authenticate(\"local\"));\n```",
    "options": [
      "307 to /login automatically",
      "401 Unauthorized from Passport default failure handling",
      "200 with an empty user",
      "500 from the false user"
    ],
    "correctIndex": 1,
    "explanation": "Without redirect options Passport completes failures itself with 401. The false user from verify triggers that default response.",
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
    "question": "What does this custom callback do on success?\n\n```\napp.post(\"/login\", (req, res, next) => {\n  passport.authenticate(\"local\", (err, user, info) => {\n    if (!user) return res.status(401).json({ error: info.message });\n    res.json({ id: user.id });\n  })(req, res, next);\n});\n```",
    "options": [
      "It cannot inspect failures because redirects are mandatory",
      "It logs the user into a session automatically",
      "It returns the user id as JSON on success and a 401 message on failure",
      "It throws because callbacks need strategies"
    ],
    "correctIndex": 2,
    "explanation": "The callback form hands control of every outcome to application code. Success sends the id JSON while failure sends its own 401 payload.",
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
    "question": "What value ends up stored in the session at login with this serializer?\n\n```\npassport.serializeUser((user, done) => done(null, user.id));\n```",
    "options": [
      "The full user object including password hash",
      "The raw password",
      "Nothing; serializers only log",
      "Only user.id as the compact session value"
    ],
    "correctIndex": 3,
    "explanation": "serializeUser picks what persists between requests. Storing the id keeps sessions small and avoids leaking sensitive record fields into cookies or stores.",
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
    "question": "After logout runs, what does GET /me see for req.user?\n\n```\napp.post(\"/logout\", (req, res) => req.logout(() => res.send(\"out\")));\napp.get(\"/me\", (req, res) => res.send(req.user ? \"in\" : \"anon\"));\n```",
    "options": [
      "\"anon\", because logout cleared Passport state from the session",
      "Still \"in\" until the browser closes",
      "A 500 because logout deletes users",
      "The serialized id printed directly"
    ],
    "correctIndex": 0,
    "explanation": "req.logout removes Passport login data from the session. passport.session() therefore has nothing to restore on the next request.",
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
    "question": "This registration order is used on an API. What does a valid login produce?\n\n```\napp.use(passport.initialize());\napp.post(\"/login\", passport.authenticate(\"local\", { session: false }), (req, res) => res.send(\"stateless ok\"));\n```",
    "options": [
      "A session cookie for later requests",
      "200 stateless ok with no login session created",
      "401 because initialize alone cannot authenticate",
      "A redirect to /login"
    ],
    "correctIndex": 1,
    "explanation": "session false suits token APIs: credentials verify per request and no session state is written. initialize still provides the request plumbing.",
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
    "question": "The verify callback finds no matching user and calls done(null, false, { message: \"bad creds\" }). What can a custom callback send?\n\n```\n// inside custom authenticate callback:\nres.status(401).json({ error: info.message });\n```",
    "options": [
      "Nothing; info carries no message",
      "200 with the false user",
      "401 with {\"error\":\"bad creds\"} from the info object",
      "A redirect because info forces one"
    ],
    "correctIndex": 2,
    "explanation": "The third verify argument becomes info in custom callbacks. Handlers can surface its message in their own error format.",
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
    "question": "An OAuth strategy completes and sets req.user. What does this route send?\n\n```\napp.get(\"/auth/google/callback\", passport.authenticate(\"google\", { session: false }), (req, res) => res.send(\"hello \" + req.user.displayName));\n```",
    "options": [
      "401 because OAuth needs a local password",
      "The provider access token as the body",
      "A redirect loop back to Google",
      "A greeting with the provider displayName from req.user"
    ],
    "correctIndex": 3,
    "explanation": "Successful OAuth authentication populates req.user from the provider profile. The handler greets the user by that displayName.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "With rolling true and a one-hour cookie, what happens to expiry on each active response?\n\n```\napp.use(session({ secret: \"s\", rolling: true, cookie: { maxAge: 3600000 } }));\n```",
    "options": [
      "Each response restarts the one-hour window from now",
      "Expiry stays fixed from first login",
      "Cookies become permanent",
      "Sessions are destroyed per request"
    ],
    "correctIndex": 0,
    "explanation": "Rolling reissues the expiry countdown on every response. Active users keep pushing the deadline forward while idle ones lapse.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "What is different about the first response here compared with a default session setup?\n\n```\napp.use(session({ secret: \"s\", saveUninitialized: false }));\napp.get(\"/login\", (req, res) => { req.session.userId = 5; res.send(\"in\"); });\n```",
    "options": [
      "No cookie is ever set for logged-in users",
      "The cookie is set now, because modifying the session makes it worth saving",
      "Logging in fails without saveUninitialized",
      "The session id is printed in the body"
    ],
    "correctIndex": 1,
    "explanation": "saveUninitialized false only withholds untouched sessions. Writing userId marks the session modified, so Express persists it and sets the cookie.",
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
    "question": "Two requests from one browser hit this counter. What does the second send?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\napp.get(\"/n\", (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(req.sessionID.slice(0, 8) + \":\" + req.session.count); });\n```",
    "options": [
      "A new random prefix and count 1 every time",
      "An empty prefix because ids change per request",
      "The same session id prefix with count 2",
      "A 500 because sessionID needs the store"
    ],
    "correctIndex": 2,
    "explanation": "The browser returns the session cookie, so express-session loads the same record. The id prefix repeats and the incremented count reaches 2.",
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
    "question": "After this destroy completes in the same request, what is req.session?\n\n```\napp.get(\"/out\", (req, res) => req.session.destroy(() => res.send(typeof req.session)));\n```",
    "options": [
      "Still the old object with its data",
      "An empty object with the same id",
      "A string tunnel to the store",
      "\"undefined\", because destroy removes the session from the request"
    ],
    "correctIndex": 3,
    "explanation": "destroy deletes the store record and unsets req.session. By the callback the handler reports undefined for subsequent reads.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "request"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "A mutation is followed by a redirect. Why does this code call save first?\n\n```\napp.post(\"/theme\", (req, res) => {\n  req.session.theme = \"dark\";\n  req.session.save(() => res.redirect(\"/home\"));\n});\n```",
    "options": [
      "It waits for the store write so the redirected request reads dark reliably",
      "save() encrypts the theme value",
      "It is decorative; redirects always race anyway",
      "save() regenerates the session id"
    ],
    "correctIndex": 0,
    "explanation": "The redirect target reads the session immediately after navigation. Saving first guarantees the store holds dark before that follow-up request loads.",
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
    "question": "Secrets were rotated to [\"newSecret\", \"oldSecret\"]. What happens to a cookie signed with oldSecret?\n\n```\napp.use(session({ secret: [\"newSecret\", \"oldSecret\"], resave: false, saveUninitialized: false }));\n```",
    "options": [
      "It is rejected and the user logs out",
      "It still verifies during rotation, while new cookies sign with newSecret",
      "It is re-signed client-side automatically",
      "Two cookies are set per response"
    ],
    "correctIndex": 1,
    "explanation": "Secret arrays are tried for verification, enabling phased rotation. Existing sessions survive while refreshed cookies move to the new secret.",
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
    "question": "A browser visits over plain HTTP a site using this secure session cookie. What arrives next request?\n\n```\napp.use(session({ secret: \"s\", cookie: { secure: true } }));\napp.get(\"/n\", (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(String(req.session.count)); });\n```",
    "options": [
      "Count increments normally over HTTP",
      "The server downgrades secure to plain automatically",
      "The Secure cookie is not sent over HTTP, so each request starts a new session at 1",
      "Express throws on insecure session reads"
    ],
    "correctIndex": 2,
    "explanation": "Browsers refuse to send Secure cookies on http origins. Without the returning id, every visit creates a fresh session and the counter restarts.",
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
    "question": "What does touch() accomplish for this rarely modified session?\n\n```\napp.use(session({ secret: \"s\", resave: false }));\napp.get(\"/ping\", (req, res) => { req.session.touch(); res.send(\"pong\"); });\n```",
    "options": [
      "It deletes the session data",
      "It rotates the session id",
      "It logs the user out safely",
      "It refreshes the stored session expiry without changing its data"
    ],
    "correctIndex": 3,
    "explanation": "touch bumps the store TTL for the existing record. Data stays untouched while its server-side lifetime extends.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "What does the first visit to this counter send and set?\n\n```\napp.use(session({ secret: \"s\", saveUninitialized: false }));\napp.get(\"/n\", (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(String(req.session.count)); });\n```",
    "options": [
      "Body 1 with a session cookie, since the session was modified",
      "Body 0 with no cookie because uninitialized",
      "Body undefined with a cookie",
      "A 500 because count starts undefined"
    ],
    "correctIndex": 0,
    "explanation": "Assigning count modifies the fresh session, so it is saved despite saveUninitialized false. The response carries both body 1 and the new cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "A Date stored in the session is read back on the next request from a serializing store. What type arrives?\n\n```\napp.get(\"/set\", (req, res) => { req.session.when = new Date(); res.send(\"stored\"); });\napp.get(\"/get\", (req, res) => res.send(typeof req.session.when));\n```",
    "options": [
      "\"object\" with Date methods intact",
      "\"string\", because store serialization through JSON turns Dates to text",
      "undefined, because Dates cannot be stored",
      "A number timestamp automatically"
    ],
    "correctIndex": 1,
    "explanation": "Server stores serialize session payloads, typically as JSON. Class instances like Date revive as plain strings unless custom revivers are arranged.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "json"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "A simple GET arrives from Origin https://a.example with default cors(). What header answers?\n\n```\napp.use(cors());\napp.get(\"/x\", (req, res) => res.send(\"x\"));\n```",
    "options": [
      "No CORS headers for simple requests",
      "Access-Control-Allow-Origin: https://a.example reflected",
      "Access-Control-Allow-Origin: *",
      "A preflight redirect"
    ],
    "correctIndex": 2,
    "explanation": "Default configuration allows any origin with the wildcard value. Simple cross-origin GET responses therefore carry Access-Control-Allow-Origin: *.",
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
    "question": "Credentialed config with one allowed origin answers a fetch from that origin. What headers appear?\n\n```\napp.use(cors({ origin: \"https://app.example\", credentials: true }));\n```",
    "options": [
      "Wildcard origin plus credentials forbidden by browsers",
      "No CORS headers because credentials disable CORS",
      "Only a Vary header",
      "Access-Control-Allow-Origin: https://app.example and Access-Control-Allow-Credentials: true"
    ],
    "correctIndex": 3,
    "explanation": "Credentialed mode requires a concrete origin echoed back. The pair of headers lets the browser expose the response to credentialed script.",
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
    "question": "An origin function rejects https://evil.example via callback error. What does the browser see?\n\n```\nconst corsFn = cors({ origin: (origin, cb) => origin === \"https://ok.example\" ? cb(null, true) : cb(new Error(\"denied\")) });\napp.use(corsFn);\n```",
    "options": [
      "An error path with no allowance, so the browser blocks reading",
      "Access-Control-Allow-Origin: * fallback",
      "The evil origin echoed for debugging",
      "A 204 preflight success anyway"
    ],
    "correctIndex": 0,
    "explanation": "Callback errors skip allowance headers and move into error handling. Without a matching allow-origin grant, browser script cannot read responses.",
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
    "question": "A preflight announces X-Token request header with this config. What answers allow-headers?\n\n```\napp.use(cors({ allowedHeaders: [\"Content-Type\", \"X-Token\"] }));\n```",
    "options": [
      "Only Content-Type, custom headers never allowed",
      "Access-Control-Allow-Headers listing Content-Type and X-Token",
      "The requested headers echoed without a grant",
      "No preflight handling at all"
    ],
    "correctIndex": 1,
    "explanation": "allowedHeaders whitelist is returned in the preflight grant. The browser can then send X-Token on the actual cross-origin request.",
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
    "question": "A DELETE preflight arrives with methods configured. What grant includes DELETE?\n\n```\napp.use(cors({ methods: [\"GET\", \"DELETE\"] }));\n```",
    "options": [
      "Only GET is ever granted",
      "DELETE is rejected by preflight rules always",
      "Access-Control-Allow-Methods includes GET and DELETE",
      "Methods are read from the route handler"
    ],
    "correctIndex": 2,
    "explanation": "The methods option feeds Access-Control-Allow-Methods in the preflight answer. DELETE therefore passes negotiation before the real request is sent.",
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
    "question": "What preflight cache lifetime applies with maxAge 600?\n\n```\napp.use(cors({ maxAge: 600 }));\n```",
    "options": [
      "600 milliseconds of preflight caching",
      "No caching is possible for preflights",
      "Session cookie expiry of 600 seconds",
      "Access-Control-Max-Age: 600 seconds"
    ],
    "correctIndex": 3,
    "explanation": "The browser caches this preflight grant for six hundred seconds. Repeat calls within that window skip the OPTIONS round trip.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "performance"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "This response sets X-Request-Id. What must config add for browser JS to read it cross-origin?\n\n```\napp.use(cors({ exposedHeaders: [\"X-Request-Id\"] }));\napp.get(\"/x\", (req, res) => { res.set(\"X-Request-Id\", \"r1\"); res.send(\"x\"); });\n```",
    "options": [
      "The exposedHeaders grant already present returns it in Access-Control-Expose-Headers",
      "Nothing; all headers are readable cross-origin",
      "Credentials true alone exposes everything",
      "A redirect to a same-origin copy"
    ],
    "correctIndex": 0,
    "explanation": "Custom response headers are hidden cross-origin unless exposed. This config whitelists X-Request-Id so fetch code can read the r1 value.",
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
    "question": "Credentialed fetch uses wildcard origin config. What happens in the browser?\n\n```\napp.use(cors({ origin: \"*\", credentials: true }));\n```",
    "options": [
      "Credentials work with wildcard in modern browsers",
      "The browser rejects the response for credentialed reads because wildcard is invalid there",
      "Express rewrites * to the request origin",
      "Cookies are stripped server-side"
    ],
    "correctIndex": 1,
    "explanation": "Credentialed responses must name a concrete origin, never *. Browsers therefore block script from reading this wildcard credentialed answer.",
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
    "question": "Origin-reflecting cors answers a request. What Vary value protects shared caches?\n\n```\napp.use(cors({ origin: true, credentials: true }));\napp.get(\"/x\", (req, res) => res.send(\"x\"));\n```",
    "options": [
      "No Vary needed for reflected origins",
      "Vary: Cookie instead",
      "Vary: Origin added by the cors middleware",
      "Cache-Control private forced by cors"
    ],
    "correctIndex": 2,
    "explanation": "Reflecting per-request origins makes responses origin-specific. cors adds Vary: Origin so caches store each variant separately.",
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
    "question": "With preflightContinue true, who answers an OPTIONS preflight?\n\n```\napp.use(cors({ preflightContinue: true }));\napp.options(\"*splat\", (req, res) => res.status(200).send(\"custom options\"));\n```",
    "options": [
      "The cors middleware ends it with 204 regardless",
      "Express returns 404 because OPTIONS cannot be routed",
      "The next GET handler runs",
      "Control passes onward so the custom OPTIONS handler responds"
    ],
    "correctIndex": 3,
    "explanation": "preflightContinue stops cors from terminating preflights. Application OPTIONS routes can then craft custom preflight responses.",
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
    "question": "What header does GET / carry with default helmet()?\n\n```\napp.use(helmet());\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "A Content-Security-Policy among the default hardening headers",
      "Only a Server header with Node version",
      "No headers because helmet acts at startup only",
      "Set-Cookie for the helmet session"
    ],
    "correctIndex": 0,
    "explanation": "Default helmet applies its bundle including a Content-Security-Policy header. Every route response registered afterward carries those defaults.",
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
    "question": "What X-Frame-Options sends with frameguard deny?\n\n```\napp.use(helmet({ frameguard: { action: \"deny\" } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "ALLOWALL",
      "DENY, refusing framing everywhere",
      "SAMEORIGIN regardless of deny",
      "No header because deny disables framing checks"
    ],
    "correctIndex": 1,
    "explanation": "The deny action maps to the DENY directive. Browsers therefore refuse to render this page inside any frame.",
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
    "question": "What Strict-Transport-Security value results from this config over HTTPS?\n\n```\napp.use(helmet({ hsts: { maxAge: 31536000, includeSubDomains: true } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "max-age=0 disabling HSTS",
      "Only includeSubDomains without age",
      "max-age=31536000; includeSubDomains",
      "Redirects replace the header entirely"
    ],
    "correctIndex": 2,
    "explanation": "The numbers and flags become the directive list verbatim. Browsers pin HTTPS for a year including subdomains.",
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
    "question": "What Referrer-Policy does this setup send?\n\n```\napp.use(helmet({ referrerPolicy: { policy: \"no-referrer\" } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "unsafe-url sending full referrers",
      "origin-when-cross-origin by default override",
      "No header because policy objects disable it",
      "no-referrer suppressing referrer disclosure"
    ],
    "correctIndex": 3,
    "explanation": "The configured policy is emitted as-is. Navigations from this page send no Referer header at all.",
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
    "question": "What is missing from GET / when CSP is explicitly disabled?\n\n```\napp.use(helmet({ contentSecurityPolicy: false }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "The Content-Security-Policy header only, others remain",
      "All helmet headers are removed",
      "Only X-Frame-Options stays",
      "The response body is suppressed"
    ],
    "correctIndex": 0,
    "explanation": "Disabling one protection removes just its header. The remaining Helmet defaults still apply to the response.",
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
    "question": "What opener policy header does this config set?\n\n```\napp.use(helmet({ crossOriginOpenerPolicy: { policy: \"same-origin\" } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "Cross-Origin-Opener-Policy: unsafe-none",
      "Cross-Origin-Opener-Policy: same-origin",
      "Access-Control-Allow-Origin: *",
      "No opener header because Helmet lacks COOP"
    ],
    "correctIndex": 1,
    "explanation": "The configured policy value is emitted as Cross-Origin-Opener-Policy. Cross-origin opener handles are therefore severed for this page.",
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
    "question": "What does this dnsPrefetchControl setting send?\n\n```\napp.use(helmet({ dnsPrefetchControl: { allow: false } }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "X-DNS-Prefetch-Control: on",
      "No header because false disables Helmet",
      "X-DNS-Prefetch-Control: off",
      "A DNS redirect header"
    ],
    "correctIndex": 2,
    "explanation": "allow false translates to the off value. Browsers then refrain from speculative DNS lookups for page links.",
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
    "question": "What header is absent when noSniff is disabled?\n\n```\napp.use(helmet({ noSniff: false }));\napp.get(\"/\", (req, res) => res.send(\"home\"));\n```",
    "options": [
      "Content-Type",
      "Content-Security-Policy always disappears too",
      "Date",
      "X-Content-Type-Options"
    ],
    "correctIndex": 3,
    "explanation": "Setting noSniff false removes just the nosniff header. MIME sniffing protection is therefore absent while other defaults remain.",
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
    "question": "Page carries CSP script-src self and an inline script block. What happens in the browser?\n\n```\napp.use(helmet({ contentSecurityPolicy: { directives: { scriptSrc: [\"'self'\"] } } }));\napp.get(\"/\", (req, res) => res.send(\"<script>alert(1)</script>\"));\n```",
    "options": [
      "The browser blocks the inline script under the policy",
      "Inline script runs because markup is trusted",
      "Express strips script tags server-side",
      "A 500 response replaces the page"
    ],
    "correctIndex": 0,
    "explanation": "script-src self disallows inline execution without a nonce or hash allowance. The browser refuses to run the inline block.",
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
    "question": "A route throws after helmet runs first. What happens to hardening headers on the error response?\n\n```\napp.use(helmet());\napp.get(\"/boom\", () => { throw new Error(\"boom\"); });\n```",
    "options": [
      "Headers vanish because errors skip middleware",
      "They were already set by helmet before the route, so the error response keeps them",
      "Express regenerates all headers on errors",
      "Only the status changes, poisoning the rest"
    ],
    "correctIndex": 1,
    "explanation": "Headers are written onto the response as middleware passes. An error reaching later handlers therefore still carries Helmet values set earlier.",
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
    "question": "Third request arrives inside the same window with max 2. What responds?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2 });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "200 ok, windows are advisory",
      "503 from limit exhaustion",
      "429 Too Many Requests without running the handler",
      "A redirect to retry later"
    ],
    "correctIndex": 2,
    "explanation": "The first two requests consume the bucket, so the third is rejected before the handler. Clients see the default 429 response.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "With skipFailedRequests, three failing requests follow a max of 2. What happens to the third?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2, skipFailedRequests: true });\napp.get(\"/x\", limiter, (req, res) => res.status(500).send(\"broken\"));\n```",
    "options": [
      "429, because failures always count",
      "200 ok because the limiter passed it as success",
      "A hang on uncounted requests",
      "The handler still runs and sends 500, quota untouched by failures"
    ],
    "correctIndex": 3,
    "explanation": "Error responses are excluded from counting with this option. The third request therefore reaches the handler and returns its 500 again.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "error-handling"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "Quota is spent and the custom handler runs. What does the client receive?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 1, handler: (req, res) => res.status(429).json({ error: \"slow down\" }) });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "429 JSON {\"error\":\"slow down\"} from the handler",
      "Plain text Too Many Requests",
      "200 ok with a warning header",
      "A redirect to /slow"
    ],
    "correctIndex": 0,
    "explanation": "The handler replaces the default rejection body. Exceeded clients receive its JSON shape with status 429.",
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
    "question": "Two devices share user 7 and the bucket keys on user id. What hits the third combined request?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2, keyGenerator: (req) => String(req.userId) });\n```",
    "options": [
      "Nothing; devices get separate budgets despite one user",
      "429 for the user account across both devices",
      "A fresh bucket because IPs differ",
      "Only the second device is limited"
    ],
    "correctIndex": 1,
    "explanation": "Keying by user id pools all devices into one budget. The third combined request exceeds it and is rejected.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "authentication"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "What does the first response carry for its remaining budget counter?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 5, standardHeaders: true });\napp.get(\"/x\", limiter, (req, res) => res.send(res.get(\"RateLimit-Remaining\") || \"none\"));\n```",
    "options": [
      "\"none\", because headers arrive only on 429",
      "\"5\", untouched until failures occur",
      "\"4\", one request consumed from the budget of five",
      "A raw reset timestamp instead"
    ],
    "correctIndex": 2,
    "explanation": "Standard headers are set as the limiter runs, before the handler. After consuming one of five, remaining reads 4.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "A one-second window lapses between requests. What happens to a max-1 client afterward?\n\n```\nconst limiter = rateLimit({ windowMs: 1000, limit: 1 });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Still blocked until restart",
      "Blocked for a minute by default backoff",
      "The limit doubles each window",
      "Allowed again, because the counter window reset"
    ],
    "correctIndex": 3,
    "explanation": "Fixed windows clear counters on expiry. Once a second has passed, the same client starts a fresh budget.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "Failed logins count with skipSuccessfulRequests. What happens on the third bad attempt at max 2?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 2, skipSuccessfulRequests: true });\napp.post(\"/login\", limiter, (req, res) => res.status(401).send(\"bad credentials\"));\n```",
    "options": [
      "429, because two failed attempts consumed the budget",
      "401 again, because successes were skipped",
      "200 ok after failures are ignored",
      "A lockout cookie instead of a status"
    ],
    "correctIndex": 0,
    "explanation": "Only successes are exempt, so each 401 failure increments the counter. The third attempt is throttled with 429 before credential checks.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "authentication"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "What does the very first request receive with limit 0?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, limit: 0 });\napp.get(\"/x\", limiter, (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "200 ok, zero means unlimited",
      "429 immediately, budget exhausted from the start",
      "500 from invalid limit validation",
      "A redirect because zero disables routes"
    ],
    "correctIndex": 1,
    "explanation": "A limit of zero leaves no allowance in the window. Even the first request is rejected with 429.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "A stricter login limiter allows five attempts per window. What answers the sixth?\n\n```\nconst loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: true });\napp.post(\"/login\", loginLimiter, (req, res) => res.send(\"trying\"));\n```",
    "options": [
      "Another credential check with 200 trying",
      "A captcha challenge inserted by the limiter",
      "429 before the login handler runs",
      "Slowed responses with delays"
    ],
    "correctIndex": 2,
    "explanation": "Per-route stricter limits throttle credential guessing tightly. The sixth attempt in the window never reaches the login logic.",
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
    "question": "Two instances share one Redis-backed store. What does the second instance see for a spent client?\n\n```\nconst limiterA = rateLimit({ store: redisStore, windowMs: 60000, limit: 1 });\nconst limiterB = rateLimit({ store: redisStore, windowMs: 60000, limit: 1 });\n```",
    "options": [
      "A fresh budget because processes differ",
      "Double limits due to header merging",
      "A startup error for shared stores",
      "The shared counter, so the client is already at its limit"
    ],
    "correctIndex": 3,
    "explanation": "Both limiters read and write the same Redis counter. Fleet-wide budgets therefore hold regardless of which instance receives the request.",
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
    "question": "A handler builds SQL by concatenating req.query.id. What attack does input \"1 OR 1=1\" enable?\n\n```\nconst sql = \"SELECT * FROM users WHERE id = \" + req.query.id;\ndb.query(sql);\n```",
    "options": [
      "SQL injection altering the WHERE clause to dump all users",
      "Nothing; concatenation escapes values",
      "Only a slower query",
      "Automatic parameterization by the driver"
    ],
    "correctIndex": 0,
    "explanation": "The payload becomes part of the SQL grammar instead of one value. String-built queries give attackers control of the statement logic.",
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
    "question": "Template is h1= name and a user submits a script tag as name. What renders?\n\n```\napp.get(\"/\", (req, res) => res.render(\"hello\", { name: req.query.name }));\n```",
    "options": [
      "An executable script element in the page",
      "The script shown as escaped inert text by auto-escaping",
      "A 500 for angle brackets in data",
      "Raw HTML because render implies trust"
    ],
    "correctIndex": 1,
    "explanation": "Pug-style interpolation escapes HTML metacharacters by default. The submitted markup therefore displays as text instead of executing.",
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
    "question": "What does this allow-listed redirect do with next=https://evil.example?\n\n```\napp.get(\"/go\", (req, res) => {\n  const next = req.query.next;\n  if (!next || !next.startsWith(\"/\") || next.startsWith(\"//\")) return res.status(400).send(\"bad next\");\n  res.redirect(next);\n});\n```",
    "options": [
      "Redirects to the evil origin anyway",
      "Redirects locally after stripping the domain",
      "Rejects it with 400 because only local paths pass",
      "Throws because redirect needs absolute URLs"
    ],
    "correctIndex": 2,
    "explanation": "Local-path checks reject absolute and protocol-relative targets before redirecting. The evil URL fails the allow-list and earns a 400.",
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
    "question": "A 5 MB JSON body posts to a 10 kb limit parser. What responds?\n\n```\napp.use(express.json({ limit: \"10kb\" }));\napp.post(\"/in\", (req, res) => res.send(\"in\"));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"rejected\"));\n```",
    "options": [
      "200 in after silent truncation",
      "400 rejected for size",
      "The route runs with a partial object",
      "413 rejected from the parser limit"
    ],
    "correctIndex": 3,
    "explanation": "The byte limit aborts oversized payloads early with a 413 error. The handler surfaces that status instead of parsing unbounded input.",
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
    "question": "An HTTP request hits a production app behind a redirect middleware. What is sent?\n\n```\napp.use((req, res, next) => req.secure ? next() : res.redirect(301, \"https://\" + req.get(\"host\") + req.originalUrl));\n```",
    "options": [
      "A 301 to the same URL on https",
      "The response over plain HTTP",
      "A 500 because secure is false",
      "A cookie marking the downgrade"
    ],
    "correctIndex": 0,
    "explanation": "Insecure requests are bounced to TLS preserving path and query. Only secure traffic proceeds to application handlers.",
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
    "question": "A cross-site forged POST arrives at a SameSite=Strict session app. What sees the handler?\n\n```\n// session cookie set with sameSite: \"strict\"\napp.post(\"/transfer\", (req, res) => res.send(req.session.userId ? \"moved\" : \"anonymous\"));\n```",
    "options": [
      "The victim userId, enabling the forged transfer",
      "No session cookie, so the handler treats it as anonymous",
      "A CSRF token automatically attached",
      "A 403 generated by Express core"
    ],
    "correctIndex": 1,
    "explanation": "Strict cookies are withheld on cross-site POSTs. Ambient authority never reaches the handler, so the forged transfer cannot ride the session.",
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
    "question": "npm audit reports a critical advisory in an installed dependency. What is the secure response?\n\n```\n$ npm audit\n3 vulnerabilities (1 critical, 2 moderate)\n```",
    "options": [
      "Ignore advisories without network exposure",
      "Delete package-lock.json to hide them",
      "Patch or update the affected packages and re-audit",
      "Restart the server to clear advisories"
    ],
    "correctIndex": 2,
    "explanation": "Known-vulnerable code in production is patchable risk. Updating the flagged packages removes the exposure rather than restarting around it.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "What does this parameterized handler do with id \"1 OR 1=1\"?\n\n```\napp.get(\"/user\", async (req, res) => {\n  const rows = await db.query(\"SELECT * FROM users WHERE id = ?\", [req.query.id]);\n  res.json(rows);\n});\n```",
    "options": [
      "Runs the injected OR clause returning all users",
      "Throws a syntax error at the driver",
      "Escapes by doubling quotes automatically",
      "Treats the whole string as one id value, matching no user"
    ],
    "correctIndex": 3,
    "explanation": "The driver binds the value separately from the SQL text. The malicious string can only ever be compared as data, so no rows match it.",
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
    "question": "This handler echoes raw query input as HTML. What is the risk?\n\n```\napp.get(\"/hi\", (req, res) => res.send(\"<h1>Hello \" + req.query.name + \"</h1>\"));\n```",
    "options": [
      "Reflected XSS: a crafted name can inject executable script",
      "None, because send escapes strings",
      "Only larger responses from long names",
      "Automatic CSP protection from Express"
    ],
    "correctIndex": 0,
    "explanation": "Concatenating unescaped input into HTML lets attackers break out of the heading. Victims following a crafted link execute injected script in the origin.",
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
    "question": "Responses advertise X-Powered-By: Express because nothing disables it. What information leaks?\n\n```\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Session secrets",
      "Framework fingerprinting hints attackers use to target known issues",
      "Database connection strings",
      "User passwords in headers"
    ],
    "correctIndex": 1,
    "explanation": "The powered-by banner names the stack for free. Removing it is trivial hygiene that denies attackers instant fingerprinting.",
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
    "question": "Template in the sub-app prints title. Parent set it after mounting. What shows?\n\n```\nconst admin = express();\nadmin.set(\"view engine\", \"pug\");\nadmin.get(\"/\", (req, res) => res.render(\"dash\"));\napp.use(\"/admin\", admin);\napp.locals.title = \"ParentTitle\";\n```",
    "options": [
      "Empty, because sub-apps ignore parent locals",
      "A startup error for late locals",
      "\"ParentTitle\" inherited through the mount-time settings link",
      "The literal app name instead"
    ],
    "correctIndex": 2,
    "explanation": "Mounting links sub-app configuration lookups to the parent. Values set on the parent afterwards are visible to the child render.",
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
    "question": "What does GET /admin/who send from req.app?\n\n```\nconst admin = express();\nadmin.set(\"name\", \"admin-sub\");\napp.set(\"name\", \"parent\");\nadmin.get(\"/who\", (req, res) => res.send(req.app.get(\"name\")));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"parent\", because req.app is always the outer app",
      "undefined, because sub-apps hide settings",
      "The mount path /admin",
      "\"admin-sub\", the app whose layer is executing"
    ],
    "correctIndex": 3,
    "explanation": "Inside the sub-app route, req.app points at the sub-app. Its own name setting therefore wins over the parent value.",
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
    "question": "What is logged when this sub-app is mounted?\n\n```\nadmin.on(\"mount\", (parent) => console.log(parent === app));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "true once, with the parent app passed to the handler",
      "Nothing; mount events are router-only",
      "false on every request",
      "An error because on() needs a server"
    ],
    "correctIndex": 0,
    "explanation": "Mounting emits the event a single time on the child with the parent reference. Strict equality with app therefore logs true.",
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
    "question": "GET /admin/unknown matches nothing in the sub-app. What answers?\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(\"panel\"));\napp.use(\"/admin\", admin);\napp.use((req, res) => res.status(404).send(\"parent missing\"));\n```",
    "options": [
      "The sub-app built-in 404 page immediately",
      "\"parent missing\", after falling through the mount",
      "\"panel\" as a catch-all",
      "A hang because fallthrough is disabled"
    ],
    "correctIndex": 1,
    "explanation": "Unmatched sub-app requests return control to the parent stack. The later catch-all then produces its 404 response.",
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
    "question": "Parent logging middleware is registered before the mount. What header does the sub-app response carry?\n\n```\napp.use((req, res, next) => { res.set(\"X-Parent\", \"seen\"); next(); });\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(\"panel\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "No header, sub-apps skip parent middleware",
      "Only on fallthrough responses",
      "X-Parent: seen set before dispatch inward",
      "A duplicated header from both apps"
    ],
    "correctIndex": 2,
    "explanation": "Earlier parent middleware runs before the mount layer hands control to the sub-app. Its header survives into the sub-app response.",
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
    "question": "Middleware is registered after the mount and the sub-app responds. What header is missing?\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(\"panel\"));\napp.use(\"/admin\", admin);\napp.use((req, res, next) => { res.set(\"X-Late\", \"no\"); next(); });\n```",
    "options": [
      "X-Late is present, order never matters",
      "Both headers appear",
      "The request 404s at the late middleware",
      "X-Late is missing because the response ended inside the sub-app"
    ],
    "correctIndex": 3,
    "explanation": "The sub-app ends the response without calling outward next, so later parent layers never run. X-Late is therefore absent from this reply.",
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
    "question": "Two sub-apps sit at /admin and /shop. What answers GET /shop/cart?\n\n```\nconst shop = express();\nshop.get(\"/cart\", (req, res) => res.send(\"cart\")); app.use(\"/shop\", shop);\nconst admin = express();\nadmin.get(\"/cart\", (req, res) => res.send(\"admin cart\")); app.use(\"/admin\", admin);\n```",
    "options": [
      "\"cart\" dispatched into the shop sub-app by prefix",
      "\"admin cart\" from the first registered sub-app",
      "404 because only one sub-app may mount",
      "A merge of both carts"
    ],
    "correctIndex": 0,
    "explanation": "Prefix dispatch selects the shop app for /shop/cart. Its relative /cart route then handles the stripped remainder.",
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
    "question": "A sub-app is mounted without a path. What does GET /home send?\n\n```\nconst site = express();\nsite.get(\"/home\", (req, res) => res.send(\"home\"));\napp.use(site);\n```",
    "options": [
      "404, because sub-apps require prefixes",
      "\"home\" mounted at the root dispatching full paths",
      "A redirect to /site/home",
      "The parent index route instead"
    ],
    "correctIndex": 1,
    "explanation": "Pathless mounting places the sub-app at /, so its routes see complete request paths. /home therefore matches directly.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "Sub-app overrides title locally. What does its template show?\n\n```\nconst admin = express();\nadmin.locals.title = \"Admin\";\napp.locals.title = \"Parent\";\nadmin.set(\"view engine\", \"pug\");\nadmin.get(\"/\", (req, res) => res.render(\"dash\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"Parent\", because parents always override children",
      "Empty, because locals cannot override",
      "\"Admin\" from the sub-app own locals winning locally",
      "A startup error for duplicate titles"
    ],
    "correctIndex": 2,
    "explanation": "The executing sub-app merges its own locals layer for its renders. Its Admin value therefore shadows the inherited parent default.",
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
    "question": "What does GET /admin/panel/x send from inside the sub-app?\n\n```\nconst admin = express();\nadmin.get(\"/panel/x\", (req, res) => res.send(req.baseUrl + \"|\" + req.path));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"/admin/panel/x|/admin/panel/x\"",
      "\"|/admin/panel/x\" with no mount recorded",
      "\"/panel/x|/admin\" reversed",
      "\"/admin|/panel/x\" with prefix in baseUrl and remainder in path"
    ],
    "correctIndex": 3,
    "explanation": "Inside the sub-app, baseUrl records the mount prefix and path is the stripped remainder. Concatenating with a bar shows /admin|/panel/x.",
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
    "question": "What does middleware mounted at /api log for GET /api exactly?\n\n```\napp.use(\"/api\", (req, res, next) => { console.log(JSON.stringify(req.url)); next(); });\napp.get(\"/api\", (req, res) => res.send(\"root\"));\n```",
    "options": [
      "\"/\" the stripped remainder",
      "\"\" empty string",
      "\"/api\" unstripped",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Removing the /api prefix from the exact mount URL leaves a lone slash. The log therefore prints the quoted slash remainder.",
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
    "question": "Mounted middleware calls next(), then a parent route runs. What path does the route see?\n\n```\napp.use(\"/api\", (req, res, next) => next());\napp.get(\"/api/items\", (req, res) => res.send(req.url));\n```",
    "options": [
      "\"/items\" still stripped outside the mount",
      "\"/api/items\" restored after leaving the mounted layer",
      "\"/api\" only",
      "An empty url"
    ],
    "correctIndex": 1,
    "explanation": "Stripping applies only while inside the mounted layer. Parent routes afterward match and observe the full original path again.",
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
    "question": "What answers GET /apiary with a mount at /api and a catch-all?\n\n```\napp.use(\"/api\", (req, res) => res.send(\"api zone\"));\napp.use((req, res) => res.send(\"outside\"));\n```",
    "options": [
      "\"api zone\" because prefixes are textual",
      "A 404 from the mount matcher",
      "\"outside\", because /apiary crosses the segment boundary",
      "\"apiary\" echoed from the path"
    ],
    "correctIndex": 2,
    "explanation": "Mount matching requires a segment boundary after the prefix. /apiary is a sibling name, so control falls to the outside catch-all.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "routing"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "What does GET /b/x send with an array mount?\n\n```\napp.use([\"/a\", \"/b\"], (req, res) => res.send(\"zone:\" + req.baseUrl));\n```",
    "options": [
      "404 because arrays cannot mount middleware",
      "\"zone:/a\" always using the first entry",
      "An error for multi-path mounts",
      "\"zone:/b\" dispatched under the second mount"
    ],
    "correctIndex": 3,
    "explanation": "Each array entry registers the layer for its prefix. The /b mount matches and records /b as baseUrl.",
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
    "question": "Nested mounts /api then /v1 reach a handler. What baseUrl and url does it log?\n\n```\nconst v1 = express.Router();\nv1.get(\"/x\", (req, res) => res.send(req.baseUrl + \"|\" + req.url));\nconst api = express.Router();\napi.use(\"/v1\", v1);\napp.use(\"/api\", api);\n```",
    "options": [
      "\"/api/v1|/x\" accumulated prefixes and remainder",
      "\"/v1|/api/x\" innermost mount only",
      "\"|/api/v1/x\" with no baseUrl",
      "\"/api|/v1/x\" first mount only"
    ],
    "correctIndex": 0,
    "explanation": "Each mount appends to baseUrl while stripping its own prefix from url. The innermost handler therefore sees /api/v1 and /x.",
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
    "question": "An /api route throws and a path-mounted error handler exists. What answers?\n\n```\napp.get(\"/api/boom\", () => { throw new Error(\"api\"); });\napp.use(\"/api\", (err, req, res, next) => res.send(\"api handler\"));\napp.use((err, req, res, next) => res.send(\"global handler\"));\n```",
    "options": [
      "\"global handler\" because path mounts skip errors",
      "\"api handler\" scoped to the /api subtree",
      "The built-in error page",
      "404 not found"
    ],
    "correctIndex": 1,
    "explanation": "The error arises under the /api mount, so its scoped error layer matches first. That handler sends its api handler response.",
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
    "question": "What does GET /org/42/members send with this parameterized mount?\n\n```\nconst child = express.Router({ mergeParams: true });\nchild.get(\"/members\", (req, res) => res.send(req.params.orgId));\napp.use(\"/org/:orgId\", child);\n```",
    "options": [
      "undefined because mounts cannot capture",
      "404 because the child route lacks the id",
      "\"42\" carried inward by mergeParams",
      "The full path string"
    ],
    "correctIndex": 2,
    "explanation": "The mount pattern captures orgId, and mergeParams exposes parent captures to the child. The handler therefore sends 42.",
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
    "question": "Two mounts share /api and the first calls next(). What sends for GET /api/x?\n\n```\napp.use(\"/api\", (req, res, next) => next());\napp.use(\"/api\", (req, res) => res.send(\"second mount\"));\n```",
    "options": [
      "404, because duplicate mounts conflict",
      "\"first mount\" from the next() call body",
      "A merged response from both",
      "\"second mount\" reached by fallthrough"
    ],
    "correctIndex": 3,
    "explanation": "Registration order runs the first mount, which delegates onward. The second /api layer then matches and sends its response.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "Default settings apply. What answers GET /api/x for an /API mount?\n\n```\napp.use(\"/API\", (req, res) => res.send(\"zone\"));\napp.use((req, res) => res.send(\"outside\"));\n```",
    "options": [
      "\"zone\" because default matching ignores case",
      "\"outside\" because mount case must match",
      "A 301 to /API/x",
      "500 from the mismatched layer"
    ],
    "correctIndex": 0,
    "explanation": "Layers match case-insensitively unless the setting is enabled. The lowercase request therefore enters the uppercase mount.",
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
    "question": "A mount is declared with a trailing slash. What answers GET /api/x?\n\n```\napp.use(\"/api/\", (req, res) => res.send(\"zone:\" + req.url));\n```",
    "options": [
      "404 because trailing slashes invalidate mounts",
      "\"zone:/x\", treated like the /api mount with stripped remainder",
      "\"zone:/api/x\" unstripped by the slash",
      "A redirect to /api/x"
    ],
    "correctIndex": 1,
    "explanation": "The trailing slash is normalized for mount matching much like the plain prefix. Requests below /api dispatch inward with /x as the remainder.",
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
    "question": "In Express 5, what answers when this async route handler rejects?\n\n```\napp.get(\"/down\", async (req, res) => { throw Object.assign(new Error(\"upstream down\"), { status: 503 }); });\napp.use((err, req, res, next) => res.status(err.status || 500).send(err.message));\n```",
    "options": [
      "A hanging connection",
      "200 with an empty body",
      "503 upstream down from the error handler",
      "404 because async routes skip matching"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 captures the rejected promise and forwards it. The error handler reads the attached 503 status and message.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "In Express 4, an async handler rejects with no catch attached. What happens to the request?\n\n```\napp.get(\"/x\", async (req, res) => { await Promise.reject(new Error(\"nope\")); });\n```",
    "options": [
      "Express 4 sends the built-in 500 error page",
      "Express 5 forwarding applies retroactively",
      "The handler is retried automatically",
      "No response is driven by Express, leaving an unhandled rejection"
    ],
    "correctIndex": 3,
    "explanation": "Express 4 never observes returned promises, so nothing converts this rejection into a response. The request stalls while Node reports the unhandled rejection.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "What answers when the chained catch forwards this failure?\n\n```\napp.get(\"/feed\", (req, res, next) => {\n  loadFeed().then((data) => res.json(data)).catch(next);\n});\napp.use((err, req, res, next) => res.status(502).send(\"feed failed\"));\n```",
    "options": [
      "502 feed failed from the error handler",
      "200 with undefined JSON",
      "A hanging request awaiting loadFeed forever",
      "404 because then-chains skip routes"
    ],
    "correctIndex": 0,
    "explanation": "catch(next) passes the rejection reason into the error chain. The handler therefore answers 502 feed failed.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "The awaited database call rejects inside this deliberate catch. What sends?\n\n```\napp.get(\"/items\", async (req, res) => {\n  try { res.json(await db.all()); }\n  catch { res.status(503).send(\"db unavailable\"); }\n});\n```",
    "options": [
      "The Express 5 forwarded rejection page",
      "503 db unavailable handled locally",
      "200 with an empty list",
      "A crash from the uncaught await"
    ],
    "correctIndex": 1,
    "explanation": "The local catch intercepts the rejection before Express forwarding matters. The handler deliberately answers 503 db unavailable.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "Promise.all rejects because the second loader fails. What does Express 5 send?\n\n```\napp.get(\"/both\", async (req, res) => {\n  const [a, b] = await Promise.all([loadA(), Promise.reject(new Error(\"b failed\"))]);\n  res.json({ a, b });\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "200 with only a loaded",
      "A partial JSON response",
      "500 b failed, forwarded from the rejected Promise.all",
      "404 because one loader missed"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all rejects with the failing reason and the await throws it. Express 5 forwards that rejection to the error handler.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "The await resolves successfully in this Express 5 handler. What sends?\n\n```\napp.get(\"/slow\", async (req, res) => { const v = await pause(10).then(() => 42); res.send(String(v)); });\n```",
    "options": [
      "An immediate empty 200 before the await",
      "A 500 because async handlers cannot send",
      "next() falls through to a 404",
      "\"42\" after the awaited value resolves"
    ],
    "correctIndex": 3,
    "explanation": "Awaiting pauses only the handler logic, not the response lifecycle. Once the value resolves, the handler sends 42 normally.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "response"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "A plain throw inside this async function becomes what in Express 5?\n\n```\napp.get(\"/t\", async (req, res) => { throw new Error(\"async throw\"); });\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "A rejected promise forwarded to the error handler sending async throw",
      "A synchronous startup crash",
      "A swallowed error with a hanging request",
      "A 404 for the throwing route"
    ],
    "correctIndex": 0,
    "explanation": "Throwing inside an async function rejects its promise. Express 5 observes that rejection and the error handler sends the message.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "The catch forwards a mapped error explicitly. What responds?\n\n```\napp.get(\"/pay\", async (req, res, next) => {\n  try { await charge(); res.send(\"charged\"); }\n  catch (e) { next(Object.assign(new Error(\"payment failed\"), { status: 402 })); }\n});\napp.use((err, req, res, next) => res.status(err.status || 500).send(err.message));\n```",
    "options": [
      "200 charged despite the failure",
      "402 payment failed from the mapped error handler",
      "500 from the raw charge error",
      "A hang because next came from a catch"
    ],
    "correctIndex": 1,
    "explanation": "The catch converts the failure into a domain error with status 402. next(err) delivers it to the handler, which sends that code and message.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "The second sequential await throws. What answers in Express 5?\n\n```\napp.get(\"/seq\", async (req, res) => {\n  const a = await stepOne();\n  const b = await stepTwo(a);\n  res.send(b);\n});\napp.use((err, req, res, next) => res.status(500).send(\"step failed\"));\n```",
    "options": [
      "The first step result sent anyway",
      "200 with an empty body",
      "500 step failed from the forwarded rejection",
      "A redirect because awaits restart routing"
    ],
    "correctIndex": 2,
    "explanation": "A throw at any await rejects the handler promise at that point. Express 5 forwards it, so the error handler sends step failed.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "Rows resolve from the awaited query. What body does GET /rows send?\n\n```\napp.get(\"/rows\", async (req, res) => { const rows = await db.query(\"SELECT 1\"); res.json(rows); });\n```",
    "options": [
      "A pending promise serialized as {}",
      "A 500 because JSON needs callbacks",
      "The query string echoed back",
      "The resolved rows as JSON"
    ],
    "correctIndex": 3,
    "explanation": "Await yields the real rows value before res.json runs. The response therefore carries the query result serialized as JSON.",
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
    "question": "File note.txt contains head. What body does GET /f send?\n\n```\napp.get(\"/f\", (req, res) => {\n  fs.createReadStream(\"note.txt\").pipe(res, { end: false });\n  res.end(\"-tail\");\n});\n```",
    "options": [
      "\"head-tail\" with the manual end appended after streaming",
      "\"head\" only, because pipe ended the response",
      "An empty body",
      "A write-after-end error"
    ],
    "correctIndex": 0,
    "explanation": "end: false keeps the response open after the file drains. The subsequent res.end appends -tail, producing head-tail.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "What body assembles from these writes?\n\n```\napp.get(\"/w\", (req, res) => { res.write(\"one-\"); res.write(\"two\"); res.end(); });\n```",
    "options": [
      "\"two\" keeping only the last write",
      "\"one-two\" concatenated chunk payloads",
      "An array printed as one-,two",
      "A 500 because write needs pipe"
    ],
    "correctIndex": 1,
    "explanation": "Each write appends a chunk to the outgoing stream in order. The client receives one-two as the complete body.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "Write happens after end inside this handler. What surfaces?\n\n```\napp.get(\"/late\", (req, res) => { res.end(\"done\"); res.write(\"late\"); });\napp.use((err, req, res, next) => console.log(err.code));\n```",
    "options": [
      "\"donelate\" as one body",
      "A second 200 response",
      "ERR_STREAM_WRITE_AFTER_END logged from the finished writable",
      "Nothing, late writes are dropped silently"
    ],
    "correctIndex": 2,
    "explanation": "The writable is already finished when the late write is attempted. Node raises the write-after-end stream error synchronously into handling.",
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
    "question": "flushHeaders runs before the delayed write. What does the client observe first?\n\n```\napp.get(\"/events\", async (req, res) => {\n  res.flushHeaders();\n  await pause(50);\n  res.write(\"data: ready\\n\\n\");\n  res.end();\n});\n```",
    "options": [
      "Headers only after the 50 ms body write",
      "A timeout because headers need a body",
      "Chunked encoding errors",
      "Status and headers immediately, then the data frame"
    ],
    "correctIndex": 3,
    "explanation": "flushHeaders commits the header block before any body exists. Clients establish the stream right away and receive the frame 50 ms later.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "An EventSource connects to this endpoint. What message data arrives?\n\n```\napp.get(\"/sse\", (req, res) => {\n  res.set(\"Content-Type\", \"text/event-stream\");\n  res.write(\"data: hello\\n\\n\");\n});\n```",
    "options": [
      "A message event with data hello",
      "Nothing, because res.write lacks JSON",
      "An HTTP error frame",
      "The literal text data: hello as page HTML"
    ],
    "correctIndex": 0,
    "explanation": "The data field plus blank line is one SSE frame. EventSource therefore dispatches a message whose data is hello.",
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
    "question": "In what order do these log lines print under backpressure?\n\n```\napp.get(\"/bp\", (req, res) => {\n  if (!res.write(\"chunk\")) res.once(\"drain\", () => { console.log(\"drained\"); res.end(); });\n  console.log(\"after write\");\n});\n```",
    "options": [
      "drained before after write always",
      "after write first, drained only when the buffer empties",
      "Neither line because write failed",
      "An error instead of drain handling"
    ],
    "correctIndex": 1,
    "explanation": "The synchronous log runs immediately after write returns false. The drain listener fires later, once socket space recovers.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "The client disconnects mid-stream. What does this cleanup accomplish?\n\n```\nconst src = fs.createReadStream(\"big.bin\");\nreq.on(\"close\", () => src.destroy());\nsrc.pipe(res);\n```",
    "options": [
      "It tries writing to the dead socket forever",
      "It restarts the download automatically",
      "It destroys the file stream, stopping useless disk reads",
      "It converts the response to a redirect"
    ],
    "correctIndex": 2,
    "explanation": "The close listener tears down the producer when the consumer vanishes. File reading stops instead of burning resources on a dead response.",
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
    "question": "The source errors before sending any bytes and the handler listens for it. What responds?\n\n```\napp.get(\"/f\", (req, res) => {\n  const s = makeFailingStream();\n  s.on(\"error\", () => res.status(500).send(\"stream failed\"));\n  s.pipe(res);\n});\n```",
    "options": [
      "200 with an empty body",
      "A hang because pipe hides errors",
      "404 from static fallthrough",
      "500 stream failed from the source error listener"
    ],
    "correctIndex": 3,
    "explanation": "pipe does not forward source errors, so the explicit listener matters. With no bytes written, it can still answer 500 cleanly.",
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
    "question": "Two writes go out with no Content-Length set. What does the client reassemble?\n\n```\napp.get(\"/c\", (req, res) => { res.write(\"ab\"); res.end(\"cd\"); });\n```",
    "options": [
      "\"abcd\" from chunked transfer decoding",
      "\"ab\" as a truncated body",
      "JSON {\"0\":\"ab\"} framing",
      "An error because length is required"
    ],
    "correctIndex": 0,
    "explanation": "Unknown-length responses use chunked encoding. The client transparently joins ab and cd into abcd.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "A transform uppercases piped chunks. What body does GET /up send for input a then b?\n\n```\nimport { Transform } from \"node:stream\";\nconst up = new Transform({ transform(c, e, cb) { cb(null, c.toString().toUpperCase()); } });\napp.get(\"/up\", (req, res) => Readable.from([\"a\", \"b\"]).pipe(up).pipe(res));\n```",
    "options": [
      "\"ab\" unchanged by transforms",
      "\"AB\" after the transform stream uppercases each chunk",
      "Only \"A\" from the first chunk",
      "A 500 because pipe chains are invalid"
    ],
    "correctIndex": 1,
    "explanation": "Streams compose by piping through the transform into res. Each chunk is uppercased before delivery, yielding AB.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "Direct peer is a proxy and X-Forwarded-For lists 203.0.113.9, 10.0.0.1. With trust proxy 2, what is req.ip?\n\n```\napp.set(\"trust proxy\", 2);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "10.0.0.1, only the nearest hop trusted",
      "The direct peer socket address",
      "203.0.113.9, both forwarded hops trusted outward to the client",
      "An empty value because 2 exceeds the chain"
    ],
    "correctIndex": 2,
    "explanation": "Trusting two hops walks past both forwarded entries to the original client. req.ip therefore resolves to 203.0.113.9.",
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
    "question": "Custom trust accepts only 10.0.0.5 as direct peer. A different peer sends X-Forwarded-For. What is req.ip?\n\n```\napp.set(\"trust proxy\", (addr) => addr === \"10.0.0.5\");\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "The forwarded client address anyway",
      "undefined",
      "The X-Forwarded-Host value",
      "The direct peer address, because the hop is untrusted"
    ],
    "correctIndex": 3,
    "explanation": "The function rejects this peer, so forwarded data is ignored. req.ip falls back to the actual socket peer address.",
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
    "question": "Behind one trusted HTTPS proxy, what does this send?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/p\", (req, res) => res.send(req.protocol + \":\" + req.secure));\n```",
    "options": [
      "\"https:true\" from X-Forwarded-Proto",
      "\"http:false\" from the local socket",
      "\"https:false\" mixed from headers and socket",
      "A 500 because protocol needs TLS locally"
    ],
    "correctIndex": 0,
    "explanation": "One trusted hop makes the forwarded proto authoritative. Both protocol and secure therefore describe the external HTTPS request.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "The proxy does not set X-Forwarded-For. What does req.ip report with trust proxy enabled?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "The end user address guessed from cookies",
      "The proxy socket peer, 10.0.0.1 in this deployment",
      "An empty string",
      "The server hostname"
    ],
    "correctIndex": 1,
    "explanation": "Trust cannot invent missing headers. Without a forwarded chain, the direct proxy peer is the only client address Express has.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "A direct internet client forges X-Forwarded-For 198.51.100.7 and trust proxy is true. What is req.ip?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "The real socket peer, spoofing prevented",
      "The last proxy in the chain proven by TLS",
      "198.51.100.7, the forged value believed by blanket trust",
      "undefined because direct clients cannot set it"
    ],
    "correctIndex": 2,
    "explanation": "Blanket trust accepts client-supplied forwarded headers verbatim. That is why direct exposure with true lets clients spoof their apparent address.",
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
    "question": "Trusted proxy forwards two addresses. What does joining req.ips produce?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ips\", (req, res) => res.send(req.ips.join(\",\")));\n```",
    "options": [
      "Only req.ip repeated twice",
      "Socket peers including the Express server",
      "An alphabetically sorted list",
      "The forwarded chain nearest-first as sent by the proxies"
    ],
    "correctIndex": 3,
    "explanation": "req.ips exposes the parsed forwarded chain in proxy order. Joining it reproduces the hops closest to the app first.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "A trust function logs its addr argument. What does it receive for the first hop?\n\n```\napp.set(\"trust proxy\", (addr, hop) => { console.log(addr, hop); return hop === 0; });\n```",
    "options": [
      "The direct socket peer address at hop 0",
      "The Host header value",
      "The original client from the leftmost XFF entry",
      "The server listening address"
    ],
    "correctIndex": 0,
    "explanation": "Evaluation starts at the socket peer and walks outward. Hop zero is therefore the direct connection address the function decides on.",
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
    "question": "An external https URL is built behind a trusted terminating proxy. What scheme appears?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/link\", (req, res) => res.send(req.protocol + \"://\" + req.get(\"host\") + \"/done\"));\n```",
    "options": [
      "http from the proxy-to-app socket",
      "https from the forwarded proto",
      "ftp because proxy terminates HTTP verbs",
      "An empty scheme before the colon"
    ],
    "correctIndex": 1,
    "explanation": "Trusted forwarded proto drives req.protocol even though the local hop is plain. Generated links therefore use the public https scheme.",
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
    "question": "What does the socket peer report while req.ip shows the client behind a trusted proxy?\n\n```\napp.get(\"/both\", (req, res) => res.send(req.socket.remoteAddress + \"/\" + req.ip));\n```",
    "options": [
      "Client on both sides of the slash",
      "Server address first, proxy second",
      "Proxy peer first, forwarded client second",
      "Both undefined behind proxies"
    ],
    "correctIndex": 2,
    "explanation": "The socket always names who connected, while req.ip applies trust to present the client. The pair therefore reads proxy/client.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "X-Forwarded-For arrives with spaces: \" 203.0.113.9 , 10.0.0.1 \". Trusted fully, what is req.ip?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "\" 203.0.113.9 \" with spaces preserved",
      "10.0.0.1 because spaces reverse trust",
      "undefined because the header is malformed",
      "\"203.0.113.9\" trimmed from the chain start"
    ],
    "correctIndex": 3,
    "explanation": "Forwarded parsing trims whitespace around comma-separated entries. The client address therefore emerges clean as 203.0.113.9.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "What branch starts the app in this cluster entry point?\n\n```\nimport cluster from \"node:cluster\";\nif (cluster.isPrimary) { cluster.fork(); } else { startServer(); }\n```",
    "options": [
      "Workers run startServer, the primary only forks",
      "Both branches run server start in every process",
      "The primary serves requests while workers fork",
      "Nothing runs because cluster needs PM2"
    ],
    "correctIndex": 0,
    "explanation": "The primary exclusively forks children, and each worker takes the else branch. startServer therefore runs only inside workers.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "A machine reports 4 CPUs. How many workers does this fork loop create?\n\n```\nimport os from \"node:os\";\nfor (let i = 0; i < os.cpus().length; i++) cluster.fork();\n```",
    "options": [
      "One worker total",
      "Four workers, one per reported CPU",
      "Eight workers from the loop bounds",
      "No workers because cpus needs flags"
    ],
    "correctIndex": 1,
    "explanation": "The loop bound is the CPU count reported by the OS. On a 4-core report it forks four worker processes.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "A memory counter increments per request across cluster workers with no affinity. What is unreliable?\n\n```\nlet count = 0;\napp.get(\"/n\", (req, res) => res.send(String(++count)));\n```",
    "options": [
      "The count rises monotonically across all requests",
      "Express throws on shared numbers",
      "Successive responses can repeat low numbers because separate workers hold separate counters",
      "The primary merges counts automatically"
    ],
    "correctIndex": 2,
    "explanation": "Each worker owns its count variable, and the kernel may hand consecutive requests to different workers. Monotonic totals require a shared store.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "A worker sends a ready IPC message after listening. What does the primary log?\n\n```\n// worker: process.send({ ready: true });\n// primary:\ncluster.on(\"message\", (worker, msg) => console.log(\"worker\", worker.id, msg.ready));\n```",
    "options": [
      "Nothing, IPC needs HTTP",
      "A fork error because send is worker-only",
      "The request path of the last client",
      "The worker id and true from its ready message"
    ],
    "correctIndex": 3,
    "explanation": "process.send delivers the object over the IPC channel to the primary message listener. The log prints the worker id with true readiness.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "Workers both listen on port 3000. What can repeated GET /pid responses show?\n\n```\napp.get(\"/pid\", (req, res) => res.send(String(process.pid)));\n```",
    "options": [
      "Different worker pids over time as the kernel distributes connections",
      "Always the primary pid",
      "A 409 because only one pid may bind",
      "Empty bodies from shared sockets"
    ],
    "correctIndex": 0,
    "explanation": "All workers accept from the shared socket, so consecutive connections can land on different processes. The pid therefore varies between worker ids.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "What does pm2 start app.js -i 4 run?\n\n```\n$ pm2 start app.js -i 4\n```",
    "options": [
      "One process with four watchers",
      "Four clustered instances of app.js",
      "Four sequential restarts then exit",
      "A test run with four suites"
    ],
    "correctIndex": 1,
    "explanation": "The -i flag sets the instance count in cluster mode. PM2 therefore forks four supervised copies of the Express entry script.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "A worker exits with code 1. What does this primary handler do?\n\n```\ncluster.on(\"exit\", (worker, code) => { if (code !== 0) cluster.fork(); });\n```",
    "options": [
      "Ignores it and shrinks capacity",
      "Restarts Express routing tables",
      "Forks a replacement worker for the crashed capacity",
      "Exits the primary immediately"
    ],
    "correctIndex": 2,
    "explanation": "Nonzero exits signal crashes worth replacing. The handler forks a fresh worker to restore the fleet size.",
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
    "question": "Sessions live in Redis shared by all workers. What does the counter do across workers?\n\n```\napp.get(\"/n\", async (req, res) => { req.session.count = (req.session.count || 0) + 1; res.send(String(req.session.count)); });\n```",
    "options": [
      "Resets whenever the worker changes",
      "Doubles per worker",
      "Throws because sessions cannot cluster",
      "Increments consistently, because session state comes from the shared store"
    ],
    "correctIndex": 3,
    "explanation": "The redis-backed store centralizes session records outside worker memory. Any worker loading the session continues the same count.",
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
    "question": "One worker runs a long synchronous loop. What happens to other workers?\n\n```\napp.get(\"/burn\", (req, res) => { const end = Date.now() + 5000; while (Date.now() < end) {} res.send(\"burned\"); });\n```",
    "options": [
      "Only the burning worker stalls while others keep accepting requests",
      "All workers freeze equally",
      "The primary kills the loop automatically",
      "Requests are queued in the primary memory"
    ],
    "correctIndex": 0,
    "explanation": "Each worker has its own event loop, so blocking work saturates one process core. Sibling workers continue serving on theirs.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "Inside a forked worker process, what does this print?\n\n```\nimport cluster from \"node:cluster\";\nconsole.log(cluster.isWorker, cluster.isPrimary);\n```",
    "options": [
      "true true",
      "true false for isWorker and isPrimary",
      "false true only in workers",
      "undefined values in workers"
    ],
    "correctIndex": 1,
    "explanation": "Workers report isWorker true and isPrimary false. The primary inverts that pair.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "SIGTERM arrives with a slow request active. What does this handler let happen?\n\n```\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n});\n```",
    "options": [
      "The slow request is aborted instantly",
      "The process exits before close callback bookkeeping",
      "New connections stop, while the active request finishes before exit",
      "Nothing because SIGTERM needs a flag"
    ],
    "correctIndex": 2,
    "explanation": "server.close() drains established connections and only then exits. The in-flight slow request completes instead of being severed.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "Readiness flips as shutdown begins. What does GET /ready send afterward?\n\n```\nlet draining = false;\nprocess.on(\"SIGTERM\", () => { draining = true; server.close(); });\napp.get(\"/ready\", (req, res) => res.status(draining ? 503 : 200).send(draining ? \"draining\" : \"ready\"));\n```",
    "options": [
      "200 ready forever until process death",
      "404 because ready routes vanish on signals",
      "A redirect to /health",
      "503 draining so balancers stop routing here"
    ],
    "correctIndex": 3,
    "explanation": "The flag flips readiness before the listener closes. Load balancers therefore stop sending new work while draining proceeds.",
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
    "question": "Two SIGTERMs arrive quickly. What does this guard accomplish?\n\n```\nlet shuttingDown = false;\nprocess.on(\"SIGTERM\", () => {\n  if (shuttingDown) return;\n  shuttingDown = true;\n  server.close(() => process.exit(0));\n});\n```",
    "options": [
      "Cleanup runs once; the repeat signal becomes a no-op",
      "It blocks the second signal at OS level",
      "Both closes run races safely anyway",
      "It converts the second signal to SIGKILL"
    ],
    "correctIndex": 0,
    "explanation": "The boolean makes shutdown idempotent. A duplicate signal cannot start a second competing close sequence.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "Draining exceeds five seconds in this setup. What happens next?\n\n```\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n  setTimeout(() => { server.closeAllConnections(); process.exit(1); }, 5000);\n});\n```",
    "options": [
      "The timer is cancelled by close automatically",
      "Remaining connections are destroyed and the process exits 1",
      "Shutdown extends indefinitely",
      "The slow request is retried elsewhere"
    ],
    "correctIndex": 1,
    "explanation": "The deadline forces teardown when graceful draining stalls. Active sockets are destroyed and exit code 1 reports the forced path.",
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
    "question": "Ctrl-C in a terminal sends SIGINT to this app. What runs?\n\n```\nprocess.on(\"SIGINT\", () => server.close(() => process.exit(0)));\n```",
    "options": [
      "Nothing, terminals kill -9 by default",
      "An Express restart with fresh routes",
      "The same graceful close sequence as SIGTERM handling",
      "Static files are flushed to clients"
    ],
    "correctIndex": 2,
    "explanation": "SIGINT triggers the registered handler. The server drains and then exits 0 just like orchestrator-driven shutdowns.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "An in-flight response is pending when close starts. What does its client receive?\n\n```\n// handler will res.send(\"done\") after its async work\nserver.close(() => console.log(\"drained\"));\n```",
    "options": [
      "A reset connection with no bytes",
      "done appended after process exit",
      "A 503 generated by close itself",
      "The complete done response, then the drained log"
    ],
    "correctIndex": 3,
    "explanation": "Existing connections are allowed to finish during drain. The callback logs only after that response has been sent.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "response"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "In what order do these shutdown log lines appear with pools closed in the callback?\n\n```\nserver.close(async () => { await pool.end(); console.log(\"pool closed\"); process.exit(0); });\nconsole.log(\"closing http\");\n```",
    "options": [
      "closing http first, pool closed after the drain completes",
      "pool closed before closing http",
      "Both simultaneously",
      "Neither because pool.end blocks exit"
    ],
    "correctIndex": 0,
    "explanation": "The synchronous log runs as close begins, and the callback waits for connections. Only then does it close the pool and exit.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "During draining, liveness stays up while readiness fails. What do the probes see?\n\n```\napp.get(\"/live\", (req, res) => res.send(\"alive\"));\napp.get(\"/ready\", (req, res) => res.status(draining ? 503 : 200).send(\"state\"));\n```",
    "options": [
      "Both fail, causing immediate restart kills",
      "Live returns 200 alive while ready returns 503",
      "Both return 200 until exit",
      "Ready returns 200 while live fails"
    ],
    "correctIndex": 1,
    "explanation": "Liveness answers still-moving process health, while readiness gates traffic. Splitting them keeps orchestrators from killing a draining instance prematurely.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "A new client connects just after server.close() began. What happens to it?\n\n```\nserver.close();\n```",
    "options": [
      "It is accepted as a fresh keep-alive",
      "It waits in the backlog forever",
      "The closed listener refuses the new connection",
      "It is upgraded to a worker socket"
    ],
    "correctIndex": 2,
    "explanation": "close() shuts the listening socket immediately. Fresh connection attempts therefore get refused while old ones drain.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "Cleanup finishes and this line runs. What exit status does the platform observe?\n\n```\nserver.close(() => process.exit(0));\n```",
    "options": [
      "1 because shutdown is an error",
      "No explicit code, random by signal",
      "143 from SIGTERM propagation",
      "0 for a completed deliberate shutdown"
    ],
    "correctIndex": 3,
    "explanation": "Explicit exit(0) after successful cleanup reports success. Platforms distinguish planned drains from crashes by that status.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "What appears after running the generator with --view=ejs for myapp?\n\n```\n$ npx express-generator --view=ejs myapp\n```",
    "options": [
      "A myapp folder including bin/www, app.js, routes and EJS views",
      "Only a server.js with raw http",
      "An error because npx cannot fetch generators",
      "A Docker image definition"
    ],
    "correctIndex": 0,
    "explanation": "The CLI creates the project directory with the conventional layout and EJS starter views. The executable entry and wiring files are part of that scaffold.",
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
    "question": "A freshly generated app is running. What does GET /stylesheets/style.css return?\n\n```\n// scaffolded with the default CSS option\n```",
    "options": [
      "404, generated apps ship no stylesheets",
      "200 with the starter stylesheet from public/stylesheets",
      "500 because CSS needs a preprocessor",
      "A Pug template rendered as CSS"
    ],
    "correctIndex": 1,
    "explanation": "The scaffold includes a default stylesheet under public. Static middleware serves it at the stylesheets path out of the box.",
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
    "question": "A pug-scaffolded home page renders its title. What does GET / display?\n\n```\n// routes/index.js passes title: \"Express\" to res.render(\"index\")\n```",
    "options": [
      "The literal template source",
      "JSON {\"title\":\"Express\"}",
      "Express as the page heading from the starter view",
      "A 500 because pug needs app.engine manual wiring"
    ],
    "correctIndex": 2,
    "explanation": "The generator pre-wires the Pug engine and index route. The starter template prints the Express title it receives.",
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
    "question": "Generation with --css=sass completes. What extra starter does the project contain?\n\n```\n$ npx express-generator --css=sass styled\n```",
    "options": [
      "Only renamed plain CSS files",
      "A database schema for styles",
      "Inline styles injected by Express core",
      "Sass tooling and starter .scss sources for the stylesheet pipeline"
    ],
    "correctIndex": 3,
    "explanation": "The css option installs preprocessor support matched to the choice. Sass sources and dependencies arrive as part of the scaffold.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "static-assets"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "Generator runs in a directory that already has app.js and files conflict. What protects the work without --force?\n\n```\n$ npx express-generator existing-app\n```",
    "options": [
      "Generation refuses or skips conflicting files unless forced",
      "Conflicts are silently overwritten anyway",
      "Express merges files automatically",
      "The directory is deleted first"
    ],
    "correctIndex": 0,
    "explanation": "Existence checks guard non-empty targets by default. Hand-written files survive unless the operator deliberately passes --force.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "DEBUG namespace output is enabled on a generated app. What does npm start show?\n\n```\n$ DEBUG=myapp:* npm start\n```",
    "options": [
      "Only uncaught exceptions",
      "Debug lines from the myapp namespaces wired into bin/www and app.js",
      "A production minification report",
      "The generator help text"
    ],
    "correctIndex": 1,
    "explanation": "The scaffold uses the debug package with namespaced loggers. Enabling the project namespace surfaces its startup and HTTP debug lines.",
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
    "question": "First git status in a generated project after npm install. What keeps node_modules out?\n\n```\n$ git status --short\n```",
    "options": [
      "Nothing, Express commits node_modules",
      "Git ignores all folders by default",
      "The generated .gitignore excludes node_modules",
      "package-lock.json hides installed trees"
    ],
    "correctIndex": 2,
    "explanation": "The scaffold ships ignore rules for installed dependencies. node_modules therefore stays untracked in a fresh repository.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "Generated routes/users.js is mounted at /users. What does GET /users/ send fresh from the scaffold?\n\n```\n// routes/users.js starter handler\n```",
    "options": [
      "A database-backed user list",
      "404 because users routes need auth first",
      "The index page instead",
      "The starter response text from the users router"
    ],
    "correctIndex": 3,
    "explanation": "The starter users router answers its mount path with placeholder text. It demonstrates mounting until developers replace it with real handlers.",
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
    "question": "What does requesting an unknown path return in a fresh generated app?\n\n```\n// app.js registers routes, then a 404 handler, then error handlers\n```",
    "options": [
      "The generated 404 error response",
      "The home page",
      "A hang because unknown paths skip middleware",
      "Static directory listing"
    ],
    "correctIndex": 0,
    "explanation": "The scaffold places a catch-all 404 layer after its routers. Unknown paths therefore receive the generated error page.",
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
    "question": "You pass --help to the generator CLI. What is printed?\n\n```\n$ npx express-generator --help\n```",
    "options": [
      "The generated app running",
      "Usage and options such as --view, --css and --force",
      "A new project silently",
      "Node version details only"
    ],
    "correctIndex": 1,
    "explanation": "Help short-circuits generation and lists the CLI surface. Developers can confirm engine and preprocessor choices before scaffolding.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "A login sets a session cookie, then /me is called through the agent. What happens?\n\n```\nconst agent = request.agent(app);\nawait agent.post(\"/login\").send({ user: \"ada\" });\nconst res = await agent.get(\"/me\");\n```",
    "options": [
      "401, because agents drop cookies",
      "A new anonymous session is forced",
      "The /me handler sees the session cookie and returns the user",
      "The login request is repeated implicitly"
    ],
    "correctIndex": 2,
    "explanation": "The agent stores the login Set-Cookie and replays it on later calls. /me therefore runs authenticated for ada.",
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
    "question": "What does this expectation verify about an unknown route?\n\n```\nawait request(app).get(\"/missing\").expect(404);\n```",
    "options": [
      "That supertest itself returns 404 status objects",
      "Nothing, expect only checks bodies",
      "That a route was registered for /missing",
      "That the app returns its default 404 handling"
    ],
    "correctIndex": 3,
    "explanation": "Awaiting the chain runs the request and checks the status code. The test passes when the app answers 404 for the unknown path.",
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
    "question": "A test server binds with listen(0). How does the test learn its address?\n\n```\nconst server = app.listen(0);\nconst base = \"http://127.0.0.1:\" + server.address().port;\n```",
    "options": [
      "It reads the OS-assigned ephemeral port from server.address()",
      "It guesses port 3000",
      "It parses the request URL afterwards",
      "Port 0 means the test cannot connect"
    ],
    "correctIndex": 0,
    "explanation": "Ephemeral binding still reports the chosen port through address(). Tests build their base URL from that concrete number.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "The suite never closes its listen(0) server. What symptom appears at run end?\n\n```\n// afterAll omitted: server stays listening\n```",
    "options": [
      "Tests exit instantly anyway",
      "The runner hangs or warns about open handles until forced exit",
      "Assertions are re-run",
      "The port is reserved for the next suite silently"
    ],
    "correctIndex": 1,
    "explanation": "The open listener roots the event loop after assertions complete. Runners complain or hang until the handle is closed.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "What header does the handler read from this supertest call?\n\n```\nawait request(app).get(\"/me\").set(\"Authorization\", \"Bearer tok\").expect(200);\n```",
    "options": [
      "none, set() only affects responses",
      "A query parameter named token",
      "Bearer tok via req.get(\"authorization\")",
      "The res.locals token instead"
    ],
    "correctIndex": 2,
    "explanation": "set() adds request headers exactly as a client would. The handler can therefore read the bearer token from the authorization header.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "request"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "A JSON object is sent with supertest .send. What does the handler receive?\n\n```\nawait request(app).post(\"/items\").send({ name: \"pen\" }).expect(201);\n```",
    "options": [
      "A query string named pen",
      "An empty body unless form encoded",
      "The object in res.locals",
      "req.body parsed as { name: \"pen\" } with JSON content type"
    ],
    "correctIndex": 3,
    "explanation": "send() with an object serializes JSON and sets the content type. The body parser in the app reconstructs the same object for the handler.",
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
    "question": "What query value does this handler observe?\n\n```\nawait request(app).get(\"/s\").query({ q: \"node\" }).expect(200);\n// handler reads req.query.q\n```",
    "options": [
      "\"node\" from the constructed query string",
      "undefined, query() sets headers",
      "A body field instead of query",
      "The route path /s?query"
    ],
    "correctIndex": 0,
    "explanation": "query() appends an encoded query string to the test request. req.query.q therefore reads node in the handler.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "query"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "Two chained expects check status and body. What must both satisfy for the test to pass?\n\n```\nawait request(app).get(\"/data\").expect(200).expect({ ok: true });\n```",
    "options": [
      "Only the last expectation runs",
      "Status 200 and a body deep-equal to { ok: true }",
      "Either expectation passing is enough",
      "The first expect registers the route"
    ],
    "correctIndex": 1,
    "explanation": "Chained expectations are cumulative assertions on one response. Failure of either status or body fails the awaited test.",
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
    "question": "A stub service is placed on app.locals before importing routes. What does the handler use?\n\n```\napp.locals.db = { all: async () => [{ id: 1 }] };\nawait request(app).get(\"/rows\").expect(200);\n```",
    "options": [
      "The real production database always",
      "An error because locals cannot hold services",
      "The stubbed db injected through app.locals",
      "A second app instance created by supertest"
    ],
    "correctIndex": 2,
    "explanation": "Handlers reading collaborators from locals receive the test double. The suite therefore runs without any real database connection.",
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
    "question": "This callback-style test asserts on the response text. What does it check?\n\n```\nrequest(app).get(\"/hi\").end((err, res) => {\n  expect(res.text).toContain(\"hello\");\n});\n```",
    "options": [
      "Only that no network error occurred",
      "The status line only",
      "A file written by res.send",
      "That the response text contains hello, with err null on success"
    ],
    "correctIndex": 3,
    "explanation": "end delivers err and res to the callback once the response completes. Reading res.text verifies the hello content of the body.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "response"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "At startup this required secret is absent from the environment. What should happen?\n\n```\nif (!process.env.SESSION_SECRET) throw new Error(\"SESSION_SECRET required\");\n```",
    "options": [
      "Startup fails fast instead of running misconfigured",
      "The app starts with a public default secret",
      "Express generates and prints a secret",
      "Sessions silently disable themselves"
    ],
    "correctIndex": 0,
    "explanation": "Failing fast prevents a degraded deployment from accepting traffic. Misconfiguration surfaces at boot rather than as subtle auth bugs later.",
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
    "question": "CI runs npm ci but package.json and the lockfile disagree. What happens?\n\n```\n$ npm ci\n```",
    "options": [
      "npm ci silently regenerates the lockfile",
      "The install fails loudly before any build step",
      "The older versions are deployed anyway",
      "Express routes fall back to cached modules"
    ],
    "correctIndex": 1,
    "explanation": "npm ci refuses out-of-sync manifests by design. That strictness keeps pipelines from shipping dependency trees nobody tested.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "During a rolling deploy an old instance flips readiness to false. Where does new traffic go?\n\n```\n// /ready returns 503 on the draining instance\n```",
    "options": [
      "It queues on the draining instance anyway",
      "Traffic stops until every instance updates",
      "Other ready instances receive it while old work finishes",
      "The draining instance restarts instantly"
    ],
    "correctIndex": 2,
    "explanation": "Readiness withdrawal steers the balancer to healthy replacements. In-flight requests on the old instance still complete during drain.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "Database has not emitted open yet. What does this readiness endpoint send?\n\n```\nlet dbReady = false;\ndb.once(\"open\", () => { dbReady = true; });\napp.get(\"/ready\", (req, res) => res.status(dbReady ? 200 : 503).send(dbReady ? \"ready\" : \"waiting\"));\n```",
    "options": [
      "200 ready because the port is listening",
      "404 because readiness needs a router",
      "A redirect to /health",
      "503 waiting until the dependency signals open"
    ],
    "correctIndex": 3,
    "explanation": "Listening alone does not prove dependencies work. The endpoint withholds readiness until the database open event flips the flag.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "Nginx forwards the real client in X-Forwarded-For. What does req.ip report with proper trust?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "The forwarded client address from the trusted hop",
      "The nginx loopback address always",
      "The server hostname",
      "An empty value because proxies hide IPs"
    ],
    "correctIndex": 0,
    "explanation": "One trusted proxy hop makes the forwarded address authoritative. req.ip therefore shows the end client instead of nginx.",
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
    "question": "A session secret is hard-coded in committed app.js. What is wrong even in a private repo?\n\n```\napp.use(session({ secret: \"prod-secret-123\" }));\n```",
    "options": [
      "Nothing if the repo stays private forever",
      "The secret lives in history and may leak; it belongs in runtime config",
      "Hard-coded secrets are faster at runtime",
      "Express rotates hard-coded secrets automatically"
    ],
    "correctIndex": 1,
    "explanation": "Committed credentials outlive edits in version history. Runtime injection allows rotation and keeps breaches from becoming permanent.",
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
    "question": "The same built artifact runs on staging and production with different env files. What stays identical?\n\n```\n# PORT and SESSION_SECRET differ; code and lockfile identical\n```",
    "options": [
      "Secrets and hostnames",
      "Database contents",
      "The application code and dependency tree from the shared build",
      "TLS certificates"
    ],
    "correctIndex": 2,
    "explanation": "Config externalization means one artifact serves every environment. Only injected values such as ports and secrets change between stages.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "security"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "Liveness keeps failing on a wedged instance. What does the platform do?\n\n```\n// GET /live times out repeatedly\n```",
    "options": [
      "Routes more traffic to it",
      "Disables all other instances too",
      "Deletes its routes from Express",
      "Restarts the instance hoping for recovery"
    ],
    "correctIndex": 3,
    "explanation": "Liveness failure signals a process that cannot recover by waiting. Platforms restart it to restore a healthy instance.",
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
    "question": "SIGTERM arrives during a deploy with a request in flight. What should the client see?\n\n```\nprocess.on(\"SIGTERM\", () => server.close(() => process.exit(0)));\n```",
    "options": [
      "Its response completes while new connections stop",
      "A severed connection always",
      "A retry stamped by Express itself",
      "The deploy aborting all instances"
    ],
    "correctIndex": 0,
    "explanation": "Graceful close drains established work before exit. Rolling deploys therefore replace instances without dropping active requests.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "Platform sets PORT=5000. What number does this listen call use?\n\n```\nconst port = Number(process.env.PORT);\napp.listen(port);\n```",
    "options": [
      "3000 default Express port",
      "5000 converted from the environment string",
      "A random ephemeral port",
      "80 privileged fallback"
    ],
    "correctIndex": 1,
    "explanation": "Number() converts the injected string to the numeric port. listen therefore binds 5000 as the platform requested.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "What does a POST /items with dev format produce?\n\n```\napp.use(morgan(\"dev\"));\napp.post(\"/items\", (req, res) => res.status(201).send(\"made\"));\n```",
    "options": [
      "No output until process exit",
      "A JSON document only",
      "A terminal line like POST /items 201 with response time",
      "An error because dev needs a file stream"
    ],
    "correctIndex": 2,
    "explanation": "The dev format writes a concise colored access line for each finished response. A 201 POST therefore logs method, path, status and timing.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "A custom token reads the x-request-id header. What does GET /x log for that header?\n\n```\nmorgan.token(\"rid\", (req) => req.get(\"x-request-id\"));\napp.use(morgan(\":rid :method :url\"));\n```",
    "options": [
      "The route path twice",
      "undefined because custom tokens need res",
      "A generated UUID regardless of headers",
      "The supplied request-id value before method and url"
    ],
    "correctIndex": 3,
    "explanation": "The registered token function reads the current request header. Its value is interpolated at the start of every log line.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "request"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "A write stream to access.log is configured. Where do GET /x lines go?\n\n```\nconst stream = fs.createWriteStream(\"access.log\", { flags: \"a\" });\napp.use(morgan(\"combined\", { stream }));\n```",
    "options": [
      "Appended lines inside access.log",
      "process.stdout terminal always",
      "Into the response body",
      "Dropped because combined ignores streams"
    ],
    "correctIndex": 0,
    "explanation": "The stream option replaces the default stdout destination. Combined-format lines are therefore appended to access.log.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "skip excludes /health. What is logged for GET /health and GET /x?\n\n```\napp.use(morgan(\"tiny\", { skip: (req) => req.url === \"/health\" }));\n```",
    "options": [
      "Both lines always",
      "No line for /health, a line for /x",
      "Only the /health line",
      "Lines without urls for both"
    ],
    "correctIndex": 1,
    "explanation": "The predicate suppresses matching requests entirely. Health probes stay quiet while real traffic still logs.",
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
    "question": "The handler logs right before responding with immediate logging on. Which line comes first?\n\n```\napp.use(morgan(\"tiny\", { immediate: true }));\napp.get(\"/x\", (req, res) => { console.log(\"handler\"); res.send(\"x\"); });\n```",
    "options": [
      "handler, then the morgan line",
      "Only handler, immediate disables morgan",
      "The morgan line, then handler as the response is still pending",
      "Neither, tiny cannot log early"
    ],
    "correctIndex": 2,
    "explanation": "Immediate logging writes at request entry before downstream handlers run. The morgan line therefore precedes the handler log.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "Format is :method :url :response-time ms for a 3 ms handler. What shape logs?\n\n```\napp.use(morgan(\":method :url :response-time ms\"));\napp.get(\"/x\", (req, res) => res.send(\"x\"));\n```",
    "options": [
      "GET /x with an empty time token",
      "A timestamp instead of the method",
      "No line because custom formats need tokens registered",
      "GET /x 3.xxx ms with the measured milliseconds"
    ],
    "correctIndex": 3,
    "explanation": "response-time is a built-in token measured until finish. The line follows the written pattern with the elapsed milliseconds inserted.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "An error logger receives a thrown database error. What does level error output contain?\n\n```\nlogger.error({ err }, \"db failed\");\n```",
    "options": [
      "A structured record with error level, err details and the message",
      "Only the string db failed with no err",
      "An HTTP access line",
      "A stack written to the response"
    ],
    "correctIndex": 0,
    "explanation": "Structured loggers serialize fields beside the message. The err object travels with the error-level record for later searching.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "error-handling"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "Redaction config masks authorization. What appears instead of the bearer token?\n\n```\nconst logger = pino({ redact: [\"req.headers.authorization\"] });\nlogger.info({ req }, \"incoming\");\n```",
    "options": [
      "The full token for debugging",
      "A redacted placeholder replacing the authorization value",
      "An empty log line",
      "A 500 because redaction throws"
    ],
    "correctIndex": 1,
    "explanation": "Redaction paths are scrubbed before serialization. Logs keep request context without persisting stealable credentials.",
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
    "question": "Morgan is registered after a responding GET route. What logs for that route?\n\n```\napp.get(\"/x\", (req, res) => res.send(\"x\"));\napp.use(morgan(\"tiny\"));\n```",
    "options": [
      "A tiny line anyway after sending",
      "Two lines from both layers",
      "Nothing, because the route ended before the logger layer",
      "A warning instead of a line"
    ],
    "correctIndex": 2,
    "explanation": "Middleware order matters: the responding route never calls next into the later logger. That request therefore produces no access line.",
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
    "question": "skip logs only failures. What happens for a 200 /ok and a 500 /bad?\n\n```\napp.use(morgan(\"tiny\", { skip: (req, res) => res.statusCode < 400 }));\n```",
    "options": [
      "Both logged, skip is ignored",
      "Only the 200 is logged",
      "Neither runs because skip needs skipSuccessfulRequests instead",
      "The 200 is skipped and the 500 is logged"
    ],
    "correctIndex": 3,
    "explanation": "The predicate suppresses sub-400 responses at finish time. Error traffic remains visible while routine successes stay quiet.",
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
    "question": "A gzip-capable client requests a 10-byte JSON body. What encoding arrives with default threshold?\n\n```\napp.use(compression());\napp.get(\"/tiny\", (req, res) => res.json({ ok: 1 }));\n```",
    "options": [
      "Identity body because it falls below the threshold",
      "gzip body despite tiny size",
      "A 406 because gzip was offered",
      "Chunked error framing"
    ],
    "correctIndex": 0,
    "explanation": "Default compression skips bodies under about a kilobyte. The tiny JSON therefore arrives uncompressed.",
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
    "question": "A large text body is requested with Accept-Encoding: gzip. What Content-Encoding answers?\n\n```\napp.use(compression());\napp.get(\"/big\", (req, res) => res.send(\"x\".repeat(5000)));\n```",
    "options": [
      "No encoding header, compression needs static files",
      "gzip on the large compressible text response",
      "br only, gzip is unsafe",
      "deflate always rewritten to identity"
    ],
    "correctIndex": 1,
    "explanation": "Size and client support both pass, so compression encodes the body. The response advertises gzip via Content-Encoding.",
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
    "question": "An already-compressed PNG passes the filter-excluded middleware. What encoding does it keep?\n\n```\napp.use(compression());\napp.get(\"/img\", (req, res) => res.sendFile(\"logo.png\"));\n```",
    "options": [
      "Double-gzipped PNG bytes",
      "A 500 from filter conflicts",
      "Identity PNG, excluded by the default compressible filter",
      "Base64 text instead of binary"
    ],
    "correctIndex": 2,
    "explanation": "The default filter declines image/png as non-compressible. The PNG bytes therefore pass through unchanged.",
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
    "question": "View count increments in the engine per render. What count after two production renders of one template?\n\n```\nprocess.env.NODE_ENV = \"production\";\n// engine increments global compileCount whenever invoked\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "2, one compile per request",
      "0, production skips engines",
      "A count error because renders cannot repeat",
      "1, the compiled template is cached after the first render"
    ],
    "correctIndex": 3,
    "explanation": "Production view caching reuses the compiled template for the same file. The engine compile counter therefore stays at one.",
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
    "question": "Handler A uses readFileSync while handler B waits 1 ms async. What happens to B during A?\n\n```\napp.get(\"/sync\", (req, res) => { fs.readFileSync(\"big.txt\"); res.send(\"sync done\"); });\napp.get(\"/fast\", (req, res) => res.send(\"fast\"));\n```",
    "options": [
      "B waits behind the blocked event loop until A finishes",
      "B answers instantly in parallel thread",
      "B is routed to another cluster worker automatically",
      "Both handlers run synchronously in lockstep"
    ],
    "correctIndex": 0,
    "explanation": "The synchronous read monopolizes the only thread. Even a trivial request waits until the blocking call returns.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "Same browser makes two requests on one keep-alive socket. What setup cost repeats?\n\n```\n// Connection: keep-alive negotiated by the HTTP server\n```",
    "options": [
      "TCP and TLS handshakes twice",
      "Neither handshake repeats, the socket is reused",
      "Only DNS is skipped",
      "A new session cookie per request"
    ],
    "correctIndex": 1,
    "explanation": "Keep-alive retains the established socket between requests. The second fetch therefore skips connection setup entirely.",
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
    "question": "A query asks limit=10 over 1000 rows. How many items serialize?\n\n```\napp.get(\"/rows\", (req, res) => res.json(rows.slice(0, Number(req.query.limit || 10))));\n```",
    "options": [
      "All 1000 rows regardless of limit",
      "One row because limits truncate to first",
      "10 rows bounded by the requested limit",
      "An error because slice needs SQL LIMIT syntax"
    ],
    "correctIndex": 2,
    "explanation": "The handler caps the array before serialization. Exactly ten items therefore leave in the JSON response.",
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
    "question": "Repeat request returns the strong ETag from the first response. What arrives?\n\n```\napp.get(\"/doc\", (req, res) => res.send(\"stable body\"));\n```",
    "options": [
      "200 with the full body again",
      "412 because strong tags forbid conditionals",
      "A redirect to the canonical URL",
      "304 with no body, validator matched"
    ],
    "correctIndex": 3,
    "explanation": "Matching If-None-Match proves the client copy current. Express answers 304 and skips re-sending the stable body.",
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
    "question": "Compression filter excludes /already. What encoding does GET /already/big keep?\n\n```\napp.use(compression({ filter: (req) => !req.path.startsWith(\"/already\") }));\napp.get(\"/already/big\", (req, res) => res.send(\"y\".repeat(5000)));\n```",
    "options": [
      "Identity, the custom filter declined this path",
      "gzip because size wins over filters",
      "br instead as a fallback",
      "A 500 from the filter signature"
    ],
    "correctIndex": 0,
    "explanation": "The filter vetoes compression for the excluded prefix. Even a large body therefore travels uncompressed.",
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
    "question": "A fingerprinted bundle is cached for a year. What transfers on the second visit within that year?\n\n```\napp.use(\"/assets\", express.static(\"public\", { maxAge: \"1y\" }));\n```",
    "options": [
      "The whole bundle again",
      "Nothing for that asset, the browser reuses its cached copy",
      "Only the ETag header round trip",
      "A fresh HTML shell plus the bundle"
    ],
    "correctIndex": 1,
    "explanation": "Long max-age makes the cached bundle fresh without contacting the server. Repeat visits spend no transfer on that asset.",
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
    "question": "What type does params.id have in this typed handler?\n\n```\nimport type { Request } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res) => res.send(req.params.id));\n```",
    "options": [
      "number inferred from the URL example",
      "string[] because params collect segments",
      "string, from the supplied params generic",
      "any regardless of annotations"
    ],
    "correctIndex": 2,
    "explanation": "The explicit generic describes the params object shape. Accessing id therefore yields a string the compiler can verify.",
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
    "question": "What does the compiler do with this mismatched typed response?\n\n```\nimport type { Response } from \"express\";\nconst handler = (req: unknown, res: Response<{ ok: boolean }>) => res.json({ ok: \"yes\" });\n```",
    "options": [
      "Accepts it, runtime coercion fixes types",
      "Converts yes to boolean true silently",
      "Warns only under strict null checks",
      "Reports a type error because ok must be boolean"
    ],
    "correctIndex": 3,
    "explanation": "The ResBody generic constrains json() arguments to the declared shape. A string ok value fails compilation before any runtime runs.",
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
    "question": "An augmented Request declares user. What compiles in the handler?\n\n```\ndeclare module \"express-serve-static-core\" {\n  interface Request { user?: { name: string } }\n}\napp.get(\"/me\", (req, res) => res.send(req.user?.name || \"anon\"));\n```",
    "options": [
      "req.user is typed with optional name access",
      "Property user is unknown without a cast",
      "Interface merging cannot target core modules",
      "The handler must redeclare user inline"
    ],
    "correctIndex": 0,
    "explanation": "Merging adds user to every Request view across the program. Optional chaining then safely reads the declared name field.",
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
    "question": "A variable typed NextFunction is called with an error. What type fits?\n\n```\nimport type { NextFunction } from \"express\";\nconst proceed: NextFunction = (err) => { /* forward */ };\nproceed(new Error(\"x\"));\n```",
    "options": [
      "Compile error, NextFunction takes no arguments",
      "Valid, an optional error argument is part of NextFunction",
      "Only strings may be passed to next",
      "NextFunction must return a Response"
    ],
    "correctIndex": 1,
    "explanation": "The type models both bare and error-carrying calls. Passing an Error is exactly the error-forwarding usage it describes.",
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
    "question": "This handler is annotated as a RequestHandler. What is checked at assignment?\n\n```\nconst handler: RequestHandler<{ id: string }> = (req, res) => res.send(req.params.id);\napp.get(\"/u/:id\", handler);\n```",
    "options": [
      "Nothing until the first request",
      "That the function returns a Server",
      "That handler params accept the declared params shape",
      "Only the function name spelling"
    ],
    "correctIndex": 2,
    "explanation": "RequestHandler generics flow into the parameter types. Readers get a fully typed req.params.id without repeating annotations inline.",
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
    "question": "The fourth Request generic types the query. What is req.query.q here?\n\n```\nimport type { Request } from \"express\";\ntype Q = { q?: string };\napp.get(\"/s\", (req: Request<unknown, unknown, unknown, Q>, res) => res.send(req.query.q || \"\"));\n```",
    "options": [
      "string[] always",
      "number parsed from the query text",
      "any bypassing the generic effort",
      "string or undefined from the optional q field"
    ],
    "correctIndex": 3,
    "explanation": "The fourth generic slot describes ReqQuery. Its optional q member makes the read string-or-undefined, hence the fallback.",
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
    "question": "What does app.get(\"env\") return for an app typed as Application?\n\n```\nimport type { Application } from \"express\";\nconst app: Application = express();\nconst env: string = app.get(\"env\");\n```",
    "options": [
      "The environment setting string",
      "A Router for the env routes",
      "A number from NODE_ENV parsing",
      "undefined per the Application type"
    ],
    "correctIndex": 0,
    "explanation": "Application.get with one string argument is the settings overload. Its declared return carries the configured environment name as a string.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "app"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "Four parameters are annotated for an error handler. Which signature matches the types?\n\n```\nimport type { NextFunction, Request, Response } from \"express\";\nconst onError = (err: Error, req: Request, res: Response, next: NextFunction) => {};\n```",
    "options": [
      "Three parameters, err is detected by name",
      "Four parameters with Error first, the error-handling arity",
      "Two parameters like a normal handler",
      "An object argument collecting all four"
    ],
    "correctIndex": 1,
    "explanation": "Error middleware typing mirrors the runtime arity rule. Express recognizes the four-parameter shape as the error handler it is.",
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
    "question": "res.status(201).json is called on a Response<{ id: number }>. What body type is enforced?\n\n```\nimport type { Response } from \"express\";\nconst send = (res: Response<{ id: number }>) => res.status(201).json({ id: 7 });\n```",
    "options": [
      "Any object, status resets generics",
      "Only strings after status calls",
      "The { id: number } shape carried through the chain",
      "A compile error because status breaks Response typing"
    ],
    "correctIndex": 2,
    "explanation": "status() returns the same typed Response for chaining. json() therefore still enforces the declared body shape.",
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
    "question": "A properly typed Router is created for mounting. What compiles?\n\n```\nimport express from \"express\";\nimport type { Router } from \"express\";\nconst router: Router = express.Router();\nrouter.get(\"/x\", (req, res) => res.send(\"x\"));\napp.use(\"/api\", router);\n```",
    "options": [
      "Nothing, Router is a value not a type",
      "A compile error because routers need Application",
      "Only express() factories may be mounted",
      "app.use accepts the Router-typed instance at /api"
    ],
    "correctIndex": 3,
    "explanation": "Router is both the factory return interface and the annotation type. Mounting it as middleware is exactly its intended use.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "router",
      "mounting"
    ]
  }
];
