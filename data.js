// Dados das Questões
const questoes = [
    // QUESTÕES COMENTADAS (5)
    {
        numero: "001",
        tipo: "Certo ou Errado",
        categoria: "comentada",
        fonte: "CEBRASPE-CESPE/CNMP - Apoio Técnico Especializado/2023",
        enunciado: "A estrutura conceitual para trabalhos de asseguração é considerada uma norma que baliza a forma como os trabalhos de auditoria são realizados, estabelecendo os requisitos básicos para a sua execução.",
        alternativas: null,
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "A NBC TA Estrutura Conceitual NÃO é uma norma. Ela não estabelece nenhum requisito (nem princípios básicos ou procedimentos essenciais) para a realização de auditorias, revisões ou outros trabalhos de asseguração. Sua função é apenas orientar e facilitar o entendimento.",
        topico: "Estrutura Conceitual"
    },
    {
        numero: "002",
        tipo: "Certo ou Errado",
        categoria: "comentada",
        fonte: "CEBRASPE-CESPE/Pref. Fortaleza-CE - Auditor do Tesouro Municipal/2023",
        enunciado: "Conforme a Estrutura Conceitual para Trabalhos de Asseguração, a asseguração tem a finalidade de aumentar o grau de confiança dos usuários destinatários em relação ao objeto de asseguração.",
        alternativas: null,
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "Item 10 da NBC TA Estrutura Conceitual: trabalho de asseguração é o trabalho no qual o auditor independente visa obter evidências apropriadas e suficientes para expressar sua conclusão, de forma a aumentar o grau de confiança dos usuários previstos.",
        topico: "Asseguração"
    },
    {
        numero: "003",
        tipo: "Múltipla Escolha",
        categoria: "comentada",
        fonte: "VUNESP/CM Orlândia - Contador/2019",
        enunciado: "O trabalho no qual o auditor independente visa obter evidências apropriadas e suficientes para expressar sua conclusão, de forma a aumentar o grau de confiança dos usuários previstos sobre o resultado da mensuração ou avaliação do objeto, de acordo com os critérios que sejam aplicáveis, é denominado",
        alternativas: [
            "a) testes de observância",
            "b) testes detalhados",
            "c) trabalho de asseguração",
            "d) trabalho substantivo",
            "e) teste de confirmação"
        ],
        resposta: "c",
        respostaCorreta: "c",
        comentario: "Definição exata contida na NBC TA Estrutura Conceitual para trabalhos de asseguração. Os outros conceitos (testes substantivos, testes de observância) são procedimentos específicos de auditoria, não definições globais do trabalho.",
        topico: "Definições"
    },
    {
        numero: "004",
        tipo: "Múltipla Escolha",
        categoria: "comentada",
        fonte: "FGV/Câmara dos Deputados - Analista Legislativo-Contador/2023",
        enunciado: "Sobre a estrutura conceitual para trabalhos de asseguração (NBC TA Estrutura Conceitual), é correto afirmar que",
        alternativas: [
            "a) a estrutura é uma norma e estabelece requisitos, princípios básicos e procedimentos essenciais",
            "b) na parte de descrição de trabalhos de asseguração, a estrutura estabelece precondições para aceitação",
            "c) a identificação dos cinco elementos é tratada na parte de abrangência da estrutura",
            "d) as responsabilidades de comunicações não relacionadas com relatório são tratadas nas precondições",
            "e) na parte 'outros assuntos', a estrutura discute a documentação e associação do auditor"
        ],
        resposta: "e",
        respostaCorreta: "e",
        comentario: "A parte de 'outros assuntos' da estrutura conceitual discute especificamente a documentação de auditoria e as implicações da associação do auditor com o objeto ou com a informação do objeto. As demais alternativas estão incorretas: a estrutura não é norma (é conceitual), não estabelece precondições (isso é feito nas normas específicas como NBC TA 210) e os cinco elementos estão na parte de elementos dos trabalhos de asseguração.",
        topico: "Estrutura Conceitual"
    },
    {
        numero: "005",
        tipo: "Múltipla Escolha",
        categoria: "comentada",
        fonte: "FUNDATEC/CAGE-RS - Auditor/2014",
        enunciado: "De acordo com a Estrutura Conceitual de Trabalhos de Asseguração, são elementos que necessariamente devem estar presentes em um trabalho de asseguração executado por um auditor independente, EXCETO:",
        alternativas: [
            "a) Relacionamento entre duas partes",
            "b) Objeto apropriado",
            "c) Critérios adequados",
            "d) Evidências apropriadas e suficientes",
            "e) Relatório de asseguração escrito"
        ],
        resposta: "a",
        respostaCorreta: "a",
        comentario: "A NBC TA Estrutura Conceitual elenca 05 (cinco) elementos que devem estar presentes nos trabalhos de asseguração. O relacionamento deve ser entre TRÊS partes (auditor, parte responsável e usuários previstos), e não duas. Os cinco elementos são: relacionamento entre três partes, objeto apropriado, critérios adequados, evidências apropriadas e suficientes, e relatório de asseguração.",
        topico: "Elementos da Asseguração"
    },

    // QUESTÕES NÃO COMENTADAS (45) - Com comentários educativos adicionados
    {
        numero: "006",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "SEFAZ-RS/Auditor-Fiscal - 2019",
        enunciado: "No trabalho de asseguração razoável, o auditor independente reduz o risco do trabalho para um nível aceitável, mas que ainda é maior do que para um trabalho de asseguração limitada.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "ERRADO. É o contrário: na asseguração razoável o risco é REDUZIDO, chegando a um nível BAIXO (não apenas aceitável maior). A asseguração limitada aceita um nível de risco MAIOR, resultando em uma conclusão negativa (não expressa opinião positiva). Na asseguração razoável o auditor obtém evidências SUFICIENTES e APROPRIADAS; na limitada, evidências limitadas (normalmente baseadas em procedimentos de indagação e análise).",
        topico: "Níveis de Asseguração"
    },
    {
        numero: "007",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "CESPE/PF - Perito Criminal/2013",
        enunciado: "No Brasil, a convergência das normas brasileiras de auditoria aos padrões internacionais ocorre por meio da tradução e adequação das normas emanadas pela Federação Internacional de Contadores (IFAC).",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. O IBRACON (Instituto dos Auditores Independentes do Brasil) é responsável pela tradução das Normas Internacionais de Auditoria (ISA) emitidas pelo IAASB (International Auditing and Assurance Standards Board), que é um organismo da IFAC. Essas normas são adaptadas à realidade brasileira e aprovadas pelo CFC.",
        topico: "Normas Internacionais"
    },
    {
        numero: "008",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "Instituto AOCP/EBSERH - Técnico em Contabilidade/2015",
        enunciado: "Tem por objetivo esclarecer a aplicação das Normas Brasileiras de Contabilidade, definindo regras e procedimentos a serem aplicados em situações específicas, sem alterar a substância dessas normas. O enunciado refere-se a",
        alternativas: [
            "a) organização internacional",
            "b) auditoria governamental",
            "c) interpretação técnica",
            "d) normas simples",
            "e) regras externas"
        ],
        resposta: "c",
        respostaCorreta: "c",
        comentario: "Interpretação Técnica tem exatamente essa finalidade: esclarecer dúvidas sobre a aplicação de normas existentes sem modificá-las. É diferente de Pronunciamento Técnico (que cria nova regra) ou Comunicado Técnico (informação generalista).",
        topico: "Legislação Contábil"
    },
    {
        numero: "009",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "FEPESE/TCE-SC - Auditor Fiscal/2020",
        enunciado: "O planejamento da auditoria auxilia o auditor a resolver problemas potenciais da entidade auditada.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "ERRADO. O auditor NÃO resolve problemas da entidade. A administração é responsável por resolver problemas operacionais e estratégicos. O auditor apenas identifica riscos de distorção relevante e planeja procedimentos para detectar possíveis erros nas demonstrações contábeis. A função do auditor é de ATESTAR, não de CONSULTORIA (exceto em serviços de assurance especializados).",
        topico: "Responsabilidades do Auditor"
    },
    {
        numero: "010",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Instituto Consulplan/Prefeitura de Formiga-MG - Auditor de Controle Interno/2020",
        enunciado: "O auditor deve atualizar, mas jamais alterar a estratégia global de auditoria e o plano de auditoria no curso da auditoria.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "ERRADO. O auditor DEVE alterar (modificar) tanto a estratégia global quanto o plano de auditoria quando houver mudanças nas circunstâncias, novos riscos identificados, ou informações que contradigam avaliações anteriores. O planejamento é um processo contínuo e iterativo, não estático.",
        topico: "Planejamento"
    },
    {
        numero: "011",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "Instituto AOCP/Prefeitura de Novo Hamburgo-RS - Contador/2020",
        enunciado: "De acordo com as Normas de Auditoria, representam os fatores que alteram a natureza, época e extensão do planejamento de auditoria, EXCETO",
        alternativas: [
            "a) o porte e complexidade da entidade",
            "b) a área da auditoria",
            "c) os riscos de distorções relevantes",
            "d) a capacidade e competência dos membros da equipe",
            "e) o planejamento operacional da entidade auditada"
        ],
        resposta: "e",
        respostaCorreta: "e",
        comentario: "O planejamento operacional da entidade auditada não interfere no planejamento do auditor. Os fatores que realmente afetam são: porte/complexidade, área auditada (indústria vs comércio), riscos identificados (quanto maior o risco, maior a extensão), experiência anterior, mudanças nas circunstâncias e conhecimento dos controles internos.",
        topico: "Planejamento"
    },
    {
        numero: "012",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "IBADE/Prefeitura de Aracruz-ES - Auditor de Controle Interno/2019",
        enunciado: "Um dos objetivos principais do planejamento da auditoria é analisar a concorrência da empresa.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "ERRADO. Analisar concorrência é atividade de gestão estratégica, não de auditoria. Os objetivos do planejamento de auditoria são: dedicar atenção apropriada às áreas importantes, identificar/avalizar riscos de distorção relevante, selecionar membros competentes, coordenar trabalho de outros auditores, e supervisionar a equipe.",
        topico: "Objetivos do Planejamento"
    },
    {
        numero: "013",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "FCC/SEFAZ-GO - Auditor Fiscal/2018",
        enunciado: "De acordo com a NBC TA 300 (R1), a documentação de auditoria também é conhecida como",
        alternativas: [
            "a) plano de execução",
            "b) papéis de trabalho",
            "c) programas de auditoria",
            "d) relatório final",
            "e) parecer técnico"
        ],
        resposta: "b",
        respostaCorreta: "b",
        comentario: "Documentação de auditoria = Working Papers = Papéis de Trabalho. É o registro dos procedimentos executados, evidências obtidas e conclusões alcançadas. Deve ser preparada de forma que um auditor experiente e independente possa entender o trabalho realizado.",
        topico: "Documentação"
    },
    {
        numero: "014",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "FUNDATEC/Prefeitura de São Borja-RS - Auditor-Fiscal/2019",
        enunciado: "A estratégia global de auditoria é mais detalhada que o plano de auditoria, visto que inclui a natureza, época e extensão dos procedimentos de auditoria.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "ERRADO. É o contrário: a ESTRATÉGIA GLOBAL é mais abrangente e estabelece o alcance, época e DIREÇÃO da auditoria. O PLANO DE AUDITORIA é mais detalhado, derivado da estratégia, e especifica a natureza, época e EXTENSÃO dos procedimentos.",
        topico: "Estratégia vs Plano"
    },
    {
        numero: "015",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Instituto AOCP/Prefeitura de Cariacica-ES - Fiscal de Tributos/2020",
        enunciado: "O planejamento não é uma fase isolada da auditoria, mas um processo contínuo e iterativo, que começa logo após (ou em conexão com) a conclusão da auditoria anterior.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. Segundo NBC TA 300 (R1), o planejamento é contínuo e iterativo, começando após a auditoria anterior (para recorrentes) ou na aceitação do cliente (para novas), e se estendendo até o final do trabalho atual. O auditor deve atualizar o planejamento conforme novas informações surgem.",
        topico: "Natureza do Planejamento"
    },
    {
        numero: "016",
        tipo: "Múltipla Escolha", 
        categoria: "nao-comentada",
        fonte: "FCC/SEFAZ-GO - Auditor Fiscal/2018",
        enunciado: "A Resolução CFC que aprovou a NBC TA 200 foi a:",
        alternativas: [
            "a) Resolução CFC n.1.100/2007",
            "b) Resolução CFC n.1.203/2009",
            "c) Resolução CFC n.1.328/2011",
            "d) Resolução CFC n.1.400/2015",
            "e) Resolução CFC n.1.500/2019"
        ],
        resposta: "b",
        respostaCorreta: "b",
        comentario: "A NBC TA 200 (Objetivos Gerais do Auditor Independente e a Realização do Trabalho de Auditoria) foi aprovada pela Resolução CFC 1.203/2009. É a norma-mãer que estabece os princípios fundamentais das auditorias.",
        topico: "Legislação"
    },
    {
        numero: "017",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "CEBRASPE/SEFAZ-DF - Auditor-Fiscal/2020",
        enunciado: "O auditor, ao aceitar o trabalho de auditoria, deve documentar o seu entendimento sobre os termos do trabalho.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. Opcedimento obrigatório segundo NBC TA 210 (Precondições). Deve ser документado antes do início do trabalho, normalmente através de uma carta de nomeação (engagement letter) que formaliza o contrato entre auditor e cliente.",
        topico: "Aceitação do Cliente"
    },
    {
        numero: "018",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "VUNESP/SEFAZ-SP - Auditor-Fiscal/2019",
        enunciado: "De acordo com a NBC TA 300 (R1), a natureza e extensão das atividades de planejamento variam conforme",
        alternativas: [
            "a) apenas o porte da entidade",
            "b) apenas a complexidade da entidade", 
            "c) porte, complexidade, experiência anterior e mudanças nas circunstâncias",
            "d) apenas os riscos identificados",
            "e) apenas a materialidade estabelecida"
        ],
        resposta: "c",
        respostaCorreta: "c",
        comentario: "O planejamento é flexível e depende de múltiplos fatores: tamanho da empresa, complexidade das operações, setor de atividade, experiência anterior com o cliente, mudanças na gestão ou ambiente de controle, etc.",
        topico: "Planejamento"
    },
    {
        numero: "019",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "FGV/PREF. DE SALVADOR - Auditor de Controle Interno/2019",
        enunciado: "A materialidade em auditoria é um conceito subjetivo que não pode ser mensurado em termos monetários.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "ERRADO. Apesar de envolver julgamento profissional (subjetividade), a materialidade DEVE ser quantificada em valores monetários para guiar a extensão dos testes. O auditor estabelece materialidade geral (nível de importância) e materialidade de desempenho (tolerância).",
        topico: "Materialidade"
    },
    {
        numero: "020",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "Cesgranrio/PETROBRAS - Engenheiro/2014",
        enunciado: "O objetivo da auditoria ao examinar as demonstrações financeiras é expressar uma opinião sobre",
        alternativas: [
            "a) os processos operacionais",
            "b) a eficiência gerencial",
            "c) se as demonstrações representam adequadamente a posição patrimonial e financeira",
            "d) as políticas de recursos humanos",
            "e) o potencial de crescimento da entidade"
        ],
        resposta: "c",
        respostaCorreta: "c",
        comentario: "O objetivo da auditoria tradicional é emitir opinião sobre a adequação das demonstrações contábeis, ou seja, se estão apresentadas adequadamente em conformidade com o arcabouço contábil aplicável (CPCs/IFRS ou legislação societária).",
        topico: "Objetivo da Auditoria"
    },
    {
        numero: "021",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "CEBRASPE/STF - Analista Judiciário-Contabilidade/2018",
        enunciado: "Os Comunicados Técnicos editados pelo CFC têm como objetivo esclarecer assuntos contábeis com definição de procedimentos a serem observados.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. Os Comunicados Técnicos (CT) do CFC esclarecem dúvidas pontuais sobre interpretação de normas, sem criar novas obrigações, apenas orientando sobre procedimentos existentes.",
        topico: "Legislação"
    },
    {
        numero: "022",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "Quadrix/CRF-RO - Contador/2018",
        enunciado: "Qual das seguintes atividades não é considerada preliminar do trabalho de auditoria?",
        alternativas: [
            "a) Aceitação ou continuidade do cliente",
            "b) Avaliação da conformidade com os requisitos éticos",
            "c) Execução dos procedimentos de auditoria",
            "d) Entendimento dos termos do trabalho",
            "e) Aceitação ou recusa da auditoria"
        ],
        resposta: "c",
        respostaCorreta: "c",
        comentario: "A execução dos procedimentos é a fase de execução propriamente dita, não preliminar. As atividades preliminares (NBC TA 210 e 300) incluem: verificação de independência e ética, decisão de aceitar/continuar, e acordo sobre termos do serviço.",
        topico: "Fases da Auditoria"
    },
    {
        numero: "023",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "FEPESE/TCE-SC - Auditor Fiscal/2020",
        enunciado: "Em uma auditoria inicial, o auditor pode dispensar os testes de períodos anteriores por se tratar de primeira auditoria.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "ERRADO. Na auditoria inicial, o auditor DEVE executar procedimentos específicos adicionais: obter entendimento sobre práticas contábeis anteriores, avaliar consistência, e muitas vezes precisa testar saldos iniciais ou obter evidências sobre períodos anteriores.",
        topico: "Auditoria Inicial"
    },
    {
        numero: "024",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "FCC/SEFAZ-PR - Auditor-Fiscal/2019",
        enunciado: "A auditoria em entidade de pequeno porte apresenta características especiais que devem ser consideradas no planejamento, EXCETO:",
        alternativas: [
            "a) Menor volume de transações",
            "b) Controles internos menos formalizados",
            "c) Maior necessidade de participação da administração",
            "d) Ausência total de controles internos",
            "e) Possibilidade de maior envolvimento pessoal da administração"
        ],
        resposta: "d",
        respostaCorreta: "d",
        comentario: "Não existe ausência TOTAL de controles. Mesmo em pequenas empresas há algum controle (seja pelo proprietário). O auditor pode usar controles menos formalizados mas não pode assumir que não existem controles.",
        topico: "Pequenas Entidades"
    },
    {
        numero: "025",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Banca Ibade/SEFAZ-RJ - Auditor-Fiscal/2018",
        enunciado: "O ceticismo profissional é a postura crítica com a qual o auditor avalia a qualidade das evidências obtidas.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. Ceticismo profissional é uma atitude que inclui questionamento da confiabilidade de documentos, questionamento das respostas da administração, e busca por evidências corroborativas. É exigido pela NBC TA 200.",
        topico: "Ceticismo Profissional"
    },
    {
        numero: "026",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "Instituto AOCP/PREFEITURA - Auditor/2021",
        enunciado: "Qual componente NÃO faz parte da estrutura de um trabalho de asseguração?",
        alternativas: [
            "a) Relacionamento entre três partes",
            "b) Objeto",
            "c) Critérios",
            "d) Diretor geral da entidade",
            "e) Relatório de asseguração"
        ],
        resposta: "d",
        respostaCorreta: "d",
        comentario: "Os 5 elementos são: relacionamento entre 3 partes (auditor, parte responsável, usuários), objeto, critérios, evidências, e relatório. O diretor é apenas uma pessoa da parte responsável, não um elemento estrutural.",
        topico: "Elementos da Asseguração"
    },
    {
        numero: "027",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Cesgranrio/BANCO DO BRASIL - Escriturário/2021",
        enunciado: "A Lei n.11.638/07 foi o divisor de águas na convergência das normas brasileiras de auditoria aos padrões internacionais.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. A Lei 11.638/2007 alterou a Lei 6.404/76 e deu início oficial ao processo de convergência das normas brasileiras aos padrões IFRS e ISA, though o processo tenha evoluído depois com a Lei 11.941/09.",
        topico: "Legislação"
    },
    {
        numero: "028",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "FGV/PREF. CUIABÁ - Controlador Interno/2017",
        enunciado: "No contexto de trabalhos de asseguração, os 'usuários previstos' são",
        alternativas: [
            "a) apenas os acionistas da entidade",
            "b) apenas os credores",
            "c) os usuários para os quais a informação é destinada",
            "d) apenas os órgãos reguladores",
            "e) apenas o conselho de administração"
        ],
        resposta: "c",
        respostaCorreta: "c",
        comentario: "Usuários previstos são aqueles que se espera que utilizem o relatório de auditoria: acionistas, credores, governo, fornecedores, clientes, etc. Não se limita a um grupo específico.",
        topico: "Usuários da Informação"
    },
    {
        numero: "029",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "CEBRASPE/TJDFT - Técnico Judiciário/2019",
        enunciado: "A documentação de auditoria deve ser preparada de modo que um auditor independente experiente possa entender os procedimentos executados.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. Este é o critério de 'auditor experiente' da NBC TA 230 (Documentação). Significa que outro profissional qualificado, sem conhecimento prévio do caso, deve conseguir entender o trabalho realizado.",
        topico: "Documentação"
    },
    {
        numero: "030",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "Quadrix/CONSELHO FEDERAL DE CONTABILIDADE - Contador/2020",
        enunciado: "De acordo com a NBC TA Estrutura Conceitual, qual é a definição de materialidade na auditoria?",
        alternativas: [
            "a) O maior valor que um usuário possa perder",
            "b) A importância relativa de um assunto no contexto da auditoria",
            "c) O total de ativos da entidade",
            "d) O lucro líquido do período",
            "e) Nenhuma das opções anteriores"
        ],
        resposta: "b",
        respostaCorreta: "b",
        comentario: "Materialidade é um critério de IMPORTÂNCIA RELATIVA: o valor ou natureza de um erro/omissão que influenciaria a decisão econômica dos usuários tomada com base nas demonstrações.",
        topico: "Materialidade"
    },
    {
        numero: "031",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Banca Exatus/PREFEITURA - Auditor Fiscal/2020",
        enunciado: "A avaliação de riscos de distorção relevante faz parte das atividades de planejamento da auditoria.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. Identificar e avaliar riscos (NBC TA 315) é componente essencial do planejamento. Determina onde há maior probabilidade de erros significativos, guiando a alocação recursos da auditoria.",
        topico: "Avaliação de Riscos"
    },
    {
        numero: "032",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "FCC/PREF. SÃO PAULO - Auditor de Controle Interno/2019",
        enunciado: "Qual dos seguintes não é um elemento de um trabalho de asseguração?",
        alternativas: [
            "a) Evidências apropriadas e suficientes",
            "b) Relatório de asseguração escrito",
            "c) Critérios adequados",
            "d) Parecer da administração",
            "e) Objeto apropriado"
        ],
        resposta: "d",
        respostaCorreta: "d",
        comentario: "O parecer da administração é uma representação que pode ser usada como evidência, mas não é um dos 5 elementos estruturais obrigatórios (relação tripartite, objeto, critérios, evidências, relatório).",
        topico: "Elementos"
    },
    {
        numero: "033",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Instituto AOCP/CAMARA MUNICIPAL - Auditor/2018",
        enunciado: "O risco inerente é aquele relacionado à efetividade dos controles internos da entidade.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "ERRADO. Confundiu risco inerente com risco de controle. RISCO INERENTE é susceptibilidade de uma conta ou saldo a distorção relevante ANTES de considerar os controles internos (setor, complexidade, julgamento subjetivo).",
        topico: "Riscos de Auditoria"
    },
    {
        numero: "034",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "CEBRASPE/SEFAZ-RJ - Auditor-Fiscal/2019",
        enunciado: "A asseguração limitada difere da asseguração razoável principalmente",
        alternativas: [
            "a) no nível de certeza",
            "b) na documentação",
            "c) no período de execução",
            "d) na equipe responsável",
            "e) nos procedimentos pré-definidos"
        ],
        resposta: "a",
        respostaCorreta: "a",
        comentario: "A diferença fundamental é o NÍVEL DE CERTEZA (ou nível de confiança): razoável = alto grau de certeza (positiva); limitada = grau de certeza moderado (negativa/conclusão limitada).",
        topico: "Níveis de Asseguração"
    },
    {
        numero: "035",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "FGV/SECRETARIA DE ESTADO - Auditor/2020",
        enunciado: "O IBRACON é responsável pela tradução das normas internacionais de auditoria para o português.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. O IBRACON (Instituto dos Auditores Independentes do Brasil) é o organismo responsável por traduzir as ISAs (International Standards on Auditing) emitidas pelo IAASB e propor sua adoção ao CFC.",
        topico: "Regulamentação"
    },
    {
        numero: "036",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "Banca Cergon/PREFEITURA - Auditor/2021",
        enunciado: "Qual organismo internacional é responsável pela emissão das Normas Internacionais de Auditoria?",
        alternativas: [
            "a) IASB",
            "b) IFAC",
            "c) IOSCO",
            "d) BIS",
            "e) IMF"
        ],
        resposta: "b",
        respostaCorreta: "b",
        comentario: "IFAC (International Federation of Accountants) através do seu organismo técnico IAASB (International Auditing and Assurance Standards Board). O IASB emite normas contábeis (IFRS), não de auditoria.",
        topico: "Regulamentação Internacional"
    },
    {
        numero: "037",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Instituto Consulplan/PREFEITURA - Auditor/2019",
        enunciado: "O entendimento sobre os termos do trabalho de auditoria deve ser documentado em carta de nomeação enviada ao cliente.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. A carta de nomeação (engagement letter) é o instrumento padrão para documentar os termos (objeto, alcance, responsabilidades, formato do relatório, honorários, etc.).",
        topico: "Contrato"
    },
    {
        numero: "038",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "FCC/PODER JUDICIÁRIO - Auditor/2020",
        enunciado: "Na avaliação de riscos, o risco de controle é aquele que",
        alternativas: [
            "a) afeta todos os itens de um saldo sem controle",
            "b) não é mitigado pelos controles internos",
            "c) afeta a natureza dos procedimentos de auditoria",
            "d) não está relacionado ao ambiente de controle",
            "e) é determinado após os testes de controle"
        ],
        resposta: "c",
        respostaCorreta: "c",
        comentario: "O risco de controle (efetividade dos controles internos do cliente) afeta a NATUREZA, ÉPOCA e EXTENSÃO dos procedimentos do auditor. Se controles são bons, o auditor pode reduzir testes substantivos.",
        topico: "Riscos"
    },
    {
        numero: "039",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Cesgranrio/CAIXA ECONÔMICA - Auditor/2021",
        enunciado: "A materialidade de desempenho é menos restritiva que a materialidade geral na auditoria.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. Materialidade de desempenho (tolerância) é definida em nível MENOR que a materialidade geral para dar margem de segurança. Ex: se materialidade geral é R$ 100 mil, a de desempenho pode ser R$ 50-75 mil.",
        topico: "Materialidade"
    },
    {
        numero: "040",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "CEBRASPE/TCU - Auditor de Controle Externo/2021",
        enunciado: "A documentação de auditoria DEVE incluir",
        alternativas: [
            "a) apenas os papéis de trabalho finalizados",
            "b) a estratégia global e o plano de auditoria",
            "c) somente os procedimentos realizados",
            "d) exclusivamente o relatório final",
            "e) Nenhuma das alternativas anteriores"
        ],
        resposta: "b",
        respostaCorreta: "b",
        comentario: "A documentação deve incluir: estratégia global, plano de auditoria, análises, problemas significativos encontrados, conclusões, representações obtidas, controles testados, procedimentos substantivos, etc.",
        topico: "Documentação"
    },
    {
        numero: "041",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Instituto AOCP/PREFEITURA - Auditor Fiscal/2020",
        enunciado: "Na auditoria inicial, o auditor deve executar testes sobre transações de períodos anteriores para avaliar uniformidade nas práticas contábeis.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "Na primeira auditoria, o auditor precisa verificar se houve consistência nas práticas contábeis e pode precisar obter evidências sobre saldos iniciais ou transações anteriores para avaliar a continuidade.",
        topico: "Auditoria Inicial"
    },
    {
        numero: "042",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "FCC/PREF. RECIFE - Auditor de Controle Interno/2019",
        enunciado: "A limitação do alcance em auditoria afeta",
        alternativas: [
            "a) sempre a opinião do auditor",
            "b) nunca a opinião do auditor",
            "c) a materialidade estabelecida",
            "d) apenas os controles internos",
            "e) a carta de nomeação"
        ],
        resposta: "a",
        respostaCorreta: "a",
        comentario: "Limitação de alcance (impossibilidade de obter evidências suficientes) sempre afeta a opinião, potencialmente resultando em ressalva ou abstinência de opinião (dependendo da materialidade).",
        topico: "Limitação de Alcance"
    },
    {
        numero: "043",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "CEBRASPE/SEFAZ-RS - Auditor-Fiscal/2019",
        enunciado: "Um auditor experiente deve ser capaz de compreender a documentação de auditoria preparada por outro auditor.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "Este é exatamente o critério da NBC TA 230: a documentação deve ser clara o suficiente para que um auditor experiente independente possa entender o trabalho executado.",
        topico: "Documentação"
    },
    {
        numero: "044",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "Banca Cesgranrio/BRB - Auditor/2020",
        enunciado: "Na definição da estratégia global de auditoria, o auditor deve estabelecer",
        alternativas: [
            "a) apenas o alcance",
            "b) apenas a época",
            "c) alcance, época e direção",
            "d) apenas a direção",
            "e) alcance e época"
        ],
        resposta: "c",
        respostaCorreta: "c",
        comentario: "A estratégia global estabelece o ALCANCE (o que será auditado), a ÉPOCA (interim vs final) e a DIREÇÃO (recursos, supervisão, abordagem geral) da auditoria.",
        topico: "Estratégia Global"
    },
    {
        numero: "045",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Instituto Excelência/PREFEITURA - Auditor/2019",
        enunciado: "O plano de auditoria deve incluir descrição da natureza e extensão dos procedimentos de avaliação de risco.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "O plano detalha a natureza (tipo), época (quando) e extensão (quanto) dos procedimentos de avaliação de risco, testes de controle e testes substantivos.",
        topico: "Plano de Auditoria"
    },
    {
        numero: "046",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "FCC/PREF. RECIFE - Auditor de Controle Interno/2019",
        enunciado: "A limitação do alcance em auditoria afeta",
        alternativas: [
            "a) sempre a opinião do auditor",
            "b) nunca a opinião do auditor",
            "c) a materialidade estabelecida",
            "d) apenas os controles internos",
            "e) a carta de nomeação"
        ],
        resposta: "a",
        respostaCorreta: "a",
        comentario: "Repetida similar à 42. Limitação de alcance sempre impacta a opinião, pois o auditor não pode obter segurança razoável sobre a integridade das informações.",
        topico: "Limitação"
    },
    {
        numero: "047",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "CEBRASPE/MINISTÉRIO PÚBLICO - Auditor/2019",
        enunciado: "A responsabilidade pela elaboração das demonstrações contábeis é exclusiva do auditor independente.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "ERRADO. A responsabilidade pela elaboração das demonstrações é da ADMINISTRAÇÃO da entidade. O auditor é responsável por expressar uma opinião independente sobre essas demonstrações, não por prepará-las.",
        topico: "Responsabilidades"
    },
    {
        numero: "048",
        tipo: "Múltipla Escolha",
        categoria: "nao-comentada",
        fonte: "Banca Quadrix/CRF - Contador/2019",
        enunciado: "Qual característica marca a diferença entre trabalho de asseguração razoável e limitada?",
        alternativas: [
            "a) A equipe responsável",
            "b) O nível de confiança",
            "c) O formato do relatório",
            "d) A materialidade utilizada",
            "e) Os procedimentos pré-definidos"
        ],
        resposta: "b",
        respostaCorreta: "b",
        comentario: "O diferencial é o NÍVEL DE CONFIANÇA que o trabalho proporciona aos usuários: razoável = alto grau (opinião positiva); limitada = grau moderado (conclusão negativa ou limitada).",
        topico: "Asseguração"
    },
    {
        numero: "049",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "Instituto AOCP/SEFAZ - Auditor/2020",
        enunciado: "A estratégia global de auditoria é mais detalhada que o plano de auditoria.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "ERRADO. O PLANO é mais detalhado que a ESTRATÉGIA. A estratégia é a visão global; o plano detalha as naturezas, épocas e extensões específicas dos procedimentos.",
        topico: "Planejamento"
    },
    {
        numero: "050",
        tipo: "Certo ou Errado",
        categoria: "nao-comentada",
        fonte: "FGV/GOVERNO DO ESTADO - Auditor/2020",
        enunciado: "Na auditoria de pequenas entidades, a documentação de auditoria pode ser menos formalizada.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "CERTO. Para pequenas entidades menos complexas, a documentação pode ser menos elaborada (menos formal), mas ainda deve conter todos os elementos essenciais e permitir o entendimento pelo auditor experiente.",
        topico: "Pequenas Entidades"
    },

    // QUESTÕES COMPLEMENTARES (10) - Com comentários completos
    {
        numero: "051",
        tipo: "Múltipla Escolha",
        categoria: "complementar",
        fonte: "Qconcursos - Banco de Questões",
        enunciado: "O processo de convergência das normas brasileiras de auditoria iniciou-se principalmente com qual lei?",
        alternativas: [
            "a) Lei n.6.404/76",
            "b) Lei n.6.385/76",
            "c) Lei n.11.638/07",
            "d) Lei n.11.941/09",
            "e) Lei n.12.973/14"
        ],
        resposta: "c",
        respostaCorreta: "c",
        comentario: "A Lei 11.638/2007 foi o marco inicial da convergência, alterando a Lei das S.A. para autorizar a convergência às normas internacionais. A Lei 11.941/09 deu continuidade ao processo.",
        topico: "Legislação"
    },
    {
        numero: "052",
        tipo: "Certo ou Errado",
        categoria: "complementar",
        fonte: "Material Complementar",
        enunciado: "A materialidade geral é estabelecida de forma definitiva no início do planejamento e não pode ser alterada.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "A materialidade é reconsiderada durante a auditoria se eventos ou mudanças nas circunstâncias indicarem que o valor inicial não é mais apropriado. É um conceito dinâmico, não estático.",
        topico: "Materialidade"
    },
    {
        numero: "053",
        tipo: "Múltipla Escolha",
        categoria: "complementar",
        fonte: "Simulado Avançado",
        enunciado: "Qual das seguintes atividades é realizada antes da aceitação do cliente?",
        alternativas: [
            "a) Avaliação de conformidade ética",
            "b) Execução de testes de controle",
            "c) Revisão de períodos anteriores",
            "d) Identificação de estruturas de riscos",
            "e) Execução de procedimentos substantivos"
        ],
        resposta: "a",
        respostaCorreta: "a",
        comentario: "Antes de aceitar, o auditor deve verificar independência, integridade, competência e recursos disponíveis (conformidade com requisitos éticos). Os testes propriamente ditos vêm depois da aceitação.",
        topico: "Precondições"
    },
    {
        numero: "054",
        tipo: "Certo ou Errado",
        categoria: "complementar",
        fonte: "Revisão Final",
        enunciado: "A independência do auditor deve ser avaliada apenas na aceitação do cliente, não sendo necessário reavaliar durante o trabalho.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "A independência deve ser mantida e monitorada CONTINUAMENTE durante todo o trabalho. Se surgirem ameaças à independência durante a auditoria, o auditor deve tomar medidas para eliminá-las ou salvaguardá-las.",
        topico: "Independência"
    },
    {
        numero: "055",
        tipo: "Múltipla Escolha",
        categoria: "complementar",
        fonte: "Prática Profissional",
        enunciado: "Na auditoria inicial, qual fator NÃO é considerado uma atividade preliminar especial?",
        alternativas: [
            "a) Comunicação com auditor anterior",
            "b) Avaliação de políticas contábeis anteriores",
            "c) Testes de transações do período anterior",
            "d) Execução completa de todos os procedimentos",
            "e) Revisão da conformidade com normas"
        ],
        resposta: "d",
        respostaCorreta: "d",
        comentario: "A execução completa de procedimentos é da fase de execução, não preliminar. Atividades preliminares especiais na primeira auditoria incluem contato com auditor anterior, análise de consistência de práticas contábeis, etc.",
        topico: "Auditoria Inicial"
    },
    {
        numero: "056",
        tipo: "Certo ou Errado",
        categoria: "complementar",
        fonte: "Proficiência",
        enunciado: "Os critérios em um trabalho de asseguração devem incluir referências claras que permitam aos usuários entender como o objeto foi avaliado.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "Os critérios devem ser claros, objetivos, relevantes, completos e mensuráveis, permitindo que os usuários entendam a base para a conclusão do auditor (ex: CPCs, legislação, contratos).",
        topico: "Critérios"
    },
    {
        numero: "057",
        tipo: "Múltipla Escolha",
        categoria: "complementar",
        fonte: "Gestão da Qualidade",
        enunciado: "A escolha dos membros da equipe de auditoria deve considerar",
        alternativas: [
            "a) apenas a antiguidade na firma",
            "b) capacidade, competência e níveis de supervisão apropriados",
            "c) apenas o menor custo",
            "d) apenas a disponibilidade",
            "e) apenas a especialização técnica"
        ],
        resposta: "b",
        respostaCorreta: "b",
        comentario: "A alocação de equipe deve considerar capacidade técnica, experiência em setores similares, níveis de supervisão necessários, e adequação ao tamanho/complexidade do trabalho.",
        topico: "Equipe"
    },
    {
        numero: "058",
        tipo: "Certo ou Errado",
        categoria: "complementar",
        fonte: "Riscos Específicos",
        enunciado: "O risco de detecção em auditoria é totalmente controlado pelos procedimentos selecionados pelo auditor.",
        resposta: "Errado",
        respostaCorreta: "Errado",
        comentario: "O auditor pode REDUZIR o risco de detecção através da extensão e natureza dos procedimentos, mas nunca reduzi-lo a ZERO (existem limitações inerentes à amostragem e julgamento).",
        topico: "Risco de Detecção"
    },
    {
        numero: "059",
        tipo: "Múltipla Escolha",
        categoria: "complementar",
        fonte: "Conceitos Básicos",
        enunciado: "Qual é o principal objetivo da NBC TA Estrutura Conceitual?",
        alternativas: [
            "a) Estabelecer requisitos para auditoria",
            "b) Facilitar o entendimento de trabalhos de asseguração",
            "c) Definir procedimentos obrigatórios",
            "d) Regulamentar a profissão contábil",
            "e) Estabelecer prazos de auditoria"
        ],
        resposta: "b",
        respostaCorreta: "b",
        comentario: "A Estrutura Conceitual não estabelece requisitos (não é norma), mas facilita o entendimento dos conceitos fundamentais dos trabalhos de asseguração, ajudando na aplicação das normas específicas.",
        topico: "Estrutura Conceitual"
    },
    {
        numero: "060",
        tipo: "Certo ou Errado",
        categoria: "complementar",
        fonte: "Comunicação",
        enunciado: "A comunicação com a administração e responsáveis pela governança é uma atividade que ocorre durante o planejamento da auditoria.",
        resposta: "Certo",
        respostaCorreta: "Certo",
        comentario: "A comunicação deve ocorrer ao longo de todo o trabalho, incluindo o planejamento, para tratar de riscos identificados, prazo, constatações preliminares, etc. (NBC TA 260).",
        topico: "Comunicação"
    }
];

