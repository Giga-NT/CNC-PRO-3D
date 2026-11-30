#!/usr/bin/env python3
"""Patch opencascade.js v1.1.1 so STEPControl_Writer::Write gets a safe JS string wrapper."""
from pathlib import Path
import sys

path = Path(sys.argv[1])
source = path.read_text(encoding="utf-8")

needle = "def getSingleMethodBinding(className, method, allOverloads):\n"
if needle not in source:
    raise SystemExit("Cannot find getSingleMethodBinding() in upstream autobind.py")

guard = '  if className == "STEPControl_Writer" and method.spelling == "Write":\n'
if guard in source:
    print("STEP Write adapter already present; no patch needed.")
    raise SystemExit(0)

replacement = needle + '''  # STEPControl_Writer::Write takes Standard_CString (const char*).
  # The generic generator incorrectly casts it to std::string, corrupting
  # the filename at the WASM/C++ boundary. Bind a lambda that calls c_str().
''' + guard + '''    return "    .function(\\"Write\\", optional_override([](STEPControl_Writer& self, const std::string& filename) { return self.Write(filename.c_str()); }))" + os.linesep
'''
source = source.replace(needle, replacement, 1)

needle2 = "  bindingsFile.write(includeDirectives + '''\n\n#include <emscripten/bind.h>"
replacement2 = "  bindingsFile.write(includeDirectives + '''\n\n#include <string>\n#include <emscripten/bind.h>"
if needle2 not in source:
    raise SystemExit("Cannot find generated bindings include block; refusing partial patch")
source = source.replace(needle2, replacement2, 1)

path.write_text(source, encoding="utf-8")
print("Patched STEPControl_Writer::Write binding.")
