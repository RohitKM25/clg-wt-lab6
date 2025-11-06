import express from "express";
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.OWD_API_KEY;
const app = express();

app.get("/weather/:city", async (req, res) => {
  if (!req.params.city) res.status(400).send("Invalid Request");
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${req.params.city}&appid=${API_KEY}&units=metric`,
  );
  if (response.status != 200) {
    res.status(404).send("Invalid City");
  }
  const data = await response.json();
  res.send({
    city: data.name,
    temp: data.main.temp,
    w_condition: data.weather[0].main,
    dt: data.dt,
  });
});

app.get("/forecast/:city", async (req, res) => {
  if (!req.params.city) res.status(400).send("Invalid Request");
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${req.params.city}&appid=${API_KEY}&units=metric`,
  );
  if (response.status != 200) {
    res.status(404).send("Invalid City");
  }
  const data = await response.json();
  const today = (new Date()).getDay();

  res.send(
    data.list
      .filter((v) => {
        const entryDay = (new Date(v.dt * 1000)).getDay();
        return today <= entryDay && entryDay <= today+2;
      })
      .map((v) => ({
        dt: v.dt_txt,
        temp: v.main.temp,
        condition: v.weather[0].description,
      })),
  );
});

app.listen(3000, () => {});
