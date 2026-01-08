const navbarToggle = document.querySelector(".navbar-toggle");
const navigation = document.querySelector(".navigation");

navbarToggle.addEventListener("click", () => {
  navigation.classList.toggle("active");
  navbarToggle.classList.toggle("active");
});
