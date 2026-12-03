const fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,"..");
const tpl=fs.readFileSync(path.join(ROOT,"src","template.html"),"utf8");
const data=fs.readFileSync(path.join(ROOT,"data","data.json"),"utf8").replace(/<\//g,"<\\/"); // keep "</script>" inside data from closing the script tag
if(!tpl.includes("/*__DATA__*/null"))throw new Error("no placeholder");
// Same page shell claude.ai adds on publish, so the file runs standalone on GitHub Pages
const HEAD='<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n';
const out=HEAD+tpl.replace("/*__DATA__*/null",()=>data)+"\n</body></html>";
const dest=process.argv[2]||path.join(ROOT,"docs","index.html");
fs.mkdirSync(path.dirname(dest),{recursive:true});
fs.writeFileSync(dest,out);
// Fail the build on a script syntax error
const js=out.match(/<script>([\s\S]*)<\/script>/)[1];
new Function(js);
console.log("OK",out.length,"bytes");
