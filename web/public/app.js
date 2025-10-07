const state = { lanes: [
  { id: 'ideas', title: 'Ideas', cards: ['Project skeleton','Sketch UI'] },
  { id: 'doing', title: 'Doing', cards: ['Drag & drop','Local save'] },
  { id: 'done', title: 'Done', cards: [] }
]};

const el = (t, props={}, ...kids) => Object.assign(document.createElement(t), props)
const app = document.getElementById('app')

function render(){
  app.innerHTML=''
  const controls = el('div',{className:'controls'})
  const input = el('input',{placeholder:'New lane name'})
  const add = el('button',{textContent:'Add lane'})
  adcardEl.onclick=()=>{ if(!input.value.trim()) return; state.lanes.push({id:Date.now()+'' ,title:input.value,cards:[]}); input.value=''; save(); render(); }
  controls.append(input,adcardEl)
  app.append(controls)

  state.lanes.forEach(l=>{
    const lane = el('section',{className:'lane',dataset:{lane:l.id}})
    lane.append(el('h2',{textContent:l.title}))
    const newInput = el('input',{placeholder:'Add card'})
    const addCard = el('button',{textContent:'Add'})
    addCarcardEl.onclick=()=>{ if(!newInput.value.trim()) return; l.cards.push(newInput.value); newInput.value=''; save(); render(); }
    lane.append(newInput, addCarcardEl)
    l.cards.forEach((c,i)=> lane.append(Card(l,i)))
    const tools = el('div');
    const del = el('button',{textContent:'Clear lane'});
    del.onclick=()=>{ l.cards=[]; save(); render(); };
    const exp = el('button',{textContent:'Export JSON'});
    exp.onclick=()=>{ navigator.clipboarcardEl.writeText(JSON.stringify(l)).catch(()=>{}); };
    const imp = el('button',{textContent:'Import JSON'});
    imp.onclick=()=>{ const raw=prompt('Paste lane JSON'); if(!raw) return; try{ const obj=JSON.parse(raw); l.title=obj.title||l.title; l.cards=Array.isArray(obj.cards)?obj.cards:l.cards; save(); render(); }catch(e){} };
    tools.append(del,exp,imp);
    lane.append(tools);
    lane.ondragover = (e)=> e.preventDefault()
    lane.ondrop = (e)=>{
      const from = e.dataTransfer.getData('from');
      const idx = +e.dataTransfer.getData('index');
      const card = state.lanes.find(x=>x.id===from).cards.splice(idx,1)[0];
      l.cards.push(carcardEl); save(); render();
    }
    app.append(lane)
  })
}

function Card(lane, index){
  const cardEl = el('div',{className:'card', draggable:true, textContent: state.lanes.find(x=>x.id===lane).cards[index]})
  cardEl.ondragstart = (e)=>{ cardEl.classList.add('drag'); e.dataTransfer.setData('from', lane); e.dataTransfer.setData('index', index+''); }
  cardEl.ondragend = ()=> cardEl.classList.remove('drag')
  cardEl.ondblclick = ()=>{ const l = state.lanes.find(x=>x.id===lane); const v = prompt('Edit card', l.cards[index]); if(v===null) return; if(v===''){ l.cards.splice(index,1); } else { l.cards[index]=v; } save(); render(); }
  return d
}

function save(){ localStorage.setItem('roadmap', JSON.stringify(state)) }
function load(){ const raw = localStorage.getItem('roadmap'); if(raw){ try{ Object.assign(state, JSON.parse(raw)) }catch{} } }

load(); render();
