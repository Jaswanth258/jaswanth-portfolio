import {createServer} from 'node:http';
import {readFile,appendFile} from 'node:fs/promises';
const files=new Map([['/','text/html'],['/index.html','text/html'],['/styles.css','text/css'],['/script.js','text/javascript'],['/assets/jaswanth.jpg','image/jpeg']]);
files.set('/assets/aerial_farm.png','image/png');
files.set('/assets/hero-portrait.png','image/png');
files.set('/assets/jaswanth-resume.pdf','application/pdf');
files.set('/defaults.js','text/javascript');
files.set('/portfolio-data.js','text/javascript');
files.set('/admin.html','text/html');
files.set('/admin.js','text/javascript');
files.set('/admin.css','text/css');
export const server=createServer(async(req,res)=>{
  const end=(code,body='',type='text/plain')=>res.writeHead(code,{'Content-Type':type}).end(body);
  try {
    const path=req.url.split('?')[0];
    if(req.method==='GET' && files.has(path)) return end(200,await readFile(new URL(path==='/'?'index.html':path.slice(1),import.meta.url)),files.get(path));
    if(req.method!=='POST'||path!=='/contact') return end(404);
    if(req.headers['content-type']!=='application/json') return end(415);
    let body='';
    req.setEncoding('utf8');
    for await(const part of req){body+=part;if(body.length>16000)return end(413);}
    let data;
    try {data=JSON.parse(body);} catch {return end(400);}
    if(![data?.name,data?.email,data?.message].every(v=>typeof v==='string'&&v.trim()))return end(400);
    const {name,email,message}=data;
    if(name.length>100||email.length>254||message.length>3000||!/^\S+@\S+\.\S+$/.test(email))return end(400);
    await appendFile(process.env.INBOX || new URL('inbox.jsonl',import.meta.url),JSON.stringify({name,email,message,date:new Date()})+'\n');
    end(201,'{"saved":true}','application/json');
  } catch {end(500);}
});
if(import.meta.main) server.listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'));