// Conceitos para Flashcards
const conceitos = [
    { titulo: "Planejamento de Auditoria", definicao: "Processo no qual o auditor estabelece uma estratégia global e desenvolve um plano de auditoria detalhado, considerando riscos, materialidade e recursos necessários." },
    { titulo: "Estratégia Global", definicao: "Define o alcance, época e direção da auditoria. Estabelece abordagem geral, recursos necessários e supervisão da equipe." },
    { titulo: "Plano de Auditoria", definicao: "Mais detalhado que a estratégia. Especifica natureza, época e extensão dos procedimentos para avaliar riscos e executar testes." },
    { titulo: "Materialidade", definicao: "Valor máximo de distorção que o auditor considera relevante para influenciar decisões econômicas. Pode ser quantitativa (valor monetário) ou qualitativa (natureza do erro)." },
    { titulo: "Risco de Auditoria", definicao: "Risco de expressar opinião inadequada. Composto por: Risco Inerente × Risco de Controle × Risco de Detecção." },
    { titulo: "Ceticismo Profissional", definicao: "Atitude de questionamento crítico, avaliação cuidadosa de evidências e alerta para condições que indicam possível erro ou fraude." },
    { titulo: "Evidência de Auditoria", definicao: "Informações obtidas pelo auditor (internas, externas, verbal, documental) que servem de base para a conclusão sobre as demonstrações." },
    { titulo: "Documentação", definicao: "Registro dos procedimentos executados, evidências obtidas e conclusões. Deve permitir que auditor experiente entenda o trabalho realizado." },
    { titulo: "Asseguração Razoável", definicao: "Alto grau de certeza (positiva) obtida através de evidências suficientes e apropriadas. Exemplo: auditoria tradicional de demonstrações." },
    { titulo: "Asseguração Limitada", definicao: "Grau de certeza moderado (negativo ou limitado). Procedimentos principalmente de indagação e análise. Exemplo: revisão limitada." }
];
