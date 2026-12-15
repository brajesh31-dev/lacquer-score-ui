import {copyFile,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
const controls=['beat','tempo','accent','grouping','count-in','rests','repetitions','swing','signature','offset'];
const sha=process.env.GITHUB_SHA??null;
if(sha!==null&&!/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid source revision');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await rm('dist',{recursive:true,force:true});
await mkdir('dist/docs',{recursive:true});
await mkdir('dist/examples/rehearsal-card',{recursive:true});
for(const f of ['index.html','gallery.css','lacquer-score-ui.js','LICENSE','NOTICE','README.md','ACCESSIBILITY.md','CHANGELOG.md','CONTRIBUTING.md','SECURITY.md','RELEASE.md','llm.txt','llms.txt','docs/API.md','docs/ARCHITECTURE.md','docs/VERIFICATION.md','docs/hero.svg','docs/RHYTHM-MATH.md','docs/INSTALL.md','CODE_OF_CONDUCT.md','SUPPORT.md','examples/rehearsal-card/index.html','examples/rehearsal-card/card.css','examples/rehearsal-card/card.js'])await copyFile(f,'dist/'+f);
for(const d of controls){
  await mkdir('dist/'+d);
  for(const f of ['index.html',d+'.js','README.md','LICENSE'])await copyFile(d+'/'+f,'dist/'+d+'/'+f);
}
await writeFile('dist/.nojekyll','');
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
