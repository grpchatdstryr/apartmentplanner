/* runs the app's real code in node, without a page: the plan part of main.js, the wall math in floor.js, and plancheck.js */
const fs=require("fs"),path=require("path"),vm=require("vm"),root=path.join(__dirname,"..");
const read=f=>fs.readFileSync(path.join(root,f),"utf8"),cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw new Error(`main.js changed: can't find "${i<0?a:b}"`);return s.slice(i,j)};
module.exports=(units="ft")=>{const m=read("main.js"),box=vm.createContext({console,localStorage:{getItem:k=>k==="apt3d-units"?units:null,setItem(){}},navigator:{language:"en-US"}});
  const run=(code,file)=>new vm.Script(code,{filename:file}).runInContext(box);
  run("let sel=null;const plan=()=>null;",'stubs');
  run(cut(m,"const FLOORS=","/* fill in missing parts"),"main.js");run(cut(m,"const matesOf=","let FRESH=false"),"main.js");
  run(cut(m,"function unitOf(","/* room width/depth on the card"),"main.js");
  run(read("floor.js"),"floor.js");run(read("plancheck.js"),"plancheck.js");
  return new Proxy({},{get:(_,k)=>run(String(k),"get"),has:()=>true})};
