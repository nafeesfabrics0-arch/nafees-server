const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json({limit:'50mb'}));
app.use(express.static(__dirname));

app.post('/api/save', (req,res)=>{
  fs.writeFileSync('db.json', JSON.stringify(req.body));
  fs.writeFileSync('BACKUP-'+new Date().toISOString().slice(0,10)+'.json', JSON.stringify(req.body));
  res.json({ok:true});
});
app.get('/api/load', (req,res)=>{
  if(fs.existsSync('db.json')) res.json(JSON.parse(fs.readFileSync('db.json')));
  else res.json({});
});
app.get('/', (req,res)=> res.sendFile(__dirname + '/Index.html'));app.listen(process.env.PORT || 3000, () => console.log('NAFEES SERVER RUNNING'))
