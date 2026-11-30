# CIEZ · Sitio web

Sitio en Next.js App Router, React y TypeScript para el Centro de Informática Empresarial Zacapu. Diseño adaptable a móviles, fondo blanco y azul marino, con cuatro páginas de programa generadas estáticamente.

## Desarrollo

Requiere Node.js 20.9 o superior (recomendado: Node.js 22 LTS).

```bash
npm ci
npm run dev
```

Abre http://127.0.0.1:3000.

## Verificar y compilar

```bash
npm run typecheck
npm run build
npm start
```

## Páginas

- `/`
- `/carreras/computacion`
- `/carreras/ingles`
- `/carreras/asistente-educativo`
- `/carreras/cultora-de-belleza`
- Página 404 para rutas inexistentes.

## Datos que debes completar

Todos los datos están centralizados en `lib/content.ts`.

- Nombre y dirección: ya incorporados según los datos proporcionados.
- `school.whatsapp`: número real con código de país, solo dígitos. Ejemplo de formato mexicano: `52` seguido del número de 10 dígitos. No se ha inventado un teléfono que pudiera pertenecer a otra persona.
- `school.email`: correo institucional real, opcional.
- `duration` y `schedule`: contienen ejemplos autorizados por el propietario. Están identificados en la web como pendientes de confirmar. Reemplazarlos y cambiar `demoProgramDetails` a `false` después de validarlos.
- `topics`: temas orientativos del área, identificados como tales en la web. Sustituir por el plan de estudios oficial.

El botón de contacto se activa automáticamente al configurar WhatsApp (prioridad) o correo. Sin datos reales se muestra un aviso transparente; no existe un formulario que simule enviar solicitudes.

## Desplegar en Vercel

1. Sube el contenido de esta carpeta a un repositorio Git.
2. En Vercel, usa **Add New → Project** e importa el repositorio.
3. Si el repositorio contiene esta carpeta dentro de otras, selecciona `outputs/ciez-web` como **Root Directory**. Si subes solo su contenido, deja la raíz del repositorio.
4. Framework: **Next.js**. Build: `npm run build`. Deja el directorio de salida con el valor predeterminado de Next.js.
5. Despliega con **Deploy**. No requiere base de datos ni claves externas.
6. Opcional: configura `NEXT_PUBLIC_SITE_URL` con la URL definitiva para activar `sitemap.xml` y `robots.txt` de producción.

La publicación en una cuenta Vercel no se ha realizado desde este proyecto local.

## Identidad gráfica

`public/logo-ciez.png` es una adaptación del emblema original a azul marino con transparencia. El original proporcionado permanece sin cambios.

Se utilizó la herramienta integrada ImageGen. Instrucción de edición: conservar la geometría del águila y la computadora; retirar fondo, resplandor, sombras y contornos; aplicar azul marino `#17264D` sobre fondo transparente, sin texto adicional.

Los elementos visuales del sitio son ilustraciones creadas con CSS e iconos SVG; no se presentan como fotografías de instalaciones o estudiantes reales.
