# plugin_loader_imp.py
# Nota: usa `imp`, que está obsoleto (deprecated). Fue reemplazado por importlib.

import os
import imp  # <-- librería desactualizada

def load_plugin(path, name):
    # Busca y carga dinámicamente un módulo desde un directorio "plugins"
    fp, pathname, description = imp.find_module(name, [path])
    try:
        module = imp.load_module(name, fp, pathname, description)
        return module
    finally:
        if fp:
            fp.close()

if __name__ == "__main__":
    plugins_dir = "./plugins"
    if not os.path.isdir(plugins_dir):
        print("Crea el directorio ./plugins y agrega módulos .py con función run()")
    else:
        for fname in os.listdir(plugins_dir):
            if fname.endswith(".py"):
                modname = fname[:-3]
                mod = load_plugin(plugins_dir, modname)
                if hasattr(mod, "run"):
                    print(f"Ejecutando {modname}.run()")
                    mod.run()
