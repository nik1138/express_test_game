// Express questions (fr), from the standalone question bank.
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
    "question": "Que fait ce code ?\nconst express = require(\"express\");\nconst app = express();\napp.listen(3000);",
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
    "question": "Quel en-tête manque dans les réponses avec cette configuration ?\nconst app = express();\napp.disable(\"x-powered-by\");\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "Que renvoie req.ip pour une requête avec X-Forwarded-For lorsque ceci est défini ?\napp.set(\"trust proxy\", 1);\napp.get(\"/ip\", (req, res) => res.send(req.ip));",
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
    "question": "Quel gestionnaire répond à GET /user ?\napp.get(\"/user\", (req, res) => res.send(\"get\"));\napp.post(\"/user\", (req, res) => res.send(\"post\"));",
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
    "question": "Quelle est la réponse à DELETE /secret ?\napp.all(\"/secret\", (req, res) => {\n  res.send(\"locked\");\n});",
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
    "question": "Que reçoit GET /book ?\napp.route(\"/book\")\n  .get((req, res) => res.send(\"read\"))\n  .post((req, res) => res.send(\"write\"));",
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
    "question": "Qu'est-ce que req.params.splat pour GET /a/b/c ?\napp.get(\"/a/*splat\", (req, res) => {\n  res.json(req.params);\n});",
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
    "question": "Avec quoi GET /user/42 répond-il ?\napp.get(\"/user/:id\", (req, res) => {\n  res.send(req.params.id);\n});",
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
    "question": "Avec quoi GET /u/7 répond-il ?\napp.param(\"id\", (req, res, next, val) => {\n  req.num = Number(val);\n  next();\n});\napp.get(\"/u/:id\", (req, res) => res.json(req.num));",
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
    "question": "Qu'est-ce que req.params.id pour GET /f/a%20b ?\napp.get(\"/f/:id\", (req, res) => {\n  res.json(req.params);\n});",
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
    "question": "Qu'est-ce qui est encodé en JSON dans la réponse à GET /s?tag=js&tag=node ?\napp.get(\"/s\", (req, res) => {\n  res.json(req.query.tag);\n});",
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
    "question": "Qu'est-ce qui est envoyé pour GET /q?page=2 ?\napp.get(\"/q\", (req, res) => {\n  res.send(typeof req.query.page);\n});",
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
    "question": "Quel est le corps de la réponse pour GET /h avec l'en-tête X-Token: abc ?\napp.get(\"/h\", (req, res) => {\n  res.send(req.get(\"x-token\"));\n});",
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
    "question": "Qu'affiche res.send pour GET /admin/users ?\nconst r = express.Router();\nr.get(\"/users\", (req, res) => res.send(req.originalUrl));\napp.use(\"/admin\", r);",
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
    "question": "Qu'est-ce que req.path pour GET /p?x=1 ?\napp.get(\"/p\", (req, res) => {\n  res.send(req.path);\n});",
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
    "question": "Que reçoit ce point de terminaison pour une requête avec Cookie: theme=dark ?\napp.use(cookieParser());\napp.get(\"/c\", (req, res) => {\n  res.json(req.cookies);\n});",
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
    "question": "Quel statut et quel corps cela envoie-t-il ?\napp.post(\"/item\", (req, res) => {\n  res.status(201).json({ ok: true });\n});",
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
    "question": "Que reçoit GET /old ?\napp.get(\"/old\", (req, res) => {\n  res.redirect(301, \"/new\");\n});",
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
    "question": "Quel type de contenu est envoyé ici ?\napp.get(\"/html\", (req, res) => {\n  res.type(\"html\").send(\"<b>hi</b>\");\n});",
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
    "question": "Pourquoi ce gestionnaire échoue-t-il ?\napp.get(\"/file\", (req, res) => {\n  res.sendFile(\"report.pdf\");\n});",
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
    "question": "Que reçoit le client ?\napp.get(\"/head\", (req, res) => {\n  res.set(\"X-A\", \"1\");\n  res.end();\n});",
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
    "question": "Qu'est-ce qui est journalisé lorsque GET / est demandé ?\napp.use((req, res, next) => {\n  console.log(\"before\");\n  next();\n});\napp.get(\"/\", (req, res) => {\n  console.log(\"route\");\n  res.send(\"ok\");\n});",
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
    "question": "Quelle est la réponse à GET /x ?\napp.use((req, res, next) => {\n  res.send(\"stop\");\n});\napp.get(\"/x\", (req, res) => res.send(\"route\"));",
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
    "question": "Quelles requêtes exécutent la fonction ?\napp.use(\"/api\", (req, res, next) => {\n  console.log(\"api\");\n  next();\n});",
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
    "question": "Que se passe-t-il pour POST / avec le corps { bad json ?\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body));",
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
    "question": "Avec quoi GET /api/x répond-il ?\nconst r = express.Router();\nr.get(\"/x\", (req, res) => res.send(\"ok\"));\napp.use(\"/api\", r);",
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
    "question": "Quand le middleware de journalisation s'exécute-t-il ?\nconst r = express.Router();\nr.use((req, res, next) => {\n  console.log(\"hit\");\n  next();\n});\nr.get(\"/a\", (req, res) => res.send(\"a\"));\napp.use(\"/r\", r);",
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
    "question": "Quelle clé req.params manque dans le gestionnaire enfant ?\nconst r = express.Router();\nr.get(\"/:tab\", (req, res) => res.json(req.params));\napp.use(\"/u/:id\", r);",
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
    "question": "Que reçoit PUT /item ?\nconst r = express.Router();\nr.route(\"/item\")\n  .get((req, res) => res.send(\"get\"))\n  .put((req, res) => res.send(\"put\"));\napp.use(r);",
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
    "question": "Quelle est la réponse à GET /boom ?\napp.get(\"/boom\", () => {\n  throw new Error(\"x\");\n});\napp.use((err, req, res, next) => {\n  res.status(500).send(err.message);\n});",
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
    "question": "Comment Express 5 traite-t-il ce gestionnaire ?\napp.get(\"/async\", async (req, res) => {\n  throw new Error(\"fail\");\n});\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "Quelle fonction s'exécute après next(err) ?\napp.get(\"/a\", (req, res, next) => next(new Error(\"bad\")));\napp.use((req, res) => res.send(\"normal\"));\napp.use((err, req, res, next) => res.status(400).send(err.message));",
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
    "question": "Qu'est-ce qui est renvoyé pour GET /missing ?\napp.get(\"/ok\", (req, res) => res.send(\"ok\"));\napp.use((req, res) => res.status(404).send(\"nope\"));",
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
    "question": "Que renvoie GET /style.css ?\napp.use(express.static(\"public\"));\n\n// public/style.css exists",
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
    "question": "Qu'est-ce qui est servi pour GET / lorsque public/index.html existe ?\napp.use(express.static(\"public\"));",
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
    "question": "Quelle directive Cache-Control est définie pour les fichiers statiques ?\napp.use(express.static(\"public\", { maxAge: \"1d\" }));",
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
    "question": "Qu'est-ce que req.body.a pour un POST JSON avec le corps {\"a\":1} ?\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body.a));",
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
    "question": "Que se passe-t-il pour un POST avec Content-Type text/plain ?\napp.use(express.json());\napp.post(\"/\", (req, res) => res.json(req.body ?? null));",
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
    "question": "Qu'envoie GET /data ?\napp.get(\"/data\", (req, res) => {\n  res.json({ a: 1 });\n});",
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
    "question": "Comment le corps de la réponse est-il formaté ?\napp.set(\"json spaces\", 2);\napp.get(\"/x\", (req, res) => res.json({ a: 1 }));",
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
    "question": "Qu'est-ce que req.body.a.b pour POST a[b]=c ?\napp.use(express.urlencoded({ extended: true }));\napp.post(\"/\", (req, res) => res.send(req.body.a.b));",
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
    "question": "Quelle clé existe dans req.body pour POST a[b]=c ?\napp.use(express.urlencoded({ extended: false }));\napp.post(\"/\", (req, res) => res.json(Object.keys(req.body)));",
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
    "question": "Quelle propriété contient le fichier téléversé ?\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/up\", upload.single(\"avatar\"), (req, res) => {\n  res.json({ name: req.file.originalname });\n});",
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
    "question": "Qu'est-ce que req.files.length pour deux photos ?\nconst upload = multer({ dest: \"uploads/\" });\napp.post(\"/photos\", upload.array(\"photos\", 2), (req, res) => {\n  res.json(req.files.length);\n});",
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
    "question": "Qu'est-ce qui est requis pour que res.render trouve index ?\napp.set(\"view engine\", \"ejs\");\napp.get(\"/\", (req, res) => {\n  res.render(\"index\", { title: \"Hi\" });\n});",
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
    "question": "Où site est-il disponible dans le template ?\napp.locals.site = \"Example\";\napp.get(\"/\", (req, res) => {\n  res.render(\"page\");\n});",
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
    "question": "Quel en-tête cela ajoute-t-il aux réponses ?\nconst cors = require(\"cors\");\napp.use(cors());",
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
    "question": "Qu'ajoute ce middleware ?\nconst helmet = require(\"helmet\");\napp.use(helmet());",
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
    "question": "Que produit cette configuration pour chaque requête ?\nconst morgan = require(\"morgan\");\napp.use(morgan(\"combined\"));",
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
    "question": "Que fournit ce middleware de session ?\nconst session = require(\"express-session\");\napp.use(session({ secret: \"key\", resave: false, saveUninitialized: false }));\napp.get(\"/\", (req, res) => {\n  res.send(typeof req.session);\n});",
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
    "question": "Quel statut reçoit un e-mail invalide ?\\nconst { body, validationResult } = require(\"express-validator\");\\napp.post(\"/signup\", body(\"email\").isEmail(), (req, res) => {\\n  if (!validationResult(req).isEmpty()) return res.status(400).send(\"invalid\");\\n  res.send(\"ok\");\\n});",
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
    "question": "Que se passe-t-il pour un POST /age avec le corps JSON {\"age\":17} ?\\napp.use(express.json());\\napp.post(\"/age\", check(\"age\").isInt({ min: 18 }), (req, res) => {\\n  if (!validationResult(req).isEmpty()) return res.status(422).json({ ok: false });\\n  res.json({ ok: true });\\n});",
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
    "question": "Que vaut req.body.name dans le gestionnaire ?\\napp.use(express.urlencoded({ extended: false }));\\napp.post(\"/name\", body(\"name\").trim().escape(), (req, res) => {\\n  res.send(req.body.name);\\n});",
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
    "question": "Que renvoie GET /c pour une requête avec Cookie: theme=dark ?\\napp.use(cookieParser());\\napp.get(\"/c\", (req, res) => {\\n  res.json(req.cookies);\\n});",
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
    "question": "Que contient req.signedCookies pour un cookie signé valide ?\\napp.use(cookieParser(\"secret\"));\\napp.get(\"/set\", (req, res) => res.cookie(\"role\", \"admin\", { signed: true }).send(\"set\"));\\napp.get(\"/get\", (req, res) => res.json(req.signedCookies));",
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
    "question": "Quel en-tête res.clearCookie(\"token\") produit-il ?\\napp.get(\"/logout\", (req, res) => {\\n  res.clearCookie(\"token\");\\n  res.send(\"bye\");\\n});",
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
    "question": "Quel est le corps de la troisième requête à /count faite par le même client ?\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\\napp.get(\"/count\", (req, res) => {\\n  req.session.views = (req.session.views || 0) + 1;\\n  res.send(String(req.session.views));\\n});",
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
    "question": "Que change saveUninitialized à false ici ?\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: false }));\\napp.get(\"/plain\", (req, res) => res.send(\"hi\"));\\napp.get(\"/set\", (req, res) => { req.session.user = \"a\"; res.send(\"ok\"); });",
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
    "question": "Qu'accomplit la route /out ?\\napp.use(session({ secret: \"s\", resave: false, saveUninitialized: true }));\\napp.get(\"/out\", (req, res) => {\\n  req.session.destroy(() => res.redirect(\"/\"));\\n});",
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
    "question": "Quel fichier GET / rend-il ?\\napp.set(\"view engine\", \"pug\");\\napp.set(\"views\", \"./templates\");\\napp.get(\"/\", (req, res) => res.render(\"home\", { title: \"Hi\" }));",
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
    "question": "Qu'autorise cet enregistrement de moteur ?\\napp.engine(\"tpl\", (file, options, callback) => {\\n  callback(null, \"<h1>\" + options.title + \"</h1>\");\\n});\\napp.set(\"view engine\", \"tpl\");",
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
    "question": "Où user est-il disponible dans le modèle rendu ?\\napp.get(\"/dash\", (req, res) => {\\n  res.locals.user = \"Ada\";\\n  res.render(\"dash\");\\n});",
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
    "question": "Quelle directive Cache-Control cette configuration statique envoie-t-elle pour /app.css ?\\napp.use(express.static(\"public\", { maxAge: 3600000 }));",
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
    "question": "Quelle est la réponse à GET /.env ?\\napp.use(express.static(\"public\", { dotfiles: \"ignore\" }));\\napp.get(\"*\", (req, res) => res.send(\"fallback\"));",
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
    "question": "Que fait ce contrôle de mot de passe ?\\napp.post(\"/login\", async (req, res) => {\\n  const ok = await bcrypt.compare(req.body.password, user.hash);\\n  res.send(ok ? \"welcome\" : \"denied\");\\n});",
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
    "question": "Que faut-il enregistrer avant cette route pour que req.user soit renseigné ?\\napp.get(\"/me\", (req, res) => {\\n  res.json({ user: req.user || null });\\n});",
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
    "question": "Où va une connexion locale échouée ?\\napp.post(\"/login\", passport.authenticate(\"local\", {\\n  failureRedirect: \"/login\",\\n  successRedirect: \"/dash\"\\n}));",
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
    "question": "Que voit un navigateur provenant d'une autre origine ?\\napp.use(cors({ origin: \"https://client.example\" }));\\napp.get(\"/data\", (req, res) => res.json({ ok: true }));",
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
    "question": "Que renvoie le middleware cors() par défaut pour les requêtes inter-origines ?\\napp.use(cors());\\napp.get(\"/api\", (req, res) => res.json({ ok: true }));",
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
    "question": "Quel en-tête de réponse cette configuration ajoute-t-elle ?\\nconst helmet = require(\"helmet\");\\napp.use(helmet());\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "Quel en-tête cette configuration Helmet contrôle-t-elle ?\\napp.use(helmet.contentSecurityPolicy({\\n  directives: { defaultSrc: ['self'] }\\n}));",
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
    "question": "Quel statut la 101e requête en 15 minutes reçoit-elle ?\\nconst limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });\\napp.use(\"/api\", limiter);\\napp.get(\"/api/x\", (req, res) => res.send(\"ok\"));",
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
    "question": "Que renvoie ce limiteur une fois le quota épuisé ?\\napp.use(rateLimit({\\n  windowMs: 60000,\\n  max: 5,\\n  message: \"slow down\"\\n}));",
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
    "question": "Quel en-tête est absent de cette réponse ?\\napp.disable(\"x-powered-by\");\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "Que vaut req.protocol derrière un seul proxy TLS de confiance ?\\napp.set(\"trust proxy\", 1);\\napp.get(\"/p\", (req, res) => res.send(req.protocol));",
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
    "question": "Que renvoie GET /boom comme corps ?\\napp.get(\"/boom\", (req, res, next) => next(new Error(\"boom\")));\\napp.use((err, req, res, next) => {\\n  res.status(500).send(err.message);\\n});",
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
    "question": "Que se passe-t-il dans Express 5 pour GET /fail ?\\napp.get(\"/fail\", async (req, res) => {\\n  throw new Error(\"nope\");\\n});\\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "Quel statut GET /missing envoie-t-il ?\\napp.get(\"/missing\", (req, res, next) => {\\n  const err = new Error(\"missing\");\\n  err.status = 404;\\n  next(err);\\n});",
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
    "question": "Quelle propriété contient le fichier téléversé ?\\nconst upload = multer({ dest: \"uploads/\" });\\napp.post(\"/avatar\", upload.single(\"avatar\"), (req, res) => {\\n  res.send(req.file.filename);\\n});",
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
    "question": "Que se passe-t-il pour un POST /data avec le corps { bad json ?\\napp.use(express.json());\\napp.post(\"/data\", (req, res) => res.json(req.body));\\napp.use((err, req, res, next) => res.status(400).send(\"bad json\"));",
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
    "question": "Que vaut req.body.a.b pour un POST a[b]=c ?\\napp.use(express.urlencoded({ extended: false }));\\napp.post(\"/f\", (req, res) => res.json(req.body));",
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
    "question": "Que vaut req.body pour un POST /raw avec Content-Type text/plain ?\\napp.use(express.json());\\napp.post(\"/raw\", (req, res) => res.json(req.body || null));",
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
    "question": "Que renvoie GET /user/42 ?\\napp.get(\"/user/:id\", (req, res) => {\\n  res.send(req.params.id + 1);\\n});",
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
    "question": "Qu'est-ce qui est envoyé pour GET /s?tag=js&tag=node ?\\napp.get(\"/s\", (req, res) => {\\n  res.json(req.query.tag);\\n});",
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
    "question": "Quel gestionnaire s'exécute pour GET /admin ?\\napp.get(\"/admin\", (req, res, next) => {\\n  next(\"route\");\\n  res.send(\"first\");\\n});\\napp.get(\"/admin\", (req, res) => res.send(\"second\"));",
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
    "question": "Que vaut req.params.id dans le routeur enfant ?\\nconst r = express.Router({ mergeParams: true });\\nr.get(\"/:id\", (req, res) => res.send(req.params.id));\\napp.use(\"/org/:id\", r);",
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
    "question": "Que renvoie req.ip sans ce paramètre ?\\napp.set(\"trust proxy\", false);\\napp.get(\"/ip\", (req, res) => res.send(req.ip));",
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
    "question": "Quel est le corps de la réponse à GET /stream ?\\napp.get(\"/stream\", (req, res) => {\\n  res.write(\"a\");\\n  res.write(\"b\");\\n  res.end(\"c\");\\n});",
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
    "question": "Que fournit ce middleware ?\\napp.use(morgan(\"tiny\"));\\napp.get(\"/\", (req, res) => res.send(\"ok\"));",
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
    "question": "Que faut-il pour ce test ?\\nconst request = require(\"supertest\");\\nconst app = require(\"../app\");\\ntest(\"ok\", async () => {\\n  const res = await request(app).get(\"/\");\\n  expect(res.status).toBe(200);\\n});",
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
    "question": "Quel fichier bin/www d'une application générée utilise-t-il pour démarrer le serveur ?\\nconst app = require(\"../app\");\\nconst server = app.listen(app.get(\"port\"));",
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
    "question": "Que fait ce gestionnaire d'arrêt ?\\nprocess.on(\"SIGTERM\", () => {\\n  server.close(() => process.exit(0));\\n});",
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
    "question": "Quel est l'objectif de ce motif ?\\nconst cluster = require(\"cluster\");\\nif (cluster.isMaster) {\\n  for (let i = 0; i < 4; i++) cluster.fork();\\n} else { require(\"./app\").listen(3000); }",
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
    "question": "Que change NODE_ENV=production ici ?\\napp.set(\"view engine\", \"pug\");\\napp.set(\"views\", \"./views\");\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "Quel import fournit les types pour ce gestionnaire TypeScript ?\\nimport type { Request, Response } from \"express\";\\nfunction home(req: Request, res: Response) {\\n  res.send(req.path);\\n}",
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
    "question": "Que fait le second rendu ?\\napp.set(\"view engine\", \"pug\");\\napp.get(\"/a\", (req, res) => res.render(\"page\"));\\napp.get(\"/b\", (req, res) => res.render(\"page\"));",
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
    "question": "Qu'est-ce qui est affiché dans le modèle pour cette route ?\\napp.locals.site = \"Example\";\\napp.get(\"/\", (req, res) => {\\n  res.locals.page = \"Home\";\\n  res.render(\"index\");\\n});",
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
    "question": "Qu'est-ce qui est servi pour GET / ici ?\\napp.use(express.static(\"public\", { index: \"home.html\" }));",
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
    "question": "Que faut-il remplacer dans le TODO pour protéger ce cookie en production ?\\napp.get(\"/set\", (req, res) => {\\n  res.cookie(\"sid\", value, { httpOnly: true,\\n    secure: true, sameSite: \"strict\" });\\n  res.send(\"ok\");\\n});",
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
    "question": "Pourquoi ce cookie de session pourrait-il ne pas être envoyé après le déploiement ?\\napp.set(\"trust proxy\", 1);\\napp.use(session({ secret: \"s\", resave: false,\\n  saveUninitialized: false,\\n  cookie: { secure: true } }));",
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
    "question": "Que crée express.Router() ?",
    "options": [
      "Un moteur de modèles",
      "Un ensemble modulaire et montable de middlewares et de routes",
      "Un serveur de fichiers statiques",
      "Un modèle de base de données"
    ],
    "correctIndex": 1,
    "explanation": "Un Router est une mini-application isolée qui peut être montée sur une application afin d'organiser les routes par fonctionnalité.",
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
    "question": "Quelle affirmation est vraie ?\\nconst admin = express();\\nadmin.get(\"/users\", (req, res) => res.send(\"admin\"));\\napp.use(\"/admin\", admin);",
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
    "question": "Qu'est-ce qui est envoyé pour GET /admin/panel ?\\nconst admin = express();\\nadmin.get(\"/panel\", (req, res) => res.send(admin.mountpath));\\napp.use(\"/admin\", admin);",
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
    "question": "Qu'est-ce qui est journalisé pour GET /api/items ?\\napp.use(\"/api\", (req, res, next) => {\\n  console.log(req.url);\\n  next();\\n});",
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
    "question": "Qu'est-ce qui est envoyé pour GET /secret ?\\napp.use((req, res) => res.send(\"first\"));\\napp.get(\"/secret\", (req, res) => res.send(\"route\"));",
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
    "question": "Que se passe-t-il lorsque cette route rejette ?\\napp.get(\"/x\", async (req, res) => {\\n  throw new Error(\"boom\");\\n});\\napp.use((err, req, res, next) => res.status(500).send(err.message));",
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
    "question": "Quelle enveloppe est nécessaire dans Express 4 ?\\napp.get(\"/x\", wrap(async (req, res) => {\\n  await Promise.reject(new Error(\"boom\"));\\n}));",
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
    "question": "Quel corps cette route envoie-t-elle ?\\napp.get(\"/stream\", (req, res) => {\\n  res.write(\"a\");\\n  res.write(\"b\");\\n  res.end();\\n});",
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
    "question": "Comment la réponse est-elle livrée ?\\napp.get(\"/file\", (req, res) => {\\n  fs.createReadStream(\"big.txt\").pipe(res);\\n});",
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
    "question": "Que renvoie req.ip ?\\napp.set(\"trust proxy\", 1);\\napp.get(\"/ip\", (req, res) => res.send(req.ip));\\n// X-Forwarded-For: 203.0.113.9",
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
    "question": "Que vaut req.protocol ?\\napp.set(\"trust proxy\", true);\\napp.get(\"/p\", (req, res) => res.send(req.protocol));\\n// X-Forwarded-Proto: https",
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
    "question": "Quelle commande exécute quatre instances Express ?\\n// app.js exports the Express app\\npm2 start app.js -i 4",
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
    "question": "Que fait ce gestionnaire ?\\nconst server = app.listen(3000);\\nprocess.on(\"SIGTERM\", () => server.close());",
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
    "question": "Quel changement signale la vidange pendant l'arrêt ?\\nlet ready = true;\\napp.get(\"/health\", (req, res) =>\\n  res.status(ready ? 200 : 503).send(ready ? \"ok\" : \"draining\"));",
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
    "question": "Quels fichiers le générateur crée-t-il ?\\n// express myapp\\n// cd myapp && npm install",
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
    "question": "Quelle commande utilise les modèles EJS ?\\nexpress --view=ejs myapp",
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
    "question": "Quelle ligne émet la requête ?\\nconst request = require(\"supertest\");\\nrequest(app).get(\"/\").expect(200, done);",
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
    "question": "Que vérifie cette assertion ?\\nrequest(app).post(\"/echo\").send({ a: 1 })\\n  .expect(200)\\n  .expect({ a: 1 }, done);",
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
    "question": "Comment cette application doit-elle être démarrée en production ?\\n// app.js reads process.env.PORT\\napp.listen(process.env.PORT || 3000);",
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
    "question": "Que fournit ce paramètre derrière Nginx ?\\napp.set(\"trust proxy\", 1);\\napp.listen(3000);",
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
    "question": "Quel format donne des journaux de style Apache ?\\napp.use(morgan(\"combined\"));",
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
    "question": "Où morgan écrit-il par défaut ?\\napp.use(morgan(\"tiny\"));",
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
    "question": "Que fait ce middleware ?\\napp.use(compression());\\napp.get(\"/data\", (req, res) => res.json(bigObject));",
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
    "question": "Quelle ligne met en cache les modèles compilés ?\\napp.set(\"view engine\", \"pug\");\\napp.set(\"view cache\", true);",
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
    "question": "Quel import type le gestionnaire ci-dessous ?\\nimport { Request, Response } from \"express\";\\napp.get(\"/\", (req: Request, res: Response) => {\\n  res.send(\"ok\");\\n});",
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
    "question": "Qu'est-ce qui est journalisé pour GET /a ?\\napp.use((req, res, next) => { console.log(\"one\"); next(); });\\napp.get(\"/a\", (req, res) => { console.log(\"two\"); res.send(\"ok\"); });",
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
    "question": "Quel gestionnaire intercepte l'erreur ?\\napp.get(\"/bad\", (req, res, next) => next(new Error(\"bad\")));\\napp.use((err, req, res, next) => res.status(400).send(err.message));",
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
    "question": "Que renvoie GET /api/users ?\\nconst router = express.Router();\\nrouter.get(\"/users\", (req, res) => res.json([]));\\napp.use(\"/api\", router);",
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
    "question": "Qu'est-ce qui est envoyé pour GET /users/42 ?\\napp.get(\"/users/:id\", (req, res) => res.send(req.params.id));",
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
    "question": "Qu'est-ce qui est envoyé pour GET /search?q=node ?\\napp.get(\"/search\", (req, res) => res.send(req.query.q));",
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
    "question": "Que contient req.body pour un POST JSON ?\\napp.use(express.json());\\napp.post(\"/echo\", (req, res) => res.json(req.body));\\n// body: { \"x\": 1 }",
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
    "question": "Quel middleware analyse les POST de formulaires HTML ?\\napp.use(express.urlencoded({ extended: true }));",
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
    "question": "Quelle option accepte un seul fichier téléversé nommé avatar ?\\nconst upload = multer({ dest: \"uploads/\" });\\napp.post(\"/upload\", upload.single(\"avatar\"), (req, res) => res.send(\"ok\"));",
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
    "question": "Qu'ajoute ce middleware à la requête ?\\napp.use(session({ secret: \"s\", resave: false,\\n  saveUninitialized: false }));",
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
    "question": "Quel en-tête est ajouté par défaut ?\\napp.use(cors());",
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
    "question": "Quel en-tête helmet peut-il définir ?\\napp.use(helmet());",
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
    "question": "Qu'est-ce qui est servi pour GET /style.css ?\\napp.use(express.static(\"public\"));",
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
    "question": "Quel moteur rend la vue ?\\napp.set(\"view engine\", \"pug\");\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "Quel cookie le JavaScript côté client ne peut-il pas lire ?\\nres.cookie(\"sid\", \"abc\", { httpOnly: true });",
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
    "question": "Que limite ceci ?\\napp.use(rateLimit({ windowMs: 60000, max: 5 }));",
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
    "question": "Quel statut cette route envoie-t-elle en cas d'échec ?\\napp.post(\"/login\", (req, res) => {\\n  if (!valid(req.body)) return res.status(401).send(\"no\");\\n  res.send(\"yes\");\\n});",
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
    "question": "Que passport.use enregistre-t-il ?\\npassport.use(new LocalStrategy(verify));",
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
    "question": "Quel export un moteur personnalisé fournit-il ?\\n// my-engine.js\\nexports.__express = function (path, options, cb) {\\n  cb(null, \"<h1>ok</h1>\");\\n};",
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
    "question": "Quelle variable est visible dans le modèle ?\\napp.locals.site = \"Example\";\\napp.get(\"/\", (req, res) => res.render(\"index\"));",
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
    "question": "Qu'est-ce qui est envoyé pour GET /a/b ?\\napp.get(\"/a/b\", (req, res) => res.send(req.path));",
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
    "question": "Que définit cette ligne ?\\napp.set(\"port\", process.env.PORT || 3000);",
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
    "question": "Quel statut est envoyé ?\\napp.get(\"/missing\", (req, res) => res.status(404).send(\"gone\"));",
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
    "question": "Qu'est-ce qui est envoyé pour GET /err ?\\napp.get(\"/err\", (req, res, next) => next(\"oops\"));\\napp.use((err, req, res, next) => res.status(500).send(String(err)));",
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
    "question": "Quel en-tête est supprimé ?\\napp.disable(\"x-powered-by\");",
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
    "question": "Que fournit ce point de terminaison ?\\napp.get(\"/healthz\", (req, res) => res.status(200).send(\"ok\"));",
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
  }
];
