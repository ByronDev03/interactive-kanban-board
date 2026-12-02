<h1 align="center">Tablero Kanban Interactivo</h1>

<p align="center">
  Un tablero Kanban interactivo desarrollado con <strong>HTML5, CSS3 y JavaScript puro</strong> para gestionar tareas mediante un flujo de trabajo visual.
</p>

<p align="center">
  Este proyecto demuestra la manipulación del DOM, las interacciones de arrastrar y soltar, la validación de tareas, el filtrado y la persistencia de datos mediante LocalStorage.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Lenguaje-JavaScript-f7df1e?logo=javascript&logoColor=black" alt="Lenguaje JavaScript" />
  <img src="https://img.shields.io/badge/Interfaz-HTML5%20%7C%20CSS3-e34f26?logo=html5&logoColor=white" alt="Interfaz HTML5 y CSS3" />
  <img src="https://img.shields.io/badge/Almacenamiento-LocalStorage-6c9?logo=googlechrome&logoColor=white" alt="Almacenamiento LocalStorage" />
  <img src="https://img.shields.io/badge/Contenido-Tablero%20Kanban-6f42c1" alt="Contenido Tablero Kanban" />
  <img src="https://img.shields.io/badge/Despliegue-Vercel-000000?logo=vercel&logoColor=white" alt="Despliegue en Vercel" />
</p>

## Descripción general
El Tablero Kanban Interactivo permite gestionar tareas mediante tres estados de flujo de trabajo:

- **Por hacer** – tareas pendientes.
- **En progreso** – tareas en las que se está trabajando actualmente.
- **Hecho** – tareas completadas.

Cada tarjeta incluye:
- Título
- Prioridad (Alta, Media, Baja)
- Identificador único

El tablero también incluye validaciones y restricciones para simular un entorno de flujo de trabajo del mundo real.

## Características principales

### Creación de tarjetas
- Los usuarios pueden crear tarjetas desde el formulario superior.
- Se requiere un título antes de crear una tarjeta.
- Las nuevas tarjetas siempre se agregan a la columna **Por hacer**.

### Prioridades
Cada tarjeta tiene un indicador visual de prioridad:
- 🔴 Alta
- 🟡 Media
- 🟢 Baja

### Arrastrar y soltar
- Las tarjetas se pueden arrastrar entre columnas.
- Restricciones implementadas:
  - Las tarjetas no pueden moverse directamente de **Por hacer → Hecho**.
  - Las tarjetas no pueden regresar de **Hecho → Por hacer**.
  - La columna **En progreso** tiene un límite máximo de **5 tarjetas** para evitar la sobrecarga de tareas y fomentar su finalización.

### Filtro de prioridad
- Permite a los usuarios mostrar tarjetas según su prioridad.
- Solo cambia la visibilidad y no elimina datos.

### Contadores automáticos
Cada columna muestra dinámicamente la cantidad de tarjetas que contiene.

### Persistencia con LocalStorage
- Utiliza **LocalStorage** para:
  - Guardar todas las tarjetas.
  - Conservar su estado y columna actuales.
  - Mantener persistente el contador de tarjetas.
  - Restaurar automáticamente los datos después de recargar la página.

### Restablecimiento del tablero
- Incluye un botón **«Limpiar tablero»** con validaciones:
  - Si el tablero está vacío, se muestra un mensaje de advertencia.
  - Si existen tarjetas, aparece un cuadro de diálogo de confirmación personalizado.
- Borra de forma segura tanto el tablero como los datos de LocalStorage.

### Modo oscuro
- Se puede alternar mediante un botón de interruptor personalizado.
- La preferencia del usuario se guarda en **LocalStorage**.
- El modo seleccionado permanece activo después de recargar la página.
- Se implementa sin duplicar estilos ni alterar el diseño original.

### Mensajes personalizados
- Mensajes visuales de advertencia con animaciones de *aparición gradual / desaparición gradual*.
- Cuadros de diálogo de confirmación personalizados en lugar del `confirm()` predeterminado del navegador.
- Experiencia de usuario (UX) mejorada.

## Flujo de trabajo Kanban
1. El usuario crea una tarjeta en **Por hacer**.
2. La tarjeta pasa a **En progreso** una vez que comienza el trabajo.
3. Solo entonces puede pasar a **Hecho**.
4. El sistema impide las transiciones no válidas del flujo de trabajo.

Este flujo de trabajo simula las prácticas reales de la metodología ágil.

## Tecnologías utilizadas
- **HTML5**
   - Estructura semántica del tablero.
- **CSS3**
  - Diseño visual, estados, animaciones, mensajes y modo oscuro.
- **JavaScript (puro)**
  - Manipulación del DOM.
  - Funcionalidad de arrastrar y soltar.
  - Validaciones de la lógica de negocio.
- **LocalStorage**
  - Persistencia de datos.

## Ejemplos de tarjetas
- "Implementar inicio de sesión con JWT"
- "Corregir error del formulario de registro"
- "Diseñar vista del perfil de usuario"
- "Optimizar consultas a la base de datos"
- "Agregar validaciones al formulario"

## Propósito del proyecto
Este proyecto fue creado para:
- Practicar JavaScript puro
- Demostrar la implementación de la lógica de negocio
- Crear un portafolio profesional
- Simular un entorno de flujo de trabajo del mundo real

## Vista previa
<div align="center">
  <img src="assets/board-kanban.png" width="600" alt="Tablero Kanban Interactivo"/>
</div>

## Estructura del proyecto
```bash
/interactive-kanban-board
│
├── assets/        # Iconos y recursos
├── index.html     # Estructura principal
├── styles.css     # Estilos del tablero
├── main.js        # Lógica Kanban
├── README.md      # Documentación del proyecto
└── LICENSE        # Reglas de uso legal
```

## Para comenzar

Clona el repositorio:

```bash
git clone https://github.com/ByronDev03/interactive-kanban-board.git
```

Abre la carpeta del proyecto:

```bash
cd interactive-kanban-board
```

Luego, simplemente abre `index.html` en tu navegador.

## Licencia
Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## Autor
*Desarrollado por Byron Jorge Ortega Cuenca*