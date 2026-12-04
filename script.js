gsap.from("nav", {
  y: -40,
  opacity: 0,
  duration: 1,
});

gsap.from(".tag", {
  opacity: 0,
  y: 20,
  duration: 0.8,
  delay: 0.3,
});

gsap.from(".heading", {
  opacity: 0,
  y: 80,
  duration: 1.2,
  delay: 0.5,
});

gsap.from(".description", {
  opacity: 0,
  y: 30,
  duration: 1,
  delay: 0.8,
});

gsap.from(".explore", {
  opacity: 0,
  scale: 0.7,
  duration: 0.8,
  delay: 1,
});


gsap.from(".visual", {
  x: 100,
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});

// Gentle 360 roatational animation
gsap.to(".visual img", {
  y: -25,
  rotationZ: 2,
  rotationX: 3,
  scale: 1.04,
  duration: 3,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

gsap.from(".visual img", {
  opacity: 0,
  y: 80,
  scale: 0.9,
  duration: 1.5,
  ease: "power3.out"
}); 

const planet = gsap.timeline({
  repeat: -1,
  yoyo: true
});

planet.to(".visual img", {
  y: -25,
  rotationZ: 2,
  rotationX: 3,
  rotationY: 2,
  scale: 1.04,
  duration: 3,
  ease: "sine.inOut"
});

// Subtle planetary vibration
gsap.to(".visual img", {
  keyframes: [
    { x: -2, rotationZ: -0.5 },
    { x: 2, rotationZ: 0.5 },
    { x: -1, rotationZ: -0.3 },
    { x: 0, rotationZ: 0 }
  ],
  duration: 0.8,
  repeat: -1,
  ease: "sine.inOut"
});

