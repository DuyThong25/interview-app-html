// Gộp dữ liệu câu hỏi: seed.json + bản tiếng Anh + lý thuyết -> data.json
const fs=require("fs"),path=require("path");
const DATA_DIR=path.join(__dirname,"..","data");
const seed=require(path.join(DATA_DIR,"seed.json"));
const {EN,KP_EN,OVERRIDES}=require(path.join(DATA_DIR,"en.js"));
const T={...require(path.join(DATA_DIR,"theory1.js")),...require(path.join(DATA_DIR,"theory2.js"))};
const ascii=s=>/^[\x00-\x7F]+$/.test(s);
const miss=[];
const cards=seed.cards.map(c=>{
  c={...c,...(OVERRIDES[c.id]||{})};
  const en=EN[c.id]; if(!en) miss.push("EN "+c.id);
  const th=T[c.id]; if(!th||!th[0]||!th[1]||!th[1].length) miss.push("THEORY "+c.id);
  const kp=String(c.keypoints||"").split(";").map(p=>p.trim()).filter(Boolean).map(p=>{
    const alts=p.split("|").map(s=>s.trim()).filter(Boolean);
    if(alts.some(ascii)) return alts;
    const hit=alts.map(a=>KP_EN[a.toLowerCase()]).find(Boolean);
    if(!hit){miss.push(c.id+": "+p);return alts}
    return [...alts,hit];
  });
  return {id:c.id,group:c.group,topic:c.topic,q:c.question,short:c.short,full:c.full,lt:th?.[0]||"",hs:th?.[1]||[],life:c.life,code:c.code,kp,prio:c.priority,q_en:en?.[0]||"",short_en:en?.[1]||""};
});
const extra=Object.keys(T).filter(id=>!seed.cards.some(c=>c.id===id));
const quiz=seed.quiz.map(q=>({id:q.id,group:q.group,q:q.question,opts:[q.a,q.b,q.c,q.d],ans:"ABCD".indexOf(String(q.correct).trim().toUpperCase()),explain:q.explain}));
const bad=/tripdata|LockHours|api-hub|agent-service|vna-service|VULogin|_bookingHandler|portal/i;
const leaks=JSON.stringify(cards).match(new RegExp(bad,"gi"));
const stray=JSON.stringify(cards.map(c=>[c.lt,...c.hs])).match(/\*\*[^*]*$|`[^`]*$/g);
console.log("cards",cards.length,"quiz",quiz.length,"badAns",quiz.filter(q=>q.ans<0).length,"leaks",leaks,"extraTheory",extra);
console.log("MISS",miss.length,miss.join("\n"));
fs.writeFileSync(path.join(DATA_DIR,"data.json"),JSON.stringify({cards,quiz}));
