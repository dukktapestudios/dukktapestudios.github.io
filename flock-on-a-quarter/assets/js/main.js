// The only script on the site (plain JavaScript, no libraries).

// 1) Placeholder buttons (href="#") shouldn't jump to the top of the page.
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[data-placeholder]');
  if (a) { e.preventDefault(); }
});

// 2) Farm Updates page: show only posts for one area, e.g. updates.html?area=goats
//    Without JavaScript the page simply shows every post.
(function () {
  var list = document.getElementById('post-list');
  if (!list) { return; }
  var AREAS = {
    house:    { name: 'Farmhouse News',  intro: 'General farm news and updates from the farmhouse.' },
    goats:    { name: 'Goat Pen',        intro: 'Updates from the goat pen.' },
    chickens: { name: 'Chicken Coop',    intro: 'Updates from the chicken coop.' },
    turkey:   { name: 'Turkey Run',      intro: 'Updates about the pet turkey.' }
  };
  var area = new URLSearchParams(window.location.search).get('area');
  if (!area || !AREAS.hasOwnProperty(area)) { area = 'all'; }
  var posts = list.querySelectorAll('li[data-area]');
  var shown = 0;
  for (var i = 0; i < posts.length; i++) {
    var match = (area === 'all' || posts[i].getAttribute('data-area') === area);
    posts[i].hidden = !match;
    if (match) { shown++; }
  }
  if (area !== 'all') {
    document.getElementById('page-title').textContent = AREAS[area].name;
    document.getElementById('page-intro').textContent = AREAS[area].intro;
    document.title = AREAS[area].name + ' | Flock on a Quarter';
  }
  var links = document.querySelectorAll('.filters a');
  for (var j = 0; j < links.length; j++) {
    var on = links[j].getAttribute('data-filter') === area;
    if (on) { links[j].setAttribute('aria-current', 'true'); } else { links[j].removeAttribute('aria-current'); }
  }
  var empty = document.getElementById('no-posts');
  if (empty) { empty.hidden = shown !== 0; }
  var note = document.getElementById('example-note');
  if (note && shown === 0) { note.hidden = true; }
})();
