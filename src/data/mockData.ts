import type { CidadeResumo, Ocorrencia, Regional, UsuarioMock } from "../types/domain";

export const regionais: Regional[] = [
  {
    id: "ocnb",
    name: "Barreirinhas (OCNB)",
    municipios: [
      "Barreirinhas",
      "Humberto de Campos",
      "Icatu",
      "Morros",
      "Paulino Neves",
      "Primeira Cruz",
      "Tutóia",
      "Urbano Santos"
    ]
  },
  {
    id: "ocnp",
    name: "Pinheiro (OCNP)",
    municipios: [
      "Bacuri",
      "Cajapió",
      "Cândido Mendes",
      "Carutapera",
      "Godofredo Viana",
      "Guimarães",
      "Luís Domingues",
      "Maranhãozinho",
      "Matinha",
      "Mirinzal",
      "Palmeirândia",
      "Penalva",
      "Peri Mirim",
      "Pinheiro",
      "Porto Rico",
      "São Bento",
      "São João Batista",
      "São Vicente Ferrer"
    ]
  },
  {
    id: "ocst",
    name: "Presidente Dutra (OCST)",
    municipios: [
      "Colinas",
      "Presidente Dutra",
      "Tuntum"
    ]
  },
  {
    id: "ocsz",
    name: "Imperatriz (OCSZ)",
    municipios: [
      "Açailândia",
      "Imperatriz",
      "João Lisboa"
    ]
  },
  {
    id: "ocsj",
    name: "São João dos Patos (OCSJ)",
    municipios: [
      "Pastos Bons",
      "São João dos Patos",
      "Sucupira do Norte"
    ]
  },
  {
    id: "ocsd",
    name: "Pedreiras (OCSD)",
    municipios: [
      "Alto Alegre do Maranhão",
      "Bernardo do Mearim",
      "Conceição do Lago Açu",
      "Esperantinópolis",
      "Igarapé Grande",
      "Independência",
      "Lago da Pedra",
      "Lago do Junco",
      "Lago Verde",
      "Lima Campos",
      "Livramento (Povoado)",
      "Paulo Ramos",
      "Pedreiras",
      "Peritoró",
      "São Luís Gonzaga",
      "Trizidela do Vale"
    ]
  },
  {
    id: "ocsc",
    name: "Chapadinha (OCSC)",
    municipios: [
      "Afonso Cunha",
      "Anapurus",
      "Brejo",
      "Buriti",
      "Chapadinha",
      "Coelho Neto",
      "Duque Bacelar",
      "Magalhães de Almeida",
      "Mata Roma",
      "Santa Quitéria",
      "São Benedito do Rio Preto",
      "São Bernardo"
    ]
  },
  {
    id: "ocsi_ocss",
    name: "Santa Inês (OCSI / OCSS)",
    municipios: [
      "Pindaré-Mirim",
      "Pio XII",
      "Santa Inês"
    ]
  },
  {
    id: "ocsu",
    name: "Itapecuru-Mirim (OCSU)",
    municipios: [
      "Bacabeira",
      "Cantanhede",
      "Entroncamento (Povoado)",
      "Itapecuru-Mirim",
      "Matões do Norte",
      "Miranda do Norte",
      "Pirapemas",
      "Presidente Vargas",
      "Santa Rita"
    ]
  }
];

