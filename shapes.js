// shapes.js

var shapes = {
  "خوذة": { value: 100, qty: 0, img: "https://i.ibb.co/ZpzF2TBN/Untitled-design-1.jpg" },
  "مفتاح": { value: 100, qty: 0, img: "https://i.ibb.co/6nm7HDn/key.png" },
  "بيت": { value: 200, qty: 0, img: "https://i.ibb.co/SXMcGv3/house.png" },
  "قطار": { value: 200, qty: 0, img: "https://i.ibb.co/3MS4z9h/train.png" },
  "سيارة": { value: 2000, qty: 0, img: "https://i.ibb.co/BL6J9y3/car.png" },
  "ألماسة": { value: 400, qty: 0, img: "https://i.ibb.co/Y20zrRg/diamond.png" },
  "خاتم": { value: 400, qty: 0, img: "https://i.ibb.co/kKwJXGh/ring.png" },
  "ذهب": { value: 800, qty: 0, img: "https://i.ibb.co/TkSLDkx/gold.png" },
  "ماعز": { value: 1000, qty: 0, img: "https://i.ibb.co/NFtH8cW/goat.png" },
  "دمية": { value: 1200, qty: 0, img: "https://i.ibb.co/W0cLx5L/doll.png" },
  "وردة": { value: 100, qty: 0, img: "https://i.ibb.co/N7Pcc9x/flower.png" },
  "دجاجة": { value: 30, qty: 0, img: "https://i.ibb.co/HH2x5Gn/chicken.png" },
  "كتكوت": { value: 10, qty: 0, img: "https://i.ibb.co/XXX111/chick.png" }
};

function renderShapes() {
  var grid = document.getElementById("shapesGrid");
  grid.innerHTML = "";
  for (let name in shapes) {
    let s = shapes[name];
    grid.innerHTML += `
      <div style="display:inline-block;text-align:center;margin:10px;">
        <img src="${s.img}" style="width:80px;height:80px;object-fit:contain"><br>
        <b>${name}</b><br>
        (${s.value})<br>
        <input type="number" min="0" value="${s.qty}" onchange="shapes['${name}'].qty=this.value">
      </div>`;
  }
}

function findCombinations(target, items, index=0, current=[], solutions=[]) {
  if (target === 0) { solutions.push([...current]); return; }
  if (index >= items.length || target < 0) return;
  let [name, value, maxQty] = items[index];
  for (let count=0; count<=maxQty; count++) {
    if (count > 0) current.push({name, count});
    findCombinations(target-(count*value), items, index+1, current, solutions);
    if (count > 0) current.pop();
  }
  return solutions;
}

function calculateShapes() {
  let target = parseInt(document.getElementById("targetInput").value) || 0;
  let items = Object.keys(shapes).map(n => [n, shapes[n].value, parseInt(shapes[n].qty)||0]);
  let sols = findCombinations(target, items);
  let box = document.getElementById("result");
  box.innerHTML = "";
  if (sols.length > 0) {
    sols.forEach((sol,i) => {
      let line = sol.map(x => `${x.count} × ${x.name}`).join(" + ");
      box.innerHTML += `🔹 احتمال ${i+1}: ${line}<br>`;
    });
  } else {
    box.innerHTML = "❌ لا يوجد توليفة تحقق الشعبية المطلوبة.";
  }
}

document.addEventListener("DOMContentLoaded", renderShapes);
