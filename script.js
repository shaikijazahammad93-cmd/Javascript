
// PAGE SWITCHING

function hideAllPages() {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("registerPage").style.display = "none";
  document.getElementById("homePage").style.display = "none";
}

function showLogin() {
  hideAllPages();
  document.getElementById("loginPage").style.display = "flex";
}

function showRegister() {
  hideAllPages();
  document.getElementById("registerPage").style.display = "flex";
}

function showHome() {
  const currentUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  if (currentUser) {
    hideAllPages();
    document.getElementById("welcomeMsg").textContent = `Welcome, ${currentUser.firstName} ${currentUser.lastName}!`;
    document.getElementById("homePage").style.display = "flex";
  } else {
    showLogin();
  }
}


// USER REGISTRATION

function register() {
  const user = {
    firstName: document.getElementById("firstName").value.trim(),
    lastName: document.getElementById("lastName").value.trim(),
    email: document.getElementById("email").value.trim().toLowerCase(),
    password: document.getElementById("password").value.trim()
  };

  if (!user.firstName || !user.lastName || !user.email || !user.password) {
    alert("Please fill all fields!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const existingUser = users.find(u => u.email === user.email);

  if (existingUser) {
    alert("User already exists! Please login.");
    showLogin();
    return;
  }

  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! Please login.");
  document.getElementById("loginEmail").value = user.email; // autofill
  showLogin();
}


// USER LOGIN

function login() {
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const validUser = users.find(u => u.email === email && u.password === password);

  if (!validUser) {
    alert("Invalid email or password!");
    return;
  }

  // Set current tab’s logged-in user
  sessionStorage.setItem("loggedInUser", JSON.stringify(validUser));

  // Store globally logged-in users in localStorage
  let activeUsers = JSON.parse(localStorage.getItem("activeUsers")) || [];
  const alreadyActive = activeUsers.find(u => u.email === validUser.email);
  if (!alreadyActive) {
    activeUsers.push(validUser);
    localStorage.setItem("activeUsers", JSON.stringify(activeUsers));
  }

  showHome();
}


// LOGOUT

function logout() {
  const currentUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  if (currentUser) {
    // Remove user from global active users
    let activeUsers = JSON.parse(localStorage.getItem("activeUsers")) || [];
    activeUsers = activeUsers.filter(u => u.email !== currentUser.email);
    localStorage.setItem("activeUsers", JSON.stringify(activeUsers));
  }

  sessionStorage.removeItem("loggedInUser");
  showLogin();
}


// AUTO LOAD PAGE

window.onload = function() {
  const currentUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  if (currentUser) {
    showHome();
  } else {
    showLogin();
  }
};


// CAROUSEL FOR REGISTER PAGE

const carouselImages = [
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500"
];

let currentIndex = 0;
const carouselImg = document.getElementById('carouselImage');

function nextImage() {
  currentIndex = (currentIndex + 1) % carouselImages.length;
  carouselImg.src = carouselImages[currentIndex];
}

setInterval(nextImage, 3000);
