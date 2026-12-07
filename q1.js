// 1-1번
const cafe_title = document.querySelector("#cafe-title");
const menu = document.querySelectorAll(".menu");

// 1-2번
console.log(cafe_title.textContent);
console.log(menu.length);

// 1-3번
menu.forEach((menu, index) => {
  console.log(`${index + 1}. ${menu.textContent}`);
});

// 1-4번
cafe_title.textContent = "KANT 카페 메뉴판";

// 1-5번
menu[1].classList.add("best");

// 1-6번
menu[3].classList.toggle("soldout");
console.log(menu[3].classList.contains("soldout"));

// 1-7번
const iceTea = document.createElement("li");
iceTea.textContent = "아이스티";
iceTea.classList.add("menu");
const menuList = document.querySelector(".menu-list");
menuList.append(iceTea);

// 1-8번
menu[2].remove();

// 1-9번
const add_notice = document.querySelector("#notice");
add_notice.innerHTML = "공지: <b>NEW</b> 아이스티 출시!";

// 1-10번
const total_menu = document.querySelectorAll(".menu");
console.log(`최종 메뉴 수: ${total_menu.length}`);
