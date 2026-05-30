const startDate =
new Date("2026-01-05");

function updateRelationshipTime(){

  const now = new Date();

  const diff = now - startDate;

  const minutes =
  Math.floor(diff / 1000 / 60);

  const hours =
  Math.floor(diff / 1000 / 60 / 60);

  const days =
  Math.floor(diff / 1000 / 60 / 60 / 24);

  let months =
  (now.getFullYear() - startDate.getFullYear()) * 12;

  months +=
  now.getMonth() - startDate.getMonth();

  if(now.getDate() < startDate.getDate()){
    months--;
  }

  document.getElementById("months").innerHTML =
  months;

  document.getElementById("days").innerHTML =
  days.toLocaleString("pt-BR");

  document.getElementById("hours").innerHTML =
  hours.toLocaleString("pt-BR");

  document.getElementById("minutes").innerHTML =
  minutes.toLocaleString("pt-BR");

  document.getElementById("heroMonths").innerHTML =
  months + " MESES 💚";

}

updateRelationshipTime();

setInterval(updateRelationshipTime,1000);