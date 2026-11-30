@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
 echo Node.js 20.9 or newer is required. Install Node.js LTS, then open this file again.
 start "" https://nodejs.org/en/download
 pause
 exit /b 1
)
node -e "const [a,b]=process.versions.node.split('.').map(Number);if(a<20||(a===20&&b<9))process.exit(1)"
if errorlevel 1 (
 echo Update Node.js to a supported LTS release.
 pause
 exit /b 1
)
node -e "const s=require('net').createServer();s.on('error',()=>process.exit(1));s.listen(3000,()=>s.close())"
if errorlevel 1 (
 echo Port 3000 is already in use. Close the previous local server and try again.
 pause
 exit /b 1
)
if not exist .env.local node -e "require('fs').writeFileSync('.env.local','NEXTAUTH_URL=http://localhost:3000\nNEXTAUTH_SECRET='+require('crypto').randomBytes(32).toString('base64')+'\nROUTE_API_URL=https://ecommerce.routemisr.com/api/v1\n')"
if not exist node_modules\.bin\next.cmd (
 echo Installing project dependencies. Internet is required on first launch.
 call npm install --no-audit --no-fund
 if errorlevel 1 goto fail
)
call npm run test:contracts
if errorlevel 1 goto fail
call npm run verify
if errorlevel 1 goto fail
start "" powershell -NoProfile -Command "$u='http://localhost:3000'; for($i=0;$i -lt 90;$i++){try{if((Invoke-WebRequest -Uri ($u+'/api/auth/providers') -UseBasicParsing -TimeoutSec 2).StatusCode -eq 200){Start-Process $u;break}}catch{};Start-Sleep -Seconds 1}"
call npm run start
if errorlevel 1 goto fail
exit /b 0
:fail
echo Installation or startup failed. Read the error above.
pause
exit /b 1
