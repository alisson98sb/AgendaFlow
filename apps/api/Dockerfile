FROM php:8.4-fpm-alpine

WORKDIR /var/www/html

RUN apk add --no-cache \
    bash \
    curl \
    curl-dev \
    libpq-dev \
    libxml2-dev \
    postgresql-client \
  && docker-php-ext-install \
    bcmath \
    curl \
    pdo_pgsql \
    xml

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

COPY composer.json composer.lock ./
RUN composer install --no-interaction --prefer-dist --no-scripts --optimize-autoloader

COPY . .

RUN composer dump-autoload --optimize \
  && mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache \
  && chown -R www-data:www-data storage bootstrap/cache

COPY docker/entrypoint.sh /usr/local/bin/agendaflow-api-entrypoint
RUN chmod +x /usr/local/bin/agendaflow-api-entrypoint

ENTRYPOINT ["agendaflow-api-entrypoint"]
CMD ["php-fpm"]
