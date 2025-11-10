# Estructura del Proyecto - Curso Academia

## Estructura de Carpetas Creadas

### Autenticación

- `/app/(auth)/sign-in/page.tsx` - Página de inicio de sesión
- `/app/(auth)/sign-up/page.tsx` - Página de registro

### Rutas Principales

- `/app/(routes)/dashboard/page.tsx` - Dashboard del usuario
- `/app/(routes)/search/page.tsx` - Búsqueda de cursos
- `/app/(routes)/cursos/[courseSlug]/page.tsx` - Página individual del curso
- `/app/(routes)/cursos/[courseSlug]/capitulos/[chapterSlug]/page.tsx` - Página de capítulo

### Panel del Profesor

- `/app/teacher/courses/page.tsx` - Lista de cursos del profesor
- `/app/teacher/courses/[courseId]/page.tsx` - Edición de curso específico
- `/app/teacher/analytics/page.tsx` - Analytics del profesor

### Componentes

- `/components/layout/Navbar.tsx` - Barra de navegación
- `/components/layout/Sidebar.tsx` - Barra lateral
- `/components/CourseCard.tsx` - Tarjeta de curso
- `/components/ui/index.ts` - Exportaciones de componentes UI

## Rutas del Sistema

### Públicas

- `/` - Página de inicio
- `/search` - Búsqueda de cursos

### Autenticación

- `/sign-in` - Iniciar sesión
- `/sign-up` - Crear cuenta

### Usuario Autenticado

- `/dashboard` - Panel del usuario
- `/cursos/[slug]` - Ver curso
- `/cursos/[slug]/capitulos/[capitulo]` - Ver capítulo

### Profesor

- `/teacher/courses` - Gestión de cursos
- `/teacher/courses/[id]` - Editar curso
- `/teacher/analytics` - Métricas y estadísticas

## Próximos Pasos

1. Implementar autenticación
2. Conectar base de datos
3. Crear formularios
4. Añadir más componentes UI
5. Implementar sistema de pagos
