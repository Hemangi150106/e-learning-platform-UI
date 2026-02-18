document.addEventListener("DOMContentLoaded", function () {

  // Handle course buttons
  const buttons = document.querySelectorAll(".view-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", function () {
      const course = this.dataset.course;
      const video = this.dataset.video;

      localStorage.setItem("course", course);
      localStorage.setItem("video", video);
      localStorage.setItem("progress", 0);

      window.location.href = "course.html";
    });
  });

  // Load course page data
  const title = document.getElementById("courseTitle");
  const videoFrame = document.getElementById("courseVideo");
  const progressBar = document.getElementById("progressBar");
  const completeBtn = document.getElementById("completeBtn");

  if (title && videoFrame && progressBar && completeBtn) {
    title.innerText = localStorage.getItem("course");
    videoFrame.src = localStorage.getItem("video");

    let progress = parseInt(localStorage.getItem("progress")) || 0;
    progressBar.value = progress;

    completeBtn.addEventListener("click", function () {
      if (progress < 100) {
        progress += 20;
        localStorage.setItem("progress", progress);
        progressBar.value = progress;
      } else {
        alert("Course Completed 🎉");
      }
    });
  }
});


function increaseProgress() {
  let progress = parseInt(localStorage.getItem("progress"));
  if (progress < 100) {
    progress += 20;
    localStorage.setItem("progress", progress);
    document.getElementById("progressBar").value = progress;
    alert("Progress Updated!");
  }
}

function loadDashboard() {
  document.getElementById("courseName").innerText =
    localStorage.getItem("course");
  document.getElementById("dashboardProgress").value =
    localStorage.getItem("progress");
}


document.addEventListener("DOMContentLoaded", function () {

  // ===== Register =====
  const registerBtn = document.getElementById("registerBtn");
  if (registerBtn) {
    registerBtn.addEventListener("click", function () {
      const email = document.getElementById("regEmail").value;
      const password = document.getElementById("regPassword").value;

      if (!email || !password) {
        alert("Please fill all fields");
        return;
      }

      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPassword", password);
      alert("Account created successfully!");
      window.location.href = "login.html";
    });
  }

  // ===== Login =====
  const loginBtn = document.getElementById("loginBtn");
  if (loginBtn) {
    loginBtn.addEventListener("click", function () {
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      const savedEmail = localStorage.getItem("userEmail");
      const savedPassword = localStorage.getItem("userPassword");

      if (email === savedEmail && password === savedPassword) {
        localStorage.setItem("isLoggedIn", "true");
        alert("Login successful!");
        window.location.href = "courses.html";
      } else {
        alert("Invalid credentials");
      }
    });
  }

  // ===== Protect Pages =====
  if (window.location.pathname.includes("courses.html") ||
      window.location.pathname.includes("course.html") ||
      window.location.pathname.includes("dashboard.html")) {

    if (localStorage.getItem("isLoggedIn") !== "true") {
      window.location.href = "login.html";
    }
  }

  // ===== Courses Page =====
  const buttons = document.querySelectorAll(".view-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", function () {
      const course = this.dataset.course;
      const video = this.dataset.video;

      localStorage.setItem("course", course);
      localStorage.setItem("video", video);
      localStorage.setItem("progress", 0);

      window.location.href = "course.html";
    });
  });

  // ===== Course Page =====
  const title = document.getElementById("courseTitle");
  const videoFrame = document.getElementById("courseVideo");
  const progressBar = document.getElementById("progressBar");
  const completeBtn = document.getElementById("completeBtn");

  if (title && videoFrame && progressBar && completeBtn) {
    title.innerText = localStorage.getItem("course");
    videoFrame.src = localStorage.getItem("video");

    let progress = parseInt(localStorage.getItem("progress")) || 0;
    progressBar.value = progress;

    completeBtn.addEventListener("click", function () {
      if (progress < 100) {
        progress += 20;
        localStorage.setItem("progress", progress);
        progressBar.value = progress;
      } else {
        alert("Course Completed 🎉");
      }
    });
  }

});


