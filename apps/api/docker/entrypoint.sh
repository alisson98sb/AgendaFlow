#!/usr/bin/env sh
set -eu

if [ -z "${APP_KEY:-}" ]; then
  export APP_KEY="base64:$(php -r 'echo base64_encode(random_bytes(32));')"
fi

if [ ! -f .env ] && [ -f .env.example ]; then
  cp .env.example .env
fi

until pg_isready -h "${DB_HOST:-postgres}" -p "${DB_PORT:-5432}" -U "${DB_USERNAME:-agendaflow}" -d "${DB_DATABASE:-agendaflow}" >/dev/null 2>&1; do
  echo "Waiting for PostgreSQL..."
  sleep 1
done

php artisan config:clear --no-interaction
php artisan migrate --force --no-interaction

exec "$@"
