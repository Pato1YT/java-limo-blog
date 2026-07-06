# java-limo-blog
Blog oficial del Club de Programación Java-Limo++ del ITSH
# Blog Java-Limo++

Blog oficial del Club de Programación Java-Limo++ del Instituto Tecnológico Superior de Huetamo (ITSH).

## Descripción

Plataforma web del club que incluye:
- Dashboard con estadísticas del club
- Perfiles de miembros
- Concursos y resultados (integración con OmegaUp)
- Recursos de estudio por nivel y tema
- Noticias y publicaciones
- Calendario de eventos
- Formulario de contacto

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | Next.js 16 + Tailwind CSS |
| Backend | Django 4.2 + Django REST Framework |
| Base de datos | PostgreSQL 16 |
| Contenedores | Docker + Docker Compose |
| Despliegue frontend | Vercel |
| Despliegue backend | Render |

## Estructura del proyecto

```
java-limo-blog/
├── backend/            # Django REST Framework
├── frontend/           # Next.js 16
├── docker-compose.yml
├── .env.example
└── README.md
```

## Requisitos

- Docker Desktop instalado y corriendo

## Instalación

```bash
git clone https://github.com/TU_USUARIO/java-limo-blog.git
cd java-limo-blog
cp .env.example .env
```

Completa las variables en el archivo `.env` y luego:

```bash
docker compose up --build
```

Servicios disponibles:
- Frontend
- Backend API
- Admin Django

## Variables de entorno

Copia `.env.example` a `.env` y completa los valores:

```env
SECRET_KEY=
DEBUG=
DB_NAME=
DB_USER=
DB_PASSWORD=
DB_HOST=
DB_PORT=
NEXT_PUBLIC_API_URL=
```

## Equipo

Club de Programación Java-Limo++ — ITSH
