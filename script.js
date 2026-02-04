/* TYPEWRITER */
const tw = document.getElementById("typewriter");
const text = "Hi, I’m Kishhore | I Build Practical and User-Focused Software Solutions.";
let i = 0;

function typeWriter(){
  if(i < text.length){
    tw.textContent += text.charAt(i);
    i++;
    setTimeout(typeWriter, 45);
  }
}
typeWriter();

/* REVEAL ON SCROLL */
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");

      // Animate skill bars when skills section appears
      if(entry.target.id === "skills"){
        document.querySelectorAll(".fill").forEach(fill=>{
          fill.style.width = fill.dataset.width;
        });
      }
    }
  });
},{ threshold: 0.15 });

reveals.forEach(r=> observer.observe(r));

/* RIPPLE EFFECT */
document.querySelectorAll(".ripple").forEach(btn=>{
  btn.addEventListener("click", function(e){
    const circle = document.createElement("span");
    const diameter = Math.max(this.clientWidth, this.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - this.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${e.clientY - this.getBoundingClientRect().top - radius}px`;

    const ripple = this.getElementsByTagName("span")[0];
    if(ripple) ripple.remove();

    this.appendChild(circle);
  });
});

/* ACTIVE NAV INDICATOR */
const links = document.querySelectorAll(".nav-link");
const indicator = document.getElementById("navIndicator");

function moveIndicator(el){
  indicator.style.width = el.offsetWidth + "px";
  indicator.style.left = el.offsetLeft + "px";
}

window.addEventListener("load", ()=>{
  const active = document.querySelector(".nav-link.active");
  if(active) moveIndicator(active);
});

links.forEach(link=>{
  link.addEventListener("click", ()=>{
    links.forEach(l=> l.classList.remove("active"));
    link.classList.add("active");
    moveIndicator(link);
  });
});

/* GOOGLE FORM SUBMIT (Placeholder) */
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  const formURL =
    "https://docs.google.com/forms/d/e/1FAIpQLSfLKN1p44ElujKYcsE9T7vCq8Dop19AuUW3KVZGHzxeALEh6g/formResponse";

  let formData = new FormData();

  formData.append("entry.411461342", name);
  formData.append("entry.1331411817", email);
  formData.append("entry.773449971", message);

  fetch(formURL, {
    method: "POST",
    mode: "no-cors",
    body: formData,
  })
    .then(() => {
      document.getElementById("successMsg").innerText =
        "✅ Message sent successfully!";
      document.getElementById("contactForm").reset();
    })
    .catch(() => {
      document.getElementById("successMsg").innerText =
        "❌ Message failed to send. Try again!";
    });
});

/* THEME TOGGLE */
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleBtn.innerText = "☀️ Light";
  } else {
    toggleBtn.innerText = "🌙 Dark";
  }
});

/* PROJECT CLICK → OPEN GITHUB */
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    const gitLink = card.getAttribute("data-git");
    if (gitLink) {
      window.open(gitLink, "_blank");
    }
  });
});

