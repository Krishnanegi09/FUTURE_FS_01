const root=document.documentElement;
const themeToggle=document.getElementById("themeToggle");
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
const form=document.getElementById("contactForm");
const message=document.getElementById("formMessage");

themeToggle.addEventListener("click",()=>{
  root.classList.toggle("light");
  themeToggle.textContent=root.classList.contains("light")?"☾":"☼";
});
menuToggle.addEventListener("click",()=>navLinks.classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();

form.addEventListener("submit",e=>{
  e.preventDefault();
  message.textContent="Thanks! The form UI is working. Connect Formspree, EmailJS, Resend or your backend to deliver messages.";
  message.style.color="var(--accent)";
  form.reset();
});
