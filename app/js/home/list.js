/* The same areas and folders as a list, for a window that is too narrow for the map. */
function drawList() {
  const booklet = id => `<button class="item" data-id="${id}"><b>${BOOKLETS[id].name}</b><span>${BOOKLETS[id].line}</span></button>`;
  $('shelf').innerHTML = '<div class="list">' + filledAreas().map(([area, folders]) =>
    `<section style="--c:${AREAS[area].colour}"><h2>${AREAS[area].name}</h2>`
    + folders.map(folder => `<h3>${folder}</h3>${inFolder(area, folder).map(booklet).join('')}`).join('') + '</section>').join('') + '</div>';
}