export const cidades: CidadeResumo[] = [
  // 1. Barreirinhas (OCNB)
  { name: "Barreirinhas", regionalId: "ocnb", regionalName: "Barreirinhas (OCNB)", openOccurrences: 1, closedOccurrences: 4, withoutForecast: 1, overdue: 0, pendingCommunication: 1 },
  { name: "Humberto de Campos", regionalId: "ocnb", regionalName: "Barreirinhas (OCNB)", openOccurrences: 1, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 1 },
  { name: "Icatu", regionalId: "ocnb", regionalName: "Barreirinhas (OCNB)", openOccurrences: 1, closedOccurrences: 2, withoutForecast: 0, overdue: 1, pendingCommunication: 1 },
  { name: "Morros", regionalId: "ocnb", regionalName: "Barreirinhas (OCNB)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Paulino Neves", regionalId: "ocnb", regionalName: "Barreirinhas (OCNB)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Primeira Cruz", regionalId: "ocnb", regionalName: "Barreirinhas (OCNB)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Tutóia", regionalId: "ocnb", regionalName: "Barreirinhas (OCNB)", openOccurrences: 1, closedOccurrences: 3, withoutForecast: 1, overdue: 0, pendingCommunication: 1 },
  { name: "Urbano Santos", regionalId: "ocnb", regionalName: "Barreirinhas (OCNB)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },

  // 2. Pinheiro (OCNP)
  { name: "Bacuri", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Cajapió", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Cândido Mendes", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 2, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Carutapera", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 4, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Godofredo Viana", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Guimarães", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Luís Domingues", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Maranhãozinho", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Matinha", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 2, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Mirinzal", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Palmeirândia", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Penalva", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 3, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Peri Mirim", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Pinheiro", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 8, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Porto Rico", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "São Bento", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 5, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "São João Batista", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 2, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "São Vicente Ferrer", regionalId: "ocnp", regionalName: "Pinheiro (OCNP)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },

  // 3. Presidente Dutra (OCST)
  { name: "Colinas", regionalId: "ocst", regionalName: "Presidente Dutra (OCST)", openOccurrences: 0, closedOccurrences: 3, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Presidente Dutra", regionalId: "ocst", regionalName: "Presidente Dutra (OCST)", openOccurrences: 0, closedOccurrences: 5, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Tuntum", regionalId: "ocst", regionalName: "Presidente Dutra (OCST)", openOccurrences: 0, closedOccurrences: 2, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },

  // 4. Imperatriz (OCSZ)
  { name: "Açailândia", regionalId: "ocsz", regionalName: "Imperatriz (OCSZ)", openOccurrences: 0, closedOccurrences: 6, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Imperatriz", regionalId: "ocsz", regionalName: "Imperatriz (OCSZ)", openOccurrences: 0, closedOccurrences: 9, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "João Lisboa", regionalId: "ocsz", regionalName: "Imperatriz (OCSZ)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },

  // 5. São João dos Patos (OCSJ)
  { name: "Pastos Bons", regionalId: "ocsj", regionalName: "São João dos Patos (OCSJ)", openOccurrences: 0, closedOccurrences: 2, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "São João dos Patos", regionalId: "ocsj", regionalName: "São João dos Patos (OCSJ)", openOccurrences: 0, closedOccurrences: 4, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Sucupira do Norte", regionalId: "ocsj", regionalName: "São João dos Patos (OCSJ)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },

  // 6. Pedreiras (OCSD)
  { name: "Alto Alegre do Maranhão", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Bernardo do Mearim", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Conceição do Lago Açu", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Esperantinópolis", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 2, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Igarapé Grande", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Independência", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Lago da Pedra", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 5, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Lago do Junco", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Lago Verde", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Lima Campos", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 2, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Livramento (Povoado)", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Paulo Ramos", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Pedreiras", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 6, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Peritoró", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 3, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "São Luís Gonzaga", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Trizidela do Vale", regionalId: "ocsd", regionalName: "Pedreiras (OCSD)", openOccurrences: 0, closedOccurrences: 4, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },

  // 7. Chapadinha (OCSC)
  { name: "Afonso Cunha", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Anapurus", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Brejo", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 1, closedOccurrences: 3, withoutForecast: 0, overdue: 0, pendingCommunication: 1 },
  { name: "Buriti", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 2, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Chapadinha", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 7, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Coelho Neto", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 4, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Duque Bacelar", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Magalhães de Almeida", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Mata Roma", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Santa Quitéria", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 2, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "São Benedito do Rio Preto", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "São Bernardo", regionalId: "ocsc", regionalName: "Chapadinha (OCSC)", openOccurrences: 0, closedOccurrences: 3, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },

  // 8. Santa Inês (OCSI / OCSS)
  { name: "Pindaré-Mirim", regionalId: "ocsi_ocss", regionalName: "Santa Inês (OCSI / OCSS)", openOccurrences: 0, closedOccurrences: 3, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Pio XII", regionalId: "ocsi_ocss", regionalName: "Santa Inês (OCSI / OCSS)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Santa Inês", regionalId: "ocsi_ocss", regionalName: "Santa Inês (OCSI / OCSS)", openOccurrences: 0, closedOccurrences: 8, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },

  // 9. Itapecuru-Mirim (OCSU)
  { name: "Bacabeira", regionalId: "ocsu", regionalName: "Itapecuru-Mirim (OCSU)", openOccurrences: 0, closedOccurrences: 3, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Cantanhede", regionalId: "ocsu", regionalName: "Itapecuru-Mirim (OCSU)", openOccurrences: 0, closedOccurrences: 2, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Entroncamento (Povoado)", regionalId: "ocsu", regionalName: "Itapecuru-Mirim (OCSU)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Itapecuru-Mirim", regionalId: "ocsu", regionalName: "Itapecuru-Mirim (OCSU)", openOccurrences: 0, closedOccurrences: 6, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Matões do Norte", regionalId: "ocsu", regionalName: "Itapecuru-Mirim (OCSU)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Miranda do Norte", regionalId: "ocsu", regionalName: "Itapecuru-Mirim (OCSU)", openOccurrences: 0, closedOccurrences: 3, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Pirapemas", regionalId: "ocsu", regionalName: "Itapecuru-Mirim (OCSU)", openOccurrences: 0, closedOccurrences: 0, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Presidente Vargas", regionalId: "ocsu", regionalName: "Itapecuru-Mirim (OCSU)", openOccurrences: 0, closedOccurrences: 1, withoutForecast: 0, overdue: 0, pendingCommunication: 0 },
  { name: "Santa Rita", regionalId: "ocsu", regionalName: "Itapecuru-Mirim (OCSU)", openOccurrences: 0, closedOccurrences: 4, withoutForecast: 0, overdue: 0, pendingCommunication: 0 }
];

export const usuariosMock: UsuarioMock[] = [
  {
    id: 1,
    nome: "Ana Beatriz Costa",
    email: "campo.barreirinhas@caema.ma.gov.br",
    telefone: "(98) 99120-1001",
    perfil: "campo",
    status: "ativo",
    municipios: ["Barreirinhas"],
    regionais: [],
    ultimoAcesso: "Hoje, 08h42",
  },
  {
    id: 2,
    nome: "Carlos Eduardo Lima",
    email: "gerente.barreirinhas@caema.ma.gov.br",
    telefone: "(98) 99120-1002",
    perfil: "gerente",
    status: "ativo",
    municipios: [
      "Barreirinhas",
      "Humberto de Campos",
      "Icatu",
      "Morros",
      "Paulino Neves",
      "Primeira Cruz",
      "Tutóia",
      "Urbano Santos"
    ],
    regionais: ["Barreirinhas (OCNB)"],
    ultimoAcesso: "Hoje, 09h15",
  },
  {
    id: 3,
    nome: "Marina Sousa Rocha",
    email: "ascom@caema.ma.gov.br",
    telefone: "(98) 99120-1003",
    perfil: "comunicacao",
    status: "ativo",
    municipios: [],
    regionais: [],
    ultimoAcesso: "Hoje, 09h36",
  },
  {
    id: 4,
    nome: "Roberto Menezes",
    email: "gestao@caema.ma.gov.br",
    telefone: "(98) 99120-1004",
    perfil: "gestao",
    status: "ativo",
    municipios: [],
    regionais: ["Pinheiro (OCNP)", "Barreirinhas (OCNB)"],
    ultimoAcesso: "Ontem, 18h10",
  },
  {
    id: 5,
    nome: "Helena Duarte",
    email: "admin@caema.ma.gov.br",
    telefone: "(98) 99120-1005",
    perfil: "admin",
    status: "ativo",
    municipios: [],
    regionais: ["Todas"],
    ultimoAcesso: "Hoje, 10h02",
  },
  {
    id: 6,
    nome: "Joana Maria Pires",
    email: "campo.humberto@caema.ma.gov.br",
    telefone: "(98) 99120-1006",
    perfil: "campo",
    status: "ativo",
    municipios: ["Humberto de Campos"],
    regionais: [],
    ultimoAcesso: "Hoje, 08h55",
  },
  {
    id: 7,
    nome: "Fabio Nascimento",
    email: "gerente.chapadinha@caema.ma.gov.br",
    telefone: "(98) 99120-1007",
    perfil: "gerente",
    status: "ativo",
    municipios: ["Brejo", "Chapadinha"],
    regionais: ["Chapadinha (OCSC)"],
    ultimoAcesso: "Hoje, 09h04",
  },
  {
    id: 8,
    nome: "Luciana Barros",
    email: "campo.itapecuru@caema.ma.gov.br",
    telefone: "(98) 99120-1008",
    perfil: "campo",
    status: "ativo",
    municipios: ["Itapecuru-Mirim"],
    regionais: [],
    ultimoAcesso: "Hoje, 07h58",
  },
  {
    id: 9,
    nome: "Marcos Vinicius Reis",
    email: "campo.icatu@caema.ma.gov.br",
    telefone: "(98) 99120-1009",
    perfil: "campo",
    status: "ativo",
    municipios: ["Icatu"],
    regionais: [],
    ultimoAcesso: "Hoje, 08h21",
  },
];

export const ocorrenciasIniciais: Ocorrencia[] = [
  {
    id: 1,
    municipio: "Barreirinhas",
    regionalId: "ocnb",
    titulo: "Ocorrência: Poço",
    contexto: "Poço",
    causaPublica: "manutenção no conjunto motobomba",
    situacao: "Equipe no local realizando diagnóstico",
    previsao: "Sem previsão definida",
    previsaoDetalhada: {
      modo: "sem_previsao",
      motivoSemPrevisao: "Sem previsão definida.",
      texto: "Sem previsão definida",
    },
    area: "Centro, Matriz",
    status: "sem_previsao",
    comunicacaoStatus: "pendente",
    textoComunicado:
      "A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a parada emergencial do Sistema de Abastecimento de Água de Barreirinhas, devido a manutenção no conjunto motobomba do poço P-02. Equipe operacional atua no diagnóstico e na adoção das medidas necessárias. O abastecimento será retomado gradativamente após a finalização dos serviços.\nÁrea afetada: Centro, Matriz.",
    mensagensAscom: [],
    pendencias: [
      {
        id: 101,
        tipo: "previsao",
        origem: "gerente",
        destino: "campo",
        status: "aberta",
        mensagem: "Informe uma previsão ou confirme que a ocorrência segue sem previsão.",
        criadaEm: "21/05 17h10",
      },
    ],
    notasEsclarecimento: [],
  },
  {
    id: 2,
    municipio: "Humberto de Campos",
    regionalId: "ocnb",
    titulo: "Ocorrência: ETA",
    contexto: "ETA",
    causaPublica: "manutenção operacional na estação de tratamento",
    situacao: "Equipe no local realizando reparo",
    previsao: "18h desta quinta-feira (21/05)",
    previsaoDetalhada: {
      modo: "com_previsao",
      data: "2026-05-21",
      horario: "18:00",
      texto: "18h desta quinta-feira (21/05)",
    },
    area: "Bairros altos",
    status: "aberta",
    comunicacaoStatus: "pendente",
    textoComunicado:
      "A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a parada emergencial do Sistema de Abastecimento de Água de Humberto de Campos, para execução de serviços de manutenção nos filtros da Estação de Tratamento de Água (ETA). Equipes operacionais já se encontram no local realizando os reparos necessários. O abastecimento será retomado gradativamente a partir das 18h desta quinta-feira (21/05).\nÁrea afetada: Bairros altos.",
    mensagensAscom: [],
    pendencias: [],
    notasEsclarecimento: [],
  },
  {
    id: 3,
    municipio: "Icatu",
    regionalId: "ocnb",
    titulo: "Ocorrência: Rompimento/vazamento",
    contexto: "Rede de distribuição",
    causaPublica: "vazamento em rede de distribuição",
    situacao: "Equipe no local realizando reparo",
    previsao: "17h desta quarta-feira (20/05)",
    previsaoDetalhada: {
      modo: "com_previsao",
      data: "2026-05-20",
      horario: "17:00",
      texto: "17h desta quarta-feira (20/05)",
    },
    area: "Vila Nova",
    status: "fora_do_prazo",
    comunicacaoStatus: "publicado",
    comunicacaoPublicadoEm: "20/05 15h40",
    textoComunicado:
      "A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a parada emergencial do poço P-01 do Sistema de Abastecimento de Água de Icatu, devido a vazamento em rede de distribuição. Equipes operacionais já se encontram no local realizando os reparos necessários. O abastecimento será retomado gradativamente a partir das 17h desta quarta-feira (20/05).\nÁrea afetada: Vila Nova.",
    mensagensAscom: [],
    pendencias: [
      {
        id: 301,
        tipo: "prazo",
        origem: "gestao",
        destino: "gerente",
        status: "aberta",
        mensagem: "Prazo vencido. Atualize a gestão e providencie nota de esclarecimento, se necessário.",
        criadaEm: "21/05 18h05",
      },
    ],
    notasEsclarecimento: [
      {
        id: 3001,
        texto: "As equipes seguem no local para conclusão do reparo na rede principal. A normalização será informada após teste operacional.",
        status: "pendente",
        criadaEm: "21/05 18h20",
      },
    ],
  },
  {
    id: 4,
    municipio: "Tutóia",
    regionalId: "ocnb",
    titulo: "Ocorrência: Falta de energia",
    contexto: "Energia elétrica",
    causaPublica: "falta de energia",
    situacao: "Aguardando concessionária de energia",
    previsao: "Sem previsão definida",
    previsaoDetalhada: {
      modo: "sem_previsao",
      motivoSemPrevisao: "Sem previsão definida.",
      texto: "Sem previsão definida",
    },
    area: "toda a cidade",
    status: "sem_previsao",
    comunicacaoStatus: "pedido_alteracao",
    textoComunicado:
      "A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a parada do Sistema de Abastecimento de Água de Tutóia, em decorrência de falta de energia. Equipes operacionais acompanham a ocorrência junto à concessionária. O abastecimento será retomado gradativamente após o retorno da energia elétrica.\nÁrea afetada: toda a cidade.",
    observacaoInterna: "ASCOM solicitou confirmação do protocolo da concessionária antes da publicação.",
    mensagensAscom: [],
    pendencias: [
      {
        id: 401,
        tipo: "atualizacao",
        origem: "comunicacao",
        destino: "campo",
        status: "aberta",
        mensagem: "Confirme se há protocolo da concessionária e reenvie o comunicado para a ASCOM.",
        criadaEm: "21/05 16h50",
      },
    ],
    notasEsclarecimento: [],
  },
  {
    id: 5,
    municipio: "Brejo",
    regionalId: "ocsc",
    titulo: "Rompimento em adutora",
    contexto: "Adutora principal",
    causaPublica: "Rompimento em adutora",
    situacao: "Parado, dano em avaliação",
    previsao: "Após avaliação técnica",
    area: "Sede do município",
    status: "aberta",
    comunicacaoStatus: "pendente",
    textoComunicado:
      "A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa parada emergencial do Sistema de Abastecimento de Água de Brejo, devido a rompimento em adutora. Equipe operacional atua na avaliação dos danos e na adoção das medidas necessárias.\nÁrea afetada: Sede do município.",
    mensagensAscom: [],
    pendencias: [],
    notasEsclarecimento: [],
  },
];
