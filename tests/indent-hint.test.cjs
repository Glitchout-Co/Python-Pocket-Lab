const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');

const html=readFileSync(join(__dirname,'..','index.html'),'utf8');
const editor=html.slice(html.indexOf('const EDITOR_TAB_SIZE='),html.indexOf('const codeEditors=new Map();'));
const sandbox=vm.createContext({});
vm.runInContext(editor,sandbox);
const hint=(code,caret=code.length)=>sandbox.editorIndentHint(code,caret);

test('explains a semicolon on either the header or the line after it',()=>{
 for(const code of ['if points > 0;','if points > 0; # typo\n']){
  assert.equal(hint(code).title,'No new block yet');
  assert.match(hint(code).message,/ends in “;”, not “:”/);
 }
 assert.equal(hint('if points > 0\n').title,'Check for a colon');
});

test('distinguishes entering, staying inside, and leaving nested blocks',()=>{
 const code='def score(points):\n    if points > 0:\n        print(points)\n    return points\nprint(score(0))';
 assert.equal(hint(code,code.indexOf('print(points)')).title,'Inside the “if” block');
 assert.match(hint(code,code.indexOf('return points')).message,/belongs to “score”, but is outside the “if” block/);
 assert.equal(hint(code).title,'At the top level');
 assert.equal(hint('if ready:\n# notes\nrun()').title,'A block starts here');
 assert.equal(hint('if ready:\n    ').title,'Inside the “if” block');
 assert.equal(hint('    run()').title,'Check the alignment');
});

test('handles bracket continuations, strings, comments and multiline headers',()=>{
 assert.equal(hint('data = {\n    "key": 1,').title,'Continued statement');
 assert.equal(hint('data = {"key": 1}\nprint(data)').title,'At the top level');
 assert.equal(hint('s = """\n  indented text').title,'Inside a string');
 assert.equal(hint('# if fake:\nprint("if fake:")').title,'At the top level');
 assert.equal(hint('def score(\n    points,\n): # comment\n    return points').title,'Inside “score”');
 assert.equal(hint('match += 1\n').title,'Blank line');
 assert.equal(hint('if ready: run()\n').title,'Blank line');
 assert.equal(hint('if ready:\n\trun()').title,'Check for tabs');
});

test('existing auto-indent still distinguishes colon from semicolon',()=>{
 const valid='def score(\n    points,\n):', invalid=valid.slice(0,-1)+';';
 assert.equal(sandbox.editorNewline(valid,valid.length,valid.length).text,'\n    ');
 assert.equal(sandbox.editorNewline(invalid,invalid.length,invalid.length).text,'\n');
});
