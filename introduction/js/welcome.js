// If your picture folder is called "images" instead of "img", change this one line
const IMG = "img/";

// Edit the text here to change the welcome screen
const welcomeHTML = `
  <div id="welcome-screen">
    <img class="w-img w-vinyl" src="${IMG}vinyl.png" alt="">
    <img class="w-img w-cassette" src="${IMG}cassette.png" alt="">
    <img class="w-img w-dice-pair" src="${IMG}dice-pair.png" alt="">
    <img class="w-img w-dice" src="${IMG}dice.png" alt="">
    <img class="w-img w-lips" src="${IMG}lips.png" alt="">
    <img class="w-img w-can" src="${IMG}can.png" alt="">

    <div class="welcome-content">
      <p class="welcome-small">Press play</p>
      <h1>Welcome to my page</h1>
      <div class="welcome-divider"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <p class="welcome-sub">I'm <b>Gian Franco</b>, a Computer Science student at Asia Pacific College. Come take a look around.</p>
      <button type="button" id="welcomeBtn">Welcome</button>
    </div>
  </div>
`;

document.body.insertAdjacentHTML("afterbegin", welcomeHTML);
document.body.classList.add("locked");

document.getElementById("welcomeBtn").addEventListener("click", function () {
  const screen = document.getElementById("welcome-screen");
  screen.classList.add("slide-out");

  setTimeout(function () {
    screen.remove();
    document.body.classList.remove("locked");
  }, 900);
});