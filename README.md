# Generador de plantillas v7

**Usarlo en línea:** https://eloiaa-hub.github.io/Plantilla-para-Office/

![El generador con el tipo Memoria o proyecto](img/programa.png)

Programa HTML de un solo archivo, sin instalación y sin internet (versión 7, con zoom en la vista previa), para crear plantillas de documento para **Word (.dotx)** y **LibreOffice Writer (.ott)**.

- `Generador_Plantillas.html`: el generador. Se abre con doble clic.
- `Manual_Generador_Plantillas.html` y `Manual_Generador_Plantillas.pdf`: manual de ayuda.
- `Maquetador.html` y la carpeta `assets`: el Maquetador de documentos (deben ir juntos). `Maquetador_de_documentos.zip` contiene todo lo necesario para usarlo sin conexión.
- `Manual_Maquetador.html` y `Manual_Maquetador.pdf`: manual del Maquetador.
- `index.html`: portada para GitHub Pages.

Incluye estilos enlazados (Texto → Titular → Subtítulo), estilos opcionales, portada, índice automático, numeración de títulos, cabecera y pie configurables (también pares e impares), fondo de página, formatos de tabla, imágenes con pie numerado, notas al pie y tipos de documento de partida.

Autor: Eloi A.A.

## Maquetador de documentos v5

![El Maquetador revisando un trabajo](img/maquetador.png)

Abre un trabajo sin estilos (PDF con texto, `.docx` u `.odt`) y lo convierte en un documento maquetado para Word o LibreOffice: detecta portada, títulos, listas, pies de foto e índice escrito a mano, agrupa las fotos sueltas y añade portada, índice automático, cabecera y pie con numeración. Conserva negritas, cursivas y enlaces (los párrafos que son un enlace llevan el estilo Web). Si el trabajo no tiene portada, la crea, con una imagen del trabajo o del ordenador. Versión 5: botón «PDF / Imprimir» que imprime el trabajo o lo guarda en PDF a tamaño real, con los planos en página horizontal. Versión 4: tablas editables con plantillas de despiece, presupuesto (con totales) y materiales, y conversión de texto en tabla; pies de tabla e índices de figuras y tablas; comentarios de corrección que salen al margen en Word y LibreOffice; corrector ortográfico con los diccionarios de LibreOffice (español y valencià); rúbrica con nota e informe PDF para el alumno; webgrafía en formato APA; planos en páginas horizontales; reducción del peso de las imágenes; mover bloques, buscar y reemplazar, y perfiles de proyecto. Permite insertar saltos de página y páginas en blanco, y cabecera y pie distintos en páginas pares e impares, con márgenes de doble cara. Antes de descargar se revisa y corrige todo en pantalla (con «aplicar a los parecidos», deshacer y vista por páginas), y la revisión se puede guardar para seguir otro día. Comprueba los apartados obligatorios de un guion y maqueta varios trabajos a la vez con un informe. Funciona sin internet; el documento no sale del ordenador.

Usa el motor de estilos del Generador (`assets/motor_plantillas.js`, que se regenera con `python3 assets/construir_motor.py`) y lee los PDF con [pdf.js](https://mozilla.github.io/pdf.js/) (licencia Apache 2.0, en `assets/pdfjs-LICENSE.txt`).
