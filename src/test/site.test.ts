import { describe, expect, it } from 'vitest';
import { bookingMessage, business, filterProducts, interestMessage } from '@/lib/site';
describe('Demonstração comercial', () => {
 it('mantém WhatsApp desativado', () => { expect(business.whatsappEnabled).toBe(false); });
 it('pesquisa sem distinguir acentos e respeita a categoria', () => { expect(filterProducts('racao', 'Rações para gatos').map(p => p.id)).toEqual(['racao-gatos']); });
 it('retorna vazio quando nenhum produto corresponde', () => { expect(filterProducts('inexistente', '')).toEqual([]); });
 it('organiza somente os itens selecionados e não inventa preço', () => { const m = interestMessage(['racao-caes']); expect(m).toContain('• Ração para cães'); expect(m).not.toContain('Ração para gatos'); expect(m).not.toContain('R$'); expect(interestMessage([])).toBe(''); });
 it('identifica agendamento como solicitação sujeita a confirmação', () => { const m = bookingMessage({ tutor: 'Ana', pet: 'Lua', species: 'Gato', size: 'Pequeno', service: 'Banho', date: '2027-01-05', time: '10:00' }); expect(m).toContain('Tutor: Ana'); expect(m).toContain('Pet: Lua'); expect(m).toContain('Data preferida: 2027-01-05'); expect(m).toContain('horário depende da confirmação do estabelecimento'); expect(m).not.toContain('Observações:'); });
});
