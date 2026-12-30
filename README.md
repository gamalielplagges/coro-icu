# Coro Iglesia Cristiana Unida

Las apps del coro, publicadas con GitHub Pages desde `docs/`.

- `docs/coro/`: la carpeta del coro. Se abre con contraseña y todo el contenido va cifrado en `c/`. Para cambiarlo se usa `herramientas/coro.mjs` (`abrir` en una carpeta fuera del repositorio, cambiar los archivos y `armar`); `c/` no se edita a mano.
- `docs/futuros-himnos/`: himnos que más adelante pasarán a la carpeta. Es otra app, con otra contraseña y contenido cifrado. Se arma con un script fuera del repositorio; no editar a mano.
- `apps-script/Registro.gs`: registro de quién entra a la carpeta. Va dentro de una planilla privada y la app solo puede agregar ingresos, nunca leerlos. Su dirección está en `REGISTRO`, en `docs/coro/app.js`.

Este repositorio es para publicar: no subir partituras, audios, letras ni contraseñas sin cifrar.
