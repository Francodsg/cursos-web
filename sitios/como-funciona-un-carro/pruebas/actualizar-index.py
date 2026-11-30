# Actualiza la lista de scripts de index.html según los archivos que existen. Uso: python3 pruebas/actualizar-index.py
import re, os
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
s = open("index.html", encoding="utf8").read()
mods = sorted(f for f in os.listdir("datos") if f.startswith("modulo-"))
extra = [f for f in ["glosario.js", "testigos.js", "obd.js", "fallas.js", "listas.js", "personajes.js"] if os.path.exists("datos/" + f)]
bloque = '<!-- DATOS -->\n<script src="datos/interfaz.js"></script>\n<script src="datos/curso.js"></script>\n' + "".join('<script src="datos/%s"></script>\n' % f for f in mods + extra) + "<!-- FIN DATOS -->"
s = re.sub(r"<!-- DATOS -->.*?<!-- FIN DATOS -->", bloque, s, flags=re.S)
sims = [f for f in ["sim-motor.js", "sim-sistemas.js", "sim-tren-motriz.js", "sim-chasis.js", "sim-electrico.js", "sim-taller.js"] if os.path.exists("js/" + f)]
s = re.sub(r"<!-- SIMS -->.*?<!-- FIN SIMS -->", "<!-- SIMS -->\n" + "".join('<script src="js/%s"></script>\n' % f for f in sims) + "<!-- FIN SIMS -->", s, flags=re.S)
open("index.html", "w", encoding="utf8").write(s)
print("index.html actualizado:", len(mods), "módulos,", len(extra), "archivos extra,", len(sims), "archivos de simulaciones")
