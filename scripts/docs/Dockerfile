# syntax=docker/dockerfile:1
# Toolchain to build the documentation PDF. The repository is mounted at /repo
# at run time, so the image only changes when the dependencies do.

FROM scratch AS florilegium
ARG FLORILEGIUM_REF=main
ADD https://github.com/kevinraymond/florilegium.git#${FLORILEGIUM_REF} /

FROM ubuntu:24.04
RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    lmodern \
    pandoc \
    python3 \
    texlive-lang-spanish \
    texlive-latex-recommended \
    texlive-luatex \
    texlive-pictures \
  && rm -rf /var/lib/apt/lists/*

COPY --from=florilegium /florilegium*.lua /florilegium.sty /config-tagging.lua* /opt/florilegium/

# The container runs as the host user, who has no home: keep the LuaTeX font
# cache in a world-writable directory and build it once, here.
ENV HOME=/tmp TEXMFVAR=/opt/texmf-var
RUN mkdir -p "$TEXMFVAR" && luaotfload-tool --update && chmod -R a+rwX "$TEXMFVAR"

WORKDIR /repo
ENTRYPOINT ["python3", "scripts/docs/build-pdf.py", "--florilegium", "/opt/florilegium"]
