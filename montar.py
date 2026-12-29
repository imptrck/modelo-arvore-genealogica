"""Junta o site em site/index.html. Uso: python montar.py
Edite dados/ (pessoas, mapa, papéis) e fotos/. O visual fica em visual/. Nunca edite site/ à mão."""
import json, pathlib, re, shutil, sys
A = pathlib.Path(__file__).resolve().parent; S = A / "site"
le = lambda n: (A / n).read_text(encoding="utf-8").rstrip("\n")
pessoas, mapa, papeis = le("dados/pessoas.js"), le("dados/mapa-da-familia.js"), le("dados/papeis.js")
# Travas: gente viva sem dados na ficha, e nenhum número de documento, telefone ou e-mail.
for v in re.search(r"vivos: '([^']*)'", pessoas).group(1).split():
    f = re.search(rf"'{re.escape(v)}': ?\{{(.*?)\}}", pessoas, re.S)
    if f and re.search(r"\b(n|c|m|t|v|k|p|fs|foto): ?['\[]", f.group(1)): sys.exit(f"PAREI: {v} está vivo e tem dados na ficha. Deixe só o nome curto (s).")
for nome, t in (("pessoas", pessoas), ("mapa", mapa), ("papeis", papeis)):
    for r in (r"\d{3}\.\d{3}\.\d{3}-\d{2}", r"\(\d{2}\) ?9?\d{4}-?\d{4}", r"[\w.]+@[\w-]+\.\w+"):
        if m := re.search(r, t): sys.exit(f"PAREI: parece documento, telefone ou e-mail em {nome}: {m.group()}")
rostos = sorted(p.stem for p in (A / "fotos").glob("*.webp") if not p.stem.startswith(("papel-", "casal-", "retrato-")))
marca = "const foto=()=>'';/*FOTO*/"; js = le("visual/codigo.js"); assert marca in js
js = js.replace(marca, "const ROSTO=" + json.dumps(rostos) + ";const foto=(n,t,w)=>w?(ROSTO.includes(n)?`<img src=\"fotos/${e(n)}.webp\" width=\"${w}\" height=\"${w}\" alt=\"\">`:''):`<figure><img src=\"fotos/${e(n)}.webp\" alt=\"${e(t)}\"><figcaption>${e(t)}</figcaption></figure>`;")
titulo = re.search(r"titulo: '([^']*)'", pessoas).group(1)
html = f'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<title>{titulo}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<style>
{le("visual/estilo.css")}
</style></head><body>
{le("visual/corpo.html")}
<script>
{pessoas}
{mapa}
{papeis}
</script>
<script>{js}</script>
<script>{le("visual/mapa.js")}</script>
<script>{{
{le("visual/mural.js")}
}}</script></body></html>
'''
shutil.rmtree(S, ignore_errors=True); S.mkdir(); shutil.copytree(A / "fontes", S / "fontes"); shutil.copytree(A / "fotos", S / "fotos")
(S / "index.html").write_text(html, encoding="utf-8", newline="\n")
print("pronto: abra site/index.html.", len(rostos), "retratos")
