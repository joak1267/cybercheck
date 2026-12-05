const { spawnSync } = require("child_process");

const code = `
  const wideElements = [];
  document.querySelectorAll('*').forEach(el => {
    if (el.offsetWidth > window.innerWidth) {
      wideElements.push({
        tag: el.tagName,
        id: el.id,
        className: el.className ? el.className.toString().slice(0, 80) : '',
        offsetWidth: el.offsetWidth,
        scrollWidth: el.scrollWidth
      });
    }
  });
  console.log(JSON.stringify(wideElements.slice(0, 10)));
`;

console.log("Checking elements with overflow on mobile (390px)...");
