import { useMemo, useState } from 'react';

const normalizar = texto =>
  String(texto ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

// Custom Hook genérico de búsqueda + filtro por estado para las listas de los módulos.
// - items: arreglo a filtrar
// - campos: nombres de las propiedades donde se busca el texto
// - campoFiltro: propiedad usada por el filtro de pastillas (opcional)
export const useSearch = (items, campos, campoFiltro) => {
  const [texto, setTexto] = useState('');
  const [filtro, setFiltro] = useState('Todos');

  const resultados = useMemo(() => {
    const q = normalizar(texto.trim());
    return items.filter(item => {
      const coincideFiltro = !campoFiltro || filtro === 'Todos' || item[campoFiltro] === filtro;
      const coincideTexto = !q || campos.some(c => normalizar(item[c]).includes(q));
      return coincideFiltro && coincideTexto;
    });
  }, [items, campos, campoFiltro, texto, filtro]);

  return { texto, setTexto, filtro, setFiltro, resultados };
};
