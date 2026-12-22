# PDF Local Pro — Compilar APK en GitHub Actions (Gratis y sin Android Studio)

## Pasos rápidos
1. Crea un repositorio nuevo en GitHub (puede ser privado o público).
2. Sube TODOS los archivos de esta carpeta al repositorio (asegúrate de incluir la carpeta `.github/workflows/build-apk.yml`).
   - Con Git en PC:
     ```bash
     git init
     git add .
     git commit -m "Primera versión PDF Local Pro"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
     git push -u origin main
     ```
3. Abre la pestaña **Actions** de tu repo en GitHub y espera ~3 minutos a que termine el trabajo **Compilar PDF Local Pro APK**.
4. Descarga **PDF-Local-Pro.apk** desde **Releases** (descarga directa) o desde **Actions → Artifacts**.
5. Pásalo a tu Android, pulsa para instalar (acepta "Instalar de todos modos" al ser tu propia APK personal) y listo.
