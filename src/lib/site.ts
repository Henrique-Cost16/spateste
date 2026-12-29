
export const business = {
  name: 'Spa Dourados PetShop', phone: '(71) 98323-0101',
  address: 'Rua Monsenhor Gaspar Sadoc, 626',
  detail: 'Edifício Sylvio Roberto, unidade 001',
  district: 'Costa Azul, Salvador – BA', zip: '41760-200',
  hours: 'Terça a sábado, das 9h às 17h',
  unconfirmedHours: 'Segunda e domingo: a confirmar',
  whatsappEnabled: false,
};
export const photos = { golden: "/images/golden.jpg", cat: "/images/cat.jpg", dog: "/images/dog.jpg", walk: "/images/walk.jpg", groom: "/images/groom.jpg", food: "/images/food.jpg" };
export const categories = ['Rações para cães', 'Rações para gatos', 'Petiscos', 'Acessórios', 'Brinquedos', 'Produtos de higiene'];
export const products = [
  { id: 'racao-caes', name: 'Ração para cães', category: 'Rações para cães', description: 'Opções de alimentação para o dia a dia do seu cão.', image: photos.food, alt: 'Tigela com ração, fotografia ilustrativa' },
  { id: 'racao-gatos', name: 'Ração para gatos', category: 'Rações para gatos', description: 'Consulte as opções de alimentação para seu gato.', image: photos.cat, alt: 'Gato, fotografia ilustrativa da categoria' },
  { id: 'petiscos', name: 'Petiscos para pets', category: 'Petiscos', description: 'Uma categoria para pequenos momentos de carinho.', image: photos.food, alt: 'Alimento para pets, fotografia ilustrativa da categoria' },
  { id: 'acessorios', name: 'Acessórios de passeio', category: 'Acessórios', description: 'Itens para acompanhar as descobertas do seu pet.', image: photos.walk, alt: 'Cães ao ar livre, fotografia ilustrativa da categoria' },
  { id: 'brinquedos', name: 'Brinquedos para pets', category: 'Brinquedos', description: 'Sugestões para enriquecer a rotina e a diversão.', image: photos.dog, alt: 'Cão, fotografia ilustrativa da categoria' },
  { id: 'higiene', name: 'Cuidados de higiene', category: 'Produtos de higiene', description: 'Consulte os produtos indicados para a rotina do seu pet.', image: photos.groom, alt: 'Cão durante banho, fotografia ilustrativa da categoria' },
];
export const services = [
  { name: 'Banho', description: 'Um momento de cuidado para deixar seu pet limpo e confortável. Consulte os produtos e procedimentos utilizados.', image: photos.groom, icon: 'bath' },
  { name: 'Tosa', description: 'Cuidados com a pelagem, respeitando as particularidades do seu pet. Consulte os tipos de tosa disponíveis.', image: photos.dog, icon: 'scissors' },
  { name: 'Higiene e estética', description: 'Atenção aos cuidados do dia a dia e ao bem-estar do seu companheiro. Procedimentos sujeitos à confirmação.', image: photos.cat, icon: 'sparkles' },
  { name: 'Produtos para pets', description: 'Alimentação, acessórios e cuidados para acompanhar cada fase. Consulte as categorias e o estoque real.', image: photos.food, icon: 'bag' },
];
export function filterProducts(q: string, category: string) {
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return products.filter(p => (!category || p.category === category) && normalize(`${p.name} ${p.category}`).includes(normalize(q)));
}
export function interestMessage(ids: string[]) {
  const selected = products.filter(p => ids.includes(p.id));
  if (!selected.length) return '';
  return `Olá, Spa Dourados! Gostaria de consultar disponibilidade e orçamento para:\n${selected.map(p => `• ${p.name}`).join('\n')}\nOs itens do catálogo são demonstrativos. Poderiam confirmar as opções disponíveis?`;
}
export function bookingMessage(data: Record<string, string>) {
  return `Olá, Spa Dourados! Gostaria de solicitar um atendimento.\nTutor: ${data['tutor'] ?? ''}\nPet: ${data['pet'] ?? ''}\nEspécie: ${data['species'] ?? ''}\nPorte: ${data['size'] ?? ''}\nServiço: ${data['service'] ?? ''}\nData preferida: ${data['date'] ?? ''}\nHorário preferido: ${data['time'] ?? ''}${data['notes'] ? `\nObservações: ${data['notes']}` : ''}\nEntendo que esta é uma solicitação e que o horário depende da confirmação do estabelecimento.`;
}
export function pageHead(title: string, description: string) {
  return { meta: [{ title: `${title} | Spa Dourados PetShop` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Spa Dourados PetShop` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
