// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Que renvoie l'appel à express() ?",
    "options": [
      "Une fonction d'application avec des méthodes de routage et de middleware",
      "Un serveur HTTP en écoute",
      "Un Router déjà monté sur /api",
      "Un middleware d'analyse du corps JSON"
    ],
    "correctIndex": 0,
    "explanation": "La fabrique express() crée une application Express, qui est une fonction exposant aussi des méthodes telles que get, use, set et listen.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Que fait app.listen(3000) ?",
    "options": [
      "Crée une nouvelle instance de Router",
      "Définit uniquement le paramètre de port de l'application",
      "Se lie au port 3000 et écoute dessus, en renvoyant le serveur HTTP",
      "Ferme immédiatement le serveur"
    ],
    "correctIndex": 2,
    "explanation": "app.listen lie l'application à un port et renvoie une instance http.Server utilisable pour une configuration ou un arrêt ultérieur.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Quelle méthode définit un paramètre d'application tel que l'environnement ?",
    "options": [
      "app.enable()",
      "app.locals()",
      "app.param()",
      "app.set()"
    ],
    "correctIndex": 3,
    "explanation": "app.set(name, value) assigne un paramètre d'application ; app.enable et app.disable sont des raccourcis pour les paramètres booléens.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "À quoi sert app.locals ?",
    "options": [
      "À enregistrer un middleware de gestion d'erreurs",
      "À stocker des variables locales persistantes, disponibles dans toute l'application et dans les vues",
      "À analyser les corps de requête",
      "À configurer la mise en cache des fichiers statiques"
    ],
    "correctIndex": 1,
    "explanation": "Les propriétés assignées à app.locals persistent pendant toute la vie de l'application et sont fusionnées dans res.locals, ce qui les rend disponibles dans les templates.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "locals"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Quel est l'effet de app.disable(\"x-powered-by\") ?",
    "options": [
      "Il désactive tous les middlewares",
      "Il désactive le routage",
      "Il supprime l'en-tête de réponse X-Powered-By",
      "Il désactive l'analyse des cookies"
    ],
    "correctIndex": 2,
    "explanation": "Express envoie un en-tête X-Powered-By par défaut ; désactiver le paramètre x-powered-by le supprime des réponses.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "security"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Pour une sous-application Express montée avec app.use(\"/admin\", admin), que contient admin.mountpath ?",
    "options": [
      "L'URL complète de la requête",
      "Le chemin ou les chemins où la sous-application est montée",
      "Toujours le chemin racine /",
      "Le numéro de port"
    ],
    "correctIndex": 1,
    "explanation": "app.mountpath contient le chemin ou les chemins de montage d'une sous-application, tandis que req.baseUrl expose le chemin correspondant sur la requête.",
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
    "question": "Quelle est la signature d'une fonction middleware Express normale ?",
    "options": [
      "(req, res, next)",
      "(err, req, res, next)",
      "(req, res)",
      "(app, req, res)"
    ],
    "correctIndex": 0,
    "explanation": "Un middleware ordinaire reçoit la requête, la réponse et next ; une fonction à quatre arguments est reconnue spécifiquement comme middleware de gestion d'erreurs.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Que fait l'appel à next() dans un middleware ?",
    "options": [
      "Il termine immédiatement la réponse",
      "Il redémarre l'application",
      "Il lève une erreur",
      "Il passe le contrôle au middleware ou à la route correspondant(e) suivant(e)"
    ],
    "correctIndex": 3,
    "explanation": "next() poursuit la chaîne de middlewares ; passer une erreur à next ignore au contraire les middlewares hors gestion d'erreurs restants et entre dans la gestion d'erreurs.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Dans quel ordre les fonctions middleware Express sont-elles exécutées ?",
    "options": [
      "Par ordre alphabétique de nom",
      "Dans l'ordre inverse d'enregistrement",
      "Aléatoirement pour chaque requête",
      "Dans l'ordre où elles sont enregistrées"
    ],
    "correctIndex": 3,
    "explanation": "Les middlewares sont exécutés séquentiellement dans l'ordre d'enregistrement, si bien que leur placement avant ou après les routes détermine si un gestionnaire s'exécute.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Quelles requêtes app.use(\"/api\", fn) correspond-il ?",
    "options": [
      "Toutes les méthodes HTTP dont le chemin commence par /api",
      "Uniquement GET /api",
      "Uniquement les requêtes avec un corps JSON",
      "Uniquement les réponses d'erreur"
    ],
    "correctIndex": 0,
    "explanation": "app.use avec un chemin correspond à toutes les méthodes HTTP et à tout chemin portant ce préfixe, le chemin de montage étant retiré de req.url dans le callback.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Comment Express identifie-t-il un middleware de gestion d'erreurs ?",
    "options": [
      "Par un nom commençant par error",
      "Par une fonction à quatre paramètres (err, req, res, next)",
      "Par son enregistrement avec app.error()",
      "Par le code de statut HTTP qu'il renvoie"
    ],
    "correctIndex": 1,
    "explanation": "Express distingue le middleware d'erreur par son arité : la fonction doit déclarer quatre paramètres même si next n'est pas utilisé.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Lequel de ces éléments est un middleware intégré à Express ?",
    "options": [
      "morgan()",
      "helmet()",
      "express.json()",
      "multer()"
    ],
    "correctIndex": 2,
    "explanation": "express.json, express.urlencoded, express.static et express.Router sont intégrés ; morgan, helmet et multer sont des paquets séparés.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "body-parsers"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Quelle méthode enregistre un gestionnaire pour les requêtes GET sur un chemin ?",
    "options": [
      "app.post()",
      "app.get()",
      "app.use()",
      "app.all()"
    ],
    "correctIndex": 1,
    "explanation": "app.get associe les requêtes GET sur le chemin donné à une ou plusieurs fonctions gestionnaires.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Que fait app.all(\"/secret\", fn) ?",
    "options": [
      "Il correspond uniquement aux requêtes agrégées ALL",
      "Il correspond uniquement aux utilisateurs authentifiés",
      "Il enregistre un gestionnaire de repli 404",
      "Il correspond à toutes les méthodes HTTP sur /secret"
    ],
    "correctIndex": 3,
    "explanation": "app.all applique un gestionnaire à tous les verbes HTTP pour un chemin, ce qui est utile pour des gardes ou des middlewares partagés sur une route.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Que fournit app.route(\"/book\") ?",
    "options": [
      "Une nouvelle sous-application",
      "Un répertoire de fichiers statiques",
      "Un objet de route chaînable pour plusieurs méthodes sur un même chemin",
      "Une fabrique de gestionnaires d'erreurs"
    ],
    "correctIndex": 2,
    "explanation": "app.route renvoie une instance de route unique prenant en charge des méthodes chaînées telles que .get() et .post(), ce qui réduit les déclarations de chemin dupliquées.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "En quoi un chemin de route déclaré avec app.get diffère-t-il d'un préfixe déclaré avec app.use ?",
    "options": [
      "Un chemin de route doit correspondre au chemin entier, tandis que app.use correspond à un préfixe de segment initial",
      "Ils se comportent de manière identique",
      "app.use ne gère que POST",
      "app.get ne gère que les erreurs"
    ],
    "correctIndex": 0,
    "explanation": "Les chemins de route sont comparés au chemin complet, alors que app.use traite le chemin comme un préfixe de montage et le retire de req.url.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "mounting"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Dans Express 5, comment une route générique (wildcard) doit-elle être écrite ?",
    "options": [
      "app.get(\"*\", fn)",
      "app.get(\"**\", fn)",
      "app.get(\"/*splat\", fn)",
      "app.get(\"\", fn)"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 utilise path-to-regexp v8, où les wildcards doivent être nommés, par exemple /*splat ou /{*splat} ; la forme * nue n'est plus valide.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Que contient req.params dans un gestionnaire de route ?",
    "options": [
      "Les valeurs de la chaîne de requête (query string)",
      "Les paramètres de route nommés capturés depuis le chemin",
      "Les en-têtes de la requête",
      "Les cookies analysés"
    ],
    "correctIndex": 1,
    "explanation": "req.params est un objet dont les clés sont les segments nommés tels que :id déclarés dans le chemin de la route correspondante.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Quand un callback app.param(\"id\", fn) s'exécute-t-il ?",
    "options": [
      "Uniquement quand aucune route ne correspond",
      "Uniquement une fois, au démarrage de l'application",
      "Après l'envoi de la réponse",
      "Avant un gestionnaire de route pour un chemin contenant :id, à chaque fois que le paramètre est présent"
    ],
    "correctIndex": 3,
    "explanation": "Le callback param s'exécute dès qu'une route correspond à un chemin contenant ce paramètre, avant les gestionnaires de la route, permettant de valider ou de charger des données.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Que devient une valeur capturée dans req.params lorsque l'URL contient un encodage en pourcentage ?",
    "options": [
      "Elle est décodée automatiquement",
      "Elle reste encodée en pourcentage",
      "Elle est convertie en nombre",
      "Elle est ignorée"
    ],
    "correctIndex": 0,
    "explanation": "Express décode automatiquement les paramètres de chemin, si bien qu'un segment tel que a%20b est disponible sous forme de la chaîne a b dans req.params.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Quelle propriété donne la chaîne de requête (query string) analysée d'une requête ?",
    "options": [
      "req.query",
      "req.params",
      "req.body",
      "req.headers"
    ],
    "correctIndex": 0,
    "explanation": "req.query contient les paramètres analysés de la chaîne de requête ; Express l'analyse à l'aide de l'analyseur de requête configuré.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Dans Express 5, qu'est-ce qui est vrai au sujet de req.query ?",
    "options": [
      "C'est une propriété inscriptible qui peut être remplacée",
      "Elle n'existe que pour les requêtes POST",
      "C'est un getter et les affectations dessus sont ignorées ou lèvent une erreur en mode strict",
      "Elle renvoie toujours un tableau"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 définit req.query comme un getter, si bien que les valeurs sont analysées à l'accès et que le code doit y lire plutôt qu'y affecter des valeurs.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Qu'est-ce qui remplit req.body dans une application Express ?",
    "options": [
      "Le chemin de la route",
      "La chaîne de requête (query string)",
      "L'objet de réponse",
      "Un middleware d'analyse du corps tel que express.json()"
    ],
    "correctIndex": 3,
    "explanation": "Express n'analyse pas les corps par défaut ; des middlewares tels que express.json et express.urlencoded lisent le flux et remplissent req.body.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "body-parsers"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Comment les clés sont-elles stockées dans req.headers ?",
    "options": [
      "Dans la casse mixte d'origine, telle qu'envoyée par le client",
      "En minuscules",
      "En majuscules",
      "Sous forme de tableau de lignes d'en-tête brutes"
    ],
    "correctIndex": 1,
    "explanation": "Express expose les en-têtes de requête sous forme d'objet à clés en minuscules, tandis que req.get permet de les rechercher sans tenir compte de la casse.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Quelle méthode de requête lit un en-tête sans tenir compte de la casse ?",
    "options": [
      "req.header() uniquement",
      "req.headers.get()",
      "req.get()",
      "req.readHeader()"
    ],
    "correctIndex": 2,
    "explanation": "req.get(field), également disponible sous le nom req.header(field), renvoie l'en-tête nommé quelle que soit la casse des lettres.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Dans un routeur monté sur /admin, que renvoie req.path pour GET /admin/users ?",
    "options": [
      "/admin/users",
      "/users",
      "admin/users",
      "L'URL absolue complète"
    ],
    "correctIndex": 1,
    "explanation": "req.path reflète le req.url tronqué à l'intérieur du gestionnaire monté, tandis que req.originalUrl conserve la valeur d'origine /admin/users.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Quelle propriété de la requête contient le chemin de montage d'un middleware ou d'un routeur ?",
    "options": [
      "req.baseUrl",
      "req.path",
      "req.originalUrl",
      "req.route"
    ],
    "correctIndex": 0,
    "explanation": "req.baseUrl est le chemin sur lequel un routeur ou un middleware a été monté, le chemin de la route correspondante étant retiré de req.url.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Qu'est-ce qui est requis pour que req.ip reflète une adresse client provenant d'un en-tête X-Forwarded-For ?",
    "options": [
      "Rien, il est toujours utilisé",
      "L'ajout d'un analyseur de cookies",
      "La définition des espaces JSON",
      "L'activation du paramètre trust proxy"
    ],
    "correctIndex": 3,
    "explanation": "Express ne fait confiance aux en-têtes de proxy que lorsque le paramètre trust proxy est configuré ; sinon, req.ip est l'adresse directe du socket.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Quel Content-Type res.send(\"hello\") définit-il par défaut ?",
    "options": [
      "application/json",
      "text/plain",
      "application/octet-stream",
      "text/html"
    ],
    "correctIndex": 3,
    "explanation": "Lorsqu'on lui passe une chaîne, res.send utilise par défaut text/html ; passer un Buffer ou un objet conduit à d'autres types de contenu.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Que fait res.json({ ok: true }) ?",
    "options": [
      "Il envoie une chaîne JSON avec le type de contenu application/json",
      "Il redirige vers /ok",
      "Il définit un cookie JSON",
      "Il analyse le corps de la requête comme du JSON"
    ],
    "correctIndex": 0,
    "explanation": "res.json sérialise la valeur avec JSON.stringify et définit l'en-tête Content-Type à application/json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Quelle méthode de réponse définit le code de statut HTTP avant l'envoi ?",
    "options": [
      "res.code()",
      "res.status()",
      "res.httpStatus()",
      "res.header()"
    ],
    "correctIndex": 1,
    "explanation": "res.status(code) définit le code de statut et renvoie l'objet de réponse, ce qui permet des chaînes telles que res.status(404).send().",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Quel code de statut res.redirect(\"/login\") utilise-t-il par défaut ?",
    "options": [
      "200",
      "301",
      "302",
      "404"
    ],
    "correctIndex": 2,
    "explanation": "res.redirect utilise par défaut 302 Found ; un autre statut peut être fourni comme premier argument.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Quelle exigence de chemin s'applique à res.sendFile() ?",
    "options": [
      "Il doit s'agir d'un chemin d'URL",
      "Il doit s'agir d'un chemin absolu, sauf si l'option root est définie",
      "Il doit se terminer par .html",
      "Il doit se trouver dans public/"
    ],
    "correctIndex": 1,
    "explanation": "res.sendFile exige un chemin absolu ou l'option root pour résoudre un chemin relatif, et il transmet le fichier au client en flux.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Que fait res.type(\"json\") ?",
    "options": [
      "Il analyse du JSON depuis la requête",
      "Il envoie une réponse JSONP",
      "Il modifie le statut de la réponse",
      "Il définit Content-Type à application/json"
    ],
    "correctIndex": 3,
    "explanation": "res.type définit l'en-tête Content-Type à partir d'un type MIME ou d'une extension, si bien que json correspond à application/json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Que fait res.end() ?",
    "options": [
      "Il ferme le serveur HTTP",
      "Il termine la chaîne de middlewares avec une erreur",
      "Il termine le processus de réponse, éventuellement avec un petit corps",
      "Il vide uniquement les en-têtes de la requête"
    ],
    "correctIndex": 2,
    "explanation": "res.end est la méthode de réponse Node de bas niveau utilisée pour terminer la réponse ; la plupart des gestionnaires préfèrent res.send ou res.json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Que crée express.Router() ?",
    "options": [
      "Une mini-application avec ses propres middlewares et routes",
      "Un serveur HTTP autonome",
      "Un analyseur de corps",
      "Un moteur de templates"
    ],
    "correctIndex": 0,
    "explanation": "Un Router est une pile isolée de middlewares et de routes qui peut être montée dans une application ou un autre routeur.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Comment un chemin passé à router.use est-il interprété ?",
    "options": [
      "Comme une route complète qui doit correspondre à l'URL entière",
      "Comme une expression régulière uniquement",
      "Comme un préfixe de montage relatif à l'endroit où le routeur est monté",
      "Comme un filtre d'en-tête de réponse"
    ],
    "correctIndex": 2,
    "explanation": "Les chemins de router.use sont relatifs au point de montage du routeur et agissent comme des préfixes pour toutes les méthodes.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Pourquoi créer un routeur avec express.Router({ mergeParams: true }) ?",
    "options": [
      "Pour désactiver les middlewares dans le routeur enfant",
      "Pour partager les paramètres du routeur parent avec le routeur enfant",
      "Pour fusionner plusieurs corps de requête",
      "Pour activer CORS automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Par défaut, un routeur imbriqué ne peut pas voir les paramètres de son parent ; mergeParams copie ces valeurs dans le req.params de l'enfant.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Sur quoi router.param(\"id\", fn) a-t-il un effet ?",
    "options": [
      "Sur toutes les applications du processus",
      "Uniquement sur les requêtes de fichiers statiques",
      "Uniquement sur les réponses d'erreur",
      "Uniquement sur les routes définies sur ce routeur contenant :id"
    ],
    "correctIndex": 3,
    "explanation": "Les callbacks param sont limités au routeur sur lequel ils sont enregistrés, contrairement à app.param qui s'applique à toute l'application.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Que permet app.use(\"/api\", router) ?",
    "options": [
      "Il monte le routeur de sorte que ses routes sont accessibles sous /api",
      "Il supprime le routeur",
      "Il convertit le routeur en un middleware ne gérant que les erreurs",
      "Il envoie toutes les requêtes vers /api"
    ],
    "correctIndex": 0,
    "explanation": "Le montage d'un routeur sur /api rend ses chemins relatifs à ce préfixe et définit req.baseUrl à /api à l'intérieur du routeur.",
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
    "question": "Que se passe-t-il lorsqu'un gestionnaire appelle next(new Error(\"boom\")) ?",
    "options": [
      "Express passe au middleware de gestion d'erreurs",
      "Le middleware ordinaire suivant s'exécute",
      "La requête est réessayée",
      "Le serveur plante"
    ],
    "correctIndex": 0,
    "explanation": "Passer à next toute valeur autre que \"route\" met la pile en mode erreur et recherche un middleware d'erreur à quatre arguments.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Où le middleware de gestion d'erreurs doit-il être enregistré ?",
    "options": [
      "Avant toutes les routes",
      "Uniquement à l'intérieur de la première route",
      "Après toutes les routes et les autres middlewares",
      "Dans une application Express séparée"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware d'erreur doit être placé après les routes qu'il protège, sinon les erreurs de ces routes ne peuvent pas l'atteindre.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Comment Express 5 traite-t-il un gestionnaire async qui rejette ?",
    "options": [
      "Il ignore le rejet",
      "Il envoie toujours une réponse 200",
      "Il exige par conception un try/catch dans chaque gestionnaire",
      "Il transmet automatiquement le rejet à la chaîne de gestion d'erreurs"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 détecte les promesses rejetées renvoyées par les gestionnaires et passe l'erreur à next, si bien qu'un try/catch explicite n'est plus requis.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Qu'envoie le gestionnaire d'erreurs intégré d'Express lorsqu'aucun middleware d'erreur personnalisé ne traite une erreur ?",
    "options": [
      "Une page 404",
      "Une réponse 500, avec une trace de pile uniquement en développement",
      "Une réponse 200 vide",
      "Une redirection vers /error"
    ],
    "correctIndex": 1,
    "explanation": "Le gestionnaire final par défaut utilise le statut 500 et écrit la pile en mode développement tout en la masquant en production.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Quel statut Express produit-il lorsqu'aucune route ne répond à une requête et qu'il n'existe aucun gestionnaire générique ?",
    "options": [
      "200",
      "302",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Le gestionnaire final répond avec 404 Not Found lorsqu'aucun middleware ni aucune route n'a envoyé de réponse.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Que fait app.use(express.static(\"public\")) ?",
    "options": [
      "Il analyse les corps JSON",
      "Il sert les fichiers du répertoire public",
      "Il rend les templates de public",
      "Il définit le port à public"
    ],
    "correctIndex": 1,
    "explanation": "express.static sert les ressources statiques du répertoire nommé et permet à des requêtes telles que /style.css de correspondre à des fichiers sur disque.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Quel est le comportement par défaut d'express.static pour une requête vers un répertoire ?",
    "options": [
      "Il tente de servir l'index.html du répertoire lorsque l'option index est activée",
      "Il renvoie toujours 403",
      "Il transmet un listing du répertoire",
      "Il redirige vers la racine de l'application"
    ],
    "correctIndex": 0,
    "explanation": "Par défaut, l'option index vaut index.html, si bien que les requêtes vers un répertoire tentent de servir ce fichier ; elle peut être désactivée ou modifiée via les options.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Quel Content-Type express.json() analyse-t-il par défaut ?",
    "options": [
      "text/plain",
      "multipart/form-data",
      "application/x-www-form-urlencoded",
      "application/json"
    ],
    "correctIndex": 3,
    "explanation": "express.json n'analyse que les corps dont le Content-Type correspond à application/json ; les autres types sont laissés à d'autres analyseurs ou req.body reste undefined.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Que contrôle le paramètre d'application json spaces ?",
    "options": [
      "Le nombre de réessais d'analyse JSON",
      "La taille maximale du corps",
      "Le code de statut de la réponse JSON",
      "L'indentation du JSON produit par res.json"
    ],
    "correctIndex": 3,
    "explanation": "Lorsqu'il vaut un nombre, json spaces formate les réponses JSON en indentant les valeurs imbriquées avec ce nombre d'espaces.",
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
    "question": "Quelle est la différence entre extended true et false pour express.urlencoded ?",
    "options": [
      "Extended true utilise qs et prend en charge les objets imbriqués ; false utilise la bibliothèque querystring et des valeurs plates",
      "Il n'y a aucune différence",
      "False désactive entièrement l'analyse du corps",
      "True n'accepte que les charges JSON"
    ],
    "correctIndex": 0,
    "explanation": "L'option extended sélectionne la bibliothèque qs pour une syntaxe riche d'objets imbriqués, tandis que false utilise l'analyse querystring de Node avec des valeurs de chaînes simples.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Que fait ce code ?\n\n```\nconst express = require(\"express\");\nconst app = express();\napp.listen(3000);\n```",
    "options": [
      "Il crée un serveur mais ne le démarre pas",
      "Il démarre un serveur HTTP en écoute sur le port 3000",
      "Il monte un routeur sur /3000",
      "Il envoie une réponse à chaque requête"
    ],
    "correctIndex": 1,
    "explanation": "app.listen crée et renvoie un http.Server lié au port 3000, prêt à traiter les requêtes entrantes.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Quel en-tête manque dans les réponses avec cette configuration ?\n\n```\nconst app = express();\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "La désactivation du paramètre x-powered-by supprime l'en-tête X-Powered-By qu'Express ajoute normalement.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "security"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Que renvoie req.ip pour une requête avec X-Forwarded-For lorsque ceci est défini ?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "Toujours l'adresse directe du socket",
      "L'adresse client provenant de l'en-tête du proxy de confiance",
      "Une chaîne vide",
      "Le port du serveur"
    ],
    "correctIndex": 1,
    "explanation": "Faire confiance à un saut de proxy fait lire X-Forwarded-For à Express et rapporter l'adresse client transmise dans req.ip.",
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
    "question": "Quel gestionnaire répond à GET /user ?\n\n```\napp.get(\"/user\", (req, res) => res.send(\"get\"));\napp.post(\"/user\", (req, res) => res.send(\"post\"));\n```",
    "options": [
      "Le gestionnaire post",
      "Les deux gestionnaires dans l'ordre",
      "Aucun, une réponse 404 est envoyée",
      "Le gestionnaire get"
    ],
    "correctIndex": 3,
    "explanation": "La méthode de la requête sélectionne la route correspondante, si bien que GET atteint le gestionnaire app.get et que le corps vaut \"get\".",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Quelle est la réponse à DELETE /secret ?\n\n```\napp.all(\"/secret\", (req, res) => {\n  res.send(\"locked\");\n});\n```",
    "options": [
      "404 Not Found",
      "405 Method Not Allowed",
      "200 avec le corps locked",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "app.all correspond à toutes les méthodes HTTP sur le chemin, si bien que DELETE est traitée et reçoit le corps locked avec le statut 200.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Que reçoit GET /book ?\n\n```\napp.route(\"/book\")\n  .get((req, res) => res.send(\"read\"))\n  .post((req, res) => res.send(\"write\"));\n```",
    "options": [
      "read",
      "write",
      "404",
      "Une réponse vide"
    ],
    "correctIndex": 0,
    "explanation": "app.route chaîne les gestionnaires pour le même chemin ; la requête GET est servie par le gestionnaire .get avec le corps read.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Qu'est-ce que req.params.splat pour GET /a/b/c ?\n\n```\napp.get(\"/a/*splat\", (req, res) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "b",
      "undefined",
      "b/c",
      "a/b/c"
    ],
    "correctIndex": 2,
    "explanation": "Un wildcard nommé d'Express 5 capture les segments de chemin restants, si bien que splat vaut b/c pour /a/b/c.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Avec quoi GET /user/42 répond-il ?\n\n```\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id);\n});\n```",
    "options": [
      "undefined",
      "42",
      "/user/42",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le segment :id capture 42 sous forme de chaîne dans req.params, et res.send écrit cette valeur dans la réponse.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Avec quoi GET /u/7 répond-il ?\n\n```\napp.param(\"id\", (req, res, next, val) => {\n  req.num = Number(val);\n  next();\n});\napp.get(\"/u/:id\", (req, res) => res.json(req.num));\n```",
    "options": [
      "\"7\"",
      "null",
      "NaN",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Le callback param s'exécute avant le gestionnaire de route et stocke le nombre 7, que res.json sérialise comme un nombre JSON.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Qu'est-ce que req.params.id pour GET /f/a%20b ?\n\n```\napp.get(\"/f/:id\", (req, res) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "a b",
      "a%20b",
      "a+b",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Express décode les paramètres de chemin, si bien que l'espace encodé en pourcentage devient un espace littéral dans la valeur capturée.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Qu'est-ce qui est encodé en JSON dans la réponse à GET /s?tag=js&tag=node ?\n\n```\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});\n```",
    "options": [
      "[\"js\", \"node\"]",
      "\"js\"",
      "\"js,node\"",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les clés de requête répétées sont analysées en tableau, si bien que tag vaut [\"js\", \"node\"] et que res.json envoie ce tableau.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour GET /q?page=2 ?\n\n```\napp.get(\"/q\", (req, res) => {\n  res.send(typeof req.query.page);\n});\n```",
    "options": [
      "number",
      "object",
      "string",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs de la chaîne de requête sont des chaînes, sauf si un analyseur personnalisé les convertit, si bien que typeof req.query.page vaut string.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Quel est le corps de la réponse pour GET /h avec l'en-tête X-Token: abc ?\n\n```\napp.get(\"/h\", (req, res) => {\n  res.send(req.get(\"x-token\"));\n});\n```",
    "options": [
      "undefined",
      "x-token",
      "L'objet d'en-têtes complet",
      "abc"
    ],
    "correctIndex": 3,
    "explanation": "req.get ne tient pas compte de la casse, si bien que la recherche en minuscules trouve toujours la valeur abc de l'en-tête X-Token.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Qu'affiche res.send pour GET /admin/users ?\n\n```\nconst r = express.Router();\nr.get(\"/users\", (req, res) => res.send(req.originalUrl));\napp.use(\"/admin\", r);\n```",
    "options": [
      "/users",
      "/admin/users",
      "admin",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "req.originalUrl préserve l'URL complète avant que le chemin de montage du routeur ne soit retiré de req.url.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "router"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Qu'est-ce que req.path pour GET /p?x=1 ?\n\n```\napp.get(\"/p\", (req, res) => {\n  res.send(req.path);\n});\n```",
    "options": [
      "/p?x=1",
      "?x=1",
      "/p",
      "x=1"
    ],
    "correctIndex": 2,
    "explanation": "req.path ne contient que le composant de chemin de l'URL et exclut la chaîne de requête (query string).",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Que reçoit ce point de terminaison pour une requête avec Cookie: theme=dark ?\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});\n```",
    "options": [
      "{}",
      "{\"theme\":\"dark\"}",
      "undefined",
      "\"theme=dark\""
    ],
    "correctIndex": 1,
    "explanation": "cookie-parser analyse l'en-tête Cookie et remplit req.cookies avec la clé theme définie à dark.",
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
    "question": "Quel statut et quel corps cela envoie-t-il ?\n\n```\napp.post(\"/item\", (req, res) => {\n  res.status(201).json({ ok: true });\n});\n```",
    "options": [
      "201 avec {\"ok\":true}",
      "200 avec {\"ok\":true}",
      "404 avec un corps vide",
      "201 avec le texte ok"
    ],
    "correctIndex": 0,
    "explanation": "res.status définit 201 et res.json sérialise l'objet en JSON avec le type de contenu application/json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Que reçoit GET /old ?\n\n```\napp.get(\"/old\", (req, res) => {\n  res.redirect(301, \"/new\");\n});\n```",
    "options": [
      "302 avec Location /new",
      "301 avec uniquement le corps /new",
      "404",
      "301 avec Location /new"
    ],
    "correctIndex": 3,
    "explanation": "Fournir 301 comme premier argument remplace le 302 par défaut, et Location est défini à /new.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Quel type de contenu est envoyé ici ?\n\n```\napp.get(\"/html\", (req, res) => {\n  res.type(\"html\").send(\"<b>hi</b>\");\n});\n```",
    "options": [
      "text/plain",
      "application/json",
      "application/xml",
      "text/html"
    ],
    "correctIndex": 3,
    "explanation": "res.type(\"html\") définit Content-Type à text/html avant l'envoi du corps chaîne.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Pourquoi ce gestionnaire échoue-t-il ?\n\n```\napp.get(\"/file\", (req, res) => {\n  res.sendFile(\"report.pdf\");\n});\n```",
    "options": [
      "Un chemin absolu ou une option root est requis",
      "sendFile n'accepte que des URL",
      "sendFile ne peut pas servir de PDF",
      "La méthode de la route doit être post"
    ],
    "correctIndex": 0,
    "explanation": "sendFile exige un chemin absolu, ou une option root par rapport à laquelle un chemin relatif est résolu.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Que reçoit le client ?\n\n```\napp.get(\"/head\", (req, res) => {\n  res.set(\"X-A\", \"1\");\n  res.end();\n});\n```",
    "options": [
      "Le corps \"X-A: 1\"",
      "L'en-tête X-A: 1 avec un corps vide",
      "Une réponse 404",
      "Un objet JSON"
    ],
    "correctIndex": 1,
    "explanation": "res.set écrit l'en-tête et res.end termine la réponse sans corps, laissant le statut 200.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé lorsque GET / est demandé ?\n\n```\napp.use((req, res, next) => {\n  console.log(\"before\");\n  next();\n});\napp.get(\"/\", (req, res) => {\n  console.log(\"route\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "route puis before",
      "uniquement route",
      "before puis route",
      "uniquement before"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware app.use est enregistré en premier, si bien qu'il journalise avant d'appeler next et de passer le contrôle à la route.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Quelle est la réponse à GET /x ?\n\n```\napp.use((req, res, next) => {\n  res.send(\"stop\");\n});\napp.get(\"/x\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "route",
      "stop",
      "stop puis route",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Le middleware envoie une réponse sans appeler next, si bien que la chaîne s'arrête et que la route n'est jamais atteinte.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Quelles requêtes exécutent la fonction ?\n\n```\napp.use(\"/api\", (req, res, next) => {\n  console.log(\"api\");\n  next();\n});\n```",
    "options": [
      "Uniquement GET /api",
      "Uniquement POST /api",
      "Uniquement les requêtes avec des corps JSON",
      "Toutes les méthodes sous les chemins commençant par /api"
    ],
    "correctIndex": 3,
    "explanation": "app.use avec un chemin correspond à toutes les méthodes et à tout préfixe de chemin, si bien que /api/users déclenche aussi le middleware.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Que se passe-t-il pour POST / avec le corps { bad json ?\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body));\n```",
    "options": [
      "req.body est la chaîne brute",
      "Une réponse 200 vide",
      "Une réponse 400 via un gestionnaire d'erreurs ou le gestionnaire par défaut",
      "Le serveur redémarre"
    ],
    "correctIndex": 2,
    "explanation": "express.json rejette le JSON mal formé avec une SyntaxError portant le statut 400, laquelle est transmise à la chaîne de gestion d'erreurs.",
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
    "question": "Avec quoi GET /api/x répond-il ?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"ok\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "ok",
      "404",
      "Cannot GET /x",
      "Une redirection vers /api"
    ],
    "correctIndex": 0,
    "explanation": "Le chemin du routeur /x est relatif au point de montage /api, si bien que la route correspond à GET /api/x et envoie ok.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Quand le middleware de journalisation s'exécute-t-il ?\n\n```\nconst r = express.Router();\nr.use((req, res, next) => {\n  console.log(\"hit\");\n  next();\n});\nr.get(\"/a\", (req, res) => res.send(\"a\"));\napp.use(\"/r\", r);\n```",
    "options": [
      "Uniquement pour GET /r/a",
      "Uniquement pour les erreurs",
      "Pour toute requête sous /r, avant les gestionnaires de route",
      "Après l'envoi de la réponse"
    ],
    "correctIndex": 2,
    "explanation": "router.use sans chemin s'exécute pour toute requête entrant dans le routeur avant ses routes, quelle que soit la méthode HTTP.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Quelle clé req.params manque dans le gestionnaire enfant ?\n\n```\nconst r = express.Router();\nr.get(\"/:tab\", (req, res) => res.json(req.params));\napp.use(\"/u/:id\", r);\n```",
    "options": [
      "tab",
      "id",
      "Aucune",
      "Les deux"
    ],
    "correctIndex": 1,
    "explanation": "Sans mergeParams, le routeur enfant n'hérite pas de la valeur parent :id, si bien que seul tab apparaît dans req.params.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Que reçoit PUT /item ?\n\n```\nconst r = express.Router();\nr.route(\"/item\")\n  .get((req, res) => res.send(\"get\"))\n  .put((req, res) => res.send(\"put\"));\napp.use(r);\n```",
    "options": [
      "get",
      "404",
      "Une erreur",
      "put"
    ],
    "correctIndex": 3,
    "explanation": "La route chaînée enregistre des gestionnaires distincts par méthode, si bien que PUT est répondu par le gestionnaire put.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Quelle est la réponse à GET /boom ?\n\n```\napp.get(\"/boom\", () => {\n  throw new Error(\"x\");\n});\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});\n```",
    "options": [
      "500 avec le corps x",
      "404",
      "200 avec le corps x",
      "La trace de pile en production"
    ],
    "correctIndex": 0,
    "explanation": "L'erreur levée entre dans le middleware d'erreur à quatre arguments, qui envoie le statut 500 avec le message comme corps.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Comment Express 5 traite-t-il ce gestionnaire ?\n\n```\napp.get(\"/async\", async (req, res) => {\n  throw new Error(\"fail\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "Le rejet est transmis au middleware d'erreur",
      "Le rejet est ignoré et la requête reste en attente",
      "Il envoie automatiquement 200",
      "Il exige que next(err) soit écrit manuellement"
    ],
    "correctIndex": 0,
    "explanation": "Express 5 transmet les promesses rejetées des gestionnaires à la chaîne d'erreur, si bien que le middleware répond avec 500 et fail.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Quelle fonction s'exécute après next(err) ?\n\n```\napp.get(\"/a\", (req, res, next) => next(new Error(\"bad\")));\napp.use((req, res) => res.send(\"normal\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "Le gestionnaire app.use ordinaire",
      "Les deux",
      "Le gestionnaire d'erreur à quatre arguments",
      "Aucun des deux"
    ],
    "correctIndex": 2,
    "explanation": "next avec une erreur ignore le middleware ordinaire et entre dans le middleware d'erreur, qui répond avec 400 et bad.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Qu'est-ce qui est renvoyé pour GET /missing ?\n\n```\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\napp.use((req, res) => res.status(404).send(\"nope\"));\n```",
    "options": [
      "ok",
      "500",
      "Une redirection 302",
      "404 avec le corps nope"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware générique placé en dernier traite les chemins non correspondants et envoie explicitement une réponse 404.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Que renvoie GET /style.css ?\n\n```\napp.use(express.static(\"public\"));\n\n// public/style.css exists\n```",
    "options": [
      "404",
      "Le contenu de public/style.css",
      "Un objet JSON",
      "Le fichier index.html"
    ],
    "correctIndex": 1,
    "explanation": "express.static associe le chemin d'URL à un fichier du répertoire public et transmet ce fichier au client.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Qu'est-ce qui est servi pour GET / lorsque public/index.html existe ?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "404",
      "Un listing de répertoire",
      "public/index.html",
      "Une réponse 200 vide"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware statique utilise index.html comme index de répertoire par défaut, si bien que l'URL racine sert ce fichier.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Quelle directive Cache-Control est définie pour les fichiers statiques ?\n\n```\napp.use(express.static(\"public\", { maxAge: \"1d\" }));\n```",
    "options": [
      "no-cache",
      "max-age=86400",
      "max-age=1",
      "must-revalidate"
    ],
    "correctIndex": 1,
    "explanation": "L'option maxAge est convertie en secondes, si bien qu'un jour devient max-age=86400 dans l'en-tête Cache-Control.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Qu'est-ce que req.body.a pour un POST JSON avec le corps {\"a\":1} ?\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body.a));\n```",
    "options": [
      "1",
      "undefined",
      "\"1\"",
      "Une erreur"
    ],
    "correctIndex": 0,
    "explanation": "express.json analyse la charge application/json et place l'objet sur req.body, si bien que la propriété numérique a vaut 1.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Que se passe-t-il pour un POST avec Content-Type text/plain ?\n\n```\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body ?? null));\n```",
    "options": [
      "Le texte est analysé dans req.body",
      "Une erreur 400 est toujours envoyée",
      "Le texte est converti en JSON",
      "req.body n'est pas défini par ce middleware, si bien que null est envoyé"
    ],
    "correctIndex": 3,
    "explanation": "express.json ignore les requêtes dont le Content-Type ne correspond pas à application/json, laissant req.body non défini ici.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Qu'envoie GET /data ?\n\n```\napp.get(\"/data\", (req, res) => {\n  res.json({ a: 1 });\n});\n```",
    "options": [
      "Le texte a: 1 avec text/html",
      "Une réponse 200 vide",
      "Une erreur 500",
      "Le corps JSON {\"a\":1} avec application/json"
    ],
    "correctIndex": 3,
    "explanation": "res.json sérialise l'objet et définit le type de contenu application/json, produisant le corps {\"a\":1}.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "response"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Comment le corps de la réponse est-il formaté ?\n\n```\napp.set(\"json spaces\", 2);\napp.get(\"/x\", (req, res) => res.json({ a: 1 }));\n```",
    "options": [
      "Formaté avec une indentation de deux espaces",
      "Minifié {\"a\":1}",
      "Encodé en URL",
      "Une chaîne simple"
    ],
    "correctIndex": 0,
    "explanation": "Le paramètre json spaces est passé à JSON.stringify comme argument d'indentation, si bien que le JSON imbriqué est formaté.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "json",
      "app"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Qu'est-ce que req.body.a.b pour POST a[b]=c ?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/\", (req, res) => res.send(req.body.a.b));\n```",
    "options": [
      "undefined",
      "c",
      "a[b]",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Avec extended true, l'analyseur qs interprète la notation par crochets et crée l'objet imbriqué a avec la propriété b égale à c.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Quelle clé existe dans req.body pour POST a[b]=c ?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/\", (req, res) => res.json(Object.keys(req.body)));\n```",
    "options": [
      "a",
      "b",
      "a[b]",
      "Aucune clé"
    ],
    "correctIndex": 2,
    "explanation": "Avec extended false, l'analyseur querystring n'étend pas les crochets, si bien que la clé littérale a[b] contient la valeur c.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Quelle propriété contient le fichier téléversé ?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/up\", upload.single(\"avatar\"), (req, res) => {\n  res.json({ name: req.file.originalname });\n});\n```",
    "options": [
      "req.files[0]",
      "req.file",
      "req.body.avatar",
      "req.upload"
    ],
    "correctIndex": 1,
    "explanation": "multer single place l'unique fichier téléversé sur req.file, y compris originalname et le chemin stocké.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Qu'est-ce que req.files.length pour deux photos ?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/photos\", upload.array(\"photos\", 2), (req, res) => {\n  res.json(req.files.length);\n});\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "multer array collecte tous les fichiers envoyés sous le nom de champ donné dans req.files, si bien que deux téléversements donnent la longueur 2.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Qu'est-ce qui est requis pour que res.render trouve index ?\n\n```\napp.set(\"view engine\", \"ejs\");\napp.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Hi\" });\n});\n```",
    "options": [
      "Un analyseur de corps JSON",
      "Un middleware statique",
      "Un fichier index.ejs dans le répertoire views",
      "Un routeur nommé index"
    ],
    "correctIndex": 2,
    "explanation": "res.render résout le nom de la vue sous le répertoire views configuré à l'aide du moteur de templates sélectionné, ici views/index.ejs.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Où site est-il disponible dans le template ?\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.render(\"page\");\n});\n```",
    "options": [
      "Dans la vue rendue comme variable locale",
      "Uniquement dans req.params",
      "Uniquement dans l'en-tête de réponse",
      "Dans la chaîne de requête (query string)"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs de app.locals sont fusionnées dans res.locals et exposées aux templates rendus par res.render.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Quel en-tête cela ajoute-t-il aux réponses ?\n\n```\nconst cors = require(\"cors\");\napp.use(cors());\n```",
    "options": [
      "Content-Security-Policy",
      "X-Frame-Options",
      "Access-Control-Allow-Origin: *",
      "Cache-Control: no-store"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware cors avec ses options par défaut définit Access-Control-Allow-Origin à la valeur générique (*).",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Qu'ajoute ce middleware ?\n\n```\nconst helmet = require(\"helmet\");\napp.use(helmet());\n```",
    "options": [
      "La journalisation des requêtes",
      "Plusieurs en-têtes HTTP liés à la sécurité",
      "L'analyse du corps JSON",
      "Le stockage de session"
    ],
    "correctIndex": 1,
    "explanation": "Helmet définit plusieurs en-têtes de sécurité tels que X-Content-Type-Options et X-Frame-Options sur les réponses.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Que produit cette configuration pour chaque requête ?\n\n```\nconst morgan = require(\"morgan\");\napp.use(morgan(\"combined\"));\n```",
    "options": [
      "Un corps JSON combiné",
      "Une réponse 404 automatique",
      "Une réponse compressée",
      "Une ligne de journal d'accès formatée"
    ],
    "correctIndex": 3,
    "explanation": "morgan est un middleware de journalisation des requêtes HTTP, et le format prédéfini combined écrit une ligne de journal d'accès de style Apache.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Que fournit ce middleware de session ?\n\n```\nconst session = require(\"express-session\");\napp.use(session({ secret: \"key\", resave: false, saveUninitialized: false }));\napp.get(\"/\", (req, res) => {\n  res.send(typeof req.session);\n});\n```",
    "options": [
      "\"object\"",
      "\"undefined\"",
      "\"string\"",
      "Une erreur"
    ],
    "correctIndex": 0,
    "explanation": "express-session crée un objet de session sur req pour chaque requête, si bien que typeof req.session vaut object.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "middleware"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Où Express répertorie-t-il les middlewares communautaires tels qu'express-validator pour la validation des requêtes ?",
    "options": [
      "Uniquement dans le paquet principal d'Express 5",
      "Sur la page de ressources des middlewares d'Express",
      "Dans le code source de body-parser",
      "Dans l'objet app.locals"
    ],
    "correctIndex": 1,
    "explanation": "La page des middlewares d'Express recense des paquets tiers dont express-validator, qui ne fait pas partie du framework principal.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Dans express-validator, que crée body(\"email\").isEmail() ?",
    "options": [
      "Un middleware d'analyse de cookies",
      "Une route qui envoie un e-mail à l'utilisateur",
      "Un définisseur d'en-tête de réponse",
      "Une chaîne de validation qui vérifie le champ email sur le corps de la requête"
    ],
    "correctIndex": 3,
    "explanation": "body() crée une chaîne de validation ciblant un champ du corps, et isEmail() y ajoute un validateur que la chaîne exécute avant le gestionnaire de route.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Quelle fonction d'express-validator collecte les résultats de toutes les chaînes de validation pour une requête ?",
    "options": [
      "validationResult(req)",
      "req.validate()",
      "res.validate()",
      "app.validator()"
    ],
    "correctIndex": 0,
    "explanation": "validationResult(req) rassemble les erreurs produites par les chaînes déjà exécutées, exposant isEmpty() et array() pour les traiter.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Que font les assainisseurs (sanitizers) d'express-validator tels que trim() et escape() ?",
    "options": [
      "Ils suppriment le champ de req.body",
      "Ils modifient la valeur pour que les gestionnaires en aval reçoivent une version nettoyée",
      "Ils envoient automatiquement une réponse 400",
      "Ils chiffrent le corps de la requête"
    ],
    "correctIndex": 1,
    "explanation": "Les assainisseurs transforment les valeurs sur place sur la requête, si bien que le gestionnaire de route voit des données normalisées plutôt que l'entrée brute.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Quel est l'objectif de l'option limit dans express.json({ limit: \"1mb\" }) ?",
    "options": [
      "Définir la taille du cache de réponse",
      "Rejeter les corps de requête dépassant la taille configurée",
      "Limiter à un le nombre de clés JSON",
      "Retarder l'analyse d'un mégaoctet"
    ],
    "correctIndex": 1,
    "explanation": "L'option limit contrôle la taille maximale de charge acceptée ; les corps qui la dépassent provoquent une erreur atteignant le middleware de gestion d'erreurs.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Qu'ajoute cookie-parser à l'objet requête ?",
    "options": [
      "req.headers uniquement",
      "res.locals avec les valeurs de cookies",
      "Une instance de magasin de sessions",
      "req.cookies avec les paires nom-valeur des cookies analysés"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser lit l'en-tête Cookie et remplit req.cookies, ainsi que req.signedCookies lorsqu'un secret de signature est configuré.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Qu'est-ce qui est requis pour lire un cookie défini avec res.cookie(\"theme\", \"dark\", { signed: true }) ?",
    "options": [
      "express.json() doit s'exécuter en premier",
      "Le cookie doit être HTTP-only",
      "Un magasin de sessions doit être configuré",
      "cookieParser doit être initialisé avec le même secret"
    ],
    "correctIndex": 3,
    "explanation": "Les cookies signés sont vérifiés avec le secret fourni à cookieParser, et leurs valeurs vérifiées apparaissent dans req.signedCookies.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Quelle option de cookie empêche le JavaScript côté client de lire un cookie ?",
    "options": [
      "secure",
      "httpOnly",
      "sameSite",
      "path"
    ],
    "correctIndex": 1,
    "explanation": "Le drapeau httpOnly indique au navigateur de ne pas exposer le cookie à document.cookie tout en continuant à l'envoyer avec les requêtes HTTP.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Où express-session conserve-t-il les données de session par défaut ?",
    "options": [
      "Dans le cookie de session sur le client",
      "En mémoire sur le serveur",
      "Dans req.query",
      "Dans res.locals"
    ],
    "correctIndex": 1,
    "explanation": "Le MemoryStore par défaut conserve les données de session en mémoire serveur et n'envoie au navigateur qu'un cookie d'identifiant de session ; il n'est pas adapté à la production.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Que fait saveUninitialized: false dans express-session ?",
    "options": [
      "Il empêche toute utilisation de session",
      "Il supprime tous les cookies à chaque réponse",
      "Il évite de sauvegarder les sessions qui n'ont pas été modifiées",
      "Il désactive le secret de session"
    ],
    "correctIndex": 2,
    "explanation": "Avec saveUninitialized à false, une session n'est persistée qu'une fois modifiée, ce qui réduit l'utilisation du stockage et aide pour les règles de consentement aux cookies.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Que requiert app.set(\"view engine\", \"pug\") pour fonctionner lors du rendu ?",
    "options": [
      "Un script CDN Pug dans le navigateur",
      "Une route nommée /pug",
      "Uniquement le middleware express.static",
      "Un paquet Pug installé et un fichier Pug dans le répertoire views"
    ],
    "correctIndex": 3,
    "explanation": "Express résout un moteur de templates en requérant le paquet correspondant, puis l'utilise pour les vues portant l'extension correspondante.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Quel paramètre modifie le répertoire où res.render cherche les templates ?",
    "options": [
      "app.set(\"view engine\", dir)",
      "app.set(\"views\", dir)",
      "app.use(\"views\", dir)",
      "res.set(\"views\", dir)"
    ],
    "correctIndex": 1,
    "explanation": "Le paramètre views contient le chemin du répertoire de templates ; le paramètre view engine sélectionne le moteur qui rend les fichiers qui s'y trouvent.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque res.render(\"index\") est appelé avec un moteur de vues configuré ?",
    "options": [
      "Un objet JSON est renvoyé",
      "Le navigateur est redirigé vers /index",
      "Un fichier nommé index avec l'extension du moteur est compilé et envoyé en HTML",
      "Un fichier statique est transmis sans templating"
    ],
    "correctIndex": 2,
    "explanation": "res.render lit la vue, la compile avec le moteur configuré, fusionne les variables locales et envoie le HTML résultant.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Quelle est la signature de callback qu'un module de moteur de templates doit fournir à Express ?",
    "options": [
      "(path, options, callback)",
      "(req, res, next)",
      "(err, req, res, next)",
      "(app, path, settings)"
    ],
    "correctIndex": 0,
    "explanation": "Express appelle un moteur avec le chemin du fichier template, un objet d'options incluant les variables locales, et un callback recevant la chaîne rendue ou une erreur.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Quelle méthode enregistre une fonction de moteur personnalisé pour les fichiers portant une extension donnée ?",
    "options": [
      "app.engine(\"ext\", fn)",
      "app.view(\"ext\", fn)",
      "res.engine(\"ext\", fn)",
      "app.set(\"ext\", fn)"
    ],
    "correctIndex": 0,
    "explanation": "app.engine associe une extension à un callback de rendu, permettant d'utiliser n'importe quel moteur de templates avec res.render.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "En quoi app.locals et res.locals diffèrent-ils en durée de vie ?",
    "options": [
      "Les deux sont réinitialisés à chaque requête",
      "res.locals persiste pour l'application et app.locals est par requête",
      "Aucun des deux n'est visible dans les templates",
      "app.locals persiste pour l'application et res.locals est limité à une réponse"
    ],
    "correctIndex": 3,
    "explanation": "app.locals vit pendant la durée de vie de l'application, tandis que res.locals contient des valeurs pour un seul cycle requête-réponse ; les deux sont fusionnés pour le rendu des templates.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Quelle option de serve-static définit la valeur max-age de Cache-Control pour les ressources ?",
    "options": [
      "etag",
      "dotfiles",
      "maxAge",
      "index"
    ],
    "correctIndex": 2,
    "explanation": "maxAge est exprimé en millisecondes et contrôle la directive max-age dans l'en-tête Cache-Control des fichiers statiques.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Pourquoi les enregistrements de middleware statique sont-ils généralement placés avant les gestionnaires de route ?",
    "options": [
      "Les fichiers statiques ne peuvent être enregistrés qu'après listen()",
      "Les routes ne peuvent pas du tout envoyer de fichiers",
      "Un middleware plus tôt peut répondre à la requête avant l'exécution des routes suivantes",
      "Dans Express, le middleware ultérieur s'exécute toujours en premier"
    ],
    "correctIndex": 2,
    "explanation": "Les middlewares s'exécutent dans l'ordre d'enregistrement, si bien qu'une requête statique correspondante est servie immédiatement au lieu de passer aux gestionnaires suivants.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "middleware"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Quelle pratique est recommandée pour traiter les mots de passe des utilisateurs dans un flux d'authentification Express ?",
    "options": [
      "Hacher les mots de passe avec une fonction de hachage lente dédiée telle que bcrypt ou scrypt",
      "Stocker les mots de passe en texte clair pour une récupération facile",
      "Envoyer les mots de passe dans les chaînes de requête (query strings)",
      "Utiliser des hachages MD5 pour la vitesse"
    ],
    "correctIndex": 0,
    "explanation": "Les recommandations de sécurité d'Express préconisent des hachages adaptatifs forts pour les identifiants et d'éviter les hachages généralistes rapides tels que MD5.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Quel middleware doit s'exécuter avant d'utiliser les méthodes de requête Passport telles que req.login ?",
    "options": [
      "express.json()",
      "cookieParser()",
      "passport.initialize()",
      "serve-static()"
    ],
    "correctIndex": 2,
    "explanation": "passport.initialize() configure Passport sur chaque requête ; la connexion par session nécessite en outre passport.session() après le middleware de session.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Sur quoi passport.session() s'appuie-t-il pour restaurer l'utilisateur connecté ?",
    "options": [
      "Uniquement sur la chaîne de requête (query string)",
      "Sur un cache de fichiers statiques",
      "Sur le paramètre du moteur de vues",
      "Sur un middleware de session placé avant lui"
    ],
    "correctIndex": 3,
    "explanation": "passport.session() lit l'identifiant d'utilisateur depuis la session créée par express-session et désérialise l'utilisateur sur req.user.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Quel en-tête le middleware cors utilise-t-il pour indiquer aux navigateurs qu'une réponse cross-origin est autorisée ?",
    "options": [
      "Content-Security-Policy",
      "X-Frame-Options",
      "Access-Control-Allow-Origin",
      "Set-Cookie"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware cors définit Access-Control-Allow-Origin et les en-têtes CORS associés afin que les navigateurs puissent exposer la réponse à l'origine requérante.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Que fait app.use(cors({ origin: \"https://client.example\" })) ?",
    "options": [
      "Il autorise toute origine avec un générique",
      "Il bloque toutes les requêtes cross-origin sans en-têtes",
      "Il autorise uniquement l'origine spécifiée dans l'en-tête de réponse CORS",
      "Il définit un cookie pour l'origine cliente"
    ],
    "correctIndex": 2,
    "explanation": "L'option origin configure l'origine qui est reproduite dans Access-Control-Allow-Origin au lieu du générique permissif par défaut.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Quel en-tête de sécurité helmet définit-il pour empêcher les navigateurs de deviner les types MIME ?",
    "options": [
      "X-Powered-By",
      "Content-Length",
      "Server",
      "X-Content-Type-Options: nosniff"
    ],
    "correctIndex": 3,
    "explanation": "Helmet applique plusieurs en-têtes protecteurs, dont X-Content-Type-Options avec la valeur nosniff.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Quel est l'objectif principal d'express-rate-limit dans une application Express ?",
    "options": [
      "Rejeter les clients envoyant trop de requêtes dans une fenêtre de temps",
      "Compresser les réponses",
      "Analyser les cookies",
      "Rendre les templates plus vite"
    ],
    "correctIndex": 0,
    "explanation": "La limitation de débit suit les requêtes par client et renvoie un statut d'erreur, couramment 429, lorsqu'un seuil configuré est dépassé.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Quelle recommandation de sécurité Express concerne les dépendances ?",
    "options": [
      "Ne fixer aucune version et ne jamais mettre à jour",
      "Maintenir Express et les autres paquets à jour vers des versions corrigées",
      "Supprimer tous les middlewares",
      "Désactiver HTTPS en production"
    ],
    "correctIndex": 1,
    "explanation": "Les bonnes pratiques de sécurité insistent sur le maintien de versions prises en charge et l'application de correctifs pour éviter les vulnérabilités connues.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Pourquoi le paramètre trust proxy doit-il être configuré avec prudence ?",
    "options": [
      "Il modifie le moteur de templates",
      "Il amène Express à faire confiance aux en-têtes de transfert fournis par le client, qui peuvent être falsifiés",
      "Il désactive tous les cookies",
      "Il empêche les middlewares de s'exécuter"
    ],
    "correctIndex": 1,
    "explanation": "Faire confiance aux en-têtes de proxy permet aux clients d'influencer des valeurs telles que req.ip et req.secure, si bien que seuls les sauts de confiance doivent être comptés.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Comment Express 5 traite-t-il une promesse rejetée renvoyée par un gestionnaire de route ?",
    "options": [
      "Il transmet le rejet au middleware de gestion d'erreurs",
      "Il ignore le rejet",
      "Il redémarre le gestionnaire",
      "Il convertit le rejet en 404"
    ],
    "correctIndex": 0,
    "explanation": "Express 5 prend en charge les gestionnaires renvoyant des promesses et passe automatiquement les promesses rejetées à next, si bien que les enveloppes try/catch explicites sont inutiles.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Quelle propriété d'erreur le gestionnaire d'erreurs intégré d'Express peut-il utiliser comme statut de réponse ?",
    "options": [
      "err.code uniquement",
      "err.status ou err.statusCode",
      "err.name toujours",
      "err.stack uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Le gestionnaire par défaut utilise err.status ou err.statusCode lorsqu'ils sont dans une plage valide, sinon il retombe sur 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Quelle paire de méthodes de réponse peut transmettre un corps en plusieurs morceaux ?",
    "options": [
      "res.write et res.end",
      "res.json et res.send",
      "res.redirect et res.sendFile",
      "res.status et res.type"
    ],
    "correctIndex": 0,
    "explanation": "res.write envoie des morceaux individuels via la même réponse, et res.end termine le flux ; res.send ferme la réponse en un seul appel.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Quel paramètre indique à Express combien de sauts de proxy le séparent du client ?",
    "options": [
      "app.set(\"proxy\", n)",
      "app.enable(\"forwarded\")",
      "res.set(\"X-Forwarded-For\", n)",
      "app.set(\"trust proxy\", n)"
    ],
    "correctIndex": 3,
    "explanation": "Le paramètre trust proxy accepte un nombre de sauts, des booléens ou des listes d'IP et contrôle l'interprétation des en-têtes transférés.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Quelle approche de performance le guide Express recommande-t-il pour les charges liées au CPU réparties sur les cœurs ?",
    "options": [
      "Désactiver toute journalisation",
      "Utiliser uniquement des middlewares synchrones",
      "Augmenter à zéro la taille du cache de templates",
      "Exécuter un processus par cœur avec le clustering ou un gestionnaire de processus"
    ],
    "correctIndex": 3,
    "explanation": "Le guide de performance suggère de mettre l'application en cluster pour utiliser plusieurs cœurs CPU plutôt que de s'appuyer sur un seul processus Node.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Que doit faire un arrêt gracieux lorsqu'un serveur HTTP Node n'est plus nécessaire ?",
    "options": [
      "Appeler immédiatement process.exit",
      "Fermer uniquement le flux de journalisation",
      "Cesser d'accepter de nouvelles connexions et laisser les requêtes en cours se terminer avant de sortir",
      "Rediriger tout le trafic vers /health"
    ],
    "correctIndex": 2,
    "explanation": "Un arrêt gracieux ferme le serveur afin que les nouvelles connexions cessent d'arriver tandis que les requêtes existantes peuvent se terminer.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Que crée le générateur d'applications Express ?",
    "options": [
      "Uniquement un binaire compilé",
      "Un schéma de base de données",
      "Un squelette de démarrage avec des routes, des vues et un script de lancement bin/www",
      "Uniquement un ensemble de tests unitaires"
    ],
    "correctIndex": 2,
    "explanation": "express-generator produit un squelette de projet conventionnel incluant un module d'application, des fichiers de routeurs, des vues et un script de démarrage du serveur.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Que permet l'export d'une application Express lorsqu'elle est testée avec une bibliothèque telle que supertest ?",
    "options": [
      "Seuls les actifs statiques peuvent être testés",
      "L'application doit toujours écouter sur le port 3000",
      "Les tests ne peuvent pas inspecter les en-têtes de réponse",
      "L'application peut être passée directement comme gestionnaire de requêtes sans démarrer de port en écoute"
    ],
    "correctIndex": 3,
    "explanation": "Une application Express est une fonction de traitement des requêtes, si bien que les clients de test HTTP peuvent la fournir directement et gérer le serveur en interne.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Quelle variable d'environnement doit être définie à production pour les applications Express déployées ?",
    "options": [
      "PORT",
      "NODE_ENV",
      "VIEW_CACHE",
      "EXPRESS_MODE"
    ],
    "correctIndex": 1,
    "explanation": "Définir NODE_ENV à production active des optimisations telles que la mise en cache des vues et évite un comportement de débogage verbeux.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "À quoi morgan sert-il couramment dans une application Express ?",
    "options": [
      "À journaliser les requêtes HTTP",
      "À rendre les templates",
      "À analyser les cookies",
      "À compresser les réponses"
    ],
    "correctIndex": 0,
    "explanation": "morgan est un middleware de journalisation des requêtes HTTP qui enregistre la méthode, l'URL, le statut et des informations de temporisation pour chaque requête.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Quel paquet fournit les définitions de types TypeScript pour Express ?",
    "options": [
      "express-types",
      "type-express",
      "@types/express",
      "ts-express-core"
    ],
    "correctIndex": 2,
    "explanation": "Le paquet DefinitelyTyped @types/express fournit les types pour l'API JavaScript d'Express lorsque le paquet lui-même ne les fournit pas.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Que fait router.use(\"/users\", fn) à l'intérieur d'un routeur Express ?",
    "options": [
      "Il correspond uniquement au chemin exact /users",
      "Il envoie une redirection vers /users",
      "Il retire le routeur de l'application",
      "Il monte fn pour les chemins commençant par /users et retire ce préfixe de req.path"
    ],
    "correctIndex": 3,
    "explanation": "router.use traite le chemin comme un préfixe, si bien que le middleware s'exécute pour les chemins imbriqués et que req.baseUrl enregistre le chemin de montage correspondant.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "De quel type sont les valeurs lues depuis req.params ?",
    "options": [
      "Toujours des nombres",
      "Des booléens",
      "Des chaînes, même lorsque le segment d'URL semble numérique",
      "Des objets avec une propriété value"
    ],
    "correctIndex": 2,
    "explanation": "Les paramètres de route sont extraits de l'URL sous forme de chaînes, si bien que les valeurs numériques doivent être converties explicitement lorsque nécessaire.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quelle propriété de requête expose la chaîne de requête (query string) analysée dans Express 5 ?",
    "options": [
      "req.params",
      "req.body",
      "req.cookies",
      "req.query"
    ],
    "correctIndex": 3,
    "explanation": "req.query contient les paramètres de requête analysés ; dans Express 5, c'est un getter et lui affecter une valeur ne fonctionne pas.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Quelle méthode lit un en-tête de requête sans tenir compte de la casse ?",
    "options": [
      "req.headers.ACCEPT",
      "req.getHeader(\"Accept\")",
      "res.header(\"Accept\")",
      "req.header(\"Accept\")"
    ],
    "correctIndex": 3,
    "explanation": "req.get et son alias req.header recherchent les en-têtes quelle que soit leur capitalisation, tandis que l'accès direct aux propriétés de req.headers tient compte de la casse.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Qu'envoie res.status(201).json({ id: 7 }) ?",
    "options": [
      "Une réponse texte 200",
      "Une réponse 201 avec un corps JSON",
      "Une redirection 201 vers /7",
      "Une réponse 404 avec un corps JSON"
    ],
    "correctIndex": 1,
    "explanation": "res.status définit le code de statut et res.json envoie un corps JSON avec le Content-Type approprié.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "json"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Que fait app.use(fn) sans chemin ?",
    "options": [
      "Il exécute fn uniquement pour le chemin racine",
      "Il enregistre un gestionnaire d'erreurs",
      "Il exécute fn pour chaque requête de l'application",
      "Il crée un serveur de fichiers statiques"
    ],
    "correctIndex": 2,
    "explanation": "Lorsqu'aucun chemin n'est donné, app.use traite le chemin de montage comme la racine, si bien que le middleware s'exécute pour toutes les requêtes entrantes.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Qu'expose app.use(express.static(\"public\")) ?",
    "options": [
      "Les fichiers de public sous la racine du site",
      "Uniquement les fichiers nommés index.html",
      "Le code source de app.js",
      "Une API JSON de listings de répertoires"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware statique sert les fichiers du répertoire donné au chemin d'URL racine, en passant la main lorsqu'aucun fichier ne correspond.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Quelle propriété une sous-application montée expose-t-elle pour décrire où elle est montée ?",
    "options": [
      "req.path",
      "res.baseUrl",
      "app.parent",
      "app.mountpath"
    ],
    "correctIndex": 3,
    "explanation": "app.mountpath contient le chemin ou les chemins où une sous-application est montée, alors que req.baseUrl est défini sur l'objet requête.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Pour une sous-application montée sur /admin, que contient req.baseUrl à l'intérieur de cette sous-application ?",
    "options": [
      "L'URL complète incluant la chaîne de requête (query string)",
      "Toujours une chaîne vide",
      "/admin",
      "Le numéro de port"
    ],
    "correctIndex": 2,
    "explanation": "req.baseUrl est le chemin de montage correspondant, tandis que req.path est le reste de l'URL à l'intérieur du routeur ou de l'application monté(e).",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "request"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Quel objet devrait contenir une valeur propre à tout le site dont les templates de chaque page ont besoin ?",
    "options": [
      "req.query",
      "app.locals",
      "req.body",
      "res.status"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs de app.locals sont fusionnées dans les options de rendu de chaque vue, ce qui les rend idéales pour des données persistantes propres à tout le site.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Que fait res.clearCookie(\"theme\") ?",
    "options": [
      "Il envoie un en-tête Set-Cookie qui expire le cookie nommé",
      "Il supprime le cookie uniquement du magasin serveur",
      "Il chiffre la valeur du cookie",
      "Il définit req.cookies à un objet vide"
    ],
    "correctIndex": 0,
    "explanation": "res.clearCookie émet un en-tête Set-Cookie avec une date expirée afin que le navigateur supprime le cookie côté client.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Pourquoi express-session doit-il être configuré avec un secret ?",
    "options": [
      "Pour chiffrer les fichiers de templates",
      "Pour signer le cookie d'identifiant de session et détecter les falsifications",
      "Pour augmenter la taille maximale des requêtes",
      "Pour activer les requêtes de prévol CORS"
    ],
    "correctIndex": 1,
    "explanation": "Le secret signe le cookie de session afin que les modifications de l'identifiant de session puissent être détectées avant le chargement de la session.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "security"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Quel statut reçoit un e-mail invalide ?\n\n```\nconst { body, validationResult } = require(\"express-validator\");\napp.post(\"/signup\", body(\"email\").isEmail(), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"invalid\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "200 avec le corps ok",
      "404 Introuvable",
      "500 Erreur interne du serveur",
      "400 avec le corps invalid"
    ],
    "correctIndex": 3,
    "explanation": "La chaîne de validation marque la requête comme invalide, validationResult signale une erreur, et le gestionnaire répond avec le statut 400.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "body-parsers"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Que se passe-t-il pour un POST /age avec le corps JSON {\"age\":17} ?\n\n```\napp.use(express.json());\napp.post(\"/age\", check(\"age\").isInt({ min: 18 }), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(422).json({ ok: false });\n  res.json({ ok: true });\n});\n```",
    "options": [
      "200 avec {\"ok\":true}",
      "400 parce que l'analyse du JSON échoue",
      "500 parce que check est indéfini",
      "422 avec {\"ok\":false}"
    ],
    "correctIndex": 3,
    "explanation": "Le JSON est bien analysé, mais l'âge 17 échoue au contrôle de valeur minimale, donc le gestionnaire renvoie le statut 422 avec ok à false.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Que vaut req.body.name dans le gestionnaire ?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/name\", body(\"name\").trim().escape(), (req, res) => {\n  res.send(req.body.name);\n});\n```",
    "options": [
      "La valeur rognée, avec les caractères HTML échappés",
      "La valeur originale non modifiée",
      "Une chaîne vide",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les assainisseurs s'exécutent dans la chaîne et réécrivent la valeur nettoyée dans req.body avant que le gestionnaire ne l'envoie.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "urlencoded"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Que renvoie GET /c pour une requête avec Cookie: theme=dark ?\n\n```\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});\n```",
    "options": [
      "{}",
      "Une erreur provenant de cookieParser",
      "L'en-tête Cookie complet sous forme de chaîne",
      "{\"theme\":\"dark\"}"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser analyse l'en-tête Cookie en un objet indexé par le nom du cookie, de sorte que theme correspond à dark.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Que contient req.signedCookies pour un cookie signé valide ?\n\n```\napp.use(cookieParser(\"secret\"));\napp.get(\"/set\", (req, res) => res.cookie(\"role\", \"admin\", { signed: true }).send(\"set\"));\napp.get(\"/get\", (req, res) => res.json(req.signedCookies));\n```",
    "options": [
      "Un objet vide, car les cookies signés ne sont pas pris en charge",
      "{\"role\":\"s:admin\"} avec le préfixe de signature",
      "Le secret de signature",
      "{\"role\":\"admin\"} après la visite de /set"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser vérifie les cookies signés avec le secret et expose les valeurs vérifiées, sans le préfixe de signature, dans req.signedCookies.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Quel en-tête res.clearCookie(\"token\") produit-il ?\n\n```\napp.get(\"/logout\", (req, res) => {\n  res.clearCookie(\"token\");\n  res.send(\"bye\");\n});\n```",
    "options": [
      "Set-Cookie avec un cookie token expiré",
      "Content-Type: application/json",
      "Location: /logout",
      "Cache-Control: no-store uniquement"
    ],
    "correctIndex": 0,
    "explanation": "clearCookie envoie un en-tête Set-Cookie avec une date d'expiration passée, afin que le client supprime le cookie nommé.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Quel est le corps de la troisième requête à /count faite par le même client ?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/count\", (req, res) => {\n  req.session.views = (req.session.views || 0) + 1;\n  res.send(String(req.session.views));\n});\n```",
    "options": [
      "1",
      "3",
      "2",
      "Une erreur parce que views est indéfini"
    ],
    "correctIndex": 1,
    "explanation": "La session conserve views d'une requête à l'autre pour le même client, de sorte que les compteurs valent 1, puis 2, puis 3.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Que change saveUninitialized à false ici ?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\napp.get(\"/plain\", (req, res) => res.send(\"hi\"));\napp.get(\"/set\", (req, res) => { req.session.user = \"a\"; res.send(\"ok\"); });\n```",
    "options": [
      "Aucun cookie de session n'est enregistré pour /plain tant que la session n'est pas modifiée",
      "Les sessions sont désactivées pour /set",
      "Les réponses de /plain deviennent des 500",
      "Les cookies sont chiffrés"
    ],
    "correctIndex": 0,
    "explanation": "Les sessions non modifiées ne sont pas stockées : visiter /plain ne crée donc pas de session persistante, contrairement à /set.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Qu'accomplit la route /out ?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/out\", (req, res) => {\n  req.session.destroy(() => res.redirect(\"/\"));\n});\n```",
    "options": [
      "Supprime les données de la session, puis redirige",
      "Supprime uniquement le cookie mais conserve les données de la session",
      "Crée une nouvelle session avec l'ancien ID",
      "Lève une erreur parce que destroy n'a pas besoin de rappel"
    ],
    "correctIndex": 0,
    "explanation": "req.session.destroy supprime la session côté serveur, et le rappel redirige une fois ce travail terminé.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "response"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Quel fichier GET / rend-il ?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"./templates\");\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"Hi\" }));\n```",
    "options": [
      "./templates/home.pug",
      "./views/home.pug",
      "./templates/index.html",
      "./public/home.pug"
    ],
    "correctIndex": 0,
    "explanation": "Express concatène le répertoire de vues configuré avec le nom de la vue et l'extension associée au moteur pug.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Qu'autorise cet enregistrement de moteur ?\n\n```\napp.engine(\"tpl\", (file, options, callback) => {\n  callback(null, \"<h1>\" + options.title + \"</h1>\");\n});\napp.set(\"view engine\", \"tpl\");\n```",
    "options": [
      "Seuls les fichiers .pug peuvent être rendus",
      "res.render(\"page\", { title: \"Hi\" }) utilise le moteur personnalisé",
      "Les fichiers statiques sont compressés",
      "app.listen est appelé automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "app.engine associe l'extension tpl au rappel, et le fait de la définir comme moteur par défaut fait utiliser ce rappel par res.render.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Où user est-il disponible dans le modèle rendu ?\n\n```\napp.get(\"/dash\", (req, res) => {\n  res.locals.user = \"Ada\";\n  res.render(\"dash\");\n});\n```",
    "options": [
      "Uniquement dans le gestionnaire de route",
      "Automatiquement dans req.query",
      "Uniquement dans app.settings",
      "Comme variable de modèle nommée user pendant le rendu"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs de res.locals sont fusionnées dans les options de rendu, de sorte que le modèle peut référencer directement user.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Quelle directive Cache-Control cette configuration statique envoie-t-elle pour /app.css ?\n\n```\napp.use(express.static(\"public\", { maxAge: 3600000 }));\n```",
    "options": [
      "no-cache",
      "private",
      "must-revalidate",
      "max-age=3600"
    ],
    "correctIndex": 3,
    "explanation": "maxAge est exprimé en millisecondes, donc serve-static émet une directive max-age de 3600 secondes.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Quelle est la réponse à GET /.env ?\n\n```\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\napp.get(\"*\", (req, res) => res.send(\"fallback\"));\n```",
    "options": [
      "Le contenu de .env",
      "Le corps de remplacement",
      "404 Introuvable",
      "500 Erreur interne du serveur"
    ],
    "correctIndex": 1,
    "explanation": "Avec dotfiles à ignore, serve-static saute le fichier et appelle next, ce qui laisse la route attrape-tout ultérieure répondre.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "security"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Que fait ce contrôle de mot de passe ?\n\n```\napp.post(\"/login\", async (req, res) => {\n  const ok = await bcrypt.compare(req.body.password, user.hash);\n  res.send(ok ? \"welcome\" : \"denied\");\n});\n```",
    "options": [
      "Compare un hachage avec le mot de passe soumis et répond en conséquence",
      "Stocke le mot de passe dans un cookie",
      "Redirige systématiquement",
      "Hache de nouveau le hachage"
    ],
    "correctIndex": 0,
    "explanation": "bcrypt.compare vérifie le mot de passe en clair par rapport au hachage stocké et renvoie un booléen utilisé pour construire la réponse.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Que faut-il enregistrer avant cette route pour que req.user soit renseigné ?\n\n```\napp.get(\"/me\", (req, res) => {\n  res.json({ user: req.user || null });\n});\n```",
    "options": [
      "express.static uniquement",
      "cors() uniquement",
      "helmet() uniquement",
      "express-session et passport.session()"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware de session crée la session et passport.session() désérialise l'utilisateur dans req.user pour les gestionnaires suivants.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Où va une connexion locale échouée ?\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", {\n  failureRedirect: \"/login\",\n  successRedirect: \"/dash\"\n}));\n```",
    "options": [
      "/dash",
      "/login",
      "Une page d'erreur 500",
      "De nouveau dans le même gestionnaire /login"
    ],
    "correctIndex": 1,
    "explanation": "Passport redirige les authentifications échouées vers failureRedirect et les réussies vers successRedirect.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Que voit un navigateur provenant d'une autre origine ?\n\n```\napp.use(cors({ origin: \"https://client.example\" }));\napp.get(\"/data\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "Access-Control-Allow-Origin défini à *",
      "Aucun en-tête CORS du tout",
      "Access-Control-Allow-Origin défini à https://client.example",
      "Un statut 403 pour chaque origine"
    ],
    "correctIndex": 2,
    "explanation": "L'option origin configurée est émise dans Access-Control-Allow-Origin plutôt que la valeur wildcard par défaut.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Que renvoie le middleware cors() par défaut pour les requêtes inter-origines ?\n\n```\napp.use(cors());\napp.get(\"/api\", (req, res) => res.json({ ok: true }));\n```",
    "options": [
      "Access-Control-Allow-Origin: *",
      "Access-Control-Allow-Origin: null",
      "Un prévol en 204 pour chaque requête",
      "Un en-tête Set-Cookie"
    ],
    "correctIndex": 0,
    "explanation": "Sans options, le middleware cors utilise l'origine wildcard permissive pour Access-Control-Allow-Origin.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Quel en-tête de réponse cette configuration ajoute-t-elle ?\n\n```\nconst helmet = require(\"helmet\");\napp.use(helmet());\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "X-Powered-By: Express",
      "X-Content-Type-Options: nosniff",
      "Location: /",
      "Transfer-Encoding: chunked uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Helmet définit plusieurs en-têtes de sécurité, dont X-Content-Type-Options avec nosniff ; X-Powered-By n'en fait pas partie.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Quel en-tête cette configuration Helmet contrôle-t-elle ?\n\n```\napp.use(helmet.contentSecurityPolicy({\n  directives: { defaultSrc: ['self'] }\n}));\n```",
    "options": [
      "Set-Cookie",
      "Allow",
      "Content-Security-Policy",
      "X-Powered-By"
    ],
    "correctIndex": 2,
    "explanation": "L'assistant contentSecurityPolicy construit l'en-tête Content-Security-Policy à partir des directives fournies.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Quel statut la 101e requête en 15 minutes reçoit-elle ?\n\n```\nconst limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });\napp.use(\"/api\", limiter);\napp.get(\"/api/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "200 avec le corps ok",
      "403 Interdit",
      "429 Trop de requêtes",
      "404 Introuvable"
    ],
    "correctIndex": 2,
    "explanation": "Au-delà du maximum configuré dans la fenêtre de temps, express-rate-limit rejette les requêtes avec le statut 429 par défaut.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Que renvoie ce limiteur une fois le quota épuisé ?\n\n```\napp.use(rateLimit({\n  windowMs: 60000,\n  max: 5,\n  message: \"slow down\"\n}));\n```",
    "options": [
      "Une réponse 429 avec le corps slow down",
      "Une réponse 200 avec un corps vide",
      "Une redirection vers /",
      "Une erreur 500"
    ],
    "correctIndex": 0,
    "explanation": "L'option message est utilisée comme corps de la réponse de rejet, qui conserve le statut 429 par défaut.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Quel en-tête est absent de cette réponse ?\n\n```\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "La désactivation du paramètre x-powered-by supprime l'en-tête X-Powered-By qu'Express ajoute normalement.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "app"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Que vaut req.protocol derrière un seul proxy TLS de confiance ?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n```",
    "options": [
      "https",
      "http",
      "Une chaîne vide",
      "Le port du proxy"
    ],
    "correctIndex": 0,
    "explanation": "Avec un seul saut de proxy de confiance, Express lit X-Forwarded-Proto et signale le protocole transféré https.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Que renvoie GET /boom comme corps ?\n\n```\napp.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});\n```",
    "options": [
      "boom avec le statut 500",
      "Une trace de pile HTML par défaut",
      "404 Introuvable",
      "Une réponse 200 vide"
    ],
    "correctIndex": 0,
    "explanation": "next transmet l'erreur au gestionnaire à quatre arguments, qui envoie le message de l'erreur avec le statut 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Que se passe-t-il dans Express 5 pour GET /fail ?\n\n```\napp.get(\"/fail\", async (req, res) => {\n  throw new Error(\"nope\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "Le processus se termine brutalement",
      "Un 404 est envoyé",
      "L'erreur atteint le gestionnaire d'erreurs et le corps vaut nope",
      "Le rejet de la promesse est ignoré"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 transmet les promesses rejetées et les erreurs levées dans les gestionnaires async au middleware d'erreurs, qui répond avec nope.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Quel statut GET /missing envoie-t-il ?\n\n```\napp.get(\"/missing\", (req, res, next) => {\n  const err = new Error(\"missing\");\n  err.status = 404;\n  next(err);\n});\n```",
    "options": [
      "200",
      "500",
      "302",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire d'erreurs par défaut respecte err.status lorsqu'il s'agit d'un statut HTTP valide, ce qui produit une réponse 404.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Quelle propriété contient le fichier téléversé ?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/avatar\", upload.single(\"avatar\"), (req, res) => {\n  res.send(req.file.filename);\n});\n```",
    "options": [
      "req.files[0]",
      "req.body.avatar",
      "req.upload",
      "req.file"
    ],
    "correctIndex": 3,
    "explanation": "multer single() place le fichier téléversé unique dans req.file, tandis que array() et fields() remplissent req.files.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Que se passe-t-il pour un POST /data avec le corps { bad json ?\n\n```\napp.use(express.json());\napp.post(\"/data\", (req, res) => res.json(req.body));\napp.use((err, req, res, next) => res.status(400).send(\"bad json\"));\n```",
    "options": [
      "Le gestionnaire envoie un objet vide",
      "Le gestionnaire d'erreurs envoie 400 avec bad json",
      "La requête aboutit sur un 404",
      "Express réessaie l'analyse"
    ],
    "correctIndex": 1,
    "explanation": "Un JSON mal formé amène express.json à transmettre une erreur d'analyse au middleware d'erreurs, qui répond avec 400.",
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
    "question": "Que vaut req.body.a.b pour un POST a[b]=c ?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.json(req.body));\n```",
    "options": [
      "\"c\"",
      "Un tableau avec un seul élément",
      "undefined, car l'imbrication par crochets n'est pas analysée",
      "Une erreur est levée"
    ],
    "correctIndex": 2,
    "explanation": "Avec extended à false, la bibliothèque querystring n'analyse pas la notation par crochets : la clé littérale a[b] est utilisée au lieu d'objets imbriqués.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Que vaut req.body pour un POST /raw avec Content-Type text/plain ?\n\n```\napp.use(express.json());\napp.post(\"/raw\", (req, res) => res.json(req.body || null));\n```",
    "options": [
      "Le texte analysé",
      "Un tableau",
      "null",
      "Une réponse 415"
    ],
    "correctIndex": 2,
    "explanation": "express.json n'analyse que les types de contenu JSON correspondants : un corps text/plain est donc ignoré et req.body reste indéfini.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Que renvoie GET /user/42 ?\n\n```\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id + 1);\n});\n```",
    "options": [
      "43",
      "421",
      "42",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "req.params.id est la chaîne \"42\", donc l'ajout du nombre 1 concatène et produit la chaîne \"421\".",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour GET /s?tag=js&tag=node ?\n\n```\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});\n```",
    "options": [
      "[\"js\",\"node\"]",
      "\"js\"",
      "\"node\"",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les clés de requête répétées sont analysées en tableau, de sorte que la réponse est un tableau JSON contenant les deux valeurs.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Quel gestionnaire s'exécute pour GET /admin ?\n\n```\napp.get(\"/admin\", (req, res, next) => {\n  next(\"route\");\n  res.send(\"first\");\n});\napp.get(\"/admin\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "second",
      "first",
      "Les deux",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "next(\"route\") saute les gestionnaires restants de la route actuelle et passe à la route correspondante suivante, qui envoie second.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Que vaut req.params.id dans le routeur enfant ?\n\n```\nconst r = express.Router({ mergeParams: true });\nr.get(\"/:id\", (req, res) => res.send(req.params.id));\napp.use(\"/org/:id\", r);\n```",
    "options": [
      "undefined",
      "La chaîne littérale :id",
      "L'id capturé par le chemin de montage du parent",
      "Un objet vide"
    ],
    "correctIndex": 2,
    "explanation": "mergeParams copie les paramètres de la route parente dans le routeur enfant, afin que l'id du chemin de montage soit disponible.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Que renvoie req.ip sans ce paramètre ?\n\n```\napp.set(\"trust proxy\", false);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "La valeur falsifiée de X-Forwarded-For",
      "Toujours 127.0.0.1",
      "L'adresse socket distante directe",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Lorsque la confiance dans le proxy est désactivée, Express ignore les en-têtes transférés et utilise l'adresse de la connexion directe.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Quel est le corps de la réponse à GET /stream ?\n\n```\napp.get(\"/stream\", (req, res) => {\n  res.write(\"a\");\n  res.write(\"b\");\n  res.end(\"c\");\n});\n```",
    "options": [
      "a",
      "abc",
      "ab",
      "Un corps vide"
    ],
    "correctIndex": 1,
    "explanation": "Toutes les écritures sont ajoutées au même flux de réponse et res.end le termine, ce qui produit le corps abc.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Que fournit ce middleware ?\n\n```\napp.use(morgan(\"tiny\"));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Une ligne de journal de requête HTTP compacte par requête",
      "Un corps de requête analysé",
      "Un cookie signé",
      "Une réponse compressée"
    ],
    "correctIndex": 0,
    "explanation": "Le format prédéfini tiny de morgan écrit une courte ligne de journal contenant la méthode, l'URL, le statut et la taille de la réponse pour chaque requête.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Que faut-il pour ce test ?\n\n```\nconst request = require(\"supertest\");\nconst app = require(\"../app\");\ntest(\"ok\", async () => {\n  const res = await request(app).get(\"/\");\n  expect(res.status).toBe(200);\n});\n```",
    "options": [
      "app doit d'abord écouter sur le port 3000",
      "Un navigateur doit être en cours d'exécution",
      "Le moteur de vues doit être Pug",
      "app doit exporter l'application Express"
    ],
    "correctIndex": 3,
    "explanation": "supertest accepte directement une fonction d'application Express et démarre un serveur temporaire en interne : le module doit donc exporter l'application.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Quel fichier bin/www d'une application générée utilise-t-il pour démarrer le serveur ?\n\n```\nconst app = require(\"../app\");\nconst server = app.listen(app.get(\"port\"));\n```",
    "options": [
      "Uniquement un répertoire statique",
      "Le module d'application exporté et app.listen",
      "Le fichier lock du package",
      "Un rappel de moteur de modèles"
    ],
    "correctIndex": 1,
    "explanation": "Le script de démarrage généré importe le module d'application et appelle app.listen avec le port configuré pour créer le serveur HTTP.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Que fait ce gestionnaire d'arrêt ?\n\n```\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n});\n```",
    "options": [
      "Il s'arrête immédiatement sans attendre",
      "Il redémarre le serveur sur un autre port",
      "Il refuse les nouvelles connexions et s'arrête une fois les existantes terminées",
      "Il ferme uniquement la base de données"
    ],
    "correctIndex": 2,
    "explanation": "server.close cesse d'accepter de nouvelles connexions et son rappel s'exécute lorsque les requêtes en cours sont terminées, ce qui rend l'arrêt gracieux.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Quel est l'objectif de ce motif ?\n\n```\nconst cluster = require(\"cluster\");\nif (cluster.isMaster) {\n  for (let i = 0; i < 4; i++) cluster.fork();\n} else { require(\"./app\").listen(3000); }\n```",
    "options": [
      "Seul le maître traite les requêtes",
      "Quatre processus travailleurs partagent le port d'écoute",
      "Chaque requête est envoyée à une base de données différente",
      "L'application tourne en mode utilisateur unique"
    ],
    "correctIndex": 1,
    "explanation": "Le clustering crée des processus travailleurs qui partagent le port du serveur, afin que les requêtes soient traitées sur plusieurs cœurs de processeur.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Que change NODE_ENV=production ici ?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", \"./views\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "La route est supprimée",
      "Les vues sont mises en cache au lieu d'être recompilées à chaque rendu",
      "Les cookies sont désactivés",
      "Les fichiers statiques sont compressés"
    ],
    "correctIndex": 1,
    "explanation": "En production, Express met en cache les modèles de vue : des appels répétés à res.render réutilisent donc le modèle compilé au lieu de relire le fichier.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "views"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Quel import fournit les types pour ce gestionnaire TypeScript ?\n\n```\nimport type { Request, Response } from \"express\";\nfunction home(req: Request, res: Response) {\n  res.send(req.path);\n}\n```",
    "options": [
      "Le module fs de Node",
      "Le logger morgan",
      "Les définitions de types du package express",
      "Le package body-parser"
    ],
    "correctIndex": 2,
    "explanation": "Les définitions de types d'Express déclarent les interfaces Request et Response, couramment fournies par le package @types/express.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Que fait le second rendu ?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/a\", (req, res) => res.render(\"page\"));\napp.get(\"/b\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "Il échoue parce que la vue a déjà été utilisée",
      "Il redirige vers /a",
      "Il rend le même modèle à nouveau pour une nouvelle réponse",
      "Il renvoie le HTML en cache de la première requête"
    ],
    "correctIndex": 2,
    "explanation": "Chaque requête reçoit son propre appel de rendu ; le cache stocke le modèle compilé, et non le HTML de sortie, de sorte que la vue est rendue à nouveau.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché dans le modèle pour cette route ?\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.locals.page = \"Home\";\n  res.render(\"index\");\n});\n```",
    "options": [
      "site et page comme variables locales",
      "page uniquement",
      "site uniquement",
      "Aucune des deux variables"
    ],
    "correctIndex": 0,
    "explanation": "app.locals et res.locals sont fusionnés pour le rendu : le modèle voit donc à la fois la valeur globale au site et la valeur propre à la requête.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Qu'est-ce qui est servi pour GET / ici ?\n\n```\napp.use(express.static(\"public\", { index: \"home.html\" }));\n```",
    "options": [
      "public/index.html",
      "public/home.html",
      "Un listing de répertoire",
      "404 Introuvable"
    ],
    "correctIndex": 1,
    "explanation": "L'option index change le nom de fichier utilisé lorsqu'une requête vise un répertoire : home.html est donc servi.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Que faut-il remplacer dans le TODO pour protéger ce cookie en production ?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"sid\", value, { httpOnly: true,\n    secure: true, sameSite: \"strict\" });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "Rien, ces indicateurs protègent déjà le cookie",
      "Retirer httpOnly",
      "Passer secure à false",
      "Utiliser un domaine wildcard"
    ],
    "correctIndex": 0,
    "explanation": "httpOnly bloque l'accès par script, secure restreint le transport à HTTPS, et sameSite limite l'envoi inter-sites du cookie.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Pourquoi ce cookie de session pourrait-il ne pas être envoyé après le déploiement ?\n\n```\napp.set(\"trust proxy\", 1);\napp.use(session({ secret: \"s\", resave: false,\n  saveUninitialized: false,\n  cookie: { secure: true } }));\n```",
    "options": [
      "saveUninitialized à false supprime toutes les sessions",
      "Le secret doit être numérique",
      "resave à false empêche l'enregistrement des cookies",
      "Les cookies secure exigent une requête HTTPS, donc la confiance dans le proxy doit être correctement réglée"
    ],
    "correctIndex": 3,
    "explanation": "Un cookie secure n'est envoyé que sur HTTPS : Express doit donc reconnaître correctement la connexion sécurisée transférée via le paramètre trust proxy.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "proxy"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une sous-application Express ?",
    "options": [
      "Une instance express() montée sur une autre application avec app.use",
      "Un Router créé par express.Router",
      "Un second serveur HTTP lié au même port",
      "Une instance de moteur de modèles"
    ],
    "correctIndex": 0,
    "explanation": "Une sous-application est créée avec express() et peut être montée avec app.use sur une application parente. Elle a ses propres middlewares et routes, mais partage le serveur du parent.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quelle propriété contient le chemin où une sous-application est montée ?",
    "options": [
      "req.baseUrl",
      "app.mountpath",
      "app.path",
      "req.originalUrl"
    ],
    "correctIndex": 1,
    "explanation": "app.mountpath contient le chemin de montage d'une sous-application, tandis que req.baseUrl sur la requête donne la partie de l'URL qui a correspondu.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "request"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Lorsqu'un middleware est monté avec app.use(\"/admin\", fn), que devient req.url dans fn ?",
    "options": [
      "Il reste l'URL complète de la requête",
      "Il est privé du chemin de montage",
      "Il devient une chaîne vide",
      "Il est remplacé par req.originalUrl"
    ],
    "correctIndex": 1,
    "explanation": "Express retire le chemin de montage correspondant de req.url à l'intérieur du rappel monté. L'URL originale reste disponible sous req.originalUrl.",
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
    "question": "Que fait app.use(fn) sans argument de chemin ?",
    "options": [
      "Il ne correspond qu'au chemin racine /",
      "Il saute toutes les requêtes GET",
      "Il exécute fn pour chaque chemin de requête",
      "Il lève une erreur de routage"
    ],
    "correctIndex": 2,
    "explanation": "Lorsqu'aucun chemin n'est fourni, app.use correspond à chaque chemin et le middleware s'exécute pour chaque requête, dans l'ordre d'enregistrement.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Comment Express 5 traite-t-il une promesse rejetée provenant d'un gestionnaire de route async ?",
    "options": [
      "Il ignore le rejet",
      "Il envoie toujours un 404",
      "Il redémarre le processus",
      "Il transmet l'erreur au middleware de gestion d'erreurs"
    ],
    "correctIndex": 3,
    "explanation": "Express 5 détecte les promesses rejetées renvoyées par les gestionnaires async et les transmet automatiquement à next, afin que le middleware d'erreurs puisse répondre.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Pourquoi enveloppe-t-on souvent un gestionnaire async dans Express 4 ?",
    "options": [
      "Pour intercepter les promesses rejetées et appeler next(err)",
      "Pour changer la méthode HTTP",
      "Pour activer le cache de vues",
      "Pour analyser les corps JSON"
    ],
    "correctIndex": 0,
    "explanation": "Express 4 n'intercepte pas les rejets de promesses : une enveloppe avec try/catch ou .catch(next) est donc nécessaire pour transmettre les erreurs.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Que produit le fait d'appeler res.write() à plusieurs reprises avant res.end() ?",
    "options": [
      "Seul le dernier bloc",
      "Un tableau JSON de blocs",
      "Des blocs diffusés au client, généralement avec un transfert en morceaux",
      "Une erreur 500 automatique"
    ],
    "correctIndex": 2,
    "explanation": "res.write envoie les blocs de la réponse de façon incrémentale et res.end termine le message. Sans Content-Length, Node utilise le transfert en morceaux.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Quel est le résultat du branchement d'un flux lisible dans res dans Express ?",
    "options": [
      "Le fichier entier est mis en tampon avant l'envoi",
      "Les données sont envoyées au client bloc par bloc au fur et à mesure que le flux les émet",
      "La réponse est toujours vide",
      "Express lève une erreur parce que res n'est pas inscriptible"
    ],
    "correctIndex": 1,
    "explanation": "res est un flux inscriptible : brancher un flux lisible dessus transmet les données de façon incrémentale sans mettre en tampon toute la charge utile.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Qu'autorise le paramètre trust proxy ?",
    "options": [
      "Express à faire confiance aux en-têtes X-Forwarded-* provenant d'un proxy",
      "Les certificats TLS automatiques",
      "La compression des réponses",
      "Le chiffrement des sessions"
    ],
    "correctIndex": 0,
    "explanation": "Par défaut, Express ignore les en-têtes transférés. Activer trust proxy permet à req.ip, req.protocol et req.secure de refléter les valeurs d'un proxy de confiance.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "app"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Avec trust proxy activé, quel en-tête peut déterminer req.protocol ?",
    "options": [
      "Content-Type",
      "Accept-Encoding",
      "Authorization",
      "X-Forwarded-Proto"
    ],
    "correctIndex": 3,
    "explanation": "Lorsqu'un proxy est de confiance, Express lit X-Forwarded-Proto pour fixer req.protocol, ce qui est utile lorsque TLS se termine au niveau du proxy.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Comment Express traite-t-il X-Forwarded-For par défaut ?",
    "options": [
      "Il fait toujours confiance à l'adresse la plus à gauche",
      "Il ignore les en-têtes transférés sauf si trust proxy est configuré",
      "Il traite toutes les requêtes comme du HTTPS",
      "Il rejette la requête avec un 403"
    ],
    "correctIndex": 1,
    "explanation": "trust proxy est à false par défaut pour la sécurité : les en-têtes transférés sont donc ignorés tant que le paramètre n'est pas explicitement activé.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Quelle est l'idée principale du clustering d'une application Express ?",
    "options": [
      "Utiliser un seul processus pour toutes les requêtes",
      "Servir les fichiers statiques depuis la mémoire",
      "Exécuter plusieurs processus travailleurs partageant le même port",
      "Retirer tous les middlewares"
    ],
    "correctIndex": 2,
    "explanation": "Le module cluster de Node permet à plusieurs processus travailleurs de traiter des requêtes sur le même port, en utilisant plusieurs cœurs de processeur pour le débit.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "performance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Que fait le mode cluster de PM2 pour une application Express ?",
    "options": [
      "Il exécute plusieurs instances sur les cœurs disponibles",
      "Il convertit les routes en fichiers statiques",
      "Il désactive la boucle d'événements",
      "Il définit NODE_ENV à test"
    ],
    "correctIndex": 0,
    "explanation": "Le mode cluster de PM2 lance plusieurs instances de l'application derrière un répartiteur de charge, ce qui améliore le débit sur les machines multicœurs.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Que fait un arrêt gracieux ?",
    "options": [
      "Il tue immédiatement toutes les requêtes actives",
      "Il cesse d'accepter du nouveau travail et laisse les requêtes en cours se terminer",
      "Il redémarre automatiquement l'application",
      "Il supprime les données de session"
    ],
    "correctIndex": 1,
    "explanation": "L'arrêt gracieux stoppe le nouveau trafic, attend la fin des requêtes en cours, puis ferme proprement le serveur et les ressources.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Que fait l'appel à server.close() sur un serveur Express ?",
    "options": [
      "Il démarre un second serveur",
      "Il change le port d'écoute",
      "Il force la réinitialisation de toutes les sockets",
      "Il cesse d'accepter de nouvelles connexions et se ferme une fois les existantes terminées"
    ],
    "correctIndex": 3,
    "explanation": "server.close cesse les nouvelles connexions et invoque le rappel une fois toutes les connexions existantes terminées, ce qui soutient l'arrêt gracieux.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "app"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Que fournit express-generator ?",
    "options": [
      "Un répartiteur de charge de production",
      "Une base de données intégrée",
      "Un squelette d'application Express généré, avec routes et vues",
      "Un compilateur TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Le générateur crée un projet de départ avec app.js, un script de lancement bin/www, et des répertoires de routes et de vues.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Quel fichier d'une application Express générée démarre le serveur HTTP ?",
    "options": [
      "bin/www",
      "package-lock.json",
      "views/index",
      "routes/users"
    ],
    "correctIndex": 0,
    "explanation": "Le script généré bin/www crée le serveur, définit le port à partir de l'environnement et appelle app.listen.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "deployment"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "À quoi sert supertest principalement avec Express ?",
    "options": [
      "Compiler des modèles",
      "Effectuer des requêtes HTTP sur une application sans démarrer d'écouteur",
      "Générer des routes",
      "Gérer les sessions en production"
    ],
    "correctIndex": 1,
    "explanation": "Supertest peut recevoir directement une fonction d'application Express et émettre des requêtes dans les tests : aucun serveur en écoute séparé n'est donc requis.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Quelle valeur peut-on passer directement à request() de supertest ?",
    "options": [
      "Un chemin vers un fichier de vue",
      "Uniquement un Router",
      "La fonction d'application Express",
      "Une chaîne de connexion à une base de données"
    ],
    "correctIndex": 2,
    "explanation": "Supertest accepte une fonction d'application Express et crée en interne un serveur éphémère pour chaque requête de test.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Pourquoi définir NODE_ENV=production pour une application Express déployée ?",
    "options": [
      "Cela désactive tout le routage",
      "Cela change le port par défaut en 443",
      "Cela installe les dépendances",
      "Cela active des optimisations comme le cache de vues et moins de détails d'erreur"
    ],
    "correctIndex": 3,
    "explanation": "Express examine l'environnement pour activer le comportement de production, notamment le cache des modèles et une sortie d'erreurs moins verbeuse.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Quelle est une raison courante de placer Express derrière un proxy inverse ?",
    "options": [
      "Terminer TLS et transférer les requêtes à l'application",
      "Supprimer le besoin de routes",
      "Augmenter le nombre de moteurs de vues",
      "Désactiver complètement HTTP"
    ],
    "correctIndex": 0,
    "explanation": "Un proxy inverse gère TLS, les fichiers statiques et la répartition de charge, en transférant les requêtes applicatives à Express sur un port interne.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "proxy"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Que fait le middleware morgan ?",
    "options": [
      "Il analyse les corps JSON",
      "Il sert des fichiers statiques",
      "Il journalise les requêtes HTTP",
      "Il chiffre les cookies"
    ],
    "correctIndex": 2,
    "explanation": "Morgan est un journaliseur de requêtes HTTP qui écrit une ligne de journal par requête, couramment vers stdout.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Quel format morgan ressemble aux journaux combinés d'Apache ?",
    "options": [
      "tiny",
      "combined",
      "dev",
      "short"
    ],
    "correctIndex": 1,
    "explanation": "Le format combined produit des entrées de journal combinées de style Apache avec l'adresse distante, l'utilisateur, la date, la requête, le statut et le référent.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Qu'ajoute le middleware de compression aux réponses ?",
    "options": [
      "Des corps compressés en gzip ou deflate",
      "Des paramètres de route supplémentaires",
      "Un cookie de session",
      "Uniquement un ETag"
    ],
    "correctIndex": 0,
    "explanation": "La compression réduit la taille des réponses avec gzip ou deflate, ce qui améliore le temps de transfert au prix d'un peu de travail processeur.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Qu'est-ce qui est mis en cache lorsque le cache de vues est activé en production ?",
    "options": [
      "Le HTML rendu pour chaque utilisateur",
      "Le corps de la requête",
      "La connexion à la base de données",
      "Les modèles compilés"
    ],
    "correctIndex": 3,
    "explanation": "Express met en cache les modèles de vue compilés plutôt que le résultat rendu : chaque requête rend donc toujours avec ses propres variables locales.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "views"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Quel package fournit les déclarations TypeScript pour Express ?",
    "options": [
      "morgan",
      "@types/express",
      "multer",
      "body-parser"
    ],
    "correctIndex": 1,
    "explanation": "Les définitions de types pour Express sont publiées sous @types/express et déclarent des types tels que Request, Response et NextFunction.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Comment les paramètres des gestionnaires sont-ils habituellement typés dans Express avec TypeScript ?",
    "options": [
      "Comme des valeurs chaîne",
      "Uniquement avec any et unknown",
      "Comme Request et Response importés depuis express",
      "Avec des types Buffer"
    ],
    "correctIndex": 2,
    "explanation": "Annoter req comme Request et res comme Response donne l'autocomplétion IntelliSense et la vérification de types pour les API d'Express.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Dans quel ordre les middlewares Express s'exécutent-ils ?",
    "options": [
      "Dans l'ordre où ils sont enregistrés",
      "Par ordre alphabétique du nom de fonction",
      "Dans l'ordre inverse",
      "Au hasard"
    ],
    "correctIndex": 0,
    "explanation": "Les middlewares s'exécutent séquentiellement dans l'ordre d'enregistrement, et chacun peut terminer la réponse ou appeler next pour continuer.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "app"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Quelle est la signature d'un middleware de gestion d'erreurs Express ?",
    "options": [
      "(req, res)",
      "(req, res, next)",
      "(err, req, res, next)",
      "(err, req, next)"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware d'erreurs est identifié par quatre paramètres : err, req, res et next, dans cet ordre.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Un routeur enfant monté sur /users/:userId doit lire le paramètre userId du chemin de montage. Comment l'activer ?",
    "options": [
      "Passer { mergeParams: true } à la création du routeur",
      "Appeler app.use() deux fois",
      "Assigner req.params manuellement dans un middleware",
      "C'est impossible avec des routeurs"
    ],
    "correctIndex": 0,
    "explanation": "mergeParams fusionne les paramètres du chemin de montage parent dans req.params de l'enfant (l'enfant gagne en cas de collision de noms).",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Que capture le motif de route /users/:id ?",
    "options": [
      "Uniquement la chaîne de requête",
      "La méthode de requête",
      "Le statut de la réponse",
      "Un segment de chemin stocké dans req.params.id"
    ],
    "correctIndex": 3,
    "explanation": "Les segments préfixés par deux-points sont des paramètres de route ; leurs valeurs correspondantes sont disponibles dans req.params.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "params"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Quelle chaîne de méthode définit un code de statut avant d'envoyer un corps ?",
    "options": [
      "res.status(404).send(\"not found\")",
      "res.code(404).send(\"not found\")",
      "res.sendStatus(404, \"not found\")",
      "res.http(404, \"not found\")"
    ],
    "correctIndex": 0,
    "explanation": "res.status définit le code de statut HTTP et renvoie res, ce qui permet des méthodes chaînées telles que send ou json.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Quelle propriété contient les valeurs analysées de la chaîne de requête ?",
    "options": [
      "req.body",
      "req.params",
      "req.query",
      "req.headers"
    ],
    "correctIndex": 2,
    "explanation": "req.query expose les paramètres analysés de la chaîne de requête de l'URL de la requête.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Que fait express.json() ?",
    "options": [
      "Il analyse les chaînes de requête",
      "Il analyse les corps de requête JSON dans req.body",
      "Il sert des fichiers statiques",
      "Il journalise les requêtes"
    ],
    "correctIndex": 1,
    "explanation": "L'analyseur de corps JSON intégré lit un corps de requête de type de contenu application/json et affecte le résultat à req.body.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Quel middleware gère les téléversements de fichiers multipart/form-data ?",
    "options": [
      "express.json",
      "express.static",
      "morgan",
      "multer"
    ],
    "correctIndex": 3,
    "explanation": "Express n'analyse pas nativement les corps multipart ; multer est le middleware couramment utilisé pour les téléversements de fichiers.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Où express-session stocke-t-il les données de session par défaut ?",
    "options": [
      "Dans la mémoire du serveur, indexées par un id de cookie",
      "Uniquement dans le localStorage du navigateur",
      "Dans le modèle de vue",
      "Dans les en-têtes de la réponse"
    ],
    "correctIndex": 0,
    "explanation": "Le MemoryStore par défaut conserve les données de session sur le serveur et n'envoie au client qu'un cookie d'id de session. Les applications de production doivent utiliser un magasin persistant.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Quel en-tête le middleware cors définit-il pour autoriser l'accès inter-origines ?",
    "options": [
      "Content-Encoding",
      "Cache-Control",
      "Access-Control-Allow-Origin",
      "X-Frame-Options"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware CORS définit Access-Control-Allow-Origin et les en-têtes associés afin que les navigateurs autorisent les requêtes inter-origines.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Quel est le but principal de helmet ?",
    "options": [
      "Analyser les corps de formulaires",
      "Définir les en-têtes de réponse HTTP liés à la sécurité",
      "Mettre en cache les modèles",
      "Router les requêtes"
    ],
    "correctIndex": 1,
    "explanation": "Helmet définit des en-têtes tels que X-Content-Type-Options et Strict-Transport-Security pour réduire les vulnérabilités web courantes.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Que fait express.static(\"public\") ?",
    "options": [
      "Il sert les fichiers du répertoire public",
      "Il rend les modèles publics",
      "Il analyse les corps JSON",
      "Il active HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware statique intégré sert les fichiers du répertoire donné et gère les fichiers index et les en-têtes de cache.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Que fait res.render(\"index\") ?",
    "options": [
      "Il redirige vers /index",
      "Il sert index.html statiquement",
      "Il analyse le corps de la requête",
      "Il rend un modèle de vue et envoie le HTML résultant"
    ],
    "correctIndex": 3,
    "explanation": "res.render compile le modèle nommé avec le moteur configuré et envoie la réponse HTML rendue.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Qu'empêche l'indicateur httpOnly sur un cookie ?",
    "options": [
      "L'envoi du cookie sur HTTPS",
      "Le JavaScript côté client de lire le cookie",
      "Le serveur de définir le cookie",
      "Le cookie d'expirer"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly limite le cookie aux requêtes HTTP, ce qui réduit l'impact des attaques par injection de script intersite.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Quel problème la limitation de débit traite-t-elle principalement ?",
    "options": [
      "Le rendu lent des modèles",
      "L'absence d'en-têtes CORS",
      "Les requêtes abusives ou excessives d'un client",
      "Les corps de requête non analysés"
    ],
    "correctIndex": 2,
    "explanation": "La limitation de débit plafonne le nombre de requêtes qu'un client peut faire dans une fenêtre, ce qui aide à se défendre contre la force brute et le déni de service.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Que vérifie l'authentification ?",
    "options": [
      "L'identité d'un utilisateur ou d'un client",
      "La syntaxe d'un corps de requête",
      "La présence d'un moteur de vues",
      "Le code de statut de la réponse"
    ],
    "correctIndex": 0,
    "explanation": "L'authentification établit qui fait la requête, tandis que l'autorisation décide de ce que cette identité peut faire.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Dans Passport, que fait une stratégie ?",
    "options": [
      "Elle rend les vues",
      "Elle sert des fichiers statiques",
      "Elle compresse les réponses",
      "Elle authentifie les requêtes à l'aide d'un mécanisme précis"
    ],
    "correctIndex": 3,
    "explanation": "Les stratégies Passport telles que LocalStrategy ou OAuth implémentent une façon particulière de vérifier les identifiants.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Quelle fonction un moteur de modèles Express personnalisé doit-il exporter ?",
    "options": [
      "render",
      "compile",
      "__express",
      "engine"
    ],
    "correctIndex": 2,
    "explanation": "Express recherche une fonction exportée __express(path, options, callback) lors du chargement d'un moteur de modèles personnalisé.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "En quoi app.locals et res.locals diffèrent-ils ?",
    "options": [
      "Ce sont des alias identiques",
      "app.locals persistent à l'échelle de l'application, tandis que res.locals sont propres à la requête",
      "res.locals persistent à l'échelle de l'application, tandis que app.locals sont propres à la requête",
      "Aucun n'est visible dans les vues"
    ],
    "correctIndex": 1,
    "explanation": "app.locals conserve des valeurs pendant toute la durée de vie de l'application ; res.locals sont propres à une seule réponse. Les deux sont disponibles dans les modèles.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Que représente req.baseUrl ?",
    "options": [
      "Le chemin sur lequel un routeur ou une sous-application a été monté",
      "La chaîne de requête",
      "Le statut de la réponse",
      "L'adresse IP distante"
    ],
    "correctIndex": 0,
    "explanation": "req.baseUrl est le chemin de montage correspondant, tandis que req.path contient le chemin restant à l'intérieur du routeur monté.",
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
    "question": "Quelle méthode configure un paramètre d'application tel que le moteur de vues ?",
    "options": [
      "app.param()",
      "app.locals()",
      "app.use()",
      "app.set()"
    ],
    "correctIndex": 3,
    "explanation": "app.set affecte les paramètres de l'application ; app.enable et app.disable sont des raccourcis pour les paramètres booléens.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Que fait app.param(\"id\", fn) ?",
    "options": [
      "Il supprime le paramètre id",
      "Il définit un statut de réponse par défaut",
      "Il exécute fn lorsqu'une route contient le paramètre nommé id",
      "Il crée un nouveau routeur"
    ],
    "correctIndex": 2,
    "explanation": "app.param enregistre une logique de rappel pour les paramètres de route nommés, exécutée avant le gestionnaire de la route correspondante.",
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
    "question": "Quel est l'avantage des ETags pour les fichiers statiques ?",
    "options": [
      "Ils compressent automatiquement les réponses",
      "Ils permettent aux navigateurs de revalider les fichiers en cache avec des requêtes conditionnelles",
      "Ils renomment les fichiers",
      "Ils désactivent entièrement le cache"
    ],
    "correctIndex": 1,
    "explanation": "serve-static génère des ETags afin que les clients puissent envoyer If-None-Match et recevoir des réponses 304 lorsque le fichier est inchangé.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Quelle affirmation est vraie ?\n\n```\nconst admin = express();\nadmin.get(\"/users\", (req, res) => res.send(\"admin\"));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "GET /admin/users est traité par admin avec req.baseUrl \"/admin\"",
      "GET /users est traité par admin",
      "GET /admin/users renvoie toujours 404",
      "admin doit appeler listen() séparément"
    ],
    "correctIndex": 0,
    "explanation": "Monter la sous-application sur /admin rend sa route /users accessible à /admin/users et fixe req.baseUrl à /admin.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour GET /admin/panel ?\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(admin.mountpath));\napp.use(\"/admin\", admin);\n```",
    "options": [
      "/admin/panel",
      "/panel",
      "/admin",
      "Une chaîne vide"
    ],
    "correctIndex": 2,
    "explanation": "app.mountpath est le chemin où la sous-application a été montée : il vaut donc /admin, quelle que soit la route interne.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé pour GET /api/items ?\n\n```\napp.use(\"/api\", (req, res, next) => {\n  console.log(req.url);\n  next();\n});\n```",
    "options": [
      "/api/items",
      "/items",
      "undefined",
      "/api"
    ],
    "correctIndex": 1,
    "explanation": "À l'intérieur d'un rappel monté, le chemin de montage est retiré de req.url, ce qui laisse /items.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "request"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour GET /secret ?\n\n```\napp.use((req, res) => res.send(\"first\"));\napp.get(\"/secret\", (req, res) => res.send(\"route\"));\n```",
    "options": [
      "route",
      "404 Introuvable",
      "500 Erreur interne du serveur",
      "first"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware app.use est enregistré en premier et n'appelle jamais next : il termine donc la réponse avant l'exécution de la route.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Que se passe-t-il lorsque cette route rejette ?\n\n```\napp.get(\"/x\", async (req, res) => {\n  throw new Error(\"boom\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "Le processus se termine sur un rejet non traité",
      "Un 404 est renvoyé",
      "Le middleware d'erreurs envoie 500 avec boom",
      "La réponse reste bloquée indéfiniment"
    ],
    "correctIndex": 2,
    "explanation": "Express 5 transmet la promesse rejetée au middleware d'erreurs, qui envoie le message de l'erreur avec le statut 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Quelle enveloppe est nécessaire dans Express 4 ?\n\n```\napp.get(\"/x\", wrap(async (req, res) => {\n  await Promise.reject(new Error(\"boom\"));\n}));\n```",
    "options": [
      "Une enveloppe qui intercepte les rejets et appelle next(err)",
      "Une enveloppe qui ignore la promesse",
      "Une enveloppe qui définit le cache de vues",
      "Aucune enveloppe n'est nécessaire"
    ],
    "correctIndex": 0,
    "explanation": "Express 4 ne traite pas les rejets de promesses : l'enveloppe doit donc les intercepter et transmettre l'erreur à next.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Quel corps cette route envoie-t-elle ?\n\n```\napp.get(\"/stream\", (req, res) => {\n  res.write(\"a\");\n  res.write(\"b\");\n  res.end();\n});\n```",
    "options": [
      "a uniquement",
      "ab",
      "b uniquement",
      "Un corps vide"
    ],
    "correctIndex": 1,
    "explanation": "Chaque res.write ajoute un bloc et res.end termine la réponse : le client reçoit donc ab.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Comment la réponse est-elle livrée ?\n\n```\napp.get(\"/file\", (req, res) => {\n  fs.createReadStream(\"big.txt\").pipe(res);\n});\n```",
    "options": [
      "Le fichier entier est d'abord mis en tampon",
      "Seul le premier bloc est envoyé",
      "Express lève un TypeError",
      "Les blocs sont envoyés au fur et à mesure que le flux les lit"
    ],
    "correctIndex": 3,
    "explanation": "Brancher un flux lisible dans res écrit chaque bloc dans la réponse à son arrivée.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Que renvoie req.ip ?\n\n```\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n// X-Forwarded-For: 203.0.113.9\n```",
    "options": [
      "203.0.113.9",
      "L'adresse socket du proxy",
      "Une chaîne vide",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Faire confiance à un seul saut de proxy amène Express à utiliser X-Forwarded-For : req.ip est donc l'adresse du client transférée.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Que vaut req.protocol ?\n\n```\napp.set(\"trust proxy\", true);\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n// X-Forwarded-Proto: https\n```",
    "options": [
      "http",
      "ws",
      "https",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Avec un proxy de confiance, Express lit X-Forwarded-Proto pour fixer req.protocol à https.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Quelle commande exécute quatre instances Express ?\n\n```\n// app.js exports the Express app\npm2 start app.js -i 4\n```",
    "options": [
      "node app.js -i 4",
      "pm2 start app.js -i 4",
      "pm2 start app.js --workers 4",
      "npm cluster app.js 4"
    ],
    "correctIndex": 1,
    "explanation": "L'indicateur -i indique à PM2 le nombre d'instances à lancer, les requêtes étant réparties entre elles.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Que fait ce gestionnaire ?\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => server.close());\n```",
    "options": [
      "Il tue immédiatement les requêtes actives",
      "Il redémarre le serveur sur un autre port",
      "Il supprime toutes les sessions",
      "Il cesse les nouvelles connexions et se ferme une fois les actives terminées"
    ],
    "correctIndex": 3,
    "explanation": "server.close cesse d'accepter de nouvelles connexions et attend la fin des existantes avant de se fermer, ce qui permet un arrêt gracieux.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "app"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Quel changement signale la vidange pendant l'arrêt ?\n\n```\nlet ready = true;\napp.get(\"/health\", (req, res) =>\n  res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));\n```",
    "options": [
      "Passer ready à false avant de fermer le serveur",
      "Continuer à renvoyer toujours 200",
      "Retirer la route de santé",
      "Appeler immédiatement process.exit"
    ],
    "correctIndex": 0,
    "explanation": "Passer ready à false fait renvoyer 503 par le point de santé, afin que les répartiteurs de charge cessent d'envoyer du nouveau trafic.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Quels fichiers le générateur crée-t-il ?\n\n```\n// express myapp\n// cd myapp && npm install\n```",
    "options": [
      "Uniquement index.js et package.json",
      "app.js, bin/www, routes/ et views/",
      "Uniquement un Dockerfile",
      "Un schéma de base de données et les routes uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Le squelette généré comprend app.js, un lanceur bin/www, et des répertoires de routes et de vues.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Quelle commande utilise les modèles EJS ?\n\n```\nexpress --view=ejs myapp\n```",
    "options": [
      "express myapp ejs",
      "express -ejs myapp",
      "express --view=ejs myapp",
      "express --engine=ejs myapp"
    ],
    "correctIndex": 2,
    "explanation": "L'option --view sélectionne le moteur de modèles utilisé par l'application générée.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Quelle ligne émet la requête ?\n\n```\nconst request = require(\"supertest\");\nrequest(app).get(\"/\").expect(200, done);\n```",
    "options": [
      "request(app).get(\"/\")",
      "app.listen(3000)",
      "http.createServer(app)",
      "express.Router()"
    ],
    "correctIndex": 0,
    "explanation": "Supertest prend la fonction d'application et construit une requête pour le chemin et la méthode donnés.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Que vérifie cette assertion ?\n\n```\nrequest(app).post(\"/echo\").send({ a: 1 })\n  .expect(200)\n  .expect({ a: 1 }, done);\n```",
    "options": [
      "Uniquement le code de statut",
      "Uniquement l'en-tête Content-Type",
      "Que la route est absente",
      "Le statut 200 et un corps JSON égal à { a: 1 }"
    ],
    "correctIndex": 3,
    "explanation": "Le premier expect vérifie le statut, et le second compare le corps de réponse analysé à l'objet donné.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "json"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Comment cette application doit-elle être démarrée en production ?\n\n```\n// app.js reads process.env.PORT\napp.listen(process.env.PORT || 3000);\n```",
    "options": [
      "node --inspect app.js",
      "NODE_ENV=production node app.js",
      "npm install production",
      "NODE_ENV=test node app.js"
    ],
    "correctIndex": 1,
    "explanation": "Définir NODE_ENV à production active les optimisations d'Express telles que le cache des modèles et des erreurs moins verbeuses.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Que fournit ce paramètre derrière Nginx ?\n\n```\napp.set(\"trust proxy\", 1);\napp.listen(3000);\n```",
    "options": [
      "Il désactive le proxy",
      "Il change le port en 80",
      "Il permet à Express d'honorer l'adresse du client transférée",
      "Il compresse les réponses"
    ],
    "correctIndex": 2,
    "explanation": "trust proxy permet aux propriétés de la requête de refléter les informations du client d'origine transférées par le proxy inverse.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "proxy"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Quel format donne des journaux de style Apache ?\n\n```\napp.use(morgan(\"combined\"));\n```",
    "options": [
      "combined",
      "tiny",
      "short",
      "dev"
    ],
    "correctIndex": 0,
    "explanation": "Le préréglage combined journalise les requêtes au format combiné d'Apache.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Où morgan écrit-il par défaut ?\n\n```\napp.use(morgan(\"tiny\"));\n```",
    "options": [
      "Le corps de la réponse",
      "Un fichier nommé access.log",
      "stderr",
      "stdout"
    ],
    "correctIndex": 3,
    "explanation": "Morgan utilise par défaut process.stdout, bien qu'un flux personnalisé puisse être fourni.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Que fait ce middleware ?\n\n```\napp.use(compression());\napp.get(\"/data\", (req, res) => res.json(bigObject));\n```",
    "options": [
      "Il chiffre la réponse",
      "Il compresse le corps de la réponse",
      "Il met en cache le résultat de la route",
      "Il limite la taille des requêtes"
    ],
    "correctIndex": 1,
    "explanation": "La compression gzipe les corps des réponses lorsque le client le prend en charge, ce qui réduit la taille de la charge utile.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Quelle ligne met en cache les modèles compilés ?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"view cache\", true);\n```",
    "options": [
      "app.set(\"etag\", false)",
      "app.use(express.static(\"views\"))",
      "app.set(\"view cache\", true)",
      "app.disable(\"view cache\")"
    ],
    "correctIndex": 2,
    "explanation": "Activer le cache de vues stocke les modèles compilés afin qu'ils ne soient pas recompilés à chaque requête.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "views"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Quel import type le gestionnaire ci-dessous ?\n\n```\nimport { Request, Response } from \"express\";\napp.get(\"/\", (req: Request, res: Response) => {\n  res.send(\"ok\");\n});\n```",
    "options": [
      "Request et Response depuis express",
      "fs et path",
      "string et number",
      "any et void"
    ],
    "correctIndex": 0,
    "explanation": "Les déclarations de types d'Express fournissent les interfaces Request et Response pour des gestionnaires de routes typés.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Quel package installe les définitions de types ?\\nnpm install --save-dev @types/express",
    "options": [
      "express-types",
      "typescript-express",
      "@types/express",
      "@express/types"
    ],
    "correctIndex": 2,
    "explanation": "Le package DefinitelyTyped @types/express fournit les déclarations TypeScript pour Express.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé pour GET /a ?\n\n```\napp.use((req, res, next) => { console.log(\"one\"); next(); });\napp.get(\"/a\", (req, res) => { console.log(\"two\"); res.send(\"ok\"); });\n```",
    "options": [
      "two puis one",
      "two uniquement",
      "one uniquement",
      "one puis two"
    ],
    "correctIndex": 3,
    "explanation": "Les middlewares s'exécutent dans l'ordre d'enregistrement : le journaliseur affiche donc one avant que la route n'affiche two.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "mounting"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Quel gestionnaire intercepte l'erreur ?\n\n```\napp.get(\"/bad\", (req, res, next) => next(new Error(\"bad\")));\napp.use((err, req, res, next) => res.status(400).send(err.message));\n```",
    "options": [
      "Le gestionnaire de route lui-même",
      "Le middleware à quatre arguments",
      "express.static",
      "Un moteur de modèles"
    ],
    "correctIndex": 1,
    "explanation": "Appeler next avec une Error saute les middlewares ordinaires et atteint le gestionnaire d'erreurs à quatre arguments.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Que renvoie GET /api/users ?\n\n```\nconst router = express.Router();\nrouter.get(\"/users\", (req, res) => res.json([]));\napp.use(\"/api\", router);\n```",
    "options": [
      "Un tableau JSON vide",
      "404 Introuvable",
      "La chaîne api",
      "Une erreur 500"
    ],
    "correctIndex": 0,
    "explanation": "La route du routeur est montée sous /api : GET /api/users exécute donc le gestionnaire et renvoie un tableau vide.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour GET /users/42 ?\n\n```\napp.get(\"/users/:id\", (req, res) => res.send(req.params.id));\n```",
    "options": [
      ":id",
      "undefined",
      "42",
      "404 Introuvable"
    ],
    "correctIndex": 2,
    "explanation": "Le segment :id capture 42, lu depuis req.params.id.",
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
    "question": "Qu'est-ce qui est envoyé pour GET /search?q=node ?\n\n```\napp.get(\"/search\", (req, res) => res.send(req.query.q));\n```",
    "options": [
      "?q=node",
      "node",
      "undefined",
      "Une erreur 500"
    ],
    "correctIndex": 1,
    "explanation": "req.query.q contient la valeur analysée de la chaîne de requête, node.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Que contient req.body pour un POST JSON ?\n\n```\napp.use(express.json());\napp.post(\"/echo\", (req, res) => res.json(req.body));\n// body: { \"x\": 1 }\n```",
    "options": [
      "Un objet vide",
      "undefined",
      "Une chaîne brute",
      "Un objet avec x égal à 1"
    ],
    "correctIndex": 3,
    "explanation": "express.json analyse le corps JSON dans req.body : la réponse fait donc écho de l'objet.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "json"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Quel middleware analyse les POST de formulaires HTML ?\n\n```\napp.use(express.urlencoded({ extended: true }));\n```",
    "options": [
      "express.urlencoded",
      "express.json",
      "express.static",
      "morgan"
    ],
    "correctIndex": 0,
    "explanation": "L'analyseur urlencoded traite les corps application/x-www-form-urlencoded et remplit req.body.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Quelle option accepte un seul fichier téléversé nommé avatar ?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/upload\", upload.single(\"avatar\"), (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "upload.none()",
      "upload.array(\"avatar\")",
      "upload.single(\"avatar\")",
      "upload.fields(\"avatar\")"
    ],
    "correctIndex": 2,
    "explanation": "single() accepte exactement un champ de fichier et l'expose sous req.file.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Qu'ajoute ce middleware à la requête ?\n\n```\napp.use(session({ secret: \"s\", resave: false,\n  saveUninitialized: false }));\n```",
    "options": [
      "req.cookies",
      "req.session",
      "req.user",
      "req.body"
    ],
    "correctIndex": 1,
    "explanation": "express-session crée req.session afin que les gestionnaires puissent lire et écrire des données de session propres à l'utilisateur.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Quel en-tête est ajouté par défaut ?\n\n```\napp.use(cors());\n```",
    "options": [
      "Content-Encoding: gzip",
      "X-Powered-By: Express",
      "Set-Cookie: sid",
      "Access-Control-Allow-Origin: *"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware cors autorise toutes les origines par défaut en définissant Access-Control-Allow-Origin à *.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Quel en-tête helmet peut-il définir ?\n\n```\napp.use(helmet());\n```",
    "options": [
      "X-Content-Type-Options: nosniff",
      "X-Powered-By: Express",
      "Server: nginx",
      "Allow: GET"
    ],
    "correctIndex": 0,
    "explanation": "Helmet définit X-Content-Type-Options à nosniff, ainsi que d'autres en-têtes protecteurs.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Qu'est-ce qui est servi pour GET /style.css ?\n\n```\napp.use(express.static(\"public\"));\n```",
    "options": [
      "views/style.css",
      "404 Introuvable",
      "public/style.css",
      "La réponse de la route racine"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware statique associe le chemin de l'URL à un fichier du répertoire configuré.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "static-assets"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Quel moteur rend la vue ?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "ejs",
      "pug",
      "handlebars",
      "mustache"
    ],
    "correctIndex": 1,
    "explanation": "Le paramètre view engine sélectionne pug pour les appels res.render sans extension explicite.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Quel cookie le JavaScript côté client ne peut-il pas lire ?\n\n```\nres.cookie(\"sid\", \"abc\", { httpOnly: true });\n```",
    "options": [
      "Aucun",
      "Tous les cookies",
      "Uniquement les cookies secure",
      "sid"
    ],
    "correctIndex": 3,
    "explanation": "L'indicateur httpOnly restreint le cookie sid aux requêtes HTTP, en le cachant de document.cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Que limite ceci ?\n\n```\napp.use(rateLimit({ windowMs: 60000, max: 5 }));\n```",
    "options": [
      "Cinq requêtes par minute et par client",
      "Cinq requêtes par seconde au niveau global",
      "Soixante requêtes par minute",
      "Uniquement les connexions échouées"
    ],
    "correctIndex": 0,
    "explanation": "windowMs vaut 60000 millisecondes et max vaut 5 : chaque client peut donc envoyer cinq requêtes par minute.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "security"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Quel statut cette route envoie-t-elle en cas d'échec ?\n\n```\napp.post(\"/login\", (req, res) => {\n  if (!valid(req.body)) return res.status(401).send(\"no\");\n  res.send(\"yes\");\n});\n```",
    "options": [
      "200 OK",
      "301 Déplacé",
      "401 Non autorisé",
      "500 Erreur interne du serveur"
    ],
    "correctIndex": 2,
    "explanation": "Le statut 401 indique qu'une authentification est requise ou a échoué.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Que passport.use enregistre-t-il ?\n\n```\npassport.use(new LocalStrategy(verify));\n```",
    "options": [
      "Un moteur de vues",
      "Une stratégie",
      "Un répertoire statique",
      "Un journaliseur de requêtes"
    ],
    "correctIndex": 1,
    "explanation": "passport.use enregistre une stratégie d'authentification qui vérifie les identifiants des requêtes.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Quel export un moteur personnalisé fournit-il ?\n\n```\n// my-engine.js\nexports.__express = function (path, options, cb) {\n  cb(null, \"<h1>ok</h1>\");\n};\n```",
    "options": [
      "render",
      "compile",
      "engine",
      "__express"
    ],
    "correctIndex": 3,
    "explanation": "Express charge les moteurs personnalisés via leur fonction exportée __express, avec une signature à rappel.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Quelle variable est visible dans le modèle ?\n\n```\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "site",
      "Aucune",
      "Uniquement les variables locales intégrées",
      "Uniquement req"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs d'app.locals sont fusionnées dans les variables locales du modèle : site est donc disponible pendant le rendu.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour GET /a/b ?\n\n```\napp.get(\"/a/b\", (req, res) => res.send(req.path));\n```",
    "options": [
      "/b",
      "a/b",
      "/a/b",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "req.path est la partie chemin de l'URL de la requête, sans la chaîne de requête : elle vaut donc /a/b.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Que définit cette ligne ?\n\n```\napp.set(\"port\", process.env.PORT || 3000);\n```",
    "options": [
      "Un paramètre de route",
      "Un paramètre d'application nommé port",
      "Un en-tête de réponse",
      "Une option de cookie"
    ],
    "correctIndex": 1,
    "explanation": "app.set stocke un paramètre nommé sur l'application, que d'autre code peut lire avec app.get.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Quel statut est envoyé ?\n\n```\napp.get(\"/missing\", (req, res) => res.status(404).send(\"gone\"));\n```",
    "options": [
      "200",
      "302",
      "500",
      "404"
    ],
    "correctIndex": 3,
    "explanation": "res.status définit le code de statut à 404 avant que send n'écrive le corps.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour GET /err ?\n\n```\napp.get(\"/err\", (req, res, next) => next(\"oops\"));\napp.use((err, req, res, next) => res.status(500).send(String(err)));\n```",
    "options": [
      "500 avec oops",
      "404 Introuvable",
      "200 avec oops",
      "Une exception non interceptée"
    ],
    "correctIndex": 0,
    "explanation": "Passer une valeur à next invoque le middleware d'erreurs, qui envoie la chaîne comme corps de la réponse 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Quel en-tête est supprimé ?\n\n```\napp.disable(\"x-powered-by\");\n```",
    "options": [
      "Content-Type",
      "Date",
      "X-Powered-By",
      "Content-Length"
    ],
    "correctIndex": 2,
    "explanation": "La désactivation du paramètre x-powered-by empêche Express d'ajouter l'en-tête de réponse X-Powered-By.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "app"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Que fournit ce point de terminaison ?\n\n```\napp.get(\"/healthz\", (req, res) => res.status(200).send(\"ok\"));\n```",
    "options": [
      "Un gestionnaire 404",
      "Une réponse de vivacité avec le statut 200",
      "Une redirection vers /",
      "Un signal d'arrêt"
    ],
    "correctIndex": 1,
    "explanation": "Un point de santé renvoyant 200 permet aux orchestrateurs de savoir que le processus est vivant et prêt à servir du trafic.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Comment app.get distingue-t-il la lecture d'un paramètre de l'enregistrement d'une route ?",
    "options": [
      "Un seul argument lit un paramètre ; un chemin plus un gestionnaire enregistre une route GET",
      "Le nombre d'arguments n'a jamais d'importance, les deux enregistrent des routes",
      "Un paramètre n'est lu que lorsque le gestionnaire est une chaîne",
      "app.get enregistre toujours une route et les paramètres utilisent seulement app.set"
    ],
    "correctIndex": 0,
    "explanation": "app.get(name) avec un seul argument renvoie un paramètre d'application, tandis que app.get(path, handler) enregistre une route GET. Le nombre d'arguments de l'appel décide du comportement applicable.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Que se passe-t-il après app.set(\"case sensitive routing\", true) ?",
    "options": [
      "Toutes les routes sont supprimées et doivent être réenregistrées",
      "Les chemins /Users et /users sont traités comme des routes différentes",
      "Les chaînes de requête deviennent sensibles à la casse",
      "Seules les routes POST continuent de fonctionner"
    ],
    "correctIndex": 1,
    "explanation": "L'activation du routage sensible à la casse fait comparer les segments de chemin par Express en tenant compte de la casse. Par défaut, le routage est insensible à la casse, si bien que les différences de casse dans un chemin sont ignorées.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Que fait next(\"route\") dans un gestionnaire de route ?",
    "options": [
      "Il redémarre toute la pile de middlewares depuis la première couche",
      "Il envoie immédiatement la réponse du gestionnaire de route correspondant",
      "Il saute les gestionnaires restants de la route actuelle et continue vers la route correspondante suivante",
      "Il lance une erreur traitée comme une réponse 500"
    ],
    "correctIndex": 2,
    "explanation": "Passer la chaîne \"route\" à next saute le reste des callbacks de la route actuelle pour cette requête. Express cherche ensuite la route correspondante suivante au lieu du middleware suivant.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "D'où vient req.hostname dans un déploiement derrière un proxy ?",
    "options": [
      "Toujours de l'adresse du pair de la connexion TCP",
      "Uniquement d'un champ du corps nommé host",
      "Du segment de chemin situé avant le premier slash",
      "De l'en-tête Host, ou de X-Forwarded-Host lorsque trust proxy lui fait confiance"
    ],
    "correctIndex": 3,
    "explanation": "req.hostname est analysé à partir de l'en-tête Host. Lorsque trust proxy est activé, Express fait plutôt confiance à X-Forwarded-Host, de sorte que la valeur reflète l'hôte vu par les clients.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "proxy"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Quel corps res.sendStatus(200) envoie-t-il ?",
    "options": [
      "La phrase de raison en texte clair OK avec le statut 200",
      "Un corps vide avec le statut 200",
      "Un objet JSON décrivant le statut",
      "Le chemin de la requête avec le statut 200"
    ],
    "correctIndex": 0,
    "explanation": "sendStatus définit le code de statut et envoie la phrase de raison standard comme corps, de sorte que 200 produit le texte OK. C'est un raccourci pour définir le statut et envoyer cette phrase.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Pourquoi un Router peut-il être passé directement à app.use(\"/api\", router) ?",
    "options": [
      "app.use convertit automatiquement les objets simples en routeurs",
      "Un Router est lui-même une fonction middleware avec la signature (req, res, next)",
      "Les routeurs ne fonctionnent qu'après l'appel à app.listen",
      "app.use enregistre un serveur HTTP distinct pour le routeur"
    ],
    "correctIndex": 1,
    "explanation": "express.Router() renvoie une fonction middleware qui gère en interne sa propre pile de routes. Parce qu'elle a la signature d'un middleware, app.use peut la monter comme tout autre middleware.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "middleware"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Que fait différemment le gestionnaire d'erreurs par défaut lorsque NODE_ENV vaut production ?",
    "options": [
      "Il renvoie un statut 200 pour chaque erreur",
      "Il désactive tous les middlewares de gestion d'erreurs",
      "Il omet la trace de la pile de la réponse d'erreur HTML",
      "Il réessaie automatiquement le gestionnaire en échec"
    ],
    "correctIndex": 2,
    "explanation": "Le gestionnaire final intégré masque la trace de la pile en production afin de ne pas divulguer les internes aux clients. En développement, il l'inclut pour faciliter le débogage.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "deployment"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Qu'est-ce qui ne va pas si le dossier statique est donné sous un nom relatif simple comme \"public\" ?",
    "options": [
      "Il est toujours résolu par rapport au fichier qui appelle express.static",
      "Express refuse entièrement les chemins relatifs",
      "Il cherche d'abord dans le dossier node_modules",
      "Il est résolu par rapport à process.cwd(), le répertoire de travail doit donc être la racine du projet"
    ],
    "correctIndex": 3,
    "explanation": "express.static résout une racine relative par rapport au répertoire de travail actuel, et non à l'emplacement du fichier source. Les applications construisent donc généralement un chemin absolu avec path.join(__dirname, \"public\") pour être indépendantes du répertoire de lancement.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Que capture un paramètre nommé tel que :id dans /user/:id ?",
    "options": [
      "Exactement un segment de chemin, jusqu'au slash suivant",
      "Tout ce qui suit /user/, y compris les slashes",
      "Toute la chaîne de requête",
      "Uniquement du texte numérique, jamais des mots"
    ],
    "correctIndex": 0,
    "explanation": "Un paramètre de route nommé correspond à un seul segment de chemin et s'arrête au slash suivant. Capturer le reste, y compris les slashes, requiert plutôt un motif générique.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Que change app.set(\"query parser\", \"simple\") ?",
    "options": [
      "Il désactive entièrement les paramètres de route",
      "L'analyse de la requête utilise le module querystring plat au lieu de l'analyse imbriquée de qs",
      "Il encode les valeurs de la requête avant que les gestionnaires ne les voient",
      "Il déplace les valeurs de la requête dans req.params"
    ],
    "correctIndex": 1,
    "explanation": "L'analyseur simple utilise querystring de Node, produisant des clés plates. Le défaut étendu utilise qs, qui comprend la syntaxe imbriquée entre crochets telle que a[b]=1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Quel analyseur de corps intégré laisse le corps sous forme de Buffer ?",
    "options": [
      "express.json()",
      "express.urlencoded()",
      "express.raw()",
      "express.text()"
    ],
    "correctIndex": 2,
    "explanation": "express.raw() collecte le corps sans le décoder et expose req.body sous forme de Buffer. express.text() le décode plutôt en chaîne.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Que rejette l'option strict d'express.json() (sa valeur par défaut) ?",
    "options": [
      "Tout corps JSON de plus de 100 kb",
      "Le JSON envoyé sans jeu de caractères",
      "Les clés en double dans un objet JSON",
      "Les primitifs de premier niveau tels que 42 ou \"text\", n'autorisant que des objets et des tableaux"
    ],
    "correctIndex": 3,
    "explanation": "Avec strict activé, l'analyseur JSON n'accepte que des tableaux et des objets de premier niveau. Un corps primitif simple est rejeté comme JSON invalide pour cet analyseur.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Que contrôle l'option parameterLimit d'express.urlencoded() ?",
    "options": [
      "Le nombre maximum de paires clé=valeur acceptées dans un corps",
      "La longueur de la valeur unique la plus longue",
      "Le nombre de routes pouvant lire le corps",
      "La taille maximale du fichier téléversé"
    ],
    "correctIndex": 0,
    "explanation": "parameterLimit plafonne le nombre de paramètres que l'analyseur urlencoded traitera à partir d'un seul corps. Les corps qui le dépassent sont rejetés, ce qui limite les abus via d'énormes envois de formulaires.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Que conserve le stockage en mémoire de multer pour un fichier téléversé ?",
    "options": [
      "Uniquement le nom de fichier d'origine",
      "Le contenu du fichier dans req.file.buffer conservé en mémoire",
      "Un chemin temporaire sur disque",
      "Une image miniature redimensionnée"
    ],
    "correctIndex": 1,
    "explanation": "Avec le stockage en mémoire, multer stocke les octets téléversés dans req.file.buffer au lieu de les écrire sur disque. Cela convient aux pipelines qui traitent ou transmettent le fichier sans le persister.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Dans express-validator, que renvoie matchedData(req) ?",
    "options": [
      "Chaque en-tête envoyé avec la requête",
      "Le corps brut non analysé de la requête",
      "Uniquement les champs couverts par les chaînes de validation, après l'exécution des assainisseurs",
      "Une liste d'enregistrements de base de données correspondant à la requête"
    ],
    "correctIndex": 2,
    "explanation": "matchedData extrait les champs que les chaînes de validation ont réellement traités, assainisseurs appliqués. Les champs supplémentaires non validés envoyés par le client sont laissés de côté.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "request"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Qu'apparaît-il dans req.signedCookies lorsqu'un cookie signé échoue à la vérification ?",
    "options": [
      "La valeur décodée comme si elle n'était pas signée",
      "Le cookie est déplacé silencieusement dans req.cookies",
      "Une exception est lancée pour toute la requête",
      "La clé avec la valeur false, marquant la signature comme invalide"
    ],
    "correctIndex": 3,
    "explanation": "cookie-parser vérifie les cookies signés et signale les échecs en définissant cette clé à false dans req.signedCookies. Les gestionnaires peuvent ainsi rejeter les cookies falsifiés.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Que peut contenir le paramètre views en dehors d'une seule chaîne de répertoire ?",
    "options": [
      "Un tableau de répertoires recherchés dans l'ordre pour le template",
      "Un numéro de port pour le serveur de templates",
      "Uniquement une URL pointant vers un CDN",
      "Une fonction qui rend les templates elle-même"
    ],
    "correctIndex": 0,
    "explanation": "Le paramètre views accepte un tableau de dossiers, et Express les recherche dans l'ordre lors de la résolution d'un nom de vue. Cela permet de superposer des templates de thème aux templates de l'application.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Comment Express trouve-t-il le moteur pour res.render(\"index\") lorsqu'aucun moteur n'a été enregistré pour l'extension ?",
    "options": [
      "Il utilise un moteur de rendu HTML intégré",
      "Il requiert le module nommé par le paramètre view engine et utilise son export __express",
      "Il télécharge le moteur au moment de l'exécution",
      "Il traite le template comme du texte brut inchangé"
    ],
    "correctIndex": 1,
    "explanation": "Pour une extension non enregistrée, Express charge le paquet nommé par le paramètre view engine, par exemple pug, et appelle sa fonction __express. L'enregistrement avec app.engine remplace cette recherche.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Pourquoi définir des valeurs sur res.locals dans un middleware enregistré avant les routes ?",
    "options": [
      "Elles sont partagées avec chaque requête ultérieure",
      "Elles sont écrites dans une base de données par Express",
      "Elles deviennent disponibles pour les templates rendus ensuite dans la même requête",
      "Elles remplacent les en-têtes de la requête"
    ],
    "correctIndex": 2,
    "explanation": "res.locals est limité à un seul cycle de réponse, de sorte qu'un middleware peut remplir des valeurs que les gestionnaires de routes et leurs templates lisent ensuite pendant cette même requête.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "middleware"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Qu'accomplit le fait de mettre l'option index d'express.static à false ?",
    "options": [
      "Il désactive tout le middleware statique",
      "Il interdit les fichiers index.html partout",
      "Il arrête la génération d'ETag",
      "Une requête pour un répertoire ne sert plus de fichier index et passe à la suite ou renvoie 403"
    ],
    "correctIndex": 3,
    "explanation": "Par défaut, serve-static sert index.html pour les requêtes de répertoire. Mettre index à false désactive ce comportement afin que les requêtes de répertoire ne reçoivent pas de fichier index en réponse.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Pourquoi régénérer un identifiant de session lorsqu'un utilisateur se connecte ?",
    "options": [
      "Pour se défendre contre la fixation de session avec un identifiant d'avant la connexion",
      "Pour changer automatiquement le schéma de la base de données",
      "Pour rendre les cookies plus gros et plus difficiles à voler",
      "Pour supprimer le besoin d'un secret de session"
    ],
    "correctIndex": 0,
    "explanation": "Régénérer l'identifiant de session à la connexion empêche un attaquant qui a fixé l'identifiant anonyme antérieur de le réutiliser après l'authentification. La session authentifiée reçoit un identifiant neuf.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Que décide passport.serializeUser ?",
    "options": [
      "Quelles portées OAuth demander",
      "Quelle valeur minimale est stockée dans la session pour identifier l'utilisateur plus tard",
      "L'algorithme de hachage des mots de passe",
      "Quelles routes exigent une connexion"
    ],
    "correctIndex": 1,
    "explanation": "serializeUser choisit la valeur, couramment l'identifiant de l'utilisateur, écrite dans la session. Lors des requêtes suivantes, deserializeUser reconvertit cette valeur stockée en objet utilisateur.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "sessions"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Quand expire un cookie de session sans maxAge explicite ?",
    "options": [
      "Après exactement 24 heures",
      "Lorsque le serveur redémarre",
      "Lorsque le navigateur se ferme, comme un cookie de session de navigateur",
      "Jamais, les cookies HTTP sont permanents sans maxAge"
    ],
    "correctIndex": 2,
    "explanation": "Sans Expires ni Max-Age, un cookie est un cookie de session conservé seulement tant que le navigateur fonctionne. Le magasin de sessions peut conserver les données serveur plus longtemps, mais le navigateur supprime le cookie à la fermeture.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Pourquoi une requête cross-origin avec identifiants échoue-t-elle avec l'origine cors définie sur le caractère générique ?",
    "options": [
      "Les navigateurs ignorent entièrement CORS pour les requêtes avec identifiants",
      "Le paquet cors refuse de démarrer avec un caractère générique",
      "Les réponses avec identifiants doivent utiliser des corps JSON",
      "Les navigateurs rejettent Access-Control-Allow-Origin * associé à des identifiants, une origine précise doit donc être reflétée"
    ],
    "correctIndex": 3,
    "explanation": "Pour les requêtes avec identifiants, les navigateurs n'acceptent pas une origine autorisée générique. Le serveur doit renvoyer une origine de confiance précise et envoyer l'en-tête autorisant les identifiants.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Contre quoi helmet frameguard (X-Frame-Options) protège-t-il ?",
    "options": [
      "Le clickjacking par des pages encadrant ce site dans une iframe",
      "L'injection SQL dans les gestionnaires de routes",
      "Les tentatives de connexion par force brute",
      "La rétention de connexions de type slow loris"
    ],
    "correctIndex": 0,
    "explanation": "X-Frame-Options indique aux navigateurs si la page peut être encadrée. Refuser l'encadrement empêche les attaques de clickjacking qui superposent la vraie page dans un cadre attaquant.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Que l'option standardHeaders d'express-rate-limit ajoute-t-elle aux réponses ?",
    "options": [
      "Un palier gratuit de requêtes supplémentaires",
      "Des en-têtes RateLimit décrivant la limite, le nombre restant et le moment de réinitialisation",
      "Une réponse 200 automatique après la limite",
      "Des cookies de session pour les clients limités"
    ],
    "correctIndex": 1,
    "explanation": "Avec standardHeaders activé, le limiteur envoie les en-têtes RateLimit-Limit, RateLimit-Remaining et RateLimit-Reset. Les clients peuvent s'adapter avant d'être bridés au lieu de découvrir la limite seulement via un 429.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "response"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Où TLS est-il habituellement terminé pour une application Express déployée ?",
    "options": [
      "Dans chaque gestionnaire de route",
      "En installant des certificats dans les options d'express.json",
      "Auprès d'un proxy inverse devant l'application, qui transmet du HTTP simple à Express",
      "Par le moteur de vues avant le rendu"
    ],
    "correctIndex": 2,
    "explanation": "Un proxy inverse tel que Nginx ou un répartiteur de charge cloud termine couramment TLS et transmet du HTTP à Express sur un port privé. Express fonctionne alors normalement sans gérer lui-même les certificats.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Lorsqu'une sous-application est montée avec app.use(\"/admin\", admin), que se passe-t-il pour le middleware parent enregistré après ce montage ?",
    "options": [
      "Il s'exécute toujours avant la sous-application",
      "Il est copié définitivement dans la sous-application",
      "Express rejette le middleware après un montage de sous-application",
      "Il ne s'exécute que si la sous-application rend le contrôle en appelant next vers le parent"
    ],
    "correctIndex": 3,
    "explanation": "L'ordre d'enregistrement régit toujours l'exécution au-delà de la frontière de montage. Le middleware situé après le montage ne s'exécute que lorsque la sous-application ne répond pas et repasse la requête vers l'extérieur.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Quels chemins un seul appel app.use peut-il couvrir en passant un tableau de chemins de montage ?",
    "options": [
      "Plusieurs préfixes à la fois, tels que [\"/a\", \"/b\"], pour le même middleware ou routeur",
      "Uniquement les chemins contenant un fragment d'URL",
      "Les chemins d'une application complètement différente",
      "Uniquement le chemin racine exact répété"
    ],
    "correctIndex": 0,
    "explanation": "app.use accepte un tableau de chemins et monte le middleware ou le routeur à chacun d'eux. Une frontière de segment de chemin s'applique toujours, si bien que \"/a\" correspond à \"/a\" et \"/a/...\" mais pas à \"/ab\".",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Dans Express 5, la gestion automatique des promesses rejetées s'applique-t-elle aussi aux middlewares async passés à app.use ?",
    "options": [
      "Non, les middlewares async sont silencieusement ignorés",
      "Oui, un middleware async rejeté est transmis aux gestionnaires d'erreurs comme les gestionnaires de routes",
      "Uniquement lorsque le middleware est enregistré avec app.get",
      "Uniquement en mode production"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 transmet les promesses rejetées des couches en général, y compris les middlewares async enregistrés avec app.use. L'erreur suit alors son cours vers le middleware de gestion d'erreurs suivant.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "middleware"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Lorsque res.write(chunk) renvoie false pendant la diffusion d'une grande réponse, que doit faire l'émetteur ?",
    "options": [
      "Appeler immédiatement res.end() pour vider",
      "Répéter les écritures plus vite en ignorant la valeur renvoyée",
      "Mettre l'écriture en pause jusqu'à l'événement drain, en respectant la contre-pression",
      "Convertir le flux en un seul appel res.send"
    ],
    "correctIndex": 2,
    "explanation": "Un retour false de write signale que le tampon interne dépasse son seuil élevé (high-water mark). Attendre drain évite de mettre en mémoire tampon toute la charge utile.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Quels noms de sous-réseaux prédéfinis trust proxy peut-il accepter comme chaînes ?",
    "options": [
      "\"internal\", \"external\" et \"cloud\"",
      "\"local\", \"remote\" et \"global\"",
      "\"private\" et \"public\" uniquement",
      "\"loopback\", \"linklocal\" et \"uniquelocal\""
    ],
    "correctIndex": 3,
    "explanation": "Outre des adresses explicites, Express accepte les noms prédéfinis loopback, linklocal et uniquelocal pour les plages de proxy de confiance. Ils couvrent respectivement 127.0.0.0/8, le link-local et les blocs d'adresses privées.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Dans Node moderne, quelle propriété du cluster indique si le processus actuel est le primaire qui crée les travailleurs ?",
    "options": [
      "cluster.isPrimary (cluster.isMaster est son ancien alias)",
      "cluster.isWorkerOnly",
      "cluster.isLeader",
      "process.isPrimary"
    ],
    "correctIndex": 0,
    "explanation": "cluster.isPrimary est le nom actuel du processus créateur, avec isMaster conservé comme alias. Les travailleurs vérifient la condition opposée et poursuivent l'exécution de l'application.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Comment les contrôles de disponibilité et de vivacité doivent-ils différer pendant l'arrêt d'un processus Express ?",
    "options": [
      "Les deux doivent échouer dès l'arrivée d'un signal",
      "La disponibilité doit échouer pour que les répartiteurs de charge cessent d'envoyer du trafic, tandis que la vivacité reste saine jusqu'à la sortie",
      "La vivacité doit échouer tôt et la disponibilité rester saine",
      "Aucun des deux points de terminaison ne compte pendant l'arrêt"
    ],
    "correctIndex": 1,
    "explanation": "Pendant le drainage, les sondes de disponibilité doivent commencer à échouer pour qu'aucun nouveau trafic n'arrive, tandis que la vivacité reste active jusqu'à la sortie effective du processus. Les confondre provoque des redémarrages prématurés ou du trafic vers une instance moribonde.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Dans une application Express générée, où le code d'écoute du point d'entrée bin/www est-il placé ?",
    "options": [
      "Dans le template de vue",
      "Dans chaque fichier de routeur",
      "Dans bin/www lui-même, qui requiert l'application et démarre le serveur HTTP",
      "Uniquement dans les scripts de package.json"
    ],
    "correctIndex": 2,
    "explanation": "Le générateur place l'amorçage du serveur dans bin/www : il requiert l'application, normalise le port, crée le serveur HTTP et appelle listen. Le module d'application lui-même reste sans listen et testable.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Pourquoi séparer le module d'application Express de l'appel listen lorsqu'on utilise supertest ?",
    "options": [
      "supertest requiert d'abord une connexion à la base de données",
      "Cela fait tourner chaque test en mode production",
      "C'est nécessaire pour le rendu de vues dans les tests",
      "Les tests peuvent lier un port éphémère via l'application exportée et éviter les conflits de ports"
    ],
    "correctIndex": 3,
    "explanation": "Une application exportée sans appel listen permet à supertest de la piloter en processus sur un port éphémère. Des ports fixes dans les tests provoquent des collisions et des exécutions parallèles capricieuses.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Pourquoi une application Express déployée doit-elle lire son port depuis process.env.PORT ?",
    "options": [
      "Les plateformes d'hébergement attribuent le port dynamiquement et attendent que l'application s'y lie",
      "Express interdit les ports littéraux supérieurs à 1024",
      "La variable PORT active automatiquement HTTPS",
      "Cela bascule l'application en mode cluster"
    ],
    "correctIndex": 0,
    "explanation": "Les plateformes telles que les fournisseurs de PaaS injectent un port choisi via PORT et y routent le trafic. Coder 3000 en dur signifie que la plateforme ne peut pas atteindre le processus.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Que signale le jeton morgan :response-time ?",
    "options": [
      "Le temps écoulé depuis le démarrage du serveur",
      "Le temps nécessaire pour générer la réponse, en millisecondes",
      "Le TTL du cookie de session",
      "Le temps restant de la fenêtre de limitation de débit"
    ],
    "correctIndex": 1,
    "explanation": "Le jeton :response-time mesure le temps de traitement écoulé pour la requête. L'inclure dans une chaîne de format personnalisée aide à repérer les points de terminaison lents dans les journaux.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Pourquoi les ressources statiques avec empreinte conviennent-elles à de très longues durées Cache-Control ?",
    "options": [
      "De longues durées désactivent automatiquement les ETags",
      "Les navigateurs refusent de mettre en cache les fichiers sans empreinte",
      "Un nouveau déploiement change le nom de fichier, les copies en cache sous les anciens noms ne seront donc simplement plus jamais demandées",
      "Express exige de longues durées en production"
    ],
    "correctIndex": 2,
    "explanation": "Lorsqu'un hachage de contenu fait partie du nom de fichier, un contenu modifié obtient une nouvelle URL. Les anciennes copies en cache deviennent inaccessibles par nom, les ressources peuvent donc utiliser en toute sécurité un cache long et immuable.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "static-assets"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Pour Response<T> dans les types Express TypeScript, que décrit le premier argument de type ?",
    "options": [
      "La forme de la requête (query)",
      "L'union des méthodes HTTP",
      "Les noms des paramètres de route",
      "Le type du corps de la réponse"
    ],
    "correctIndex": 3,
    "explanation": "Les génériques de Response sont ordonnés ResBody, ReqBody, ReqParams et Query. Le premier argument type donc ce qui sera envoyé via res.json et les méthodes associées.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "response"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Que renvoie app.get(\"env\") lorsque NODE_ENV n'est pas défini ?",
    "options": [
      "\"development\"",
      "\"production\"",
      "\"test\"",
      "undefined dans tous les cas"
    ],
    "correctIndex": 0,
    "explanation": "Le paramètre env vaut par défaut la variable d'environnement NODE_ENV, avec repli sur development. De nombreux comportements, comme le cache de vues et les traces d'erreurs, dépendent de cette valeur.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "deployment"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Comment les slashes finaux sont-ils traités par défaut dans le routage Express ?",
    "options": [
      "/users/ renvoie toujours 404",
      "Un slash final est ignoré sauf si le routage strict est activé",
      "Il redirige définitivement vers le chemin sans slash",
      "Il est conservé comme paramètre de route vide"
    ],
    "correctIndex": 1,
    "explanation": "Le routage non strict traite /users et /users/ comme équivalents. L'activation du routage strict rend le slash final significatif et distingue les deux chemins.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Que devient le middleware normal (non erreur) après un appel next(err) ?",
    "options": [
      "Il s'exécute quand même avant le gestionnaire d'erreurs",
      "Il est réexécuté depuis la première couche",
      "Il est sauté jusqu'à ce qu'un middleware de gestion d'erreurs corresponde",
      "Il se reconvertit automatiquement en gestionnaire d'erreurs"
    ],
    "correctIndex": 2,
    "explanation": "Dès qu'une erreur est en cours, Express saute les couches ordinaires et cherche un middleware d'erreurs à quatre arguments. Le middleware normal ne reprend que si un gestionnaire d'erreurs appelle next() sans erreur.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Que fait req.accepts(\"json\") ?",
    "options": [
      "Il analyse un corps de requête JSON",
      "Il envoie immédiatement une réponse JSON",
      "Il valide le type de contenu de la session",
      "Il vérifie l'en-tête Accept et indique si JSON est acceptable, en renvoyant le type correspondant ou false"
    ],
    "correctIndex": 3,
    "explanation": "req.accepts effectue une négociation de contenu pilotée par le serveur à partir de l'en-tête Accept. Les gestionnaires peuvent choisir entre représentations selon son résultat.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Que fait res.location(\"/users/7\") à lui seul ?",
    "options": [
      "Il définit l'en-tête Location sans envoyer de réponse de redirection",
      "Il redirige immédiatement le client vers ce chemin",
      "Il stocke le chemin dans un cookie",
      "Il réécrit l'URL de la requête pour les middlewares ultérieurs"
    ],
    "correctIndex": 0,
    "explanation": "location() définit uniquement l'en-tête Location. Associé à un statut 201, c'est la façon standard de pointer vers une ressource nouvellement créée tout en envoyant encore un corps.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Que change express.Router({ strict: true }) pour les routes à l'intérieur de ce routeur ?",
    "options": [
      "Il fusionne les paramètres de route parents",
      "Les slashes finaux deviennent significatifs pour les chemins du routeur",
      "Il désactive l'analyse de la requête dans le routeur",
      "Il exige un chemin de montage absolu"
    ],
    "correctIndex": 1,
    "explanation": "Les options du Router s'appliquent aux routes déclarées sur ce routeur. Avec strict activé, /items et /items/ sont des chemins différents dans le routeur.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "routing"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un middleware de gestion d'erreurs appelle next() sans argument ?",
    "options": [
      "Le processus se termine avec l'erreur",
      "L'erreur d'origine est relancée vers le client",
      "Le middleware normal enregistré après reprend pour cette requête",
      "Express envoie automatiquement une réponse 500"
    ],
    "correctIndex": 2,
    "explanation": "Appeler next() sans erreur efface l'état d'erreur. Le traitement continue alors avec le middleware ordinaire et les routes enregistrés après le gestionnaire d'erreurs.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Avec son comportement de repli par défaut, que fait express.static lorsqu'aucun fichier ne correspond ?",
    "options": [
      "Il envoie lui-même une réponse 404",
      "Il lance une exception non interceptée",
      "Il sert le listing du répertoire",
      "Il appelle next(), laissant les middlewares ou routes ultérieurs traiter la requête"
    ],
    "correctIndex": 3,
    "explanation": "serve-static passe à la suite par défaut lorsque le fichier est absent. Cela permet à une application de placer le service statique avant les routes tout en laissant sa propre gestion des 404 s'exécuter pour les fichiers manquants.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Si deux callbacks app.param sont enregistrés pour le même nom, dans quel ordre s'exécutent-ils ?",
    "options": [
      "Dans l'ordre d'enregistrement, une fois par requête incluant le paramètre",
      "Dans l'ordre inverse d'enregistrement",
      "Seul le dernier callback enregistré s'exécute jamais",
      "Par ordre alphabétique du nom de la fonction callback"
    ],
    "correctIndex": 0,
    "explanation": "Les callbacks de paramètre pour un nom s'exécutent dans l'ordre où ils ont été définis, chacun recevant la valeur capturée. Ils s'exécutent lorsqu'une route contenant ce paramètre correspond.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "params",
      "app"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque le paramètre d'analyse de requête est désactivé avec app.set(\"query parser\", false) ?",
    "options": [
      "Toutes les valeurs de requête sont fusionnées dans req.params",
      "req.query reste un objet vide car l'analyse est sautée",
      "Le serveur refuse les requêtes avec chaînes de requête",
      "Les valeurs de requête sont plutôt analysées depuis le corps de la requête"
    ],
    "correctIndex": 1,
    "explanation": "Désactiver l'analyseur de requête empêche Express de remplir req.query, qui reste un objet vide. Les applications ayant besoin d'un traitement brut de la requête peuvent alors analyser elles-mêmes req.url.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour un POST avec le corps abc traité ainsi ?\n\n```\napp.use(express.raw());\napp.post(\"/raw\", (req, res) => res.send(Buffer.isBuffer(req.body)));\n```",
    "options": [
      "false, car les corps bruts restent des chaînes",
      "Une erreur 415 faute de type de contenu",
      "true, car req.body est un Buffer contenant les octets",
      "La chaîne abc inchangée"
    ],
    "correctIndex": 2,
    "explanation": "express.raw() collecte le flux de la requête dans un Buffer sans le décoder. Buffer.isBuffer(req.body) vaut donc true, et les octets sont disponibles pour une analyse manuelle.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Que vaut typeof req.body pour un POST dont le corps JSON est 42 avec cette configuration ?\n\n```\napp.use(express.json({ strict: false }));\napp.post(\"/n\", (req, res) => res.send(typeof req.body));\n```",
    "options": [
      "\"string\"",
      "\"object\"",
      "Une SyntaxError atteint le gestionnaire d'erreurs",
      "\"number\", car strict false autorise les primitifs de premier niveau"
    ],
    "correctIndex": 3,
    "explanation": "Désactiver strict laisse l'analyseur JSON accepter des primitifs au premier niveau. Le corps 42 est analysé en le nombre 42, typeof renvoie donc number.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Que produit POST user[name]=Ada&tags[]=a&tags[]=b ici ?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body));\n```",
    "options": [
      "{\"user\":{\"name\":\"Ada\"},\"tags\":[\"a\",\"b\"]}",
      "{\"user[name]\":\"Ada\",\"tags[]\":[\"a\",\"b\"]}",
      "{\"user\":\"Ada\",\"tags\":\"a\"} avec les clés en double écrasant les valeurs antérieures",
      "Une erreur d'analyseur envoyée au middleware d'erreurs"
    ],
    "correctIndex": 0,
    "explanation": "L'analyse étendue utilise qs, si bien que la notation entre crochets construit des objets et tableaux imbriqués. Le nom aboutit sous user.name et les deux valeurs de tag forment un tableau.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Que peut lire le gestionnaire à partir d'un fichier téléversé avec le stockage en mémoire ?\n\n```\nconst upload = multer({ storage: multer.memoryStorage() });\napp.post(\"/up\", upload.single(\"doc\"), (req, res) => {\n  res.send(req.file.buffer.length > 0);\n});\n```",
    "options": [
      "Uniquement un chemin disque temporaire pour le fichier",
      "Les octets dans req.file.buffer, conservés en mémoire",
      "Une URL sur le serveur de fichiers statiques",
      "Rien tant que le fichier n'est pas déplacé manuellement"
    ],
    "correctIndex": 1,
    "explanation": "Le stockage en mémoire conserve les octets téléversés dans un Buffer exposé sous req.file.buffer. Le gestionnaire vérifie directement sa longueur sans toucher au système de fichiers.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour un POST JSON {\"age\":\"41\"} avec cette chaîne ?\n\n```\napp.use(express.json());\napp.post(\"/age\", body(\"age\").toInt(), (req, res) => {\n  res.json({ value: req.body.age, type: typeof req.body.age });\n});\n```",
    "options": [
      "{\"value\":\"41\",\"type\":\"string\"}",
      "Une réponse d'erreur de validation 400",
      "{\"value\":41,\"type\":\"number\"}",
      "La valeur est supprimée du corps"
    ],
    "correctIndex": 2,
    "explanation": "L'assainisseur toInt convertit la chaîne envoyée \"41\" en le nombre 41 sur place. Le gestionnaire signale donc une valeur numérique avec typeof number.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Que renvoie GET /c lorsque le client envoie un cookie non signé theme=dark ?\n\n```\napp.use(cookieParser(\"s3cret\"));\napp.get(\"/c\", (req, res) => res.json(req.signedCookies));\n```",
    "options": [
      "{\"theme\":\"dark\"}",
      "{\"theme\":false}",
      "Une erreur 500 de l'analyseur",
      "Un objet vide, car les cookies non signés ne figurent pas dans signedCookies"
    ],
    "correctIndex": 3,
    "explanation": "signedCookies ne contient que les cookies définis comme signés et ayant passé la vérification. Un cookie non signé apparaît plutôt dans req.cookies, laissant signedCookies vide.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Quel fichier est rendu lorsque home n'existe que dans le second répertoire de vues ?\n\n```\napp.set(\"view engine\", \"pug\");\napp.set(\"views\", [\"./theme\", \"./views\"]);\napp.get(\"/\", (req, res) => res.render(\"home\"));\n```",
    "options": [
      "./views/home.pug, après échec de ./theme/home.pug",
      "./theme/home.pug, créé automatiquement",
      "Une erreur 500 car views doit être un seul répertoire",
      "Le premier fichier par ordre alphabétique dans l'un ou l'autre répertoire"
    ],
    "correctIndex": 0,
    "explanation": "Avec un tableau de répertoires de vues, Express essaie chacun dans l'ordre. home étant absent de ./theme, il se résout en ./views/home.pug.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Sur quoi GET / repose-t-il pour les fichiers d'extension .hbs ?\n\n```\napp.engine(\"hbs\", hbsEngine);\napp.set(\"view engine\", \"hbs\");\napp.get(\"/\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "Le moteur HTML intégré d'Express",
      "Le hbsEngine personnalisé enregistré pour cette extension",
      "Un module nommé page installé depuis npm",
      "Express refuse les extensions inconnues"
    ],
    "correctIndex": 1,
    "explanation": "app.engine enregistre hbsEngine pour l'extension hbs, et le paramètre view engine en fait le défaut. Le rendu de page recherche donc page.hbs via ce moteur personnalisé.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "views"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Quel titre le template pour /a utilise-t-il ?\n\n```\napp.locals.title = \"Site\";\napp.get(\"/a\", (req, res) => res.render(\"page\", { title: \"Page A\" }));\napp.get(\"/b\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "\"Site\" pour les deux routes",
      "\"Page A\" pour les deux routes",
      "\"Page A\" pour /a, tandis que /b retombe sur le titre app.locals \"Site\"",
      "Une erreur, car locals et options ne peuvent pas partager une clé"
    ],
    "correctIndex": 2,
    "explanation": "Les options passées à res.render remplacent les valeurs app.locals pour ce rendu. La route /b ne passe aucun titre, elle hérite donc de la valeur app.locals Site.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Quel Cache-Control cette configuration statique envoie-t-elle pour /app.css ?\n\n```\napp.use(express.static(\"public\", { maxAge: \"7d\", immutable: true }));\n```",
    "options": [
      "no-store",
      "max-age=0, must-revalidate",
      "private, no-cache",
      "public, max-age=604800, immutable"
    ],
    "correctIndex": 3,
    "explanation": "Un maxAge de 7d devient 604800 secondes, et immutable marque la réponse comme réutilisable sans revalidation. serve-static combine ces éléments en une directive de cache publique et immuable.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Qu'arrive-t-il à l'identifiant de session dans ce gestionnaire de connexion ?\n\n```\napp.post(\"/login\", (req, res) => {\n  req.session.regenerate(() => {\n    req.session.userId = 7;\n    res.send(\"in\");\n  });\n});\n```",
    "options": [
      "Un nouvel identifiant de session est émis et l'utilisateur est stocké dans la session neuve",
      "L'identifiant d'avant la connexion est conservé intentionnellement",
      "La session est détruite sans remplacement",
      "L'identifiant de l'utilisateur est plutôt écrit dans un cookie"
    ],
    "correctIndex": 0,
    "explanation": "regenerate écarte les anciennes données et l'identifiant de session, puis le callback stocke l'identifiant utilisateur dans la nouvelle session. Cela empêche la fixation de l'identifiant anonyme d'avant la connexion.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "authentication",
      "sessions"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Que reçoit un client lorsque le callback verify appelle done(null, false) sans redirection en cas d'échec configurée ?\n\n```\npassport.use(new LocalStrategy((u, p, done) => done(null, false)));\napp.post(\"/login\", passport.authenticate(\"local\"));\n```",
    "options": [
      "Une redirection vers / avec une session",
      "401 Unauthorized du traitement d'échec par défaut",
      "Une réponse 500 avec trace de la pile",
      "La requête continue avec req.user valant false"
    ],
    "correctIndex": 1,
    "explanation": "Un utilisateur false venant d'une stratégie signifie un échec d'authentification. Sans redirection de succès ni d'échec, Passport termine la réponse avec 401 Unauthorized.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "La première réponse GET /count définit-elle ici un cookie de session ?\n\n```\napp.use(session({ secret: \"s\", saveUninitialized: false, resave: false }));\napp.get(\"/count\", (req, res) => {\n  req.session.views = (req.session.views || 0) + 1;\n  res.send(String(req.session.views));\n});\n```",
    "options": [
      "Non, saveUninitialized false ne définit jamais de cookie",
      "Non, un cookie n'est défini qu'à la seconde requête",
      "Oui, car modifier req.session rend la session initialisée et digne d'être sauvegardée",
      "Uniquement si le gestionnaire appelle aussi res.cookie manuellement"
    ],
    "correctIndex": 2,
    "explanation": "saveUninitialized false saute les sessions neuves intactes, mais assigner req.session.views modifie la session. Express-session la persiste donc et envoie le cookie.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Qu'arrive-t-il à une pré-vérification (preflight) pour un POST depuis https://a.example avec cette configuration CORS ?\n\n```\napp.use(cors({ origin: \"https://a.example\", methods: [\"GET\"] }));\n```",
    "options": [
      "La pré-vérification autorise POST car l'origine correspond",
      "Toutes les méthodes sont autorisées dès que l'origine correspond",
      "Le navigateur envoie le POST sans pré-vérification",
      "POST ne figure pas dans Access-Control-Allow-Methods, le navigateur bloque donc la requête réelle"
    ],
    "correctIndex": 3,
    "explanation": "L'origine correspond, mais la liste des méthodes configurée ne contient que GET. Une pré-vérification demandant POST échoue donc et le navigateur n'envoie jamais la vraie requête.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Qu'est-ce qui manque dans les réponses avec cette configuration Helmet ?\n\n```\napp.use(helmet({ contentSecurityPolicy: false }));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "L'en-tête Content-Security-Policy, tandis que les autres en-têtes Helmet restent",
      "Chaque en-tête de sécurité défini par Helmet",
      "Uniquement l'en-tête X-Powered-By",
      "Rien ne change, l'option est ignorée"
    ],
    "correctIndex": 0,
    "explanation": "Désactiver le sous-module contentSecurityPolicy supprime juste cet en-tête. Les autres protections par défaut de Helmet telles que nosniff et frameguard restent applicables.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Avec max 2 et skipSuccessfulRequests true, que se passe-t-il au troisième GET /ok réussi ?\n\n```\nconst limiter = rateLimit({ windowMs: 60000, max: 2, skipSuccessfulRequests: true });\napp.use(limiter);\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Il est rejeté avec 429 comme toute troisième requête",
      "Il passe toujours, car les requêtes réussies n'ont pas été comptées",
      "Il ne passe que deux fois de plus par minute",
      "Le limiteur se réinitialise après le second succès"
    ],
    "correctIndex": 1,
    "explanation": "skipSuccessfulRequests exclut du compteur les réponses sous le seuil d'erreur. Des réponses 200 répétées ne consomment donc jamais le quota.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "middleware"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Qu'arrive-t-il à ce cookie lorsque le site est servi en HTTP simple en production ?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"sid\", \"abc\", { httpOnly: true, secure: true });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "Les navigateurs l'envoient en HTTP comme en HTTPS",
      "Express supprime automatiquement le drapeau secure",
      "Les navigateurs refusent de le renvoyer en HTTP, il ne voyage donc qu'en HTTPS",
      "Le cookie est rejeté par le serveur à la requête suivante"
    ],
    "correctIndex": 2,
    "explanation": "L'attribut Secure restreint le cookie au transport HTTPS. En HTTP simple, un navigateur conforme le retient, c'est pourquoi la terminaison HTTPS doit être en place.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "cookies"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Que renvoie GET /admin/panel ici ?\n\n```\nconst admin = express();\nadmin.get(\"/panel\", (req, res) => res.send(req.user || \"anon\"));\napp.use((req, res, next) => { req.user = \"root\"; next(); });\napp.use(\"/admin\", admin);\n```",
    "options": [
      "\"anon\", car les sous-applications ne voient pas le middleware parent",
      "Un 404, le middleware avant un montage étant sauté",
      "Le chemin de montage \"/admin\"",
      "root, car le middleware parent s'est exécuté avant que la sous-application ne traite la requête"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware enregistré dans le parent avant le montage s'exécute en premier et annote la requête. Lorsque la sous-application traite ensuite /panel, req.user du parent est visible.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Que répond à GET /apix avec ce montage ?\n\n```\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"in\"));\napp.use(\"/api\", r);\n```",
    "options": [
      "Aucune route du routeur, car /api ne correspond que sur une frontière de segment et la requête passe à la suite",
      "La route du routeur \"in\", puisque /api est un préfixe de /apix",
      "Une redirection vers /api/x",
      "Le routeur avec req.url égal à x"
    ],
    "correctIndex": 0,
    "explanation": "Les chemins de montage correspondent à des segments entiers, pas à des préfixes de chaîne bruts. /apix appartient à un segment différent de /api, le routeur n'est donc jamais entré.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "router"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Quel statut et quel corps GET /down produit-il dans Express 5 ?\n\n```\napp.get(\"/down\", async (req, res) => {\n  const err = new Error(\"down\");\n  err.status = 503;\n  throw err;\n});\napp.use((err, req, res, next) => res.status(err.status || 500).send(err.message));\n```",
    "options": [
      "200 avec un corps vide",
      "503 avec le corps down",
      "500 avec le corps down, statut ignoré",
      "La requête reste bloquée jusqu'au délai"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 transmet le gestionnaire async rejeté au middleware d'erreurs. Celui-ci lit err.status 503 et envoie ce statut avec le message down.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Quel corps le client reçoit-il de ce gestionnaire en flux ?\n\n```\napp.get(\"/s\", async (req, res) => {\n  for (const part of [\"a\", \"b\", \"c\"]) {\n    res.write(part);\n    await delay(10);\n  }\n  res.end();\n});\n```",
    "options": [
      "Uniquement c, le bloc final",
      "Rien jusqu'à une redirection",
      "abc, livré en blocs successifs",
      "Un tableau JSON des trois parties"
    ],
    "correctIndex": 2,
    "explanation": "Chaque res.write ajoute au flux de réponse dans l'ordre d'appel, et res.end le termine. Le client assemble donc le corps concaténé abc.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Que vaut req.ip pour X-Forwarded-For: 203.0.113.9, 10.0.0.1 avec ce paramètre ?\n\n```\napp.set(\"trust proxy\", [\"10.0.0.1\"]);\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n```",
    "options": [
      "10.0.0.1, l'adresse du proxy le plus proche",
      "Une chaîne vide, car le proxy est de confiance",
      "L'adresse propre du serveur",
      "203.0.113.9, car 10.0.0.1 est le seul saut de confiance révélant le client"
    ],
    "correctIndex": 3,
    "explanation": "Faire confiance uniquement à 10.0.0.1 signifie qu'Express parcourt la chaîne de transfert au-delà de ce saut de confiance jusqu'à la première adresse non de confiance. Cela donne le client d'origine 203.0.113.9.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Avec deux travailleurs de cluster appelant tous deux listen(3000), qui accepte une connexion entrante ?\n\n```\nif (cluster.isPrimary) {\n  cluster.fork();\n  cluster.fork();\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "Le travailleur auquel le système d'exploitation confie le socket d'écoute partagé",
      "Toujours le premier travailleur créé",
      "Uniquement le processus primaire, les travailleurs sont inactifs",
      "Un processus répartiteur de charge distinct créé par Express"
    ],
    "correctIndex": 0,
    "explanation": "Les travailleurs du cluster partagent le même descripteur de serveur, le système d'exploitation distribue donc les connexions acceptées entre eux. Cela répartit le traitement des requêtes liées au processeur entre les cœurs.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Que se passe-t-il si une connexion keep-alive reste ouverte au-delà du délai forcé ici ?\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => {\n  server.close(() => process.exit(0));\n  setTimeout(() => process.exit(0), 5000).unref();\n});\n```",
    "options": [
      "server.close ferme de force les sockets inactifs instantanément",
      "Le processus sort au délai quand le minuteur de repli se déclenche",
      "L'arrêt est annulé et SIGTERM ignoré",
      "Le port est relié pour un redémarrage progressif"
    ],
    "correctIndex": 1,
    "explanation": "server.close cesse d'accepter de nouvelles connexions mais attend les connexions existantes. Le minuteur unref garantit que le processus sortira toujours après cinq secondes même si une connexion persiste.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Que lance npm start dans une application produite par le générateur Express ?\n\n```\n// package.json generated by express-generator\n\"scripts\": { \"start\": \"node ./bin/www\" }\n```",
    "options": [
      "Uniquement la suite de tests",
      "Un serveur de développement webpack",
      "bin/www, qui requiert l'application et démarre le serveur HTTP",
      "Le générateur à nouveau avec les mêmes drapeaux"
    ],
    "correctIndex": 2,
    "explanation": "Le script start généré lance bin/www. Ce fichier crée le serveur HTTP à partir de l'application exportée et commence à écouter, en gardant app.js sans appels listen.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "app"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Quel résultat ce cas supertest donne-t-il ?\n\n```\nconst request = require(\"supertest\");\napp.post(\"/echo\", (req, res) => res.json(req.body));\ntest(\"echo\", async () => {\n  await request(app).post(\"/echo\").send({ a: 1 }).expect(200).expect({ a: 1 });\n});\n```",
    "options": [
      "Il échoue car supertest ne peut pas faire de POST",
      "Il échoue faute de serveur en écoute",
      "Il échoue car les corps JSON exigent un en-tête défini manuellement",
      "Il réussit, le JSON renvoyé correspond à l'attente"
    ],
    "correctIndex": 3,
    "explanation": "supertest pilote l'application exportée en processus et envoie un corps JSON. La route echo renvoie ce même objet, le statut et le corps attendus passent donc tous deux.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "json"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Quel port ce processus lie-t-il sur une plateforme définissant PORT=8080 ?\n\n```\napp.listen(process.env.PORT || 3000);\n```",
    "options": [
      "8080, pris dans l'environnement",
      "3000 toujours, car le repli l'emporte",
      "Un port libre aléatoire",
      "Il refuse de démarrer sans port littéral"
    ],
    "correctIndex": 0,
    "explanation": "process.env.PORT vaut 8080 sur cette plateforme, l'écouteur se lie donc à 8080. Le repli 3000 ne s'applique que lorsque la variable n'est pas définie.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Quelle ligne de journal GET /x produit-il avec ce format morgan ?\n\n```\napp.use(morgan(\":method :url :status :response-time ms\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Uniquement le mot ok",
      "Une ligne comme GET /x 200 suivie d'une valeur en millisecondes ms",
      "Les en-têtes complets de la requête",
      "Rien, les formats personnalisés ne sont pas pris en charge"
    ],
    "correctIndex": 1,
    "explanation": "Morgan remplace chaque jeton pour la requête terminée : méthode, url, statut et temps écoulé. La ligne commence donc par GET /x 200 et se termine par les millisecondes mesurées.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Que reçoit un client compatible gzip pour GET /data avec la compression activée ?\n\n```\napp.use(compression());\napp.get(\"/data\", (req, res) => res.json(bigPayload));\n```",
    "options": [
      "Un corps non compressé sans en-têtes supplémentaires",
      "Une réponse 406 demandant un encodage identity",
      "Un corps gzipé avec Content-Encoding gzip lorsque accepté",
      "Uniquement les en-têtes de réponse, aucun corps"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware de compression gzippe les réponses éligibles lorsque le client envoie Accept-Encoding gzip. La charge utile arrive plus petite avec un en-tête Content-Encoding gzip.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Quel type req.params.id a-t-il dans ce gestionnaire TypeScript ?\n\n```\nimport type { Request } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res) => {\n  res.send(req.params.id);\n});\n```",
    "options": [
      "number",
      "string[]",
      "unknown",
      "string, correspondant à la forme params déclarée"
    ],
    "correctIndex": 3,
    "explanation": "Le générique déclare params comme un objet avec id de type string. Les paramètres de route sont des chaînes à l'exécution, et l'annotation dit la même chose au compilateur.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Que renvoie GET /p avec X-Forwarded-Proto https lorsque ceci est défini ?\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/p\", (req, res) => res.send(req.protocol));\n```",
    "options": [
      "https, pris dans l'en-tête transféré de confiance",
      "http, toujours le schéma de la connexion directe",
      "La valeur de app.get(\"trust proxy\")",
      "Une erreur car enable exige une valeur numérique"
    ],
    "correctIndex": 0,
    "explanation": "Activer trust proxy fait respecter X-Forwarded-Proto par Express lors du calcul de req.protocol. Derrière un proxy terminant TLS, le gestionnaire voit donc https.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "proxy"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Que répond à GET /Users avec cette configuration ?\n\n```\napp.set(\"case sensitive routing\", true);\napp.get(\"/users\", (req, res) => res.send(\"list\"));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "list, car le routage reste insensible à la casse",
      "Le gestionnaire 404 personnalisé, car /Users diffère de /users",
      "Une redirection vers /users avec le statut 301",
      "Une erreur 500 du routeur"
    ],
    "correctIndex": 1,
    "explanation": "Avec le routage sensible à la casse activé, le chemin avec majuscule ne correspond plus à la route en minuscules. La requête passe au gestionnaire 404.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Dans quel ordre ceci est-il journalisé pour GET /api/x ?\n\n```\napp.use((req, res, next) => { console.log(\"one\"); next(); });\nconst r = express.Router();\nr.use((req, res, next) => { console.log(\"two\"); next(); });\nr.get(\"/x\", (req, res) => { console.log(\"three\"); res.send(\"ok\"); });\napp.use(\"/api\", r);\n```",
    "options": [
      "three, two, one",
      "one, three, two",
      "one, two, three",
      "two, one, three"
    ],
    "correctIndex": 2,
    "explanation": "L'exécution suit l'ordre d'enregistrement dans la pile : d'abord le journaliseur de l'application, puis celui du routeur, puis le gestionnaire de route. Chacun appelle next ou répond à son tour.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "router"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour un POST JSON traité ainsi ?\n\n```\napp.post(\"/ct\", (req, res) => res.send(req.get(\"content-type\")));\n```",
    "options": [
      "text/html",
      "undefined, car les en-têtes ne peuvent pas être lus",
      "application/x-www-form-urlencoded",
      "application/json"
    ],
    "correctIndex": 3,
    "explanation": "req.get lit les en-têtes de requête sans tenir compte de la casse. Un client JSON envoie Content-Type application/json, et cette valeur est renvoyée comme corps.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "json"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Quelle réponse ce gestionnaire produit-il ?\n\n```\napp.post(\"/jobs\", (req, res) => {\n  res.status(202).location(\"/jobs/1\").send(\"queued\");\n});\n```",
    "options": [
      "Statut 202, un en-tête Location /jobs/1 et le corps queued",
      "Une redirection 302 vers /jobs/1 sans corps",
      "Statut 201 sans en-tête Location",
      "Statut 202 avec le corps de la requête renvoyé"
    ],
    "correctIndex": 0,
    "explanation": "status définit 202, location définit seulement l'en-tête Location, et send expédie le corps. Le client reçoit une réponse acceptée pointant vers la ressource de tâche.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour GET /org/9/items sans mergeParams ?\n\n```\nconst r = express.Router();\nr.get(\"/items\", (req, res) => res.send(String(req.params.id)));\napp.use(\"/org/:id\", r);\n```",
    "options": [
      "9, fusionné depuis le chemin de montage",
      "undefined, car les paramètres parents ne sont pas fusionnés par défaut",
      "Le chemin entier /org/9/items",
      "Une erreur de routage est lancée"
    ],
    "correctIndex": 1,
    "explanation": "Un routeur enfant ne voit que les paramètres déclarés dans ses propres routes sauf si mergeParams est activé. L'id du chemin de montage vaut donc undefined dans le gestionnaire.",
    "docUrl": "https://expressjs.com/en/5x/api/router/",
    "topics": [
      "router",
      "params"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Que répond à GET /boom lorsque le gestionnaire d'erreurs est enregistré en premier ?\n\n```\napp.use((err, req, res, next) => res.status(500).send(\"custom\"));\napp.get(\"/boom\", () => { throw new Error(\"x\"); });\n```",
    "options": [
      "Le gestionnaire personnalisé envoie custom",
      "La requête reste bloquée car aucun gestionnaire ne correspond",
      "Le gestionnaire d'erreurs par défaut d'Express, le gestionnaire personnalisé étant avant la route fautive",
      "Le résultat du gestionnaire de route est envoyé avec le statut 500"
    ],
    "correctIndex": 2,
    "explanation": "Le flux d'erreur avance dans les couches situées après la route fautive. Un gestionnaire d'erreurs enregistré plus tôt est derrière la route dans la pile, le gestionnaire final par défaut répond donc.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Que répond à GET /missing.css avec le repli désactivé ?\n\n```\napp.use(express.static(\"public\", { fallthrough: false }));\napp.use((req, res) => res.status(404).send(\"app404\"));\n```",
    "options": [
      "app404 du gestionnaire de l'application",
      "L'index de répertoire de public",
      "Une redirection vers /missing.css",
      "Un 404 généré par serve-static lui-même"
    ],
    "correctIndex": 3,
    "explanation": "Avec fallthrough false, serve-static termine la requête avec son propre 404 lorsque le fichier est manquant. Le middleware ultérieur de l'application ne s'exécute jamais pour ce chemin.",
    "docUrl": "https://expressjs.com/en/starter/static-files.html",
    "topics": [
      "static-files",
      "middleware"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Quel JSON est envoyé pour GET /user/4/book/9 ?\n\n```\napp.get(\"/user/:uid/book/:bid\", (req, res) => res.json(req.params));\n```",
    "options": [
      "{\"uid\":\"4\",\"bid\":\"9\"}",
      "{\"0\":\"user\",\"1\":\"4\"}",
      "{\"uid\":4,\"bid\":9} sous forme de nombres",
      "Uniquement {\"bid\":\"9\"}, les paramètres antérieurs écrasés"
    ],
    "correctIndex": 0,
    "explanation": "Chaque segment nommé est capturé sous son nom déclaré. Les valeurs restent des chaînes, le JSON montre donc uid 4 et bid 9 comme texte entre guillemets.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour GET /s?q=node&q=express ?\n\n```\napp.get(\"/s\", (req, res) => res.json(req.query.q));\n```",
    "options": [
      "La chaîne unique node",
      "Le tableau [\"node\",\"express\"]",
      "La chaîne unique express",
      "undefined, car les clés en double sont rejetées"
    ],
    "correctIndex": 1,
    "explanation": "L'analyseur de requête étendu collecte les clés répétées dans un tableau. Les deux valeurs q sont conservées dans l'ordre, node puis express.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Que reçoit POST /f lorsqu'un corps de formulaire est envoyé mais que seul l'analyseur JSON est enregistré ?\n\n```\napp.use(express.json());\napp.post(\"/f\", (req, res) => res.json(req.body || {}));\n// Content-Type: application/x-www-form-urlencoded, body a=1\n```",
    "options": [
      "{\"a\":\"1\"} analysé depuis le formulaire",
      "Une erreur 415 d'express.json",
      "Un objet vide, car l'analyseur JSON saute ce type de contenu",
      "La chaîne brute a=1"
    ],
    "correctIndex": 2,
    "explanation": "express.json n'analyse que les requêtes dont le Content-Type correspond au JSON. Un corps urlencoded passe non analysé, req.body est donc vide pour ce gestionnaire.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "urlencoded"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Que se passe-t-il lorsqu'un corps JSON de 2 kb est posté avec une limite de 1 kb ?\n\n```\napp.use(express.json({ limit: \"1kb\" }));\napp.post(\"/big\", (req, res) => res.json(req.body));\napp.use((err, req, res, next) => res.status(err.status || 500).send(\"err\"));\n```",
    "options": [
      "Le corps est silencieusement tronqué à 1 kb",
      "La route s'exécute avec un objet partiel",
      "Express augmente automatiquement la limite",
      "L'analyseur échoue avec le statut 413 et le gestionnaire d'erreurs envoie 413"
    ],
    "correctIndex": 3,
    "explanation": "Dépasser la limite configurée fait rejeter par body-parser avec une erreur payload trop volumineux portant le statut 413. Cette erreur atteint le middleware d'erreurs, qui envoie 413.",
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
    "question": "Que vaut req.body.a pour POST a=1&a=2 avec une analyse urlencoded plate ?\n\n```\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/f\", (req, res) => res.json(req.body.a));\n```",
    "options": [
      "Le tableau [\"1\",\"2\"]",
      "Uniquement la chaîne 1",
      "Uniquement la chaîne 2",
      "Un objet { \"0\": \"1\", \"1\": \"2\" }"
    ],
    "correctIndex": 0,
    "explanation": "L'analyseur querystring plat transforme les clés répétées en un tableau de leurs valeurs. req.body.a contient donc les deux valeurs envoyées dans l'ordre.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Où se trouve le fichier avatar après un POST multipart avec la configuration fields ?\n\n```\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/p\", upload.fields([{ name: \"avatar\", maxCount: 1 }, { name: \"cover\", maxCount: 1 }]), (req, res) => {\n  res.send(req.files.avatar[0].originalname);\n});\n```",
    "options": [
      "Dans req.file, comme avec un téléversement unique",
      "Dans req.files.avatar[0], indexé par nom de champ",
      "Dans req.body sous le nom de champ",
      "Nulle part, les téléversements fields sont rejetés"
    ],
    "correctIndex": 1,
    "explanation": "upload.fields regroupe les fichiers par nom de champ dans req.files. L'entrée avatar est un tableau dont le premier élément décrit le fichier avatar téléversé.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "body-parsers"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Quel statut POST /opt avec un corps JSON vide reçoit-il ?\n\n```\napp.use(express.json());\napp.post(\"/opt\", body(\"email\").optional().isEmail(), (req, res) => {\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"bad\");\n  res.send(\"ok\");\n});\n```",
    "options": [
      "400 bad, car email est manquant",
      "500, car optional lance une erreur",
      "200 ok, car un champ optionnel absent saute ses validateurs",
      "422 avec une liste d'erreurs de validation"
    ],
    "correctIndex": 2,
    "explanation": "optional() indique à la chaîne de sauter ses validateurs lorsque le champ est absent. Un corps vide valide donc proprement et le gestionnaire envoie ok.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Que contient l'en-tête Set-Cookie pour ce cookie ?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"theme\", \"dark\", { maxAge: 60000, path: \"/prefs\" });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "theme=dark sans attributs",
      "theme=dark ; Expires uniquement, jamais Max-Age",
      "Une valeur signée car un secret est supposé",
      "theme=dark avec Max-Age=60 et Path=/prefs"
    ],
    "correctIndex": 3,
    "explanation": "maxAge est donné en millisecondes, 60000 devient donc Max-Age 60 secondes dans l'en-tête. L'option path ajoute Path=/prefs à côté de la valeur.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "cookies",
      "response"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Quel fichier template sert GET /card dans cette configuration ?\n\n```\napp.set(\"views\", \"./v\");\napp.set(\"view engine\", \"ejs\");\napp.get(\"/card\", (req, res) => res.render(\"card\", { item: 1 }));\n```",
    "options": [
      "./v/card.ejs",
      "./views/card.ejs sous la racine du projet",
      "./v/card.html",
      "Un fichier nommé card sans extension"
    ],
    "correctIndex": 0,
    "explanation": "Express joint le répertoire de vues, le nom de vue et l'extension du moteur configuré. Le rendu de card se résout donc en ./v/card.ejs.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Que se passe-t-il lorsque le moteur personnalisé signale une erreur via son callback ?\n\n```\napp.engine(\"tpl\", (file, options, cb) => cb(new Error(\"bad tpl\")));\napp.set(\"view engine\", \"tpl\");\napp.get(\"/\", (req, res) => res.render(\"page\"));\n```",
    "options": [
      "Le template est quand même envoyé avec un contenu vide",
      "L'erreur est transmise au middleware de gestion d'erreurs",
      "Express réessaie avec le moteur par défaut",
      "Le processus serveur plante immédiatement"
    ],
    "correctIndex": 1,
    "explanation": "Un moteur de templates signale un échec en appelant son callback avec une erreur. Express transmet cette erreur comme tout next(err), le middleware d'erreurs ou le gestionnaire par défaut répond donc.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "error-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Que le template imprime-t-il pour une requête portant l'en-tête x-user: Ada ?\n\n```\napp.use((req, res, next) => { res.locals.user = req.get(\"x-user\"); next(); });\napp.get(\"/\", (req, res) => res.render(\"page\"));\n// page template prints <%= user %>\n```",
    "options": [
      "Une ReferenceError, car locals ne sont pas des variables de template",
      "La valeur app.locals de user",
      "Ada, depuis res.locals rempli pour cette requête",
      "Une chaîne vide, car les en-têtes ne peuvent pas alimenter locals"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware copie l'en-tête dans res.locals avant le rendu de la route. Les locals sont fusionnés dans les données du template, le template imprime donc Ada pour cette seule requête.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "request"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Que reçoit un GET conditionnel avec un If-None-Match correspondant ici ?\n\n```\napp.use(express.static(\"public\"));\n// client sends If-None-Match with the current ETag for /app.css\n```",
    "options": [
      "200 avec le corps CSS complet",
      "404 du middleware statique",
      "Une redirection vers /app.css",
      "304 Not Modified sans corps"
    ],
    "correctIndex": 3,
    "explanation": "serve-static génère des ETags par défaut et honore les requêtes conditionnelles. Un If-None-Match correspondant donne 304 afin que le client réutilise sa copie en cache.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Une API renvoie 401 pour un jeton manquant mais 403 pour un jeton valide sans permission. Pourquoi des codes différents ?",
    "options": [
      "401 signifie non authentifié tandis que 403 signifie authentifié mais interdit",
      "401 concerne les sessions expirées et 403 les mots de passe expirés",
      "403 est toujours une erreur de configuration serveur",
      "Les deux codes signifient la même chose et sont interchangeables"
    ],
    "correctIndex": 0,
    "explanation": "401 signale que le client ne s'est pas authentifié, des identifiants sont donc nécessaires. 403 signifie que l'identité est connue mais que la ressource reste interdite.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Que change l'option session: false de passport.authenticate ?",
    "options": [
      "Elle désactive la stratégie et échoue toujours",
      "Elle authentifie sans créer ni utiliser de session de connexion, convenant aux API sans état",
      "Elle force une redirection après la connexion",
      "Elle stocke le mot de passe dans la session"
    ],
    "correctIndex": 1,
    "explanation": "Avec session false, Passport vérifie les identifiants pour cette seule requête et ne connecte pas l'utilisateur dans une session. Les API fondées sur des jetons utilisent ce mode sans état.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Pourquoi le MemoryStore par défaut convient-il mal à express-session en production ?",
    "options": [
      "Il exige TLS pour fonctionner",
      "Il stocke les données uniquement dans des cookies",
      "Il fuit de la mémoire, perd les sessions au redémarrage et ne peut pas être partagé entre instances",
      "Il ne prend pas en charge les cookies signés"
    ],
    "correctIndex": 2,
    "explanation": "Le magasin en mémoire conserve les sessions dans le processus, les redémarrages les perdent donc et plusieurs instances divergent. Les applications de production utilisent un magasin partagé tel que Redis ou un magasin adossé à une base de données.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "deployment"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une requête de pré-vérification CORS ?",
    "options": [
      "Une requête GET envoyée avant la vraie requête pour récupérer une session",
      "Le serveur demandant au navigateur la permission de journaliser",
      "Une requête que le client envoie uniquement après une réponse 401",
      "Une requête OPTIONS que le navigateur envoie d'abord, portant Access-Control-Request-Method, pour vérifier la permission"
    ],
    "correctIndex": 3,
    "explanation": "Pour les requêtes non simples, le navigateur envoie d'abord une pré-vérification OPTIONS décrivant méthode et en-têtes. Seule une réponse d'autorisation adaptée laisse passer la vraie requête.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "request"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Que contrôle helmet referrerPolicy ?",
    "options": [
      "La quantité d'informations Referer que les pages envoient à d'autres origines",
      "Les routes exigeant un contrôle du référent",
      "L'ordre d'exécution des middlewares",
      "Les durées de vie des cookies de session"
    ],
    "correctIndex": 0,
    "explanation": "L'en-tête Referrer-Policy régit si l'en-tête Referer est inclus dans les requêtes sortantes et sous quelle forme. Des politiques strictes réduisent la fuite de chemins d'URL sensibles vers des tiers.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Par défaut, quelle clé express-rate-limit utilise-t-il pour classer les clients ?",
    "options": [
      "La chaîne d'agent utilisateur uniquement",
      "L'adresse IP du client depuis req.ip",
      "Un identifiant de session aléatoire",
      "L'URL complète de la requête"
    ],
    "correctIndex": 1,
    "explanation": "Le générateur de clé par défaut classe par IP, chaque adresse source reçoit donc son propre quota. Des fonctions keyGenerator personnalisées peuvent plutôt indexer par identifiant utilisateur ou clé API.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "request"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Quelle attaque une Content Security Policy vise-t-elle principalement à atténuer ?",
    "options": [
      "La devinette par force brute des mots de passe",
      "L'usurpation DNS du serveur",
      "Le script inter-sites via des scripts injectés",
      "Les attaques d'en-têtes de requête lents"
    ],
    "correctIndex": 2,
    "explanation": "CSP restreint les origines de scripts, styles et ressources qu'une page peut charger ou exécuter. Cela limite l'impact d'un balisage injecté qui tente d'exécuter des scripts attaquants.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "helmet"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Si une sous-application montée n'a pas de middleware de gestion d'erreurs propre, où va une erreur de sa route ?",
    "options": [
      "Elle est avalée et la requête reste bloquée",
      "Elle plante toujours le processus parent",
      "Elle est automatiquement convertie en 404",
      "Elle se propage vers le middleware de gestion d'erreurs de l'application parente"
    ],
    "correctIndex": 3,
    "explanation": "Une application montée participe à la chaîne de middlewares parentale, une erreur non traitée appelant next(err) sort donc de la sous-application. Le middleware d'erreurs parent enregistré après le montage peut alors répondre.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "error-handling"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Un routeur est monté sur /api et à l'intérieur un sous-routeur sur /v1. Que vaut req.baseUrl dans le gestionnaire le plus interne ?",
    "options": [
      "/api/v1, accumulant chaque préfixe de montage",
      "Uniquement /v1, le montage le plus interne",
      "L'URL complète d'origine, route comprise",
      "Toujours une chaîne vide dans les routeurs"
    ],
    "correctIndex": 0,
    "explanation": "baseUrl accumule le chemin de montage correspondant à chaque niveau d'imbrication. Les montages imbriqués donnent donc le préfixe combiné jusqu'au routeur actuel.",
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
    "question": "Dans Express 4 comme 5, un throw synchrone dans un gestionnaire simple (non async) doit-il être enveloppé manuellement pour atteindre le middleware d'erreurs ?",
    "options": [
      "Oui, Express n'intercepte jamais les throws synchrones",
      "Non, le framework intercepte lui-même les throws synchrones ; les wrappers ne servent qu'aux rejets de promesses en Express 4",
      "Uniquement si le gestionnaire est enregistré avec app.use",
      "Uniquement en mode production"
    ],
    "correctIndex": 1,
    "explanation": "Express a toujours intercepté les exceptions synchrones lancées par les gestionnaires et les a transmises au middleware d'erreurs. L'interception manuelle est nécessaire pour les échecs asynchrones, qu'Express 4 ne pouvait pas voir.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Lorsqu'un flux lisible est relié par pipe à res, qu'est-ce qui termine la réponse ?",
    "options": [
      "Un appel manuel à res.end est toujours requis",
      "L'analyseur JSON terminant le corps",
      "La fin normale du flux source, qui termine la réponse destinataire",
      "Un délai après le dernier bloc"
    ],
    "correctIndex": 2,
    "explanation": "pipe termine le destinataire inscriptible lorsque la source se termine, par défaut. Relier un flux de lecture de fichier à res diffuse donc le fichier et termine automatiquement la réponse.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Pourquoi trust proxy true est-il dangereux lorsque le port Express est directement accessible depuis Internet ?",
    "options": [
      "Il désactive entièrement HTTPS",
      "Il rend le routage sensible à la casse",
      "Il analyse deux fois les corps JSON",
      "Les clients peuvent falsifier les valeurs X-Forwarded-For et usurper leur IP et protocole apparents"
    ],
    "correctIndex": 3,
    "explanation": "Avec trust proxy activé, Express croit les en-têtes transférés de tout pair. Les applications directement exposées ne doivent faire confiance qu'à des adresses de proxy précises pour que les clients ne puissent pas falsifier leur origine.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "security"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Pourquoi les sessions en mémoire cassent-elles lorsqu'un serveur Express tourne en plusieurs travailleurs de cluster ?",
    "options": [
      "Chaque travailleur conserve sa propre copie de session, les requêtes équilibrées ailleurs perdent donc l'état de connexion",
      "Les travailleurs ne peuvent pas partager un port d'écoute",
      "Les sessions exigent un seul moteur de vues",
      "Le clustering désactive les cookies dans les travailleurs"
    ],
    "correctIndex": 0,
    "explanation": "Les travailleurs de cluster sont des processus distincts avec des tas distincts. Une session créée dans un travailleur est invisible pour un autre, un magasin de sessions externe partagé est donc requis.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "sessions"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Quel signal les orchestrateurs envoient-ils typiquement en premier lors de l'arrêt d'un conteneur, qu'un gestionnaire d'arrêt progressif écoute ?",
    "options": [
      "SIGKILL, qui ne peut pas être intercepté",
      "SIGTERM, puis SIGKILL après un délai de grâce si le processus persiste",
      "SIGHUP uniquement",
      "SIGPIPE"
    ],
    "correctIndex": 1,
    "explanation": "Les plateformes envoient SIGTERM pour demander un arrêt ordonné et montent en puissance vers SIGKILL après un délai. Intercepter SIGTERM permet au serveur de fermer les écouteurs et de terminer le travail en cours.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Que le drapeau du générateur --view=pug arrange-t-il dans une application nouvellement scaffoldée ?",
    "options": [
      "Il installe Pug et désactive le routage",
      "Il supprime le dossier public",
      "Il scaffold des templates Pug et liste pug comme dépendance de l'application générée",
      "Il démarre un serveur de développement Pug"
    ],
    "correctIndex": 2,
    "explanation": "Le drapeau view choisit le moteur de templates au moment de la génération. Pug est le défaut du générateur, et son paquet ainsi que ses vues sont écrits dans le squelette.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Comment supertest prend-il en charge le code de test async sans callbacks ?",
    "options": [
      "Il exige un serveur externe en cours d'exécution",
      "Il ne prend en charge que les assertions synchrones",
      "Il lance un navigateur par test",
      "Son objet requête est thenable, les tests peuvent donc attendre la réponse directement"
    ],
    "correctIndex": 3,
    "explanation": "La chaîne supertest implémente then, la rendant awaitable dans les tests async. Les assertions de expect s'exécutent toujours et les échecs rejettent la promesse attendue.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "async-handlers"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Pour une mise à l'échelle horizontale d'une application Express, que doit quitter la mémoire du processus ?",
    "options": [
      "Les données de session et les fichiers téléversés, vers un magasin partagé et un stockage d'objets",
      "Les définitions de routes",
      "Les templates",
      "Les dépendances du paquet"
    ],
    "correctIndex": 0,
    "explanation": "Des instances interchangeables ne peuvent pas compter sur une mémoire par processus pour l'état. Les sessions vont vers un magasin partagé et les téléversements vers un stockage partagé pour que toute instance puisse servir toute requête.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "sessions"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "À quoi sert l'option skip de morgan ?",
    "options": [
      "À sauter l'exécution du middleware pour les erreurs",
      "À omettre conditionnellement la ligne de journal, par exemple pour le bruit des contrôles de santé",
      "À sauter l'authentification sur une route",
      "À sauter l'analyseur de corps JSON"
    ],
    "correctIndex": 1,
    "explanation": "La fonction skip reçoit req et res et peut supprimer la journalisation par requête. Les équipes l'utilisent souvent pour garder les sondes fréquentes de contrôle de santé hors des journaux d'accès.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Pourquoi les gestionnaires de requêtes doivent-ils éviter les longs travaux CPU synchrones ou les API de fichiers bloquantes ?",
    "options": [
      "Ils font utiliser HTTP/2 uniquement à Express",
      "Ils désactivent le cache de vues",
      "Ils bloquent la boucle d'événements, retardant toute autre requête sur le processus",
      "Ils exigent un enregistrement de routes supplémentaire"
    ],
    "correctIndex": 2,
    "explanation": "Node exécute les gestionnaires sur un seul fil de boucle d'événements par processus. Un appel bloquant fige toutes les requêtes simultanées jusqu'à son retour, le travail lourd appartient donc aux travailleurs ou aux API async.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "async-handlers"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Pour Request<Params, ResBody, ReqBody> en TypeScript, que décrit le troisième générique ?",
    "options": [
      "La forme de la chaîne de requête (query)",
      "Le type de l'objet session",
      "L'union des méthodes HTTP",
      "Le type du corps de la requête"
    ],
    "correctIndex": 3,
    "explanation": "Les génériques de Request sont ordonnés Params, ResBody, ReqBody et Query. Le troisième argument type donc req.body pour les gestionnaires dont les corps doivent être vérifiés.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "request"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Quelle forme d'ETag Express génère-t-il pour les réponses par défaut ?",
    "options": [
      "Un validateur ETag faible",
      "Aucun ETag sauf activation explicite",
      "Un ETag fort dérivé du hachage du corps",
      "L'horodatage actuel comme validateur"
    ],
    "correctIndex": 0,
    "explanation": "Le paramètre etag vaut weak par défaut, res.send génère donc un validateur faible pour le corps. Les requêtes conditionnelles portant cette valeur peuvent recevoir 304 lorsqu'elle est fraîche.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Que produit le passage d'un tableau de gestionnaires à app.get(path, [fn1, fn2]) ?",
    "options": [
      "L'exécution parallèle de tous les gestionnaires",
      "Une chaîne exécutée dans l'ordre, chacun appelant next pour atteindre le suivant ou terminant en répondant",
      "Seul le dernier gestionnaire est conservé",
      "Une erreur dès l'enregistrement"
    ],
    "correctIndex": 1,
    "explanation": "Les tableaux de gestionnaires sont aplatis dans la pile de routes pour ce chemin. Chaque fonction doit appeler next pour passer le contrôle ou envoyer une réponse pour arrêter la chaîne.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "middleware"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "En quoi le middleware au niveau application et au niveau routeur diffèrent-ils dans Express ?",
    "options": [
      "Le middleware de routeur ne peut pas appeler next",
      "Le middleware d'application ne s'exécute que pour POST",
      "Ils utilisent le même mécanisme, mais le middleware de routeur est limité à la pile de ce routeur et à son chemin de montage",
      "Le middleware de routeur exige d'abord une authentification"
    ],
    "correctIndex": 2,
    "explanation": "Les deux sont des fonctions middleware ordinaires. L'enregistrement au niveau routeur limite l'exécution aux requêtes entrant dans ce routeur, tandis que le middleware au niveau application s'applique depuis le point d'enregistrement dans l'application.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "middleware",
      "router"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Que signale req.fresh pour une requête conditionnelle ?",
    "options": [
      "Si la session vient d'être créée",
      "Si le corps a passé la validation",
      "Si le client a passé la limitation de débit",
      "Si les validateurs de la requête signifient que la réponse en cache est toujours fraîche"
    ],
    "correctIndex": 3,
    "explanation": "req.fresh compare If-None-Match et If-Modified-Since aux validateurs de réponse déjà définis. Les gestionnaires peuvent l'utiliser pour répondre 304 au lieu de renvoyer un corps.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "En quoi res.append diffère-t-il de res.set pour un en-tête tel que Link ?",
    "options": [
      "append ajoute une valeur en conservant les valeurs antérieures du même en-tête",
      "append ne peut être utilisé qu'avant l'exécution d'express()",
      "set est limité au seul Content-Type",
      "append supprime l'en-tête après l'avoir défini"
    ],
    "correctIndex": 0,
    "explanation": "append ajoute aux valeurs d'en-tête existantes au lieu de les remplacer, ce qui convient aux en-têtes multivaleurs comme Link ou Set-Cookie. set écrase la valeur précédente.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Où s'applique un middleware de gestion d'erreurs enregistré sur un Router ?",
    "options": [
      "À chaque route de toute l'application parente",
      "Uniquement aux requêtes traversant ce routeur après son point d'enregistrement",
      "Uniquement aux routes GET enregistrées avant lui sur le même routeur",
      "Il est promu automatiquement au niveau application"
    ],
    "correctIndex": 1,
    "explanation": "Le middleware d'erreurs du routeur vit dans la pile du routeur, il voit donc les erreurs des routes de ce routeur atteintes via son montage. Les routes parentes hors du routeur ne sont pas affectées.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "router",
      "error-handling"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Quelles propriétés d'erreur le gestionnaire Express par défaut consulte-t-il pour choisir un statut ?",
    "options": [
      "err.code et err.message uniquement",
      "Uniquement err.stack",
      "err.status ou err.statusCode lorsqu'ils sont des codes HTTP valides",
      "err.name traduit via un tableau fixe"
    ],
    "correctIndex": 2,
    "explanation": "Le gestionnaire final dérive le statut de réponse de err.status ou err.statusCode, avec repli sur 500. Définir l'une ou l'autre propriété permet aux erreurs de porter des statuts HTTP intentionnels.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "response"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Que fait l'option dotfiles de serve-static définie à deny pour /.git/config ?",
    "options": [
      "Elle sert le fichier normalement",
      "Elle passe au middleware suivant",
      "Elle redirige vers l'index du répertoire",
      "Elle répond 403 au lieu de servir ou de passer à la suite"
    ],
    "correctIndex": 3,
    "explanation": "Le paramètre deny interdit activement les dotfiles avec une réponse 403. ignore passe plutôt à la suite silencieusement, c'est pourquoi deny convient à protéger les dossiers sensibles.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Pour une route RegExp telle que app.get(/\\/ab(cd)?e/, handler), où apparaissent les groupes capturés ?",
    "options": [
      "Comme entrées numérotées dans req.params, telles que req.params[0]",
      "Uniquement dans req.query",
      "Ils sont écartés, les routes RegExp ne capturent rien",
      "Dans un en-tête nommé X-Capture"
    ],
    "correctIndex": 0,
    "explanation": "Express expose les groupes de capture RegExp via les clés numériques de req.params. Le premier groupe est disponible comme req.params[0] dans le gestionnaire.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "params",
      "routing"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Quelle valeur le drapeau de requête flag dans /search?flag reçoit-il dans req.query ?",
    "options": [
      "La chaîne \"flag\"",
      "Une chaîne vide, aucune valeur ne suit la clé",
      "Le booléen true",
      "undefined, la clé est supprimée"
    ],
    "correctIndex": 1,
    "explanation": "Une clé de requête écrite sans signe égal s'analyse en une valeur chaîne vide. Les gestionnaires peuvent détecter sa présence en vérifiant que la clé existe sur req.query.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "request"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Que l'option type d'un analyseur de corps accepte-t-elle pour décider quelles requêtes analyser ?",
    "options": [
      "Uniquement un numéro de port",
      "Un nom de moteur de vues",
      "Une chaîne, un tableau de types de contenu, ou une fonction(req) renvoyant s'il faut analyser",
      "Un secret de session"
    ],
    "correctIndex": 2,
    "explanation": "L'option type sélectionne les requêtes par Content-Type ou via une fonction prédicat. Cela permet à un analyseur de traiter des types de médias personnalisés sans une pile de middlewares distincte.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "À quoi sert l'option verify d'express.json() ?",
    "options": [
      "À vérifier les mots de passe avant l'analyse",
      "À contrôler les versions des moteurs de vues",
      "À vérifier les signatures de session",
      "À inspecter ou rejeter les octets bruts du corps avant leur analyse"
    ],
    "correctIndex": 3,
    "explanation": "verify reçoit le tampon brut et l'encodage avant l'analyse, les gestionnaires peuvent donc capturer les octets bruts pour des contrôles de signature ou rejeter tôt les charges suspectes.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Avec l'analyse urlencoded étendue, quelle clé résulte du nom de champ a.b ?",
    "options": [
      "Une clé plate \"a.b\", car les points ne sont pas une syntaxe d'imbrication par défaut",
      "Un objet imbriqué a dans b",
      "Un tableau nommé a",
      "La clé est rejetée comme invalide"
    ],
    "correctIndex": 0,
    "explanation": "qs construit l'imbrication à partir de la syntaxe entre crochets, pas des points, sauf si allowDots est activé. Un champ nommé a.b reste donc une seule clé plate dans req.body.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Qu'est-ce qui ne va pas lorsqu'un téléversement dépasse un paramètre fileSize des limites de multer et qu'aucune gestion d'erreurs ne l'attrape ?",
    "options": [
      "Le fichier est silencieusement tronqué",
      "Une MulterError LIMIT_FILE_SIZE est transmise au middleware d'erreurs ou au gestionnaire par défaut",
      "Express compresse automatiquement le fichier",
      "La requête est réessayée avec une limite plus grande"
    ],
    "correctIndex": 1,
    "explanation": "Dépasser les limites fait transmettre par multer une erreur codée. Sans gestionnaire d'erreurs, la réponse par défaut remplace le rejet convivial prévu par la route.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Que fait bail() dans une chaîne express-validator ?",
    "options": [
      "Il saute toute la route",
      "Il arrête la validation de tous les champs restants",
      "Il termine la chaîne au premier échec au lieu de collecter les erreurs ultérieures pour ce champ",
      "Il assainit automatiquement les valeurs valides"
    ],
    "correctIndex": 2,
    "explanation": "Sans bail, une chaîne continue et accumule les erreurs. Avec bail, le premier échec termine cette chaîne, ce qui évite des messages en cascade sur un seul mauvais champ.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Quand un navigateur retient-il un cookie sameSite lax ?",
    "options": [
      "À chaque requête HTTPS",
      "Lorsque la valeur contient des espaces",
      "Chaque fois que JavaScript le lit",
      "Sur les requêtes POST inter-sites, tandis que les navigations GET de premier niveau l'envoient toujours"
    ],
    "correctIndex": 3,
    "explanation": "lax envoie le cookie sur les requêtes same-site et les navigations GET inter-sites de premier niveau, mais pas sur les POST inter-sites. Cela atténue le CSRF tout en gardant les navigations par liens normales connectées.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque res.render reçoit une extension explicite telle que page.ejs ?",
    "options": [
      "Il résout ce fichier exact en utilisant le moteur enregistré pour .ejs",
      "Express ajoute quand même l'extension par défaut",
      "Il ignore le répertoire de vues",
      "Il lance toujours une erreur de configuration"
    ],
    "correctIndex": 0,
    "explanation": "Une extension explicite sélectionne directement le moteur correspondant au lieu d'ajouter l'extension du view engine. Le fichier est ensuite résolu dans le répertoire de vues tel que nommé.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Avec le cache de vues activé, à quelle fréquence un moteur de templates est-il invoqué pour le même fichier ?",
    "options": [
      "À chaque requête, le cache n'affecte que Express lui-même",
      "Une fois par fichier jusqu'au redémarrage du processus, la sortie compilée est ensuite réutilisée",
      "Uniquement en mode développement",
      "Deux fois par rendu comme contrôle de sécurité"
    ],
    "correctIndex": 1,
    "explanation": "Le cache de vues stocke la fonction de template compilée indexée par fichier résolu. Les rendus ultérieurs la réutilisent sans la relire ni la recompiler, c'est pourquoi les modifications de templates exigent un redémarrage lorsque le cache est activé.",
    "docUrl": "https://expressjs.com/en/advanced/developing-template-engines.html",
    "topics": [
      "template-engines",
      "performance"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Dans quel ordre de préséance les valeurs de template sont-elles fusionnées par res.render ?",
    "options": [
      "app.locals uniquement, les options de rendu sont ignorées",
      "Les options de rendu d'abord, puis app.locals, puis res.locals",
      "Les options de rendu l'emportent, puis res.locals, puis app.locals",
      "Les trois doivent être identiques sinon le rendu échoue"
    ],
    "correctIndex": 2,
    "explanation": "Express fusionne app.locals, puis res.locals, puis l'objet d'options de rendu, les sources ultérieures l'emportant par clé. Une option par rendu remplace donc les défauts de requête et d'application.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Que fait l'option redirect de serve-static (true par défaut) pour une requête de répertoire sans slash final ?",
    "options": [
      "Elle sert le listing du répertoire en ligne",
      "Elle supprime le fichier index",
      "Elle passe aux routes",
      "Elle redirige vers le même chemin avec un slash final ajouté"
    ],
    "correctIndex": 3,
    "explanation": "La redirection vers l'URL terminée par un slash permet aux liens relatifs à l'intérieur du répertoire de se résoudre correctement. La désactiver garde la requête sur le chemin sans slash pour un traitement ultérieur.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Pourquoi une connexion échouée doit-elle renvoyer un seul message générique pour un utilisateur inconnu et un mot de passe erroné ?",
    "options": [
      "Pour ne pas révéler si le compte existe",
      "Pour faire réussir la force brute plus vite",
      "Parce que des messages distincts cassent les sessions",
      "Parce que les hachages de mots de passe ne peuvent pas être comparés"
    ],
    "correctIndex": 0,
    "explanation": "Des messages différents permettent aux attaquants d'énumérer les noms d'utilisateur valides avant de deviner les mots de passe. Une seule réponse d'identifiants invalides supprime cet oracle.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Que permet le passage d'un callback personnalisé à passport.authenticate ?",
    "options": [
      "Le stockage direct des mots de passe",
      "La gestion du succès, de l'échec et des erreurs dans le code de route, par exemple pour les API à jetons",
      "Le rendu automatique de vues",
      "Le contournement de toutes les stratégies"
    ],
    "correctIndex": 1,
    "explanation": "La forme avec callback donne à la route err, user et info directement au lieu du comportement par défaut de redirection ou 401. Les gestionnaires d'API l'utilisent pour émettre des jetons ou des corps d'erreur personnalisés.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Qu'accomplit req.session.touch() ?",
    "options": [
      "Il détruit immédiatement la session",
      "Il fait tourner le secret de session",
      "Il rafraîchit l'expiration stockée de la session sans en changer les données",
      "Il copie la session dans un cookie"
    ],
    "correctIndex": 2,
    "explanation": "touch marque la session comme active pour que son entrée dans le magasin reporte l'expiration. Avec resave désactivé, cela garde les utilisateurs présents mais inactifs connectés sans réécrire les données.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Que rend possible l'option exposedHeaders de cors ?",
    "options": [
      "L'envoi de cookies cross-origin",
      "L'autorisation de toute origine",
      "Le saut des contrôles de pré-vérification",
      "La lecture par le JavaScript du navigateur d'en-têtes de réponse personnalisés tels que Link ou total-count"
    ],
    "correctIndex": 3,
    "explanation": "Les scripts cross-origin ne peuvent par défaut lire que les en-têtes CORS à liste sûre. exposedHeaders met sur liste blanche des en-têtes de réponse supplémentaires via Access-Control-Expose-Headers.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "response"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Que fait helmet hsts là où les navigateurs le respectent ?",
    "options": [
      "Il indique aux navigateurs d'atteindre le site en HTTPS pendant la période configurée",
      "Il hache les cookies de session",
      "Il limite par débit les tentatives de connexion",
      "Il désactive le keep-alive HTTP"
    ],
    "correctIndex": 0,
    "explanation": "Strict-Transport-Security instruit les navigateurs de passer les visites futures en HTTPS pendant max-age secondes. Cela empêche l'interception par rétrogradation après la première visite sécurisée.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Derrière un proxy inverse sans trust proxy défini, comment les seaux de limitation de débit sont-ils formés ?",
    "options": [
      "Un seau par agent utilisateur",
      "Chaque client partage le seau de l'IP du proxy, un client lourd peut donc épuiser le quota pour tous",
      "Les seaux indexent correctement par cookie de session",
      "La limitation de débit est automatiquement désactivée"
    ],
    "correctIndex": 1,
    "explanation": "Sans confiance au proxy, req.ip est l'adresse du proxy vue par le serveur. Tous les clients proxifiés partagent alors un seul seau sauf si la clé ou trust proxy est configuré.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "rate-limiting",
      "proxy"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Où les téléversements utilisateur doivent-ils être stockés pour qu'un fichier malveillant ne puisse pas être exécuté par le serveur web ?",
    "options": [
      "Dans le dossier de vues",
      "Dans res.locals pour la requête",
      "Hors de la racine web, avec des limites de taille et de type appliquées",
      "Dans le même dossier que les gestionnaires de routes"
    ],
    "correctIndex": 2,
    "explanation": "Stocker les téléversements hors de l'arborescence servie et valider type et taille empêche le contenu téléversé d'être atteint ou exécuté comme du code. L'application renvoie explicitement les fichiers validés en flux.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "file-upload"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Quelle affirmation sur une sous-application montée est vraie ?",
    "options": [
      "Les sous-applications ne peuvent pas définir leurs propres routes",
      "Monter une sous-application consomme un second port",
      "Les sous-applications n'ont aucun support middleware",
      "Une sous-application est une application Express complète qui peut aussi écouter seule en plus d'être montée"
    ],
    "correctIndex": 3,
    "explanation": "express() crée le même type d'application qu'elle finisse montée ou en écoute. Une instance peut donc être montée dans un parent pendant le développement et tourner seule dans son propre déploiement.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "app"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Outre les chaînes, quel type de valeur app.use peut-il accepter comme chemin de montage ?",
    "options": [
      "Une expression régulière comparée au chemin de la requête",
      "Un numéro de port",
      "Une Promise se résolvant en un chemin",
      "Un Buffer des octets du chemin"
    ],
    "correctIndex": 0,
    "explanation": "Les chemins de montage peuvent être des chaînes, des tableaux de chaînes ou des expressions régulières. Un montage RegExp laisse le middleware s'exécuter pour les chemins correspondant à un motif plutôt qu'à un préfixe fixe.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Dans Express 5, quels échecs d'un gestionnaire atteignent le middleware d'erreurs sans appels manuels next(err) ?",
    "options": [
      "Uniquement les erreurs de connexion à la base de données",
      "À la fois les throws synchrones et les promesses rejetées des gestionnaires async",
      "Uniquement les erreurs portant une propriété status",
      "Les échecs après que res.send a déjà été appelé"
    ],
    "correctIndex": 1,
    "explanation": "Express 5 traite un throw synchrone et une promesse renvoyée rejetée uniformément en les transmettant au middleware de gestion d'erreurs. Express 4 exigeait une interception manuelle uniquement pour le cas des promesses.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Que renvoie GET /f lorsque le fichier diffusé est manquant ?\n\n```\napp.get(\"/f\", (req, res) => {\n  const stream = fs.createReadStream(\"no.txt\");\n  stream.on(\"error\", () => res.status(500).send(\"read fail\"));\n  stream.pipe(res);\n});\n```",
    "options": [
      "Une réponse 200 vide",
      "Une connexion bloquée sans réponse",
      "500 avec le corps read fail, du gestionnaire d'erreur du flux",
      "404 du middleware statique"
    ],
    "correctIndex": 2,
    "explanation": "Le flux de lecture émet un événement d'erreur que pipe ne transmet pas. Le gestionnaire enregistré répond 500 avant que des octets du fichier ne soient écrits dans la réponse.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Que vaut req.ip lorsque le pair direct est loopback et que le client transféré est public ?\n\n```\napp.set(\"trust proxy\", \"loopback\");\napp.get(\"/ip\", (req, res) => res.send(req.ip));\n// X-Forwarded-For: 203.0.113.9, peer 127.0.0.1\n```",
    "options": [
      "127.0.0.1, le pair direct",
      "Une chaîne vide",
      "Le nom loopback lui-même",
      "203.0.113.9, car le pair loopback est de confiance pour le signaler"
    ],
    "correctIndex": 3,
    "explanation": "Faire confiance au loopback permet à Express de parcourir l'adresse du proxy local dans la chaîne de transfert. La première adresse non de confiance, le client public, devient req.ip.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Que fait le primaire lorsqu'un travailleur se termine dans cette configuration ?\n\n```\nif (cluster.isPrimary) {\n  cluster.fork();\n  cluster.on(\"exit\", () => cluster.fork());\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "Il crée un travailleur de remplacement pour continuer à servir",
      "Il se termine avec le travailleur",
      "Il attend la fin des deux travailleurs",
      "Il redémarre toute la machine"
    ],
    "correctIndex": 0,
    "explanation": "L'écouteur d'exit s'exécute dans le primaire lorsqu'un travailleur meurt. Recréer replace celui-ci, restaurant le nombre de travailleurs sans redémarrer les travailleurs survivants.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Que répond GET /health après que SIGTERM a commencé le drainage ?\n\n```\nlet ready = true;\nprocess.on(\"SIGTERM\", () => { ready = false; server.close(); });\napp.get(\"/health\", (req, res) => res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));\n```",
    "options": [
      "200 ok, car les contrôles de santé ignorent la disponibilité",
      "503 draining, pour que les répartiteurs cessent de router du nouveau trafic",
      "Une redirection vers /",
      "Connexion refusée par Express lui-même sans exécution du gestionnaire"
    ],
    "correctIndex": 1,
    "explanation": "Le gestionnaire de signal bascule ready avant de fermer l'écouteur. Les requêtes de santé pendant le drainage reçoivent donc 503, signalant aux répartiteurs d'arrêter d'envoyer du nouveau travail.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Qu'est-ce qui est servi sur / par une application fraîchement générée après npm start ?\n\n```\n// generated routes/index.js\nrouter.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Express\" });\n});\n```",
    "options": [
      "Un 404, car les applications générées n'ont aucune route",
      "Uniquement le mot Express en texte brut",
      "Le template index généré rendu avec le titre Express",
      "Un objet JSON { \"title\": \"Express\" }"
    ],
    "correctIndex": 2,
    "explanation": "Le squelette enregistre un routeur index dont le gestionnaire GET rend la vue index. Démarrer via bin/www sert donc la page d'accueil générée à la racine.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "views"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Quel résultat ce cas supertest donne-t-il lorsque seule GET / est définie ?\n\n```\ntest(\"missing gives 404\", async () => {\n  await request(app).get(\"/missing\").expect(404);\n});\n```",
    "options": [
      "Il échoue car app n'a jamais écouté",
      "Il expire en attente d'un port",
      "Il envoie un 500 du gestionnaire par défaut",
      "Il réussit, car aucune route ne correspond à /missing"
    ],
    "correctIndex": 3,
    "explanation": "supertest fournit son propre transport éphémère pour l'application exportée. Un chemin sans correspondance produit un 404, exactement comme l'attente l'exige.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "routing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Que change-t-il pour le second rendu lorsque NODE_ENV=production est défini avant le démarrage ?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"index\"));\n```",
    "options": [
      "Les templates compilés sont mis en cache, les rendus ultérieurs réutilisent la première compilation",
      "Les templates sont rendus comme du texte brut",
      "Le répertoire de vues devient ./templates",
      "Le rendu est désactivé en production"
    ],
    "correctIndex": 0,
    "explanation": "Le mode production active le cache de vues par défaut. Le premier rendu compile index.pug et les requêtes suivantes réutilisent la fonction compilée jusqu'au redémarrage.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "views"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Qu'apparaît-il dans le terminal pour chaque requête avec ce journaliseur ?\n\n```\napp.use(morgan(\"dev\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Les en-têtes complets de requête et de réponse",
      "Une ligne codée par couleurs avec méthode, chemin, statut et temps de réponse",
      "Rien, le format dev est silencieux",
      "Uniquement les erreurs au-dessus du statut 500"
    ],
    "correctIndex": 1,
    "explanation": "Le format dev imprime une ligne compacte colorée par requête, coloriée selon la classe de statut sur les terminaux compatibles. Il vise le développement local plutôt que l'agrégation en production.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Que reçoit un GET /x répété avec l'ETag fort renvoyé ?\n\n```\napp.set(\"etag\", \"strong\");\napp.get(\"/x\", (req, res) => res.send(\"hi\"));\n// request sends If-None-Match with the strong ETag from the first response\n```",
    "options": [
      "200 avec le corps hi à nouveau",
      "404 car les ETags expirent instantanément",
      "304 Not Modified sans corps",
      "500 de la génération d'ETag"
    ],
    "correctIndex": 2,
    "explanation": "Un ETag fort correspondant exactement à If-None-Match indique à Express que le corps en cache est à jour. Il répond 304 pour que le client réutilise sa copie au lieu de retélécharger hi.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "performance",
      "response"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Quel est le type de req.query.q dans ce gestionnaire ?\n\n```\nimport type { RequestHandler } from \"express\";\nconst handler: RequestHandler<{}, {}, {}, { q: string }> = (req, res) => {\n  res.send(req.query.q);\n};\n```",
    "options": [
      "unknown à la compilation",
      "string[] toujours",
      "number, contraint par le générique",
      "string, d'après la forme de requête déclarée"
    ],
    "correctIndex": 3,
    "explanation": "Le quatrième générique de RequestHandler type l'objet de requête (query). Avec { q: string } déclaré, req.query.q est une chaîne pour le compilateur.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "query"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Que reçoit une requête répétée conditionnelle lorsque les etags sont désactivés ?\n\n```\napp.disable(\"etag\");\napp.get(\"/x\", (req, res) => res.send(\"hi\"));\n// repeat request sends If-None-Match: \"abc\"\n```",
    "options": [
      "200 avec le corps complet hi, aucun ETag n'est généré à comparer",
      "304, car désactiver etag force le succès de revalidation",
      "404 de l'assistant send",
      "Un ETag fort quand même tiré du défaut"
    ],
    "correctIndex": 0,
    "explanation": "Désactiver le paramètre etag arrête Express de générer des validateurs pour les réponses send. Sans ETag actuel à comparer, la requête conditionnelle reçoit le corps 200 complet.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Que répond à GET /users/ avec le routage strict activé ?\n\n```\napp.set(\"strict routing\", true);\napp.get(\"/users\", (req, res) => res.send(\"list\"));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "list, le slash final toujours ignoré",
      "Le 404 personnalisé, car /users/ diffère de /users en routage strict",
      "Une redirection vers /users",
      "Un 500 dû au slash final"
    ],
    "correctIndex": 1,
    "explanation": "Le routage strict rend le slash final significatif. Le chemin /users/ ne correspond plus à la route /users et passe au gestionnaire 404.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "routing",
      "app"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Que renvoie GET /a ici ?\n\n```\napp.get(\"/a\", (req, res, next) => next(\"route\"), (req, res) => res.send(\"first\"));\napp.get(\"/a\", (req, res) => res.send(\"second\"));\n```",
    "options": [
      "first, du gestionnaire frère sauté",
      "Rien, next(\"route\") termine la requête",
      "second, de la route correspondante suivante",
      "Une réponse d'erreur 500"
    ],
    "correctIndex": 2,
    "explanation": "next(\"route\") saute les gestionnaires restants attachés à la route actuelle. Express continue alors à correspondre et atteint le second gestionnaire GET /a.",
    "docUrl": "https://expressjs.com/en/guide/routing.html",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour une requête avec Accept: text/html et ce gestionnaire ?\n\n```\napp.get(\"/negotiate\", (req, res) => {\n  res.send(req.accepts([\"json\", \"html\"]) || \"none\");\n});\n```",
    "options": [
      "json, le premier type listé",
      "application/json, le premier type listé",
      "none",
      "html, le type correspondant à l'en-tête Accept"
    ],
    "correctIndex": 3,
    "explanation": "req.accepts compare les types proposés à l'en-tête Accept et renvoie celui qui correspond. text/html correspond à l'entrée html proposée, html est donc envoyé.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "request",
      "response"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Quelle branche s'exécute pour une requête avec Accept: application/json ?\n\n```\napp.get(\"/doc\", (req, res) => {\n  res.format({\n    \"text/plain\": () => res.send(\"plain\"),\n    \"application/json\": () => res.json({ ok: true })\n  });\n});\n```",
    "options": [
      "La branche application/json, envoyant {\"ok\":true}",
      "La branche text/plain par défaut",
      "Une réponse 406, le format ne correspond jamais",
      "Les deux branches dans l'ordre d'enregistrement"
    ],
    "correctIndex": 0,
    "explanation": "res.format effectue une négociation de contenu sur les clés fournies et invoque le callback correspondant. Un Accept application/json exécute donc une fois la branche JSON.",
    "docUrl": "https://expressjs.com/en/5x/api/response/",
    "topics": [
      "response",
      "request"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Que renvoie GET /api/v1/x depuis le routeur le plus interne ?\n\n```\nconst inner = express.Router();\ninner.get(\"/x\", (req, res) => res.send(req.baseUrl));\nconst outer = express.Router();\nouter.use(\"/v1\", inner);\napp.use(\"/api\", outer);\n```",
    "options": [
      "Uniquement /v1, du montage le plus interne",
      "/api/v1, accumulé des deux montages",
      "Le chemin complet /api/v1/x",
      "Une chaîne vide"
    ],
    "correctIndex": 1,
    "explanation": "baseUrl accumule chaque préfixe de montage lorsque le contrôle descend dans des routeurs imbriqués. Dans le gestionnaire interne, il vaut donc /api/v1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "router",
      "mounting"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Que renvoie GET /a lorsque le gestionnaire d'erreurs récupère avec un next() simple ?\n\n```\napp.get(\"/a\", (req, res, next) => next(new Error(\"x\")));\napp.use((err, req, res, next) => next());\napp.use((req, res) => res.send(\"resumed\"));\n```",
    "options": [
      "500 avec le corps x",
      "Rien, un next() simple dans un gestionnaire d'erreurs bloque",
      "resumed, du middleware normal après le gestionnaire d'erreurs",
      "custom du corps du gestionnaire d'erreurs"
    ],
    "correctIndex": 2,
    "explanation": "Appeler next() sans argument efface l'état d'erreur et reprend les couches ordinaires après le gestionnaire. Le middleware normal suivant envoie alors resumed.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Que répond à GET /.hidden.txt avec les dotfiles refusés ?\n\n```\napp.use(express.static(\"public\", { dotfiles: \"deny\" }));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "Le contenu du fichier depuis public",
      "nf du gestionnaire de repli",
      "Une redirection vers /",
      "403 de serve-static"
    ],
    "correctIndex": 3,
    "explanation": "Le paramètre deny fait refuser les dotfiles par serve-static avec 403. Le gestionnaire de repli ultérieur n'est jamais atteint pour ce chemin.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-files",
      "security"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé pour GET /w/abc avec ce callback de paramètre ?\n\n```\napp.param(\"word\", (req, res, next, val) => {\n  req.checkedWord = val.toUpperCase();\n  next();\n});\napp.get(\"/w/:word\", (req, res) => res.send(req.checkedWord));\n```",
    "options": [
      "ABC, mis en majuscules par le callback de paramètre avant le gestionnaire",
      "abc, les callbacks de paramètre ne peuvent pas modifier les données",
      "Un 500 car app.param s'exécute après les gestionnaires",
      "undefined, le callback ne s'exécute que pour POST"
    ],
    "correctIndex": 0,
    "explanation": "Les callbacks de paramètre s'exécutent lorsque la route correspond, avant le gestionnaire, avec la chaîne capturée comme val. Stocker la valeur en majuscules permet au gestionnaire d'envoyer ABC.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "params",
      "app"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Quel JSON est envoyé pour GET /s?a[b]=1 avec l'analyseur de requête simple ?\n\n```\napp.set(\"query parser\", \"simple\");\napp.get(\"/s\", (req, res) => res.json(req.query));\n```",
    "options": [
      "{\"a\":{\"b\":\"1\"}} imbriqué par analyse entre crochets",
      "{\"a[b]\":\"1\"} conservé comme clé plate",
      "Un objet vide car l'analyse simple échoue",
      "{\"b\":\"1\"} avec le préfixe supprimé"
    ],
    "correctIndex": 1,
    "explanation": "L'analyseur simple utilise la sémantique plate de querystring, les crochets n'ont donc aucun sens d'imbrication. Tout le texte a[b] reste la clé avec la valeur 1.",
    "docUrl": "https://expressjs.com/en/5x/api/request/",
    "topics": [
      "query",
      "app"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Que vaut req.body pour un POST text/csv avec cet analyseur ?\n\n```\napp.use(express.text({ type: \"text/csv\" }));\napp.post(\"/csv\", (req, res) => res.send(String(req.body)));\n```",
    "options": [
      "{\"a\":\"b\"} analysé comme JSON",
      "Un objet vide",
      "Le texte CSV brut comme chaîne",
      "undefined, l'analyseur texte ne peut pas s'exécuter"
    ],
    "correctIndex": 2,
    "explanation": "L'option type route les requêtes text/csv vers l'analyseur texte, qui décode le flux en chaîne. Le gestionnaire reçoit donc la charge CSV inchangée.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "body-parsers",
      "request"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Quelle chaîne exacte GET /raw-echo renvoie-t-il après un POST avec un JSON espacé ?\n\n```\napp.use(express.json({\n  verify: (req, res, buf) => { req.rawBody = buf.toString(); }\n}));\napp.post(\"/raw-echo\", (req, res) => res.send(req.rawBody));\n// body bytes: {  \"a\": 1 }\n```",
    "options": [
      "{\"a\":1} resérialisé sans espaces",
      "undefined car verify s'exécute trop tard",
      "Une erreur d'analyseur envoyée au middleware d'erreurs",
      "Les octets d'origine {  \"a\": 1 } avec les espaces intacts"
    ],
    "correctIndex": 3,
    "explanation": "verify s'exécute sur le tampon intact avant l'analyse JSON, rawBody préserve donc les octets exactement envoyés. Le renvoyer renvoie le JSON espacé tel quel.",
    "docUrl": "https://expressjs.com/en/resources/middleware/body-parser.html",
    "topics": [
      "json",
      "body-parsers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Que vaut req.body.items pour POST items[]=x&items[]=y avec l'analyse étendue ?\n\n```\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/f\", (req, res) => res.json(req.body.items));\n```",
    "options": [
      "Le tableau [\"x\",\"y\"]",
      "Uniquement la chaîne y",
      "Un objet {\"0\":\"x\",\"1\":\"y\"}",
      "undefined, les crochets vides sont invalides"
    ],
    "correctIndex": 0,
    "explanation": "qs interprète les crochets vides comme une syntaxe d'ajout à un tableau en analyse étendue. Les deux valeurs envoyées se collectent dans items dans l'ordre d'envoi.",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "urlencoded",
      "body-parsers"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Que répond cette route lorsque trois fichiers sont postés vers une limite de deux fichiers ?\n\n```\nconst upload = multer({ dest: \"uploads/\", limits: { files: 2 } });\napp.post(\"/many\", upload.array(\"photos\"), (req, res) => res.send(\"ok\"));\napp.use((err, req, res, next) => res.status(400).send(err.code));\n```",
    "options": [
      "ok, les fichiers supplémentaires sont silencieusement écartés",
      "400 avec LIMIT_FILE_COUNT de l'erreur multer",
      "500 d'une erreur de jeton non interceptée",
      "201 créé avec les trois fichiers"
    ],
    "correctIndex": 1,
    "explanation": "Multer applique la limite de fichiers pendant le flux et transmet une MulterError codée. Le middleware d'erreurs répond donc 400 avec LIMIT_FILE_COUNT comme corps.",
    "docUrl": "https://expressjs.com/en/resources/middleware/multer.html",
    "topics": [
      "file-upload",
      "error-handling"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Quel statut et quel corps résultent de POST /opt avec un corps JSON vide ?\n\n```\napp.use(express.json());\napp.post(\"/opt\", body(\"q\").isLength({ min: 1 }).withMessage(\"q required\"), (req, res) => {\n  const errors = validationResult(req);\n  if (!errors.isEmpty()) return res.status(422).json({ msg: errors.array()[0].msg });\n  res.send(\"ok\");\n});\n```",
    "options": [
      "200 ok, les champs manquants passent toujours",
      "500 de validationResult",
      "422 avec {\"msg\":\"q required\"}",
      "400 avec un corps vide"
    ],
    "correctIndex": 2,
    "explanation": "Le q manquant échoue au contrôle de longueur minimale et enregistre le message personnalisé. Le gestionnaire voit un résultat non vide et répond 422 avec ce message.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "validation",
      "json"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Que contient document.cookie après cette réponse, sur la page qui l'a définie ?\n\n```\napp.get(\"/set\", (req, res) => {\n  res.cookie(\"pref\", \"dark\", { httpOnly: true });\n  res.send(\"ok\");\n});\n// page script then reads document.cookie\n```",
    "options": [
      "pref=dark est inclus car le cookie vient d'être défini",
      "Le texte complet de l'en-tête Set-Cookie",
      "Une erreur lancée à la lecture de document.cookie",
      "Il n'inclut pas pref=dark, car httpOnly le masque à JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "Un cookie httpOnly est toujours envoyé par le navigateur au serveur, mais le JavaScript côté client ne peut pas le lire via document.cookie. Les scripts de la page ne voient donc jamais la valeur pref.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cookie-parser.html",
    "topics": [
      "cookies",
      "security"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Que répond à GET / lorsque le fichier de vue n'existe pas ?\n\n```\napp.set(\"view engine\", \"pug\");\napp.get(\"/\", (req, res) => res.render(\"missing\"));\napp.use((err, req, res, next) => res.status(500).send(\"render fail\"));\n```",
    "options": [
      "500 avec le corps render fail du gestionnaire d'erreurs",
      "200 avec une page vide",
      "404 avec le corps render fail",
      "La page d'erreur Express par défaut montrant la pile"
    ],
    "correctIndex": 0,
    "explanation": "Une recherche de template échouée fait passer une erreur à res.render comme si next(err) avait été appelé. Le middleware de gestion d'erreurs enregistré après la route la reçoit et envoie la réponse 500.",
    "docUrl": "https://expressjs.com/en/guide/using-template-engines.html",
    "topics": [
      "views",
      "template-engines"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Que renvoie le second GET /count ?\n\n```\napp.locals.count = 0;\napp.get(\"/count\", (req, res) => {\n  app.locals.count += 1;\n  res.send(String(app.locals.count));\n});\n```",
    "options": [
      "\"0\" à chaque requête, car locals se réinitialisent par requête",
      "\"2\", car app.locals est partagé entre requêtes",
      "\"1\" aussi à la seconde requête",
      "Un 500, car app.locals est en lecture seule"
    ],
    "correctIndex": 1,
    "explanation": "app.locals est un seul objet vivant sur l'application, chaque gestionnaire mute donc le même compteur. La première requête envoie 1 et la seconde envoie 2.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "locals",
      "views"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Que répond à GET / lorsque public/index.html existe mais que l'option index est désactivée ?\n\n```\napp.use(express.static(\"public\", { index: false }));\napp.use((req, res) => res.status(404).send(\"nf\"));\n```",
    "options": [
      "public/index.html servi par serve-static",
      "Une redirection vers /index.html",
      "404 avec le corps nf du gestionnaire de repli",
      "403 de serve-static"
    ],
    "correctIndex": 2,
    "explanation": "Mettre index à false arrête serve-static de chercher un fichier index de répertoire. La requête passe au gestionnaire ultérieur, qui répond 404.",
    "docUrl": "https://expressjs.com/en/resources/middleware/serve-static.html",
    "topics": [
      "static-assets",
      "static-files"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Quel statut POST /admin obtient-il d'un éditeur connecté ?\n\n```\napp.post(\"/admin\", (req, res) => {\n  if (!req.user) return res.status(401).send(\"login\");\n  if (req.user.role !== \"admin\") return res.status(403).send(\"forbidden\");\n  res.send(\"panel\");\n});\n// req.user is { role: \"editor\" }\n```",
    "options": [
      "200 avec le corps panel",
      "401 avec le corps login",
      "404 car /admin n'est pas une vraie ressource",
      "403 avec le corps forbidden, car l'éditeur est authentifié mais non autorisé"
    ],
    "correctIndex": 3,
    "explanation": "req.user est présent, le contrôle d'authentification passe donc. Le contrôle de rôle échoue ensuite pour un éditeur et le gestionnaire répond 403.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "authentication",
      "security"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Qu'envoie ce gestionnaire après des identifiants locaux valides ?\n\n```\napp.post(\"/login\", passport.authenticate(\"local\", { session: false }), (req, res) => {\n  res.send(String(req.user.id));\n});\n// strategy calls done(null, { id: 8 })\n```",
    "options": [
      "\"8\", depuis req.user défini pour cette requête même sans session",
      "\"undefined\", car session false laisse req.user vide",
      "Une redirection vers /login",
      "401 avec un corps vide"
    ],
    "correctIndex": 0,
    "explanation": "Une authentification réussie remplit req.user avant l'exécution du gestionnaire suivant, quelle que soit l'option de session utilisée. session false saute seulement la persistance d'une session de connexion, l'identifiant est donc toujours disponible ici.",
    "docUrl": "https://expressjs.com/en/resources/middleware.html",
    "topics": [
      "passport",
      "authentication"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Que renvoie GET /out après la destruction de la session ?\n\n```\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\napp.get(\"/out\", (req, res) => {\n  req.session.destroy(() => res.send(req.session === undefined ? \"gone\" : \"present\"));\n});\n```",
    "options": [
      "\"present\", car destroy efface seulement les données stockées",
      "\"gone\", car destroy annule req.session",
      "Un 500 de la destruction d'une session undefined",
      "Une redirection 302 émise par express-session"
    ],
    "correctIndex": 1,
    "explanation": "req.session.destroy() supprime la session et annule req.session sur la requête. Dans son callback, la session vaut donc undefined et le gestionnaire envoie gone.",
    "docUrl": "https://expressjs.com/en/resources/middleware/session.html",
    "topics": [
      "sessions",
      "cookies"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Quels en-têtes accompagnent un GET simple depuis https://app.example ?\n\n```\napp.use(cors({ origin: \"https://app.example\", credentials: true }));\napp.get(\"/me\", (req, res) => res.json({ ok: true }));\n// Origin: https://app.example\n```",
    "options": [
      "Access-Control-Allow-Origin: * associé aux identifiants autorisés",
      "Aucun en-tête CORS, car credentials désactive le middleware cors",
      "Access-Control-Allow-Origin: https://app.example et Access-Control-Allow-Credentials: true",
      "Uniquement Access-Control-Allow-Methods, sans en-tête d'origine"
    ],
    "correctIndex": 2,
    "explanation": "Avec une origine précise configurée, cors renvoie cette origine au lieu d'un caractère générique. credentials true ajoute l'en-tête d'autorisation des identifiants que les requêtes navigateur avec identifiants exigent.",
    "docUrl": "https://expressjs.com/en/resources/middleware/cors.html",
    "topics": [
      "cors",
      "security"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Quel en-tête GET / porte-t-il avec cette configuration ?\n\n```\napp.use(helmet.frameguard({ action: \"deny\" }));\napp.get(\"/\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "X-Frame-Options: SAMEORIGIN",
      "Content-Security-Policy: frame-ancestors none",
      "X-Content-Type-Options: nosniff",
      "X-Frame-Options: DENY"
    ],
    "correctIndex": 3,
    "explanation": "helmet.frameguard est le middleware autonome de protection contre le clickjacking, et l'action deny interdit l'encadrement par toute origine. Il définit X-Frame-Options à DENY sur la réponse.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "helmet",
      "security"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Que reçoit une requête avec x-api-key k2 après que k1 a utilisé le quota ?\n\n```\nconst limiter = rateLimit({\n  windowMs: 60000,\n  max: 1,\n  keyGenerator: (req) => req.get(\"x-api-key\") || req.ip\n});\napp.use(limiter);\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n// k1 already made one successful request in this window\n```",
    "options": [
      "200 ok, car k2 a son propre seau",
      "429, car un max de 1 est global pour toutes les clés",
      "401, car le limiteur rejette les clés API",
      "500, car req.get ne peut pas être utilisé dans keyGenerator"
    ],
    "correctIndex": 0,
    "explanation": "keyGenerator remplace la clé par défaut fondée sur l'IP par la valeur de l'en-tête de clé API. Chaque clé distincte obtient un compteur séparé, k2 n'est donc pas affecté par la requête que k1 a déjà faite.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "rate-limiting",
      "middleware"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Où GET /go?next=https://evil.example envoie-t-il le navigateur ?\n\n```\napp.get(\"/go\", (req, res) => {\n  const next = req.query.next || \"/\";\n  if (!next.startsWith(\"/\")) return res.redirect(\"/\");\n  res.redirect(next);\n});\n```",
    "options": [
      "Vers https://evil.example, car next est respecté tel quel",
      "Vers \"/\", car les cibles externes absolues retombent sur la page d'accueil",
      "Nulle part, il répond 500 car startsWith échoue sur une chaîne de requête",
      "Vers /go lui-même, provoquant une boucle de redirection"
    ],
    "correctIndex": 1,
    "explanation": "La garde rejette toute valeur next ne commençant pas par un slash, ce qui bloque les URL externes absolues. Ces requêtes sont plutôt redirigées vers la page d'accueil.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-security.html",
    "topics": [
      "security",
      "request"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Que répond à GET /admin/boom ?\n\n```\nconst admin = express();\nadmin.get(\"/boom\", () => { throw new Error(\"x\"); });\napp.use(\"/admin\", admin);\napp.use((err, req, res, next) => res.status(500).send(\"parent-err\"));\n```",
    "options": [
      "500 avec le corps x du gestionnaire par défaut de la sous-application",
      "404 nf du repli parent",
      "500 avec le corps parent-err du gestionnaire d'erreurs parent",
      "200 ok, car le throw est avalé par le montage"
    ],
    "correctIndex": 2,
    "explanation": "La sous-application n'enregistre aucun middleware de gestion d'erreurs propre, l'erreur lancée se propage donc hors du montage. Le middleware d'erreurs enregistré dans le parent après le montage répond alors.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "sub-apps",
      "mounting"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Que renvoie GET /dogs ?\n\n```\napp.use([\"/cats\", \"/dogs\"], (req, res, next) => { req.animal = true; next(); });\napp.get(\"/dogs\", (req, res) => res.send(String(req.animal)));\n```",
    "options": [
      "\"undefined\", car les tableaux ne fonctionnent que sur les routes",
      "\"false\", car le middleware s'exécute après la route",
      "404, car le montage sur /dogs retire le chemin de la route",
      "\"true\", car l'entrée de montage /dogs a correspondu et défini le drapeau"
    ],
    "correctIndex": 3,
    "explanation": "app.use accepte un tableau de chemins de montage, et /dogs inclut le chemin demandé. Le middleware s'exécute donc avant la route et définit req.animal à true.",
    "docUrl": "https://expressjs.com/en/guide/using-middleware.html",
    "topics": [
      "mounting",
      "middleware"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Que répond à GET /api/x dans Express 5 ?\n\n```\napp.use(\"/api\", async (req, res, next) => {\n  await Promise.reject(new Error(\"mw fail\"));\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));\n```",
    "options": [
      "500 avec le corps mw fail du gestionnaire d'erreurs",
      "La requête reste bloquée jusqu'à expiration",
      "500 du gestionnaire par défaut montrant une trace de la pile",
      "200 ok, car les rejets dans les middlewares sont ignorés"
    ],
    "correctIndex": 0,
    "explanation": "Dans Express 5, une promesse rejetée d'un middleware est transmise au middleware de gestion d'erreurs comme un rejet de route. Le gestionnaire personnalisé enregistré ensuite envoie donc la réponse 500.",
    "docUrl": "https://expressjs.com/en/guide/error-handling.html",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Quel corps le client reçoit-il ?\n\n```\napp.get(\"/lines\", (req, res) => {\n  for (const n of [1, 2]) res.write(`id:${n}\\n`);\n  res.end();\n});\n```",
    "options": [
      "id:1id:2 sans séparateurs entre les blocs",
      "Deux lignes, \"id:1\" et \"id:2\", chacune terminée par un saut de ligne",
      "{\"id\":1}{\"id\":2} comme objets JSON",
      "undefined, car res.write après une boucle est invalide"
    ],
    "correctIndex": 1,
    "explanation": "Chaque res.write ajoute son bloc au corps diffusé, et le littéral de template ajoute un saut de ligne après chaque id. res.end() termine ensuite la réponse après les deux lignes.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "streaming",
      "response"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Que renvoie GET /h avec X-Forwarded-Host: example.org ?\n\n```\napp.enable(\"trust proxy\");\napp.get(\"/h\", (req, res) => res.send(req.hostname));\n// Host: internal.local\n```",
    "options": [
      "internal.local, pris dans l'en-tête Host",
      "example.org:443, avec le port transféré inclus",
      "example.org, pris dans X-Forwarded-Host",
      "undefined, car hostname ignore les en-têtes transférés"
    ],
    "correctIndex": 2,
    "explanation": "Lorsque trust proxy est activé, Express dérive req.hostname de X-Forwarded-Host lorsque cet en-tête est présent. L'en-tête Host interne n'est donc pas utilisé.",
    "docUrl": "https://expressjs.com/en/guide/behind-proxies.html",
    "topics": [
      "proxy",
      "request"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Combien de processus exécutent la branche listen dans cette configuration ?\n\n```\nif (cluster.isPrimary) {\n  for (let i = 0; i < 4; i++) cluster.fork();\n} else {\n  require(\"./app\").listen(3000);\n}\n```",
    "options": [
      "1, seul le premier travailleur écoute",
      "5, y compris le processus primaire",
      "0, car les travailleurs ne peuvent pas partager un port",
      "4 travailleurs écoutent, et le primaire lui-même n'écoute pas"
    ],
    "correctIndex": 3,
    "explanation": "Le primaire crée seulement des travailleurs et n'entre jamais dans la branche listen. Chacun des quatre travailleurs créés exécute la branche else et se lie au port partagé.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "clustering",
      "deployment"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Qu'arrive-t-il aux sockets keep-alive inactifs à l'arrivée de SIGTERM ?\n\n```\nconst server = app.listen(3000);\nprocess.on(\"SIGTERM\", () => {\n  server.close();\n  server.closeIdleConnections();\n});\n```",
    "options": [
      "Les sockets inactifs se ferment aussitôt tandis que les requêtes en cours peuvent se terminer",
      "Chaque socket, actif ou inactif, est détruit immédiatement",
      "Le serveur continue d'accepter indéfiniment de nouvelles connexions",
      "Le processus est tué instantanément avec SIGKILL"
    ],
    "correctIndex": 0,
    "explanation": "server.close() arrête les nouvelles connexions, et closeIdleConnections() termine les sockets keep-alive sans requête active. Les requêtes déjà en cours sont laissées à leur achèvement normal.",
    "docUrl": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown.html",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Que renvoie GET /users dans une application fraîchement générée ?\n\n```\n// generated routes/users.js\nrouter.get(\"/\", (req, res) => {\n  res.send(\"respond with a resource\");\n});\n```",
    "options": [
      "Le titre de la page d'accueil Express",
      "\"respond with a resource\" de la route users générée",
      "404, car les applications générées n'ont aucune route users",
      "Le fichier index.html statique de public"
    ],
    "correctIndex": 1,
    "explanation": "Le générateur scaffold un routeur users et le monte sur /users. Sa route index répond avec le texte standard respond with a resource.",
    "docUrl": "https://expressjs.com/en/starter/generator.html",
    "topics": [
      "express-generator",
      "router"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Quel résultat ce cas supertest donne-t-il ?\n\n```\nconst request = require(\"supertest\");\ntest(\"home is 200\", async () => {\n  await request(app).get(\"/missing\").expect(200);\n});\n// only GET / is defined\n```",
    "options": [
      "Il réussit, car 404 satisfait toute attente de statut",
      "Il réussit, avec le 404 implicitement affirmé",
      "Il échoue, car la réponse est 404 mais le test attend 200",
      "Il reste bloqué en attente d'un callback done"
    ],
    "correctIndex": 2,
    "explanation": "supertest expect(status) lance une erreur d'affirmation lorsque le statut réel diffère. Seule GET / est définie, /missing répond donc 404 et l'attente awaitée rejette.",
    "docUrl": "https://expressjs.com/en/4x/api.html",
    "topics": [
      "testing",
      "app"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Que renvoie GET /ready avant que la base de données n'émette open ?\n\n```\nlet ready = false;\nmongoose.connection.once(\"open\", () => { ready = true; });\napp.get(\"/ready\", (req, res) => res.status(ready ? 200 : 503).send(ready ? \"ready\" : \"not ready\"));\n```",
    "options": [
      "200 ready, car la disponibilité est supposée au démarrage",
      "404, car /ready n'est pas une route",
      "500 db error, car la connexion n'est pas encore ouverte",
      "503 not ready, car le drapeau ready est encore false"
    ],
    "correctIndex": 3,
    "explanation": "Jusqu'à ce que la connexion émette open, le drapeau reste false et le gestionnaire prend la branche 503. Un orchestrateur garde donc le trafic à l'écart jusqu'à ce que la base de données soit réellement utilisable.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "deployment",
      "app"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Quelle sortie de journal GET /x produit-il avec ce journaliseur ?\n\n```\napp.use(morgan(\":res[content-length]\"));\napp.get(\"/x\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "Une ligne contenant 2, la longueur du corps ok",
      "Une ligne contenant ok",
      "Aucune ligne de journal, car le jeton sélectionne un en-tête de requête",
      "Une ligne contenant GET /x 200"
    ],
    "correctIndex": 0,
    "explanation": "Le jeton :res[content-length] lit l'en-tête de réponse Content-Length, que res.send définit à 2 pour le corps ok. Morgan journalise donc ce nombre pour la requête.",
    "docUrl": "https://expressjs.com/en/resources/middleware/morgan.html",
    "topics": [
      "logging",
      "middleware"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Que reçoit un client compatible gzip pour GET /small avec cette configuration ?\n\n```\napp.use(compression({ threshold: 0 }));\napp.get(\"/small\", (req, res) => res.send(\"ok\"));\n```",
    "options": [
      "ok en clair sans en-tête d'encodage, car le corps est sous tout seuil",
      "ok gzipé avec Content-Encoding gzip, car un seuil de 0 laisse compresser les très petits corps",
      "406, car la compression rejette les petits corps",
      "500, car threshold doit être au moins 1024"
    ],
    "correctIndex": 1,
    "explanation": "L'option threshold est la taille minimale de corps digne d'être compressée, 0 désactive donc ce minimum. Même le corps ok de deux octets est donc gzipé pour un client acceptant gzip.",
    "docUrl": "https://expressjs.com/en/advanced/best-practice-performance.html",
    "topics": [
      "performance",
      "middleware"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Quel corps JSON GET /u/9 envoie-t-il ?\n\n```\nimport type { Request, Response } from \"express\";\napp.get(\"/u/:id\", (req: Request<{ id: string }>, res: Response<{ id: string }>) => {\n  res.json(req.params);\n});\n```",
    "options": [
      "{\"id\":9} avec un id numérique",
      "{\"name\":\"9\"} sous une clé différente",
      "{\"id\":\"9\"} avec la capture de route comme chaîne",
      "undefined, car les params typés sont effacés à l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "Les paramètres de route sont capturés depuis l'URL comme chaînes, ce que déclare exactement le générique { id: string }. res.json envoie donc l'id comme la chaîne \"9\".",
    "docUrl": "https://expressjs.com/en/5x/api.html",
    "topics": [
      "typescript-express",
      "params"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Que renvoie GET /env lorsque NODE_ENV=test est défini avant le démarrage ?\n\n```\napp.get(\"/env\", (req, res) => res.send(app.get(\"env\")));\n```",
    "options": [
      "\"development\", le défaut fixe d'Express",
      "\"production\", car le mode test est traité comme production",
      "undefined, car env n'est pas un paramètre lisible",
      "\"test\", car app.get(\"env\") lit NODE_ENV"
    ],
    "correctIndex": 3,
    "explanation": "Express initialise le paramètre env depuis NODE_ENV, avec repli sur development lorsqu'il n'est pas défini. Avec NODE_ENV=test, le gestionnaire envoie donc test.",
    "docUrl": "https://expressjs.com/en/5x/api/application/",
    "topics": [
      "app",
      "response"
    ]
  }
];
