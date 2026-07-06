# Thalassa Luxury Boutique Hotel & Spa

Este proyecto es una aplicación web front-end desarrollada para **Thalassa**, un exclusivo hotel boutique de lujo y spa con temática mediterránea. El sitio web está diseñado para transmitir una estética premium y elegante, utilizando tonos blancos, arenas cálidas y profundos azules cobalto.

## 🚀 Tecnologías Utilizadas

- **HTML5:** Estructura semántica de la página.
- **CSS3 (Vanilla CSS):** Todos los estilos, animaciones y diseño *responsive* han sido escritos en CSS puro (archivo `style.css`), garantizando la independencia de librerías externas o frameworks en tiempo de ejecución. *(Nota: El proyecto inicialmente utilizó Tailwind CSS como prototipo, y posteriormente fue compilado y migrado completamente a CSS puro para mejor control y limpieza)*.
- **JavaScript (Vanilla):** Interactividad, menú de navegación, animaciones de desplazamiento y lógica del lado del cliente (`script.js`).

## ✨ Características Principales

- **Diseño Premium y Responsivo:** Interfaz adaptada a dispositivos móviles, tablets y pantallas grandes (Desktop).
- **Animaciones y Micro-interacciones:** Efectos suaves de desplazamiento (scroll), transformaciones interactivas (`hover`) en botones e imágenes, y un menú de navegación que reacciona de forma dinámica.
- **Imágenes Integradas:** Contiene un set de imágenes cuidadosamente seleccionadas/generadas localmente en el directorio `picture/` para mantener una consistencia visual sin depender de URLs externas o librerías de terceros (como Unsplash).
- **Independencia de Entorno:** No requiere un manejador de paquetes (`npm`), archivos de configuración, ni un servidor de desarrollo complejo para ser visualizado.

## 📁 Estructura del Proyecto

```text
hotel/
│
├── index.html      # Archivo principal de la aplicación web
├── style.css       # Hoja de estilos principal, compilada y optimizada
├── script.js       # Lógica interactiva
├── README.MD       # Especificaciones del proyecto
└── picture/        # Directorio con imágenes locales del hotel
    ├── architecture.png
    ├── breakfast.png
    ├── home.png
    ├── lounge.png
    ├── pool.png
    ├── room_luxury.png
    └── suite_presidential.png
```

## 🛠️ Instalación y Uso

1. El proyecto es completamente estático. No requiere dependencias de Node.js ni compilación adicional.
2. Clona el repositorio en tu máquina local.
3. Abre el archivo `index.html` directamente en el navegador web de tu preferencia (Google Chrome, Firefox, Safari, Edge).
4. *(Opcional)* Si deseas usar un servidor de desarrollo local para pruebas avanzadas, puedes usar herramientas como [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) en VS Code.

## 🎨 Paleta de Colores

El diseño del sitio se basa en una paleta mediterránea exclusiva:
- **Azul Profundo Marino:** `#0F1E36`
- **Azul Casi Negro:** `#070F1D`
- **Azul Acento Vibrante:** `#1D4ED8`
- **Oro Arena:** `#C59B27`
- **Blanco Roto Azulado (Cream):** `#FAFBFD`

## 📄 Licencia

Este proyecto es para uso privado o demostrativo. Todos los recursos visuales y código fuente están contenidos dentro del repositorio.
