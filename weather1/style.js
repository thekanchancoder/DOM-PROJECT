const cards = document.querySelectorAll(".card");
const sections = document.querySelectorAll(".fullelem");

cards.forEach((card, index) => {
  card.addEventListener("click", function () {
    cards.forEach((c) => c.classList.remove("active"));
    sections.forEach((sec) => sec.classList.remove("active"));

    card.classList.add("active");

    sections[index].classList.add("active");

    document.body.style.overflow = "hidden";
  });
});

sections.forEach((section, index) => {
  const closeBtn = section.querySelector(".close");

  closeBtn.addEventListener("click", function (e) {
    e.stopPropagation();

    section.classList.remove("active");
    cards[index].classList.remove("active");

    document.body.style.overflow = "auto";
  });
});

function todolist() {
  let form = document.querySelector(".addtask form");
  let taskinput = document.querySelector(" .addtask form #task-input");
  let taskdetailsinput = document.querySelector(" .addtask form textarea");
  let taskcheckbox = document.querySelector(" .addtask form #check");

  let currenttask = [];
  if (localStorage.getItem("currenttask")) {
    currenttask = JSON.parse(localStorage.getItem("currenttask"));
  } else {
    console.log("task list is empty");
  }

  function rendertask() {
    var alltask = document.querySelector(".alltask");
    var sum = "";
    currenttask.forEach(function (elem, idx) {
      sum =
        sum +
        `<div class="task">
                        <h5>${elem.task} <span class=${elem.imp}>imp</span></h5>
                        <button id=${idx}>Mark as completed</button>
                    </div>`;
    });
    alltask.innerHTML = sum;
    localStorage.setItem("currenttask", JSON.stringify(currenttask));

    let markcompletedbtn = document.querySelectorAll(".task button");
    markcompletedbtn.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currenttask.splice(btn.id, 1);
        rendertask();
      });
    });
  }
  rendertask();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    console.log(taskinput.value);
    console.log(taskdetailsinput.value);
    console.log(taskcheckbox.checked);
    currenttask.push({
      task: taskinput.value,
      details: taskdetailsinput.value,
      imp: taskcheckbox.checked,
    });
    rendertask();

    taskinput.value = "";
    taskdetailsinput.value = "";
    taskcheckbox.checked = false;
  });
}
todolist();

function dailyplanner() {
  var dayplandata = JSON.parse(localStorage.getItem("dayplandata")) || {};
  var dayplanner = document.querySelector(".day-planner");
  var hours = Array.from(
    { length: 18 },
    (elem, idx) => `${6 + idx}:00-${7 + idx}:00`,
  );

  let wholedaysome = "";
  hours.forEach(function (elem, idx) {
    var saveddata = dayplandata[idx] || "";

    wholedaysome =
      wholedaysome +
      `<div class="day-planner-time">
                    <p>${elem}</p>
                    <input id=${idx} type="text" placeholder="...." value=${saveddata}>
                </div>`;
  });

  dayplanner.innerHTML = wholedaysome;

  var dayplannerinput = document.querySelectorAll(".day-planner input");
  dayplannerinput.forEach(function (elem) {
    elem.addEventListener("input", function () {
      dayplandata[elem.id] = elem.value;
      localStorage.setItem("dayplandata", JSON.stringify(dayplandata));
    });
  });
}
dailyplanner();

function motivationalquote() {
  var motivationquote = document.querySelector(".motivation-1 h2");
  var motivationauthor = document.querySelector(".motivation-2 h2");

  async function fetchquote() {
    let response = await fetch("https://dummyjson.com/quotes/random");
    let data = await response.json();
    motivationquote.innerHTML = data.quote;
    motivationauthor.innerHTML = data.author;
  }
  fetchquote();
}
motivationalquote();

function weather() {
  var apikey = "87cf32deedd9442793a70453250305 ";
  var city = "Uttar Pradesh";

  var header1time = document.querySelector(".header1 h1");
  var header1date = document.querySelector(".header1 h2");
  var header2temp = document.querySelector(".header2 h2");
  var header2condition = document.querySelector(".header2 h4");
  var Precipitation = document.querySelector(".header2 .Precipitation");
  var humidity = document.querySelector(".header2 .humidity");
  var wind = document.querySelector(".header2 .wind");

  var data = null;
  async function weatherapicall() {
    let response = await fetch(
      `http://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`,
    );

    var data = await response.json();
    console.log(data.current);

    header2temp.innerHTML = `${data.current.temp_c}°C`;
    header2condition.innerHTML = ` cloud: ${data.current.cloud}`;
    Precipitation.innerHTML = `Heatindex:${data.current.heatindex_c}`;
    humidity.innerHTML = `Humidity: ${data.current.humidity} %`;
    wind.innerHTML = `wind: ${data.current.wind_kph} km/h`;
  }
  weatherapicall();

  function timedate() {
    const totaldaysofweek = [
      "sunday",
      "monday",
      "tuesday",
      "wednesdat",
      "thursday",
      "friday",
      "saturday",
    ];

    const totalmonths = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    date = new Date();
    var dayofweek = totaldaysofweek[date.getDay()];
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var seconds = date.getSeconds();
    var tarikh = date.getDate();
    var month = totalmonths[date.getMonth()];
    var year = date.getFullYear();

    header1date.innerHTML = `${tarikh} ${month},${year}`;
    if (hours > 12) {
      header1time.innerHTML = `${dayofweek},${String(hours - 12).padStart("2", "0")}:${String(minutes).padStart("2", "0")}:${String(seconds).padStart("2", "0")} Pm`;
    } else {
      header1time.innerHTML = `${dayofweek},${String(hours).padStart("2", "0")}:${String(minutes).padStart("2", "0")}:${String(seconds).padStart("2", "0")} Am`;
    }
  }

  setInterval(() => {
    timedate();
  }, 1000);
}
weather();

