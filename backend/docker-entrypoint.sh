#!/bin/sh
# Aplica las migraciones de Django contra PostgreSQL y arranca Gunicorn.
set -e
python manage.py migrate --fake-initial --noinput
# Tabla de caché (contador de intentos de login). Es idempotente.
python manage.py createcachetable
exec gunicorn config.wsgi:application \
    --bind "0.0.0.0:${PORT:-8000}" \
    --workers "${GUNICORN_WORKERS:-3}" \
    --timeout 60 \
    --access-logfile -
