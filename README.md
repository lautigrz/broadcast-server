# 📡 broadcast-server

> 🎯 Proyecto de práctica extraído de [roadmap.sh](https://roadmap.sh/projects/broadcast-server)

Una herramienta de línea de comandos (CLI) para **chat en tiempo real** entre múltiples clientes, usando WebSockets.

Levantás un servidor, conectás varios clientes desde distintas terminales, y los mensajes que envía cualquier cliente se difunden automáticamente al resto.

---

## ¿Cómo funciona?

```
Cliente A ──┐
             ├──► Servidor WebSocket ──► difunde a todos los demás
Cliente B ──┘
```

- **Servidor** (`BroadcastServer`): acepta conexiones WebSocket entrantes. Cuando un cliente envía un mensaje, el servidor lo reenvía a todos los demás clientes conectados.
- **Cliente** (`BroadcastClient`): se conecta al servidor y habilita una interfaz de línea de comandos interactiva para enviar y recibir mensajes en tiempo real.

---

## Instalación

```bash
npm install
```

---

## Uso

### 1. Compilar (opcional para producción)

```bash
npm run build
```

### 2. Iniciar el servidor

```bash
# Con tsx (desarrollo)
npm run dev start

# O con el build compilado
npm start start

# Puerto personalizado
npm run dev start -- --port 3000
```

### 3. Conectar un cliente

Abrí una nueva terminal por cada cliente:

```bash
npm run dev connect

# Host personalizado
npm run dev connect -- --host ws://localhost:3000
```

Una vez conectado, escribí en la terminal y presioná Enter para enviar un mensaje. Los mensajes de otros clientes aparecen en azul.

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Ejecuta en modo desarrollo con `tsx` |
| `npm run build` | Compila TypeScript a JavaScript en `dist/` |
| `npm start` | Ejecuta el build compilado |

---

## Opciones de la CLI

### `broadcast start`

| Opción | Default | Descripción |
|---|---|---|
| `-p, --port <número>` | `8080` | Puerto donde escucha el servidor |

### `broadcast connect`

| Opción | Default | Descripción |
|---|---|---|
| `-h, --host <url>` | `ws://localhost:8080` | URL del servidor al que conectarse |

---

## Stack tecnológico

| Tecnología | Uso |
|---|---|
| **TypeScript** | Lenguaje principal |
| **ws** | Implementación de WebSocket (servidor y cliente) |
| **commander** | Parser de argumentos para la CLI |
| **chalk** | Colores en la terminal |
| **tsx** | Ejecución de TypeScript en desarrollo |
