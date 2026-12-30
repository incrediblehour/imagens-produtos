/* Simulador de medicao Reflo (pagina /simulador-paquimetro). Gerado a partir do artifact do simulador. */
(function(){
if(location.pathname.replace(/\/$/,'')!=='/simulador-paquimetro')return;
var CSS="#rfsim{color-scheme:light;\n --bg:#eef1f4;--card:#ffffff;--ink:#1b1f24;--mut:#59616c;--line:#dde2e8;--soft:#f5f7f9;\n --gr:#1f2328;--gr2:#2b3037;--red:#c62828;--red-d:#a51f1f;--red-s:#fdeeee;\n --ok:#1b7a37;--okb:#e7f4eb;--r:14px;--sh:0 1px 2px rgba(16,24,40,.06),0 4px 14px rgba(16,24,40,.06)}#rfsim *{box-sizing:border-box;min-width:0}#rfsim{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;overflow-x:clip;-webkit-font-smoothing:antialiased}#rfsim h1,#rfsim h2,#rfsim h3{line-height:1.15;margin:0;letter-spacing:-.01em}#rfsim button,#rfsim input{font:inherit}#rfsim button{cursor:pointer}#rfsim :focus-visible{outline:3px solid var(--red);outline-offset:2px;border-radius:8px}#rfsim .wrap{max-width:1320px;margin:0 auto;padding:0 20px}@media (prefers-reduced-motion:reduce){#rfsim *,#rfsim *::before,#rfsim *::after{animation:none!important;transition:none!important}}#rfsim .top{background:var(--gr);color:#fff;border-bottom:3px solid var(--red)}#rfsim .top .wrap{padding-top:26px;padding-bottom:22px;display:flex;flex-wrap:wrap;gap:12px 32px;align-items:flex-end;justify-content:space-between}#rfsim .eyebrow{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#ff8a80;margin-bottom:6px}#rfsim .top h1{font-size:clamp(26px,3.6vw,38px);font-weight:800}#rfsim .top p{margin:6px 0 0;max-width:60ch;color:#c9ced5;font-size:15.5px}#rfsim .picker{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:-1px 0 0;padding:18px 0 4px}@media(max-width:860px){#rfsim .picker{grid-template-columns:repeat(2,minmax(0,1fr))}}#rfsim .tab{display:flex;gap:12px;align-items:center;text-align:left;min-height:64px;padding:10px 14px;border:1.5px solid var(--line);border-radius:var(--r);background:var(--card);color:var(--ink);box-shadow:var(--sh);transition:border-color .18s,background .18s,transform .18s}#rfsim .tab:hover{border-color:var(--red);transform:translateY(-1px)}#rfsim .tab:hover svg{color:var(--red)}#rfsim .tab svg{flex:none;width:40px;height:40px;color:var(--mut)}#rfsim .tab b{display:block;font-size:15px;font-weight:650;line-height:1.2}#rfsim .tab small{display:block;font-size:12.5px;color:var(--mut);margin-top:2px}#rfsim .tab[aria-selected=true]{border-color:var(--red);background:var(--red-s)}#rfsim .tab[aria-selected=true] svg{color:var(--red)}#rfsim .layout{display:grid;gap:16px;margin:14px 0 24px}#rfsim .below{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:16px;align-items:start}@media(max-width:900px){#rfsim .below{grid-template-columns:minmax(0,1fr)}}#rfsim .step{display:flex;align-items:center;gap:10px;margin:0 0 10px;font-size:15px;font-weight:700}#rfsim .step i{font-style:normal;width:26px;height:26px;border-radius:50%;background:var(--red);color:#fff;display:grid;place-items:center;font-size:13px;flex:none}#rfsim .step small{font-weight:500;color:var(--mut);font-size:13.5px}@media(max-width:620px){#rfsim .step{flex-wrap:wrap;row-gap:2px}#rfsim .step small{flex-basis:100%;padding-left:36px}}#rfsim .modebig{display:inline-flex;background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:4px;gap:4px}#rfsim .modebig button{min-height:44px;padding:8px 18px;border:0;border-radius:9px;background:transparent;font-weight:650;color:var(--ink);font-size:15px}#rfsim .modebig button[aria-pressed=true]{background:var(--red);color:#fff}#rfsim .stagewrap{position:relative}#rfsim .drag{position:absolute;right:14px;top:14px;display:flex;align-items:center;gap:6px;background:var(--gr);color:#fff;font-size:13px;font-weight:600;padding:6px 10px;border-radius:999px;pointer-events:none;transition:opacity .4s}#rfsim .drag.off{opacity:0}#rfsim .stage{position:relative}#rfsim .pbox{position:absolute;right:12px;bottom:12px;width:min(46%,520px);background:#fff;border:2px solid var(--gr);border-radius:10px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.15)}#rfsim .pbox span{display:block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;background:var(--gr);color:#fff;padding:3px 8px}#rfsim .pbox svg{display:block;width:100%;height:auto}@media(max-width:620px){#rfsim .pbox{position:static;width:100%;margin-top:8px}}#rfsim .step1{display:flex;align-items:center;justify-content:space-between;gap:10px 16px;flex-wrap:wrap;margin:0 0 10px}#rfsim .live{display:flex;align-items:baseline;gap:10px;background:var(--gr);color:#fff;border-radius:12px;padding:6px 14px;box-shadow:0 4px 14px rgba(0,0,0,.14)}#rfsim .live small{display:block;font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#ff8a80}#rfsim .live b{font:600 clamp(20px,3vw,30px)/1.1 'IBM Plex Mono',monospace}@media(max-width:620px){#rfsim .live{width:100%;justify-content:space-between}#rfsim .drag{display:none}}#rfsim .zbig{display:grid;grid-template-columns:minmax(0,1fr);gap:0}#rfsim .card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--sh)}#rfsim .side{display:grid;gap:16px}#rfsim .bench{padding:14px}#rfsim .bar{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;padding:2px 2px 12px;border-bottom:1px solid var(--line);margin-bottom:12px}#rfsim .grp{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#rfsim .lbl{font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}#rfsim .seg{display:inline-flex;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:3px;gap:2px;flex-wrap:wrap}#rfsim .seg button{min-height:38px;padding:6px 13px;border:0;border-radius:8px;background:transparent;color:var(--ink);font-weight:550;font-size:14.5px;transition:background .15s,color .15s}#rfsim .seg button:hover{background:#e7ebef}#rfsim .seg button[aria-pressed=true]{background:var(--gr);color:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2)}#rfsim .stage{border-radius:12px;background:#fbfcfd;background-image:linear-gradient(#e9edf1 1px,transparent 1px),linear-gradient(90deg,#e9edf1 1px,transparent 1px);background-size:24px 24px;border:1px solid var(--line);padding:10px}#rfsim .stage svg{display:block;width:100%;height:auto;touch-action:none;user-select:none;-webkit-user-select:none;cursor:ew-resize}#rfsim #svg{max-height:300px}#rfsim .zoom{margin-top:0;background:#fff;border:2px solid var(--red);border-radius:12px;overflow:hidden;position:relative}#rfsim .zlab{display:flex;align-items:center;gap:8px;margin:14px 2px 6px;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--red)}#rfsim .zlab::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--red)}#rfsim .zoom span{display:none;position:absolute;left:10px;top:8px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:var(--red);padding:3px 8px;border-radius:6px;pointer-events:none}#rfsim #zm{max-height:380px;display:block;margin:0 auto}#rfsim .hint{font-size:13.5px;color:var(--mut);text-align:center;margin:12px 8px 0}#rfsim .ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px 0 2px}#rfsim .ctl button{min-width:48px;min-height:44px;padding:6px 12px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;font-weight:700;font-size:16px;transition:background .15s,border-color .15s}#rfsim .ctl button:hover{background:var(--soft);border-color:#b9c1ca}#rfsim .ctl input[type=range]{flex:1 1 220px;max-width:560px;accent-color:var(--red);height:44px}#rfsim .kb{font-size:12.5px;color:var(--mut);text-align:center;margin:4px 0 0}@media(max-width:620px){#rfsim .kb{display:none}#rfsim .ctl input[type=range]{order:-1;flex-basis:100%;max-width:none}#rfsim .ctl button{flex:1}#rfsim .tab{gap:8px;min-height:56px;padding:8px 10px}#rfsim .tab svg{width:26px;height:26px}#rfsim .tab small{display:none}#rfsim .tab b{font-size:14px}#rfsim .steps li{grid-template-columns:28px minmax(0,1fr)}#rfsim .steps span.v{grid-column:2;justify-self:start;color:var(--red)}#rfsim .bench{padding:10px}#rfsim .panel{padding:16px 14px}#rfsim .seg button{padding:6px 10px;font-size:14px}}#rfsim .panel{padding:18px 18px 16px}#rfsim .panel h2{font-size:18px;font-weight:700}#rfsim .head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}#rfsim .read{font:600 clamp(36px,5vw,48px)/1 \"IBM Plex Mono\",ui-monospace,monospace;color:var(--red);letter-spacing:-.02em;padding:14px 16px;background:var(--red-s);border-radius:12px;text-align:center}#rfsim .read small.mm{display:block;font-size:.45em;color:var(--mut);margin-top:6px}#rfsim .steps{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:8px}#rfsim .steps li{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:10px;align-items:center;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:9px 11px;font-size:14.5px;line-height:1.4}#rfsim .steps b.n{width:28px;height:28px;border-radius:50%;background:var(--gr);color:#fff;display:grid;place-items:center;font-size:13px}#rfsim .steps span.v{font:600 14px \"IBM Plex Mono\",monospace;white-space:nowrap}#rfsim .eye{min-height:38px;padding:6px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font-weight:600;font-size:14px}#rfsim .eye:hover{background:var(--soft)}#rfsim .hid{background:var(--soft);border:1px dashed #c3cad2;border-radius:10px;padding:14px;margin:4px 0 0;font-size:14.5px}#rfsim .chal p{margin:0 0 12px;font-size:15px}#rfsim .ans{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}#rfsim .ans input{grid-column:1/-1;min-height:50px;font:600 20px \"IBM Plex Mono\",monospace;padding:8px 14px;border:2px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink)}#rfsim .ans input:focus{border-color:var(--red);outline:none}#rfsim .btn{min-height:46px;padding:8px 18px;border:0;border-radius:10px;background:var(--red);color:#fff;font-weight:650;transition:background .15s}#rfsim .btn:hover{background:var(--red-d)}#rfsim .btn.alt{background:var(--gr)}#rfsim .btn.alt:hover{background:var(--gr2)}#rfsim .fb{margin-top:12px;padding:12px 14px;border-radius:10px;display:none;font-weight:550}#rfsim .fb.ok{display:block;background:var(--okb);color:var(--ok)}#rfsim .fb.no{display:block;background:var(--red-s);color:var(--red-d)}#rfsim .score{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}#rfsim .score div{background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:8px;text-align:center;font-size:12.5px;color:var(--mut)}#rfsim .score b{color:var(--ink);font:600 22px \"IBM Plex Mono\",monospace;display:block}#rfsim .how{margin:10px 0 0;padding:0;list-style:none;counter-reset:h;display:grid;gap:10px}#rfsim .how li{counter-increment:h;display:grid;grid-template-columns:24px minmax(0,1fr);gap:10px;font-size:14.5px;line-height:1.5}#rfsim .how li::before{content:counter(h);width:24px;height:24px;border-radius:6px;background:var(--red-s);color:var(--red);font-weight:700;font-size:13px;display:grid;place-items:center;margin-top:1px}#rfsim .sr{font-size:14px;color:var(--mut);font-weight:600}#rfsim .note{font-size:13px;color:var(--mut);margin:0 0 32px}#rfsim .seo{display:grid;gap:16px;margin:0 0 24px}#rfsim .seo article{padding:22px 24px}#rfsim .seo h2{font-size:22px;margin:0 0 10px}#rfsim .seo h3{font-size:17px;margin:18px 0 6px}#rfsim .seo p,#rfsim .seo li{font-size:15.5px;line-height:1.65;color:var(--ink)}#rfsim .seo p{margin:0 0 10px}#rfsim .seo ol,#rfsim .seo ul{margin:0 0 10px;padding-left:22px}#rfsim .seo .ex{background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:10px 14px;font-family:\"IBM Plex Mono\",monospace;font-size:14.5px}#rfsim .seo details{border-top:1px solid var(--line);padding:12px 0}#rfsim .seo details:first-of-type{border-top:0}#rfsim .seo summary{cursor:pointer;font-weight:650;font-size:16px;min-height:28px}#rfsim .seo details p{margin:8px 0 0}#rfsim .seo a{color:var(--red);font-weight:600}#rfsim .links{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}#rfsim .links a{display:inline-flex;align-items:center;min-height:40px;padding:6px 14px;border:1px solid var(--line);border-radius:999px;background:var(--card);text-decoration:none;color:var(--ink);font-weight:600;font-size:14px}#rfsim .links a:hover{border-color:var(--red);color:var(--red)}#rfsim{font:16px/1.55 Inter,system-ui,sans-serif;color:var(--ink);background:var(--bg);border-radius:16px;overflow:hidden;margin:0 0 20px}#rfsim .top{border-radius:16px 16px 0 0}#rfsim h1,#rfsim h2,#rfsim h3{color:inherit}#rfsim button{line-height:1.2;text-transform:none;letter-spacing:normal;box-shadow:none}#rfsim .tab{box-shadow:var(--sh)}#rfsim input[type=range]{padding:0;border:0;background:none}#rfsim svg{max-width:none}#rfsim img{max-width:100%}.page-simulador .page-title{display:none}\n.page-simulador .board_htm{font-size:15.5px;line-height:1.65}\n.page-simulador .board_htm h2{font-size:22px;margin:26px 0 10px}\n.page-simulador .board_htm h3{font-size:17px;margin:18px 0 6px}\n.page-simulador .board_htm ol,.page-simulador .board_htm ul{padding-left:22px;margin:0 0 10px}\n.page-simulador .board_htm .ex{background:#f5f7f9;border:1px solid #dde2e8;border-radius:10px;padding:10px 14px;font-family:'IBM Plex Mono',monospace;font-size:14.5px}\n#rfsim li{color:var(--ink)}#rfsim a{color:inherit}.page-simulador .board_htm .links{display:flex;flex-wrap:wrap;gap:8px}.page-simulador .board_htm .links a{display:inline-flex;align-items:center;min-height:40px;padding:6px 14px;border:1px solid #dde2e8;border-radius:999px;text-decoration:none;color:#1b1f24;font-weight:600;font-size:14px}.page-simulador .board_htm .links a:hover{border-color:#c62828;color:#c62828}.page-simulador .board_htm summary{cursor:pointer;font-weight:600;padding:6px 0}",HTML="\n<header class=\"top\"><div class=\"wrap\">\n<div><div class=\"eyebrow\">Reflo Metais \u00b7 Laborat\u00f3rio de medi\u00e7\u00e3o</div>\n<h1>Simulador de paqu\u00edmetro, micr\u00f4metro e rel\u00f3gio comparador</h1>\n<p>Aprenda a ler paqu\u00edmetro, micr\u00f4metro e rel\u00f3gio comparador online e gr\u00e1tis. Mova o instrumento, acompanhe a leitura explicada passo a passo em mil\u00edmetro e polegada e depois teste o que aprendeu.</p></div>\n</div></header>\n\n<div class=\"wrap\">\n<div class=\"picker\" role=\"tablist\" aria-label=\"Instrumento\">\n<button class=\"tab\" role=\"tab\" id=\"t-paq\" aria-selected=\"true\"><svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" stroke=\"none\" d=\"M2 15V7L6 11V32L2 26ZM13 15V11L17 7V26L13 32Z\"/><path d=\"M5 15H12M5 21H12M22 15H37V21H22M26 15v3M30 15v2M34 15v3\"/><rect x=\"12\" y=\"13\" width=\"10\" height=\"10\" rx=\"1\" fill=\"currentColor\" fill-opacity=\".14\"/><path d=\"M16 17h2M16 20h2\"/></svg><span><b>Paqu\u00edmetro</b><small>N\u00f4nio \u00b7 0,05 / 0,02 mm</small></span></button>\n<button class=\"tab\" role=\"tab\" id=\"t-prel\" aria-selected=\"false\"><svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" stroke=\"none\" d=\"M2 15V7L6 11V32L2 26ZM13 15V11L17 7V26L13 32Z\"/><path d=\"M5 16H15M5 21H18M28 16H37V21H26M31 16v2\"/><circle cx=\"22\" cy=\"15\" r=\"7\"/><path d=\"M22 15l3-3\"/><circle cx=\"22\" cy=\"15\" r=\"1\" fill=\"currentColor\"/></svg><span><b>Paqu\u00edmetro com rel\u00f3gio</b><small>Mostrador \u00b7 0,01 / 0,02 mm</small></span></button>\n<button class=\"tab\" role=\"tab\" id=\"t-mic\" aria-selected=\"false\"><svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path stroke-width=\"3.3\" d=\"M5 15v8a10 10 0 0 0 20 0v-5\"/><path d=\"M3 12h5v6H3zM13 13h9v4h-9zM22 10h6v10h-6zM28 9h7v12h-7zM35 13h3v4h-3M31.5 12v6\"/><path stroke-width=\"5\" d=\"M12 32.5Q15 33.5 18 32.5\"/></svg><span><b>Micr\u00f4metro</b><small>0,01 / 0,001 mm</small></span></button>\n<button class=\"tab\" role=\"tab\" id=\"t-rel\" aria-selected=\"false\"><svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 5V2h4v3M18 29v5h4v-5M20 34v4\"/><circle cx=\"20\" cy=\"17\" r=\"12.5\"/><path d=\"M20 17l5-5\"/><circle cx=\"20\" cy=\"17\" r=\"1.35\" fill=\"currentColor\"/><path transform=\"rotate(0 20 17)\" d=\"M20 7.8v1.4\"/><path transform=\"rotate(45 20 17)\" d=\"M20 7.8v1.4\"/><path transform=\"rotate(90 20 17)\" d=\"M20 7.8v1.4\"/><path transform=\"rotate(135 20 17)\" d=\"M20 7.8v1.4\"/><path transform=\"rotate(180 20 17)\" d=\"M20 7.8v1.4\"/><path transform=\"rotate(225 20 17)\" d=\"M20 7.8v1.4\"/><path transform=\"rotate(270 20 17)\" d=\"M20 7.8v1.4\"/><path transform=\"rotate(315 20 17)\" d=\"M20 7.8v1.4\"/></svg><span><b>Rel\u00f3gio comparador</b><small>0\u201310 mm \u00b7 0,01 mm</small></span></button>\n</div>\n\n<div class=\"layout\">\n<section class=\"card bench\" aria-label=\"Bancada\">\n<div class=\"bar\">\n<div class=\"grp\"><span class=\"modebig\" role=\"group\" aria-label=\"Modo\"><button id=\"m-tre\" aria-pressed=\"true\">Aprender</button><button id=\"m-des\" aria-pressed=\"false\">Testar</button></span></div>\n<div class=\"grp\" id=\"resbox\"><span class=\"lbl\">Resolu\u00e7\u00e3o</span><span class=\"seg\" id=\"res\"></span></div>\n<div class=\"grp\" id=\"tipobox\"><span class=\"lbl\">Medi\u00e7\u00e3o</span><span class=\"seg\" id=\"tipo\"><button data-t=\"ext\">Externa</button><button data-t=\"int\">Interna</button><button data-t=\"prof\">Profundidade</button></span></div>\n</div>\n<div class=\"step1\"><div class=\"step\" style=\"margin:0\"><i>1</i>Ajuste o instrumento <small>arraste a pe\u00e7a m\u00f3vel ou use os bot\u00f5es</small></div><div class=\"live\" id=\"live\" aria-live=\"polite\"><small>Leitura</small><b id=\"live-v\">0,00 mm</b></div></div>\n<div class=\"stagewrap\"><div class=\"stage\">\n<svg id=\"svg\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Instrumento completo\"></svg>\n<div class=\"pbox\" id=\"pbox\" hidden><span>Ponta da r\u00e9gua \u00b7 haste de profundidade</span><svg id=\"pz\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Ponta da r\u00e9gua com a haste de profundidade\"><use href=\"#inst\"/></svg></div>\n</div><div class=\"drag\" id=\"drag\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 7l-5 5 5 5M16 7l5 5-5 5M3 12h18\"/></svg>Arraste para os lados</div></div>\n<div class=\"ctl\" id=\"ctl\">\n<button id=\"b-big-\" aria-label=\"Diminuir muito\">\u2212\u2212</button>\n<button id=\"b-\" aria-label=\"Diminuir um passo\">\u2212</button>\n<input type=\"range\" id=\"rg\" aria-label=\"Posi\u00e7\u00e3o do instrumento\">\n<button id=\"b+\" aria-label=\"Aumentar um passo\">+</button>\n<button id=\"b-big+\" aria-label=\"Aumentar muito\">++</button>\n</div>\n<div class=\"step\" style=\"margin-top:16px\"><i>2</i>Leia na lupa <small>o tra\u00e7o vermelho mostra onde olhar</small></div><div class=\"zoom\"><svg id=\"zm\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"\u00c1rea de leitura ampliada\"><use href=\"#inst\"/></svg></div>\n<p class=\"hint\" id=\"hint\"></p>\n<p class=\"kb\">No computador, use tamb\u00e9m as setas \u2190 \u2192 do teclado (Shift + seta anda mais r\u00e1pido).</p>\n</section>\n\n<div class=\"below\">\n<section class=\"card panel\" id=\"c-read\">\n<div class=\"step\" style=\"justify-content:space-between\"><span style=\"display:flex;align-items:center;gap:10px\"><i>3</i><span id=\"r-title\">Confira a leitura</span></span><button id=\"b-eye\" class=\"eye\" aria-pressed=\"false\">Ocultar leitura</button></div>\n<div class=\"read\" id=\"r-val\">0,00 mm</div>\n<ol class=\"steps\" id=\"r-steps\"></ol>\n<p class=\"hid\" id=\"r-hid\" hidden>Leitura oculta. Tente ler sozinho e toque em <b>Mostrar leitura</b> para conferir.</p>\n</section>\n<section class=\"card panel chal\" id=\"c-chal\" hidden>\n<div class=\"step\"><i>3</i>Qual \u00e9 a medida?</div>\n<p id=\"ch-txt\">Leia o instrumento e digite a medida da pe\u00e7a.</p>\n<form class=\"ans\" id=\"f-ans\"><input id=\"ans\" inputmode=\"decimal\" autocomplete=\"off\" placeholder=\"Ex.: 23,45\" aria-label=\"Sua resposta\"><button class=\"btn\" type=\"submit\">Conferir</button><button class=\"btn alt\" type=\"button\" id=\"b-next\">Nova pe\u00e7a</button></form>\n<div class=\"fb\" id=\"fb\" role=\"status\"></div>\n<div class=\"score\"><div><b id=\"s-ok\">0</b>acertos</div><div><b id=\"s-tot\">0</b>tentativas</div><div><b id=\"s-seq\">0</b>em sequ\u00eancia</div></div>\n</section>\n<section class=\"card panel\">\n<h3 id=\"h-title\" style=\"font-size:18px;font-weight:700;margin:0\">Como ler</h3>\n<ol class=\"how\" id=\"how\"></ol>\n</section>\n</div>\n</div>\n\n\n\n\n\n</div>",LD="{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebApplication\", \"name\": \"Simulador de instrumentos de medi\u00e7\u00e3o\", \"applicationCategory\": \"EducationalApplication\", \"operatingSystem\": \"Navegador web\", \"inLanguage\": \"pt-BR\", \"isAccessibleForFree\": true, \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"BRL\"}, \"description\": \"Simulador online para aprender a ler paqu\u00edmetro universal (0,05 mm, 0,02 mm, 1/128 e 0,001 polegada), paqu\u00edmetro com rel\u00f3gio (0,01 e 0,02 mm), micr\u00f4metro externo (0,01 mm e milesimal de 0,001 mm) e rel\u00f3gio comparador (0,01 mm).\", \"publisher\": {\"@type\": \"Organization\", \"name\": \"Reflo Metais\", \"url\": \"https://www.reflometais.com.br/\"}}, {\"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Qual \u00e9 a diferen\u00e7a entre paqu\u00edmetro e micr\u00f4metro?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"O paqu\u00edmetro mede por fora, por dentro e profundidade, com resolu\u00e7\u00e3o comum de 0,05 ou 0,02 mm. O micr\u00f4metro mede uma faixa menor (por exemplo, 0 a 25 mm), mas com resolu\u00e7\u00e3o de 0,01 mm ou melhor, por isso \u00e9 usado quando a toler\u00e2ncia \u00e9 mais apertada.\"}}, {\"@type\": \"Question\", \"name\": \"Como saber a resolu\u00e7\u00e3o do meu paqu\u00edmetro?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Ela vem gravada no cursor, perto do n\u00f4nio (por exemplo, \\\"0,05 mm\\\" ou \\\"1/128 in\\\"). Tamb\u00e9m d\u00e1 para contar: um n\u00f4nio com 20 divis\u00f5es \u00e9 de 0,05 mm e um com 50 divis\u00f5es \u00e9 de 0,02 mm.\"}}, {\"@type\": \"Question\", \"name\": \"Posso medir em polegada e converter para mil\u00edmetro?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Sim. Uma polegada tem 25,4 mm. No simulador, as leituras em polegada aparecem com o valor em mil\u00edmetros entre par\u00eanteses.\"}}, {\"@type\": \"Question\", \"name\": \"O simulador \u00e9 gratuito?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Sim. Ele funciona no navegador, no computador e no celular, sem cadastro.\"}}]}]}";
function boot(){
if(document.getElementById('rfsim'))return;
document.documentElement.classList.add('page-simulador');
var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@500;600&display=swap';document.head.appendChild(l);
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
var sc=document.createElement('script');sc.type='application/ld+json';sc.textContent=LD;document.head.appendChild(sc);
var box=document.createElement('div');box.id='rfsim';box.innerHTML=HTML;
var t=document.querySelector('.is-custom-page .page-title')||document.querySelector('.page-title');
var c=document.querySelector('.container.is-custom-page')||document.querySelector('.page-content')||document.body;
if(t&&t.parentNode)t.parentNode.insertBefore(box,t.nextSibling);else c.insertBefore(box,c.firstChild);
run();
}
function run(){

{
const $=i=>document.getElementById(i);
const NS='http://www.w3.org/2000/svg';
const fmt=(v,d)=>v.toFixed(d).replace('.',',');
const RED='#c62828',INK='#1d1f23',GRAY='#5c6370';
const st={ins:'paq',tipo:'ext',mode:'tre',hide:false,res:{paq:'005',prel:'001',mic:'001',rel:'001'},n:{paq:469,prel:2345,mic:1237,rel:372},ok:0,tot:0,seq:0};

/* Instrumentos e resoluções */
const PAQ={
 '005':{lab:'0,05 mm',u:'mm',step:0.05,vn:20,vlen:39,lab5:2,max:60},
 '002':{lab:'0,02 mm',u:'mm',step:0.02,vn:50,vlen:49,lab5:5,max:60},
 'frac':{lab:'1/128"',u:'frac',step:25.4/128,max:60},
 'mil':{lab:'0,001"',u:'mil',step:0.0254,max:60}
};
const RES={paq:PAQ,
 prel:{'001':{lab:'0,01 mm (1 mm/volta)',u:'mm',step:0.01,max:60,rev:1},'002':{lab:'0,02 mm (2 mm/volta)',u:'mm',step:0.02,max:60,rev:2}},
 mic:{'001':{lab:'0,01 mm (0–25 mm)',u:'mm',step:0.01,max:25},'0001':{lab:'0,001 mm (milesimal)',u:'mm',step:0.001,max:25}},
 rel:{'001':{lab:'0,01 mm',u:'mm',step:0.01,max:10}}};
const cfg=()=>RES[st.ins][st.res[st.ins]];
const maxN=()=>Math.floor(cfg().max/cfg().step+1e-9);
const val=()=>st.n[st.ins]*cfg().step;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function inchTxt(n){const w=Math.floor(n/128),r=n%128;if(!r)return w+'"';const g=gcd(r,128);return (w?w+' ':'')+(r/g)+'/'+(128/g)+'"';}
function readTxt(){const c=cfg(),n=st.n[st.ins],mm=' ('+fmt(val(),2)+' mm)';return c.u==='frac'?inchTxt(n)+mm:c.u==='mil'?fmt(n/1000,3)+'"'+mm:fmt(val(),c.step<0.01?3:2)+' mm';}
function el(t,a,tx){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(tx!=null)e.textContent=tx;return e;}
const add=(p,t,a,tx)=>{const e=el(t,a,tx);p.appendChild(e);return e;};
const LOGO_AR=2.542373;
function logo(p,x,y,w,light,op){const h=w/LOGO_AR,t=add(p,'text',{x:x+w/2,y:y+h*.78,'font-size':h*.82,'font-weight':800,'font-family':'Inter,Arial,sans-serif','text-anchor':'middle','letter-spacing':h*.01,fill:light?'#eceef1':'#2b3036',opacity:op==null?.78:op,'pointer-events':'none'},'Reflo');return t;}
const svg=$('svg'),zm=$('zm');
let geo={};
const GRAD='<linearGradient id="gpad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d636a"/><stop offset=".5" stop-color="#c9ced4"/><stop offset="1" stop-color="#7b828a"/></linearGradient><linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".08" stop-color="#e9ecef"/><stop offset=".45" stop-color="#d3d8dd"/><stop offset=".62" stop-color="#eef1f3"/><stop offset=".9" stop-color="#bfc5cc"/><stop offset="1" stop-color="#9aa2ab"/></linearGradient><filter id="br" x="-3%" y="-8%" width="106%" height="125%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.003 0.75" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.32 0 0 0 -0.13" result="d"/><feComposite in="d" in2="SourceAlpha" operator="in" result="s"/><feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="s"/></feMerge><feDropShadow in="m" dx="0" dy="5" stdDeviation="5" flood-color="#000" flood-opacity=".28"/></filter><filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-opacity=".3"/></filter><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f5f7"/><stop offset=".5" stop-color="#e2e6ea"/><stop offset="1" stop-color="#d2d7dc"/></linearGradient><radialGradient id="gd" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eceef1"/></radialGradient><linearGradient id="gj" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#aeb5bd"/><stop offset=".3" stop-color="#e8ebee"/><stop offset=".55" stop-color="#fbfcfd"/><stop offset=".8" stop-color="#cdd2d8"/><stop offset="1" stop-color="#9aa2ab"/></linearGradient><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f7f9"/><stop offset=".12" stop-color="#dde1e5"/><stop offset=".5" stop-color="#c7cdd3"/><stop offset=".7" stop-color="#e3e7ea"/><stop offset="1" stop-color="#9ea6af"/></linearGradient><linearGradient id="gc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa1a9"/><stop offset=".35" stop-color="#f4f5f6"/><stop offset=".65" stop-color="#dfe2e5"/><stop offset="1" stop-color="#868d95"/></linearGradient><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecebe6"/><stop offset=".5" stop-color="#d6d4cd"/><stop offset="1" stop-color="#b3b0a7"/></linearGradient><linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e3d6"/><stop offset=".5" stop-color="#fffaf0"/><stop offset="1" stop-color="#cfc6b3"/></linearGradient><pattern id="ht" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#d8cfbd"/><line x1="0" y1="0" x2="0" y2="8" stroke="#a89c84" stroke-width="2"/></pattern><radialGradient id="gb" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#eef0f2"/><stop offset="1" stop-color="#8a9199"/></radialGradient>';
function start_svg(){svg.innerHTML='<defs>'+GRAD+'</defs>';const g=add(svg,'g',{id:'inst'});return g;}

/* ---------- Mostrador (relógio) ---------- */
function dial(g,cx,cy,r,o){
 add(g,'circle',{cx,cy,r:r+16,fill:'url(#gb)',stroke:'#5c6370',filter:'url(#sh)'});
 for(let k=0;k<120;k++){const a=k*Math.PI/60;add(g,'line',{x1:cx+(r+16)*Math.cos(a),y1:cy+(r+16)*Math.sin(a),x2:cx+(r+11)*Math.cos(a),y2:cy+(r+11)*Math.sin(a),stroke:'#6b737c','stroke-width':1});}
 add(g,'circle',{cx,cy,r:r+4,fill:'#c9ced3',stroke:'#8a9199'});
 add(g,'circle',{cx,cy,r,fill:'url(#gd)',stroke:'#9aa1a9'});
 [-28,28].forEach(d=>{const a=(d-90)*Math.PI/180;add(g,'path',{d:`M${cx+(r+3)*Math.cos(a)} ${cy+(r+3)*Math.sin(a)} l${-5*Math.sin(a)} ${5*Math.cos(a)} l${-8*Math.cos(a)+5*Math.sin(a)} ${-8*Math.sin(a)-5*Math.cos(a)} Z`,fill:'#e8a317',stroke:'#9a6b0a','stroke-width':.8});});
 for(let k=0;k<100;k++){const a=k*Math.PI/50-Math.PI/2,big=k%10===0,mid=k%5===0,l=big?r*.16:mid?r*.11:r*.07;
  add(g,'line',{x1:cx+r*Math.cos(a),y1:cy+r*Math.sin(a),x2:cx+(r-l)*Math.cos(a),y2:cy+(r-l)*Math.sin(a),stroke:INK,'stroke-width':big?2:1});
  if(big){const rr=r*.72;add(g,'text',{x:cx+rr*Math.cos(a),y:cy+rr*Math.sin(a)+r*.05,'text-anchor':'middle','font-size':r*.13,'font-weight':700,fill:INK},String(k));}}
 logo(g,cx-r*.23,cy+r*.13,r*.46,false,.72);
 if(o&&o.txt)add(g,'text',{x:cx,y:cy+r*.42,'text-anchor':'middle','font-size':r*.08,fill:GRAY},o.txt);
 const p=add(g,'g',{});
 add(p,'path',{d:`M${cx-r*.014} ${cy+r*.2} L${cx-r*.006} ${cy-r*.92} L${cx+r*.006} ${cy-r*.92} L${cx+r*.014} ${cy+r*.2} Z`,fill:'#16181b',filter:'url(#sh)'});
 add(p,'circle',{cx,cy:cy+r*.22,r:r*.05,fill:'#16181b'});
 add(g,'circle',{cx,cy,r:r*.06,fill:'#3d4248'});
 add(g,'path',{d:`M${cx-r*.92} ${cy-r*.1} A ${r*.95} ${r*.95} 0 0 1 ${cx+r*.35} ${cy-r*.88} A ${r*1.1} ${r*1.1} 0 0 0 ${cx-r*.92} ${cy-r*.1} Z`,fill:'url(#gl)','pointer-events':'none'});
 return p;
}

function knob(p,x,y){add(p,'rect',{x:x-6,y:y+18,width:12,height:12,fill:'url(#gj)',stroke:'#7d858e'});add(p,'rect',{x:x-17,y,width:34,height:20,rx:4,fill:'url(#gj)',stroke:'#6b737c',filter:'url(#sh)'});for(let k=0;k<10;k++)add(p,'line',{x1:x-14+k*3.1,y1:y+2,x2:x-14+k*3.1,y2:y+18,stroke:'#7d858e','stroke-width':1});}
function roller(p,cx,cy){add(p,'circle',{cx,cy,r:18,fill:'#8a9199',filter:'url(#sh)'});for(let k=0;k<28;k++){const a=k*Math.PI/14;add(p,'line',{x1:cx+18*Math.cos(a),y1:cy+18*Math.sin(a),x2:cx+13*Math.cos(a),y2:cy+13*Math.sin(a),stroke:'#5c6370','stroke-width':1.6});}add(p,'circle',{cx,cy,r:12,fill:'url(#gb)',stroke:'#6b737c'});add(p,'circle',{cx,cy,r:3,fill:'#6b737c'});}

/* ---------- Paquímetro com nônio (desenho base gerado no ChatGPT, adaptado) ---------- */
const GPAQ='<pattern id="fibra" width="147" height="39" patternUnits="userSpaceOnUse"></pattern><pattern id="diamante" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 0L9 9M9 0L0 9" stroke="#303833" stroke-width="2"/><path d="M0 1L8 9M9 1L1 9" stroke="#eef1e8"/></pattern><filter id="sombra" x="-15%" y="-30%" width="140%" height="170%"><feDropShadow dx="6" dy="13" stdDeviation="9" flood-color="#162921" flood-opacity=".29"/></filter><g id="fenda"><circle r="19" fill="#454c48"/><circle r="16.8" fill="url(#metal)" stroke="#eff2ed"/><circle r="13" fill="none" stroke="#69716f"/><path d="M-10 8L10 -8" stroke="#343938" stroke-width="4"/></g>';
function drawPaq(){
 const c=cfg(),S=12,O=24,IN=25.4*S,mil=c.u==='mil',cm=c.u==='mm'?c:PAQ['005'];
 const g=start_svg(),defs=svg.querySelector('defs');defs.insertAdjacentHTML('beforeend',GPAQ);
 const grad=(id,colors,y)=>{const gr=add(defs,'linearGradient',{id,x2:y===1?0:1,y2:y||0});colors.split(' ').forEach((cc,i,a)=>add(gr,'stop',{offset:i/(a.length-1),'stop-color':'#'+cc}));};
 grad('metal','616a68 aab1af e7eae5 c4cac8 a2aaa7 c3c9c6 e9ebe6 b8bfbb 747d78',.12);grad('inox','878f8b e1e4df babfba 9da5a3 ccd2d0 f0f1eb b0b6b2 636c69',.24);
 grad('regua','939a98 d9dddb e6e9e6 cdd3d1 dfe2df cdd2cf e6e8e3 b7bfbb 717976',1);grad('borda','444c4a f9faf5 d5dad4 a2aaa6 6c7471 393f3e',1);
 grad('faca','3c4441 858c87 e3e7dc a5aca6 565e58 323934');grad('trava','292e2b 7e857f d8dad2 b4bcb3 878e84 424a44 252b28');
 grad('placa','edefea d6dcd8 e5e8e4 d5dbd8 bbc3bf',1);grad('topo','e3e6e2 b1b9b5 bfc5bf d2d7d2',1);
 let seed=231;const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
 const line=(p,x,y,X,Y,w,cc,o)=>add(p,'line',{x1:x,y1:y,x2:X,y2:Y,stroke:cc||'#222825','stroke-width':w||1,opacity:o==null?1:o});
 const fib=defs.querySelector('#fibra');for(let i=0;i<230;i++){const x=rand()*190-55,y=rand()*39;line(fib,x,y,x+rand()*90,y+.09,.2+rand()*.65,rand()<.48?'#212b27':'white',.04+rand()*.23);}
 const part=(p,d,f)=>{add(p,'path',{d,fill:'url(#'+(f||'metal')+')',stroke:'#606864','stroke-width':1.3,'stroke-linejoin':'round'});add(p,'path',{d,fill:'url(#fibra)','pointer-events':'none'});};
 const txt=(p,x,y,s,size)=>add(p,'text',{x,y,'font-size':size||21,'text-anchor':'middle','font-family':'Arial,sans-serif',fill:'#171e1b'},String(s));
 /* peças medidas (atrás do instrumento) */
 const pExt=add(g,'rect',{x:0,y:330,height:290,rx:10,fill:'url(#gp)',stroke:'#a89c84'});
 const pInt=add(g,'g',{}),wl=add(pInt,'rect',{x:-68-70,y:-235,width:70,height:80,fill:'url(#ht)',stroke:'#a89c84'}),wr=add(pInt,'rect',{y:-235,width:70,height:80,fill:'url(#ht)',stroke:'#a89c84'});
 add(pInt,'text',{x:-140,y:-250,'font-size':22,fill:GRAY},'bucha (corte)');
 const XE=2520,pPro=add(g,'g',{});add(pPro,'rect',{x:XE,y:20,width:900,height:300,fill:'url(#ht)',stroke:'#a89c84'});
 const pocket=add(pPro,'rect',{x:XE,y:80,height:40,fill:'#f5f6f8'});add(pPro,'text',{x:XE+20,y:5,'font-size':24,fill:GRAY},'peça com furo (corte)');
 const sh=add(g,'g',{filter:'url(#sombra)'}),inst=add(sh,'g',{});
 const prof=add(inst,'g',{});add(prof,'path',{d:'M680 86H2520V111H680Z',fill:'url(#borda)'});add(prof,'path',{d:'M680 90H2520',stroke:'white'});
 const F=add(inst,'g',{}),cur=add(inst,'g',{}),M=add(cur,'g',{});
 /* corpo fixo */
 part(F,'M-180 170H-9V277Q-9 290 0 295V660Q-52 660 -66 626L-176 257Q-180 241 -180 222Z','metal');part(F,'M-54 552H0V660Q-36 659 -54 642Z','faca');
 line(F,-3,295,-3,657,2,'white');line(F,-173,253,-63,624,2,'white');
 part(F,'M-180 0H2520V192H-180Z','regua');for(const y of [0,181])part(F,'M-180 '+y+'h2700v11h-2700Z','borda');
 for(const y of [46,146])add(F,'use',{href:'#fenda',x:2472,y});
 logo(F,-170,62,150,false,.8);
 add(F,'text',{x:2420,y:80,'text-anchor':'end','font-size':17,'font-weight':700,fill:'#3b4440'},'AÇO INOX');add(F,'text',{x:2420,y:102,'text-anchor':'end','font-size':17,'font-weight':700,fill:'#3b4440'},'TEMPERADO');
 const scale=(p,count,step,y,dir,len,lab,base,size)=>{const gg=add(p,'g',{}),ls=[];for(let i=0;i<=count;i++){const x=O+i*step,l=len(i);ls.push(line(gg,x,y,x,y+dir*l,l>=34?1.75:1.25));const a=lab(i);if(a!==null)txt(gg,x,base,a,size||21);}return ls;};
 scale(F,189,S,164,-1,i=>i%10?i%5?24:32:41,i=>i%10||i>150?null:i,115);
 if(!mil)scale(F,103,IN/16,28,1,i=>i%16?i%8?i%4?i%2?21:26:31:36:42,i=>i%16||!i?null:i/16,89);
 else scale(F,6*40+8,IN/40,28,1,i=>i%40?i%4?i%2?20:24:32:42,()=>null,0);
 if(mil){for(let i=4;i<=240;i+=4)txt(F,O+i*IN/40,i%40?84:89,i%40?(i%40)/4:i/40,i%40?15:21);}
 txt(F,2052,76,'in',17);txt(F,2052,124,'mm',17);
 /* cursor */
 part(M,'M-68 -255V-107L-50 -60H30V9H-137V-60H-122Q-122 -205 -68 -255Z','metal');part(M,'M-68 -255L-85 -231L-91 -94L-68 -87Z','faca');
 line(M,-68,-255,-68,-107,1.3);line(M,-71,-246,-71,-103,1.6,'white');
 part(M,'M8 206H179V253L66 626Q52 660 0 660V295Q8 290 8 277Z','inox');part(M,'M0 552H54V642Q36 659 0 660Z','faca');
 line(M,3,295,3,657,2,'white');line(M,175,253,63,624,2,'white');
 part(M,'M320 -93H354V-56H320Z','trava');for(let y=-78;y<-56;y+=4)line(M,320,y,354,y-2,2);
 part(M,'M298 -138Q298 -152 337 -152T376 -138V-90Q376 -81 337 -81T298 -90Z','trava');
 for(let i=-11;i<=11;i++){const x=337+38*Math.sin(i*Math.PI/24);line(M,x,-139,x,-90,2,'#212824',.8);line(M,x+1.2,-139,x+1.2,-90,1,'white',.6);}
 add(M,'ellipse',{cx:337,cy:-141,rx:37,ry:7,fill:'url(#borda)'});
 for(const [r,f,y] of [[61,'trava',241],[59,'diamante',241],[47,'metal',225]])add(M,'circle',{cx:569,cy:y,r,fill:'url(#'+f+')',stroke:'#48534b'});
 part(M,'M-51 -61H633Q640 -61 640 -52V-36H-51Z','borda');part(M,'M0 228H640V251H181L171 264H8L0 255Z','borda');
 part(M,'M-2 -45H640V28H-2Z','topo');part(M,'M0 164H640V239H0Z','placa');
 const vn=mil?25:8,VI=mil?24/40*IN:7/16*IN,vdi=VI/vn;
 const vi=scale(M,vn,vdi,28,-1,i=>mil?(i%5?23:34):(i%4?i%2?23:29:34),i=>mil?(i%5?null:i):(i%4?null:i),-13);
 const vd=cm.vlen/cm.vn*S;
 const vm=scale(M,cm.vn,vd,164,1,i=>i%cm.lab5?25:35,i=>i%cm.lab5?null:i/cm.lab5,222,cm.vn>20?18:21);
 txt(M,mil?430:248,-6,mil?'0,001 in':'1/128 in',18);if(cm.vn<=20)txt(M,568,211,'0,05 mm',18);
 const FA=add(inst,'g',{});part(FA,'M-180 5V-60H-86L-68 -107V-255 Q-18 -216 -17 -90V-59H-9V5Z','inox');part(FA,'M-68 -255L-51 -231L-45 -94L-68 -87Z','faca');
 line(FA,-68,-255,-68,-107,1.3);line(FA,-65,-246,-65,-103,1.6,'white');
 const hl=add(g,'line',{stroke:RED,'stroke-width':4});
 geo={S,O,IN,cur,prof,pExt,pInt,wl,wr,pPro,pocket,hl,vd,vdi,VI,vm,vi,XE,VL:cm.vlen*S};
 geo.view=[-200,-272,O+(60+cm.vlen)*S+120,940];
}
function updPaq(){
 const {S,O,cur,prof,pExt,pInt,wl,wr,pPro,pocket,hl,vd,vdi,VI,vm,vi,XE,VL}=geo,c=cfg(),v=val(),x=v*S,tr=st.mode==='tre'&&!st.hide,top=c.u!=='mm';
 cur.setAttribute('transform',`translate(${x} 0)`);prof.setAttribute('transform',`translate(${x} 0)`);
 pExt.style.display=st.tipo==='ext'?'':'none';pInt.style.display=st.tipo==='int'?'':'none';pPro.style.display=st.tipo==='prof'?'':'none';
 pExt.setAttribute('width',Math.max(0,x));wr.setAttribute('x',-68+x);pocket.setAttribute('width',Math.max(0,x));
 const i=coin(),mark=(arr,on)=>arr.forEach((l,k)=>{const h=on&&k===i;l.setAttribute('stroke',h?RED:'#222825');l.setAttribute('stroke-width',h?3.4:(l.getAttribute('data-w')||(l.setAttribute('data-w',l.getAttribute('stroke-width')),l.getAttribute('stroke-width'))));});
 mark(vm,tr&&!top);mark(vi,tr&&top);
 const hx=O+x+i*(top?vdi:vd);hl.setAttribute('x1',hx);hl.setAttribute('x2',hx);
 if(top){hl.setAttribute('y1',-6);hl.setAttribute('y2',62);}else{hl.setAttribute('y1',128);hl.setAttribute('y2',200);}
 hl.style.display=tr?'':'none';
 geo.zoom=top?[x-30,-74,VI+330,200]:[x-30,60,VL+(VL>500?90:190),200];
}
function coin(){const c=cfg(),n=st.n.paq;if(c.u==='frac')return n%8;if(c.u==='mil')return n%25;const f=Math.round(n*c.step*100)/100,mm=Math.floor(f+1e-9);return Math.round((f-mm)/c.step);}

/* ---------- Paquímetro com relógio, micrômetro e relógio comparador (desenhos base gerados no ChatGPT, adaptados) ---------- */

function gkit(){
 const g=start_svg(),defs=svg.querySelector('defs');defs.insertAdjacentHTML('beforeend',GPAQ);
 const el=(p,t,a)=>{const n=document.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);p.append(n);return n;};
 const grad=(id,colors,y=0)=>{const gr=el(defs,'linearGradient',{id,x2:y===1?0:1,y2:y});colors.split(' ').forEach((c,i,a)=>el(gr,'stop',{offset:i/(a.length-1),'stop-color':'#'+c}));};
 grad('metal','616a68 aab1af e7eae5 c4cac8 a2aaa7 c3c9c6 e9ebe6 b8bfbb 747d78',.12);grad('inox','878f8b e1e4df babfba 9da5a3 ccd2d0 f0f1eb b0b6b2 636c69',.24);
 grad('regua','939a98 d9dddb e6e9e6 cdd3d1 dfe2df cdd2cf e6e8e3 b7bfbb 717976',1);grad('borda','444c4a f9faf5 d5dad4 a2aaa6 6c7471 393f3e',1);
 grad('faca','3c4441 858c87 e3e7dc a5aca6 565e58 323934');grad('trava','292e2b 7e857f d8dad2 b4bcb3 878e84 424a44 252b28');
 grad('placa','edefea d6dcd8 e5e8e4 d5dbd8 bbc3bf',1);grad('topo','e3e6e2 b1b9b5 bfc5bf d2d7d2',1);
 grad('cilindro','414745 828a89 d4dad7 f8faf6 d5d9d7 c2c8c7 b4baba 8c9495 626969 444b4b 858d8c',1);grad('azul','1d3644 34627b 447891 29536d 18384b 112d40',1);
 grad('grafite','15191c 384149 252b31 10151a',.35);grad('vidro','ffffff ffffff e4f2fa',.4);grad('latao','714324 b67b42 ffe3a5 e7b271 ae703f 6a412a',.06);
 let seed=231;const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
 const line=(p,x,y,X,Y,w=1,c='#222825',o=1)=>el(p,'line',{x1:x,y1:y,x2:X,y2:Y,stroke:c,'stroke-width':w,opacity:o});
 const fib=defs.querySelector('#fibra');for(let i=0;i<230;i++){const x=rand()*190-55,y=rand()*39;line(fib,x,y,x+rand()*90,y+.09,.2+rand()*.65,rand()<.48?'#212b27':'white',.04+rand()*.23);}
 const K={g,defs,el,grad,line};
 K.part=(p,d,f='metal',id)=>{const n=el(p,'path',{d,fill:'url(#'+f+')',stroke:'#606864','stroke-width':1.3,'stroke-linejoin':'round'});if(id)n.id=id;el(p,'path',{d,fill:'url(#fibra)','pointer-events':'none'});};
 K.txt=(p,x,y,s,size=21)=>{const t=el(p,'text',{x,y,'font-size':size,'font-family':'Arial,sans-serif',fill:'#171e1b','text-anchor':'middle'});t.textContent=s;return t;};
 K.group=(p,id,transform='translate(0 0)')=>el(p,'g',{id,transform});
 K.move=(gg,x,y=0)=>gg.setAttribute('transform','translate('+x+' '+y+')');
 K.rotate=(gg,a)=>gg.setAttribute('transform','rotate('+a+')');
 K.box=(p,x,y,width,height,fill,rx=0)=>el(p,'rect',{x,y,width,height,rx,fill});
 K.disc=(p,cx,cy,r,fill,stroke='none',w=1)=>el(p,'circle',{cx,cy,r,fill,stroke,'stroke-width':w});
 K.path=(p,d,fill,stroke='none',w=1)=>el(p,'path',{d,fill,stroke,'stroke-width':w});
 K.cyl=(p,x,y,w,h,f='cilindro',rr=1)=>{K.box(p,x,y,w,h,'url(#'+f+')',rr);K.box(p,x,y,w,h,'url(#fibra)',rr);};
 K.sh=el(g,'g',{filter:'url(#sombra)'});K.I=el(K.sh,'g',{});
 return K;
}
function drawPrel(){
 const K=gkit();const {g,el,line,part,txt,group,move,rotate,box,disc,path,cyl,I}=K;
 const pExt=el(g,'rect',{x:0,y:330,height:290,rx:10,fill:'url(#gp)',stroke:'#a89c84'});g.insertBefore(pExt,K.sh);
 const pr=el(I,'g',{id:'prof'});el(pr,'path',{d:'M680 86H2520V111H680Z',fill:'url(#borda)'});el(pr,'path',{d:'M680 90H2520',stroke:'white'});
 const F=el(I,'g',{id:'fixo'}),C=el(I,'g',{id:'cursor'}),M=el(C,'g',{id:'movel'});el(I,'g',{id:'frenteFixa'});
 const $=id=>document.getElementById(id);
function mostrador(parent,x,y,contador){
 const d=group(parent,'mostrador','translate('+x+' '+y+')')
 disc(d,0,5,305,'#373d40')
 disc(d,0,0,303,'url(#metal)','#30373a',2)
 for(let i=0;i<240;i++){
  let a=i*Math.PI/120,c=Math.cos(a),s=Math.sin(a)
  line(d,c*288,s*288,c*302,s*302,3,'#373f40')
  line(d,c*289-s*2,s*289+c*2,c*302-s*2,s*302+c*2,1.4,'#f2f5ef')
 }
 disc(d,0,0,289,'url(#borda)','#363a3a',2)
 disc(d,0,0,279,'url(#grafite)')
 disc(d,0,0,267,'#b2b6b2','#101514',3)
 const R2=!contador&&cfg().rev===2;
 disc(d,0,2,261,R2?'#f2d43c':'#fbfaf2',R2?'#c9a91c':'#d5d5cc',4)
 const marks=group(d,'graduacoes')
 for(let i=0;i<100;i++){
  const a=i*Math.PI/50,s=Math.sin(a),c=-Math.cos(a),r=i%10?i%5?230:218:207
  line(marks,r*s,r*c,250*s,250*c,i%5?2.3:4)
  if(R2){if(i%5===0){const k=(i%50)/5,tx=k?'.'+k:'0';if(!k)el(d,'rect',{x:186*s-17,y:186*c-19,width:34,height:40,rx:4,fill:'#171e1b'});const t=txt(d,186*s,186*c+11,tx,k?32:34);if(!k){t.setAttribute('font-weight','700');t.setAttribute('style','fill:#f2d43c');}}}
  else if(i%10===0)txt(d,180*s,180*c+11,i,34)
 }
 for(const a of [-29,29]){
  const b=group(d,a<0?'limiteInferior':'limiteSuperior','rotate('+a+')')
  path(b,'M-14 -304H14L12 -276L0 -250L-12 -276Z','#ad392c','#641d16',2)
  line(b,-9,-295,9,-295,3,'#fbc2a7')
 }
 logo(d,-55,-150,110,false,.75);txt(d,0,-85,contador?'0,01 mm':fmt(cfg().step,2)+' mm',23);txt(d,0,-55,contador?'0–10 mm':cfg().rev+' mm / volta',18)
 if(contador){
  let sub=group(d,'contador','translate(0 94)')
  disc(sub,0,0,69,'#ebece5','#626969',2)
  disc(sub,0,0,66,'#f6f5ed','#fff',2)
  for(let i=0;i<=50;i++){
   let a=(i*6-150)*Math.PI/180,s=Math.sin(a),c=-Math.cos(a),r=i%5?56:50
   line(sub,s*r,c*r,s*63,c*63,i%5?1.1:2)
   if(i%5===0)txt(sub,s*39,c*39+5,i/5,15)
  }
  let h=group(sub,'ponteiroVoltas')
  path(h,'M0 -59L4 10H-4Z','#181d1f');disc(sub,0,0,6,'url(#metal)','#333')
 }else txt(d,0,102,'0–150 mm',22)
 let p=group(d,'ponteiro')
 path(p,'M0 -249L4 -156L6 -10L5 39Q16 66 10 79Q0 87 -10 79Q-16 66 -5 39L-6 -10L-4 -156Z','#111516')
 disc(p,0,67,5,'#faf9f0')
 disc(d,0,0,18,'#161a19');disc(d,0,0,12,'url(#metal)');disc(d,0,0,6,'#484e4b')
 path(d,'M-251 -42A255 255 0 0 1 192 -168Q-71 -169 -233 104Z','url(#vidro)').setAttribute('opacity',.15)
 path(d,'M-247 -52A253 253 0 0 1 -57 -246','none','white',5).setAttribute('opacity',.68)
}
// As arestas externas das duas facas coincidem em x = -68 no zero.
// A orelha fixa cobre a móvel na região de cruzamento.
const A=$('frenteFixa');
part(A,'M-180 5V-60H-86L-68 -107V-255 Q-18 -216 -17 -90V-59H-9V5Z','inox','orelhaFixa')
part(A,'M-68 -255L-51 -231L-45 -94L-68 -87Z','faca')
line(A,-68,-255,-68,-107,1.3);line(A,-65,-246,-65,-103,1.6,'white')
part(F,'M-180 170H-9V277Q-9 290 0 295V660Q-52 660 -66 626L-176 257Q-180 241 -180 222Z','metal','bicoFixo')
part(F,'M-54 552H0V660Q-36 659 -54 642Z','faca')
line(F,-3,295,-3,657,2,'white');line(F,-173,253,-63,624,2,'white')
part(F,'M-180 0H2520V192H-180Z','regua')
for(let y of [0,181])part(F,'M-180 '+y+'h2700v11h-2700Z','borda')
for(let y of [46,146])el(F,'use',{href:'#fenda',x:2472,y})
// 12 unidades por mm. Divisões auxiliares permitem ler o nônio no fim do curso.
function scale(p,id,count,step,y,dir,length,label,baseline,size=21){
 let g=el(p,'g',{id});for(let i=0;i<=count;i++){let x=24+i*step,l=length(i);line(g,x,y,x,y+dir*l,l>=34?1.75:1.25);let a=label(i);if(a!==null)txt(g,x-2,baseline,a,size).setAttribute('style','text-anchor:end')}
}

// O índice da borda esquerda está na coordenada 24 + 12 × abertura.
scale(F,'mm',150,12,126,-1,i=>i%10?i%5?30:42:55,i=>i%10?null:i,61,24)
txt(F,1900,64,'mm',22)
cyl(F,15,143,2350,28,'borda')
for(let i=18;i<2360;i+=6)line(F,i,147,i,166,2,'#4d5351')
part(M,'M-68 -255V-107L-50 -60H30V9H-137V-60H-122Q-122 -205 -68 -255Z','metal','orelhaMovel')
part(M,'M-68 -255L-85 -231L-91 -94L-68 -87Z','faca')
line(M,-68,-255,-68,-107,1.3);line(M,-71,-246,-71,-103,1.6,'white')
part(M,'M8 206H179V253L66 626Q52 660 0 660V295Q8 290 8 277Z','inox','bicoMovel')
part(M,'M0 552H54V642Q36 659 0 660Z','faca')
line(M,3,295,3,657,2,'white');line(M,175,253,63,624,2,'white')

part(M,'M-50 -58H639V237H0V132H24V-5H-50Z','inox')
part(M,'M0 183H640V251H181L171 264H8L0 255Z','borda')
part(M,'M-51 -61H639V-40H-51Z','borda')
line(M,24,0,24,132,2,'#181e1f')
path(M,'M24 125L39 115V135Z','#af3526')
for(let [r,f,y] of [[61,'trava',245],[59,'diamante',245],[47,'metal',229]])el(M,'circle',{cx:581,cy:y,r,fill:'url(#'+f+')',stroke:'#48534b'})
const lock=group(M,'travaCursor','translate(-235 0)')
part(lock,'M320 -93H354V-56H320Z','trava')
for(let y=-78;y<-56;y+=4)line(lock,320,y,354,y-2,2)
part(lock,'M298 -138Q298 -152 337 -152T376 -138V-90Q376 -81 337 -81T298 -90Z','trava')
for(let i=-11;i<=11;i++){let x=337+38*Math.sin(i*Math.PI/24);line(lock,x,-139,x,-90,2,'#212824',.8);line(lock,x+1.2,-139,x+1.2,-90,1,'white',.6)}
el(lock,'ellipse',{cx:337,cy:-141,rx:37,ry:7,fill:'url(#borda)'})

mostrador(M,362,88,false)

 logo(F,-170,40,150,false,.8);
 geo={S:12,C,pr,pExt,ptr:$('ponteiro')};geo.view=[-200,-272,1640,940];
}
function updPrel(){const v=val(),x=v*12,n=Math.round(v*100);geo.C.setAttribute('transform','translate('+x+' 0)');geo.pr.setAttribute('transform','translate('+x+' 0)');geo.pExt.setAttribute('width',Math.max(0,x));geo.ptr.setAttribute('transform','rotate('+(v/cfg().rev*360)+')');geo.zoom=[x-560,-236,1600,640];}
function drawMic(){
 const MIL=false,V3=cfg().step<0.01,ND=50;const K=gkit();const {g,el,line,part,txt,group,move,rotate,box,disc,path,cyl,I}=K;
 const $=id=>document.getElementById(id);
const arco=group(I,'arco')
const forma='M-183 -68H-70V86C-70 193 -11 249 150 249S370 193 370 86V-68H482V91C482 263 381 374 150 374S-183 263 -183 91Z'
path(arco,forma,'url(#azul)','#122f40',5)
path(arco,'M-176 -58V91C-176 257 -78 366 150 366S475 257 475 91V-58','none','#6593a6',5)
path(arco,'M-76 -62V86C-76 197 -12 256 150 256S376 197 376 86V-62','none','#0e2a3c',6)
path(arco,'M-158 100Q-155 140 -136 184M449 164L455 111','none','#a9c5cd',3)
path(arco,'M-39 250Q150 308 339 250L358 304Q150 398 -58 304Z','url(#grafite)','#11191c',4)
path(arco,'M-36 254Q150 312 336 254','none','#616b70',2)
for(let x of [-17,317])el(arco,'use',{href:'#fenda',transform:'translate('+x+' 287) scale(.62)'})
txt(arco,196,317,V3?'0–25 mm · 0,001 mm':'0–25 mm · 0,01 mm',17).setAttribute('style','fill:#eef1ef');logo(arco,6,288,82,true,.9)
cyl(I,-202,-51,27,102,'cilindro',5)
cyl(I,-75,-39,67,78);cyl(I,-9,-39,9,78,'grafite',0)
const pin=group(I,'pino')
disc(pin,0,0,6,'url(#latao)')
disc(pin,0,0,5.5,'none','#774925',.12)
disc(pin,0,0,5.28,'none','#ffe8be',.11)
disc(pin,0,0,5.17,'url(#fibra)')
const eixo=group(I,'fuso')
cyl(eixo,0,-39,380,78);cyl(eixo,0,-39,9,78,'grafite',0)
cyl(I,344,-55,31,110)
cyl(I,477,-69,345,138)
cyl(I,474,-74,20,148,'borda')
part(I,'M394 -33L377 -96Q377 -120 407 -114L428 -34Z','grafite')
disc(I,413,0,45,'url(#trava)','#122630',2);disc(I,413,0,32,'url(#metal)');el(I,'use',{href:'#fenda',x:413,y:0})
const bainha=group(I,'bainha')
line(bainha,496,0,822,0,1.25)
if(MIL){for(let i=0;i<=40;i++){const x=520+i*7.62;line(bainha,x,0,x,i%4?-15:-27,1.1);if(i%4===0){let t=txt(bainha,x-1,-33,(i/4)%10,14);t.setAttribute('style','text-anchor:end')}}}
else if(V3){for(let i=0;i<=50;i++){const x=520+i*6;line(bainha,x,0,x,i%2?13:22,1.1);if(i%10===0){const t=txt(bainha,x,40,i/2,14);}}}
else for(let i=0;i<=50;i++){
 const x=520+i*6
 line(bainha,x,0,x,i%2?19:i%10?-19:-27,1.1)
 if(i%10===0){let t=txt(bainha,x-1,-33,i/2,14);t.setAttribute('style','text-anchor:end')}
}
const tambor=group(I,'tambor')
cyl(tambor,101,-107,303,214,'cilindro',7)
path(tambor,'M0 -80L104 -107V107L0 80Z','url(#cilindro)')
path(tambor,'M0 -80L104 -107V107L0 80Z','url(#fibra)')
line(tambor,0,-80,0,80,1.1)
cyl(tambor,111,-107,5,214,'borda')
cyl(tambor,277,-107,121,214,'borda')
box(tambor,280,-105,115,210,'url(#diamante)').setAttribute('opacity',.7)
const graduacoes=[]
for(let i=0;i<ND;i++){
 const g=group(tambor,'divisao'+i)
 const len=i%5?24:44
 line(g,0,0,len,0,1.4)
 if(i%5===0)txt(g,68,6,i,19)
 graduacoes.push(g)
}
const cat=group(I,'catraca')
cyl(cat,402,-73,26,146);cyl(cat,428,-49,34,98,'borda')
cyl(cat,458,-65,117,130,'cilindro',9)
cyl(cat,574,-48,9,96,'borda')
for(let i=0;i<48;i++){
 let g=group(cat,'ranhura'+i)
 line(g,465,0,569,0,3,'#202726',.85)
 line(g,465,1.6,569,1.6,1,'white',.8)
}

 const VN=bainha,vl=[];if(V3){for(let j=0;j<=10;j++){const y=Math.max(-67,-80*Math.sin(0.9*j*2*Math.PI/50));vl.push(line(VN,514,y,822,y,1.1));if(j%2===0&&j<10){const t=txt(VN,511,y+4,j,11);t.setAttribute('style','text-anchor:end');}}}
geo={S:12,ND,V3,VN,vl,eixo,tambor,cat,pin,graduacoes,rd:[...Array(48)].map((_,i)=>$('ranhura'+i))};geo.view=[-240,-179,1680,595];
}
function updMic(){const v=val(),x=v*12,{V3,VN,vl}=geo,{eixo,tambor,cat,pin,graduacoes,rd}=geo,mv=(gg,a)=>gg.setAttribute('transform','translate('+a+' 0)');
 mv(eixo,x);mv(tambor,520+x);mv(cat,520+x);pin.setAttribute('transform','translate('+x/2+' 0) scale('+v+')');
 const ND=geo.ND,pp=v*100,fase=pp%ND;if(V3){const dg=st.n.mic%10,tr=st.mode==='tre'&&!st.hide;vl.forEach((l,j)=>{const h=tr&&j===dg;l.setAttribute('stroke',h?RED:'#222825');l.setAttribute('stroke-width',h?2.6:1.2);});}graduacoes.forEach((gg,i)=>{const a=(fase-i)*2*Math.PI/ND,c=Math.cos(a),s=Math.sin(a);gg.setAttribute('display',c>0?'inline':'none');gg.setAttribute('transform','matrix(1 '+(27*s/104)+' 0 '+Math.abs(c)+' 0 '+80*s+')');});
 rd.forEach((gg,i)=>{const a=2*Math.PI*(i/48+fase/ND);gg.setAttribute('display',Math.cos(a)>0?'inline':'none');gg.setAttribute('transform','translate(0 '+64*Math.sin(a)+') scale(1 '+Math.abs(Math.cos(a))+')');});
 geo.zoom=[520+x-420,-118,780,236];}
function drawRel(){
 const K=gkit();const {g,el,line,part,txt,group,move,rotate,box,disc,path,cyl,I}=K;
 const $=id=>document.getElementById(id);
function mostrador(parent,x,y,contador){
 const d=group(parent,'mostrador','translate('+x+' '+y+')')
 disc(d,0,5,305,'#373d40')
 disc(d,0,0,303,'url(#metal)','#30373a',2)
 for(let i=0;i<240;i++){
  let a=i*Math.PI/120,c=Math.cos(a),s=Math.sin(a)
  line(d,c*288,s*288,c*302,s*302,3,'#373f40')
  line(d,c*289-s*2,s*289+c*2,c*302-s*2,s*302+c*2,1.4,'#f2f5ef')
 }
 disc(d,0,0,289,'url(#borda)','#363a3a',2)
 disc(d,0,0,279,'url(#grafite)')
 disc(d,0,0,267,'#b2b6b2','#101514',3)
 disc(d,0,2,261,'#fbfaf2','#d5d5cc',4)
 const marks=group(d,'graduacoes')
 for(let i=0;i<100;i++){
  const a=i*Math.PI/50,s=Math.sin(a),c=-Math.cos(a),r=i%10?i%5?230:218:207
  line(marks,r*s,r*c,250*s,250*c,i%5?2.3:4)
  if(i%10===0)txt(d,180*s,180*c+11,i,34)
 }
 for(const a of [-29,29]){
  const b=group(d,a<0?'limiteInferior':'limiteSuperior','rotate('+a+')')
  path(b,'M-14 -304H14L12 -276L0 -250L-12 -276Z','#ad392c','#641d16',2)
  line(b,-9,-295,9,-295,3,'#fbc2a7')
 }
 logo(d,-55,-150,110,false,.75);txt(d,0,-85,contador?'0,01 mm':fmt(cfg().step,2)+' mm',23);txt(d,0,-55,contador?'0–10 mm':cfg().rev+' mm / volta',18)
 if(contador){
  let sub=group(d,'contador','translate(0 94)')
  disc(sub,0,0,69,'#ebece5','#626969',2)
  disc(sub,0,0,66,'#f6f5ed','#fff',2)
  for(let i=0;i<=50;i++){
   let a=(i*6-150)*Math.PI/180,s=Math.sin(a),c=-Math.cos(a),r=i%5?56:50
   line(sub,s*r,c*r,s*63,c*63,i%5?1.1:2)
   if(i%5===0)txt(sub,s*39,c*39+5,i/5,15)
  }
  let h=group(sub,'ponteiroVoltas')
  path(h,'M0 -59L4 10H-4Z','#181d1f');disc(sub,0,0,6,'url(#metal)','#333')
 }else txt(d,0,102,'0–150 mm',22)
 let p=group(d,'ponteiro')
 path(p,'M0 -249L4 -156L6 -10L5 39Q16 66 10 79Q0 87 -10 79Q-16 66 -5 39L-6 -10L-4 -156Z','#111516')
 disc(p,0,67,5,'#faf9f0')
 disc(d,0,0,18,'#161a19');disc(d,0,0,12,'url(#metal)');disc(d,0,0,6,'#484e4b')
 path(d,'M-251 -42A255 255 0 0 1 192 -168Q-71 -169 -233 104Z','url(#vidro)').setAttribute('opacity',.15)
 path(d,'M-247 -52A253 253 0 0 1 -57 -246','none','white',5).setAttribute('opacity',.68)
}
const mesa=group(I,'mesa')
part(mesa,'M-390 590H390L433 628H-433Z','regua')
part(mesa,'M-433 628H433V682H-433Z','grafite')
line(mesa,-431,630,431,630,3,'#9ba6af')
const bloco=group(I,'peca')
box(bloco,-177,0,354,12,'url(#metal)')
box(bloco,-177,0,354,12,'url(#fibra)')
line(bloco,-177,.4,177,.4,.8,'#454c4a')
const ponta=group(I,'fuso')
part(ponta,'M-15 240H15V526H-15Z')
part(ponta,'M-20 519H20V548L10 564H-10L-20 548Z','inox')
for(let i=0;i<5;i++)line(ponta,-19,522+i*5,19,522+i*5,1.6)
disc(ponta,0,577,13,'url(#metal)')
part(I,'M-40 267H40V399H-40Z')
part(I,'M-47 285H47V320H-47Z','inox')
part(I,'M-24 399H24V412H-24Z','trava')
part(I,'M-48 -296V-447H48V-296Z','metal')
part(I,'M-56 -292V-320H56V-292Z','inox')
part(I,'M-49 -451H49V-434H-49Z','trava')
for(let i=-45;i<49;i+=5)line(I,i,-450,i,-435,2,'#ddd')
mostrador(I,0,0,true)

 geo={S:40,ponta,bloco,ptr:$('ponteiro'),pv:$('ponteiroVoltas')};geo.view=[-480,-490,960,1220];
}
function updRel(){const v=val(),n=Math.round(v*100),x=n*12/100;geo.ponta.setAttribute('transform','translate(0 '+(-x)+')');geo.bloco.setAttribute('transform','translate(0 '+(590-x)+') scale(1 '+v+')');geo.ptr.setAttribute('transform','rotate('+(n*3.6)+')');geo.pv.setAttribute('transform','rotate('+(-150+v*30)+')');geo.zoom=[-315,-315,630,630];}

const DRAW={paq:[drawPaq,updPaq],prel:[drawPrel,updPrel],mic:[drawMic,updMic],rel:[drawRel,updRel]};

/* ---------- Leitura explicada ---------- */
function steps(){
 const c=cfg(),v=val(),n=st.n[st.ins],f=Math.round(v*100)/100,f3=()=>Math.round(v*1000)/1000,mm=Math.floor((c.step<0.01?f3():f)+1e-9);let s;
 if(st.ins==='paq'&&c.u==='frac'){const m16=Math.floor(n/8),i=n%8;
  s=[['Na escala de polegadas (em cima), veja o último traço antes do zero do nônio. Cada traço é 1/16"',inchTxt(m16*8)],['No nônio de cima, ache o traço alinhado (em vermelho). Cada traço vale 1/128"',i+' × 1/128"'],['Some e simplifique a fração',inchTxt(n)]];}
 else if(st.ins==='paq'&&c.u==='mil'){const m=Math.floor(n/25),i=n%25;
  s=[['Na escala de polegadas (em cima), conte os traços até o zero do nônio. Cada traço vale 0,025"',m+' × 0,025 = '+fmt(m*0.025,3)+'"'],['No nônio de cima, ache o traço alinhado (em vermelho). Cada traço vale 0,001"',i+' × 0,001 = '+fmt(i/1000,3)+'"'],['Some as duas partes',fmt(n/1000,3)+'"']];}
 else if(st.ins==='paq'){const i=coin(),fr=i*c.step;
  s=[['Na régua (escala em mm, embaixo), veja os milímetros inteiros antes do zero do nônio',mm+' mm'],['No nônio, ache o traço que se alinha com um traço da régua (em vermelho)','traço '+i],['Multiplique pela resolução ('+c.lab+')',i+' × '+fmt(c.step,2)+' = '+fmt(fr,2)+' mm'],['Some as duas partes',fmt(f,2)+' mm']];}
 else if(st.ins==='prel'&&c.rev===2){const t=Math.round((f-mm)/0.02);
  s=[['Na régua, veja os milímetros inteiros antes da borda do cursor (seta vermelha)',mm+' mm'],['No relógio, leia a fração direto: cada número vale 0,1 mm e cada traço 0,02 mm. O mostrador tem duas metades de 0 a 0,9 (uma volta = 2 mm)',t+' × 0,02 = '+fmt(t*0.02,2)+' mm'],['Some as duas partes',fmt(f,2)+' mm']];}
 else if(st.ins==='prel'){const t=Math.round((f-mm)*100);
  s=[['Na régua, veja os milímetros inteiros antes da borda do cursor (seta vermelha)',mm+' mm'],['No relógio, leia o traço do ponteiro. Cada traço vale 0,01 mm (uma volta = 1 mm)',t+' × 0,01 = '+fmt(t/100,2)+' mm'],['Some as duas partes',fmt(f,2)+' mm']];}
 else if(st.ins==='mic'&&c.step<0.01){const half=(f3()-mm)>=0.5-1e-9,t=Math.floor(Math.round((f3()-mm-(half?0.5:0))*1000)/10+1e-9),d=n%10;
  s=[['Na bainha, conte os milímetros inteiros visíveis (traços de cima)',mm+' mm'],['Veja se o traço de meio milímetro já apareceu (traços de baixo)',half?'+ 0,500 mm':'+ 0,000 mm'],['No tambor, leia o traço que fica logo abaixo da linha da bainha (× 0,01 mm)',t+' × 0,01 = '+fmt(t/100,3)+' mm'],['No nônio da bainha (linhas 0 a 10 junto ao tambor), ache a linha que coincide com um traço do tambor (em vermelho). Cada linha vale 0,001 mm',d+' × 0,001 = '+fmt(d/1000,3)+' mm'],['Some tudo',fmt(f3(),3)+' mm']];}
 else if(st.ins==='mic'){const half=(f-mm)>=0.5-1e-9,t=Math.round((f-mm-(half?0.5:0))*100);
  s=[['Na bainha, conte os milímetros inteiros visíveis (traços de cima)',mm+' mm'],['Veja se o traço de meio milímetro já apareceu (traços de baixo)',half?'+ 0,50 mm':'+ 0,00 mm'],['No tambor, leia o traço alinhado com a linha da bainha (× 0,01 mm)',t+' × 0,01 = '+fmt(t/100,2)+' mm'],['Some tudo',fmt(f,2)+' mm']];}
 else{const t=Math.round((f-mm)*100);
  s=[['No contador pequeno, veja quantas voltas completas (cada volta = 1 mm)',mm+' mm'],['No ponteiro grande, leia o traço. Cada traço vale 0,01 mm',t+' × 0,01 = '+fmt(t/100,2)+' mm'],['Some as duas partes',fmt(f,2)+' mm']];}
 $('r-steps').innerHTML=s.map((x,k)=>'<li><b class="n">'+(k+1)+'</b><span>'+x[0]+'</span><span class="v">'+x[1]+'</span></li>').join('');
 {const t=readTxt(),k=t.indexOf(' (');$('r-val').innerHTML=k<0?t:t.slice(0,k)+'<small class="mm">'+t.slice(k)+'</small>';}
 const h=st.hide;$('r-val').hidden=h;$('r-steps').hidden=h;$('r-hid').hidden=!h;
 $('b-eye').textContent=h?'Mostrar leitura':'Ocultar leitura';$('b-eye').setAttribute('aria-pressed',h);
}
const TIPO={ext:'Medida externa: use os bicos de baixo. Encoste a face fixa na peça e feche o cursor até tocar o outro lado, sem forçar.',int:'Medida interna: use as orelhas de cima. Coloque-as dentro do furo e abra o cursor até tocarem as paredes, com o paquímetro centralizado.',prof:'Profundidade: apoie a ponta da régua na borda do furo e mova o cursor até a haste tocar o fundo, com o paquímetro bem reto.'};
const HOW={
 paq:['Feche o paquímetro e confira se o zero do nônio coincide com o zero da régua.','','Leia na régua o valor inteiro antes do zero do nônio (mm embaixo, polegada em cima).','Procure no nônio o único traço que fica alinhado com um traço da régua.','Multiplique esse traço pela resolução e some com a parte inteira.'],
 prel:['Feche o paquímetro e gire o mostrador até o ponteiro ficar no zero.','Encoste os bicos na peça sem forçar.','Leia na régua os milímetros inteiros antes da borda do cursor.','Leia no relógio os centésimos (cada traço = 0,01 mm; uma volta = 1 mm).','Some as duas leituras.'],
 mic:['Limpe as faces de medição e confira o zero com o micrômetro fechado.','Coloque a peça entre o batente e o fuso e gire o tambor até encostar; use a catraca no final para não apertar demais.','Leia na bainha os milímetros inteiros e veja se o traço de meio milímetro já apareceu.','Leia no tambor o traço alinhado com a linha da bainha (0 a 49).','Some: milímetros + 0,5 (se apareceu) + traço do tambor × 0,01.'],
 rel:['Fixe o relógio num suporte firme, com a haste perpendicular à superfície.','Encoste a ponta na peça de referência com uma pequena pré-carga e gire o aro até o ponteiro ficar no zero.','Leia no contador pequeno as voltas completas (cada volta = 1 mm).','Leia no ponteiro grande os centésimos (cada traço = 0,01 mm).','Some as duas leituras. Para comparar peças, a diferença em relação ao zero é o desvio.']
};
const HOW2={prel002:['Feche o paquímetro e gire o mostrador até o ponteiro ficar no zero.','Encoste os bicos na peça sem forçar.','Leia na régua os milímetros inteiros antes da borda do cursor.','Leia no relógio a fração direto: o mostrador tem duas metades numeradas de 0 a 0,9 (cada metade = 1 mm), cada número vale 0,1 mm e cada traço 0,02 mm.','Some as duas leituras.'],
mic0001:['Limpe as faces de medição e confira o zero com o micrômetro fechado.','Coloque a peça entre o batente e o fuso e gire o tambor até encostar; use a catraca no final.','Leia na bainha os milímetros inteiros e veja se o traço de meio milímetro já apareceu.','Leia no tambor o traço logo abaixo da linha da bainha (cada traço = 0,01 mm).','No nônio da bainha, ache a linha (0 a 10) que coincide com um traço do tambor: cada linha = 0,001 mm. Some tudo.']};
const NAME={paq:'paquímetro',prel:'paquímetro com relógio',mic:'micrômetro',rel:'relógio comparador'};

/* ---------- Tela ---------- */
function render(){
 ['paq','prel','mic','rel'].forEach(k=>$('t-'+k).setAttribute('aria-selected',st.ins===k));
 $('m-tre').setAttribute('aria-pressed',st.mode==='tre');$('m-des').setAttribute('aria-pressed',st.mode==='des');
 const R=RES[st.ins];$('res').innerHTML=Object.keys(R).map(k=>'<button data-r="'+k+'" aria-pressed="'+(st.res[st.ins]===k)+'">'+R[k].lab+'</button>').join('');
 $('resbox').style.display=Object.keys(R).length>1?'':'none';$('tipobox').style.display=st.ins==='paq'?'':'none';
 [...$('tipo').children].forEach(b=>b.setAttribute('aria-pressed',st.tipo===b.dataset.t));
 DRAW[st.ins][0]();
 const rg=$('rg');rg.min=0;rg.max=maxN();rg.step=1;
 $('h-title').textContent='Resumo: como usar o '+NAME[st.ins];
 const hw=(st.ins==='prel'&&st.res.prel==='002'?HOW2.prel002:st.ins==='mic'&&st.res.mic==='0001'?HOW2.mic0001:HOW[st.ins]).slice();if(st.ins==='paq')hw[1]=TIPO[st.tipo];
 $('how').innerHTML=hw.map(t=>'<li>'+t+'</li>').join('');
 $('hint').textContent=st.mode==='des'?'Leia a medida na lupa e responda abaixo.':'Arraste o instrumento ou a lupa para os lados, ou use os botões.';
 $('ctl').style.display=st.mode==='des'?'none':'';
 $('c-read').hidden=st.mode==='des';$('c-chal').hidden=st.mode!=='des';
 const c=cfg();$('ans').placeholder=c.u==='frac'?'Ex.: 1 23/64':c.u==='mil'?'Ex.: 0,725':'Ex.: 23,45';
 upd();
}
function upd(){
 st.n[st.ins]=Math.max(0,Math.min(maxN(),st.n[st.ins]));
 DRAW[st.ins][1]();
 $('rg').value=st.n[st.ins];steps();
 svg.setAttribute('viewBox',geo.view.join(' '));const big=st.ins==='paq'||st.ins==='prel';{const pb=document.getElementById('pbox');if(pb){pb.hidden=!(st.ins==='paq'&&st.tipo==='prof');if(geo.XE)document.getElementById('pz').setAttribute('viewBox',(geo.XE-420)+' -40 1180 400');}}svg.style.maxHeight=big?'620px':st.ins==='rel'?'560px':'';svg.setAttribute('preserveAspectRatio',big?'xMinYMid meet':'xMidYMid meet');zm.setAttribute('viewBox',geo.zoom.join(' '));
 snap();
}

/* ---------- Arrastar e teclado ---------- */
let drag=null;
[svg,zm].forEach(sv=>{
 sv.addEventListener('pointerdown',e=>{if(st.mode==='des')return;const m=sv.getScreenCTM();drag={sv,x:e.clientX,k:m?m.a:1,n:st.n[st.ins]};sv.setPointerCapture(e.pointerId);e.preventDefault();});
 sv.addEventListener('pointermove',e=>{if(!drag||drag.sv!==sv)return;const d=(e.clientX-drag.x)/drag.k/geo.S;st.n[st.ins]=drag.n+Math.round(d/cfg().step);upd();});
 const end=()=>{drag=null;};sv.addEventListener('pointerup',end);sv.addEventListener('pointercancel',end);
});
const big=()=>{const c=cfg();return c.u==='frac'?8:c.u==='mil'?25:Math.round(1/c.step);};
const move=d=>{st.n[st.ins]+=d;upd();};
document.addEventListener('keydown',e=>{if(st.mode==='des'||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move((e.key==='ArrowRight'?1:-1)*(e.shiftKey?big():1));}});
$('b-').onclick=()=>move(-1);$('b+').onclick=()=>move(1);$('b-big-').onclick=()=>move(-big());$('b-big+').onclick=()=>move(big());
$('rg').oninput=e=>{st.n[st.ins]=+e.target.value;upd();};
['paq','prel','mic','rel'].forEach(k=>$('t-'+k).onclick=()=>{st.ins=k;if(st.mode==='des')newChal();render();});
$('m-tre').onclick=()=>{st.mode='tre';render();};$('m-des').onclick=()=>{st.mode='des';newChal();render();};
$('b-eye').onclick=()=>{st.hide=!st.hide;upd();};
$('tipo').onclick=e=>{const b=e.target.closest('button');if(!b)return;st.tipo=b.dataset.t;if(st.mode==='des')newChal();render();};
$('res').onclick=e=>{const b=e.target.closest('button');if(!b)return;const old=val();st.res[st.ins]=b.dataset.r;st.n[st.ins]=Math.round(old/cfg().step);if(st.mode==='des')newChal();render();};

/* ---------- Desafio ---------- */
const PCS={paq:['tarugo de nylon','barra de inox','eixo trefilado','tarugo de poliacetal','barra de latão'],prel:['tarugo de nylon','barra de alumínio','eixo de aço 1045'],mic:['pino retificado','eixo de inox','bucha de bronze'],rel:['peça usinada','calço de aço','bloco de bronze']};
function newChal(){
 const c=cfg(),lo=Math.round((st.ins==='rel'?0.2:2)/c.step),hi=maxN()-Math.round((st.ins==='rel'?0.2:1)/c.step);
 st.n[st.ins]=lo+Math.floor(Math.random()*(hi-lo));
 $('ans').value='';$('fb').className='fb';$('fb').textContent='';
 const l=PCS[st.ins],pc=l[Math.floor(Math.random()*l.length)];
 $('ch-txt').textContent=st.ins==='paq'&&st.tipo==='int'?'Qual é o diâmetro interno do furo da bucha?':st.ins==='paq'&&st.tipo==='prof'?'Qual é a profundidade do furo?':st.ins==='rel'?'Peça: '+pc+'. Qual é a leitura do relógio?':'Peça: '+pc+'. Qual é a medida?';
}
function parseAns(s){
 s=s.trim().replace(/["”]|pol|mm/gi,'').trim();const c=cfg();
 if(c.u==='frac'){let m=s.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);if(m)return (+m[1]+m[2]/m[3])*128;m=s.match(/^(\d+)\s*\/\s*(\d+)$/);if(m)return m[1]/m[2]*128;const d=parseFloat(s.replace(',','.'));return isNaN(d)?null:d*128;}
 const d=parseFloat(s.replace(',','.'));if(isNaN(d))return null;return c.u==='mil'?d*1000:d/c.step;
}
$('f-ans').addEventListener('submit',e=>{
 e.preventDefault();const a=parseAns($('ans').value);
 if(a==null){$('fb').className='fb no';$('fb').textContent='Digite um número, por exemplo '+$('ans').placeholder.slice(5)+'.';return;}
 const ok=Math.abs(a-st.n[st.ins])<0.5;
 st.tot++;if(ok){st.ok++;st.seq++;}else st.seq=0;
 $('s-ok').textContent=st.ok;$('s-tot').textContent=st.tot;$('s-seq').textContent=st.seq;
 $('fb').className='fb '+(ok?'ok':'no');
 $('fb').textContent=ok?'Correto! A medida é '+readTxt()+'.':'Não foi dessa vez. A medida certa é '+readTxt()+'. Toque em Aprender para ver a leitura passo a passo nesta mesma posição.';
 snap();
});
$('b-next').onclick=()=>{newChal();upd();};

/* ---------- Guardar estado ---------- */
function snap(){window.claude?.hot?.snapshot?.(()=>({ins:st.ins,tipo:st.tipo,mode:st.mode,res:st.res,n:st.n,ok:st.ok,tot:st.tot,seq:st.seq}));}
function start(d){
 if(d&&d.ins&&DRAW[d.ins]){st.ins=d.ins;st.tipo=d.tipo||'ext';st.mode=d.mode||'tre';if(d.res)for(const k in RES)if(d.res[k]&&RES[k][d.res[k]])st.res[k]=d.res[k];Object.assign(st.n,d.n||{});st.ok=d.ok|0;st.tot=d.tot|0;st.seq=d.seq|0;}
 render();
 $('s-ok').textContent=st.ok;$('s-tot').textContent=st.tot;$('s-seq').textContent=st.seq;
}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}


(()=>{const d=document.getElementById('drag'),off=()=>d.classList.add('off');
document.getElementById('svg').addEventListener('pointerdown',off,{once:true});
['rg','b-','b+','b-big-','b-big+','m-des'].forEach(i=>document.getElementById(i).addEventListener('click',off));
document.getElementById('rg').addEventListener('input',off);document.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow'))off();});})();
(()=>{const v=document.getElementById('r-val'),box=document.getElementById('live'),o=document.getElementById('live-v'),cr=document.getElementById('c-read');
const sync=()=>{o.textContent=v.textContent;box.hidden=v.hidden||cr.hidden;};
new MutationObserver(sync).observe(v,{childList:true,characterData:true,subtree:true,attributes:true});new MutationObserver(sync).observe(cr,{attributes:true});sync();})();

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
