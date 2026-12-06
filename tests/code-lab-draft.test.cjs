const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const html=readFileSync(join(__dirname,'..','index.html'),'utf8');
const logic=html.slice(html.indexOf('const LAB_DRAFT_KEY='),html.indexOf("createCodeEditor('answer');createCodeEditor('labcode');"));
const key='ppl-code-lab-draft';

function fixture(storage=new Map()){
 const editor={value:'print("example")',setSelectionRange(){}};
 const elements={labcode:editor,labDraftStatus:{},saveLabDraft:{},loadLabDraft:{},labresult:{}};
 const confirms=[];
 const config={allow:true,unavailable:false,writeFails:false};
 const vmContext=vm.createContext({
  $:id=>elements[id],busy:false,setCodeEditorMode(){},
  window:{addEventListener(){}},alert(){},
  confirm:message=>(confirms.push(message),config.allow),
  localStorage:{
   getItem:k=>{if(config.unavailable)throw Error();return storage.get(k)??null},
   setItem:(k,v)=>{if(config.writeFails)throw Error();storage.set(k,v)}
  }
 });
 vm.runInContext(logic+'\ninitLabDraft();',vmContext);
 return {editor,elements,confirms,config,storage,vmContext,
  save:()=>elements.saveLabDraft.onclick(),load:()=>elements.loadLabDraft.onclick(),
  dirty:()=>vm.runInContext('labHasUnsavedEdits()',vmContext)};
}

test('saves explicitly and restores the same code after a new page load',()=>{
 const a=fixture();
 assert.equal(a.elements.loadLabDraft.disabled,true);
 const snippet='def score():\n    return "✨"';
 a.editor.value=snippet;
 assert.equal(a.storage.has(key),false);
 a.save();
 assert.equal(a.dirty(),false);
 assert.match(a.elements.labDraftStatus.textContent,/Draft saved. Last saved:/);
 const b=fixture(a.storage);
 assert.notEqual(b.editor.value,snippet);
 b.load();
 assert.equal(b.editor.value,snippet);
 assert.equal(b.confirms.length,0);
 assert.equal(b.dirty(),false);
});

test('asks before replacing an existing draft or unsaved code',()=>{
 const a=fixture();
 a.editor.value='old';
 a.save();
 a.editor.value='new';
 a.config.allow=false;
 a.save();
 assert.equal(JSON.parse(a.storage.get(key)).code,'old');
 a.load();
 assert.equal(a.editor.value,'new');
 assert.equal(a.confirms.length,2);
 a.config.allow=true;
 a.save();
 assert.equal(JSON.parse(a.storage.get(key)).code,'new');
 a.editor.value='unsaved';
 a.load();
 assert.equal(a.editor.value,'new');
});

test('examples cannot overwrite unsaved edits without permission or replace the saved copy',()=>{
 const a=fixture();
 a.editor.value='saved';
 a.save();
 a.editor.value='unsaved';
 a.config.allow=false;
 assert.equal(vm.runInContext("loadLabExample('another example')",a.vmContext),false);
 assert.equal(a.editor.value,'unsaved');
 a.config.allow=true;
 assert.equal(vm.runInContext("loadLabExample('another example')",a.vmContext),true);
 assert.equal(a.dirty(),false);
 assert.equal(JSON.parse(a.storage.get(key)).code,'saved');
});

test('blocked writes and malformed drafts fail without touching puzzle progress',()=>{
 const a=fixture(new Map([['ppl-attempts','{"kept":true}'],[key,'bad json']]));
 assert.equal(a.elements.loadLabDraft.disabled,true);
 a.editor.value='replacement';
 a.config.writeFails=true;
 a.save();
 assert.match(a.elements.labDraftStatus.textContent,/Couldn’t save/);
 assert.equal(a.storage.get(key),'bad json');
 assert.equal(a.dirty(),true);
 a.config.unavailable=true;
 a.save();
 assert.match(a.elements.labDraftStatus.textContent,/storage is unavailable/);
 assert.equal(a.storage.get('ppl-attempts'),'{"kept":true}');
});
