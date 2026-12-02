/* ============================================================
   Satronho Ethical — Contenido del curso
   Español colombiano · enfoque educativo y DEFENSIVO
   Todo se practica SOLO en laboratorios propios y aislados.
   ============================================================ */

const COURSE = {
  meta: {
    titulo: "Satronho Ethical",
    sub: "Hacking ético y seguridad defensiva",
    autor: "Ridds",
    version: "1.0",
  },

  modulos: [
    /* =========================================================
       MÓDULO 0 — FUNDAMENTOS Y REGLAS
       ========================================================= */
    {
      id: "m0", n: "Módulo 00", t: "Fundamentos y reglas",
      lvl: "Cero", accent: "#3DF5B0", guide: "🤖 MechaRidds",
      desc: "Las bases: la ética, la ley, cómo funciona una red y cómo montar tu laboratorio para practicar sin romperle nada a nadie.",
      lessons: [
        {
          id: "l0-1", t: "Qué es (y qué NO es) el hacking ético", dur: "12 min",
          obj: "Entender que un hacker ético rompe cosas con permiso y para proteger, no para hacer daño.",
          blocks: [
            { tipo:"p", html:"Un <strong>hacker ético</strong> (o pentester) es alguien al que una empresa <em>contrata y autoriza</em> para atacar sus propios sistemas, encontrar las fallas antes que los criminales y entregar un informe para corregirlas. La única diferencia entre un hacker ético y un delincuente informático no es la técnica: es el <strong>permiso por escrito</strong> y la <strong>intención de proteger</strong>." },
            { tipo:"callout", kind:"legal", title:"La regla de oro", html:"Nunca toques un sistema, una red o una cuenta que no sea tuya o para la que no tengas una autorización escrita y firmada. Sin papel, no hay prueba: hay delito." },
            { tipo:"h", html:"Los tres sombreros" },
            { tipo:"list", items:[
              "<strong>Sombrero blanco:</strong> trabaja con permiso, reporta y ayuda a corregir. Es lo que vas a ser aquí.",
              "<strong>Sombrero gris:</strong> actúa sin permiso pero “con buena intención”. Suena bonito, pero sigue siendo ilegal y te puede costar caro.",
              "<strong>Sombrero negro:</strong> ataca para robar, extorsionar o dañar. Es un criminal."
            ]},
            { tipo:"h", html:"El trato con quien te contrata" },
            { tipo:"p", html:"Todo compromiso serio arranca con tres documentos: el <em>alcance</em> (qué sí y qué no puedes tocar), las <em>reglas de enfrentamiento</em> (horarios, qué técnicas están permitidas) y la <em>autorización firmada</em>. En este curso vas a aprender a redactarlos." },
            { tipo:"callout", kind:"tip", title:"Mentalidad", html:"Piensa como atacante, actúa como defensor. Todo lo que aprendas a romper, lo vas a aprender también a blindar." },
          ],
          quiz: [
            { q:"¿Qué distingue a un hacker ético de un delincuente?", opts:["La herramienta que usa","El permiso por escrito y la intención de proteger","Que use Linux","Que cobre dinero"], a:1, exp:"La técnica puede ser idéntica. Lo que cambia todo es la <b>autorización</b> y el objetivo de proteger." },
            { q:"Actuar sin permiso “pero con buena intención” es…", opts:["Totalmente legal","Sombrero gris, y sigue siendo ilegal","Recomendado para practicar","Lo que hace un pentester"], a:1, exp:"El sombrero gris no tiene permiso: aunque la intención sea buena, es ilegal." },
            { q:"¿Con qué arranca todo compromiso serio?", opts:["Con el ataque de una vez","Con alcance, reglas de enfrentamiento y autorización firmada","Con instalar Kali","Con avisar por redes"], a:1, exp:"Primero el papeleo: alcance, reglas y firma. Sin eso no se toca nada." },
          ],
        },
        {
          id: "l0-2", t: "Marco legal en Colombia (Ley 1273 de 2009)", dur: "15 min",
          obj: "Conocer qué dice la ley colombiana sobre delitos informáticos y cómo mantenerte del lado correcto.",
          blocks: [
            { tipo:"p", html:"En Colombia, los delitos informáticos están tipificados en la <strong>Ley 1273 de 2009</strong>, que agregó al Código Penal el título “De la protección de la información y de los datos”. No es un adorno: contempla penas de prisión y multas reales." },
            { tipo:"h", html:"Lo que castiga (resumido)" },
            { tipo:"list", items:[
              "<strong>Acceso abusivo a un sistema informático:</strong> entrar sin autorización a un sistema, o mantenerse dentro contra la voluntad de quien manda.",
              "<strong>Obstaculización ilegítima:</strong> impedir el funcionamiento normal de un sistema o red (por ejemplo, tumbar un servicio).",
              "<strong>Interceptación de datos:</strong> capturar datos informáticos sin orden judicial.",
              "<strong>Daño informático:</strong> dañar, borrar o alterar datos ajenos.",
              "<strong>Uso de software malicioso:</strong> producir, traficar o usar malware.",
              "<strong>Violación de datos personales:</strong> obtener o vender datos personales sin autorización.",
              "<strong>Suplantación de sitios web</strong> para capturar datos (phishing) y <strong>hurto por medios informáticos</strong>."
            ]},
            { tipo:"callout", kind:"legal", title:"Esto es lo importante", html:"“Acceso abusivo a un sistema informático” significa que basta con <em>entrar sin permiso</em> para cometer delito, aunque no robes ni dañes nada. Mirar ya es delito si no te autorizaron." },
            { tipo:"callout", kind:"peligro", title:"No te hagas el vivo", html:"Escanear la red del vecino, “probar” la página de una empresa sin contrato, o entrar a una cuenta ajena “para demostrar que es insegura” son delitos. La buena intención no es defensa legal." },
            { tipo:"h", html:"Cómo te mantienes legal" },
            { tipo:"steps", items:[
              "Practica siempre en TU laboratorio o en plataformas hechas para eso (las vemos en la lección 0.6).",
              "Si vas a probar un sistema de un tercero, consigue autorización escrita y firmada ANTES.",
              "Respeta el alcance: lo que no está autorizado, no se toca.",
              "Si encuentras algo por accidente, no sigas: documenta y reporta por un canal responsable."
            ]},
          ],
          quiz: [
            { q:"Según la Ley 1273, entrar a un sistema sin permiso pero sin robar nada…", opts:["No es delito","Es delito (acceso abusivo)","Es una falta leve","Solo es delito si hay daño"], a:1, exp:"El acceso abusivo se castiga por el solo hecho de entrar sin autorización, aunque no haya robo ni daño." },
            { q:"¿Qué ley colombiana cubre los delitos informáticos?", opts:["Ley 1273 de 2009","Ley 100 de 1993","Ley 23 de 1982","No existe"], a:0, exp:"La Ley 1273 de 2009 añadió los delitos informáticos al Código Penal." },
            { q:"Encontrar una falla por accidente en una web ajena. ¿Qué haces?", opts:["Sigo explotándola para ver hasta dónde llego","Paro, documento y reporto por un canal responsable","La publico en redes","Entro a ver los datos"], a:1, exp:"Al encontrar algo sin autorización, paras de inmediato y reportas de forma responsable. Seguir sería delito." },
          ],
        },
        {
          id: "l0-3", t: "Redes para hackers: cómo viaja la información", dur: "18 min",
          obj: "Entender IP, puertos, DNS y HTTP/HTTPS: el mapa del terreno donde vas a trabajar.",
          blocks: [
            { tipo:"p", html:"No puedes proteger ni auditar lo que no entiendes. Antes de cualquier herramienta, necesitas saber cómo se hablan los computadores. El modelo <strong>TCP/IP</strong> organiza esa conversación en capas." },
            { tipo:"h", html:"Direcciones IP y puertos" },
            { tipo:"p", html:"La <strong>IP</strong> es la dirección del computador en la red (como la dirección de una casa). El <strong>puerto</strong> es la “puerta” por donde entra cada servicio (como el apartamento). Un servidor web suele atender en el puerto 80 (HTTP) y 443 (HTTPS)." },
            { tipo:"split", detect:["80 → HTTP","443 → HTTPS","22 → SSH","53 → DNS","3306 → MySQL","3389 → RDP (Windows remoto)"], fix:[], detectTitle:"Puertos que vas a ver mucho", noFix:true },
            { tipo:"h", html:"DNS: la agenda de contactos" },
            { tipo:"p", html:"Nadie se aprende las IP de memoria. El <strong>DNS</strong> traduce un nombre como <code>satronho.com</code> a su IP. Para un atacante, el DNS también revela subdominios y pistas de la infraestructura; para un defensor, es un punto que hay que vigilar." },
            { tipo:"h", html:"HTTP vs HTTPS" },
            { tipo:"p", html:"<strong>HTTP</strong> viaja en texto plano: cualquiera en el camino puede leerlo. <strong>HTTPS</strong> lo cifra con TLS. Por eso el primer consejo defensivo del mundo es: todo en HTTPS, siempre." },
            { tipo:"code", lang:"bash", src:"# Ver a qué IP resuelve un dominio (esto es consulta pública, no intrusión)\nnslookup satronho.com\n\n# Ver el viaje de los paquetes hasta un servidor\ntraceroute satronho.com\n\n# Ver cabeceras HTTP de una web (información pública que el servidor entrega)\ncurl -I https://example.com" },
            { tipo:"callout", kind:"tip", title:"Consultar no es atacar", html:"Resolver un DNS o leer cabeceras públicas es información que el servidor entrega a cualquiera. Escanear puertos de forma agresiva o forzar accesos, no. La línea es el permiso y la intensidad." },
          ],
          quiz: [
            { q:"¿Para qué sirve un puerto?", opts:["Para identificar el computador en la red","Para indicar por qué “puerta”/servicio entra el tráfico","Para cifrar datos","Para traducir nombres a IP"], a:1, exp:"La IP identifica la máquina; el puerto identifica el servicio dentro de ella." },
            { q:"¿Qué hace el DNS?", opts:["Cifra el tráfico","Traduce nombres de dominio a direcciones IP","Bloquea atacantes","Abre puertos"], a:1, exp:"El DNS es la “agenda”: convierte satronho.com en su IP." },
            { q:"¿Por qué HTTPS es mejor que HTTP?", opts:["Es más rápido","Cifra la comunicación con TLS","Usa menos datos","No necesita servidor"], a:1, exp:"HTTP viaja en texto plano; HTTPS lo cifra, protegiendo los datos en el camino." },
          ],
        },
        {
          id: "l0-4", t: "Linux y la terminal sin miedo", dur: "16 min",
          obj: "Moverte por Linux desde la terminal: tu herramienta principal como pentester.",
          blocks: [
            { tipo:"p", html:"Casi todo el trabajo de seguridad se hace en <strong>Linux</strong> y desde la <strong>terminal</strong>. No porque sea “de hackers de película”, sino porque es rápido, se automatiza y la mayoría de servidores del mundo corren Linux." },
            { tipo:"h", html:"Comandos para sobrevivir" },
            { tipo:"code", lang:"bash", src:"pwd              # ¿en qué carpeta estoy?\nls -la           # listar todo, incluso lo oculto\ncd carpeta       # entrar a una carpeta\ncat archivo      # ver el contenido de un archivo\ngrep 'clave' f   # buscar texto dentro de un archivo\nchmod +x s.sh    # dar permiso de ejecución a un script\nsudo comando     # ejecutar como administrador (con cuidado)\nman comando      # el manual de cualquier comando" },
            { tipo:"h", html:"Permisos: el corazón de la seguridad en Linux" },
            { tipo:"p", html:"En Linux cada archivo tiene permisos de <em>lectura (r)</em>, <em>escritura (w)</em> y <em>ejecución (x)</em> para el dueño, el grupo y los demás. Una mala configuración de permisos es una de las puertas más comunes para escalar privilegios (lo vemos en el módulo 3)." },
            { tipo:"callout", kind:"lab", title:"Practícalo ya", html:"Instala una máquina virtual con Kali Linux o Ubuntu (lección 0.6) y dedícale un rato solo a moverte por carpetas y leer archivos. La terminal se vuelve cómoda con horas de uso, no con teoría." },
          ],
          quiz: [
            { q:"¿Qué comando te muestra en qué carpeta estás?", opts:["ls","pwd","cd","cat"], a:1, exp:"pwd (print working directory) te dice tu ubicación actual." },
            { q:"En Linux, los permisos r, w, x significan…", opts:["rojo, blanco, negro","leer, escribir, ejecutar","root, web, extra","read, write, exit"], a:1, exp:"Lectura (read), escritura (write) y ejecución (execute). Son la base de la seguridad del sistema." },
            { q:"¿Para qué sirve sudo?", opts:["Para borrar archivos","Para ejecutar como administrador","Para buscar texto","Para apagar el equipo"], a:1, exp:"sudo ejecuta un comando con privilegios de administrador. Úsalo con cuidado." },
          ],
        },
        {
          id: "l0-5", t: "Python y Bash para seguridad", dur: "17 min",
          obj: "Automatizar tareas repetitivas y entender el código que vas a auditar.",
          blocks: [
            { tipo:"p", html:"No necesitas ser programador senior, pero sí leer y escribir scripts. <strong>Bash</strong> para encadenar comandos del sistema y <strong>Python</strong> para lógica, redes y procesar datos. La mayoría de herramientas de seguridad están escritas en Python." },
            { tipo:"h", html:"Bash: automatiza lo aburrido" },
            { tipo:"code", lang:"bash", src:"#!/bin/bash\n# Revisa si varios hosts de MI laboratorio responden\nfor ip in 192.168.56.10 192.168.56.11 192.168.56.12; do\n  if ping -c 1 -W 1 \"$ip\" > /dev/null; then\n    echo \"[+] $ip activo\"\n  else\n    echo \"[-] $ip no responde\"\n  fi\ndone" },
            { tipo:"h", html:"Python: más control" },
            { tipo:"code", lang:"python", src:"import socket\n\n# Mini escáner de puertos contra MI PROPIA máquina de laboratorio\nobjetivo = \"127.0.0.1\"   # localhost = mi propio equipo\npuertos = [22, 80, 443, 3306]\n\nfor p in puertos:\n    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\n    s.settimeout(0.5)\n    if s.connect_ex((objetivo, p)) == 0:\n        print(f\"[+] Puerto {p} abierto\")\n    s.close()" },
            { tipo:"callout", kind:"peligro", title:"Solo contra lo tuyo", html:"Ese escáner, apuntado a una IP ajena sin permiso, ya es “acceso abusivo”. Aquí apunta a 127.0.0.1 (tu propio equipo) o a IPs de tu laboratorio. Nunca a terceros." },
            { tipo:"callout", kind:"tip", title:"Aprende leyendo", html:"Lee el código de herramientas abiertas. Entender cómo funciona un escáner por dentro vale más que memorizar sus opciones." },
          ],
          quiz: [
            { q:"¿Por qué conviene saber Python en seguridad?", opts:["Es el único lenguaje que existe","La mayoría de herramientas de seguridad están en Python","Es obligatorio por ley","Reemplaza a Linux"], a:1, exp:"Muchísimas herramientas y exploits están escritos en Python; leerlo y escribirlo te da autonomía." },
            { q:"En el ejemplo, apuntar el escáner a 127.0.0.1 significa…", opts:["Atacar a Google","Escanear mi propio equipo","Escanear al vecino","Nada, es un error"], a:1, exp:"127.0.0.1 (localhost) es tu propia máquina: el sitio seguro y legal para practicar." },
            { q:"¿Para qué es ideal Bash?", opts:["Diseñar interfaces","Encadenar y automatizar comandos del sistema","Editar fotos","Cifrar discos"], a:1, exp:"Bash brilla automatizando tareas del sistema y encadenando herramientas." },
          ],
        },
        {
          id: "l0-6", t: "Monta tu laboratorio aislado", dur: "20 min",
          obj: "Crear un entorno seguro, separado de internet y de tu red real, para practicar todo lo demás.",
          blocks: [
            { tipo:"p", html:"Este es el paso que te permite aprender sin cometer delitos ni romper tu propio PC. Un <strong>laboratorio</strong> son máquinas virtuales conectadas entre sí en una red privada, aisladas de tu red de casa y de internet." },
            { tipo:"h", html:"Qué necesitas" },
            { tipo:"list", items:[
              "<strong>Un hipervisor:</strong> VirtualBox (gratis) o VMware. Crea computadores “dentro” de tu computador.",
              "<strong>Una máquina atacante:</strong> Kali Linux o Parrot OS, que ya traen las herramientas.",
              "<strong>Máquinas víctima a propósito:</strong> Metasploitable 2/3, OWASP Juice Shop, DVWA, VulnHub. Son sistemas <em>diseñados</em> para ser vulnerados y aprender.",
              "<strong>Snapshots:</strong> fotos del estado de la VM para volver atrás cuando algo se dañe."
            ]},
            { tipo:"callout", kind:"lab", title:"La configuración clave: red aislada", html:"Configura las VMs en modo “Red interna” o “Host-only”. Así se ven entre ellas pero NO salen a internet ni a tu red real. Esto evita que un ataque de práctica se escape o que algo de internet entre a tu lab." },
            { tipo:"h", html:"Plataformas para practicar legal" },
            { tipo:"list", items:[
              "<strong>TryHackMe</strong> y <strong>Hack The Box:</strong> laboratorios en la nube, guiados, legales y gratis en su nivel básico.",
              "<strong>PortSwigger Web Security Academy:</strong> la mejor escuela gratuita de seguridad web, hecha por los creadores de Burp Suite.",
              "<strong>OverTheWire:</strong> juegos de guerra por consola para aprender Linux y seguridad.",
              "<strong>PentesterLab, VulnHub, picoCTF:</strong> retos para todos los niveles."
            ]},
            { tipo:"callout", kind:"tip", title:"Tu regla personal", html:"Si no es tu laboratorio, una de esas plataformas, o un sistema con autorización escrita: no se toca. Métetelo en la cabeza antes de seguir." },
            { tipo:"steps", items:[
              "Instala VirtualBox.",
              "Crea la VM de Kali Linux e impórtala.",
              "Crea Metasploitable 2 (o DVWA) como víctima.",
              "Pon ambas en “Red interna” con el mismo nombre de red.",
              "Toma un snapshot de cada una llamado “limpio”.",
              "Confirma que Kali ve a la víctima con un ping, y que ninguna sale a internet."
            ]},
          ],
          quiz: [
            { q:"¿Por qué el laboratorio debe estar en red aislada?", opts:["Para que vaya más rápido","Para que los ataques de práctica no se escapen ni entre nada de fuera","Porque lo exige la ley","Para ahorrar datos"], a:1, exp:"El aislamiento (red interna/host-only) evita que tus pruebas afecten tu red real o internet." },
            { q:"¿Qué es Metasploitable?", opts:["Un antivirus","Una máquina vulnerable a propósito para practicar","Un lenguaje de programación","Una ley"], a:1, exp:"Es un sistema diseñado para ser vulnerado y así aprender en un entorno legal y seguro." },
            { q:"¿Para qué sirve un snapshot?", opts:["Tomar una foto con la cámara","Guardar el estado de la VM para volver atrás","Acelerar la red","Cifrar el disco"], a:1, exp:"El snapshot te deja restaurar la VM a un estado anterior cuando algo se dañe o quieras repetir." },
          ],
        },
      ],
    },

    /* =========================================================
       MÓDULO 1 — METODOLOGÍA DEL PENTEST
       ========================================================= */
    {
      id: "m1", n: "Módulo 01", t: "Metodología del pentest",
      lvl: "Básico", accent: "#58C4FF", guide: "🐕 Samy",
      desc: "El método ordenado de un profesional: reconocer, escanear, analizar, explotar en el lab, y lo más importante — el informe que ayuda a corregir.",
      lessons: [
        {
          id:"l1-1", t:"Las fases de un pentest", dur:"14 min",
          obj:"Ver el mapa completo de un test de intrusión profesional antes de entrar al detalle.",
          blocks:[
            { tipo:"p", html:"Un pentest no es “probar cosas al azar”. Es un proceso ordenado y repetible. Si sigues el método, no te pierdes y tu informe tiene sentido." },
            { tipo:"steps", items:[
              "<strong>Alcance y autorización:</strong> se define qué se prueba, cuándo, cómo, y se firma el permiso.",
              "<strong>Reconocimiento:</strong> recoger información del objetivo (pública primero).",
              "<strong>Escaneo y enumeración:</strong> descubrir hosts, puertos y servicios.",
              "<strong>Análisis de vulnerabilidades:</strong> identificar fallas posibles.",
              "<strong>Explotación:</strong> confirmar la falla aprovechándola (en el lab o con permiso).",
              "<strong>Post-explotación:</strong> medir el impacto real (¿hasta dónde llega un atacante?).",
              "<strong>Informe:</strong> documentar todo con evidencia y, sobre todo, cómo corregirlo.",
              "<strong>Reprueba:</strong> verificar que los arreglos sí funcionaron."
            ]},
            { tipo:"callout", kind:"fix", title:"El pentest existe para esto", html:"La fase que más valor entrega no es la explotación: es el informe y la corrección. Encontrar la falla sin ayudar a cerrarla no sirve de nada." },
            { tipo:"p", html:"Marcos reconocidos que formalizan esto: <strong>PTES</strong>, <strong>OSSTMM</strong>, la guía <strong>OWASP WSTG</strong> para web y <strong>NIST SP 800-115</strong>. No tienes que memorizarlos, pero debes saber que existen." },
          ],
          quiz:[
            { q:"¿Cuál es la primera fase real de un pentest?", opts:["Explotar","Definir alcance y conseguir la autorización","Escanear puertos","Escribir el informe"], a:1, exp:"Antes de tocar nada: alcance y autorización firmada. Es el cimiento legal y técnico." },
            { q:"¿Qué fase entrega más valor al cliente?", opts:["La explotación","El informe con las correcciones","El reconocimiento","El escaneo"], a:1, exp:"El objetivo del pentest es mejorar la seguridad: eso ocurre con el informe y la corrección." },
            { q:"¿Para qué sirve la reprueba?", opts:["Para cobrar doble","Para verificar que los arreglos funcionaron","Para atacar otra empresa","No existe"], a:1, exp:"La reprueba confirma que las vulnerabilidades reportadas quedaron realmente cerradas." },
          ],
        },
        {
          id:"l1-2", t:"Reconocimiento y OSINT", dur:"16 min",
          obj:"Recoger información del objetivo empezando por lo público, sin tocar sus sistemas.",
          blocks:[
            { tipo:"p", html:"El <strong>reconocimiento</strong> es juntar información. Se divide en <em>pasivo</em> (sin tocar al objetivo, solo fuentes públicas) y <em>activo</em> (interactuando con sus sistemas, lo que ya requiere permiso)." },
            { tipo:"h", html:"OSINT: inteligencia de fuentes abiertas" },
            { tipo:"p", html:"Es sorprendente cuánto se sabe de una empresa sin tocarla: empleados en LinkedIn, tecnologías en ofertas de empleo, subdominios, documentos con metadatos, repositorios públicos con claves olvidadas." },
            { tipo:"list", items:[
              "<strong>Google dorks:</strong> búsquedas avanzadas como <code>site:empresa.com filetype:pdf</code>.",
              "<strong>Shodan:</strong> buscador de dispositivos conectados a internet.",
              "<strong>theHarvester:</strong> recoge correos y subdominios de fuentes públicas.",
              "<strong>WHOIS / DNS:</strong> datos de registro de un dominio."
            ]},
            { tipo:"callout", kind:"fix", title:"Lado defensor", html:"Como defensor, el OSINT te muestra tu propia “huella” expuesta. Audita qué revela tu empresa: quita metadatos de los PDF, borra claves de repos públicos y limita la info técnica en ofertas de empleo." },
            { tipo:"callout", kind:"legal", title:"Pasivo vs activo", html:"Leer LinkedIn o hacer una consulta WHOIS es pasivo y público. Escanear sus servidores ya es activo: eso necesita autorización." },
          ],
          quiz:[
            { q:"El reconocimiento pasivo…", opts:["Ataca directamente el servidor","Usa solo fuentes públicas sin tocar al objetivo","Es ilegal siempre","Requiere Metasploit"], a:1, exp:"Pasivo = fuentes públicas, sin interactuar con los sistemas del objetivo." },
            { q:"¿Qué es Shodan?", opts:["Un antivirus","Un buscador de dispositivos conectados a internet","Un lenguaje","Una VPN"], a:1, exp:"Shodan indexa dispositivos y servicios expuestos en internet." },
            { q:"Como defensor, el OSINT sirve para…", opts:["Atacar a la competencia","Ver y reducir tu propia información expuesta","Nada útil","Cifrar correos"], a:1, exp:"Te muestra tu huella pública para que la reduzcas antes de que la use un atacante." },
          ],
        },
        {
          id:"l1-3", t:"Escaneo y enumeración con Nmap", dur:"18 min",
          obj:"Descubrir qué hosts, puertos y servicios hay en tu red de laboratorio.",
          blocks:[
            { tipo:"p", html:"<strong>Nmap</strong> es la herramienta estándar para mapear una red: qué máquinas hay, qué puertos tienen abiertos y qué servicios corren. La <em>enumeración</em> es ir más a fondo en cada servicio encontrado." },
            { tipo:"code", lang:"bash", src:"# Todos estos ejemplos van contra TU laboratorio (ej. 192.168.56.0/24)\n\n# Descubrir qué máquinas están vivas\nnmap -sn 192.168.56.0/24\n\n# Escanear puertos y detectar versiones de servicios\nnmap -sV 192.168.56.10\n\n# Escaneo con scripts de descubrimiento (más ruidoso)\nnmap -sC -sV -p- 192.168.56.10" },
            { tipo:"h", html:"Leer los resultados" },
            { tipo:"p", html:"Cada puerto abierto es una posible puerta. <code>-sV</code> te dice la <em>versión</em> del servicio (ej. “Apache 2.4.49”), y con la versión puedes buscar vulnerabilidades conocidas. Por eso, defensivamente, ocultar versiones y cerrar puertos que no usas reduce tu superficie de ataque." },
            { tipo:"callout", kind:"peligro", title:"Ruido = detección y daño", html:"Un escaneo agresivo (-T5, -p-) es ruidoso y puede tumbar servicios frágiles. Contra un tercero sin permiso, además de ilegal, puede causar una “obstaculización” real. En tu lab, dale con confianza." },
            { tipo:"split", detectTitle:"Cómo lo detectas (ofensiva)", fixTitle:"Cómo lo corriges (defensa)",
              detect:["nmap -sV revela servicios y versiones","Puertos abiertos innecesarios","Banners que gritan la versión exacta"],
              fix:["Cierra puertos que no uses (principio de mínima exposición)","Oculta/ajusta banners de versión","Pon un firewall y segmenta la red","Monitorea escaneos con un IDS"] },
          ],
          quiz:[
            { q:"¿Qué hace Nmap?", opts:["Cifra discos","Mapea hosts, puertos y servicios de una red","Edita videos","Crea contraseñas"], a:1, exp:"Nmap descubre qué máquinas, puertos y servicios existen en una red." },
            { q:"¿Por qué importa detectar la versión de un servicio?", opts:["Por estética","Porque con la versión se buscan vulnerabilidades conocidas","No importa","Para cambiar el idioma"], a:1, exp:"Una versión concreta (ej. Apache 2.4.49) puede tener CVE conocidos y explotables." },
            { q:"Defensa básica frente al escaneo:", opts:["Abrir todos los puertos","Cerrar puertos innecesarios y poner firewall","Apagar el internet","Nada se puede hacer"], a:1, exp:"Menos puertos abiertos = menor superficie de ataque. Firewall y segmentación ayudan." },
          ],
        },
        {
          id:"l1-4", t:"Análisis de vulnerabilidades: CVE, CVSS y OWASP", dur:"15 min",
          obj:"Entender cómo se catalogan y priorizan las vulnerabilidades en el mundo real.",
          blocks:[
            { tipo:"p", html:"No todas las fallas pesan igual. La industria usa un lenguaje común para nombrarlas y priorizarlas." },
            { tipo:"list", items:[
              "<strong>CVE</strong> (Common Vulnerabilities and Exposures): el “número de cédula” de cada vulnerabilidad conocida, ej. <code>CVE-2021-44228</code> (Log4Shell).",
              "<strong>CVSS:</strong> puntaje de 0 a 10 que mide la gravedad. 9.0+ es crítico.",
              "<strong>CWE:</strong> el <em>tipo</em> de debilidad (ej. “inyección SQL”).",
              "<strong>OWASP Top 10:</strong> la lista de los 10 riesgos más comunes en aplicaciones web. Tu biblia para el módulo 2."
            ]},
            { tipo:"callout", kind:"tip", title:"Prioriza con cabeza", html:"Un CVSS alto en un sistema interno sin datos sensibles puede ser menos urgente que uno medio en tu pasarela de pagos. El contexto manda sobre el puntaje." },
            { tipo:"h", html:"Escáneres de vulnerabilidades" },
            { tipo:"p", html:"Herramientas como <strong>Nessus</strong>, <strong>OpenVAS</strong> o <strong>Nuclei</strong> automatizan la búsqueda de fallas conocidas. Son un punto de partida, no la respuesta final: generan falsos positivos y hay que validar a mano." },
          ],
          quiz:[
            { q:"¿Qué es un CVE?", opts:["Un antivirus","El identificador único de una vulnerabilidad conocida","Un puerto","Un comando de Linux"], a:1, exp:"Cada vulnerabilidad pública tiene un CVE, como CVE-2021-44228." },
            { q:"Un CVSS de 9.8 significa…", opts:["Falla leve","Vulnerabilidad crítica","Que está corregida","Que es falso positivo"], a:1, exp:"CVSS va de 0 a 10; 9.0+ es crítico." },
            { q:"¿Qué es el OWASP Top 10?", opts:["Los 10 mejores hackers","Los 10 riesgos de seguridad web más comunes","10 comandos de Nmap","Una certificación"], a:1, exp:"Es la lista de referencia de los riesgos más frecuentes en aplicaciones web." },
          ],
        },
        {
          id:"l1-5", t:"Explotación en el laboratorio", dur:"17 min",
          obj:"Confirmar una vulnerabilidad aprovechándola de forma controlada, solo en tu lab.",
          blocks:[
            { tipo:"p", html:"Explotar es <em>confirmar</em> que una falla es real usándola para obtener acceso o datos. En un pentest se hace con permiso y con cuidado de no dañar. En este curso, solo contra tus máquinas vulnerables." },
            { tipo:"h", html:"Metasploit, el marco más conocido" },
            { tipo:"p", html:"<strong>Metasploit Framework</strong> organiza miles de exploits y “payloads”. El flujo típico contra una máquina de laboratorio es: elegir un exploit para una versión vulnerable, configurar el objetivo y lanzarlo." },
            { tipo:"code", lang:"bash", src:"# En Kali, contra Metasploitable en TU lab\nmsfconsole\n\n# Dentro de msfconsole (ejemplo educativo):\nsearch vsftpd\nuse exploit/unix/ftp/vsftpd_234_backdoor\nset RHOSTS 192.168.56.10    # IP de MI máquina víctima\nexploit" },
            { tipo:"callout", kind:"peligro", title:"Nunca fuera del lab", html:"Lanzar un exploit contra un sistema ajeno sin autorización es delito y puede tumbarlo de verdad. Todo lo de esta lección vive dentro de tu red aislada." },
            { tipo:"callout", kind:"fix", title:"La lección defensiva", html:"La razón por la que ese exploit funciona casi siempre es una versión vieja sin parches. La defensa #1 del mundo real: mantener todo actualizado y aplicar parches a tiempo." },
          ],
          quiz:[
            { q:"Explotar una vulnerabilidad sirve para…", opts:["Dañar por diversión","Confirmar que la falla es real y medir su acceso","Cumplir una ley","Acelerar el PC"], a:1, exp:"La explotación confirma la vulnerabilidad; se hace con permiso y control." },
            { q:"¿Qué es Metasploit?", opts:["Un sistema operativo","Un marco con exploits y payloads organizados","Un buscador","Un firewall"], a:1, exp:"Metasploit Framework reúne y organiza exploits para pruebas de intrusión." },
            { q:"¿Por qué funcionan tantos exploits?", opts:["Por mala suerte","Por sistemas sin parches/actualizaciones","Por el clima","Porque sí"], a:1, exp:"La falta de parches deja abiertas fallas ya conocidas y corregidas por el fabricante." },
          ],
        },
        {
          id:"l1-6", t:"Post-explotación y el informe profesional", dur:"18 min",
          obj:"Medir el impacto real y, sobre todo, escribir el informe que de verdad sirve.",
          blocks:[
            { tipo:"p", html:"Lograr acceso no es el final. La <strong>post-explotación</strong> mide qué podría hacer realmente un atacante: ¿puede moverse a otras máquinas? ¿llegar a datos sensibles? Esto le da peso real al informe (y se hace sin exfiltrar datos de verdad)." },
            { tipo:"h", html:"El informe: el producto que entregas" },
            { tipo:"p", html:"Un informe de pentest tiene dos públicos: la gerencia (que quiere riesgo y plata) y el equipo técnico (que quiere el detalle para arreglar). Buena estructura:" },
            { tipo:"list", items:[
              "<strong>Resumen ejecutivo:</strong> en lenguaje de negocio, sin jerga. Qué riesgo hay y qué tan grave.",
              "<strong>Alcance y metodología:</strong> qué se probó y cómo.",
              "<strong>Hallazgos:</strong> cada falla con su gravedad (CVSS), evidencia (capturas), y <em>pasos para reproducir</em>.",
              "<strong>Recomendaciones:</strong> cómo corregir cada hallazgo, concreto y accionable.",
              "<strong>Conclusión y siguientes pasos.</strong>"
            ]},
            { tipo:"callout", kind:"fix", title:"La recomendación es el oro", html:"Un hallazgo sin una recomendación clara de cómo corregirlo es un reporte a medias. Escribe las correcciones pensando en que alguien las va a aplicar el lunes." },
            { tipo:"callout", kind:"tip", title:"Evidencia responsable", html:"Toma capturas que prueben la falla sin exponer datos reales de personas. Si ves datos sensibles, no los copies al informe: descríbelos." },
          ],
          quiz:[
            { q:"¿Qué mide la post-explotación?", opts:["La velocidad de internet","El impacto real: hasta dónde podría llegar un atacante","El precio del servicio","Nada"], a:1, exp:"Evalúa el alcance real del compromiso: movimiento lateral, acceso a datos, etc." },
            { q:"El resumen ejecutivo del informe debe estar escrito para…", opts:["Programadores","La gerencia, en lenguaje de negocio","Hackers","Nadie"], a:1, exp:"La gerencia necesita entender el riesgo sin jerga técnica." },
            { q:"Un hallazgo está incompleto si le falta…", opts:["Color","La recomendación de cómo corregirlo","Un meme","La fecha"], a:1, exp:"Sin la recomendación de corrección, el hallazgo no ayuda a mejorar la seguridad." },
          ],
        },
      ],
    },

    /* =========================================================
       MÓDULO 2 — SEGURIDAD WEB: DETECTAR Y CORREGIR
       ========================================================= */
    {
      id:"m2", n:"Módulo 02", t:"Seguridad web: detectar y corregir",
      lvl:"Intermedio", accent:"#FFB020", guide:"🐕 Troya",
      desc:"El OWASP Top 10 en la práctica. Por cada falla aprendes a encontrarla en tu lab Y a escribir el código que la cierra.",
      lessons:[
        {
          id:"l2-1", t:"Cómo funciona una web y Burp Suite", dur:"16 min",
          obj:"Entender la conversación navegador-servidor e interceptarla con Burp en tu lab.",
          blocks:[
            { tipo:"p", html:"Una web es una conversación: el navegador manda <em>peticiones</em> HTTP y el servidor responde. Toda vulnerabilidad web vive en esa conversación. Para auditarla, necesitas verla y modificarla." },
            { tipo:"h", html:"Burp Suite: tu lupa" },
            { tipo:"p", html:"<strong>Burp Suite</strong> es un proxy que se pone entre tu navegador y la web: intercepta cada petición, te deja leerla, modificarla y reenviarla. Es la herramienta #1 de un pentester web. OWASP ZAP es la alternativa libre." },
            { tipo:"list", items:[
              "<strong>Proxy:</strong> intercepta y edita peticiones.",
              "<strong>Repeater:</strong> reenvía una petición modificada mil veces.",
              "<strong>Intruder:</strong> automatiza pruebas con muchas variantes.",
              "<strong>Decoder/Comparer:</strong> codifica, decodifica y compara."
            ]},
            { tipo:"callout", kind:"lab", title:"Practica con Juice Shop", html:"Monta <strong>OWASP Juice Shop</strong> (una tienda vulnerable a propósito) y cógele el gusto a Burp interceptando tus propias compras de mentira. Es legal, divertido y cubre casi todo el Top 10." },
          ],
          quiz:[
            { q:"¿Qué es Burp Suite?", opts:["Un navegador","Un proxy para interceptar y modificar peticiones web","Un antivirus","Una base de datos"], a:1, exp:"Burp se pone entre navegador y servidor para inspeccionar y alterar el tráfico HTTP." },
            { q:"¿Dónde viven las vulnerabilidades web?", opts:["En el teclado","En la conversación HTTP entre navegador y servidor","En el monitor","En el router"], a:1, exp:"Las fallas web están en cómo se manejan las peticiones y respuestas HTTP." },
            { q:"OWASP Juice Shop es…", opts:["Una tienda real","Una app vulnerable a propósito para practicar","Un jugo","Un lenguaje"], a:1, exp:"Es una aplicación deliberadamente insegura para aprender seguridad web de forma legal." },
          ],
        },
        {
          id:"l2-2", t:"Inyección SQL: detectar y corregir", dur:"19 min",
          obj:"Entender la inyección SQL, probarla en tu lab y escribir el código que la elimina.",
          blocks:[
            { tipo:"p", html:"La <strong>inyección SQL (SQLi)</strong> ocurre cuando una web mete lo que escribe el usuario directamente dentro de una consulta a la base de datos. Un atacante escribe “entradas” que cambian la consulta y puede leer o borrar datos." },
            { tipo:"h", html:"El código vulnerable" },
            { tipo:"code", lang:"python", src:"# VULNERABLE: concatena la entrada del usuario en la consulta\nusuario = request.form['user']\nquery = \"SELECT * FROM users WHERE name = '\" + usuario + \"'\"\ndb.execute(query)\n\n# Si el usuario escribe:   ' OR '1'='1\n# la consulta se vuelve:   SELECT * FROM users WHERE name = '' OR '1'='1'\n# ...y devuelve TODOS los usuarios." },
            { tipo:"split", detectTitle:"Cómo la detectas", fixTitle:"Cómo la corriges",
              detect:["Meter una comilla ' y ver si la app da error de SQL","Probar ' OR '1'='1 en campos de login (en tu lab)","Usar Burp para automatizar las pruebas","Herramientas como sqlmap (solo contra tu lab)"],
              fix:["Usa consultas parametrizadas (prepared statements) SIEMPRE","Nunca concatenes entrada del usuario en SQL","Valida y limita los datos de entrada","Principio de mínimo privilegio en la cuenta de BD","Un WAF como capa extra"] },
            { tipo:"h", html:"El código corregido" },
            { tipo:"code", lang:"python", src:"# SEGURO: consulta parametrizada\nusuario = request.form['user']\nquery = \"SELECT * FROM users WHERE name = ?\"\ndb.execute(query, (usuario,))\n# La entrada se trata como DATO, nunca como código SQL." },
            { tipo:"callout", kind:"fix", title:"La regla que lo arregla casi todo", html:"Consultas parametrizadas. Separan el código SQL de los datos del usuario, y eso mata la inyección de raíz. Es la corrección más importante de la seguridad web." },
          ],
          quiz:[
            { q:"La inyección SQL ocurre cuando…", opts:["El servidor es lento","La entrada del usuario se mete directo en la consulta SQL","Se usa HTTPS","Hay muchos usuarios"], a:1, exp:"Al concatenar la entrada sin separar código de datos, el usuario puede alterar la consulta." },
            { q:"¿La corrección principal contra SQLi?", opts:["Poner un captcha","Consultas parametrizadas (prepared statements)","Cambiar de color la web","Usar más servidores"], a:1, exp:"Las consultas parametrizadas tratan la entrada como dato, no como código SQL." },
            { q:"Probar SQLi con sqlmap es legal…", opts:["En cualquier web","Solo en tu laboratorio o con autorización escrita","Nunca","Si avisas después"], a:1, exp:"Solo contra sistemas propios o con permiso firmado. Contra terceros es delito." },
          ],
        },
        {
          id:"l2-3", t:"XSS: detectar y corregir", dur:"18 min",
          obj:"Entender el Cross-Site Scripting, encontrarlo en tu lab y blindar tu código.",
          blocks:[
            { tipo:"p", html:"El <strong>XSS (Cross-Site Scripting)</strong> pasa cuando una web muestra contenido del usuario sin limpiarlo, y un atacante logra que se ejecute su JavaScript en el navegador de otras víctimas: robo de sesión, phishing, etc." },
            { tipo:"h", html:"Código vulnerable" },
            { tipo:"code", lang:"javascript", src:"// VULNERABLE: inserta el comentario tal cual en la página\nelemento.innerHTML = comentarioDelUsuario;\n\n// Si el comentario es:  <img src=x onerror=\"robarCookie()\">\n// el código del atacante se ejecuta en el navegador de quien lo vea." },
            { tipo:"split", detectTitle:"Cómo lo detectas", fixTitle:"Cómo lo corriges",
              detect:["Inserta un payload inofensivo como <code>&lt;b&gt;test&lt;/b&gt;</code> y mira si se interpreta","Prueba en campos que se reflejan: comentarios, búsqueda, perfil","Revisa dónde la app usa innerHTML o escribe HTML sin escapar"],
              fix:["Escapa/encodea la salida según el contexto (HTML, atributo, JS)","Usa textContent en vez de innerHTML cuando puedas","Aplica una Content-Security-Policy (CSP)","Marca las cookies como HttpOnly para que JS no las lea","Usa el autoescape del framework (no lo desactives)"] },
            { tipo:"h", html:"Código corregido" },
            { tipo:"code", lang:"javascript", src:"// SEGURO: textContent trata el comentario como TEXTO, no como HTML\nelemento.textContent = comentarioDelUsuario;\n\n// Y a nivel servidor, escapar la salida + cabecera CSP:\n// Content-Security-Policy: default-src 'self'" },
            { tipo:"callout", kind:"fix", title:"Idea clave", html:"XSS se cierra tratando la entrada del usuario como <em>datos para mostrar</em>, nunca como código para ejecutar. Escapar la salida + CSP + cookies HttpOnly es la combinación ganadora." },
          ],
          quiz:[
            { q:"El XSS permite a un atacante…", opts:["Apagar el servidor","Ejecutar su JavaScript en el navegador de otras víctimas","Cambiar la IP","Leer el disco duro"], a:1, exp:"Inyecta scripts que corren en el navegador de otros usuarios de la web." },
            { q:"¿Corrección principal contra XSS?", opts:["Escapar/encodear la salida y usar CSP","Comprar más RAM","Desactivar JavaScript del servidor","Cambiar el logo"], a:1, exp:"Escapar la salida según contexto, más CSP y cookies HttpOnly, neutraliza el XSS." },
            { q:"¿Por qué textContent es más seguro que innerHTML?", opts:["Es más rápido","Trata el contenido como texto, no lo interpreta como HTML","Usa menos memoria","No es más seguro"], a:1, exp:"textContent no interpreta etiquetas: el payload se muestra como texto inofensivo." },
          ],
        },
        {
          id:"l2-4", t:"Control de acceso roto e IDOR", dur:"17 min",
          obj:"Detectar cuando un usuario puede ver o hacer lo que no debería, y corregirlo.",
          blocks:[
            { tipo:"p", html:"El <strong>control de acceso roto</strong> es el #1 del OWASP Top 10. Ocurre cuando la app no verifica bien <em>quién</em> puede hacer <em>qué</em>. El caso típico es <strong>IDOR</strong>: cambiar un identificador en la URL y acceder a datos de otra persona." },
            { tipo:"code", lang:"bash", src:"# IDOR clásico (ejemplo en tu lab):\n# Estoy logueado como el usuario 1001 y veo mi factura:\nGET /facturas?id=1001\n\n# ¿Y si cambio el número?\nGET /facturas?id=1002   # ...y veo la factura de OTRA persona 😬" },
            { tipo:"split", detectTitle:"Cómo lo detectas", fixTitle:"Cómo lo corriges",
              detect:["Cambia IDs numéricos en URLs y peticiones (en tu lab)","Prueba acceder a funciones de admin siendo usuario normal","Quita o cambia parámetros de rol en la petición","Compara qué devuelve la app con dos cuentas distintas"],
              fix:["Verifica en el SERVIDOR que el recurso pertenece al usuario logueado","No confíes en nada que venga del cliente (roles, IDs)","Usa identificadores no adivinables cuando aplique","Niega por defecto: solo permite lo explícitamente autorizado","Registra accesos para detectar abusos"] },
            { tipo:"callout", kind:"fix", title:"La raíz del problema", html:"La app asume que “si el usuario pidió el recurso 1002, es porque puede verlo”. La corrección es siempre la misma: validar la autorización en el servidor, en cada petición, sin confiar en el cliente." },
            { tipo:"callout", kind:"tip", title:"Aquí entra lo de lógica de negocio", html:"Muchos abusos de “saltarse pasos” o acceder a funciones que no te tocan son control de acceso roto. En la próxima lección formalizamos cómo probar y reportar esto de forma responsable." },
          ],
          quiz:[
            { q:"¿Qué es un IDOR?", opts:["Un virus","Acceder a datos ajenos cambiando un identificador","Un tipo de cifrado","Un puerto"], a:1, exp:"Insecure Direct Object Reference: manipular un ID para acceder a recursos que no son tuyos." },
            { q:"¿Dónde se debe validar el control de acceso?", opts:["En el navegador del usuario","En el servidor, en cada petición","En el router","No hace falta validarlo"], a:1, exp:"Nunca confíes en el cliente: la autorización se verifica siempre en el servidor." },
            { q:"Principio defensivo clave de control de acceso:", opts:["Permitir por defecto","Negar por defecto y permitir solo lo autorizado","Confiar en el rol que manda el cliente","Ocultar el botón"], a:1, exp:"“Deny by default”: solo se permite lo explícitamente autorizado, validado en servidor." },
          ],
        },
        {
          id:"l2-5", t:"Autenticación y sesiones seguras", dur:"18 min",
          obj:"Entender cómo fallan los logins y cómo construir autenticación robusta.",
          blocks:[
            { tipo:"p", html:"La <strong>autenticación</strong> confirma quién eres; la <strong>sesión</strong> te mantiene identificado tras entrar. Fallas aquí (contraseñas débiles, tokens predecibles, no cerrar sesión) dan acceso directo a cuentas." },
            { tipo:"h", html:"Contraseñas: nunca en texto plano" },
            { tipo:"p", html:"Las contraseñas jamás se guardan tal cual. Se guardan como <em>hash</em> con un algoritmo lento y con <em>salt</em> (sal única por usuario), como <strong>bcrypt</strong>, <strong>scrypt</strong> o <strong>Argon2</strong>. Así, aunque roben la base de datos, no obtienen las contraseñas." },
            { tipo:"code", lang:"python", src:"# MAL: guardar la contraseña tal cual o con un hash rápido (md5/sha1)\n# BIEN: hash lento con sal, ej. bcrypt\nimport bcrypt\nhash = bcrypt.hashpw(clave.encode(), bcrypt.gensalt())\n# Verificar:\nbcrypt.checkpw(intento.encode(), hash)" },
            { tipo:"split", detectTitle:"Fallas comunes (detectar)", fixTitle:"Cómo lo corriges",
              detect:["Login sin límite de intentos (fuerza bruta)","Contraseñas débiles permitidas","Tokens de sesión predecibles o en la URL","La sesión no expira ni al cerrar sesión","Mensajes que revelan si el usuario existe"],
              fix:["Hash con bcrypt/Argon2 + sal","Límite de intentos y bloqueo temporal","Autenticación en dos pasos (2FA/MFA)","Tokens de sesión largos y aleatorios, en cookies HttpOnly+Secure","Expiración y cierre de sesión reales","Mensajes de error genéricos"] },
            { tipo:"callout", kind:"fix", title:"El upgrade que más sube la seguridad", html:"La <strong>2FA/MFA</strong>. Aunque roben una contraseña, sin el segundo factor no entran. Actívala en todo lo tuyo y recomiéndala siempre (lo retomamos en el módulo 4)." },
          ],
          quiz:[
            { q:"¿Cómo se deben guardar las contraseñas?", opts:["En texto plano","Como hash lento con sal (bcrypt/Argon2)","En un Excel","Con md5 a secas"], a:1, exp:"Hash lento + sal única. Nunca texto plano ni hashes rápidos como md5/sha1." },
            { q:"¿Qué aporta la 2FA?", opts:["Hace el login más lento sin más","Un segundo factor: aunque roben la clave, no entran","Nada","Cambia la contraseña sola"], a:1, exp:"Añade un segundo factor; una contraseña robada ya no basta para entrar." },
            { q:"Un login sin límite de intentos es vulnerable a…", opts:["XSS","Fuerza bruta","SQLi","Nada"], a:1, exp:"Sin límite de intentos, un atacante puede probar miles de contraseñas (fuerza bruta)." },
          ],
        },
        {
          id:"l2-6", t:"Lógica de negocio y divulgación responsable", dur:"20 min",
          obj:"Probar fallas de lógica de negocio/autorización y reportarlas bien a su dueño (bug bounty).",
          blocks:[
            { tipo:"p", html:"No todas las fallas son técnicas. Las <strong>fallas de lógica de negocio</strong> abusan de <em>cómo se supone que funciona</em> el sistema: saltarse un paso de pago, aplicar un descuento mil veces, acceder a una función premium sin pagarla por un control mal hecho. Son errores de autorización y de validación de reglas." },
            { tipo:"callout", kind:"legal", title:"El enfoque correcto", html:"Aquí NO enseñamos a robar servicios de pago. Enseñamos a <strong>encontrar</strong> estos fallos en sistemas propios o autorizados y a <strong>reportarlos al dueño</strong> para que los cierre. Abusar de un servicio real para no pagar es fraude (Ley 1273) y no tiene versión ética." },
            { tipo:"h", html:"Cómo se prueban (en tu lab o con permiso)" },
            { tipo:"list", items:[
              "Mapea el flujo esperado (ej. carrito → pago → confirmación) y busca pasos que se puedan saltar u ordenar distinto.",
              "Prueba valores que no deberían aceptarse: cantidades negativas, precios manipulados en la petición, cupones repetidos.",
              "Revisa si funciones “de pago” o “de admin” se pueden llamar directo sin pasar el control.",
              "Esto casi siempre es control de acceso o validación de servidor mal hechos."
            ]},
            { tipo:"split", detectTitle:"Cómo se detecta", fixTitle:"Cómo se corrige (lado empresa)",
              detect:["Manipular parámetros de precio/cantidad en la petición","Repetir acciones de un solo uso (cupones, votos)","Saltarse pasos del flujo","Llamar endpoints internos directamente"],
              fix:["Validar TODA regla de negocio en el servidor, nunca en el cliente","Recalcular precios/totales en el backend, jamás confiar en lo que manda el navegador","Controles de autorización por cada acción sensible","Límites e idempotencia en acciones de un solo uso","Registrar y alertar comportamientos anómalos"] },
            { tipo:"h", html:"Divulgación responsable y bug bounty" },
            { tipo:"p", html:"Cuando encuentras una falla en un sistema ajeno, el camino ético es la <strong>divulgación responsable</strong>: reportarla en privado al dueño y darle tiempo de corregir antes de hacerla pública. Muchas empresas pagan por esto mediante programas de <strong>bug bounty</strong>." },
            { tipo:"list", items:[
              "<strong>HackerOne</strong> y <strong>Bugcrowd:</strong> plataformas donde empresas te autorizan a probar y te pagan por fallas válidas.",
              "Lee SIEMPRE el <em>scope</em> y las reglas del programa antes de probar nada.",
              "Reporta con pasos para reproducir, impacto y una recomendación de corrección.",
              "Si una empresa publica un archivo <code>security.txt</code>, ahí está su canal para reportar."
            ]},
            { tipo:"callout", kind:"tip", title:"Así se gana plata legalmente con esto", html:"El bug bounty es la forma legítima de monetizar lo que aprendes aquí: la empresa te da permiso explícito, tú encuentras y reportas, y te pagan. Cero riesgo legal, experiencia real y reputación." },
          ],
          quiz:[
            { q:"Una falla de lógica de negocio es…", opts:["Un error de ortografía","Abusar de cómo funciona el sistema (saltarse pagos, repetir cupones) por controles mal hechos","Un virus","Un puerto abierto"], a:1, exp:"Explota las reglas del negocio por validaciones o autorizaciones deficientes." },
            { q:"¿Cómo se corrige desde la empresa?", opts:["Confiando en el navegador","Validando toda regla y recalculando precios en el servidor","Poniendo un captcha","Cambiando el logo"], a:1, exp:"Nunca confíes en el cliente: valida reglas y recalcula totales en el backend." },
            { q:"¿La forma legal y rentable de reportar fallas ajenas?", opts:["Publicarlas en redes","Programas de bug bounty (HackerOne, Bugcrowd) con permiso","Venderlas en el mercado negro","Explotarlas en silencio"], a:1, exp:"El bug bounty te autoriza explícitamente, te paga y te da experiencia real, sin riesgo legal." },
          ],
        },
      ],
    },

    /* =========================================================
       MÓDULO 3 — SISTEMAS, REDES Y AVANZADO
       ========================================================= */
    {
      id:"m3", n:"Módulo 03", t:"Sistemas, redes y avanzado",
      lvl:"Avanzado", accent:"#FF5C6C", guide:"🐕 Ñoño",
      desc:"Escalada de privilegios, redes y Wi-Fi, criptografía, Active Directory, nube, móvil, ingeniería inversa y la defensa del Blue Team.",
      lessons:[
        {
          id:"l3-1", t:"Escalada de privilegios (Linux y Windows)", dur:"18 min",
          obj:"Entender cómo un acceso limitado se convierte en control total, y cómo evitarlo.",
          blocks:[
            { tipo:"p", html:"Casi nunca entras directo como administrador. La <strong>escalada de privilegios</strong> es pasar de un usuario limitado a root (Linux) o SYSTEM/Administrador (Windows) aprovechando malas configuraciones." },
            { tipo:"split", detectTitle:"Vías comunes (Linux/Windows)", fixTitle:"Cómo lo corriges",
              detect:["Permisos SUID mal puestos (Linux)","Tareas/servicios que corren como root con rutas escribibles","Software desactualizado con exploits de kernel","Contraseñas en archivos de configuración","Servicios de Windows con permisos débiles"],
              fix:["Principio de mínimo privilegio para cada usuario y servicio","Parchear el sistema y el kernel","Quitar SUID innecesarios y revisar permisos","No dejar credenciales en archivos","Auditar servicios y rutas escribibles"] },
            { tipo:"code", lang:"bash", src:"# Reconocimiento de escalada en TU lab (Linux)\nid                       # ¿quién soy, a qué grupos pertenezco?\nsudo -l                  # ¿qué puedo ejecutar como root?\nfind / -perm -4000 2>/dev/null   # binarios con SUID\nuname -a                 # versión de kernel (¿exploits conocidos?)" },
            { tipo:"callout", kind:"fix", title:"La defensa que lo frena", html:"El <strong>mínimo privilegio</strong>: cada usuario y servicio con lo justo para su función, nada más. La mayoría de escaladas vienen de dar permisos de más." },
          ],
          quiz:[
            { q:"La escalada de privilegios busca…", opts:["Más velocidad","Pasar de usuario limitado a administrador/root","Cambiar el fondo de pantalla","Abrir puertos"], a:1, exp:"Convierte un acceso limitado en control total del sistema." },
            { q:"¿Qué muestra 'sudo -l'?", opts:["La hora","Qué puede ejecutar el usuario como root","La IP","El clima"], a:1, exp:"Lista qué comandos puede correr el usuario con privilegios elevados: clave para escalar... y para auditar." },
            { q:"Defensa principal contra la escalada:", opts:["Mínimo privilegio y parches","Más contraseñas en archivos","Dar root a todos","Apagar el firewall"], a:1, exp:"Mínimo privilegio + sistema parcheado cierra la mayoría de vías." },
          ],
        },
        {
          id:"l3-2", t:"Análisis de tráfico y seguridad Wi-Fi", dur:"17 min",
          obj:"Leer tráfico con Wireshark y entender cómo se protege (y se audita) una red Wi-Fi.",
          blocks:[
            { tipo:"p", html:"<strong>Wireshark</strong> captura y muestra el tráfico de red paquete por paquete. Es esencial para entender qué viaja por la red y para detectar cosas raras (defensa) o datos sin cifrar (hallazgo)." },
            { tipo:"callout", kind:"tip", title:"El argumento del HTTPS, visto en vivo", html:"Captura tu propio tráfico a una web HTTP y verás usuario y clave en texto plano. Hazlo con HTTPS y verás solo ruido cifrado. Nada convence más que verlo." },
            { tipo:"h", html:"Wi-Fi: cifrado y buenas prácticas" },
            { tipo:"split", detectTitle:"Debilidades a revisar", fixTitle:"Cómo se asegura",
              detect:["Redes con WEP o WPA (viejo e inseguro)","Contraseñas de Wi-Fi débiles","WPS activado (atacable)","Red de invitados mezclada con la interna"],
              fix:["Usar WPA3 (o WPA2-AES como mínimo)","Contraseña larga y única","Desactivar WPS","Separar red de invitados de la interna","Actualizar el firmware del router"] },
            { tipo:"callout", kind:"peligro", title:"Auditar Wi-Fi ajeno = delito", html:"Capturar o intentar romper el Wi-Fi de otro sin permiso es interceptación/acceso abusivo. Practica solo con TU router o uno autorizado." },
          ],
          quiz:[
            { q:"¿Qué hace Wireshark?", opts:["Rompe contraseñas","Captura y analiza tráfico de red paquete por paquete","Crea webs","Cifra discos"], a:1, exp:"Es un analizador de protocolos: muestra el tráfico en detalle." },
            { q:"¿Cuál es el cifrado Wi-Fi recomendado hoy?", opts:["WEP","WPA3 (o WPA2-AES mínimo)","Ninguno","WPS"], a:1, exp:"WPA3 es el estándar actual; WEP y WPA viejos son inseguros." },
            { q:"Capturar el Wi-Fi del vecino sin permiso es…", opts:["Legal si es para aprender","Delito (interceptación/acceso abusivo)","Buena práctica","Recomendado"], a:1, exp:"Sin autorización es delito. Practica solo con tu propia red." },
          ],
        },
        {
          id:"l3-3", t:"Criptografía aplicada", dur:"16 min",
          obj:"Entender hashing, cifrado simétrico/asimétrico y por qué no debes inventar tu propia cripto.",
          blocks:[
            { tipo:"p", html:"La criptografía protege la <em>confidencialidad</em> y la <em>integridad</em>. No necesitas ser matemático, pero sí distinguir las piezas." },
            { tipo:"list", items:[
              "<strong>Hash</strong> (SHA-256, bcrypt): huella de una sola vía. No se “descifra”. Para contraseñas e integridad.",
              "<strong>Cifrado simétrico</strong> (AES): misma clave para cifrar y descifrar. Rápido, para datos en reposo/tránsito.",
              "<strong>Cifrado asimétrico</strong> (RSA, ECC): clave pública y privada. Base de HTTPS y las firmas digitales.",
              "<strong>TLS:</strong> combina lo asimétrico y lo simétrico para asegurar HTTPS."
            ]},
            { tipo:"callout", kind:"peligro", title:"Regla sagrada", html:"Nunca inventes tu propio algoritmo de cifrado ni lo implementes a mano para producción. Usa librerías probadas y estándar. La cripto casera siempre se rompe." },
            { tipo:"split", detectTitle:"Fallas criptográficas comunes", fixTitle:"Cómo se corrigen",
              detect:["Hashes rápidos (md5/sha1) para contraseñas","Datos sensibles sin cifrar","Claves 'hardcodeadas' en el código","Certificados vencidos o TLS viejo"],
              fix:["bcrypt/Argon2 para contraseñas","Cifrar datos sensibles en reposo y tránsito","Gestión de secretos (vault), nunca en el código","TLS actualizado y certificados válidos"] },
          ],
          quiz:[
            { q:"Un hash sirve para…", opts:["Cifrar y descifrar con la misma clave","Crear una huella de una sola vía (no se descifra)","Abrir puertos","Nada"], a:1, exp:"El hash es unidireccional: ideal para contraseñas e integridad, no se revierte." },
            { q:"¿Qué par de claves usa el cifrado asimétrico?", opts:["Pública y privada","Roja y azul","Larga y corta","Ninguna"], a:1, exp:"Usa una clave pública y una privada; es la base de HTTPS y las firmas." },
            { q:"¿Debes crear tu propio algoritmo de cifrado?", opts:["Sí, es lo mejor","No: usa librerías estándar probadas","Solo los lunes","Da igual"], a:1, exp:"La cripto casera se rompe. Usa siempre estándares bien auditados." },
          ],
        },
        {
          id:"l3-4", t:"Active Directory y entornos corporativos", dur:"19 min",
          obj:"Conocer el sistema que gobierna las redes Windows de empresa y sus ataques clásicos.",
          blocks:[
            { tipo:"p", html:"<strong>Active Directory (AD)</strong> es el sistema de Microsoft que administra usuarios, equipos y permisos en casi toda empresa con Windows. Comprometer el AD suele significar controlar toda la organización, por eso es el gran objetivo en pentests corporativos." },
            { tipo:"h", html:"Ataques clásicos (concepto)" },
            { tipo:"list", items:[
              "<strong>Kerberoasting:</strong> pedir tickets de servicio y crackearlos offline para sacar contraseñas de cuentas de servicio.",
              "<strong>Pass-the-Hash:</strong> autenticarse con el hash de la contraseña sin conocerla.",
              "<strong>Movimiento lateral:</strong> saltar de una máquina a otra reutilizando credenciales.",
              "<strong>BloodHound:</strong> herramienta que grafica rutas de ataque hacia el administrador del dominio."
            ]},
            { tipo:"split", detectTitle:"Qué buscan los atacantes", fixTitle:"Cómo se defiende el AD",
              detect:["Cuentas de servicio con contraseñas débiles","Usuarios con permisos excesivos","Sistemas sin parches","Credenciales cacheadas reutilizables"],
              fix:["Contraseñas largas para cuentas de servicio (gMSA)","Mínimo privilegio y 'tiering' administrativo","Parcheo constante","Habilitar y monitorear logs; usar herramientas como LAPS","Detección con un buen SIEM"] },
            { tipo:"callout", kind:"lab", title:"Practícalo seguro", html:"Monta un pequeño dominio AD en tu lab (hay guías como 'GOAD' — Game of Active Directory) para estudiar estos ataques sin tocar ninguna empresa real." },
          ],
          quiz:[
            { q:"¿Qué es Active Directory?", opts:["Un antivirus","El sistema que administra usuarios y permisos en redes Windows","Un navegador","Un lenguaje"], a:1, exp:"AD gobierna identidades, equipos y permisos en entornos Windows corporativos." },
            { q:"¿Por qué el AD es el gran objetivo?", opts:["Es bonito","Comprometerlo suele dar control de toda la organización","Es pequeño","No lo es"], a:1, exp:"Controlar el dominio normalmente equivale a controlar toda la red de la empresa." },
            { q:"Una defensa clave en AD:", opts:["Dar admin a todos","Mínimo privilegio, parcheo y monitoreo de logs","Quitar las contraseñas","Apagar el SIEM"], a:1, exp:"Mínimo privilegio, 'tiering', parches y monitoreo cierran las rutas de ataque." },
          ],
        },
        {
          id:"l3-5", t:"Seguridad en la nube y contenedores", dur:"17 min",
          obj:"Entender las fallas típicas en AWS/Azure y en Docker/Kubernetes.",
          blocks:[
            { tipo:"p", html:"Hoy casi todo vive en la nube. Los errores ya no son solo de código, sino de <strong>configuración</strong>. El modelo de <em>responsabilidad compartida</em> dice: el proveedor asegura la nube, pero TÚ aseguras lo que pones en ella." },
            { tipo:"split", detectTitle:"Fallas típicas en la nube", fixTitle:"Cómo se corrigen",
              detect:["Buckets de almacenamiento públicos (S3 abierto)","Permisos IAM demasiado amplios","Claves de API expuestas en repos","Puertos de administración abiertos a internet","Contenedores corriendo como root"],
              fix:["Cerrar el acceso público por defecto","IAM con mínimo privilegio y roles temporales","Gestión de secretos; rotar claves filtradas","Exponer solo lo necesario; usar VPN/bastión","Imágenes mínimas, usuario no-root, escaneo de imágenes"] },
            { tipo:"callout", kind:"tip", title:"El error #1 de la nube", html:"Almacenamiento mal configurado y expuesto a internet. Muchas fugas gigantes de datos fueron un bucket público olvidado, no un “hackeo” sofisticado." },
            { tipo:"p", html:"Para contenedores, estudia el <strong>CIS Benchmark</strong> de Docker/Kubernetes y herramientas como <strong>Trivy</strong> para escanear imágenes en busca de vulnerabilidades." },
          ],
          quiz:[
            { q:"El modelo de responsabilidad compartida dice que…", opts:["El proveedor asegura todo","El proveedor asegura la nube y tú lo que pones en ella","Tú no aseguras nada","Nadie es responsable"], a:1, exp:"La seguridad se reparte: la infraestructura es del proveedor; tus datos y config, tuyos." },
            { q:"El error más común en la nube es…", opts:["Usar contraseñas","Almacenamiento mal configurado y expuesto","Tener respaldos","Usar HTTPS"], a:1, exp:"Buckets/almacenamiento públicos por error causan enormes fugas de datos." },
            { q:"Buena práctica con contenedores:", opts:["Correr como root","Imágenes mínimas, usuario no-root y escaneo","Exponer todos los puertos","No actualizar"], a:1, exp:"Imágenes pequeñas, sin root y escaneadas reducen mucho el riesgo." },
          ],
        },
        {
          id:"l3-6", t:"Seguridad en Android", dur:"17 min",
          obj:"Conocer cómo se auditan apps móviles y los fallos más comunes (muy útil para tus propias apps).",
          blocks:[
            { tipo:"p", html:"Como haces apps Android, esto te sirve doble: para auditar y para construir seguro. El <strong>OWASP Mobile Top 10</strong> es la referencia. Muchas fallas móviles están en cómo la app guarda datos y habla con su servidor." },
            { tipo:"split", detectTitle:"Fallas comunes en apps", fixTitle:"Cómo las corriges",
              detect:["Datos sensibles guardados sin cifrar en el dispositivo","Claves/API keys dentro del APK","Comunicación sin HTTPS o sin validar el certificado","Falta de ofuscación; lógica sensible en el cliente","Permisos excesivos"],
              fix:["Usar almacenamiento seguro (Keystore/EncryptedSharedPreferences)","No poner secretos en el cliente; que vivan en el servidor","HTTPS + certificate pinning","Validaciones críticas en el servidor","Pedir solo los permisos necesarios"] },
            { tipo:"callout", kind:"lab", title:"Herramientas", html:"<strong>MobSF</strong> (Mobile Security Framework) analiza tu propio APK y te señala fallos. <strong>apktool</strong> y <strong>jadx</strong> ayudan a ver cómo queda tu app por dentro. Úsalos con TUS apps para endurecerlas." },
            { tipo:"callout", kind:"fix", title:"Regla de oro móvil", html:"Trata el dispositivo como terreno hostil: nada secreto vive seguro en el cliente. Las claves y la lógica crítica van en el servidor." },
          ],
          quiz:[
            { q:"¿Dónde NO deben vivir las API keys?", opts:["En el servidor","Dentro del APK/cliente","En un vault","En variables de entorno del backend"], a:1, exp:"Lo que va en el APK se puede extraer. Los secretos viven en el servidor." },
            { q:"¿Qué es MobSF?", opts:["Un juego","Un framework para analizar la seguridad de apps móviles","Una red social","Un emulador"], a:1, exp:"Mobile Security Framework audita APKs y reporta vulnerabilidades." },
            { q:"Regla de oro de seguridad móvil:", opts:["El cliente es confiable","Nada secreto está seguro en el cliente; va al servidor","Guardar todo en el teléfono","No usar HTTPS"], a:1, exp:"El dispositivo es terreno hostil: secretos y lógica crítica, en el servidor." },
          ],
        },
        {
          id:"l3-7", t:"Fundamentos de ingeniería inversa", dur:"16 min",
          obj:"Entender qué es analizar un binario por dentro y para qué sirve en defensa.",
          blocks:[
            { tipo:"p", html:"La <strong>ingeniería inversa</strong> es tomar un programa ya compilado y entender cómo funciona por dentro, sin su código fuente. Se usa para analizar malware, encontrar vulnerabilidades y verificar qué hace realmente un software." },
            { tipo:"list", items:[
              "<strong>Análisis estático:</strong> leer el binario sin ejecutarlo (con Ghidra, IDA, radare2).",
              "<strong>Análisis dinámico:</strong> ejecutarlo en un entorno aislado y observar su comportamiento.",
              "<strong>Ghidra:</strong> herramienta libre de la NSA, excelente para empezar.",
              "<strong>Debuggers</strong> (gdb, x64dbg): ejecutar paso a paso."
            ]},
            { tipo:"callout", kind:"peligro", title:"Malware solo en entorno aislado", html:"Si analizas malware, hazlo en una VM aislada, sin red, con snapshots. Una muestra real puede infectar tu equipo y tu red en segundos." },
            { tipo:"callout", kind:"tip", title:"Para qué te sirve a ti", html:"Entender cómo se desensambla un APK o un .exe te enseña a proteger tus propias apps (ofuscación, anti-tamper) y a no confiar en “esconder” secretos en el binario." },
          ],
          quiz:[
            { q:"La ingeniería inversa consiste en…", opts:["Escribir código nuevo","Entender un programa compilado sin su código fuente","Diseñar interfaces","Cifrar datos"], a:1, exp:"Analiza un binario ya compilado para entender su funcionamiento." },
            { q:"¿Qué es Ghidra?", opts:["Un virus","Una herramienta libre de ingeniería inversa","Un navegador","Un lenguaje"], a:1, exp:"Ghidra, liberada por la NSA, es un suite de ingeniería inversa muy usada." },
            { q:"Analizar malware se hace…", opts:["En tu PC principal","En una VM aislada sin red y con snapshots","En el celular","En la nube de la empresa"], a:1, exp:"Siempre en un entorno aislado para que no infecte nada real." },
          ],
        },
        {
          id:"l3-8", t:"Red Team vs Blue Team: detección y respuesta", dur:"18 min",
          obj:"Ver las dos caras: el ataque simulado y la defensa que detecta y responde.",
          blocks:[
            { tipo:"p", html:"En seguridad hay dos equipos: el <strong>Red Team</strong> (ataca de forma realista para probar las defensas) y el <strong>Blue Team</strong> (defiende, detecta y responde). El <em>Purple Team</em> es cuando ambos colaboran para mejorar juntos." },
            { tipo:"h", html:"Lo que hace el Blue Team" },
            { tipo:"list", items:[
              "<strong>Logs y SIEM:</strong> centralizar registros y detectar patrones raros (Splunk, Wazuh, ELK).",
              "<strong>Detección de intrusiones (IDS/IPS):</strong> alertar/bloquear tráfico malicioso.",
              "<strong>EDR:</strong> vigilar los equipos finales en busca de comportamiento malicioso.",
              "<strong>Respuesta a incidentes:</strong> un plan para contener, erradicar y recuperar cuando algo pasa."
            ]},
            { tipo:"callout", kind:"fix", title:"Marco mental del defensor", html:"<strong>MITRE ATT&CK</strong> cataloga las técnicas reales de los atacantes. El Blue Team lo usa para saber qué detectar. Estúdialo: conecta todo lo que viste en este curso con señales concretas de defensa." },
            { tipo:"h", html:"Respuesta a incidentes (resumen)" },
            { tipo:"steps", items:[
              "Preparación: tener el plan y los contactos listos ANTES.",
              "Detección: identificar que algo pasó (de aquí la importancia de los logs).",
              "Contención: aislar lo afectado para que no se expanda.",
              "Erradicación: eliminar la causa (malware, acceso del atacante).",
              "Recuperación: restaurar desde respaldos limpios.",
              "Lecciones aprendidas: qué falló y cómo evitar la próxima."
            ]},
          ],
          quiz:[
            { q:"El Blue Team se encarga de…", opts:["Atacar empresas","Defender, detectar y responder","Vender exploits","Nada"], a:1, exp:"El Blue Team es la defensa: detección, monitoreo y respuesta a incidentes." },
            { q:"¿Qué es MITRE ATT&CK?", opts:["Un antivirus","Un catálogo de técnicas reales de atacantes para orientar la defensa","Un lenguaje","Un país"], a:1, exp:"Es una base de conocimiento de tácticas y técnicas que usa el Blue Team para detectar ataques." },
            { q:"¿Primer paso de la respuesta a incidentes?", opts:["Pagar el rescate","Preparación: tener el plan listo antes","Borrar todo","Publicarlo en redes"], a:1, exp:"La preparación previa (plan, contactos, respaldos) es lo que permite responder bien." },
          ],
        },
      ],
    },

    /* =========================================================
       MÓDULO 4 — DEFENSA PARA PERSONAS Y NEGOCIOS
       ========================================================= */
    {
      id:"m4", n:"Módulo 04", t:"Defensa para personas y negocios",
      lvl:"Aplicado", accent:"#A98BFF", guide:"🐕 Juana",
      desc:"Lo que de verdad ayuda a la gente: blindar cuentas, recuperar TU cuenta por canales oficiales, responder cuando hackean un negocio y detectar phishing.",
      lessons:[
        {
          id:"l4-1", t:"Blindaje de cuentas (el kit anti-robo)", dur:"16 min",
          obj:"Dejar una cuenta personal o de negocio tan segura que sea muy difícil de robar.",
          blocks:[
            { tipo:"p", html:"La mayoría de cuentas no se pierden por “hackeos de película”, sino por contraseñas repetidas, phishing y falta de segundo factor. Este kit cierra el 95% de los robos comunes." },
            { tipo:"steps", items:[
              "<strong>Gestor de contraseñas</strong> (Bitwarden, 1Password): una contraseña larga y única por sitio, sin memorizarlas.",
              "<strong>Activa 2FA en todo:</strong> mejor con app (Authy, Google Authenticator) o llave física, no por SMS si puedes evitarlo.",
              "<strong>Llave de seguridad física</strong> (YubiKey/passkeys) para las cuentas más importantes: resiste incluso el phishing.",
              "<strong>Correo de recuperación seguro</strong> y también con 2FA: si cae el correo, caen todas.",
              "<strong>Revisa sesiones y apps conectadas</strong> cada tanto y cierra las que no reconozcas.",
              "<strong>Guarda los códigos de respaldo</strong> en un lugar seguro offline."
            ]},
            { tipo:"callout", kind:"tip", title:"Para negocios", html:"En redes de empresa: cuentas separadas por persona (nada de compartir el login), roles con permisos mínimos, 2FA obligatorio y un administrador que pueda quitar accesos cuando alguien se va." },
            { tipo:"callout", kind:"fix", title:"Si tuvieras que hacer una sola cosa", html:"Activa 2FA con app o llave física en tu correo principal. Es el candado que protege a todos los demás." },
          ],
          quiz:[
            { q:"¿Por qué conviene un gestor de contraseñas?", opts:["Para memorizar menos y usar una clave única y fuerte por sitio","Para compartir contraseñas","Para usar la misma clave en todo","No sirve"], a:0, exp:"Permite contraseñas largas y únicas por sitio sin tener que memorizarlas." },
            { q:"La 2FA más resistente al phishing es…", opts:["Por SMS","App autenticadora o llave física/passkey","Por correo","Ninguna"], a:1, exp:"Las llaves físicas y passkeys resisten el phishing; el SMS es el eslabón más débil." },
            { q:"¿Qué cuenta blindas primero?", opts:["Una red social cualquiera","El correo principal (protege a todas las demás)","Una cuenta vieja","Da igual"], a:1, exp:"El correo es la llave maestra: si cae, caen las cuentas que dependen de él." },
          ],
        },
        {
          id:"l4-2", t:"Recuperar TU propia cuenta por canales oficiales", dur:"17 min",
          obj:"Ayudar a una persona o negocio a recuperar su cuenta usando solo los procesos oficiales.",
          blocks:[
            { tipo:"callout", kind:"legal", title:"El límite claro", html:"Esto es para recuperar una cuenta <strong>propia</strong> (tuya, o la de un cliente que te autoriza a ayudarle con SU cuenta). Entrar a la cuenta de otra persona, aunque sea “para ayudar”, sin su autorización, es acceso abusivo. Siempre por los canales oficiales de la plataforma." },
            { tipo:"p", html:"Cuando a alguien le roban una cuenta, el camino correcto NO es “hackear de vuelta”: es usar el proceso de recuperación de cada plataforma, que existe justo para esto." },
            { tipo:"h", html:"El procedimiento general" },
            { tipo:"steps", items:[
              "Entra al flujo oficial de recuperación de la plataforma (del tipo “¿olvidaste tu contraseña?” / “mi cuenta fue hackeada”).",
              "Verifica identidad con los métodos de la plataforma: correo/teléfono de recuperación, códigos de respaldo, llave de seguridad.",
              "Si pide documentos (común en cuentas de negocio verificadas), prepara identificación y pruebas de propiedad.",
              "Una vez dentro: cambia la contraseña, cierra todas las sesiones, revisa correos/teléfonos de recuperación que el atacante pudo cambiar, y activa 2FA.",
              "Revisa reglas o accesos que el atacante haya dejado (reenvíos de correo, apps conectadas, administradores añadidos)."
            ]},
            { tipo:"h", html:"Pistas por plataforma (siempre lo oficial)" },
            { tipo:"list", items:[
              "<strong>Google/Gmail:</strong> página de recuperación de cuenta de Google.",
              "<strong>Meta (Facebook/Instagram):</strong> secciones de “cuenta hackeada” y el Centro de cuentas; para negocios, el soporte de Business/Meta.",
              "<strong>Microsoft:</strong> formulario de recuperación de cuenta.",
              "<strong>WhatsApp:</strong> reinstalar y verificar el número; si hay PIN de verificación en dos pasos, usar su flujo.",
              "Para un negocio, el <strong>administrador</strong> de la página/cuenta suele ser quien puede recuperar o reasignar accesos."
            ]},
            { tipo:"callout", kind:"tip", title:"Prevención es recuperación fácil", html:"Las cuentas con 2FA, correo de recuperación vigente y códigos de respaldo guardados se recuperan rápido. Las que no, a veces no se recuperan. Por eso el módulo empieza por el blindaje." },
          ],
          quiz:[
            { q:"Para recuperar una cuenta robada, el camino correcto es…", opts:["“Hackear de vuelta” al atacante","Usar el proceso oficial de recuperación de la plataforma","Comprar un servicio de 'recuperación' por fuera","Rendirse"], a:1, exp:"Siempre por los canales oficiales; es legal, seguro y es para lo que existen." },
            { q:"¿Puedes entrar a la cuenta de otra persona “para ayudarla” sin su permiso?", opts:["Sí, si es buena intención","No: sin autorización es acceso abusivo","Sí, si no cambias nada","Solo de noche"], a:1, exp:"Sin autorización del dueño es delito, aunque la intención sea ayudar." },
            { q:"Al recuperar la cuenta, ¿qué haces de inmediato?", opts:["Nada más","Cambiar contraseña, cerrar sesiones, revisar recuperación y activar 2FA","Publicar que la recuperaste","Borrar la cuenta"], a:1, exp:"Hay que expulsar al atacante: nueva clave, cerrar sesiones, revisar datos de recuperación y 2FA." },
          ],
        },
        {
          id:"l4-3", t:"Respuesta cuando hackean un negocio", dur:"18 min",
          obj:"Tener un plan claro para ayudar a un negocio pequeño que fue comprometido.",
          blocks:[
            { tipo:"p", html:"Un negocio pequeño rara vez tiene equipo de seguridad. Si te piden ayuda tras un incidente (una página de Facebook robada, ransomware, un correo comprometido), un plan ordenado evita que el daño crezca." },
            { tipo:"steps", items:[
              "<strong>Contén:</strong> desconecta de la red lo afectado, cambia contraseñas clave desde un equipo limpio, revoca sesiones y accesos.",
              "<strong>Evalúa:</strong> qué se comprometió, qué datos y qué cuentas. ¿Hay datos de clientes? Eso implica obligaciones legales.",
              "<strong>Erradica:</strong> elimina accesos del atacante (admins añadidos, reenvíos de correo, apps conectadas, malware).",
              "<strong>Recupera:</strong> restaura desde respaldos limpios y verifica que todo quede sano.",
              "<strong>Reporta:</strong> a la plataforma afectada y, según el caso, a las autoridades (en Colombia, el CAI Virtual de la Policía).",
              "<strong>Refuerza:</strong> aplica el blindaje del módulo (2FA, mínimo privilegio, respaldos) para que no se repita."
            ]},
            { tipo:"callout", kind:"legal", title:"Datos de clientes = responsabilidad legal", html:"Si el negocio maneja datos personales (Ley 1581 de 2012 en Colombia), una filtración puede implicar notificar a los afectados y a la autoridad. No lo tomes a la ligera: documenta todo." },
            { tipo:"callout", kind:"tip", title:"Respaldos: el seguro de vida", html:"La mejor defensa contra el ransomware son respaldos frecuentes, probados y desconectados (regla 3-2-1). Un negocio con respaldos limpios no paga rescate: restaura y sigue." },
          ],
          quiz:[
            { q:"¿Primer paso al responder un incidente en un negocio?", opts:["Pagar el rescate","Contener: aislar lo afectado y cerrar accesos","Publicarlo","Formatear todo sin pensar"], a:1, exp:"Contener primero evita que el daño se expanda mientras evalúas." },
            { q:"La mejor defensa contra el ransomware es…", opts:["Pagar rápido","Respaldos frecuentes, probados y desconectados","Apagar el router","Cambiar el logo"], a:1, exp:"Con respaldos limpios (3-2-1) se restaura sin pagar rescate." },
            { q:"Si se filtran datos de clientes en Colombia…", opts:["No pasa nada","Puede haber obligación legal de notificar (Ley 1581)","Se oculta y ya","Es culpa del cliente"], a:1, exp:"La ley de protección de datos puede exigir notificar a afectados y a la autoridad." },
          ],
        },
        {
          id:"l4-4", t:"Reconocer phishing e ingeniería social", dur:"16 min",
          obj:"Enseñar a ti y a otros a no caer en el engaño, que es la puerta de entrada #1.",
          blocks:[
            { tipo:"p", html:"La <strong>ingeniería social</strong> ataca a la persona, no a la máquina. El <strong>phishing</strong> (correos, mensajes o páginas falsas) es su forma más común y causa la mayoría de los robos de cuentas. Defenderse es, sobre todo, aprender a reconocerlo." },
            { tipo:"h", html:"Señales de alarma" },
            { tipo:"list", items:[
              "<strong>Urgencia y miedo:</strong> “tu cuenta será cerrada en 24 horas”, “pago rechazado, actualiza ya”.",
              "<strong>Remitente raro:</strong> dominios parecidos pero no iguales (paypa1.com, micr0soft.com).",
              "<strong>Enlaces que no coinciden:</strong> el texto dice una cosa y el enlace lleva a otra (pasa el mouse para ver).",
              "<strong>Piden datos que nadie legítimo pide:</strong> contraseñas, códigos 2FA, datos completos de tarjeta.",
              "<strong>Archivos adjuntos inesperados</strong> o botones para “iniciar sesión”."
            ]},
            { tipo:"callout", kind:"peligro", title:"El dato que nunca se comparte", html:"Ninguna empresa legítima te pide tu contraseña ni tu código 2FA por mensaje, correo o llamada. Si te lo piden, es estafa. Punto." },
            { tipo:"split", detectTitle:"Cómo lo reconoces", fixTitle:"Cómo te proteges (y proteges a otros)",
              detect:["Verifica el remitente real, no el nombre mostrado","Pasa el cursor sobre los enlaces antes de hacer clic","Desconfía de la urgencia","Entra tú mismo al sitio oficial, no por el enlace del mensaje"],
              fix:["2FA para que una clave robada no baste","Capacitar al equipo del negocio con ejemplos reales","Reportar el phishing a la plataforma","Ante la duda, contactar a la empresa por un canal oficial conocido"] },
            { tipo:"callout", kind:"fix", title:"Tu mejor aporte a la gente", html:"Enseñar a tu familia y a los negocios a reconocer estas señales previene más robos que cualquier herramienta. La educación es la defensa más barata y efectiva." },
          ],
          quiz:[
            { q:"La ingeniería social ataca…", opts:["El servidor","A la persona (su confianza y emociones)","El cable de red","El antivirus"], a:1, exp:"Manipula a la persona para que entregue acceso o información." },
            { q:"¿Una empresa legítima te pediría tu código 2FA por mensaje?", opts:["Sí, es normal","Nunca: si lo piden, es estafa","Solo los bancos","A veces"], a:1, exp:"Nadie legítimo pide tu contraseña ni tu 2FA. Eso siempre es phishing/estafa." },
            { q:"Mejor forma de entrar a un sitio desde un correo sospechoso:", opts:["Hacer clic en el enlace del correo","Ir tú mismo al sitio oficial escribiendo la dirección","Reenviarlo a todos","Descargar el adjunto"], a:1, exp:"No uses el enlace del mensaje: entra directo al sitio oficial por tu cuenta." },
          ],
        },
      ],
    },
  ],

  /* ---- Glosario ---- */
  glosario: [
    { t:"Pentest", d:"Prueba de intrusión autorizada: atacar un sistema con permiso para encontrar y corregir sus fallas." },
    { t:"Vulnerabilidad", d:"Debilidad en un sistema que puede ser aprovechada para comprometerlo." },
    { t:"Exploit", d:"Código o técnica que aprovecha una vulnerabilidad concreta." },
    { t:"Payload", d:"La acción que ejecuta un exploit tras tener éxito (ej. abrir una consola)." },
    { t:"CVE", d:"Identificador único y público de una vulnerabilidad conocida." },
    { t:"CVSS", d:"Puntaje de 0 a 10 que mide la gravedad de una vulnerabilidad." },
    { t:"OWASP", d:"Organización que publica guías y el Top 10 de riesgos de seguridad web." },
    { t:"Superficie de ataque", d:"El conjunto de puntos por los que un atacante podría entrar." },
    { t:"Hash", d:"Huella de una sola vía de un dato; se usa para contraseñas e integridad." },
    { t:"Salt (sal)", d:"Valor aleatorio único que se añade a cada contraseña antes de hashearla." },
    { t:"2FA / MFA", d:"Autenticación con un segundo factor además de la contraseña." },
    { t:"Phishing", d:"Engaño (correo/página falsa) para robar credenciales o datos." },
    { t:"Ingeniería social", d:"Manipular a las personas para obtener acceso o información." },
    { t:"IDOR", d:"Acceder a datos ajenos manipulando un identificador (control de acceso roto)." },
    { t:"SQLi", d:"Inyección SQL: alterar consultas a la base de datos mediante la entrada del usuario." },
    { t:"XSS", d:"Inyectar JavaScript que se ejecuta en el navegador de otras víctimas." },
    { t:"Escalada de privilegios", d:"Pasar de un acceso limitado a control total del sistema." },
    { t:"Bug bounty", d:"Programa donde una empresa te autoriza a buscar fallas y te paga por reportarlas." },
    { t:"Divulgación responsable", d:"Reportar una falla en privado al dueño y darle tiempo de corregirla." },
    { t:"Red / Blue / Purple Team", d:"Equipo de ataque, de defensa, y la colaboración entre ambos." },
    { t:"SIEM", d:"Sistema que centraliza logs y detecta patrones sospechosos." },
    { t:"Ransomware", d:"Malware que cifra los datos y pide rescate; se combate con respaldos." },
    { t:"Mínimo privilegio", d:"Dar a cada usuario/servicio solo los permisos justos para su función." },
    { t:"WAF", d:"Firewall de aplicaciones web: filtra peticiones maliciosas como capa extra." },
  ],

  /* ---- Chuletas ---- */
  chuletas: [
    { t:"Linux esencial", icon:"🐧", rows:[
      ["ls -la","Listar archivos (incluidos ocultos)"],
      ["cd / pwd","Moverse / ver dónde estoy"],
      ["cat / less","Ver contenido de un archivo"],
      ["grep 'x' f","Buscar texto dentro de archivos"],
      ["find / -name x","Buscar archivos por nombre"],
      ["chmod +x s.sh","Dar permiso de ejecución"],
      ["sudo -l","Ver qué puedo correr como root"],
      ["id","Ver mi usuario y grupos"],
    ]},
    { t:"Nmap (solo en tu lab)", icon:"📡", rows:[
      ["nmap -sn red/24","Descubrir hosts vivos"],
      ["nmap -sV host","Detectar servicios y versiones"],
      ["nmap -p- host","Escanear todos los puertos"],
      ["nmap -sC -sV host","Scripts por defecto + versiones"],
      ["nmap -A host","Agresivo: OS, versiones, scripts"],
    ]},
    { t:"Reconocimiento público", icon:"🔎", rows:[
      ["whois dominio","Datos de registro del dominio"],
      ["nslookup / dig","Resolver DNS y registros"],
      ["curl -I url","Ver cabeceras HTTP"],
      ["theHarvester","Correos y subdominios públicos"],
    ]},
    { t:"Defensa rápida (checklist)", icon:"🛡️", rows:[
      ["Parches","Mantener todo actualizado"],
      ["2FA","Segundo factor en todo"],
      ["Mínimo privilegio","Solo los permisos necesarios"],
      ["Respaldos 3-2-1","Frecuentes, probados, offline"],
      ["HTTPS + TLS al día","Cifrar todo el tráfico"],
      ["Logs + monitoreo","Detectar a tiempo"],
    ]},
  ],

  /* ---- Ruta de certificaciones ---- */
  certs: [
    { n:"1", t:"CompTIA Security+", lvl:"Fundamentos", d:"La base reconocida de la industria. Cubre conceptos de seguridad, redes, criptografía y cumplimiento. Ideal como primera certificación." },
    { n:"2", t:"eJPT (eLearnSecurity Junior Pentester)", lvl:"Práctico inicial", d:"100% práctica y amigable para empezar en pentesting real. Excelente puente entre la teoría y el laboratorio." },
    { n:"3", t:"PNPT / CEH", lvl:"Intermedio", d:"PNPT es muy práctica (incluye un examen con informe real); CEH es más teórica y pedida en algunas empresas." },
    { n:"4", t:"OSCP (Offensive Security)", lvl:"Avanzado", d:"La certificación insignia del pentesting: 24 horas de examen práctico. Exige y vale mucho en el mercado." },
    { n:"5", t:"Especialización", lvl:"Experto", d:"Según tu rumbo: OSWE (web), OSEP (evasión), CRTP/CRTO (Active Directory), o certificaciones de nube (AWS/Azure Security)." },
  ],
};
