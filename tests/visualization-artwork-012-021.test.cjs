const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..');
const index=JSON.parse(fs.readFileSync(path.join(root,'data/display-index.json')));
const dir=path.join(root,'assets/reference');
const blobHash=bytes=>crypto.createHash('sha1').update(Buffer.concat([Buffer.from('blob '+bytes.length+'\0'),bytes])).digest('hex');
test('twenty reviewed reference PNGs and metadata match national IDs and Git blobs',()=>{
 for(let id=12;id<=31;id++){
  const prefix=String(id).padStart(3,'0')+'-',names=fs.readdirSync(dir).filter(x=>x.startsWith(prefix)&&x.endsWith('-official.json'));
  assert.equal(names.length,1);
  const metadataPath=path.join(dir,names[0]),metaBytes=fs.readFileSync(metadataPath),meta=JSON.parse(metaBytes);
  const imagePath=path.join(root,meta.file),bytes=fs.readFileSync(imagePath);
  assert.equal(meta.national_id,id);assert.equal(meta.category,'official_artwork_reference');
  assert.equal(meta.file,'assets/reference/'+names[0].replace(/\.json$/,'.png'));
  assert.equal(blobHash(bytes),meta.source_git_blob_sha);
  assert.equal(bytes.length,meta.size_bytes);
  assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(bytes.readUInt32BE(16),475);assert.equal(bytes.readUInt32BE(20),475);
  assert.equal(meta.source,'https://github.com/PokeAPI/sprites/blob/master/sprites/pokemon/other/official-artwork/'+id+'.png');
 }
});
test('reviewed reference entries display only the exact approved versions',()=>{
 const approved={"12":"ea0dfeaf0332dfc840dfdd04815f712bdd080bd8","13":"b3ffa323760b86d016930e2ccf8df90a22b59158","14":"97d030488089dc845189d4f71618e4de435bb27f","15":"c37bd2e6379fa14432db518d05d6fc888970af42","16":"1fcdebb60aa35131281e7bac5b02d2b423fb1ed2","17":"9c5e9bf5bcaa279a3f474c0fbbab328804928703","18":"e3ae6c0233e26f78243fa8c0d85c3b71e6eb6894","19":"cbf1fb9bb7f9fc729a61c3248976dc6f7781dd51","20":"c7ae6f2cc9e335fe94b3fe68c3215f957fd991fa","21":"ace1270b12419b1d738fa02a9ea754f0d8ab289c","22":"95be62ddc9b26039821966323e2e277fc9e1af5b","23":"ad79a4249d46c6f19095d6eb4b971ed8bb8d8991","24":"e30c8f5afc6d0e6e739cc9f5f14d477ab6f23e40","25":"16c1182c3747785aab301d6e801fba111ff759e2","26":"d13b2184bc9443dbc845542ed681524262cca629","27":"793a327cb4b7eb82b3aef9c23fc911d0595bf238","28":"e227e2669dcddb98ebac1668ea7511efccae772c","29":"752c0333d20ed80c374fbaefbc86494dfa92618d","30":"593a9149c46b4f364b6b6f52efd6ba4ecd7d46d5","31":"558b6c707252eb5112a499a222c17ce7d9e5e0ce"};
 for(let id=12;id<=31;id++){
  const entries=index.artworks.filter(a=>a.national_id===id);assert.equal(entries.length,1);
  const art=entries[0];assert.equal(art.blob_sha,approved[id]);
  assert.equal(art.display_decision,'approved_reference_context');assert.equal(art.project_approval.quality,'approved');
  assert.equal(art.project_approval.quality_review_blob_sha,id<=21?'39fc4d0c61ced6853153b9e4df2a0a156314bd08':'f18d4ed4d1d2be5f8757e428af6210d5cf9a4131');
  assert.equal(art.project_approval.private_pokedex_use,'approved');
  assert.equal(art.rights_assessment_id,'official-reference-20261128');
 }
 assert.equal(index.artworks.some(a=>a.national_id===10),false);
});

test('twenty pending reference PNGs are intact, matched and hidden while quality is pending',()=>{
 for(let id=32;id<=51;id++){
  const prefix=String(id).padStart(3,'0')+'-',names=fs.readdirSync(dir).filter(x=>x.startsWith(prefix)&&x.endsWith('-official.json'));
  assert.equal(names.length,1);
  const meta=JSON.parse(fs.readFileSync(path.join(dir,names[0]))),bytes=fs.readFileSync(path.join(root,meta.file));
  assert.equal(meta.national_id,id);assert.equal(meta.category,'official_artwork_reference');
  assert.equal(meta.file,'assets/reference/'+names[0].replace(/\.json$/,'.png'));
  assert.equal(blobHash(bytes),meta.source_git_blob_sha);assert.equal(bytes.length,meta.size_bytes);
  assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(bytes.readUInt32BE(16),475);assert.equal(bytes.readUInt32BE(20),475);
  const art=index.artworks.filter(a=>a.national_id===id);assert.equal(art.length,1);
  assert.equal(art[0].asset,meta.file);assert.equal(art[0].blob_sha,meta.source_git_blob_sha);
  assert.equal(art[0].display_decision,'pending_quality_review');assert.equal(art[0].project_approval.quality,'pending');
 }
});
