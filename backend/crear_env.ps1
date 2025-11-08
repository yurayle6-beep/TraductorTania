$envContent = @"
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=traductor_db
DB_PORT=3306
PORT=3000
"@

$envContent | Out-File -FilePath ".env" -Encoding utf8 -NoNewline
Write-Host "✅ Archivo .env creado exitosamente!" -ForegroundColor Green
