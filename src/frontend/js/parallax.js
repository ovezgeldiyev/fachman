// partners start
const track = document.querySelector(".partners__track");

if (track) {
  const items = track.children;
  const trackWidth = track.scrollWidth / 2;

  gsap.set(track, { x: 0 });

  gsap.to(track, {
    x: -trackWidth,
    duration: 30, // ⬅ SPEED CONTROL (bigger = slower)
    ease: "linear",
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize((x) => parseFloat(x) % trackWidth),
    },
  });
}
// partners end

// highlights start
const highlights = document.querySelectorAll(".highlight");

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-active", entry.isIntersecting);
    });
  },
  { threshold: 0.6 },
);

highlights.forEach((el) => io.observe(el));

const highlightElements = document.querySelectorAll(".hero-highlight");
const highlight2Elements = document.querySelectorAll(".hero-highlight2");

const highlightObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-active", entry.isIntersecting);
    });
  },
  { threshold: 0.9 },
);

highlightElements.forEach((el) => highlightObserver.observe(el));
highlight2Elements.forEach((el) => highlightObserver.observe(el));

// highlights end

// hero slider
gsap.registerPlugin(ScrollTrigger);

const bannerImgs = gsap.utils.toArray(".heroBanner__image img");

const bannerTl = gsap.timeline({ repeat: -1 });

bannerImgs.forEach((img, i) => {
  const next = bannerImgs[(i + 1) % bannerImgs.length];

  bannerTl
    .to(img, { opacity: 1, duration: 0 }, "+=0")
    .to(img, { opacity: 0, duration: 1.2 }, "+=5")
    .to(next, { opacity: 1, duration: 1.2 }, "<");
});
const phoneImgs = gsap.utils.toArray(".heroPhone__inner img");

const phoneTl = gsap.timeline({
  repeat: -1,
  delay: 3,
});

phoneImgs.forEach((img, i) => {
  const next = phoneImgs[(i + 1) % phoneImgs.length];

  phoneTl
    .to(img, { opacity: 1, duration: 0 }, "+=0")
    .to(img, { opacity: 0, duration: 1 }, "+=5")
    .to(next, { opacity: 1, duration: 1 }, "<");
});

document.addEventListener("DOMContentLoaded", function () {
  gsap.registerPlugin(ScrollTrigger);

  const contentItems = document.querySelectorAll(".features__item-content");
  const imageItems = document.querySelectorAll(".features__item-image");

  contentItems.forEach((item, index) => {
    item.style.opacity = index === 0 ? "1" : "0.3";
  });

  imageItems.forEach((item, index) => {
    item.style.opacity = index === 0 ? "1" : "0.1";
  });

  imageItems.forEach((image, index) => {
    const imageWrapper = image.closest(".features__item");

    ScrollTrigger.create({
      trigger: imageWrapper,
      start: "top center",
      end: "bottom center",
      onEnter: () => activateItem(index),
      onEnterBack: () => activateItem(index),
      onLeave: () => deactivateItem(index),
      onLeaveBack: () => deactivateItem(index),
    });

    gsap.fromTo(
      image,
      {
        opacity: 0.1,
      },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: imageWrapper,
          start: "top 80%",
          end: "top 20%",
          scrub: true,
          onUpdate: (self) => {},
          onLeave: () => {
            image.style.opacity = 0;
          },
          onLeaveBack: () => {
            image.style.opacity = 0;
          },
        },
      },
    );
  });

  function activateItem(index) {
    contentItems.forEach((item, i) => {
      gsap.to(item, {
        opacity: i === index ? 1 : 0.1,
        duration: 0.1,
        ease: "power2.out",
      });
      item.classList.toggle("active", i === index);
    });

    imageItems.forEach((image, i) => {
      image.classList.toggle("active", i === index);
    });
  }

  function deactivateItem(index) {
    contentItems[index].classList.remove("active");
  }
});
