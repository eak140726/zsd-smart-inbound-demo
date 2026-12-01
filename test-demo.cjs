const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const nodes=new Map(), storage=new Map();
const element=()=>({innerHTML:'',textContent:'',value:'',style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},showModal(){},close(){}});
const ctx=vm.createContext({console,crypto:require('node:crypto').webcrypto,structuredClone,document:{getElementById(id){if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)},documentElement:element(),body:element()},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},window:{scrollTo(){},print(){}},navigator:{},location:{protocol:'file:'},setTimeout:()=>0,clearTimeout(){},confirm:()=>true,Date,Math});
let src=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];
vm.runInContext(src,ctx);
function test(code){vm.runInContext(code,ctx)}
test("if(metrics().length!==8||items('DEMO-001').length!==69)throw Error('dashboard or fixture')");
test("go(2);draft('DEMO-001|DEMO-SKU-001','count','195');saveAll();if(total(find('DEMO-001|DEMO-SKU-001'))!==195)throw Error('save')");
test("draft('DEMO-001|DEMO-SKU-001','count','5');saveAll();if(total(find('DEMO-001|DEMO-SKU-001'))!==200)throw Error('increment')");
test("draft('DEMO-001|DEMO-SKU-002','count','0');saveAll();if(!find('DEMO-001|DEMO-SKU-002').checked)throw Error('zero check')");
test("draft('DEMO-001|DEMO-SKU-003','count','1');draft('DEMO-001|DEMO-SKU-003','damage','1');saveAll();if(find('DEMO-001|DEMO-SKU-003').checked)throw Error('damage evidence bypass')");
test("go(1);selectAll();trashSelected();if(active().length!==0)throw Error('trash');trashView=true;selectAll();trashSelected();if(active().length!==5)throw Error('restore')");
test("go(2);order='DEMO-001';printPage();if(db.reports[0].pages!==4)throw Error('pagination');");
test("for(let i=0;i<10;i++)go(i)");
console.log('PASS: 8 metrics, 69 SKU, incremental count, zero check, damage evidence, bulk trash/restore, 4 planned pages, all 10 screens render');
