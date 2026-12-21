const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql");

const app = express();
const port = 3000;

const options = {
    origin: '*',
};
app.use(cors(options));
app.use(express.json())

// Parser za podatke iz formi
app.use(bodyParser.urlencoded({ extended: true }));

const connection = mysql.createConnection({
    host: "student.veleri.hr",
    user: "rda",
    password: "11",
    port: 3306,
    database: "rda_sdi1",
  });
  
connection.connect(function(err) {
    if (err) throw err;
    console.log("Connected!");
  });

/* ---------------------- TIM ------------------------- */
//Ucitaj sve timove
app.get("/timovi/", (req, res) => {
  connection.query("SELECT * FROM Tim", (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Ucitaj tim
app.get("/tim/:id", (req, res) => {
  const id = req.params.id
  connection.query("SELECT * FROM Tim WHERE Sifra_tima = ?", [id], (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Uredi tim
app.put("/tim/:id", (req, res) => {
  const id = req.params.id
  const data = req.body
  const update = [data.Naziv, data.Opis, id]
  connection.query("UPDATE Tim SET Naziv = ?, Opis = ? WHERE Sifra_tima = ?", update, (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Izbrisi tim
//Potrebno: Urediti SQL upit da briše i iz Clan_tima tablice
app.delete("/timovi/:id", (req, res) => {
  const id = req.params.id
  connection.query("DELETE FROM Tim WHERE Sifra_tima = ?", [id], (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Novi tim
app.post("/tim/novi", (req, res) => {
  const data = req.body
  const tim = [data.Sifra_tima, data.Naziv, data.Opis]
  connection.query("INSERT INTO Tim (Sifra_tima, Naziv, Opis, Datum_osnivanja) VALUES (?, ?, ?, NOW())", tim, (error, results) => {
    if(error) throw error;
    res.send(results);
  });
});
// ---------------------- STARO s VJEZBI ---------------------------\\
/*
app.get("/api/knjige", (req, res) => {
  connection.query("SELECT * FROM knjiga", (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});
app.get("/api/knjige/:id", (req, res) => {
  const id = req.params.id
  connection.query("SELECT * FROM knjiga WHERE id="+id, (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

app.post("/api/rezerv_knjige", (request, response) => {
  const data = request.body;
  rezervacija = [[data.datum, data.id_knjiga, data.id_korisnik]]
  connection.query("INSERT INTO rezervacija (datum_rezervacije, knjiga, korisnik) VALUES ?", [rezervacija], (error, results) => {
    if (error) throw error;
    response.send(results);
  });
});

app.post("/api/unos_knjige", (request, response) => {
  const data = request.body;
  knjiga = [[data.naslov, data.autor, data.opis, data.slika, data.stanje,"slobodna"]]
  connection.query("INSERT INTO knjiga (naslov, autor, opis, slika, stanje,status) VALUES ?", 
    [knjiga], (error, results) => {
    if (error) throw error;
    response.send(results);
  });
});

//Zadatak 1
app.get("/api/zadatak1/", (req, res) => {
  connection.query("SELECT naslov, autor, opis, stanje FROM knjiga", (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Zadatak 2
app.get("/api/zadatak2", (req, res) => {
  connection.query("SELECT * from rezervacija", (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Zadatak 3
app.get("/api/zadatak3", (req, res) => {
  connection.query("SELECT rezervacija.id, korisnik.ime, korisnik.prezime, knjiga.naslov FROM rezervacija JOIN korisnik ON rezervacija.korisnik = korisnik.id JOIN knjiga ON rezervacija.knjiga = knjiga.id", (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Zadatak 4
app.put("/api/zadatak4/:id", (req, res) => {
  const id = req.params.id
  const data = req.body
  update = [data.naslov, data.autor, data.opis, id]
  connection.query("UPDATE knjiga SET naslov = ?, autor = ?, opis = ? WHERE id = ?", update, (error, results) => {
    if (error) throw error;
    res.send(results);
  });
}); 

//Zadatak 5
app.delete("/api/zadatak5/:id", (req, res) => {
  const id = req.params.id
  connection.query("DELETE FROM rezervacija WHERE id = ?", id, (error, results) => {
    if (error) throw error;
    res.send(results);
  });
}); 

//Zadatak 6
app.get("/api/zadatak6/:id", (req, res) => {
  const id = req.params.id
  connection.query("SELECT knjiga.naslov, knjiga.autor FROM rezervacija JOIN knjiga ON rezervacija.knjiga = knjiga.id  WHERE rezervacija.korisnik = ? AND rezervacija.datum_vracanja IS NULL", [id], (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Zadatak 7
app.get("/api/zadatak7/", (req, res) => {
  connection.query("SELECT knjiga.naslov, knjiga.autor, korisnik.ime, korisnik.prezime, rezervacija.datum_rezervacije FROM rezervacija JOIN knjiga ON rezervacija.knjiga = knjiga.id JOIN korisnik ON rezervacija.korisnik = korisnik.id WHERE rezervacija.datum_vracanja IS NULL", (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Zadatak 8
app.get("/api/zadatak8/", (req, res) => {
  connection.query("SELECT knjiga.naslov, knjiga.autor, korisnik.ime, korisnik.prezime, rezervacija.datum_rezervacije FROM rezervacija JOIN knjiga ON rezervacija.knjiga = knjiga.id JOIN korisnik ON rezervacija.korisnik = korisnik.id WHERE rezervacija.datum_vracanja IS NULL AND DATEDIFF(CURRENT_DATE, rezervacija.datum_rezervacije) > 31", (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Zadatak 9
app.put("/api/zadatak9/:id", (req, res) => {
  const id = req.params.id
  const data = req.body
  update = [data.datum_rezervacije, data.datum_vracanja, data.knjiga, id]
  connection.query("UPDATE rezervacija SET datum_rezervacije = ?, datum_vracanja = ?, knjiga = ? WHERE id = ?", update, (error, results) => {
    if (error) throw error;
    res.send(results);
  });
});

//Zadatak 10
app.post("/api/zadatak10", (request, response) => {
  const data = request.body;
  korisnik = [data.ime, data.prezime, data.brtel, data.korime, data.lozinka, data.mail, data.zadnji_pristup, data.uloga]
  connection.query("INSERT INTO korisnik (ime, prezime, brtel, korime, lozinka, mail, zadnji_pristup, uloga) VALUES (?, ?, ?, ?, ?, ?, NOW(), ?)", korisnik, (error, results) => {
    if (error) throw error;
    response.send(results);
  });
});

*/

app.listen(port, () => {
  console.log("Server running at port: " + port);
});