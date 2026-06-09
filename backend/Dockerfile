FROM php:8.1-apache

# 安装MySQL扩展和其他依赖
RUN docker-php-ext-install pdo pdo_mysql mysqli

# 启用Apache mod_rewrite
RUN a2enmod rewrite

# 配置Apache
RUN echo '<Directory /var/www/html/>\n\
    Options Indexes FollowSymLinks\n\
    AllowOverride All\n\
    Require all granted\n\
</Directory>' > /etc/apache2/conf-available/docker-php.conf \
    && a2enconf docker-php

# 设置工作目录
WORKDIR /var/www/html

# 复制应用代码
COPY . /var/www/html/

# 设置权限
RUN chown -R www-data:www-data /var/www/html \
    && chmod -R 755 /var/www/html

EXPOSE 80

CMD ["apache2-foreground"]
