import test from 'node:test';
import assert from 'node:assert/strict';
import {addEntry,entryType,validateEntryParent} from '../catalog.js';
test('registros livres preservam esquema legado e hierarquia',()=>{
 const p=addEntry([],{nome:'Cânfora',tipo_registro:'pesquisa',documento:'## Pergunta\nEvidências?'});
 assert.equal(p.tipo_registro,'pesquisa');assert.equal(p.documento,'## Pergunta\nEvidências?');assert.equal(p.pai_id,null);assert.ok(Array.isArray(p.pendencias));assert.equal(entryType(p),'pesquisa');
 const child=addEntry([p],{nome:'Referências',tipo_registro:'registro',pai_id:p.id});
 assert.equal(child.pai_id,p.id);
 assert.throws(()=>validateEntryParent([p,child],p.id,child.id),/ciclos/);
 assert.throws(()=>validateEntryParent([p],p.id,'inexistente'),/inexistente/);
 assert.equal(entryType({fase:'operacional'}),'projeto');
 assert.equal(entryType({fase:'ideia'}),'ideia');
});
