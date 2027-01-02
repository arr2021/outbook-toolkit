# syntax=docker/dockerfile:1
# Toolchain to build the documentation PDF. The repository is mounted at /repo
# at run time, so the image only changes when the dependencies do.

FROM scratch AS florilegium
ARG FLORILEGIUM_REF=main
ADD https://github.com/kevinraymond/florilegium.git#${FLORILEGIUM_REF} /

# Only figcraft-cli is taken out of the FigCraft package: the rest of it is the
# desktop app and its graphics libraries. ArtCraft publishes amd64 only; other
# architectures get an image without it, and a PDF without component designs.
FROM debian:trixie-slim AS figcraft
ARG FIGCRAFT_VERSION=
COPY artcraft.gpg /etc/apt/keyrings/artcraft.gpg
RUN mkdir -p /out \
  && if [ "$(dpkg --print-architecture)" = amd64 ]; then \
    apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates \
    && echo 'deb [signed-by=/etc/apt/keyrings/artcraft.gpg] https://getartcraft.com/apt stable main' \
      > /etc/apt/sources.list.d/artcraft.list \
    && apt-get update \
    && cd /tmp \
    && apt-get download "figcraft${FIGCRAFT_VERSION:+=$FIGCRAFT_VERSION}" \
    && dpkg-deb -x figcraft_*.deb root \
    && cp root/usr/bin/figcraft-cli /out/ \
    && cp -r root/usr/share/doc/figcraft /out/licenses; \
  fi

FROM debian:trixie-slim
RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    git \
    lmodern \
    pandoc \
    python3 \
    texlive-lang-spanish \
    texlive-latex-recommended \
    texlive-luatex \
    texlive-pictures \
  && rm -rf /var/lib/apt/lists/*

COPY --from=florilegium /florilegium*.lua /florilegium.sty /config-tagging.lua* /opt/florilegium/
COPY --from=figcraft /out/ /opt/figcraft/

# The container runs as the host user, who has no home: keep the LuaTeX font
# cache in a world-writable directory and build it once, here.
ENV HOME=/tmp TEXMFVAR=/opt/texmf-var PATH="/opt/figcraft:${PATH}"
RUN mkdir -p "$TEXMFVAR" && luaotfload-tool --update && chmod -R a+rwX "$TEXMFVAR"

WORKDIR /repo
ENTRYPOINT ["python3", "scripts/docs/build-pdf.py", "--florilegium", "/opt/florilegium"]
