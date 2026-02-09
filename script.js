const posters = [
  "https://img.sanishtech.com/u/8b0be17f2115609172a56d69a7ed89cc.png",
  "https://img.sanishtech.com/u/73ddbd5e9d0fa44c3577861da88f1e55.png",
  "https://img.sanishtech.com/u/8d4132b94d470a2642666a4142bc28bd.png",
  "https://img.sanishtech.com/u/a6901dcbe039425252c8bc33d3b6d8f6.png"
];

let i = 0;
setInterval(() => {
  document.getElementById("bannerImg").src = posters[i];
  i = (i + 1) % posters.length;
}, 3000);
