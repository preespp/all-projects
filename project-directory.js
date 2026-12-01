const filters = document.querySelector('.project-filters');
const featured = document.getElementById('featured-projects');
const archive = document.getElementById('archive');
const more = document.getElementById('more-projects');
const count = document.getElementById('project-count');
const featuredLimit = 6;
const entries = [...featured.children, ...more.children];
const buttons = filters.querySelectorAll('[data-project-filter]');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const type = button.dataset.projectFilter;
    const matches = type === 'all'
      ? entries
      : entries.filter((entry) => entry.dataset.projectTypes.split(' ').includes(type));
    const remainder = matches.slice(featuredLimit);

    featured.replaceChildren(...matches.slice(0, featuredLimit));
    more.replaceChildren(...remainder);
    archive.hidden = remainder.length === 0;
    count.textContent = `${matches.length} ${matches.length === 1 ? 'project' : 'projects'}`;

    for (const filter of buttons) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }
  });
}

filters.hidden = false;
