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
awk '/<script>/{f=1;next} /<\/script>/{f=0} f' "$ROOT/index.html" > "$TMP/app.js"
[ -s "$TMP/app.js" ] || { echo "não achei o <script> do index.html"; exit 2; }
FILES=${*:-$(ls "$ROOT"/tests/*.test.js)}
STATUS=0
for f in $FILES; do
  echo "== $(basename "$f")"
  {
    printf 'globalThis.__STATIC_HTML = readFile(%s).split("<script>")[0];\n' "\"$ROOT/index.html\""
    cat "$ROOT/tests/jsc/dom-stub.js" "$TMP/app.js" "$ROOT/tests/jsc/lib.js" "$f"
    printf '\n__summary();\n'
  } > "$TMP/bundle.js"
  OUT=$("$JSC" "$TMP/bundle.js" 2>&1)
  echo "$OUT"
  echo "$OUT" | grep -q "^RESULTADO: OK" || STATUS=1
done
exit $STATUS
