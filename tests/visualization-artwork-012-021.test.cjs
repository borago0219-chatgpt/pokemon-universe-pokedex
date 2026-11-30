const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..');
const index=JSON.parse(fs.readFileSync(path.join(root,'data/display-index.json')));
const dir=path.join(root,'assets/reference');
const blobHash=bytes=>crypto.createHash('sha1').update(Buffer.concat([Buffer.from('blob '+bytes.length+'\0'),bytes])).digest('hex');
test('ten reviewed reference PNGs and metadata match national IDs and Git blobs',()=>{
 for(let id=12;id<=21;id++){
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
 const approved={"12":"ea0dfeaf0332dfc840dfdd04815f712bdd080bd8","13":"b3ffa323760b86d016930e2ccf8df90a22b59158","14":"97d030488089dc845189d4f71618e4de435bb27f","15":"c37bd2e6379fa14432db518d05d6fc888970af42","16":"1fcdebb60aa35131281e7bac5b02d2b423fb1ed2","17":"9c5e9bf5bcaa279a3f474c0fbbab328804928703","18":"e3ae6c0233e26f78243fa8c0d85c3b71e6eb6894","19":"cbf1fb9bb7f9fc729a61c3248976dc6f7781dd51","20":"c7ae6f2cc9e335fe94b3fe68c3215f957fd991fa","21":"ace1270b12419b1d738fa02a9ea754f0d8ab289c"};
 for(let id=12;id<=21;id++){
  const entries=index.artworks.filter(a=>a.national_id===id);assert.equal(entries.length,1);
  const art=entries[0];assert.equal(art.blob_sha,approved[id]);
  assert.equal(art.display_decision,'approved_reference_context');assert.equal(art.project_approval.quality,'approved');
  assert.equal(art.project_approval.quality_review_blob_sha,'39fc4d0c61ced6853153b9e4df2a0a156314bd08');
  assert.equal(art.project_approval.private_pokedex_use,'approved');
  assert.equal(art.rights_assessment_id,'official-reference-20261128');
 }
 assert.equal(index.artworks.some(a=>a.national_id===10),false);
});

test('twenty pending reference PNGs are intact, matched and hidden while quality is pending',()=>{
 for(let id=22;id<=41;id++){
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
