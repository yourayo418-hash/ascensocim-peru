# 🚀 GUÍA FINAL: DESPLEGAR EN VERCEL - FORMA RÁPIDA

Tu proyecto ya está casi listo. Aquí está la forma MÁS RÁPIDA de desplegarlo:

## Opción 1: Desde la Web de Vercel (RECOMENDADO - 5 minutos) ✅

### Paso 1: Conecta tu proyecto con Git
1. En PowerShell, corre:
```powershell
cd "D:\Nueva carpeta"
git init
git config user.name "Tu Nombre"
git config user.email "tu@email.com"
git add .
git commit -m "Initial commit: Practica web app"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/practica-web.git
git push -u origin main
```

### Paso 2: Conecta en Vercel desde la Web
1. Ve a https://vercel.com/ e inicia sesión
2. Click en "Add New" → "Project"
3. Selecciona tu repo de GitHub
4. Vercel detectará automáticamente:
   - Framework: Vite
   - Build: npm run build
   - Output: dist
5. Click "Deploy"
6. ¡Listo! En 2-3 minutos tendrás tu URL en vivo 🎉

## Opción 2: Desde CLI (Si quieres usar vercel command)
Ya ejecutaste `vercel` y conectaste el proyecto. Solo necesitas:
```powershell
vercel --prod --yes
```

## URLs importantes:
- 🌐 Dashboard: https://vercel.com/dashboard
- 📱 Tu sitio en vivo: https://ascensocim-peru-*.vercel.app (se generará después del deploy)

## Acceso desde cualquier dispositivo:
Una vez deployado, puedes acceder desde:
- ✅ Celular (cualquier red)
- ✅ Tablet
- ✅ PC
- ✅ Cualquier dispositivo con internet

¡Solo comparte el link y listo!
