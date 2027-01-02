#!/usr/bin/env python3
"""Build a PDF with the package READMEs of this repository, typeset with florilegium.

Pipeline:
  1. Concatenate the root README, the design-system README and every
     pkg/**/README.md (agent skill templates and node_modules excluded) into one Markdown file.
  2. Convert it to LaTeX with pandoc (report class, table of contents).
  3. Load the florilegium package (https://github.com/kevinraymond/florilegium)
     for the floral margins, and patch the pandoc preamble so it compiles with
     LuaLaTeX on a minimal TeX Live install (no fontspec, babel or selnolig).
  4. Compile with LuaLaTeX, two passes.

The title page records the generation date and the last commit. Components with
a page of the same name in the FigCraft design file get it in their chapter,
all at one scale, on A4 pages (landscape ones for the large designs).

Requirements:
  - python3 3.8+
  - pandoc
  - lualatex (TeX Live)
  - git, for the commit reference and to clone florilegium without --florilegium
  - figcraft-cli, optional: without it the component designs are left out

Usage:
  python3 scripts/docs/build-pdf.py
  python3 scripts/docs/build-pdf.py --florilegium /path/to/florilegium
  python3 scripts/docs/build-pdf.py --out /tmp/outbook-toolkit-docs.pdf

The default output is build/pdf/outbook-toolkit-docs.pdf (git-ignored).
"""

import argparse
import datetime
import glob
import json
import os
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import zlib

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
FLORILEGIUM_URL = "https://github.com/kevinraymond/florilegium"
DEFAULT_OUT = os.path.join(REPO, "build", "pdf", "outbook-toolkit-docs.pdf")
DESIGN_FILE = os.path.join(REPO, "design-system", "outbook-ds.figcraft")

# Page layout, metric only. The wider left and bottom margins leave room for the
# florilegium borders.
PAPER_MM = (210, 297)  # A4
MARGINS = "top=2.5cm,right=2.5cm,left=3.5cm,bottom=3.5cm"
PORTRAIT_MM = (150, 222)  # usable width and height for a design, under its heading
LANDSCAPE_MM = (237, 125)  # leaves room for the section and layer headings
# Every design is drawn at this one scale, so their sizes can be compared.
MM_PER_DESIGN_PX = 0.17
RENDER_SCALE = 0.25

# Character replacements: the default Latin Modern fonts have no glyph for these.
GLYPH_REPLACEMENTS = {
    "\u2190": r"$\leftarrow$",
    "\u2192": r"$\rightarrow$",
    "\u2265": r"$\geq$",
    "\u2264": r"$\leq$",
    "\u2011": "-",
    "\u2013": "--",
    "\u2014": "---",
    "\u2026": r"\ldots{}",
}


def log(msg):
    print(f"[build_pdf] {msg}", flush=True)


def die(msg):
    print(f"[build_pdf] error: {msg}", file=sys.stderr)
    sys.exit(1)


def require(tool):
    if shutil.which(tool) is None:
        die(f"'{tool}' not found in PATH")


def source_files():
    """Root README, design-system README, then every package README."""
    files = [
        os.path.join(REPO, "README.md"),
        os.path.join(REPO, "design-system", "README.md"),
    ]
    found = sorted(glob.glob(os.path.join(REPO, "pkg", "**", "README.md"), recursive=True))
    excluded = {"_skill", "node_modules"}
    files += [p for p in found if excluded.isdisjoint(os.path.relpath(p, REPO).split(os.sep))]
    return files


def shift_headings(text, levels=1):
    """Push Markdown headings down by `levels`, ignoring fenced code blocks."""
    out, in_fence = [], False
    for line in text.splitlines():
        if re.match(r"^\s*(```|~~~)", line):
            in_fence = not in_fence
        elif not in_fence and re.match(r"^#{1,5}\s", line):
            line = "#" * levels + line
        out.append(line)
    return "\n".join(out) + "\n"


def git(*args):
    """Output of a git command on the repository, or None if it can't be read."""
    if shutil.which("git") is None:
        return None
    # The mounted repository may belong to another user inside a container.
    result = subprocess.run(
        ["git", "-c", f"safe.directory={REPO}", "-C", REPO, *args],
        capture_output=True, text=True,
    )
    return result.stdout.strip() if result.returncode == 0 else None


def reference():
    """Generation date and last commit, to tell which state the PDF documents."""
    lines = [f"Generado el {datetime.date.today().isoformat()}"]
    commit = git("log", "-1", "--format=%h del %cs")
    if commit is None:
        log("warning: last commit not available")
        lines.append("Último commit: no disponible")
    else:
        dirty = ", con cambios sin commit" if git("status", "--porcelain") else ""
        lines.append(f"Último commit: {commit}{dirty}")
    return lines


