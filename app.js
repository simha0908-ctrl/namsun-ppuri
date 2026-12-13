const tabs = document.getElementById("tabs");
const panel = document.getElementById("panel");
const TODO = '<span class="todo">채울 예정</span>';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function render(m) {
  panel.innerHTML = `
  <article class="meet">
    <div class="meet-head">
      <span class="no">${esc(m.title)}</span>
      <h2>${esc(m.date)}</h2>
      <dl class="facts">
        <div><dt>장소</dt><dd>${esc(m.place)}</dd></div>
        <div><dt>참석</dt><dd>${esc(m.people)}</dd></div>
      </dl>
    </div>

    <section class="story">${m.story.map((st, k) => `
      <div class="scene">
        <div class="scene-head"><span class="step">${k + 1}</span><div><span class="when">${esc(st.when)}</span><h3>${esc(st.title)}</h3></div></div>
        <p>${esc(st.text)}</p>
        ${st.photos.length ? `<div class="shots n${st.photos.length}">${st.photos.map(f => `<a href="${m.photoDir}${f}.jpg" target="_blank" rel="noopener"><img src="${m.photoDir}${f}.jpg" alt="${esc(st.title)}" loading="lazy"></a>`).join("")}</div>` : ""}
      </div>`).join("")}
    </section>

    ${m.teams && m.teams.length ? `<section><h3>게임 팀</h3>
      <div class="teams">${m.teams.map(([t, w]) => `<div class="team"><b>${esc(t)}</b><span>${esc(w)}</span></div>`).join("")}</div>
      ${m.host ? `<p class="muted">${esc(m.host)}</p>` : ""}
    </section>` : ""}

    <section><h3>🏆 우승</h3><p class="winner">${m.winner ? esc(m.winner) : TODO}</p>${m.ranks ? `<p class="ranks">${m.ranks.map(esc).join("<br>")}</p>` : ""}</section>

    ${m.album ? `<section><a class="btn" href="${esc(m.album)}" target="_blank" rel="noopener">사진, 영상 전체 보기</a></section>` : ""}

    ${m.note ? `<p class="thanks">${esc(m.note)}</p>` : ""}
    <section><h3>한 줄 소감</h3><p>${m.comment ? esc(m.comment) : TODO}</p></section>
  </article>`;
}

function select(id) {
  const m = MEETINGS.find(x => x.id === id) || MEETINGS[0];
  tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.id === m.id));
  render(m);
  history.replaceState(null, "", "#" + m.id);
}

tabs.innerHTML = MEETINGS.map(m => `<button role="tab" data-id="${m.id}">${esc(m.tab)}</button>`).join("");
tabs.querySelectorAll("button").forEach(b => b.onclick = () => select(b.dataset.id));
select(location.hash.slice(1));
