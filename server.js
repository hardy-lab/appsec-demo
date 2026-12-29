const express = require('express');
const app = express();

app.use(express.static(__dirname));
const { exec } = require('child_process');
app.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, stdout) => {
    res.send(stdout || err.message);
  });
});

app.listen(3000, () => {
  console.log('App running at http://localhost:3000');
});
