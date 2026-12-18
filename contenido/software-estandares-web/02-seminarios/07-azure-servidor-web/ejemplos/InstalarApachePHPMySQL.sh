#!/bin/bash

echo "========================================"
echo "Si cualquier comando devuelve un error"
echo "termina inmediatamente el script"
echo "========================================"

set -e

echo "========================================"
echo "Actualizando Ubuntu"
echo "========================================"

sudo apt update
sudo apt upgrade -y

echo "========================================"
echo "Instalando Apache"
echo "========================================"

sudo apt install apache2 -y

echo "========================================"
echo "Instalando PHP"
echo "========================================"

sudo apt install \
php \
libapache2-mod-php \
php-cli \
php-common \
php-mysql \
php-curl \
php-mbstring \
php-xml \
php-zip \
php-gd \
php-intl \
php-soap \
php-bcmath \
-y

echo "========================================"
echo "Instalando MySQL"
echo "========================================"

sudo apt install mysql-server -y

echo "========================================"
echo "Configurando servicios"
echo "========================================"

sudo systemctl enable apache2
sudo systemctl restart apache2

sudo systemctl enable mysql
sudo systemctl start mysql

echo "========================================"
echo "Configurando permisos para azureuser"
echo "========================================"

sudo groupadd -f www

sudo usermod -a -G www azureuser

sudo chown -R root:www /var/www

sudo find /var/www -type d -exec chmod 2775 {} \;
sudo find /var/www -type f -exec chmod 0664 {} \;

echo "========================================"
echo "VERSIONES INSTALADAS"
echo "========================================"

apache2 -v
php -v
mysql --version

echo ""
echo "========================================"
echo "INSTALACIÓN COMPLETADA"
echo "========================================"
echo ""
echo "Reiniciar sesión para activar el grupo www:"
echo " Salir de sesión con:"
echo "    exit"
echo ""
echo "y volver a realizar la conexión por SSH."
echo ""
echo "Prueba Apache:"
echo "http://IP_PUBLICA/index.html"
echo ""
echo "Prueba PHP:"
echo "http://IP_PUBLICA/info.php"
echo ""
