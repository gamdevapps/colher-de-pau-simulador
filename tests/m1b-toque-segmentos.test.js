// M1b · alvo de toque dos segmentos da barra de etapas (celular): ≥44px sem crescer a barra.
const css = __STATIC_HTML.match(/<style>([\s\S]*?)<\/style>/)[1];
test("M1b.1 segmento tem min-height de 44px", () => {
  const seg = css.match(/\.seg\s*\{[^}]*\}/)[0];
  ok(+seg.match(/min-height:\s*(\d+)px/)[1] >= 44, "min-height do .seg menor que 44px");
});
test("M1b.2 a altura extra é compensada por margem negativa (barra não cresce)", () => {
  const seg = css.match(/\.seg\s*\{[^}]*\}/)[0];
  const mh = +seg.match(/min-height:\s*(\d+)px/)[1];
  const m = +seg.match(/margin-block:\s*-(\d+)px/)[1];
  ok(mh - 2 * m <= 32, "altura efetiva na linha " + (mh - 2 * m) + "px");
});
