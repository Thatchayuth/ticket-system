$login = Invoke-RestMethod -Uri 'http://localhost:3000/api/auth/login' -Method POST -ContentType 'application/json' -Body '{"username":"admin","password":"admin123"}'
$token = $login.data.token
Write-Host "Got token: $token"

$headers = @{
    Authorization = "Bearer $token"
    "Content-Type" = "application/json"
}

$body = @{
    subject = "Test Realtime $(Get-Date -Format 'HH:mm:ss')"
    description = "Testing realtime dashboard update"
    categoryId = 1
    priority = "high"
    lineUserId = "TEST123"
    userName = "Test User"
} | ConvertTo-Json

Write-Host "Creating ticket..."
$result = Invoke-RestMethod -Uri 'http://localhost:3000/api/tickets' -Method POST -Headers $headers -Body $body
Write-Host "Ticket created:"
$result | ConvertTo-Json -Depth 3
