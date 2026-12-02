# 🛡️ Satronho Ethical

**Curso/app interactivo de hacking ético y seguridad defensiva, de cero a avanzado, en español.**

Aprende a encontrar fallas de seguridad como un atacante y a cerrarlas como un profesional — siempre en tu propio laboratorio y del lado correcto de la ley.

> Por **Ridds** · Parte del ecosistema Satronho.

---

## ⚠️ Enfoque y propósito

Este material es **100% educativo y defensivo**. Su meta es formar gente capaz de **proteger** a personas y negocios:

- Encontrar vulnerabilidades **para corregirlas**, no para abusar de ellas.
- Practicar **solo** en laboratorios propios y aislados, o en plataformas hechas para eso (TryHackMe, Hack The Box, PortSwigger Academy, VulnHub…).
- Nunca tocar sistemas, redes o cuentas de terceros sin **autorización escrita**.

Lo que **NO** encontrarás aquí: cómo saltarse suscripciones o pagos, cómo tomar control de cuentas ajenas, ni ninguna técnica pensada para hacer daño o robar. En su lugar enseñamos el camino legítimo: **testing de lógica de negocio con divulgación responsable (bug bounty)** y **defensa y recuperación de cuentas por canales oficiales**.

📜 Lee el **[Código de conducta](CODIGO-DE-CONDUCTA.md)** y la **[plantilla de autorización](AUTORIZACION-PENTEST.md)** antes de practicar con sistemas de terceros.

---

## 📚 Qué incluye

**5 módulos · 30 lecciones · de cero a avanzado**

| Módulo | Nivel | Contenido |
|--------|-------|-----------|
| **00 · Fundamentos y reglas** | Cero | Ética, Ley 1273/2009, redes, Linux, Python/Bash, montar tu laboratorio |
| **01 · Metodología del pentest** | Básico | Reconocimiento, Nmap, CVE/CVSS/OWASP, explotación en lab, el informe |
| **02 · Seguridad web** | Intermedio | OWASP Top 10: cada falla, cómo se **detecta** y cómo se **corrige** |
| **03 · Sistemas, redes y avanzado** | Avanzado | Escalada, Wi-Fi, cripto, Active Directory, nube, Android, reversing, Blue Team |
| **04 · Defensa para personas y negocios** | Aplicado | Blindaje de cuentas, recuperación oficial, respuesta a incidentes, phishing |

Además: **glosario**, **chuletas** de comandos, **ruta de certificaciones** (Security+, eJPT, OSCP), retos tipo **quiz** con XP y progreso guardado.

---

## 🚀 Cómo verlo

Es un sitio estático (HTML/CSS/JS, sin dependencias). Dos formas:

1. **Local:** abre `index.html` en tu navegador.
2. **GitHub Pages:** actívalo en *Settings → Pages → Branch: main → /(root)* y entra a la URL que te den.

El progreso y los quizzes se guardan en tu navegador (localStorage); no se envía nada a ningún servidor.

---

## 🗂️ Estructura

```
satronho-ethical/
├── index.html              # App (shell)
├── assets/
│   ├── css/styles.css      # Sistema de diseño "Laboratorio Satronho"
│   └── js/
│       ├── content.js      # Todo el contenido del curso
│       └── app.js          # Router, quizzes, progreso
├── CODIGO-DE-CONDUCTA.md   # Reglas éticas
├── AUTORIZACION-PENTEST.md # Plantilla de permiso/alcance
└── README.md
```

Para agregar o editar lecciones, toca `assets/js/content.js`: la estructura es clara y cada lección lleva su teoría, laboratorio, bloque *detectar/corregir* y su quiz.

---

## 📄 Aviso legal

El autor y este material no se hacen responsables del mal uso. Usar estas técnicas contra sistemas sin autorización es un **delito** (en Colombia, Ley 1273 de 2009). Tú eres responsable de lo que hagas con lo que aprendes aquí. Úsalo para construir, proteger y ayudar.

*Solo para fines educativos y defensivos.*
