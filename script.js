AOS.init({
  duration: 900,
  once: true
});

const text = "Frontend Developer • Clean UI Lover";
let i = 0;

function typing() {
  if (i < text.length) {
    document.querySelector(".typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 70);
  }
}

typing();