def read_png(path):
    """Rows of pixels of an 8-bit, non-interlaced RGB(A) PNG, and bytes per pixel."""
    with open(path, "rb") as fh:
        data = fh.read()
    pos, idat = 8, b""
    while pos < len(data):
        length, kind = struct.unpack(">I4s", data[pos:pos + 8])
        chunk = data[pos + 8:pos + 8 + length]
        pos += length + 12
        if kind == b"IHDR":
            width, height, depth, color, _, _, interlace = struct.unpack(">IIBBBBB", chunk)
            if depth != 8 or color not in (2, 6) or interlace:
                die(f"unsupported PNG format: {path}")
            bpp = 3 if color == 2 else 4
        elif kind == b"IDAT":
            idat += chunk
    raw, stride = zlib.decompress(idat), width * bpp
    rows, previous = [], bytes(stride)
    for y in range(height):
        start = y * (stride + 1)
        kind, row = raw[start], bytearray(raw[start + 1:start + 1 + stride])
        for x in range(stride):
            left = row[x - bpp] if x >= bpp else 0
            up = previous[x]
            if kind == 1:
                row[x] = (row[x] + left) & 255
            elif kind == 2:
                row[x] = (row[x] + up) & 255
            elif kind == 3:
                row[x] = (row[x] + (left + up) // 2) & 255
            elif kind == 4:
                corner = previous[x - bpp] if x >= bpp else 0
                guess = left + up - corner
                nearest = min((left, up, corner), key=lambda v: abs(guess - v))
                row[x] = (row[x] + nearest) & 255
        rows.append(bytes(row))
        previous = row
    return rows, bpp


def blank_runs(lines, bpp, margin=3):
    """Runs (start, end) of lines of a single color, ignoring the outer `margin`
    pixels, where component sets have their dashed border."""
    runs, start = [], None
    for i, line in enumerate(lines[margin:-margin], margin):
        inner = line[margin * bpp:-margin * bpp]
        if inner == inner[:bpp] * (len(inner) // bpp):
            start = i if start is None else start
        elif start is not None:
            runs.append((start, i))
            start = None
    return runs


def empty_space(path, scale):
    """Where a rendered design can be cut: (columns, rows) runs in design pixels."""
    rows, bpp = read_png(path)
    width = len(rows[0]) // bpp
    columns = [b"".join(r[x * bpp:(x + 1) * bpp] for r in rows) for x in range(width)]
    return tuple(
        [(a / scale, b / scale) for a, b in blank_runs(lines, bpp)]
        for lines in (columns, rows)
    )


def split(length, capacity, blanks):
    """Cut 0..length into pieces up to `capacity`, through empty space if possible:
    the widest run in the farther half of each piece, so variants stay whole."""
    cuts = [0]
    while length - cuts[-1] > capacity:
        start, limit = cuts[-1], cuts[-1] + capacity
        far = [
            (b - a, (a + b) / 2) for a, b in blanks
            if start + capacity / 2 < (a + b) / 2 <= limit
        ]
        cuts.append(max(far)[1] if far else limit)
    cuts.append(length)
    return list(zip(cuts, cuts[1:]))


def pdf_size(path):
    """Page size of an exported layer: one PDF unit per design pixel."""
    with open(path, "rb") as fh:
        box = re.search(rb"/MediaBox\s*\[\s*0 0 ([\d.]+) ([\d.]+)", fh.read())
    if box is None:
        die(f"no page size found in {path}")
    return float(box[1]), float(box[2])


def export_page(page, out, extension, *options):
    """Export the top-level layers of a design page; returns the files written."""
    written = subprocess.run(
        ["figcraft-cli", "--no-system-fonts", "export", DESIGN_FILE,
         "--page", page, "--format", extension, "--out", out, *options],
        check=True, capture_output=True, text=True,
    ).stdout.splitlines()
    return [p for p in written if p.endswith("." + extension)]


def export_designs(workdir):
    """Export to PDF the FigCraft pages named after a web component.

    Returns {component: [(layer name, file relative to workdir, width, height,
    empty space as (column runs, row runs))]}.
    """
    if shutil.which("figcraft-cli") is None:
        log("figcraft-cli not found: component designs left out")
        return {}
    info = subprocess.run(
        ["figcraft-cli", "info", DESIGN_FILE], check=True, capture_output=True, text=True,
    ).stdout
    designs = {}
    for name in re.findall(r'^page \d+ "([\w-]+)":', info, flags=re.M):
        if not os.path.exists(os.path.join(REPO, "pkg", "web-components", name, "README.md")):
            continue
        out = os.path.join(workdir, "design", name)
        os.makedirs(out)
        exported = export_page(name, out, "pdf")
        layers = []
        # Small renders, only to find where the large layers can be cut.
        renders = {
            os.path.splitext(os.path.basename(p))[0]: p
            for p in export_page(name, out + "-png", "png", "--scale", str(RENDER_SCALE))
        }
        for i, f in enumerate(exported):
            # LaTeX is picky about file names, so drop the layer name from them.
            rel = f"design/{name}/{i}.pdf"
            layer = os.path.splitext(os.path.basename(f))[0]
            os.rename(f, os.path.join(workdir, rel))
            size = pdf_size(os.path.join(workdir, rel))
            oversized = any(
                side * MM_PER_DESIGN_PX > limit for side, limit in zip(size, LANDSCAPE_MM)
            )
            blanks = empty_space(renders[layer], RENDER_SCALE) if oversized else ([], [])
            layers.append((layer, rel, *size, blanks))
        designs[name] = layers
    log(f"designs: {len(designs)} components")
    return designs


def latex(code):
    return f"\n```{{=latex}}\n{code}\n```\n"


def design_markdown(layers):
    """Markdown of a "Diseño" section.

    A layer too large for a portrait page goes on landscape pages, and is cut in
    pieces when it does not fit there either: designs are never resized.
    """
    parts, landscape = [], False
    for i, (layer, image, width, height, (xs, ys)) in enumerate(layers):
        wide = (width * MM_PER_DESIGN_PX > PORTRAIT_MM[0]
                or height * MM_PER_DESIGN_PX > PORTRAIT_MM[1])
        if wide != landscape:
            landscape = wide
            parts.append(latex("\\outbooklandscape" if wide else "\\outbookportrait"))
        if i == 0:
            parts.append("\n## Diseño\n")
        area = LANDSCAPE_MM if landscape else PORTRAIT_MM
        tiles = [
            (left, top, right, bottom)
            for top, bottom in split(height, area[1] / MM_PER_DESIGN_PX, ys)
            for left, right in split(width, area[0] / MM_PER_DESIGN_PX, xs)
        ]
        for n, (left, top, right, bottom) in enumerate(tiles, 1):
            piece = f" (parte {n} de {len(tiles)})" if len(tiles) > 1 else ""
            # A heading (unlike bold text) stays on the same page as its image.
            parts.append(f"\n#### {layer}{piece}\n")
            parts.append(latex(
                "\\noindent\\includegraphics["
                f"width={(right - left) * MM_PER_DESIGN_PX:.2f}mm,"
                f"height={(bottom - top) * MM_PER_DESIGN_PX:.2f}mm,"
                f"trim={left:.2f} {height - bottom:.2f} {width - right:.2f} {top:.2f},"
                f"clip]{{{image}}}\\par"
            ))
    if landscape:
        parts.append(latex("\\outbookportrait"))
    return parts


def build_markdown(path, designs):
    metadata = {
        "title": "outbook-toolkit",
        "subtitle": "Documentación de paquetes y componentes",
        "date": " · ".join(reference()),
        "lang": "es",
    }
    # JSON strings are valid YAML scalars.
    front = "".join(f"{k}: {json.dumps(v, ensure_ascii=False)}\n" for k, v in metadata.items())
    parts = [f"---\n{front}---\n"]
    files = source_files()
    for abs_path in files:
        rel = os.path.relpath(abs_path, REPO)
        with open(abs_path, encoding="utf-8") as fh:
            body = fh.read()
        body = re.sub(r"^---\n.*?\n---\n", "", body, flags=re.S)  # drop front matter
        parts.append(f"\n\n# `{rel}`\n\n" + shift_headings(body, 1))
        folder = os.path.dirname(rel).split(os.sep)
        if folder[:2] == ["pkg", "web-components"] and folder[-1] in designs:
            parts += design_markdown(designs[folder[-1]])
    with open(path, "w", encoding="utf-8") as fh:
        fh.write("\n".join(parts))
    log(f"markdown: {len(files)} files")


def run_pandoc(md_path, tex_path):
    cmd = [
        "pandoc", md_path,
        "-f", "gfm+raw_attribute", "-t", "latex", "--standalone", "--toc",
        "--top-level-division=chapter",
        "-V", "documentclass=report",
        "-V", "fontsize=10pt",
        "-V", "papersize=a4",
        "-V", f"geometry:{MARGINS}",
        "-V", "linkcolor=blue",
        "-o", tex_path,
    ]
    subprocess.run(cmd, check=True, cwd=os.path.dirname(md_path))


def patch_tex(tex_path):
    with open(tex_path, encoding="utf-8") as fh:
        tex = fh.read()

    # 1. Load florilegium right after the document class.
    tex, n = re.subn(
        r"(\\documentclass\[[^\]]*\]\{report\})",
        r"\1\n\\usepackage[grown,sections]{florilegium}",
        tex, count=1,
    )
    if n != 1:
        die("could not find \\documentclass line in pandoc output")

    # Real landscape pages (not rotated ones), so the borders follow the page.
    portrait_w, portrait_h = PAPER_MM

    def page(width, height):
        return (
            f"\\pagewidth={width}mm \\pageheight={height}mm "
            f"\\paperwidth={width}mm \\paperheight={height}mm "
        )

    # \newgeometry and \restoregeometry reset the paper size: set it after them.
    preamble = (
        "\\usepackage{graphicx}\n"
        "\\newcommand{\\outbooklandscape}{\\clearpage"
        f"\\newgeometry{{layoutwidth={portrait_h}mm,layoutheight={portrait_w}mm,{MARGINS}}}"
        + page(portrait_h, portrait_w) + "}\n"
        "\\newcommand{\\outbookportrait}{\\clearpage\\restoregeometry"
        + page(portrait_w, portrait_h) + "}\n"
    )
    tex = tex.replace("\\begin{document}", preamble + "\\begin{document}", 1)

    # 2. No fontspec / unicode-math (fails on a minimal TeX Live).
    tex = tex.replace(
        "  \\usepackage{unicode-math} % this also loads fontspec\n"
        "  \\defaultfontfeatures{Scale=MatchLowercase}\n"
        "  \\defaultfontfeatures[\\rmfamily]{Ligatures=TeX,Scale=1}\n",
        "",
    )

    # 3. No babel: its luatex support needs luatexbase.sty, missing here.
    tex = tex.replace(
        "\\ifLuaTeX\n\\usepackage[bidi=basic]{babel}\n\\else\n"
        "\\usepackage[bidi=default]{babel}\n\\fi\n"
        "\\babelprovide[main,import]{spanish}\n",
        "",
    )
    tex = tex.replace(
        "\\let\\LanguageShortHands\\languageshorthands\n"
        "\\def\\languageshorthands#1{}\n",
        "",
    )

    # 4. No selnolig (not installed on a minimal TeX Live).
    tex = tex.replace("\\ifLuaTeX\n  \\usepackage{selnolig}  % disable illegal ligatures\n\\fi\n", "")

    # 5. Replace glyphs missing from the default fonts.
    for char, repl in GLYPH_REPLACEMENTS.items():
        tex = tex.replace(char, repl)

    with open(tex_path, "w", encoding="utf-8") as fh:
        fh.write(tex)
    log("tex patched for florilegium + LuaLaTeX")


def compile_pdf(workdir, tex_name, pdf_name):
    for i in (1, 2):  # two passes for the table of contents and references
        result = subprocess.run(
            ["lualatex", "-interaction=nonstopmode", tex_name],
            cwd=workdir, capture_output=True, text=True,
        )
        log(f"lualatex pass {i}: exit {result.returncode}")
    pdf_path = os.path.join(workdir, pdf_name)
    if not os.path.exists(pdf_path):
        log_path = os.path.join(workdir, os.path.splitext(tex_name)[0] + ".log")
        tail = ""
        if os.path.exists(log_path):
            with open(log_path, encoding="utf-8", errors="replace") as fh:
                tail = "".join(fh.readlines()[-30:])
        die(f"no PDF produced. Last lines of the TeX log:\n{tail}")
    return pdf_path


def copy_florilegium(src_dir, workdir):
    patterns = ["florilegium*.lua", "config-tagging.lua", "florilegium.sty"]
    copied = 0
    for pattern in patterns:
        for f in glob.glob(os.path.join(src_dir, pattern)):
            shutil.copy(f, workdir)
            copied += 1
    if not os.path.exists(os.path.join(workdir, "florilegium.sty")):
        die(f"florilegium.sty not found in {src_dir}")
    log(f"florilegium: {copied} files from {src_dir}")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--florilegium", help="directory with the florilegium sources (cloned if omitted)")
    parser.add_argument("--out", default=DEFAULT_OUT, help=f"output PDF (default: {DEFAULT_OUT})")
    args = parser.parse_args()

    for tool in ("pandoc", "lualatex"):
        require(tool)

    with tempfile.TemporaryDirectory(prefix="outbook-pdf-") as workdir:
        flor_dir = args.florilegium
        if flor_dir is None:
            require("git")
            flor_dir = os.path.join(workdir, "florilegium-src")
            log(f"cloning {FLORILEGIUM_URL}")
            subprocess.run(["git", "clone", "--depth", "1", FLORILEGIUM_URL, flor_dir], check=True)
        copy_florilegium(flor_dir, workdir)

        md_path = os.path.join(workdir, "outbook.md")
        tex_name = "outbook.tex"
        tex_path = os.path.join(workdir, tex_name)
        build_markdown(md_path, export_designs(workdir))
        run_pandoc(md_path, tex_path)
        patch_tex(tex_path)
        pdf_path = compile_pdf(workdir, tex_name, "outbook.pdf")

        os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
        shutil.copy(pdf_path, args.out)
    log(f"done: {args.out}")


if __name__ == "__main__":
    main()
