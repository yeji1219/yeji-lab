const fs=require('fs');
fs.mkdirSync('dist',{recursive:true});
if(process.env.VERCEL_ENV==='preview'){
 fs.mkdirSync('dist/bluff',{recursive:true});
 fs.copyFileSync('index.html','dist/index.html');
 const game=fs.readFileSync('bluff.html','utf8').replace('</body>','<a aria-label="앱 목록" href="/" style="position:fixed;top:calc(env(safe-area-inset-top) + 76px);left:10px;color:#fff2cf;background:#321822a0;border-radius:22px;padding:10px 12px;z-index:6;font:700 12px system-ui;text-decoration:none">‹ Lab</a></body>');
 fs.writeFileSync('dist/bluff/index.html',game);
}else fs.writeFileSync('dist/index.html','<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Private</title>비공개 테스트 공간입니다.');
