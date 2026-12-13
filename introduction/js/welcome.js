// Edit the text here to change the welcome screen
const welcomeHTML = `
  <div id="welcome-screen">
    <img class="welcome-hero" src="img/statue-back.jpg" alt="">
    <img class="welcome-head" src="img/head-stipple.png" alt="">
    <img class="welcome-helmet" src="img/helmet.png" alt="">

    <div class="welcome-content">
      <p class="welcome-small">Hello there!</p>
      <h1>Welcome to my page</h1>
      <div class="welcome-divider"></div>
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