/* Builds the team cards from window.TEAM (defined in team-data.js). No need to edit this file.
   Card structure: header (photo + name, role, department, website link) and the description below. */
(function () {
  var list = document.getElementById("team-list");
  var team = window.TEAM;
  if (!list) return;
  if (!Array.isArray(team)) {
    list.innerHTML = '<p class="note">The team list could not be loaded. Please check assets/js/team-data.js for a missing comma or quotation mark.</p>';
    return;
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  team.forEach(function (p) {
    if (!p || !p.name) return;
    var card = el("article", "person");
    var head = el("div", "head");
    if (p.photo) {
      var img = el("img", "pic");
      img.src = p.photo;
      img.alt = p.alt || ("Portrait of " + p.name);
      img.loading = "lazy";
      if (p.photoPosition) img.style.objectPosition = p.photoPosition;
      head.appendChild(img);
    } else {
      var ph = el("div", "pic", "Photo");
      ph.setAttribute("aria-hidden", "true");
      head.appendChild(ph);
    }
    var txt = el("div", "txt");
    txt.appendChild(el("h3", "", p.name));
    if (p.role) txt.appendChild(el("div", "role", p.role));
    if (p.department) txt.appendChild(el("p", "dept", p.department));
    if (p.website) {
      var a = el("a", "more", "Website →");
      a.href = p.website;
      txt.appendChild(a);
    }
    head.appendChild(txt);
    card.appendChild(head);
    if (p.description) card.appendChild(el("p", "desc", p.description));
    list.appendChild(card);
  });
})();
