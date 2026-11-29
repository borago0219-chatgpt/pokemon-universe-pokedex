const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..');
const index=JSON.parse(fs.readFileSync(path.join(root,'data/display-index.json')));
const dir=path.join(root,'assets/reference');
const blobHash=bytes=>crypto.createHash('sha1').update(Buffer.concat([Buffer.from('blob '+bytes.length+'\0'),bytes])).digest('hex');
test('ten staged reference PNGs and metadata match national IDs and Git blobs',()=>{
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
test('ten staged entries remain hidden until a fixed-version quality decision',()=>{
 for(let id=12;id<=21;id++){
  const entries=index.artworks.filter(a=>a.national_id===id);assert.equal(entries.length,1);
  assert.equal(entries[0].display_decision,'pending_quality_review');assert.equal(entries[0].project_approval.quality,'pending');
 }
 assert.equal(index.artworks.some(a=>a.national_id===10),false);
});
