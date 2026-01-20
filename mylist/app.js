const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "todo_db"
});

db.connect(err => {
  if (err) {
    console.log("MySQL hata:", err);
    return;
  }
  console.log("MySQL bağlandı");
});


app.get("/", (req, res) => {
  db.query("SELECT * FROM todos", (err, results) => {
    if (err) {
      return res.send("Veri çekme hatası");
    }

    let html = `
      <h1>To Do List</h1>
      <form method="POST" action="/add">
        <input type="text" name="task" required />
        <button>Ekle</button>
      </form>
      <ul>
    `;

    results.forEach(todo => {
      html += `
        <li>
          ${todo.task}
          <a href="/delete/${todo.id}" style="text-decoration:none;"> ❌</a>
        </li>
      `;
    });

    html += "</ul>";
    res.send(html);
  });
});


app.post("/add", (req, res) => {
  const task = req.body.task;
  db.query(
    "INSERT INTO todos (task) VALUES (?)",
    [task],
    (err) => {
      if (err) return res.send("Ekleme hatası");
      res.redirect("/");
    }
  );
});


app.get("/delete/:id", (req, res) => {
  db.query(
    "DELETE FROM todos WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.send("Silme hatası");
      res.redirect("/");
    }
  );
});


app.get("/test", (req, res) => {
  res.send("TEST CALISIYOR");
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Sunucu hazır! Buradan girin: http://localhost:${PORT}`);
});