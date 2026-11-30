# OCCT STEP filename adapter experiment

This is an isolated build experiment for the STEP export bug in the bundled
`opencascade.js@1.1.1` (OCCT 7.4.0) build. It does not modify
`index27.html`, production CSG, or the current CAD Lab.

## Root cause

The upstream `embind/autobind.py` generator rewrites `Standard_CString`
arguments to `std::string` when generating a member-function pointer cast.
But `STEPControl_Writer::Write` takes `const char* const`. That cast does not
match the actual C++ signature and can corrupt the filename at the WASM boundary.

The patch excludes only this method from the generic binding and emits an
Embind lambda accepting `const std::string&`, then calls
`self.Write(filename.c_str())`. All other OCCT bindings are left unchanged.

## Build

The workflow `.github/workflows/occt-step-adapter.yml` builds the upstream
v1.1.1 source in its own Docker/Emscripten environment and uploads the two
generated files as a GitHub Actions artifact:

- `opencascade.wasm.js`
- `opencascade.wasm.wasm`

Run it manually from GitHub Actions: **OCCT STEP filename adapter → Run workflow**.
The build is intentionally isolated and may take a long time; no local SDK or
Docker installation is required on the user's PC, but the repository's GitHub
Actions minutes are used.

## Important

This is a candidate fix, not yet a verified export. After the build completes,
the generated pair must be loaded by `cad-kernel-lab.html` and tested for:
1. `Transfer` returns success.
2. `Write('stela-test.step')` reports success.
3. `/stela-test.step` exists in OCCT's virtual FS and has non-zero size.
4. The downloaded STEP opens in a CAD viewer.

Do not switch the CAD Lab to this build until those checks pass.
