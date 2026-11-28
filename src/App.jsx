import React, { useState, useEffect, useRef } from 'react';
import {
  Trophy, Flame, Heart, Shield, Sword, Zap, CheckCircle2, XCircle,
  BookOpen, Target, Award, RotateCcw, ChevronRight, Lock, Unlock,
  Volume2, VolumeX, Sparkles, AlertTriangle, BarChart3, User,
  Download, Upload, Play, SkipForward, Filter, Star, ArrowLeft,
  Brain, Scale, Monitor, FileText, Calculator, Layers
} from 'lucide-react';

const BANCAS = [
  'Todas',
  'Cebraspe',
  'FGV',
  'FCC',
  'Vunesp',
  'Cesgranrio',
  'IDECAN',
  'Instituto AOCP',
  'IBFC',
  'Quadrix',
  'Consulplan',
  'Fundatec'
];

const DISCIPLINAS = [
  {
    id: 'portugues',
    nome: 'Língua Portuguesa',
    cor: 'from-indigo-500 to-violet-600',
    corTexto: 'text-indigo-400',
    corBorda: 'border-indigo-500/30',
    icone: FileText,
    fases: [
      { id: 1, nivel: 'Fase 1 • Básico', titulo: 'Ortografia e Acentuação', assunto: 'Ortografia e Acentuação', bizu: 'Paroxítonas terminadas em ditongo crescente (ex.: história, série) levam acento. Não se acentuam mais ditongos abertos éi/ói em paroxítonas (ex.: ideia, heroico).' },
      { id: 2, nivel: 'Fase 2 • Fundamentos', titulo: 'Classes de Palavras e Verbos', assunto: 'Classes de Palavras', bizu: 'Verbos haver (sentido de existir) e fazer (tempo decorrido) são impessoais e ficam sempre na 3ª pessoa do singular.' },
      { id: 3, nivel: 'Fase 3 • Intermediário', titulo: 'Concordância e Regência', assunto: 'Concordância e Regência', bizu: 'Quem assiste no sentido de ver/presenciar exige preposição A (assistir ao filme). No sentido de ajudar, é transitivo direto (assistir o paciente).' },
      { id: 4, nivel: 'Fase 4 • Avançado', titulo: 'Crase e Pontuação', assunto: 'Crase e Pontuação', bizu: 'Nunca ocorre crase antes de verbo, palavra masculina ou pronome indefinido. Nunca separe sujeito do verbo com vírgula.' },
      { id: 5, nivel: 'Fase 5 • Chefão', titulo: 'Sintaxe e Interpretação', assunto: 'Sintaxe e Interpretação', bizu: 'Orações subordinadas adjetivas explicativas vêm entre vírgulas (generalizam); restritivas vêm sem vírgulas (limitam o sentido).' }
    ]
  },
  {
    id: 'rlm',
    nome: 'Raciocínio Lógico',
    cor: 'from-emerald-500 to-teal-600',
    corTexto: 'text-emerald-400',
    corBorda: 'border-emerald-500/30',
    icone: Calculator,
    fases: [
      { id: 1, nivel: 'Fase 1 • Básico', titulo: 'Proposições e Conectivos', assunto: 'Proposições e Conectivos', bizu: 'Na condicional (Se P, então Q), o único caso FALSO é Vera Fischer (V -> F = F). Em todos os outros casos, a condicional é verdadeira.' },
      { id: 2, nivel: 'Fase 2 • Fundamentos', titulo: 'Tabela-Verdade e Negação', assunto: 'Tabela-Verdade e Negação', bizu: 'Negação de "Se P, então Q": mantém a primeira E nega a segunda (P e ~Q). Negação de "Todo A é B": "Algum A não é B".' },
      { id: 3, nivel: 'Fase 3 • Intermediário', titulo: 'Equivalências Lógicas', assunto: 'Equivalências Lógicas', bizu: 'Equivalência da condicional (P -> Q): Contrapositiva (~Q -> ~P) ou Neymar (~P ou Q).' },
      { id: 4, nivel: 'Fase 4 • Avançado', titulo: 'Conjuntos e Porcentagem', assunto: 'Conjuntos e Porcentagem', bizu: 'Dois aumentos sucessivos de 10% não somam 20%, mas sim 21% (1,10 × 1,10 = 1,21).' },
      { id: 5, nivel: 'Fase 5 • Chefão', titulo: 'Combinatória e Probabilidade', assunto: 'Combinatória e Probabilidade', bizu: 'Se a ordem importa, use Arranjo. Se a ordem NÃO importa (ex.: formar comissões), use Combinação.' }
    ]
  },
  {
    id: 'constitucional',
    nome: 'Direito Constitucional',
    cor: 'from-amber-500 to-orange-600',
    corTexto: 'text-amber-400',
    corBorda: 'border-amber-500/30',
    icone: Scale,
    fases: [
      { id: 1, nivel: 'Fase 1 • Básico', titulo: 'Princípios Fundamentais', assunto: 'Princípios Fundamentais', bizu: 'Fundamentos da República (Art. 1º): SO-CI-DI-VA-PLU (Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho, Pluralismo político).' },
      { id: 2, nivel: 'Fase 2 • Fundamentos', titulo: 'Direitos e Garantias (Art. 5º)', assunto: 'Direitos Fundamentais', bizu: 'A casa é asilo inviolável: só se entra sem consentimento em flagrante delito, desastre, para prestar socorro ou, DURANTE O DIA, por determinação judicial.' },
      { id: 3, nivel: 'Fase 3 • Intermediário', titulo: 'Direitos Sociais e Nacionalidade', assunto: 'Nacionalidade', bizu: 'Cargos privativos de brasileiro nato (MP3.COM): Ministro do STF, Presidente/Vice da República, Presidente da Câmara, Presidente do Senado, Carreira diplomática, Oficial das Forças Armadas, Ministro de Estado da Defesa.' },
      { id: 4, nivel: 'Fase 4 • Avançado', titulo: 'Administração Pública (Art. 37)', assunto: 'Administração Pública CF', bizu: 'Princípios expressos do Art. 37: LIMPE (Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência).' },
      { id: 5, nivel: 'Fase 5 • Chefão', titulo: 'Organização dos Poderes', assunto: 'Organização dos Poderes', bizu: 'Medida Provisória tem força de lei imediata, vigência de 60 dias prorrogáveis uma vez por igual período, mas é vedada em matéria penal e processual penal.' }
    ]
  },
  {
    id: 'administrativo',
    nome: 'Direito Administrativo',
    cor: 'from-cyan-500 to-blue-600',
    corTexto: 'text-cyan-400',
    corBorda: 'border-cyan-500/30',
    icone: Shield,
    fases: [
      { id: 1, nivel: 'Fase 1 • Básico', titulo: 'Regime Jurídico e Princípios', assunto: 'Princípios Administrativos', bizu: 'Supremacia do interesse público e indisponibilidade do interesse público são as duas pedras de toque do Direito Administrativo.' },
      { id: 2, nivel: 'Fase 2 • Fundamentos', titulo: 'Poderes Administrativos', assunto: 'Poderes Administrativos', bizu: 'Poder de Polícia restringe direitos individuais em favor da coletividade; Poder Disciplinar pune servidores e particulares com vínculo específico.' },
      { id: 3, nivel: 'Fase 3 • Intermediário', titulo: 'Atos Administrativos', assunto: 'Atos Administrativos', bizu: 'Atributos dos atos (PATI): Presunção de legitimidade, Autoexecutoriedade, Tipicidade e Imperatividade. Anulação = ilegalidade; Revogação = conveniência e oportunidade.' },
      { id: 4, nivel: 'Fase 4 • Avançado', titulo: 'Licitações (Lei 14.133/2021)', assunto: 'Licitações', bizu: 'Modalidades na Nova Lei de Licitações: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo (extinguiu Tomada de Preços e Convite).' },
      { id: 5, nivel: 'Fase 5 • Chefão', titulo: 'Responsabilidade Civil do Estado', assunto: 'Responsabilidade Civil', bizu: 'A regra geral no Brasil (Art. 37, § 6º) é a responsabilidade objetiva (teoria do risco administrativo), cabendo direito de regresso contra o agente em caso de dolo ou culpa.' }
    ]
  },
  {
    id: 'informatica',
    nome: 'Informática',
    cor: 'from-fuchsia-500 to-pink-600',
    corTexto: 'text-fuchsia-400',
    corBorda: 'border-fuchsia-500/30',
    icone: Monitor,
    fases: [
      { id: 1, nivel: 'Fase 1 • Básico', titulo: 'Hardware e Sistemas Operacionais', assunto: 'Hardware e SO', bizu: 'Memória RAM é volátil (perde dados ao desligar); SSD/HD e ROM são não voláteis.' },
      { id: 2, nivel: 'Fase 2 • Fundamentos', titulo: 'Redes e Internet', assunto: 'Redes e Internet', bizu: 'HTTPS usa criptografia (TLS/SSL) na porta 443; HTTP trafega em texto claro na porta 80.' },
      { id: 3, nivel: 'Fase 3 • Intermediário', titulo: 'Segurança da Informação', assunto: 'Segurança da Informação', bizu: 'Phishing usa engenharia social para enganar o usuário; Ransomware sequestra dados mediante criptografia e exige resgate.' },
      { id: 4, nivel: 'Fase 4 • Avançado', titulo: 'Pacote Office e Atalhos', assunto: 'Pacote Office', bizu: 'No Excel, o cifrão ($) trava linha ou coluna na referência absoluta (ex.: $A$1).' },
      { id: 5, nivel: 'Fase 5 • Chefão', titulo: 'Nuvem, Backup e Metadados', assunto: 'Nuvem e Backup', bizu: 'Backup incremental copia apenas o que mudou desde o último backup (completo ou incremental) e desmarca o atributo de arquivamento.' }
    ]
  }
];
