import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
mkdirSync('docs', {recursive:true});
const data=path=>read(path).toString('base64');
const f='./assets/fonts/';
const files=['core','nature','campus','plan','land','atlas','cast','explore','fight','interface','sound','main'];
const js=files.map(n=>"\n// • "+n+"\n"+read('src/'+n+'.js','utf8')).join('');
const fonts=['latin','extra'].map((set,i)=>'@font-face {font-family: Bell;src:url(data:font/woff2;base64,'+data(f+'fusion-pixel-12px-proportional-sc-'+set+'-400-normal.woff2')+') format("woff2");'+(!i?'unicode-range:U+20-7E;':'unicode-range:U+80-FFFF;')+'}').join('\n');
const sound=['brook','thorn'].map(n=>'data:audio/mpeg;base64,'+data('assets/music/'+n+'.mp3'));
write('docs/index.html',`<!DOCTYPE html>
<html lang="zh-CN"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#173245">
<link rel="icon" href="data:,">
<title>风铃物语 · 高桥园奇遇</title>
<style>
html,body{margin:0;background:#163c41;overflow:hidden;overscroll-behavior:none;touch-action:none;user-select:none;-webkit-user-select:none}
canvas{display:block;position:fixed;inset:0;width:100%;height:100%;outline:none;-webkit-tap-highlight-color:transparent;touch-action:none;image-rendering:pixelated}
${fonts}
</style></head>
<body><canvas id="game" tabindex="0" aria-label="风铃物语。方向键或 WASD 移动，空格交互，G 校园图，Esc 打开菜单。也可以点地面移动，点人物对话。">请使用支持 Canvas 的浏览器。</canvas>
<script>
"use strict";
(()=>{
const musicURLs=${JSON.stringify(sound)};
${js}
})();
</script>
<!-- Embedded font · Fusion Pixel 12px SC · Fontsource
${read(f+'LICENSE','utf8')}
-->
</body></html>`);
