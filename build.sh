#!/bin/bash
set -e

echo "Installing dependencies..."
npm install

echo "Building..."
npm run build

echo ""
echo "Copying dist to remote server..."
ansible mytencent -m synchronize -a "src=dist/ dest=/var/www/hanzi delete=yes compress=no"

echo ""
echo "Done! Remote path: /var/www/hanzi"