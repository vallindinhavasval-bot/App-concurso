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
const QUESTOES = [
  { id: 'p1_1', disciplina: 'portugues', fase: 1, banca: 'FGV', tipo: 'multipla', enunciado: 'Assinale a alternativa em que todas as palavras estão corretamente grafadas segundo o Acordo Ortográfico vigente.', alternativas: ['Ideia, assembleia, heroico, jibóia.', 'Ideia, assembleia, heroico, jiboia.', 'Idéia, assembléia, heróico, jiboia.', 'Ideia, assembléia, heroico, jiboia.'], correta: 1, comentario: 'Ditongos abertos éi e ói em palavras paroxítonas perderam o acento gráfico: ideia, assembleia, heroico e jiboia.' },
  { id: 'p1_2', disciplina: 'portugues', fase: 1, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: Os vocábulos "história", "série" e "tênue" recebem acento gráfico pela mesma regra de acentuação.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Todas são palavras paroxítonas terminadas em ditongo crescente.' },
  { id: 'p1_3', disciplina: 'portugues', fase: 1, banca: 'Vunesp', tipo: 'multipla', enunciado: 'Assinale a alternativa em que o emprego do hífen está em conformidade com a norma-padrão.', alternativas: ['Auto-escola e infra-estrutura.', 'Anti-inflamatório e micro-ondas.', 'Microondas e antiinflamatório.', 'Contra-regra e ultra-som.'], correta: 1, comentario: 'Usa-se hífen quando o prefixo termina com a mesma vogal que inicia o segundo elemento: anti-inflamatório e micro-ondas.' },
  { id: 'p2_1', disciplina: 'portugues', fase: 2, banca: 'FCC', tipo: 'multipla', enunciado: 'Assinale a frase correta quanto à flexão verbal.', alternativas: ['Haviam muitos candidatos na sala.', 'Fazem dez anos que estudo para concursos.', 'Deve haver soluções mais simples para o caso.', 'Existia várias pendências no processo.'], correta: 2, comentario: 'O verbo "haver" no sentido de existir é impessoal e transmite sua impessoalidade ao auxiliar "dever" (Deve haver).' },
  { id: 'p2_2', disciplina: 'portugues', fase: 2, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: Na frase "Ele falou alto durante a reunião", o termo "alto" exerce função de advérbio.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. "Alto" modifica o verbo "falou", indicando modo, permanecendo invariável como advérbio.' },
  { id: 'p3_1', disciplina: 'portugues', fase: 3, banca: 'FGV', tipo: 'multipla', enunciado: 'Assinale a opção em que a regência verbal respeita a norma culta.', alternativas: ['O diretor assistiu o filme ontem.', 'Prefiro mais estudar do que trabalhar.', 'O cargo a que aspiro exige dedicação.', 'Obedecemos o regulamento interno.'], correta: 2, comentario: 'Quem aspira no sentido de almejar/desejar exige preposição "a" (aspirar a algo -> a que aspiro).' },
  { id: 'p3_2', disciplina: 'portugues', fase: 3, banca: 'Cesgranrio', tipo: 'multipla', enunciado: 'A concordância verbal está plenamente respeitada em:', alternativas: ['Aluga-se casas na praia.', 'Tratam-se de questões complexas.', 'Precisa-se de técnicos especializados.', 'Fazem cinco meses que o edital saiu.'], correta: 2, comentario: 'Com verbo transitivo indireto + índice de indeterminação do sujeito ("se"), o verbo fica obrigatoriamente no singular.' },
  { id: 'p4_1', disciplina: 'portugues', fase: 4, banca: 'Vunesp', tipo: 'multipla', enunciado: 'Assinale a alternativa em que o sinal indicativo de crase está empregado corretamente.', alternativas: ['O documento foi entregue à ela.', 'Voltamos à casa dos nossos pais.', 'Ele começou à estudar cedo.', 'Referimo-nos à todos os servidores.'], correta: 1, comentario: 'Diante da palavra "casa" especificada ("dos nossos pais"), ocorre a crase.' },
  { id: 'p4_2', disciplina: 'portugues', fase: 4, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: Na frase "Os servidores aprovados no concurso, tomarão posse amanhã", a vírgula está empregada corretamente.', alternativas: ['Certo', 'Errado'], correta: 1, comentario: 'Errado. Não se separa o sujeito ("Os servidores aprovados no concurso") do seu verbo ("tomarão") com vírgula.' },
  { id: 'p5_1', disciplina: 'portugues', fase: 5, banca: 'FGV', tipo: 'multipla', enunciado: 'Na frase "Os candidatos, que estudaram com método, foram aprovados", a oração destacada entre vírgulas indica que:', alternativas: ['Apenas uma parte dos candidatos estudou com método.', 'Todos os candidatos estudaram com método e foram aprovados.', 'Nenhum candidato estudou com método.', 'Há uma condição para a aprovação.'], correta: 1, comentario: 'Por estar entre vírgulas, trata-se de oração subordinada adjetiva explicativa, generalizando a característica a todos os candidatos.' },
  { id: 'p5_2', disciplina: 'portugues', fase: 5, banca: 'IDECAN', tipo: 'multipla', enunciado: 'Em "Entregaram o relatório ao juiz", o termo "ao juiz" classifica-se sintaticamente como:', alternativas: ['Objeto direto.', 'Objeto indireto.', 'Complemento nominal.', 'Agente da passiva.'], correta: 1, comentario: 'Quem entrega, entrega algo (objeto direto: o relatório) a alguém (objeto indireto: ao juiz).' },
  { id: 'r1_1', disciplina: 'rlm', fase: 1, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A sentença "Que belo dia para estudar!" constitui uma proposição lógica simples.', alternativas: ['Certo', 'Errado'], correta: 1, comentario: 'Errado. Frases exclamativas, interrogativas e imperativas não podem ser valoradas como verdadeiras ou falsas, logo não são proposições.' },
  { id: 'r1_2', disciplina: 'rlm', fase: 1, banca: 'FGV', tipo: 'multipla', enunciado: 'Se a proposição P é verdadeira e a proposição Q é falsa, qual o valor lógico de "Se P, então Q"?', alternativas: ['Verdadeiro.', 'Falso.', 'Indeterminado.', 'Tautológico.'], correta: 1, comentario: 'Na condicional (P -> Q), quando o antecedente é V e o consequente é F, o resultado lógico é Falso.' },
  { id: 'r2_1', disciplina: 'rlm', fase: 2, banca: 'Vunesp', tipo: 'multipla', enunciado: 'A negação lógica da proposição "Se estudo, então passo" é:', alternativas: ['Se não estudo, então não passo.', 'Não estudo e não passo.', 'Estudo e não passo.', 'Não estudo ou passo.'], correta: 2, comentario: 'Para negar "Se P, então Q", mantém-se a primeira parte e nega-se a segunda conectando com "e": "Estudo e não passo".' },
  { id: 'r2_2', disciplina: 'rlm', fase: 2, banca: 'IBFC', tipo: 'multipla', enunciado: 'A negação de "Todo servidor é pontual" é:', alternativas: ['Nenhum servidor é pontual.', 'Todo servidor não é pontual.', 'Algum servidor não é pontual.', 'Qualquer servidor é impontual.'], correta: 2, comentario: 'Nega-se o quantificador universal "Todo" com um particular negativo: "Algum servidor não é pontual".' },
  { id: 'r3_1', disciplina: 'rlm', fase: 3, banca: 'FCC', tipo: 'multipla', enunciado: 'Uma proposição logicamente equivalente a "Se chove, então a rua molha" é:', alternativas: ['Se a rua molha, então chove.', 'Se a rua não molha, então não chove.', 'Chove e a rua não molha.', 'Se não chove, então a rua não molha.'], correta: 1, comentario: 'A equivalência contrapositiva inverte e nega ambas as partes: "Se a rua não molha, então não chove".' },
  { id: 'r4_1', disciplina: 'rlm', fase: 4, banca: 'Cesgranrio', tipo: 'multipla', enunciado: 'Um produto sofre dois aumentos sucessivos de 10%. O aumento percentual total acumulado foi de:', alternativas: ['20%', '21%', '22%', '19%'], correta: 1, comentario: '1,10 × 1,10 = 1,21, o que corresponde a um aumento efetivo de 21%.' },
  { id: 'r5_1', disciplina: 'rlm', fase: 5, banca: 'Instituto AOCP', tipo: 'multipla', enunciado: 'De quantas maneiras distintas podemos formar uma comissão de 3 servidores escolhendo entre 5 candidatos?', alternativas: ['10', '60', '15', '20'], correta: 0, comentario: 'Como a ordem na comissão não importa, usa-se Combinação: C(5,3) = (5×4×3)/(3×2×1) = 10.' },
  { id: 'c1_1', disciplina: 'constitucional', fase: 1, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A dignidade da pessoa humana e o pluralismo político constituem fundamentos da República Federativa do Brasil.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Ambos estão expressamente previstos no art. 1º, incisos III e V, da Constituição Federal.' },
  { id: 'c1_2', disciplina: 'constitucional', fase: 1, banca: 'Quadrix', tipo: 'multipla', enunciado: 'Segundo a Constituição Federal, todo o poder emana do povo, que o exerce:', alternativas: ['Exclusivamente por meio de representantes eleitos.', 'Por meio de representantes eleitos ou diretamente, nos termos da Constituição.', 'Apenas mediante plebiscito e referendo.', 'Por delegação do Poder Executivo.'], correta: 1, comentario: 'Art. 1º, parágrafo único da CF/88: democracia semidireta (representantes eleitos ou diretamente).' },
  { id: 'c2_1', disciplina: 'constitucional', fase: 2, banca: 'FGV', tipo: 'multipla', enunciado: 'Sobre a inviolabilidade do domicílio (Art. 5º, XI), é permitido ingressar na casa sem consentimento do morador:', alternativas: ['A qualquer hora, por determinação judicial.', 'Durante o dia, por determinação judicial.', 'À noite, para cumprir mandado de busca e apreensão.', 'Apenas com autorização da autoridade policial.'], correta: 1, comentario: 'Determinação judicial só autoriza ingresso sem consentimento DURANTE O DIA. À noite apenas em flagrante delito, desastre ou socorro.' },
  { id: 'c3_1', disciplina: 'constitucional', fase: 3, banca: 'Vunesp', tipo: 'multipla', enunciado: 'É cargo privativo de brasileiro nato:', alternativas: ['Deputado Federal.', 'Senador da República.', 'Ministro do Supremo Tribunal Federal.', 'Governador de Estado.'], correta: 2, comentario: 'Art. 12, § 3º da CF/88: Ministro do STF é cargo privativo de brasileiro nato.' },
  { id: 'c4_1', disciplina: 'constitucional', fase: 4, banca: 'Consulplan', tipo: 'multipla', enunciado: 'A publicidade dos atos, programas e obras dos órgãos públicos deverá ter caráter:', alternativas: ['Promocional da autoridade.', 'Educativo, informativo ou de orientação social.', 'Partidário e institucional.', 'Sigiloso por regra.'], correta: 1, comentario: 'Art. 37, § 1º da CF/88: caráter educativo, informativo ou de orientação social, vedada promoção pessoal.' },
  { id: 'c5_1', disciplina: 'constitucional', fase: 5, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: É vedada a edição de medidas provisórias sobre matéria relativa a direito penal e processual penal.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Art. 62, § 1º, I, "b" da Constituição Federal veda expressamente MP em matéria penal e processual penal.' },
  { id: 'a1_1', disciplina: 'administrativo', fase: 1, banca: 'Fundatec', tipo: 'multipla', enunciado: 'O princípio que obriga o administrador público a atuar somente conforme o que a lei determina ou autoriza é o da:', alternativas: ['Moralidade.', 'Legalidade.', 'Eficiência.', 'Razoabilidade.'], correta: 1, comentario: 'Na Administração Pública, o princípio da legalidade estrita determina que só se pode fazer o que a lei autoriza.' },
  { id: 'a2_1', disciplina: 'administrativo', fase: 2, banca: 'FGV', tipo: 'multipla', enunciado: 'Quando a fiscalização sanitária interdita um restaurante irregular, manifesta-se o poder:', alternativas: ['Disciplinar.', 'Hierárquico.', 'De Polícia.', 'Regulamentar.'], correta: 2, comentario: 'O Poder de Polícia condiciona e restringe o exercício de direitos e atividades privadas em benefício da coletividade.' },
  { id: 'a3_1', disciplina: 'administrativo', fase: 3, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: A Administração pode anular seus próprios atos quando eivados de vícios que os tornam ilegais, e revogá-los por motivo de conveniência ou oportunidade.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. Súmula 473 do STF: anulação decorre de ilegalidade; revogação decorre de mérito administrativo.' },
  { id: 'a4_1', disciplina: 'administrativo', fase: 4, banca: 'FCC', tipo: 'multipla', enunciado: 'Na Lei nº 14.133/2021 (Nova Lei de Licitações), NÃO constitui modalidade de licitação:', alternativas: ['Pregão.', 'Diálogo competitivo.', 'Tomada de preços.', 'Leilão.'], correta: 2, comentario: 'Tomada de preços e convite foram extintos pela Lei 14.133/2021.' },
  { id: 'a5_1', disciplina: 'administrativo', fase: 5, banca: 'Vunesp', tipo: 'multipla', enunciado: 'As pessoas jurídicas de direito público responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros sob a modalidade de responsabilidade:', alternativas: ['Subjetiva, exigindo prova de culpa.', 'Objetiva, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.', 'Integral, sem excludentes.', 'Subsidiária do agente público.'], correta: 1, comentario: 'Art. 37, § 6º da CF/88: responsabilidade civil objetiva do Estado com direito de regresso.' },
  { id: 'i1_1', disciplina: 'informatica', fase: 1, banca: 'Cesgranrio', tipo: 'multipla', enunciado: 'Qual tipo de memória é volátil, perdendo todo o seu conteúdo quando o computador é desligado?', alternativas: ['SSD.', 'Memória ROM.', 'Memória RAM.', 'Disco Rígido (HD).'], correta: 2, comentario: 'A memória RAM (Random Access Memory) é volátil e armazena dados temporariamente durante a execução.' },
  { id: 'i2_1', disciplina: 'informatica', fase: 2, banca: 'Cebraspe', tipo: 'certo_errado', enunciado: 'Julgue o item: O protocolo HTTPS utiliza camadas de criptografia para garantir confidencialidade e integridade na comunicação web.', alternativas: ['Certo', 'Errado'], correta: 0, comentario: 'Certo. O HTTPS combina HTTP com TLS/SSL para criptografar o tráfego.' },
  { id: 'i3_1', disciplina: 'informatica', fase: 3, banca: 'FGV', tipo: 'multipla', enunciado: 'O código malicioso que torna inacessíveis os dados armazenados em um equipamento, geralmente usando criptografia, e exige pagamento de resgate é chamado de:', alternativas: ['Spyware.', 'Adware.', 'Ransomware.', 'Rootkit.'], correta: 2, comentario: 'Ransomware sequestra os arquivos do usuário e cobra resgate para liberar a chave.' },
  { id: 'i4_1', disciplina: 'informatica', fase: 4, banca: 'Vunesp', tipo: 'multipla', enunciado: 'No Microsoft Excel, para travar tanto a coluna quanto a linha da célula B2 ao copiar uma fórmula, utiliza-se:', alternativas: ['B2', '$B2', 'B$2', '$B$2'], correta: 3, comentario: 'O cifrão antes da letra fixa a coluna e antes do número fixa a linha ($B$2).' },
  { id: 'i5_1', disciplina: 'informatica', fase: 5, banca: 'IBFC', tipo: 'multipla', enunciado: 'O tipo de backup que copia apenas os arquivos criados ou alterados desde o último backup (completo ou incremental) e marca os arquivos como copiados é o:', alternativas: ['Completo.', 'Diferencial.', 'Incremental.', 'Espelhado.'], correta: 2, comentario: 'O backup incremental copia apenas alterações desde o último backup e limpa o atributo de arquivamento.' }
];
const STORAGE_KEY = 'aprovaquest_save_v3';

const estadoInicial = {
  xp: 0,
  streak: 1,
  ultimoAcesso: new Date().toDateString(),
  desbloqueios: {
    portugues: 1,
    rlm: 1,
    constitucional: 1,
    administrativo: 1,
    informatica: 1
  },
  estrelas: {},
  questoesErradas: [],
  assuntosDificuldade: [],
  estatisticas: {
    respondidas: 0,
    acertos: 0,
    revidadosVencidos: 0
  }
};

function tocarSom(tipo, ativo) {
  if (!ativo) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (tipo === 'acerto') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (tipo === 'erro') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } else if (tipo === 'vitoria') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    }
  } catch (e) {}
}

function IntroScreen({ onFinish }) {
  const [progresso, setProgresso] = useState(0);
  const [etapaTexto, setEtapaTexto] = useState('INICIALIZANDO ARSENAL DE QUESTÕES...');

  useEffect(() => {
    const mensagens = [
      'INICIALIZANDO ARSENAL DE QUESTÕES...',
      'CALIBRANDO PADRÕES DE BANCAS...',
      'CARREGANDO TRILHAS DE APROVAÇÃO...',
      'SISTEMA PRONTO PARA COMBATE.'
    ];

    const interval = setInterval(() => {
      setProgresso((prev) => {
        const next = prev + 2;
        const idx = Math.min(Math.floor((next / 100) * mensagens.length), mensagens.length - 1);
        setEtapaTexto(mensagens[idx]);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 450);
          return 100;
        }
        return next;
      });
    }, 55);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-[#060913] text-white flex flex-col items-center justify-center overflow-hidden select-none">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(99, 102, 241, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.2) 1px, transparent 1px)',
          backgroundSize: '44px 44px'
        }}
      />
      <div className="absolute w-[480px] h-[480px] rounded-full bg-indigo-600/20 blur-[120px] animate-pulse" />
      <div className="absolute w-[320px] h-[320px] rounded-full bg-emerald-500/10 blur-[100px] translate-x-32 translate-y-24" />

      <button
        onClick={onFinish}
        className="absolute top-6 right-6 z-20 flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold tracking-wider text-slate-300 transition"
      >
        PULAR INTRO <SkipForward className="w-3.5 h-3.5" />
      </button>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500 to-emerald-400 blur-xl opacity-60 animate-pulse" />
          <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-indigo-400/40 flex items-center justify-center shadow-2xl">
            <Sword className="w-12 h-12 text-indigo-400" />
          </div>
        </div>

        <span className="text-xs font-bold tracking-[0.35em] text-indigo-400 uppercase mb-2">
          ARENA DE ALTA PERFORMANCE
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-white via-indigo-200 to-emerald-300 bg-clip-text text-transparent mb-3">
          APROVAQUEST
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-md mb-10">
          Domine a base, desbloqueie fases avançadas, treine no estilo da sua banca e contra-ataque seus pontos fracos.
        </p>

        <div className="w-full max-w-sm">
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-2">
            <span>{etapaTexto}</span>
            <span className="text-indigo-400 font-bold">{progresso}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 transition-all duration-100"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [mostrarIntro, setMostrarIntro] = useState(true);
  const [abaAtiva, setAbaAtiva] = useState('trilha');
  const [disciplinaId, setDisciplinaId] = useState('portugues');
  const [bancaSelecionada, setBancaSelecionada] = useState('Todas');
  const [somAtivo, setSomAtivo] = useState(true);

  const [dados, setDados] = useState(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) {
        return { ...estadoInicial, ...JSON.parse(salvo) };
      }
    } catch (e) {}
    return estadoInicial;
  });

  const [partida, setPartida] = useState(null);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState(null);
  const [vidas, setVidas] = useState(3);
  const [acertosRodada, setAcertosRodada] = useState(0);
  const [combo, setCombo] = useState(0);
  const [tempoRestante, setTempoRestante] = useState(35);
  const [resumoFinal, setResumoFinal] = useState(null);

  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
    } catch (e) {}
  }, [dados]);

  useEffect(() => {
    if (!partida || respostaSelecionada !== null || resumoFinal) return;
    if (tempoRestante <= 0) {
      confirmarResposta(-1);
      return;
    }
    const timer = setTimeout(() => setTempoRestante((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [partida, respostaSelecionada, tempoRestante, resumoFinal]);

  const disciplinaAtual = DISCIPLINAS.find((d) => d.id === disciplinaId) || DISCIPLINAS[0];
  const nivelJogador = Math.floor(dados.xp / 250) + 1;
  const xpNoNivel = dados.xp % 250;

  function iniciarFase(fase) {
    let pool = QUESTOES.filter(
      (q) => q.disciplina === disciplinaAtual.id && q.fase === fase.id
    );
    if (bancaSelecionada !== 'Todas') {
      const filtradas = pool.filter((q) => q.banca === bancaSelecionada);
      if (filtradas.length > 0) pool = filtradas;
    }
    if (pool.length === 0) {
      pool = QUESTOES.filter((q) => q.disciplina === disciplinaAtual.id);
    }

    setPartida({
      modo: 'fase',
      titulo: fase.titulo,
      assunto: fase.assunto,
      disciplinaId: disciplinaAtual.id,
      faseId: fase.id,
      questoes: pool
    });
    setIndiceAtual(0);
    setRespostaSelecionada(null);
    setVidas(3);
    setAcertosRodada(0);
    setCombo(0);
    setTempoRestante(35);
    setResumoFinal(null);
  }

  function iniciarRevidar(assuntoAlvo = null) {
    let pool = [];
    if (assuntoAlvo) {
      const fasesRelacionadas = DISCIPLINAS.flatMap((d) =>
        d.fases.filter((f) => f.assunto === assuntoAlvo).map((f) => ({ disc: d.id, fase: f.id }))
      );
      pool = QUESTOES.filter((q) =>
        fasesRelacionadas.some((fr) => fr.disc === q.disciplina && fr.fase === q.fase)
      );
    } else {
      pool = QUESTOES.filter((q) => dados.questoesErradas.includes(q.id));
    }

    if (pool.length === 0) {
      pool = QUESTOES.slice(0, 4);
    }

    setPartida({
      modo: 'revidar',
      titulo: assuntoAlvo ? `Revidar: ${assuntoAlvo}` : 'Contra-Ataque Geral',
      assunto: assuntoAlvo || 'Revisão de Erros',
      questoes: pool
    });
    setIndiceAtual(0);
    setRespostaSelecionada(null);
    setVidas(3);
    setAcertosRodada(0);
    setCombo(0);
    setTempoRestante(40);
    setResumoFinal(null);
  }

  function confirmarResposta(idx) {
    if (respostaSelecionada !== null) return;
    setRespostaSelecionada(idx);

    const questaoAtual = partida.questoes[indiceAtual];
    const acertou = idx === questaoAtual.correta;

    if (acertou) {
      tocarSom('acerto', somAtivo);
      const novoCombo = combo + 1;
      setCombo(novoCombo);
      setAcertosRodada((a) => a + 1);

      const ganhoXp = (partida.modo === 'revidar' ? 60 : 35) + novoCombo * 5;
      setDados((prev) => ({
        ...prev,
        xp: prev.xp + ganhoXp,
        questoesErradas: prev.questoesErradas.filter((id) => id !== questaoAtual.id),
        estatisticas: {
          ...prev.estatisticas,
          respondidas: prev.estatisticas.respondidas + 1,
          acertos: prev.estatisticas.acertos + 1
        }
      }));
    } else {
      tocarSom('erro', somAtivo);
      setCombo(0);
      setVidas((v) => Math.max(0, v - 1));

      const discObj = DISCIPLINAS.find((d) => d.id === questaoAtual.disciplina);
      const faseObj = discObj?.fases.find((f) => f.id === questaoAtual.fase);
      const assuntoErro = faseObj?.assunto;

      setDados((prev) => ({
        ...prev,
        questoesErradas: Array.from(new Set([...prev.questoesErradas, questaoAtual.id])),
        assuntosDificuldade: assuntoErro
          ? Array.from(new Set([...prev.assuntosDificuldade, assuntoErro]))
          : prev.assuntosDificuldade,
        estatisticas: {
          ...prev.estatisticas,
          respondidas: prev.estatisticas.respondidas + 1
        }
      }));
    }
  }

  function avancarQuestao() {
    const semVidas = vidas <= 0;
    const acabouQuestoes = indiceAtual + 1 >= partida.questoes.length;

    if (semVidas || acabouQuestoes) {
      const total = partida.questoes.length;
      const taxa = Math.round((acertosRodada / total) * 100);
      const venceu = !semVidas && taxa >= 60;

      if (venceu) {
        tocarSom('vitoria', somAtivo);
        if (partida.modo === 'fase') {
          const estrelasGanhas = taxa === 100 ? 3 : taxa >= 80 ? 2 : 1;
          const chaveFase = `${partida.disciplinaId}_${partida.faseId}`;
          setDados((prev) => {
            const atualDesbloq = prev.desbloqueios[partida.disciplinaId] || 1;
            const proximoDesbloq = Math.min(5, Math.max(atualDesbloq, partida.faseId + 1));
            return {
              ...prev,
              desbloqueios: {
                ...prev.desbloqueios,
                [partida.disciplinaId]: proximoDesbloq
              },
              estrelas: {
                ...prev.estrelas,
                [chaveFase]: Math.max(prev.estrelas[chaveFase] || 0, estrelasGanhas)
              }
            };
          });
        } else if (partida.modo === 'revidar') {
          setDados((prev) => ({
            ...prev,
            xp: prev.xp + 80,
            assuntosDificuldade: prev.assuntosDificuldade.filter((a) => a !== partida.assunto),
            estatisticas: {
              ...prev.estatisticas,
              revidadosVencidos: prev.estatisticas.revidadosVencidos + 1
            }
          }));
        }
      }

      setResumoFinal({ venceu, taxa, acertos: acertosRodada, total });
    } else {
      setIndiceAtual((i) => i + 1);
      setRespostaSelecionada(null);
      setTempoRestante(partida.modo === 'revidar' ? 40 : 35);
    }
  }

  function alternarDificuldadeAssunto(assunto) {
    setDados((prev) => {
      const existe = prev.assuntosDificuldade.includes(assunto);
      return {
        ...prev,
        assuntosDificuldade: existe
          ? prev.assuntosDificuldade.filter((a) => a !== assunto)
          : [...prev.assuntosDificuldade, assunto]
      };
    });
  }

  function exportarBackup() {
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aprovaquest-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function importarBackup(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        setDados({ ...estadoInicial, ...parsed });
        alert('Progresso restaurado com sucesso!');
      } catch {
        alert('Arquivo inválido.');
      }
    };
    reader.readAsText(file);
  }

  if (mostrarIntro) {
    return <IntroScreen onFinish={() => setMostrarIntro(false)} />;
  }

  if (partida) {
    const q = partida.questoes[indiceAtual];
    const progressoPercent = Math.round(((indiceAtual + 1) / partida.questoes.length) * 100);

    return (
      <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col">
        <header className="border-b border-white/10 bg-slate-900/70 backdrop-blur-md px-4 py-3">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <button
              onClick={() => setPartida(null)}
              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition"
            >
              <ArrowLeft className="w-4 h-4" /> Sair
            </button>

            <div className="flex-1 max-w-xs">
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>
                  Questão {indiceAtual + 1} de {partida.questoes.length}
                </span>
                <span className="font-semibold text-indigo-400">{q.banca}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressoPercent}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((h) => (
                  <Heart
                    key={h}
                    className={`w-4 h-4 ${
                      h <= vidas ? 'text-rose-500 fill-rose-500' : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>
              <div
                className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold ${
                  tempoRestante <= 10
                    ? 'bg-rose-500/20 text-rose-400 animate-pulse'
                    : 'bg-slate-800 text-slate-200'
                }`}
              >
                {tempoRestante}s
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center p-4">
          {resumoFinal ? (
            <div className="w-full max-w-md rounded-3xl bg-slate-900/90 border border-white/10 p-6 sm:p-8 text-center shadow-2xl">
              <div
                className={`w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4 ${
                  resumoFinal.venceu
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}
              >
                {resumoFinal.venceu ? (
                  <Trophy className="w-10 h-10" />
                ) : (
                  <AlertTriangle className="w-10 h-10" />
                )}
              </div>

              <h2 className="text-2xl font-black mb-1">
                {resumoFinal.venceu ? 'Fase Dominada!' : 'Quase lá! Tente novamente'}
              </h2>
              <p className="text-sm text-slate-400 mb-6">
                {resumoFinal.venceu
                  ? 'Excelente desempenho! O próximo nível da trilha foi liberado.'
                  : 'Você precisa de pelo menos 60% de acertos sem perder todas as vidas.'}
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="rounded-2xl bg-slate-800/70 p-3 border border-white/5">
                  <div className="text-xs text-slate-400">Aproveitamento</div>
                  <div className="text-2xl font-black text-indigo-400">{resumoFinal.taxa}%</div>
                </div>
                <div className="rounded-2xl bg-slate-800/70 p-3 border border-white/5">
                  <div className="text-xs text-slate-400">Acertos</div>
                  <div className="text-2xl font-black text-emerald-400">
                    {resumoFinal.acertos}/{resumoFinal.total}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {!resumoFinal.venceu && (
                  <button
                    onClick={() => iniciarRevidar(partida.assunto)}
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition"
                  >
                    <Sword className="w-4 h-4" /> Revidar esse assunto agora
                  </button>
                )}
                <button
                  onClick={() => setPartida(null)}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition"
                >
                  Voltar para a Trilha
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-2xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold">
                    {q.banca}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
                    {partida.titulo}
                  </span>
                </div>
                {combo > 1 && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" /> Combo {combo}x
                  </span>
                )}
              </div>

              <div className="rounded-3xl bg-slate-900/90 border border-white/10 p-6 shadow-xl">
                <p className="text-base sm:text-lg leading-relaxed text-slate-100 font-medium">
                  {q.enunciado}
                </p>
              </div>

              <div className="space-y-2.5">
                {q.alternativas.map((alt, idx) => {
                  const respondida = respostaSelecionada !== null;
                  const ehCorreta = idx === q.correta;
                  const foiEscolhida = idx === respostaSelecionada;

                  let estilo =
                const STORAGE_KEY = 'aprovaquest_save_v3';

const estadoInicial = {
  xp: 0,
  streak: 1,
  ultimoAcesso: new Date().toDateString(),
  desbloqueios: {
    portugues: 1,
    rlm: 1,
    constitucional: 1,
    administrativo: 1,
    informatica: 1
  },
  estrelas: {},
  questoesErradas: [],
  assuntosDificuldade: [],
  estatisticas: {
    respondidas: 0,
    acertos: 0,
    revidadosVencidos: 0
  }
};

function tocarSom(tipo, ativo) {
  if (!ativo) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (tipo === 'acerto') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (tipo === 'erro') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } else if (tipo === 'vitoria') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    }
  } catch (e) {}
}

function IntroScreen({ onFinish }) {
  const [progresso, setProgresso] = useState(0);
  const [etapaTexto, setEtapaTexto] = useState('INICIALIZANDO ARSENAL DE QUESTÕES...');

  useEffect(() => {
    const mensagens = [
      'INICIALIZANDO ARSENAL DE QUESTÕES...',
      'CALIBRANDO PADRÕES DE BANCAS...',
      'CARREGANDO TRILHAS DE APROVAÇÃO...',
      'SISTEMA PRONTO PARA COMBATE.'
    ];

    const interval = setInterval(() => {
      setProgresso((prev) => {
        const next = prev + 2;
        const idx = Math.min(Math.floor((next / 100) * mensagens.length), mensagens.length - 1);
        setEtapaTexto(mensagens[idx]);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 450);
          return 100;
        }
        return next;
      });
    }, 55);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-[#060913] text-white flex flex-col items-center justify-center overflow-hidden select-none">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(99, 102, 241, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.2) 1px, transparent 1px)',
          backgroundSize: '44px 44px'
        }}
      />
      <div className="absolute w-[480px] h-[480px] rounded-full bg-indigo-600/20 blur-[120px] animate-pulse" />
      <div className="absolute w-[320px] h-[320px] rounded-full bg-emerald-500/10 blur-[100px] translate-x-32 translate-y-24" />

      <button
        onClick={onFinish}
        className="absolute top-6 right-6 z-20 flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold tracking-wider text-slate-300 transition"
      >
        PULAR INTRO <SkipForward className="w-3.5 h-3.5" />
      </button>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500 to-emerald-400 blur-xl opacity-60 animate-pulse" />
          <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-indigo-400/40 flex items-center justify-center shadow-2xl">
            <Sword className="w-12 h-12 text-indigo-400" />
          </div>
        </div>

        <span className="text-xs font-bold tracking-[0.35em] text-indigo-400 uppercase mb-2">
          ARENA DE ALTA PERFORMANCE
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-white via-indigo-200 to-emerald-300 bg-clip-text text-transparent mb-3">
          APROVAQUEST
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-md mb-10">
          Domine a base, desbloqueie fases avançadas, treine no estilo da sua banca e contra-ataque seus pontos fracos.
        </p>

        <div className="w-full max-w-sm">
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-2">
            <span>{etapaTexto}</span>
            <span className="text-indigo-400 font-bold">{progresso}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 transition-all duration-100"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [mostrarIntro, setMostrarIntro] = useState(true);
  const [abaAtiva, setAbaAtiva] = useState('trilha');
  const [disciplinaId, setDisciplinaId] = useState('portugues');
  const [bancaSelecionada, setBancaSelecionada] = useState('Todas');
  const [somAtivo, setSomAtivo] = useState(true);

  const [dados, setDados] = useState(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) {
        return { ...estadoInicial, ...JSON.parse(salvo) };
      }
    } catch (e) {}
    return estadoInicial;
  });

  const [partida, setPartida] = useState(null);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState(null);
  const [vidas, setVidas] = useState(3);
  const [acertosRodada, setAcertosRodada] = useState(0);
  const [combo, setCombo] = useState(0);
  const [tempoRestante, setTempoRestante] = useState(35);
  const [resumoFinal, setResumoFinal] = useState(null);

  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
    } catch (e) {}
  }, [dados]);

  useEffect(() => {
    if (!partida || respostaSelecionada !== null || resumoFinal) return;
    if (tempoRestante <= 0) {
      confirmarResposta(-1);
      return;
    }
    const timer = setTimeout(() => setTempoRestante((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [partida, respostaSelecionada, tempoRestante, resumoFinal]);

  const disciplinaAtual = DISCIPLINAS.find((d) => d.id === disciplinaId) || DISCIPLINAS[0];
  const nivelJogador = Math.floor(dados.xp / 250) + 1;
  const xpNoNivel = dados.xp % 250;

  function iniciarFase(fase) {
    let pool = QUESTOES.filter(
      (q) => q.disciplina === disciplinaAtual.id && q.fase === fase.id
    );
    if (bancaSelecionada !== 'Todas') {
      const filtradas = pool.filter((q) => q.banca === bancaSelecionada);
      if (filtradas.length > 0) pool = filtradas;
    }
    if (pool.length === 0) {
      pool = QUESTOES.filter((q) => q.disciplina === disciplinaAtual.id);
    }

    setPartida({
      modo: 'fase',
      titulo: fase.titulo,
      assunto: fase.assunto,
      disciplinaId: disciplinaAtual.id,
      faseId: fase.id,
      questoes: pool
    });
    setIndiceAtual(0);
    setRespostaSelecionada(null);
    setVidas(3);
    setAcertosRodada(0);
    setCombo(0);
    setTempoRestante(35);
    setResumoFinal(null);
  }

  function iniciarRevidar(assuntoAlvo = null) {
    let pool = [];
    if (assuntoAlvo) {
      const fasesRelacionadas = DISCIPLINAS.flatMap((d) =>
        d.fases.filter((f) => f.assunto === assuntoAlvo).map((f) => ({ disc: d.id, fase: f.id }))
      );
      pool = QUESTOES.filter((q) =>
        fasesRelacionadas.some((fr) => fr.disc === q.disciplina && fr.fase === q.fase)
      );
    } else {
      pool = QUESTOES.filter((q) => dados.questoesErradas.includes(q.id));
    }

    if (pool.length === 0) {
      pool = QUESTOES.slice(0, 4);
    }

    setPartida({
      modo: 'revidar',
      titulo: assuntoAlvo ? `Revidar: ${assuntoAlvo}` : 'Contra-Ataque Geral',
      assunto: assuntoAlvo || 'Revisão de Erros',
      questoes: pool
    });
    setIndiceAtual(0);
    setRespostaSelecionada(null);
    setVidas(3);
    setAcertosRodada(0);
    setCombo(0);
    setTempoRestante(40);
    setResumoFinal(null);
  }

  function confirmarResposta(idx) {
    if (respostaSelecionada !== null) return;
    setRespostaSelecionada(idx);

    const questaoAtual = partida.questoes[indiceAtual];
    const acertou = idx === questaoAtual.correta;

    if (acertou) {
      tocarSom('acerto', somAtivo);
      const novoCombo = combo + 1;
      setCombo(novoCombo);
      setAcertosRodada((a) => a + 1);

      const ganhoXp = (partida.modo === 'revidar' ? 60 : 35) + novoCombo * 5;
      setDados((prev) => ({
        ...prev,
        xp: prev.xp + ganhoXp,
        questoesErradas: prev.questoesErradas.filter((id) => id !== questaoAtual.id),
        estatisticas: {
          ...prev.estatisticas,
          respondidas: prev.estatisticas.respondidas + 1,
          acertos: prev.estatisticas.acertos + 1
        }
      }));
    } else {
      tocarSom('erro', somAtivo);
      setCombo(0);
      setVidas((v) => Math.max(0, v - 1));

      const discObj = DISCIPLINAS.find((d) => d.id === questaoAtual.disciplina);
      const faseObj = discObj?.fases.find((f) => f.id === questaoAtual.fase);
      const assuntoErro = faseObj?.assunto;

      setDados((prev) => ({
        ...prev,
        questoesErradas: Array.from(new Set([...prev.questoesErradas, questaoAtual.id])),
        assuntosDificuldade: assuntoErro
          ? Array.from(new Set([...prev.assuntosDificuldade, assuntoErro]))
          : prev.assuntosDificuldade,
        estatisticas: {
          ...prev.estatisticas,
          respondidas: prev.estatisticas.respondidas + 1
        }
      }));
    }
  }

  function avancarQuestao() {
    const semVidas = vidas <= 0;
    const acabouQuestoes = indiceAtual + 1 >= partida.questoes.length;

    if (semVidas || acabouQuestoes) {
      const total = partida.questoes.length;
      const taxa = Math.round((acertosRodada / total) * 100);
      const venceu = !semVidas && taxa >= 60;

      if (venceu) {
        tocarSom('vitoria', somAtivo);
        if (partida.modo === 'fase') {
          const estrelasGanhas = taxa === 100 ? 3 : taxa >= 80 ? 2 : 1;
          const chaveFase = `${partida.disciplinaId}_${partida.faseId}`;
          setDados((prev) => {
            const atualDesbloq = prev.desbloqueios[partida.disciplinaId] || 1;
            const proximoDesbloq = Math.min(5, Math.max(atualDesbloq, partida.faseId + 1));
            return {
              ...prev,
              desbloqueios: {
                ...prev.desbloqueios,
                [partida.disciplinaId]: proximoDesbloq
              },
              estrelas: {
                ...prev.estrelas,
                [chaveFase]: Math.max(prev.estrelas[chaveFase] || 0, estrelasGanhas)
              }
            };
          });
        } else if (partida.modo === 'revidar') {
          setDados((prev) => ({
            ...prev,
            xp: prev.xp + 80,
            assuntosDificuldade: prev.assuntosDificuldade.filter((a) => a !== partida.assunto),
            estatisticas: {
              ...prev.estatisticas,
              revidadosVencidos: prev.estatisticas.revidadosVencidos + 1
            }
          }));
        }
      }

      setResumoFinal({ venceu, taxa, acertos: acertosRodada, total });
    } else {
      setIndiceAtual((i) => i + 1);
      setRespostaSelecionada(null);
      setTempoRestante(partida.modo === 'revidar' ? 40 : 35);
    }
  }

  function alternarDificuldadeAssunto(assunto) {
    setDados((prev) => {
      const existe = prev.assuntosDificuldade.includes(assunto);
      return {
        ...prev,
        assuntosDificuldade: existe
          ? prev.assuntosDificuldade.filter((a) => a !== assunto)
          : [...prev.assuntosDificuldade, assunto]
      };
    });
  }

  function exportarBackup() {
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aprovaquest-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function importarBackup(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        setDados({ ...estadoInicial, ...parsed });
        alert('Progresso restaurado com sucesso!');
      } catch {
        alert('Arquivo inválido.');
      }
    };
    reader.readAsText(file);
  }

  if (mostrarIntro) {
    return <IntroScreen onFinish={() => setMostrarIntro(false)} />;
  }

  if (partida) {
    const q = partida.questoes[indiceAtual];
    const progressoPercent = Math.round(((indiceAtual + 1) / partida.questoes.length) * 100);

    return (
      <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col">
        <header className="border-b border-white/10 bg-slate-900/70 backdrop-blur-md px-4 py-3">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <button
              onClick={() => setPartida(null)}
              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition"
            >
              <ArrowLeft className="w-4 h-4" /> Sair
            </button>

            <div className="flex-1 max-w-xs">
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>
                  Questão {indiceAtual + 1} de {partida.questoes.length}
                </span>
                <span className="font-semibold text-indigo-400">{q.banca}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressoPercent}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((h) => (
                  <Heart
                    key={h}

