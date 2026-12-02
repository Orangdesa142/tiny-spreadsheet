import fs from'node:fs';
const VE={e:'#VALUE!'},DE={e:'#DIV/0!'},RE={e:'#REF!'},NE={e:'#NAME?'},AE={e:'#N/A'},UE={e:'#NUM!'},CE={e:'#CIRC!'},fl=Math.floor;
const ie=v=>v&&v.e!==undefined;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Z][1-9]\d{0,2}(?::[A-Z][1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|([<>=]{1,2}|[-+*/^&%(),]))/g;
const cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rg=(p,q)=>[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];
function ps(s){let t=[...s.matchAll(TK)],i=0;
const o=v=>t[i]?.[5]===v,bn=(n,a)=>()=>{let x=n();while(t[i]&&a.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x};
const pr=()=>{let q=t[i++];if(q[1])return['l',+q[1]];if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]){let[p,r=p]=q[3].split(':').map(cl);return[r===p?'r':'g',...rg(p,r)]}
if(q[4]){let w=q[4].toUpperCase();if(o('(')){let a=[];for(i++;!o(')');o(',')&&i++)a.push(cp());i++;return['f',w,a]}return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['n',w]}
let e=cp();i++;return e};
const up=()=>{let a=o('-')||o('+')?['u',t[i++][5],up()]:pr();while(o('%')){i++;a=['p',a]}return a};
const cp=bn(bn(bn(bn(bn(up,'^'),'*/'),'+-'),'&'),'=<><><=>=');return cp()}
function wb(t){let C={},O=[];for(let ln of t.split('\n')){if(!ln)continue;let[R,s]=ln.split('\t'),[c,r]=cl(R),y={c,r};
if(s[0]==='='){let f=s.slice(1).replace(/\$/g,'');y.a=ps(f);y.s=f;O.push([R,c,r])}else y.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C[r<<5|c]=y}
let F=Object.values(C).filter(x=>x.a);
for(let f of F){let s=new Set;for(let m of f.s.matchAll(TK)){if(m[3]){let[p,q=p]=m[3].split(':').map(cl),[a,b,c,d]=rg(p,q);for(let g of F)if(g.c>=a&&g.c<=c&&g.r>=b&&g.r<=d)s.add(g)}}f.dp=[...s]}
for(let f of F){let s=new Set([f]),q=[...f.dp],v;while(v=q.pop()){if(v===f){f.circ=1;break}if(!s.has(v)){s.add(v);q.push(...v.dp)}}}
const gv=(c,r)=>{let x=C[r<<5|c];if(!x)return null;if(!x.a)return x.v;if(x.circ)return CE;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>v===+v?v:v===null?0:ie(v)?v:typeof v==='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):VE)(NR.exec(v));
const T=v=>v===+v?(v===0?'0':''+ +v.toPrecision(15)):v===null?'':v.slice?v:ie(v)?v:v?'TRUE':'FALSE';
const B=v=>v===!0||v===!1?v:ie(v)?v:v===null?!1:v===+v?v!==0:(u=>u==='TRUE'?!0:u==='FALSE'?!1:VE)(v.toUpperCase());
const od=(a,b)=>{a=a??(b===+b?0:b!=null&&b.slice?'':!1);b=b??(a===+a?0:a!=null&&a.slice?'':!1);let x=a===+a?0:a.slice?1:2,y=b===+b?0:b.slice?1:2;if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=n=>n.length>4?[n[1],n[2],n[3],n[4]]:null;
const cs=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const ns=a=>{let o=[];for(let x of a){let q=rc(x),v;if(q){for(v of cs(q)){if(ie(v))return v;if(v===+v)o.push(v)}}else{if(ie(v=N(ev(x))))return v;o.push(v)}}return o};
const fi=x=>isFinite(x)?x:UE,W=a=>{let v=N(ev(a));return ie(v)?v:Math.trunc(v)};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k],o;if(x==null||ie(x)||typeof x!==typeof v)continue;o=od(x,v);if(!t&&!o)return k;if(t&&(t<0?o>=0:o<=0))f=k;else if(t)break}return f};
const bd=(q,r,c)=>r<1||c<1?VE:r>q[3]-q[1]+1||c>q[2]-q[0]+1?RE:0;
const sd=(a,l)=>{let t=T(ev(a[0]));if(ie(t))return t;let n=a.length===2?W(a[1]):1;if(ie(n))return n;if(n<0)return VE;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{let n=N(ev(a[0]));if(ie(n))return n;if((n=fl(n))<61||n>2958465)return UE;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEN:11,DATE:33,LEFT:12,RIGHT:12,YEAR:11,MONTH:11,DAY:11};
const R=(a,f)=>{let x=ns(a);return ie(x)?x:f(x)};
const U={
SUM:a=>R(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>R(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):DE),
MIN:a=>R(a,x=>x.length?Math.min(...x):0),
MAX:a=>R(a,x=>x.length?Math.max(...x):0),
COUNT(a){let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cs(q))n+=v===+v;continue}let v=ev(x);n+=v===+v||v===!0||v===!1||v&&v.slice&&!ie(N(v))}return n},
IF(a){let c=B(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):!1},
VLOOKUP(a){let v=ev(a[0]);if(ie(v))return v;if(v===null)return AE;let q=rc(a[1]);if(!q)return VE;let c=W(a[2]);if(ie(c))return c;let p=a.length===4?B(ev(a[3])):!0;if(ie(p))return p;let e=bd(q,1,c);if(e)return e;let k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?AE:gv(q[0]+c-1,q[1]+k)},
INDEX(a){let q=rc(a[0]);if(!q)return VE;let r=W(a[1]);if(ie(r))return r;let c=1;if(a.length===3){c=W(a[2]);if(ie(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}let e=bd(q,r,c);if(e)return e;return gv(q[0]+c-1,q[1]+r-1)},
MATCH(a){let v=ev(a[0]);if(ie(v))return v;if(v===null)return AE;let q=rc(a[1]);if(!q)return VE;let t=a.length===3?W(a[2]):1;if(ie(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return AE;let k=lk(v,cs(q),t);return k<0?AE:k+1},
CONCAT(a){let s='';for(let x of a){let q=rc(x);for(let v of q?cs(q):[ev(x)]){let t=T(v);if(ie(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN(a){let t=T(ev(a[0]));return ie(t)?t:t.length},
// DATE: setUTCFullYear (Date.UTC geser tahun 0-99 ke 1900-1999)
DATE(a){let p=a.map(W);for(let v of p)if(ie(v))return v;if(p[0]<1900||p[0]>9999)return UE;let o=p[0]*12+p[1]-1,u=fl(o/12),s=new Date(0);s.setUTCFullYear(u,o-u*12,1);s=s/864e5+25569+p[2]-1;return!isFinite(s)||s<61||s>2958465?UE:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bi(op,a,b){if(op==='&'){let s=T(a);if(ie(s))return s;let t=T(b);return ie(t)?t:s+t}
if('<=>'.includes(op[0])){if(ie(a))return a;if(ie(b))return b;let o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
let x=N(a);if(ie(x))return x;let y=N(b);if(ie(y))return y;let p=x**y,r={'+':x+y,'-':x-y,'*':x*y,'/':y===0?DE:x/y,'^':x===0?(y===0?UE:y<0?DE:0):p!==p?UE:p}[op];return ie(r)?r:fi(r)}
function ev(n){switch(n[0]){case'l':return n[1];case'r':return gv(n[1],n[2]);case'g':return VE;case'n':return NE;
case'u':{let v=ev(n[2]);if(n[1]==='+')return v;let x=N(v);return ie(x)?x:-x||0}
case'p':{let x=N(ev(n[1]));return ie(x)?x:x/100}
case'f':{let f=U[n[1]],a=n[2],r=f&&AR[n[1]];if(!f)return NE;if(r&&(a.length<(r/10|0)||a.length>r%10))return VE;return f(a)}
default:return bi(n[1],ev(n[2]),ev(n[3]))}}
let fm=v=>ie(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':v==null||v===0?'0':v.slice?JSON.stringify(v):''+v;
return O.map(([R,c,r])=>R+'\t'+fm(gv(c,r))+'\n').join('')}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(let id of fs.readdirSync(I).sort()){let p=O+'/'+id;fs.mkdirSync(p,{recursive:!0});fs.writeFileSync(p+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
