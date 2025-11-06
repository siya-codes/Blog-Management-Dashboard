import importlib
import traceback

try:
    importlib.import_module("main")
    print("import OK")
except Exception:
    traceback.print_exc()