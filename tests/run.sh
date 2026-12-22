#!/bin/sh
# Roda os testes do simulador no JavaScriptCore do macOS (não precisa de Node).
# Uso: sh tests/run.sh [arquivo.test.js ...]   (sem argumentos, roda tests/*.test.js)
# Saída 0 = tudo passou; 1 = alguma falha.
set -u
ROOT=$(cd "$(dirname "$0")/.." && pwd)
JSC=${JSC:-/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc}
[ -x "$JSC" ] || { echo "jsc não encontrado em $JSC"; exit 2; }
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
# Cada página = nucleo.js (cálculo, compartilhado) + o <script> inline dela.
# completo.html (todas as etapas numa página) é a base dos testes antigos; index.html (conversa) dos conversa-*.test.js.
extrai() { { cat "$ROOT/nucleo.js"; awk '/<script>/{f=1;next} /<\/script>/{f=0} f' "$ROOT/$1"; } > "$TMP/$2"; [ -s "$TMP/$2" ] || { echo "não achei o <script> de $1"; exit 2; }; }
extrai completo.html app.js
extrai index.html conversa.js
# Arquivos como argumentos posicionais: funciona com espaço no caminho.
[ $# -gt 0 ] || set -- "$ROOT"/tests/*.test.js
STATUS=0
RAN=0
for f in "$@"; do
  [ -f "$f" ] || { echo "arquivo de teste não encontrado: $f"; STATUS=1; continue; }
  RAN=$((RAN + 1))
  echo "== $(basename "$f")"
  case "$(basename "$f")" in conversa-*) PAGINA=index.html; JS=conversa.js ;; *) PAGINA=completo.html; JS=app.js ;; esac
  {
    printf 'globalThis.__STATIC_HTML = readFile(%s).split("<script>")[0];\n' "\"$ROOT/$PAGINA\""
    printf 'globalThis.__APP_SOURCE = readFile(%s);\n' "\"$TMP/$JS\""
    printf 'globalThis.__INDEX_HTML = readFile(%s);\n' "\"$ROOT/index.html\""
    printf 'globalThis.__COMPLETO_HTML = readFile(%s);\n' "\"$ROOT/completo.html\""
    printf 'globalThis.__NUCLEO_JS = readFile(%s);\n' "\"$ROOT/nucleo.js\""
    cat "$ROOT/tests/jsc/dom-stub.js" "$TMP/$JS" "$ROOT/tests/jsc/lib.js" "$f"
    printf '\n__summary();\n'
  } > "$TMP/bundle.js"
  OUT=$("$JSC" "$TMP/bundle.js" 2>&1)
  echo "$OUT"
  echo "$OUT" | grep -q "^RESULTADO: OK" || STATUS=1
  # Arquivo que não rodou nenhum teste não conta como verde.
  if echo "$OUT" | grep -q "^RESULTADO: OK (0 ok"; then echo "nenhum teste rodou em $(basename "$f")"; STATUS=1; fi
done
[ "$RAN" -gt 0 ] || { echo "nenhum arquivo de teste rodou"; STATUS=1; }
exit $STATUS
