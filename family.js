// 우리 세대 가족 목록. 생년은 확인되는 대로 born 에 넣는다 (생년월일은 넣지 않는다).
const FAMILIES = [
  { adults: ["심상희", "정진이"], kids: ["심서원", "심이섭"] },
  { adults: ["심경주", "심상용"], kids: [] },
  { adults: ["나희영", "박장철"], kids: ["박정재"] },
  { adults: ["윤대원"], kids: ["윤서준"] },
  { adults: ["박천일", "김광미"], kids: ["박서진", "박서린"] },
  { adults: ["심수연", "성종진"], kids: ["성나은"] },
  { adults: ["나희진", "홍상석"], kids: ["홍하윤"] },
  { adults: ["박은지", "김용민"], kids: ["김다인"] },
  { adults: ["박천표"], kids: [] },
  { adults: ["심세연"], kids: [] },
  { adults: ["윤미선"], kids: ["임유찬"] },
  { adults: ["임채준", "박혜진"], kids: ["임도윤", "임라현"] }
];
const BORN = {}; // 예: BORN["심서원"] = 2020;

const ZODIAC = ["원숭이", "닭", "개", "돼지", "쥐", "소", "호랑이", "토끼", "용", "뱀", "말", "양"];
function tag(name) {
  const y = BORN[name];
  return y ? `<small>${y} · ${ZODIAC[y % 12]}띠</small>` : "";
}
document.getElementById("families").innerHTML = FAMILIES.map(f => `
  <div class="family">
    <div class="adults">${f.adults.map(n => `<span class="card">${n}${tag(n)}</span>`).join("")}</div>
    ${f.kids.length ? `<div class="kids">${f.kids.map(n => `<span class="card kid">${n}${tag(n)}</span>`).join("")}</div>` : ""}
  </div>`).join("");
