# TaskflowAdmin

Panel de gestión de proyectos y tareas de usuarios implementando una arquitectura limpia basada en features.


## Additional Resources

# 🚀 TaskFlow Admin - Panel de Gestión de Proyectos con IA

**TaskFlow Admin** es una aplicación web moderna de gestión de tareas y productividad. El sistema implementa una arquitectura limpia por características (*Feature-Oriented Architecture*), control de estado reactivo mediante Signals y una integración con Inteligencia Artificial para la automatización de flujos de trabajo.


---

## 🛠️ Arquitectura y Buenas Prácticas de Ingeniería

La aplicación fue estructurada siguiendo los patrones arquitectónicos recomendados por el equipo de Angular para proyectos empresariales escalables:

*   **Feature-Oriented Architecture:** División del código por módulos de negocio independientes (`auth`, `dashboard`) para garantizar un desacoplamiento real.
*   **Core & Shared Layers:** Aislamiento estricto de la infraestructura global (`core/` para guards, interceptores y servicios globales) y componentes reutilizables (`shared/`).
*   **Lazy Loading:** Todas las rutas de las características principales se cargan de forma perezosa mediante `loadComponent`, reduciendo el peso del paquete inicial (`main.js`) y logrando una velocidad de carga instantánea.

---

## 🧠 Características Técnicas Implementadas

*   **Angular Signals & Effects:** Control de estado reactivo y eficiente de la lista de tareas, evitando re-renderizados innecesarios en el DOM y monitoreando cambios mediante efectos secundarios controlados.
*   **Filtros de Red con Interceptors:** Implementación de un interceptor HTTP que clona las peticiones salientes de forma segura para inyectar cabeceras globales de auditoría (`X-Audit-Key`).
*   **Protección de Vistas con Guards:** Control de acceso funcional (`canActivate`) que valida sesiones activas en el almacenamiento local antes de permitir la descarga del código de la aplicación.
*   **AI Task Breaker (Integración de IA):** Conexión directa con el SDK de Google Gemini para desglosar tareas complejas en 3 subtareas accionables de forma automática a través de ingeniería de prompts asíncrona.
*   **Manipulación Avanzada del DOM:** Uso de `viewChild` para interactuar con elementos nativos del navegador, controlando dinámicamente enfoques de teclado y estados visuales.

---

## 💻 Tecnologías Utilizadas

*   **Framework:** Angular (Componentes Standalone)
*   **Estilos:** CSS3 Avanzado / Flexbox & Grid
*   **Control de Estado:** Angular Signals
*   **IA:** Google Generative AI SDK (Gemini AI)
*   **Consumo API:** HttpClient (JSONPlaceholder para datos simulados)

---

## 🚀 Instalación y Despliegue Local

Sigue estos pasos para ejecutar el proyecto en tu entorno de desarrollo:

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/DarkDraciel/taskflow-admin.git](https://github.com/DarkDraciel/taskflow-admin.git)
   cd taskflow-admin


# Autores

José Luis Tovar - Frontend Developer



