interface ResponsibleProfessional {
  fullName: string;
  role: string;
  position: string;
  profession: string;
  crefNumber: string | null;
}

export const RESPONSIBLE_PROFESSIONAL: ResponsibleProfessional = {
  fullName: 'Leonardo Rodrigues Brito',
  role: 'Responsável técnico',
  position: 'Sócio e responsável técnico',
  profession: 'Profissional de Educação Física',
  crefNumber: '206778-G/SP',
};

export const CREF_LOOKUP_URL =
  'https://cref-sp.implanta.net.br/ServicosOnline/Publico/ConsultaInscritos/';

export function crefLabel(professional: ResponsibleProfessional): string {
  return professional.crefNumber
    ? `Regulamentado CREF sob o nº ${professional.crefNumber}`
    : 'Regulamentado pelo CREF';
}
