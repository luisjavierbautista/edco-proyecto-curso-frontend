# Frontend - Sistema de Afiliación a Cajas de Compensación

Frontend en React para el sistema de gestión de afiliaciones a cajas de compensación familiar.

## Características

- ✅ Autenticación JWT
- ✅ Configuración de URL base de la API
- ✅ CRUD completo de Cajas de Compensación
- ✅ CRUD completo de Empresas
- ✅ CRUD completo de Empleados con relaciones
- ✅ Interfaz responsive y moderna
- ✅ Manejo de errores

## Requisitos previos

- Node.js 16+ y npm instalados
- Backend Django REST Framework corriendo

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Configuración

### URL de la API

Al iniciar sesión, puedes configurar la URL base de la API:

1. Click en "Configurar URL de la API"
2. Ingresa la URL (ej: `http://127.0.0.1:8000`)
3. Guarda la configuración

La URL se guardará en localStorage y se usará para todas las peticiones.

### Credenciales por defecto

Si usaste el backend de ejemplo, las credenciales son:
- **Usuario:** admin
- **Contraseña:** admin

## Estructura del proyecto

```
frontend/
├── src/
│   ├── components/
│   │   ├── Login.jsx              # Componente de login
│   │   ├── Config.jsx             # Configuración de API
│   │   ├── Dashboard.jsx          # Dashboard principal
│   │   ├── CajasCompensacion.jsx  # CRUD de cajas
│   │   ├── Empresas.jsx           # CRUD de empresas
│   │   └── Empleados.jsx          # CRUD de empleados
│   ├── App.jsx                    # Componente principal
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Estilos globales
├── index.html
├── package.json
└── vite.config.js
```

## Funcionalidades

### Cajas de Compensación
- Listar todas las cajas
- Crear nueva caja
- Editar caja existente
- Eliminar caja
- Ver estado (activa/inactiva)

### Empresas
- Listar todas las empresas
- Crear nueva empresa
- Editar empresa existente
- Eliminar empresa
- Ver estado (activa/inactiva)

### Empleados
- Listar todos los empleados
- Crear nuevo empleado
- Editar empleado existente
- Eliminar empleado
- Ver empresa asociada
- Ver caja de compensación afiliada
- Gestionar afiliaciones

## Tecnologías utilizadas

- React 18
- Vite (build tool)
- Axios (HTTP client)
- CSS puro (sin frameworks CSS)

## Build para producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

## Solución de problemas

### Error de CORS

Si obtienes errores de CORS, asegúrate de que el backend tenga configurado:

```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

### Error 401 (No autorizado)

1. Verifica que el token JWT sea válido
2. Cierra sesión y vuelve a iniciar sesión
3. Verifica que la URL de la API sea correcta

### No aparecen datos

1. Verifica que el backend esté corriendo
2. Verifica la URL de la API en la configuración
3. Revisa la consola del navegador para ver errores

## Notas de desarrollo

- El token JWT se guarda en localStorage
- La URL base de la API se guarda en localStorage
- Los datos se cargan automáticamente al cambiar de pestaña
- Todos los formularios tienen validación básica
