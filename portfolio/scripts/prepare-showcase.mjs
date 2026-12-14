import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

function unpack(archiveName, folder, allowed) {
const archive = fileURLToPath(new URL('../'+archiveName, import.meta.url));
const dest = fileURLToPath(new URL('../public/'+folder+'/', import.meta.url));
if (!existsSync(archive)) {
  console.log('Showcase archive not present; using available project media.');
  return;
}
const data = gunzipSync(readFileSync(archive), { maxOutputLength: 80 * 1024 * 1024 });
const files = new Map();
for (let offset=0; offset+512<=data.length;) {
  const header=data.subarray(offset,offset+512);
  if(header.every(byte=>byte===0)) break;
  const name=header.subarray(0,100).toString('utf8').replace(/\0.*$/s,'');
  const prefix=header.subarray(345,500).toString('utf8').replace(/\0.*$/s,'');
  const sizeText=header.subarray(124,136).toString('ascii').replace(/\0/g,'').trim();
  const type=header[156];
  if(prefix || !allowed.test(name) || !/^[0-7]+$/.test(sizeText) || (type!==0 && type!==48)) throw new Error('Unsupported archive entry: '+name);
  const size=parseInt(sizeText,8);
  const start=offset+512;
  if(!Number.isSafeInteger(size) || size<=0 || start+size>data.length || files.has(name)) throw new Error('Invalid archive entry: '+name);
  files.set(name,data.subarray(start,start+size));
  offset=start+Math.ceil(size/512)*512;
}
if(files.size===0) throw new Error('Showcase archive contains no media files.');
mkdirSync(dest,{recursive:true});
for(const [name,bytes] of files) writeFileSync(join(dest,name),bytes);
console.log('Prepared '+files.size+' '+folder+' assets.');
}
unpack('showcase.tar.gz','showcase',/^[a-z0-9-]+\.(webp|mp4)$/);
unpack('multiverse.tar.gz','multiverse',/^[a-z0-9-]+\.glb$/);
