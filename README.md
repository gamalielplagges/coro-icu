# Coro Iglesia Cristiana Unida

La carpeta del coro, publicada con GitHub Pages desde `docs/`.

- `docs/coro/`: la carpeta. Se abre con contraseña. En `c/` van cifradas las listas y la letra; las hojas, los audios y los PDF están cifrados en `archivos-coro-1`, `archivos-coro-2`…, que comparte con `biblioteca-coral`. Para cambiarla se usa `herramientas/coro.mjs` (`abrir` en una carpeta fuera del repositorio, cambiar los archivos y `armar`). Después de cualquier cambio en `docs/coro/`: `python3 herramientas/version.py docs/coro`, para que los teléfonos pasen solos a lo nuevo. Se suben primero los almacenes y después este repositorio.
- `docs/futuros-himnos/`: solo lleva a la dirección nueva, https://gamalielplagges.github.io/biblioteca-coral/
- `apps-script/Registro.gs`: registro de quién entra a la carpeta. Va dentro de una planilla privada y la app solo puede agregar ingresos, nunca leerlos. Su dirección está en `REGISTRO`, en `docs/coro/app.js`.

Este repositorio es para publicar: no subir partituras, audios, letras ni contraseñas sin cifrar.
