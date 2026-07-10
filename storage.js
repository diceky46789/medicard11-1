const DB_NAME='mks_v11_db';
const DB_STORE='state';
const DEFAULT_STATE={version:'11.0',folders:[{id:'root',name:'すべて',parent:null,createdAt:Date.now()}],cards:[],settings:{lastCardId:null,lastFolderId:'root'},backupHistory:[]};
function cloneState(s){return JSON.parse(JSON.stringify(s||DEFAULT_STATE));}
function openDb(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>req.result.createObjectStore(DB_STORE);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function loadState(){try{const db=await openDb();return await new Promise(resolve=>{const tx=db.transaction(DB_STORE,'readonly');const req=tx.objectStore(DB_STORE).get('app');req.onsuccess=()=>resolve(req.result||cloneState(DEFAULT_STATE));req.onerror=()=>resolve(cloneState(DEFAULT_STATE));});}catch(e){const raw=localStorage.getItem('mks_v11_state');return raw?JSON.parse(raw):cloneState(DEFAULT_STATE);}}
async function saveState(state){state.savedAt=Date.now();try{const db=await openDb();await new Promise((resolve,reject)=>{const tx=db.transaction(DB_STORE,'readwrite');tx.objectStore(DB_STORE).put(cloneState(state),'app');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}catch(e){localStorage.setItem('mks_v11_state',JSON.stringify(state));}}
function uid(prefix='id'){return prefix+'_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,8)}
