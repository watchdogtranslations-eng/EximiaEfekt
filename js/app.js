document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  const elements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((el) => observer.observe(el));
  } else {
    elements.forEach((el) => el.classList.add("is-visible"));
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});


// Basic mobile navigation fallback and external link safety
document.querySelectorAll('a[target="_blank"]').forEach((link) => {
  link.setAttribute('rel', 'noopener noreferrer');
});


document.querySelectorAll(".mobile-accordion-toggle").forEach((toggle)=>{
  toggle.addEventListener("click",()=>{
    const wrapper=toggle.closest(".mobile-accordion");
    const isOpen=wrapper.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded",String(isOpen));
  });
});

document.querySelectorAll("[data-open-accordion]").forEach((button)=>{
  button.addEventListener("click",(event)=>{
    const id=button.getAttribute("data-open-accordion");
    const wrapper=document.querySelector(`[data-mobile-accordion="${id}"]`);
    if(!wrapper)return;
    if(window.matchMedia("(max-width:760px)").matches){
      event.preventDefault();
      wrapper.classList.add("is-open");
      const toggle=wrapper.querySelector(".mobile-accordion-toggle");
      if(toggle)toggle.setAttribute("aria-expanded","true");
      wrapper.scrollIntoView({behavior:"smooth",block:"start"});
    }
  });
});

if(window.matchMedia("(max-width:760px)").matches){
  const first=document.querySelector('[data-mobile-accordion="eximia"]');
  if(first){
    first.classList.add("is-open");
    const toggle=first.querySelector(".mobile-accordion-toggle");
    if(toggle)toggle.setAttribute("aria-expanded","true");
  }
}
