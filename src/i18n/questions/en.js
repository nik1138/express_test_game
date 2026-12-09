// Express questions (en), from the standalone question bank.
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
    "question": "What does this code do?\\nconst express = require(\"express\");\\nconst app = express();\\napp.listen(3000);",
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
    "question": "What header is missing from responses with this setup?\\nconst app = express();\\napp.disable(\"x-powered-by\");\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "What does req.ip return for a request with X-Forwarded-For when this is set?\\napp.set(\"trust proxy\", 1);\\napp.get(\"/ip\", (req, res) => res.send(req.ip));",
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
    "question": "Which handler responds to GET /user?\\napp.get(\"/user\", (req, res) => res.send(\"get\"));\\napp.post(\"/user\", (req, res) => res.send(\"post\"));",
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
    "question": "What is the response to DELETE /secret?\\napp.all(\"/secret\", (req, res) => {\\n  res.send(\"locked\");\\n});",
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
    "question": "What does GET /book receive?\\napp.route(\"/book\")\\n  .get((req, res) => res.send(\"read\"))\\n  .post((req, res) => res.send(\"write\"));",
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
    "question": "What is req.params.splat for GET /a/b/c?\\napp.get(\"/a/*splat\", (req, res) => {\\n  res.json(req.params);\\n});",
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
    "question": "What does GET /user/42 respond with?\\napp.get(\"/user/:id\", (req, res) => {\\n  res.send(req.params.id);\\n});",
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
    "question": "What does GET /u/7 respond with?\\napp.param(\"id\", (req, res, next, val) => {\\n  req.num = Number(val);\\n  next();\\n});\\napp.get(\"/u/:id\", (req, res) => res.json(req.num));",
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
    "question": "What is req.params.id for GET /f/a%20b?\\napp.get(\"/f/:id\", (req, res) => {\\n  res.json(req.params);\\n});",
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
    "question": "What is JSON-encoded in the response to GET /s?tag=js&tag=node?\\napp.get(\"/s\", (req, res) => {\\n  res.json(req.query.tag);\\n});",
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
    "question": "What is sent for GET /q?page=2?\\napp.get(\"/q\", (req, res) => {\\n  res.send(typeof req.query.page);\\n});",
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
    "question": "What is the response body for GET /h with header X-Token: abc?\\napp.get(\"/h\", (req, res) => {\\n  res.send(req.get(\"x-token\"));\\n});",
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
    "question": "What does res.send print for GET /admin/users?\\nconst r = express.Router();\\nr.get(\"/users\", (req, res) => res.send(req.originalUrl));\\napp.use(\"/admin\", r);",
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
    "question": "What is req.path for GET /p?x=1?\\napp.get(\"/p\", (req, res) => {\\n  res.send(req.path);\\n});",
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
    "question": "What does this endpoint receive for a request with Cookie: theme=dark?\\napp.use(cookieParser());\\napp.get(\"/c\", (req, res) => {\\n  res.json(req.cookies);\\n});",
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
    "question": "What status and body does this send?\\napp.post(\"/item\", (req, res) => {\\n  res.status(201).json({ ok: true });\\n});",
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
    "question": "What does GET /old receive?\\napp.get(\"/old\", (req, res) => {\\n  res.redirect(301, \"/new\");\\n});",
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
    "question": "What content type is sent here?\\napp.get(\"/html\", (req, res) => {\\n  res.type(\"html\").send(\"<b>hi</b>\");\\n});",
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
    "question": "Why does this handler fail?\\napp.get(\"/file\", (req, res) => {\\n  res.sendFile(\"report.pdf\");\\n});",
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
    "question": "What does the client receive?\\napp.get(\"/head\", (req, res) => {\\n  res.set(\"X-A\", \"1\");\\n  res.end();\\n});",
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
    "question": "What is logged when GET / is requested?\\napp.use((req, res, next) => {\\n  console.log(\"before\");\\n  next();\\n});\\napp.get(\"/\", (req, res) => {\\n  console.log(\"route\");\\n  res.send(\"ok\");\\n});",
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
    "question": "What is the response to GET /x?\\napp.use((req, res, next) => {\\n  res.send(\"stop\");\\n});\\napp.get(\"/x\", (req, res) => res.send(\"route\"));",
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
    "question": "Which requests run the function?\\napp.use(\"/api\", (req, res, next) => {\\n  console.log(\"api\");\\n  next();\\n});",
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
    "question": "What happens for POST / with body { bad json?\\napp.use(express.json());\\napp.post(\"/\", (req, res) => res.json(req.body));",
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
    "question": "What does GET /api/x respond with?\\nconst r = express.Router();\\nr.get(\"/x\", (req, res) => res.send(\"ok\"));\\napp.use(\"/api\", r);",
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
    "question": "When does the log middleware run?\\nconst r = express.Router();\\nr.use((req, res, next) => {\\n  console.log(\"hit\");\\n  next();\\n});\\nr.get(\"/a\", (req, res) => res.send(\"a\"));\\napp.use(\"/r\", r);",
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
    "question": "Which req.params key is missing in the child handler?\\nconst r = express.Router();\\nr.get(\"/:tab\", (req, res) => res.json(req.params));\\napp.use(\"/u/:id\", r);",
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
    "question": "What does PUT /item receive?\\nconst r = express.Router();\\nr.route(\"/item\")\\n  .get((req, res) => res.send(\"get\"))\\n  .put((req, res) => res.send(\"put\"));\\napp.use(r);",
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
    "question": "What is the response to GET /boom?\\napp.get(\"/boom\", () => {\\n  throw new Error(\"x\");\\n});\\napp.use((err, req, res, next) => {\\n  res.status(500).send(err.message);\\n});",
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
    "question": "How does Express 5 treat this handler?\\napp.get(\"/async\", async (req, res) => {\\n  throw new Error(\"fail\");\\n});\\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "Which function runs after next(err)?\\napp.get(\"/a\", (req, res, next) => next(new Error(\"bad\")));\\napp.use((req, res) => res.send(\"normal\"));\\napp.use((err, req, res, next) => res.status(400).send(err.message));",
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
    "question": "What is returned for GET /missing?\\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\\napp.use((req, res) => res.status(404).send(\"nope\"));",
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
    "question": "What does GET /style.css return?\\napp.use(express.static(\"public\"));\\n\\n// public/style.css exists",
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
    "question": "What is served for GET / when public/index.html exists?\\napp.use(express.static(\"public\"));",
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
    "question": "Which Cache-Control directive is set for static files?\\napp.use(express.static(\"public\", { maxAge: \"1d\" }));",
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
    "question": "What is req.body.a for a JSON POST with body {\"a\":1}?\\napp.use(express.json());\\napp.post(\"/\", (req, res) => res.json(req.body.a));",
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
    "question": "What happens to a POST with Content-Type text/plain?\\napp.use(express.json());\\napp.post(\"/\", (req, res) => res.json(req.body ?? null));",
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
    "question": "What does GET /data send?\\napp.get(\"/data\", (req, res) => {\\n  res.json({ a: 1 });\\n});",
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
    "question": "How is the response body formatted?\\napp.set(\"json spaces\", 2);\\napp.get(\"/x\", (req, res) => res.json({ a: 1 }));",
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
    "question": "What is req.body.a.b for POST a[b]=c?\\napp.use(express.urlencoded({ extended: true }));\\napp.post(\"/\", (req, res) => res.send(req.body.a.b));",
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
    "question": "Which key exists in req.body for POST a[b]=c?\\napp.use(express.urlencoded({ extended: false }));\\napp.post(\"/\", (req, res) => res.json(Object.keys(req.body)));",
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
    "question": "What property holds the uploaded file?\\nconst upload = multer({ dest: \"uploads/\" });\\napp.post(\"/up\", upload.single(\"avatar\"), (req, res) => {\\n  res.json({ name: req.file.originalname });\\n});",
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
    "question": "What is req.files.length for two photos?\\nconst upload = multer({ dest: \"uploads/\" });\\napp.post(\"/photos\", upload.array(\"photos\", 2), (req, res) => {\\n  res.json(req.files.length);\\n});",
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
    "question": "What is required for res.render to find index?\\napp.set(\"view engine\", \"ejs\");\\napp.get(\"/\", (req, res) => {\\n  res.render(\"index\", { title: \"Hi\" });\\n});",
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
    "question": "Where is site available in the template?\\napp.locals.site = \"Example\";\\napp.get(\"/\", (req, res) => {\\n  res.render(\"page\");\\n});",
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
    "question": "Which header does this add to responses?\\nconst cors = require(\"cors\");\\napp.use(cors());",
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
    "question": "What does this middleware add?\\nconst helmet = require(\"helmet\");\\napp.use(helmet());",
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
    "question": "What does this setup produce for each request?\\nconst morgan = require(\"morgan\");\\napp.use(morgan(\"combined\"));",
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
    "question": "What does this session middleware provide?\\nconst session = require(\"express-session\");\\napp.use(session({ secret: \"key\", resave: false, saveUninitialized: false }));\\napp.get(\"/\", (req, res) => {\\n  res.send(typeof req.session);\\n});",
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
    "question": "What status does an invalid email receive?\\nconst { body, validationResult } = require(\"express-validator\");\\napp.post(\"/signup\", body(\"email\").isEmail(), (req, res) => {\\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"invalid\");\\n  res.send(\"ok\");\\n});",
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
    "question": "What happens for POST /age with JSON body {\"age\":17}?\\napp.use(express.json());\\napp.post(\"/age\", check(\"age\").isInt({ min: 18 }), (req, res) => {\\n  if (!validationResult(req).isEmpty()) return res.status(422).json({ ok: false });\\n  res.json({ ok: true });\\n});",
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
    "question": "What is req.body.name in the handler?\\napp.use(express.urlencoded({ extended: false }));\\napp.post(\"/name\", body(\"name\").trim().escape(), (req, res) => {\\n  res.send(req.body.name);\\n});",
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
    "question": "What does GET /c return for a request with Cookie: theme=dark?\\napp.use(cookieParser());\\napp.get(\"/c\", (req, res) => {\\n  res.json(req.cookies);\\n});",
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
    "question": "What does req.signedCookies contain for a valid signed cookie?\\napp.use(cookieParser(\"secret\"));\\napp.get(\"/set\", (req, res) => res.cookie(\"role\", \"admin\", { signed: true }).send(\"set\"));\\napp.get(\"/get\", (req, res) => res.json(req.signedCookies));",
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
    "question": "What header does res.clearCookie(\"token\") produce?\\napp.get(\"/logout\", (req, res) => {\\n  res.clearCookie(\"token\");\\n  res.send(\"bye\");\\n});",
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
    "question": "What is the body on the third request to /count by the same client?\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\\napp.get(\"/count\", (req, res) => {\\n  req.session.views = (req.session.views || 0) + 1;\\n  res.send(String(req.session.views));\\n});",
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
    "question": "What changes when saveUninitialized is false here?\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\\napp.get(\"/plain\", (req, res) => res.send(\"hi\"));\\napp.get(\"/set\", (req, res) => { req.session.user = \"a\"; res.send(\"ok\"); });",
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
    "question": "What does the /out route accomplish?\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\\napp.get(\"/out\", (req, res) => {\\n  req.session.destroy(() => res.redirect(\"/\"));\\n});",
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
    "question": "Which file is rendered by GET /?\\napp.set(\"view engine\", \"pug\");\\napp.set(\"views\", \"./templates\");\\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"Hi\" }));",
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
    "question": "What does this engine registration allow?\\napp.engine(\"tpl\", (file, options, callback) => {\\n  callback(null, \"<h1>\" + options.title + \"</h1>\");\\n});\\napp.set(\"view engine\", \"tpl\");",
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
    "question": "Where is user available in the rendered template?\\napp.get(\"/dash\", (req, res) => {\\n  res.locals.user = \"Ada\";\\n  res.render(\"dash\");\\n});",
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
    "question": "Which Cache-Control directive does this static setup send for /app.css?\\napp.use(express.static(\"public\", { maxAge: 3600000 }));",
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
    "question": "What is the response for GET /.env?\\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\\napp.get(\"*\", (req, res) => res.send(\"fallback\"));",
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
    "question": "What does this password check do?\\napp.post(\"/login\", async (req, res) => {\\n  const ok = await bcrypt.compare(req.body.password, user.hash);\\n  res.send(ok ? \"welcome\" : \"denied\");\\n});",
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
    "question": "What must be registered before this route for req.user to be populated?\\napp.get(\"/me\", (req, res) => {\\n  res.json({ user: req.user || null });\\n});",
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
    "question": "Where does a failed local login go?\\napp.post(\"/login\", passport.authenticate(\"local\", {\\n  failureRedirect: \"/login\",\\n  successRedirect: \"/dash\"\\n}));",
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
    "question": "What does a browser see from another origin?\\napp.use(cors({ origin: \"https://client.example\" }));\\napp.get(\"/data\", (req, res) => res.json({ ok: true }));",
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
    "question": "What does the default cors() middleware send for cross-origin requests?\\napp.use(cors());\\napp.get(\"/api\", (req, res) => res.json({ ok: true }));",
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
    "question": "Which response header is added by this setup?\\nconst helmet = require(\"helmet\");\\napp.use(helmet());\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "Which header is controlled by this Helmet configuration?\\napp.use(helmet.contentSecurityPolicy({\\n  directives: { defaultSrc: ['self'] }\\n}));",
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
    "question": "What status does the 101st request in 15 minutes receive?\\nconst limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });\\napp.use(\"/api\", limiter);\\napp.get(\"/api/x\", (req, res) => res.send(\"ok\"));",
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
    "question": "What does this limiter send after the quota is exhausted?\\napp.use(rateLimit({\\n  windowMs: 60000,\\n  max: 5,\\n  message: \"slow down\"\\n}));",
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
    "question": "Which header is absent from this response?\\napp.disable(\"x-powered-by\");\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "What is req.protocol behind one trusted TLS proxy?\\napp.set(\"trust proxy\", 1);\\napp.get(\"/p\", (req, res) => res.send(req.protocol));",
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
    "question": "What body does GET /boom return?\\napp.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\\napp.use((err, req, res, next) => {\\n  res.status(500).send(err.message);\\n});",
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
    "question": "What happens in Express 5 for GET /fail?\\napp.get(\"/fail\", async (req, res) => {\\n  throw new Error(\"nope\");\\n});\\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "What status does GET /missing send?\\napp.get(\"/missing\", (req, res, next) => {\\n  const err = new Error(\"missing\");\\n  err.status = 404;\\n  next(err);\\n});",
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
    "question": "Which property holds the uploaded file?\\nconst upload = multer({ dest: \"uploads/\" });\\napp.post(\"/avatar\", upload.single(\"avatar\"), (req, res) => {\\n  res.send(req.file.filename);\\n});",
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
    "question": "What happens for POST /data with body { bad json?\\napp.use(express.json());\\napp.post(\"/data\", (req, res) => res.json(req.body));\\napp.use((err, req, res, next) => res.status(400).send(\"bad json\"));",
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
    "question": "What is req.body.a.b for POST a[b]=c?\\napp.use(express.urlencoded({ extended: false }));\\napp.post(\"/f\", (req, res) => res.json(req.body));",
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
    "question": "What is req.body for POST /raw with Content-Type text/plain?\\napp.use(express.json());\\napp.post(\"/raw\", (req, res) => res.json(req.body || null));",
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
    "question": "What does GET /user/42 send?\\napp.get(\"/user/:id\", (req, res) => {\\n  res.send(req.params.id + 1);\\n});",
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
    "question": "What is sent for GET /s?tag=js&tag=node?\\napp.get(\"/s\", (req, res) => {\\n  res.json(req.query.tag);\\n});",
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
    "question": "Which handler runs for GET /admin?\\napp.get(\"/admin\", (req, res, next) => {\\n  next(\"route\");\\n  res.send(\"first\");\\n});\\napp.get(\"/admin\", (req, res) => res.send(\"second\"));",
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
    "question": "What is req.params.id inside the child router?\\nconst r = express.Router({ mergeParams: true });\\nr.get(\"/:id\", (req, res) => res.send(req.params.id));\\napp.use(\"/org/:id\", r);",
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
    "question": "What does req.ip return without this setting?\\napp.set(\"trust proxy\", false);\\napp.get(\"/ip\", (req, res) => res.send(req.ip));",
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
    "question": "What is the response body for GET /stream?\\napp.get(\"/stream\", (req, res) => {\\n  res.write(\"a\");\\n  res.write(\"b\");\\n  res.end(\"c\");\\n});",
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
    "question": "What does this middleware provide?\\napp.use(morgan(\"tiny\"));\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "What does this test need?\\nconst request = require(\"supertest\");\\nconst app = require(\"../app\");\\ntest(\"ok\", async () => {\\n  const res = await request(app).get(\"/\");\\n  expect(res.status).toBe(200);\\n});",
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
    "question": "Which file does bin/www in a generated app use to start the server?\\nconst app = require(\"../app\");\\nconst server = app.listen(app.get(\"port\"));",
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
    "question": "What does this shutdown handler do?\\nprocess.on(\"SIGTERM\", () => {\\n  server.close(() => process.exit(0));\\n});",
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
    "question": "What is the goal of this pattern?\\nconst cluster = require(\"cluster\");\\nif (cluster.isMaster) {\\n  for (let i = 0; i < 4; i++) cluster.fork();\\n} else { require(\"./app\").listen(3000); }",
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
    "question": "What does NODE_ENV=production change here?\\napp.set(\"view engine\", \"pug\");\\napp.set(\"views\", \"./views\");\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "Which import supplies types for this TypeScript handler?\\nimport type { Request, Response } from \"express\";\\nfunction home(req: Request, res: Response) {\\n  res.send(req.path);\\n}",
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
    "question": "What does the second render do?\\napp.set(\"view engine\", \"pug\");\\napp.get(\"/a\", (req, res) => res.render(\"page\"));\\napp.get(\"/b\", (req, res) => res.render(\"page\"));",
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
    "question": "What is printed in the template for this route?\\napp.locals.site = \"Example\";\\napp.get(\"/\", (req, res) => {\\n  res.locals.page = \"Home\";\\n  res.render(\"index\");\\n});",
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
    "question": "What is served for GET / here?\\napp.use(express.static(\"public\", { index: \"home.html\" }));",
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
    "question": "What should replace the TODO to protect this cookie in production?\\napp.get(\"/set\", (req, res) => {\\n  res.cookie(\"sid\", value, { httpOnly: true,\\n    secure: true, sameSite: \"strict\" });\\n  res.send(\"ok\");\\n});",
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
    "question": "Why might this session cookie not be sent after deployment?\\napp.set(\"trust proxy\", 1);\\napp.use(session({ secret: \"s\", resave: false,\\n  saveUninitialized: false,\\n  cookie: { secure: true } }));",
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
    "question": "What does express.Router() create?",
    "options": [
      "A template engine",
      "A modular, mountable set of middleware and routes",
      "A static file server",
      "A database model"
    ],
    "correctIndex": 1,
    "explanation": "A Router is an isolated mini application that can be mounted on an app to organize routes by feature.",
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
    "question": "Which statement is true?\\nconst admin = express();\\nadmin.get(\"/users\", (req, res) => res.send(\"admin\"));\\napp.use(\"/admin\", admin);",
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
    "question": "What is sent for GET /admin/panel?\\nconst admin = express();\\nadmin.get(\"/panel\", (req, res) => res.send(admin.mountpath));\\napp.use(\"/admin\", admin);",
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
    "question": "What is logged for GET /api/items?\\napp.use(\"/api\", (req, res, next) => {\\n  console.log(req.url);\\n  next();\\n});",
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
    "question": "What is sent for GET /secret?\\napp.use((req, res) => res.send(\"first\"));\\napp.get(\"/secret\", (req, res) => res.send(\"route\"));",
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
    "question": "What happens when this route rejects?\\napp.get(\"/x\", async (req, res) => {\\n  throw new Error(\"boom\");\\n});\\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "Which wrapper is needed in Express 4?\\napp.get(\"/x\", wrap(async (req, res) => {\\n  await Promise.reject(new Error(\"boom\"));\\n}));",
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
    "question": "What body does this route send?\\napp.get(\"/stream\", (req, res) => {\\n  res.write(\"a\");\\n  res.write(\"b\");\\n  res.end();\\n});",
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
    "question": "How is the response delivered?\\napp.get(\"/file\", (req, res) => {\\n  fs.createReadStream(\"big.txt\").pipe(res);\\n});",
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
    "question": "What does req.ip return?\\napp.set(\"trust proxy\", 1);\\napp.get(\"/ip\", (req, res) => res.send(req.ip));\\n// X-Forwarded-For: 203.0.113.9",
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
    "question": "What is req.protocol?\\napp.set(\"trust proxy\", true);\\napp.get(\"/p\", (req, res) => res.send(req.protocol));\\n// X-Forwarded-Proto: https",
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
    "question": "Which command runs four Express instances?\\n// app.js exports the Express app\\npm2 start app.js -i 4",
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
    "question": "What does this handler do?\\nconst server = app.listen(3000);\\nprocess.on(\"SIGTERM\", () => server.close());",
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
    "question": "Which change reports draining during shutdown?\\nlet ready = true;\\napp.get(\"/health\", (req, res) =>\\n  res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));",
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
    "question": "Which files does the generator create?\\n// express myapp\\n// cd myapp && npm install",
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
    "question": "Which command uses EJS templates?\\nexpress --view=ejs myapp",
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
    "question": "Which line issues the request?\\nconst request = require(\"supertest\");\\nrequest(app).get(\"/\").expect(200, done);",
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
    "question": "What does this assertion check?\\nrequest(app).post(\"/echo\").send({ a: 1 })\\n  .expect(200)\\n  .expect({ a: 1 }, done);",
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
    "question": "How should this app be started in production?\\n// app.js reads process.env.PORT\\napp.listen(process.env.PORT || 3000);",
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
    "question": "What does this setting provide behind Nginx?\\napp.set(\"trust proxy\", 1);\\napp.listen(3000);",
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
    "question": "Which format gives Apache-style logs?\\napp.use(morgan(\"combined\"));",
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
    "question": "Where does morgan write by default?\\napp.use(morgan(\"tiny\"));",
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
    "question": "What does this middleware do?\\napp.use(compression());\\napp.get(\"/data\", (req, res) => res.json(bigObject));",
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
    "question": "Which line caches compiled templates?\\napp.set(\"view engine\", \"pug\");\\napp.set(\"view cache\", true);",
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
    "question": "Which import types the handler below?\\nimport { Request, Response } from \"express\";\\napp.get(\"/\", (req: Request, res: Response) => {\\n  res.send(\"ok\");\\n});",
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
    "question": "What is logged for GET /a?\\napp.use((req, res, next) => { console.log(\"one\"); next(); });\\napp.get(\"/a\", (req, res) => { console.log(\"two\"); res.send(\"ok\"); });",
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
    "question": "Which handler catches the error?\\napp.get(\"/bad\", (req, res, next) => next(new Error(\"bad\")));\\napp.use((err, req, res, next) => res.status(400).send(err.message));",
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
    "question": "What does GET /api/users return?\\nconst router = express.Router();\\nrouter.get(\"/users\", (req, res) => res.json([]));\\napp.use(\"/api\", router);",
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
    "question": "What is sent for GET /users/42?\\napp.get(\"/users/:id\", (req, res) => res.send(req.params.id));",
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
    "question": "What is sent for GET /search?q=node?\\napp.get(\"/search\", (req, res) => res.send(req.query.q));",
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
    "question": "What does req.body contain for a JSON post?\\napp.use(express.json());\\napp.post(\"/echo\", (req, res) => res.json(req.body));\\n// body: { \"x\": 1 }",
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
    "question": "Which middleware parses HTML form posts?\\napp.use(express.urlencoded({ extended: true }));",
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
    "question": "Which option accepts one uploaded file named avatar?\\nconst upload = multer({ dest: \"uploads/\" });\\napp.post(\"/upload\", upload.single(\"avatar\"), (req, res) => res.send(\"ok\"));",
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
    "question": "What does this middleware add to the request?\\napp.use(session({ secret: \"s\", resave: false,\\n  saveUninitialized: false }));",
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
    "question": "Which header is added by default?\\napp.use(cors());",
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
    "question": "Which header can helmet set?\\napp.use(helmet());",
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
    "question": "What is served for GET /style.css?\\napp.use(express.static(\"public\"));",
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
    "question": "Which engine renders the view?\\napp.set(\"view engine\", \"pug\");\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "Which cookie cannot be read by client JavaScript?\\nres.cookie(\"sid\", \"abc\", { httpOnly: true });",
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
    "question": "What does this limit?\\napp.use(rateLimit({ windowMs: 60000, max: 5 }));",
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
    "question": "What status does this route send on failure?\\napp.post(\"/login\", (req, res) => {\\n  if (!valid(req.body)) return res.status(401).send(\"no\");\\n  res.send(\"yes\");\\n});",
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
    "question": "What does passport.use register?\\npassport.use(new LocalStrategy(verify));",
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
    "question": "Which export does a custom engine provide?\\n// my-engine.js\\nexports.__express = function (path, options, cb) {\\n  cb(null, \"<h1>ok</h1>\");\\n};",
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
    "question": "Which variable is visible in the template?\\napp.locals.site = \"Example\";\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "What is sent for GET /a/b?\\napp.get(\"/a/b\", (req, res) => res.send(req.path));",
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
    "question": "What does this line define?\\napp.set(\"port\", process.env.PORT || 3000);",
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
    "question": "What status is sent?\\napp.get(\"/missing\", (req, res) => res.status(404).send(\"gone\"));",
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
    "question": "What is sent for GET /err?\\napp.get(\"/err\", (req, res, next) => next(\"oops\"));\\napp.use((err, req, res, next) => res.status(500).send(String(err)));",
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
    "question": "Which header is removed?\\napp.disable(\"x-powered-by\");",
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
    "question": "What does this endpoint provide?\\napp.get(\"/healthz\", (req, res) => res.status(200).send(\"ok\"));",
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
  }
];
