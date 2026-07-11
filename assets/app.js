const grid = document.querySelector('#product-grid');
const search = document.querySelector('#product-search');
const filters = document.querySelector('#category-filters');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-state');
document.querySelector('#year').textContent = new Date().getFullYear();
let products = [];
let activeCategory = 'Todos';
const normalize = value => (value || '').toString().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const whatsAppUrl = name => `https://wa.me/5521984360453?text=${encodeURIComponent(`Olá! Vi o produto ${name} no site dos Os Carvalhos e gostaria de solicitar orçamento.`)}`;
function card(product){
  const brand = product.marca ? `<p class="brand-line"><strong>Marca:</strong> ${product.marca}</p>` : '<p class="brand-line"><strong>Marca:</strong> aguardando confirmação</p>';
  return `<article class="product-card"><div class="product-image">Placeholder para imagem oficial</div><div class="product-body"><span class="category">${product.categoria}</span><h3>${product.nome}</h3>${brand}<p class="desc">${product.descricao}</p><a class="quote-btn" href="${whatsAppUrl(product.nome)}" data-track="whatsapp_produto" data-product="${product.id}">Solicitar orçamento</a></div></article>`;
}
function render(){
  const term = normalize(search.value);
  const visible = products.filter(product => {
    const haystack = normalize(`${product.nome} ${product.categoria} ${product.marca}`);
    const matchesTerm = !term || haystack.includes(term);
    const matchesCategory = activeCategory === 'Todos' || product.categoria === activeCategory;
    return matchesTerm && matchesCategory;
  });
  grid.innerHTML = visible.map(card).join('');
  empty.hidden = visible.length > 0;
  count.textContent = `${visible.length} produto${visible.length === 1 ? '' : 's'} encontrado${visible.length === 1 ? '' : 's'}`;
}
function renderFilters(){
  const categories = ['Todos', ...new Set(products.map(product => product.categoria))].sort((a,b)=> a === 'Todos' ? -1 : b === 'Todos' ? 1 : a.localeCompare(b,'pt-BR'));
  filters.innerHTML = categories.map(category => `<button class="filter-btn${category === activeCategory ? ' active' : ''}" type="button" data-category="${category}">${category}</button>`).join('');
}
filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-category]');
  if(!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  render();
});
search.addEventListener('input', render);
fetch('data/produtos.json').then(response => response.json()).then(data => {products = data; renderFilters(); render();}).catch(() => {count.textContent = 'Não foi possível carregar a vitrine.';});
