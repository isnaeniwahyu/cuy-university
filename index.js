  // first setup
  const express = require('express');
  const app = express();
  const port = 7000;
  const bodyParser = require('body-parser');
  // panggil file koneksi
  const db = require('./connection');
  const response = require('./response');

  // ambil data dari front end (request) dengan format json
  app.use(bodyParser.json());

  // set routing/endpoint
  app.get("/", (req, res) => {
    const getMahasiswa = "select * from mahasiswa"
    db.query(getMahasiswa, (err, result) => {            
      response(200, result, 'Data mahasiswa', res);
      console.log(result);
    })
  })

  // mencari nama mahasiswa dengan query parameter di url
  // contoh url, http://localhost:7000/find?npm=102
  app.get("/find", (req, res) => {
    const getMahasiswa = `select nama from mahasiswa where npm = ${req.query.npm}`;
    db.query(getMahasiswa, (err, result) => {
      response(200, result, 'Get mahasiswa info', res);
      console.log('mencari npm: ', req.query.npm);
    })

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