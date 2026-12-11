"""Copia el motor de exportación del Generador de plantillas a assets/motor_plantillas.js.
Ejecutar tras cambiar el Generador:  python3 assets/construir_motor.py"""
import pathlib
raiz=pathlib.Path(__file__).resolve().parent.parent
s=(raiz/'Generador_Plantillas.html').read_text(encoding='utf8')
a=s.index('/* ========== CONFIGURACIÓN POR DEFECTO ==========')
b=s.index('/* ========== PANEL ==========')
(raiz/'assets'/'motor_plantillas.js').write_text('/* Motor de exportación copiado de Generador_Plantillas.html. No editar aquí: usar construir_motor.py */\n'+s[a:b],encoding='utf8')
print('motor_plantillas.js:',b-a,'caracteres')
