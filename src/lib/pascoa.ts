// Data do Domingo de Páscoa (calendário gregoriano, algoritmo anónimo de Meeus).
export function domingoDePascoa(ano: number): Date {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(ano, mes - 1, dia);
}

// A próxima Páscoa a partir de hoje (inclui o próprio domingo).
export function proximaPascoa(hoje = new Date()): Date {
  const inicioDoDia = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const desteAno = domingoDePascoa(hoje.getFullYear());
  return desteAno >= inicioDoDia ? desteAno : domingoDePascoa(hoje.getFullYear() + 1);
}

const meses = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

export function formatarData(d: Date): string {
  return `${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;
}
