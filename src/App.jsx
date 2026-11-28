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
  { id: 'a4_1', disciplina: 'administrativo', fase: 4, banca: 'FCC', tipo: 'multipla', enunciado: 'Na Lei nº 14.133/2021 (Nova Lei