function changetheme(){
  const themeBtn = document.querySelector(".primary-btn");
const root = document.documentElement;

const headerImg = document.querySelector("header img");

const cardImgs = document.querySelectorAll(".card img");

let isDark = false;

themeBtn.addEventListener("click", () => {
  if (!isDark) {
    root.style.setProperty("--lightwhite", "#0c2b4e");
    root.style.setProperty("--white", "#1a3d64");
    root.style.setProperty("--darkblue", "#ffffff");
    root.style.setProperty("--lightblue", "rgba(255, 255, 255, 0.954)");

    headerImg.src =
      "https://images.unsplash.com/photo-1682314336899-a6a8ccc4d1ba?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const darkImages = [
      "https://plus.unsplash.com/premium_photo-1664297969735-71ce1580b10b?q=80&w=887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1755134148084-2f051f301d97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM5fHx8ZW58MHx8fHx8",
      "https://images.unsplash.com/photo-1679362003950-8f3e1931554e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8",
      "https://images.unsplash.com/photo-1641666202010-bf09b51311a1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQ1fHx8ZW58MHx8fHx8",
    ];

    cardImgs.forEach((img, index) => {
      img.src = darkImages[index];
    });

    isDark = true;
  } else {
    root.style.setProperty("--lightwhite", "rgba(255,255,255,0.95)");
    root.style.setProperty("--white", "white");
    root.style.setProperty("--darkblue", "#0c2b4e");
    root.style.setProperty("--lightblue", "#1a3d64");

    headerImg.src =
      "https://images.unsplash.com/photo-1724681019068-25d0b7c03e01?w=800";

    const lightImages = [
      "https://plus.unsplash.com/premium_photo-1676762448033-cacce2fab650?w=500",
      "https://images.unsplash.com/photo-1709634539435-f9fccaf0fda1?w=500",
      "https://images.unsplash.com/photo-1682846133858-c0599bc99874?w=500",
      "https://images.unsplash.com/photo-1644212830458-32ef05d37772?w=500",
    ];

    cardImgs.forEach((img, index) => {
      img.src = lightImages[index];
    });

    isDark = false;
  }
});

}
changetheme();

function naveffect(){
  const nav = document.querySelector(".main nav");

const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const originalText = nav.innerText;

let interval = null;

nav.addEventListener("mouseenter", function () {

  let itr = 0;   

  
  if (interval) {
    clearInterval(interval);
  }

  interval = setInterval(() => {

    const str = originalText
      .split("")
      .map((char, index) => {
        if (index < itr) {
          return char;
        }
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join("");

    nav.innerText = str;

    itr += 1 / 3;

    if (itr >= originalText.length) {
      clearInterval(interval);
      nav.innerText = originalText;
    }

  }, 40);

});
}
naveffect()


function pomodorofullpage() {
  let timer = document.querySelector(".pomo-timer h3");
  
  let startbtn = document.querySelector(".pomo-timer .start-timer");
  let pousebtn = document.querySelector(".pomo-timer .pouse-timer");
  let resetbtn = document.querySelector(".pomo-timer .reset-timer");
  let session = document.querySelector(".pomodoro-fullpage .session");
  var isworksession = true;

  let totalsecond = 25 * 60;
  let timerinterval = null;
  function updatetimer() {
    let minutes = Math.floor(totalsecond / 60);
    let seconds = totalsecond % 60;
    timer.innerHTML = `${String(minutes).padStart("2", "0")}:${String(seconds).padStart("2", "0")}`;
  }
  function starttimer() {
    clearInterval(timerinterval);
    if (isworksession) {
      timerinterval = setInterval(() => {
        if (totalsecond > 0) {
          totalsecond--;
          updatetimer();
        } else {
          isworksession = false;
          clearInterval(timerinterval);
          timer.innerHTML = "05:00";
          session.innerHTML = "Take a break";
          session.style.backgroundColor = "var(--blue)";
          totalsecond = 5 * 60;
        }
      }, 1000);
    } else {
      timerinterval = setInterval(() => {
        if (totalsecond > 0) {
          totalsecond--;
          updatetimer();
        } else {
          isworksession = true;
          clearInterval(timerinterval);
          timer.innerHTML = "25:00";
          session.innerHTML = "work-session";
          session.style.backgroundColor = "var(--green)";
          totalsecond = 25 * 60;
        }
      }, 1000);
    }
  }
  function pousetimer() {
    clearInterval(timerinterval);
  }
  function resettimer() {
    clearInterval(timerinterval);
    totalsecond = 25 * 60;
    updatetimer();
  }

  startbtn.addEventListener("click", starttimer);
  pousebtn.addEventListener("click", pousetimer);
  resetbtn.addEventListener("click", resettimer);
}
pomodorofullpage();


