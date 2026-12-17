  // first setup
  const express = require('express');
  const app = express();
  const port = 7500;
  const bodyParser = require('body-parser');

  // ambil data dari front end (request) dengan format json
  app.use(bodyParser.json());

  // set routing/endpoint
  app.get("/", (req, res) => {
    res.send('HELLO WORLD!');    
  });

  // mengambil get dengan parameter
  app.get("/test", (req, res) => {
    console.log({urlParameter: req.query});
    res.send('TESTING WORK');
  })

  // PUT, biasanya untuk merubah data.
  app.put('/username', (req, res) => {
    console.log({updateData: req.body});
    res.send('Update username berhasil');
  })

  app.post('/login', (req, res) => {
    console.log({requestFromOutside: req.body});
    res.send('LOGIN BERHASIL!');
  })

  // listen
  app.listen(port, () => {
    console.log(`Berhasil terkoneksi (listen) di port ${port}`);
  })