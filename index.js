//   const rocket = document.querySelector(".neon-rocket");
//   const targets = document.querySelectorAll(".game-1");

//   targets.forEach(el => {
//     el.addEventListener("mouseenter", () => {
//       rocket.style.display = "block";
//     });

//     el.addEventListener("mouseleave", () => {
//       rocket.style.display = "none";
//     });
//   });

//   document.addEventListener("mousemove", (e) => {
//     rocket.style.left = e.clientX + "px";
//     rocket.style.top = e.clientY + "px";
//   });




let hh =document.querySelector(".m-btn2")


hh.addEventListener("click",function(){
    alert("jj")
})



// اخترنا 992px كـ breakpoint بين PC والموبايل
const mq = window.matchMedia("(max-width: 992px)");

// الدالة اللي بتطبق أو تشيل الكلاس
function handleResponsive(e) {
  const overlays = document.querySelectorAll(".add, .add2, .add3, .add4, .add5, .add6, .add7, .add8, .add9");
  
  if (e.matches) {
    // لما يكون أصغر من 992px --> شيل الكلاس
    overlays.forEach(el => el.classList.remove("add"));
  } else {
    // لما يكون أكبر من 992px --> ممكن ترجعه (لو حابة)
    overlays.forEach((el, index) => {
      if(index === 0) el.classList.add("add");
      if(index === 1) el.classList.add("add2");
      if(index === 2) el.classList.add("add3");
      if(index === 3) el.classList.add("add4");
      if(index === 4) el.classList.add("add5");
      if(index === 5) el.classList.add("add6");
      if(index === 6) el.classList.add("add7");
      if(index === 7) el.classList.add("add8");
      if(index === 8) el.classList.add("add9");
    });
  }
}

// استدعاء عند التحميل
handleResponsive(mq);

// استدعاء عند تغيير حجم الشاشة
mq.addEventListener("change", handleResponsive);