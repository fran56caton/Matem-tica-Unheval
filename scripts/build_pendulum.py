"""Build the C++ pendulum into a standalone WebAssembly asset using Zig 0.15.2."""

import argparse
from pathlib import Path
import subprocess
import tempfile


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "native" / "pendulum.cpp"
OUTPUT = ROOT / "public" / "laboratorios-assets" / "pendulum.wasm"
EXPORTS = (
    "reset", "step", "angle", "elapsed", "kinetic", "potential", "small_angle_period", "period",
)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--zig", default="zig", help="Path to the Zig executable")
    parser.add_argument("--check", action="store_true", help="Compare with the committed binary")
    options = parser.parse_args()

    with tempfile.TemporaryDirectory() as directory:
        binary = Path(directory) / OUTPUT.name
        command = [
            options.zig, "c++", "-target", "wasm32-freestanding", "-std=c++20",
            "-O2", "-nostdlib", "-fno-exceptions", "-fno-rtti", "-ffp-contract=off",
            "-Wl,--no-entry", "-Wl,--strip-all",
            *(f"-Wl,--export=pendulum_{name}" for name in EXPORTS),
            str(SOURCE), "-o", str(binary),
        ]
        subprocess.run(command, check=True, cwd=ROOT)
        result = binary.read_bytes()

    if options.check:
        if not OUTPUT.exists() or OUTPUT.read_bytes() != result:
            raise SystemExit("The committed WebAssembly asset must be rebuilt.")
        print("WebAssembly asset verified.")
    else:
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_bytes(result)
        print(f"{OUTPUT.relative_to(ROOT)} ({len(result)} bytes)")


if __name__ == "__main__":
    main()
