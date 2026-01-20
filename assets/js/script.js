// feature
const items = document.querySelectorAll(".feature-item");
const imgBox = document.getElementById("feature-img");
const activeBar = document.querySelector(".active-bar");

let index = 0;

function updateActive(i) {
  items.forEach((e) => e.classList.remove("active"));
  items[i].classList.add("active");

  imgBox.src = items[i].getAttribute("data-img");
  activeBar.style.top = items[i].offsetTop + "px";
}

items.forEach((item, i) => {
  item.addEventListener("click", () => {
    index = i;
    updateActive(i);
  });
});

// Auto-slide
setInterval(() => {
  index = (index + 1) % items.length;
  updateActive(index);
}, 7000);

// Initialize bar
updateActive(0);

// feature

// slider
import { Snap } from "https://esm.sh/vevet@5";

$(document).ready(function () {
  const container = $("#carousel")[0];

  const carousel = new Snap({
    container,
    direction: "horizontal",
    grabCursor: true,
    centered: true,
    loop: true,
    gap: 10,
    freemode: true,
  });

  carousel.on("update", () => {
    const depth = 200;
    const rotation = 20;
    const scale = 1 / (180 / rotation);
    const halfAngle = (rotation * Math.PI) / 180 / 2;

    carousel.slides.forEach(({ element, coord, progress, size }) => {
      const factor = 1 - Math.cos(progress * scale * Math.PI);

      const xOffset = progress * (size / 3) * factor;
      const zOffset = ((size * 0.5) / Math.sin(halfAngle)) * factor - depth;
      const rotateY = progress * rotation;

      $(element).css(
        "transform",
        `translateX(${
          coord + xOffset
        }px) translateZ(${zOffset}px) rotateY(${rotateY}deg)`
      );
    });
  });

  $("#carousel").addClass("ready");
});
// slider

// owl
$(document).ready(function () {
  $(".review-carousel").owlCarousel({
    loop: true,
    margin: 10,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 1,
      },
      1000: {
        items: 1,
      },
    },
  });
});

// owl
