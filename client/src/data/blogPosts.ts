export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "escolher-parceiro-dia-ruim",
    title: "Como escolher melhor um parceiro: observe o que a pessoa faz no seu dia ruim",
    excerpt:
      "Um estudo com 131 casais jovens ligou a satisfação à intimidade, ao compromisso e ao que cada um faz quando o outro está mal. Veja o que foi medido e como usar isso nos primeiros meses de uma relação.",
    date: "21 de dezembro de 2026",
    author: "Felipe Santos",
    image: "/blog/escolher-parceiro-dia-ruim.jpg",
    content: `
      <h2>Por que olhar para o comportamento</h2>
      <p>
        Muita gente que repete relações difíceis conclui que escolheu a pessoa errada mais uma vez. Na clínica, quando
        pergunto o que levou à escolha, a resposta costuma falar de atração, de afinidade de gostos ou de uma lista de
        qualidades. Poucas pessoas mencionam como o parceiro reagia quando elas estavam mal.
      </p>
      <p>
        Esse dado é observável desde os primeiros meses e aparece com frequência na pesquisa sobre satisfação no
        relacionamento. Um estudo de 2022 mostra por quê.
      </p>

      <h2>O estudo com 131 casais</h2>
      <p>
        As pesquisadoras Maria Jitaru e Maria Nicoleta Turliuc avaliaram 131 casais heterossexuais jovens, num total de
        262 pessoas. A idade média era de cerca de 22 anos para as mulheres e 24 para os homens, e os casais estavam
        juntos havia pouco mais de dois anos, em média. Para participar, a relação precisava ter pelo menos seis meses.
      </p>
      <p>Cada pessoa respondeu a questionários sobre quatro pontos:</p>
      <ul>
        <li>satisfação com a relação;</li>
        <li>compromisso, medido pela escala do modelo de investimento;</li>
        <li>intimidade;</li>
        <li>o que ela faz para mudar o humor do parceiro quando ele está mal.</li>
      </ul>
      <p>
        Como os dois membros do casal responderam, foi possível analisar o efeito das respostas de uma pessoa sobre a
        satisfação dela e sobre a satisfação do parceiro.
      </p>

      <h2>Intimidade e compromisso</h2>
      <p>
        Quem relatava mais intimidade e mais compromisso estava mais satisfeito com a própria relação. Nos homens, a
        intimidade relatada pela parceira também previu a satisfação deles.
      </p>
      <p>
        O resultado é parecido com o da minha dissertação de mestrado, com 192 participantes, em que intimidade e
        compromisso explicaram a saúde da relação. Os dois são pilares da teoria triangular do amor, de Robert
        Sternberg, e ambos dependem do que acontece entre duas pessoas específicas ao longo do tempo.
      </p>

      <h2>O que cada um faz quando o outro está mal</h2>
      <p>O estudo separou as reações ao mal-estar do parceiro em dois grupos.</p>
      <ul>
        <li>Reações que melhoram o humor: ouvir o problema, dar um conselho útil, fazer algo gentil, fazer o outro rir,
          falar das qualidades dele e passar tempo junto.</li>
        <li>Reações que pioram o humor: apontar os defeitos do outro, agir com irritação e explicar como ele magoou
          alguém.</li>
      </ul>
      <p>
        Os homens estavam menos satisfeitos quando a parceira usava as reações que pioram o humor. As mulheres que mais
        tentavam melhorar o humor do parceiro relatavam mais satisfação com a relação. As reações dos dois também
        alteraram a força da ligação entre compromisso e satisfação, ou seja, o peso do compromisso na satisfação
        dependeu do que acontecia nos momentos difíceis.
      </p>
      <p>
        O estudo é transversal, feito num único momento, com casais jovens. Ele mostra associações e não permite afirmar
        que uma coisa causou a outra. Mesmo assim, indica um comportamento concreto que vale observar.
      </p>

      <h2>Um exercício para os primeiros meses</h2>
      <p>
        Se você está conhecendo alguém, anote os dias em que chegou mal, cansado ou preocupado, e o que a pessoa fez em
        seguida. Use duas colunas:
      </p>
      <ul>
        <li>na primeira, reações como ouvir, propor algo juntos, fazer rir ou ajudar a resolver;</li>
        <li>na segunda, reações como apontar o que você errou, mudar de assunto com irritação ou cobrar algo naquela
          hora.</li>
      </ul>
      <p>
        Depois de cinco episódios, compare as colunas antes de decidir se a relação avança. Faça o mesmo exercício
        sobre você: o estudo mediu o que cada pessoa faz pelo parceiro, e a sua coluna também conta.
      </p>
      <p>
        Em casais que já estão juntos há anos, o exercício serve para conversar. Cada um conta ao outro qual reação
        ajudou da última vez que estava mal e qual piorou.
      </p>

      <h2>Para ir além</h2>
      <p>
        Comece pelo <a href="/mapa/">diagnóstico gratuito do casal</a>, que mostra como estão os pilares da relação. O
        diagnóstico é uma avaliação educativa, não um diagnóstico psicológico, e não substitui avaliação profissional.
        Depois, o livro <a href="/livro/">Mapa Afetivo</a> trata de intimidade, compromisso e da minha pesquisa com 192
        participantes no Capítulo 4. O ebook custa R$&nbsp;39.
      </p>
      <p>
        Atendo casais online, em português e inglês, com experiência em casais interculturais.
        <em>Online couples therapy in Portuguese and English.</em>
      </p>
      <p><em>Referência: Jitaru, M., &amp; Turliuc, M. N. (2022). The moderator role of interpersonal emotion
        regulation on the associations between commitment, intimacy, and couple satisfaction. International Journal of
        Environmental Research and Public Health, 19(17), 10506. https://doi.org/10.3390/ijerph191710506</em></p>
    `,
  },
  {
    id: "slow-dating-compromisso-alternativas",
    title: "Slow dating e compromisso: o que o modelo de investimento diz sobre ir devagar",
    excerpt:
      "Conhecer alguém com calma ajuda pouco se o aplicativo continua aberto. O modelo de Caryl Rusbult mostra quais fatores fazem o compromisso crescer no começo de um namoro, e a velocidade não está entre eles.",
    date: "14 de dezembro de 2026",
    author: "Felipe Santos",
    image: "/blog/slow-dating-compromisso-alternativas.jpg",
    content: `
      <h2>O que é slow dating</h2>
      <p>
        Slow dating é o nome dado à proposta de conhecer menos pessoas ao mesmo tempo e com mais calma, como resposta ao
        ritmo dos aplicativos, em que se passa por dezenas de perfis em poucos minutos. A ideia costuma vir com
        recomendações como marcar menos encontros por semana, conversar mais antes de sair e não apressar rótulos.
      </p>
      <p>
        A proposta parte de uma suposição: que a velocidade do começo é o que atrapalha a formação de um vínculo. A
        pesquisa sobre compromisso em relações amorosas permite testar essa suposição.
      </p>

      <h2>O modelo de investimento</h2>
      <p>
        Em 1980, a psicóloga Caryl Rusbult propôs o modelo de investimento para explicar por que algumas pessoas
        continuam numa relação e outras saem. No modelo, o compromisso depende de três fatores:
      </p>
      <ul>
        <li>a satisfação com a relação, ou seja, o quanto ela atende ao que a pessoa espera;</li>
        <li>o investimento, que inclui tempo, planos em comum, amigos apresentados e tudo o que se perderia com o fim;</li>
        <li>a qualidade das alternativas, como outra pessoa disponível ou a vida sozinho.</li>
      </ul>
      <p>
        Mais satisfação e mais investimento aumentam o compromisso. Alternativas atraentes reduzem. O ritmo com que a
        relação começou não faz parte da conta.
      </p>

      <h2>O que aconteceu com namoros reais</h2>
      <p>
        Em 1983, Rusbult publicou um estudo em que acompanhou estudantes universitários em namoro durante meses, com
        questionários repetidos ao longo do período. O compromisso cresceu nos namoros em que os investimentos
        aumentaram e as alternativas perderam atração. Os participantes com mais compromisso tiveram mais chance de
        continuar juntos até o fim do acompanhamento.
      </p>
      <p>
        Em 2003, Benjamin Le e Christopher Agnew reuniram dezenas de estudos sobre o modelo numa meta-análise e
        encontraram apoio para os três fatores. O modelo segue entre os mais usados para estudar compromisso em casais.
      </p>

      <h2>Onde o slow dating falha</h2>
      <p>
        Pelo modelo, o que pesa no início de um namoro é o que cada um passa a investir e o quanto as outras opções
        continuam atraentes. Uma pessoa pode encontrar alguém uma vez por semana, com toda a calma recomendada, e manter
        o perfil ativo, três conversas paralelas e a decisão de "ver no que dá" por tempo indeterminado. Nesse caso, a
        qualidade percebida das alternativas continua alta, que é exatamente o fator que reduz o compromisso.
      </p>
      <p>
        Na clínica, isso aparece quando alguém descreve meses de encontros tranquilos sem nenhum plano em comum e sem
        ter apresentado a outra pessoa a ninguém. A calma serviu para adiar uma decisão. No livro, trato desse tema no
        capítulo sobre aplicativos, escolha e abundância, porque a oferta constante de perfis mantém as alternativas
        sempre à vista.
      </p>
      <p>
        Ir devagar continua sendo uma escolha razoável para quem precisa de tempo para confiar. O critério útil é outro:
        se, com o passar das semanas, o investimento aumenta e as alternativas perdem espaço.
      </p>

      <h2>Um exercício para quem está conhecendo alguém</h2>
      <p>
        Depois de quatro encontros com a mesma pessoa, anote em duas colunas:
      </p>
      <ul>
        <li>o que você já investiu ali: horas juntos, planos feitos para as próximas semanas, amigos ou familiares que
          conheceram a pessoa;</li>
        <li>quantas conversas paralelas você mantém e com que frequência abre o aplicativo.</li>
      </ul>
      <p>
        Repita a anotação duas semanas depois. Se a segunda coluna cresce e a primeira fica parada, vale perguntar a si
        mesmo o que está impedindo a decisão. Às vezes a resposta é que a relação não interessa, e isso também é uma
        informação útil para as duas pessoas.
      </p>

      <h2>Para ir além</h2>
      <p>
        Comece pelo <a href="/mapa/">diagnóstico gratuito do casal</a>, que mostra como estão os pilares da relação. O
        diagnóstico é uma avaliação educativa, não um diagnóstico psicológico, e não substitui avaliação profissional.
        Depois, o livro <a href="/livro/">Mapa Afetivo</a> trata de aplicativos, escolha e abundância no Capítulo 3. O
        ebook custa R$&nbsp;39.
      </p>
      <p>
        Atendo casais online, em português e inglês, com experiência em casais interculturais.
        <em>Online couples therapy in Portuguese and English.</em>
      </p>
      <p><em>Referências: Rusbult, C. E. (1980). Commitment and satisfaction in romantic associations: A test of the
        investment model. Journal of Experimental Social Psychology, 16(2), 172–186. Rusbult, C. E. (1983). A
        longitudinal test of the investment model: The development (and deterioration) of satisfaction and commitment in
        heterosexual involvements. Journal of Personality and Social Psychology, 45(1), 101–117. Le, B., &amp; Agnew,
        C. R. (2003). Commitment and its theorized determinants: A meta-analysis of the Investment Model. Personal
        Relationships, 10(1), 37–57.</em></p>
    `,
  },
  {
    id: "lealdade-compromisso-percebido",
    title: "Lealdade no casal: por que o compromisso que você percebe no outro pesa tanto na satisfação",
    excerpt:
      "Num estudo com mais de 11 mil casais, o compromisso percebido no parceiro foi a característica da relação que mais previu a satisfação. Veja o que a pesquisa diz e como os atos pequenos entram nessa conta.",
    date: "7 de dezembro de 2026",
    author: "Felipe Santos",
    image: "/blog/lealdade-compromisso-percebido.jpg",
    content: `
      <h2>O que 11 mil casais mostraram</h2>
      <p>
        Em 2020, Samantha Joel e um grupo grande de pesquisadores reuniram 43 estudos longitudinais sobre casais, com
        mais de 11 mil casais no total. Eles usaram aprendizado de máquina para testar quais variáveis previam melhor a
        satisfação com a relação. As variáveis foram separadas em dois grupos: características de cada pessoa, como
        personalidade e histórico de apego, e características da relação, como conflito, apreciação e vida sexual.
      </p>
      <p>
        As características da relação previram a satisfação com bem mais força do que as individuais. Entre elas, a
        primeira da lista foi o compromisso percebido no parceiro, ou seja, o quanto a pessoa acredita que o outro está
        comprometido com a relação. Vieram depois a apreciação, a satisfação sexual, a satisfação percebida no parceiro e
        o conflito.
      </p>
      <p>
        O dado tem uma consequência prática. A satisfação de uma pessoa depende em boa parte de uma avaliação que ela faz
        sobre o outro, e essa avaliação é construída com o que ela observa no cotidiano.
      </p>

      <h2>De onde vem o compromisso</h2>
      <p>
        Caryl Rusbult propôs, em 1980, o modelo de investimento. Segundo esse modelo, o compromisso com uma relação
        depende de três fatores: a satisfação com ela, o quanto a pessoa já investiu (tempo, amizades em comum, planos,
        bens) e a qualidade das alternativas disponíveis, como outra relação possível ou a vida sozinho. Quanto maiores a
        satisfação e o investimento, e quanto menos atraentes as alternativas, maior o compromisso.
      </p>
      <p>
        Em 2019, Tran, Judge e Kashima publicaram uma meta-análise atualizada sobre o modelo, reunindo estudos feitos
        desde a formulação original, e encontraram apoio para ele. É por isso que o modelo continua sendo uma das
        referências mais usadas para estudar compromisso em casais.
      </p>

      <h2>Como o compromisso fica visível</h2>
      <p>
        Ninguém tem acesso direto ao compromisso do outro. Cada parceiro chega a uma conclusão a partir de sinais, e boa
        parte deles aparece em situações pequenas, em que existe um atalho fácil. Alguns exemplos:
      </p>
      <ul>
        <li>uma piada às custas do parceiro numa roda de amigos, que rende risada e deixa o outro exposto;</li>
        <li>uma conversa frequente com um ex ou com um colega que você prefere não mencionar em casa;</li>
        <li>uma crítica dita em público, num tom que você não usaria a sós;</li>
        <li>deixar passar sem resposta um comentário de um familiar que desqualifica o parceiro.</li>
      </ul>
      <p>
        Nenhum desses episódios encerra uma relação. Somados, eles alimentam a conclusão de que o outro protege pouco o
        vínculo, e, pelos dados de Joel, essa conclusão pesa na satisfação. No post que deu origem a este texto, chamei esse
        conjunto de escolhas de lealdade: aquilo que a pessoa faz quando a omissão seria mais cômoda.
      </p>
      <p>
        Em casais interculturais, a lista costuma ganhar itens próprios. Um exemplo é o parceiro que traduz, ou deixa de
        traduzir, uma crítica da própria família ao outro durante uma visita. O critério é o mesmo: o que o outro
        observa nessa hora entra na avaliação dele sobre o seu compromisso.
      </p>

      <h2>O que a terapia de casal faz com isso</h2>
      <p>
        Na terapia comportamental integrativa de casal (IBCT), que uso na clínica, o trabalho começa descrevendo com os
        dois as situações concretas em que um se sentiu desprotegido pelo outro. A partir daí, o casal combina mudanças de
        comportamento específicas e, ao mesmo tempo, aprende a entender as reações do parceiro sem tratá-las como ataque.
        Uma acusação geral como "você não se importa comigo" vira uma lista de situações em que dá para agir.
      </p>

      <h2>Um exercício para fazer a dois</h2>
      <p>
        Cada um anota sozinho duas situações da última semana em que se sentiu protegido pelo outro e uma em que não se
        sentiu. Escrevam o que aconteceu, onde e quem estava junto. Depois, leiam as listas um para o outro, sem
        interromper. Para a situação negativa, façam um combinado concreto, por exemplo: "quando minha mãe criticar você
        na mesa, eu respondo na hora". Daqui a uma semana, revejam se o combinado foi cumprido.
      </p>
      <p>
        Se as situações envolvem traição repetida, ameaças, humilhação ou violência, o exercício não basta, e o caminho é
        procurar ajuda profissional.
      </p>

      <h2>Para ir além</h2>
      <p>
        Comece pelo <a href="/mapa/">diagnóstico gratuito do casal</a>, que mostra como estão os pilares da relação de
        vocês. O diagnóstico é uma avaliação educativa, não um diagnóstico psicológico, e não substitui avaliação
        profissional. Depois, o livro <a href="/livro/">Mapa Afetivo</a> trata dos preditores de satisfação, com o estudo
        de Joel (2020), no Capítulo 6. O ebook custa R$&nbsp;39.
      </p>
      <p>
        Atendo casais online, em português e inglês, com experiência em casais interculturais.
        <em>Online couples therapy in Portuguese and English.</em>
      </p>
      <p><em>Referências: Joel, S., Eastwick, P. W., Allison, C. J., et al. (2020). Machine learning uncovers the most
        robust self-report predictors of relationship quality across 43 longitudinal couples studies. Proceedings of the
        National Academy of Sciences, 117(32), 19061–19071. Rusbult, C. E. (1980). Commitment and satisfaction in
        romantic associations: A test of the investment model. Journal of Experimental Social Psychology, 16(2),
        172–186. Tran, P., Judge, M., &amp; Kashima, Y. (2019). Commitment in relationships: An updated meta-analysis of
        the Investment Model. Personal Relationships, 26(1), 158–180.</em></p>
    `,
  },
  {
    id: "briga-ordem-dos-passos-casal",
    title: "Por que tentar se comunicar melhor no meio da briga costuma falhar",
    excerpt:
      "Com o corpo acelerado, as técnicas de comunicação ficam fora de alcance. Veja o que a pesquisa diz sobre inundação, o padrão de cobrança e afastamento e a ordem de passos que funciona numa briga de casal.",
    date: "30 de novembro de 2026",
    author: "Felipe Santos",
    image: "/blog/briga-ordem-dos-passos-casal.jpg",
    content: `
      <h2>O problema aparece no corpo antes de aparecer nas palavras</h2>
      <p>
        Muitos casais já leram sobre escuta ativa, falar na primeira pessoa e evitar acusações. Na hora da briga, quase
        nada disso acontece. A explicação mais comum é falta de esforço ou de vocabulário, e ela costuma estar errada.
      </p>
      <p>
        John Gottman, que estudou casais em laboratório durante décadas, chama de inundação o estado em que o corpo
        dispara durante uma discussão. A adrenalina sobe, o coração acelera e a atenção se volta para a ameaça. Segundo
        Gottman, com o coração acima de cerca de 100 batimentos por minuto, a pessoa tem dificuldade para ouvir o que o
        parceiro está dizendo. Nesse estado, a chance de atacar ou se defender aumenta, e as técnicas de comunicação que
        a pessoa treinou ficam fora de alcance.
      </p>
      <p>
        A implicação prática é direta: insistir em conversar bem enquanto um dos dois está inundado tende a piorar a
        briga, mesmo quando os dois têm boa vontade.
      </p>
      <h2>O padrão de cobrança e afastamento</h2>
      <p>
        Em 1990, Andrew Christensen e Christopher Heavey descreveram um padrão frequente em casais em conflito: um dos
        parceiros cobra, critica ou insiste no assunto, e o outro se afasta, muda de tema ou se cala. Cada reação aumenta
        a do outro, e a briga escala mesmo que nenhum dos dois queira isso.
      </p>
      <p>
        Um exemplo do consultório: um dos dois pergunta pela terceira vez sobre a conta atrasada. O outro responde
        "depois a gente vê" e pega o celular. Quem perguntou sobe o tom. Quem respondeu sai da sala. Em dez minutos, a
        conta atrasada saiu da conversa, e o assunto passou a ser quem desrespeitou quem.
      </p>
      <p>
        Esse padrão se repete com temas diferentes: dinheiro, tarefas de casa, família de origem, sexo. Por isso, resolver
        o tema da vez raramente encerra o problema: o casal que identifica o padrão consegue interromper a briga
        seguinte logo no começo, qualquer que seja o assunto.
      </p>
      <h2>A ordem de passos</h2>
      <ol>
        <li><strong>Reconhecer o padrão em voz alta.</strong> Um dos dois diz uma frase combinada antes, como "estamos
          naquele ciclo de novo". A frase descreve o que está acontecendo entre os dois e não acusa ninguém.</li>
        <li><strong>Baixar a ativação.</strong> Gottman recomenda uma pausa de pelo menos 20 minutos para o corpo
          voltar ao ritmo normal. Durante a pausa, ensaiar argumentos mantém a ativação alta. Caminhar, ouvir música ou
          respirar devagar ajudam mais.</li>
        <li><strong>Voltar ao assunto.</strong> Só então as técnicas de comunicação funcionam: cada um fala do que
          sentiu e do que precisa, e o outro repete o que entendeu antes de responder.</li>
      </ol>
      <p>
        Quem pede a pausa diz quando volta. Uma pausa sem hora de retorno costuma ser vivida pelo outro como abandono e
        alimenta o próprio padrão de cobrança e afastamento.
      </p>
      <h2>O que a terapia de casal faz com isso</h2>
      <p>
        A terapia comportamental integrativa de casal (IBCT), que uso na clínica, foi desenvolvida por Andrew
        Christensen e Neil Jacobson. Ela começa com uma avaliação em que o terapeuta descreve com os dois o padrão de
        briga do casal, incluindo as diferenças e sensibilidades que o alimentam. O objetivo é que os dois passem a
        enxergar o ciclo como algo que acontece entre eles, e deixem de ver o outro como o culpado.
      </p>
      <p>
        Num ensaio clínico publicado em 2004, Christensen e colegas acompanharam 134 casais em sofrimento grave e
        crônico. Ao fim do tratamento, 71% dos casais em IBCT tinham melhorado de forma confiável ou se recuperado na
        escala de ajustamento conjugal usada no estudo. Cinco anos depois, cerca de metade dos casais do estudo seguia
        significativamente melhor do que no início.
      </p>
      <h2>Um exercício para fazer a dois</h2>
      <ol>
        <li>Num momento calmo, escolham juntos uma frase curta para nomear o ciclo.</li>
        <li>Combinem que qualquer um pode usar a frase, e que quem usar marca a hora de retomar a conversa, entre 20
          minutos e 24 horas depois.</li>
        <li>Depois da próxima briga, conversem sobre o que aconteceu: a frase foi dita? A volta aconteceu no horário?</li>
      </ol>
      <p>
        Se as brigas envolvem medo, ameaças, humilhação ou violência, esse exercício não basta, e o caminho é procurar
        ajuda profissional.
      </p>
      <h2>Para ir além</h2>
      <p>
        Comece pelo <a href="/mapa/">diagnóstico gratuito do casal</a>, que mostra o padrão de conflito que vocês
        repetem. O diagnóstico é uma avaliação educativa, não um diagnóstico psicológico, e não substitui avaliação
        profissional. Depois, o livro <a href="/livro/">Mapa Afetivo</a> trata de brigas que se repetem e da terapia
        comportamental de casal no Capítulo 8. O ebook custa R$&nbsp;39.
      </p>
      <p>
        Atendo casais online, em português e inglês, com experiência em casais interculturais.
        <em>Online couples therapy in Portuguese and English.</em>
      </p>
      <p><em>Referências: Gottman, J. M., &amp; Silver, N. (1999). The Seven Principles for Making Marriage Work. Crown.
        Christensen, A., &amp; Heavey, C. L. (1990). Gender and social structure in the demand/withdraw pattern of marital
        conflict. Journal of Personality and Social Psychology, 59(1), 73–81. Christensen, A., Atkins, D. C., Berns, S.,
        Wheeler, J., Baucom, D. H., &amp; Simpson, L. E. (2004). Traditional versus integrative behavioral couple therapy
        for significantly and chronically distressed married couples. Journal of Consulting and Clinical Psychology,
        72(2), 176–191. Christensen, A., Atkins, D. C., Baucom, B., &amp; Yi, J. (2010). Marital status and satisfaction
        five years following a randomized clinical trial comparing traditional versus integrative behavioral couple
        therapy. Journal of Consulting and Clinical Psychology, 78(2), 225–235.</em></p>
    `,
  },
  {
    id: "compromisso-decisao-casal",
    title: "Compromisso no casal: a decisão de continuar, tomada de novo no dia da briga",
    excerpt:
      "Na minha pesquisa com 192 pessoas, intimidade e compromisso explicaram a saúde da relação. Veja o que a pesquisa entende por compromisso e como transformar isso em combinados que valem durante uma briga.",
    date: "23 de novembro de 2026",
    author: "Felipe Santos",
    image: "/blog/compromisso-decisao-casal.jpg",
    content: `
      <h2>O que a psicologia chama de compromisso</h2>
      <p>
        Em 1986, o psicólogo Robert Sternberg propôs que o amor tem três componentes que variam de forma independente:
        intimidade, paixão e compromisso. Intimidade é a proximidade e a confiança entre os dois. Paixão é a atração e
        o desejo. Compromisso é a parte da decisão: escolher a relação e manter essa escolha ao longo do tempo.
      </p>
      <p>
        Essa divisão ajuda a entender por que um casal pode ter muita paixão e pouca estabilidade, ou o contrário. Ela
        também mostra que o compromisso depende de escolhas repetidas. Quem decidiu ficar junto no começo do namoro
        precisa decidir de novo em várias situações concretas: numa briga sobre dinheiro, numa fase de pouco sexo, num
        ano em que um dos dois está sobrecarregado no trabalho.
      </p>
      <h2>O que a minha pesquisa mostrou</h2>
      <p>
        Na minha pesquisa de mestrado em Psicologia Social na UFBA, 192 pessoas em relacionamentos de pelo menos um ano
        responderam a medidas de amor, ideais de parceiro, sexismo e satisfação. Intimidade e compromisso apareceram
        como os mecanismos que explicam a saúde da relação. A paixão não ocupou esse papel.
      </p>
      <p>
        Esse resultado é correlacional. Ele não prova que aumentar o compromisso melhora a relação. Ele indica onde
        vale olhar quando um casal quer entender o que está acontecendo: a queda da paixão depois de alguns anos chama
        atenção, mas foram intimidade e compromisso que acompanharam a saúde da relação.
      </p>
      <h2>Compromisso e infidelidade</h2>
      <p>
        Um estudo publicado em 2026 por Ghanbarian e colegas avaliou estudantes casados. Quem relatou mais compromisso
        com o casamento mostrou atitudes menos favoráveis à infidelidade. No modelo testado, o compromisso funcionou
        como mediador entre a intolerância à incerteza, a satisfação sexual e essas atitudes.
      </p>
      <p>
        O estudo mediu atitudes, e uma atitude é diferente de um comportamento. Por isso, o dado serve como indício:
        em quem tem mais compromisso, a infidelidade aparece como opção menos aceitável.
      </p>
      <h2>Como o compromisso aparece numa relação</h2>
      <p>
        Na clínica, o compromisso fica visível nos combinados que continuam valendo durante uma briga. Um exemplo: um
        casal discute sobre a divisão das tarefas de casa. Os dois ficam com raiva e levantam a voz. Ainda assim, ninguém
        xinga, ninguém ameaça ir embora e ninguém leva o assunto para a família. No dia seguinte, um dos dois retoma a
        conversa para resolver o que ficou pendente.
      </p>
      <p>
        Em outro casal, a mesma briga termina com uma ameaça de separação e três dias de silêncio. O tema era o mesmo.
        A diferença está no que cada casal faz quando a raiva aparece. Combinados que só valem nos dias bons não
        protegem a relação, porque os momentos de risco acontecem justamente nos dias ruins.
      </p>
      <p>
        Esses combinados mudam ao longo da relação. Há fases de mais proximidade e fases de cansaço. O critério útil é
        verificar se, depois de uma fase difícil, os dois voltam a conversar, atualizam o que foi combinado e consertam
        o que deu errado.
      </p>
      <h2>Um exercício para fazer a dois</h2>
      <ol>
        <li>Escrevam juntos três combinados que valem mesmo no pior dia. Por exemplo: "não xingamos", "não ameaçamos
          terminar no meio da briga", "quem sair da conversa diz quando volta".</li>
        <li>Depois da próxima briga, releiam a lista e marquem quais foram cumpridos.</li>
        <li>Um combinado que nunca é cumprido precisa ser renegociado ou sair da lista. Três itens bastam para começar.</li>
      </ol>
      <p>
        Se um dos dois não consegue cumprir nenhum combinado mesmo querendo, ou se as brigas envolvem medo, humilhação
        ou violência, o exercício não basta, e o caminho é procurar ajuda profissional.
      </p>
      <h2>Para ir além</h2>
      <p>
        Comece pelo <a href="/mapa/">diagnóstico gratuito do casal</a>, que mostra qual dos três pilares está mais baixo
        na relação de vocês. O diagnóstico é uma avaliação educativa, não um diagnóstico psicológico, e não substitui
        avaliação profissional. Depois, o livro <a href="/livro/">Mapa Afetivo</a> trata dos três pilares de Sternberg e
        dos resultados da minha pesquisa no Capítulo 4, com um exercício escrito para o casal. O ebook custa R$&nbsp;39.
      </p>
      <p>
        Atendo casais online, em português e inglês, com experiência em casais interculturais.
        <em>Online couples therapy in Portuguese and English.</em>
      </p>
      <p><em>Referências: Sternberg, R. J. (1986). A triangular theory of love. Psychological Review, 93(2), 119–135.
        Santos, F. M. S. (2019). Amor romântico, ideais e satisfação nos relacionamentos amorosos. Dissertação de
        mestrado, Universidade Federal da Bahia. Ghanbarian, M., Hooman, F., Hafezi, F., &amp; Mashalpourfard, M. (2026).
        Marital commitment as a mediator between intolerance of uncertainty, sexual satisfaction, and attitudes toward
        infidelity among married students. Zahedan Journal of Research in Medical Sciences, 28(1), e166228.</em></p>
    `,
  },
  {
    id: "aplicativos-parceiro-ideal-satisfacao",
    title: "Aplicativos de relacionamento e o parceiro ideal: o que a comparação faz com a satisfação",
    excerpt:
      "Na minha pesquisa com 192 pessoas, quanto maior a distância entre o parceiro ideal e o real, menor a satisfação. Veja como os aplicativos entram nessa comparação e um critério para usar no dia a dia.",
    date: "16 de novembro de 2026",
    author: "Felipe Santos",
    image: "/blog/aplicativos-parceiro-ideal-satisfacao.jpg",
    content: `
      <h2>O parceiro ideal ganhou foto</h2>
      <p>
        Toda pessoa tem uma descrição interna do parceiro ideal. Antes dos aplicativos, essa descrição era montada com
        filmes, com o casal observado em casa e com as histórias de amigos e parentes.
      </p>
      <p>
        No aplicativo, o ideal passa a ter foto, descrição e localização. Cada perfil que aparece na tela oferece um novo
        exemplo do que a pessoa poderia ter. O parceiro real, por outro lado, é conhecido por inteiro: tem dias ruins,
        esquece compromissos, fica de mau humor de manhã. A comparação passa a acontecer entre uma pessoa inteira e a
        melhor foto de várias outras.
      </p>
      <h2>O que a pesquisa mostrou</h2>
      <p>
        Na minha pesquisa de mestrado em Psicologia Social na UFBA, 192 pessoas em relacionamentos de pelo menos um ano
        responderam a medidas de amor, ideais de parceiro, sexismo e satisfação. Dois resultados interessam aqui.
      </p>
      <ul>
        <li>Quanto maior a distância entre o parceiro ideal e o parceiro real, menor a satisfação com a relação.</li>
        <li>Intimidade e compromisso apareceram como os mecanismos que explicam a saúde da relação. A paixão não ocupou
          esse papel.</li>
      </ul>
      <p>
        O primeiro resultado é uma correlação. Ele não mostra se a distância reduz a satisfação ou se pessoas insatisfeitas
        passam a ver o parceiro mais longe do ideal. A pesquisa também não mediu o uso de aplicativos. A ligação com os
        aplicativos é uma implicação: se a referência de comparação sobe, a distância entre ideal e real tende a aumentar
        sem que o parceiro tenha mudado, e essa distância acompanha uma satisfação menor.
      </p>
      <h2>Como isso aparece numa relação</h2>
      <p>
        Um exemplo comum: um casal está junto há três anos. Um dos dois apagou o aplicativo quando o namoro começou, mas
        continua vendo perfis de pessoas desconhecidas nas redes sociais. Numa semana difícil, ele percebe que pensa nessas
        pessoas sempre que a parceira chega cansada do trabalho e quer ficar em silêncio. A parceira continua igual, e o
        número de comparações que ele faz por dia aumentou.
      </p>
      <p>
        Para quem está solteiro, o efeito aparece de outra forma. Com muitos perfis disponíveis, é fácil descartar alguém
        por um item da lista depois de uma conversa curta. Um encontro em que a pessoa pareceu menos interessante do que na
        foto vira motivo para voltar ao aplicativo, antes que haja tempo para intimidade e compromisso se formarem.
      </p>
      <h2>Por que intimidade e compromisso importam aqui</h2>
      <p>
        Os dois fatores que explicaram a saúde da relação na pesquisa dependem de tempo com a mesma pessoa. Intimidade
        inclui saber o que o outro viveu no dia e ser procurado quando algo importante acontece. Compromisso inclui manter
        planos feitos a dois. Nenhum desses itens aparece num perfil, porque eles só existem depois de meses de convivência.
      </p>
      <p>
        Na prática, isso significa que a comparação com perfis mede o parceiro real por critérios em que ele sempre perde,
        como aparência numa foto escolhida, e deixa de fora os critérios que mais se ligaram à saúde da relação.
      </p>
      <h2>Um critério para usar quando a comparação aparecer</h2>
      <p>
        Quando notar que está comparando o parceiro com alguém das redes ou do aplicativo, faça três passos:
      </p>
      <ol>
        <li>Anote o que essa pessoa parece oferecer. Por exemplo: "parece mais animada", "parece viajar mais".</li>
        <li>Verifique se esse item falta de forma concreta na rotina de vocês ou se você só viu numa foto.</li>
        <li>Se falta na rotina, transforme em um pedido específico ao parceiro: "Quero planejar uma viagem curta até
          março, você topa escolher a data comigo no domingo?". Se veio só da foto, registre que a comparação não serve
          de critério para avaliar a relação.</li>
      </ol>
      <h2>Para ir além</h2>
      <p>
        Comece pelo <a href="/mapa/">diagnóstico gratuito do casal</a>, que mostra a distância entre o seu parceiro ideal e
        o real. O diagnóstico é uma avaliação educativa, não um diagnóstico psicológico, e não substitui avaliação
        profissional. Depois, o livro <a href="/livro/">Mapa Afetivo</a> trata de aplicativos, escolha e abundância no
        Capítulo 3, e apresenta os resultados da minha pesquisa no Capítulo 4. O ebook custa R$&nbsp;39.
      </p>
      <p>
        Atendo casais online, em português e inglês, com experiência em casais interculturais.
        <em>Online couples therapy in Portuguese and English.</em>
      </p>
      <p><em>Referência: Santos, F. M. S. (2019). Amor romântico, ideais e satisfação nos relacionamentos amorosos.
        Dissertação de mestrado, Universidade Federal da Bahia.</em></p>
    `,
  },
  {
    id: "parceiro-ideal-parceiro-real",
    title: "Parceiro ideal e parceiro real: com quem você está discutindo?",
    excerpt:
      "Na minha pesquisa com 192 pessoas, quanto maior a distância entre o parceiro ideal e o real, menor a satisfação. Veja como separar uma necessidade de um item herdado da sua lista.",
    date: "09 de novembro de 2026",
    author: "Felipe Santos",
    image: "/blog/parceiro-ideal-parceiro-real.jpg",
    content: `
      <h2>O modelo que chega antes do parceiro</h2>
      <p>
        Toda pessoa entra numa relação com uma descrição interna do parceiro ideal. Essa descrição se forma com filmes
        e séries, com o casal que ela observou em casa na infância e com as histórias que ouviu de amigos e parentes.
        Boa parte dos itens nunca foi escolhida de forma consciente. Muita gente só descobre que espera algo do parceiro
        quando ele deixa de fazer.
      </p>
      <p>
        O modelo continua em uso depois que a relação começa. Cada ação do parceiro real é comparada com ele, em geral
        sem que a pessoa perceba que está fazendo uma comparação.
      </p>
      <h2>O que a pesquisa mostrou</h2>
      <p>
        Na minha pesquisa de mestrado em Psicologia Social na UFBA, 192 pessoas em relacionamentos de pelo menos um ano
        descreveram o parceiro ideal e o parceiro com quem estavam. Quanto maior a distância entre as duas descrições,
        menor a satisfação com a relação.
      </p>
      <p>
        Esse dado indica uma correlação. Ele não mostra se a distância reduz a satisfação ou se pessoas insatisfeitas
        passam a enxergar o parceiro mais longe do ideal. Para o dia a dia, a implicação prática é a mesma: a comparação
        com o modelo acompanha a insatisfação e vale ser examinada.
      </p>
      <h2>Como a comparação aparece no cotidiano</h2>
      <p>
        Quando o parceiro age diferente do esperado, a diferença tende a ser registrada como defeito. Um exemplo comum:
        uma pessoa espera que o parceiro planeje o fim de semana, porque o pai dela fazia isso. O parceiro prefere decidir
        no próprio sábado. Depois de alguns meses, cada fim de semana sem plano conta como prova de que ele não se importa,
        mesmo que ele demonstre cuidado de outras formas, como resolver os problemas da casa ou lembrar das consultas médicas dela.
      </p>
      <p>
        Nesse processo, a pessoa passa a reunir evidências de que escolheu mal. As brigas giram em torno do que o parceiro
        não é, e esse tipo de queixa é difícil de resolver, porque pede que o outro mude de personalidade.
      </p>
      <h2>Um critério para separar necessidade de modelo herdado</h2>
      <p>
        Nem todo item da lista é problema. Algumas expectativas protegem a relação, como a de que o parceiro cumpra
        acordos financeiros ou trate você com respeito em público. Para decidir o que fazer com cada item, use uma pergunta:
        a falta disso prejudica a minha rotina de forma concreta?
      </p>
      <ul>
        <li><strong>Se prejudica</strong>, o item merece uma conversa com o parceiro, com um pedido específico. Por exemplo:
          "Preciso saber até quinta-feira se vamos viajar no fim de semana, porque tenho que organizar o trabalho."</li>
        <li><strong>Se o item veio só do que você aprendeu sobre bons parceiros</strong>, ele pode ficar registrado como
          diferença entre vocês, sem virar cobrança.</li>
      </ul>
      <p>
        No exemplo do fim de semana, a necessidade concreta pode ser previsibilidade para organizar o trabalho. Essa
        necessidade pode ser atendida com um combinado de horário, sem que o parceiro precise virar a pessoa que planeja tudo.
      </p>
      <h2>Um teste para a próxima discussão</h2>
      <p>
        Antes de responder numa discussão, identifique se a sua queixa é sobre algo que o parceiro fez ou sobre algo que ele
        não é. "Você esqueceu de pagar a conta de luz" descreve uma ação, e uma ação pode ser corrigida. "Você nunca se
        preocupa com nada" descreve uma característica, e queixas desse tipo costumam vir do modelo ideal.
      </p>
      <p>
        Na terapia de casal comportamental integrativa (IBCT), parte do trabalho consiste em separar essas duas categorias:
        mudar o que pode ser mudado e aceitar as diferenças que vão continuar existindo. Uma queixa sobre comportamento
        específico dá ao parceiro algo que ele consegue fazer na semana seguinte.
      </p>
      <h2>Para ir além</h2>
      <p>
        O livro <a href="/livro/">Mapa Afetivo</a> trata do parceiro ideal contra o parceiro real no Capítulo 2. O capítulo
        discute o teste de Eastwick e colegas (2025), com 10.358 pessoas em 43 países, e traz uma atividade escrita para
        revisar a sua lista. O ebook custa R$&nbsp;39. Antes de comprar, você pode fazer o
        <a href="/mapa/">diagnóstico gratuito do casal</a>, que mostra a distância entre o seu parceiro ideal e o real.
      </p>
      <p>
        Atendo casais online, em português e inglês, com experiência em casais interculturais.
        <em>Online couples therapy in Portuguese and English.</em>
      </p>
      <p><em>Referências: Santos, F. M. S. (2019). Amor romântico, ideais e satisfação nos relacionamentos amorosos.
        Dissertação de mestrado, Universidade Federal da Bahia. Eastwick, P. W. et al. (2025), discutido no Capítulo 2 do livro Mapa Afetivo.</em></p>
    `,
  },
  {
    id: "pesquisa-192-pessoas-intimidade-compromisso",
    title: "Pesquisei 192 pessoas em relacionamentos: o que explicou a satisfação",
    excerpt:
      "Na minha pesquisa de mestrado, a distância entre o parceiro ideal e o real reduziu a satisfação, e intimidade e compromisso explicaram a saúde da relação.",
    date: "07 de novembro de 2026",
    author: "Felipe Santos",
    image: "/blog/pesquisa-192-pessoas.jpg",
    content: `
      <h2>O que foi medido</h2>
      <p>
        Na minha pesquisa de mestrado em Psicologia Social na UFBA, 192 pessoas em relacionamentos de pelo menos
        um ano responderam a questionários sobre quatro temas: amor, ideais de parceiro, sexismo e satisfação com a relação.
        Para medir o amor, usei os três componentes descritos por Robert Sternberg: intimidade, paixão e compromisso.
      </p>
      <h2>Resultado 1: a distância entre o parceiro ideal e o parceiro real</h2>
      <p>
        Cada participante descreveu o parceiro ideal e o parceiro com quem estava. Quanto maior a distância entre os dois,
        menor a satisfação com a relação.
      </p>
      <p>
        Esse resultado tem uma implicação prática. Quando o parceiro faz algo diferente do esperado, a comparação com o
        ideal tende a ser registrada como defeito do parceiro. Um exemplo: a pessoa espera que o parceiro planeje surpresas
        e ele demonstra cuidado resolvendo problemas da casa. Se a comparação é sempre com o ideal, o cuidado que existe
        deixa de ser notado.
      </p>
      <h2>Resultado 2: intimidade e compromisso</h2>
      <p>
        Entre os três componentes do amor, intimidade e compromisso apareceram como os mecanismos que explicam a saúde
        da relação. A paixão não ocupou esse papel.
      </p>
      <p>
        Isso combina com o que outros estudos mostram sobre relações longas: a paixão costuma diminuir primeiro, enquanto
        intimidade e compromisso podem continuar crescendo por décadas. Uma queda do desejo do início, sozinha, não indica
        que a relação vai mal.
      </p>
      <h2>O que acompanhar na sua relação</h2>
      <ul>
        <li><strong>Intimidade:</strong> vocês ainda contam um ao outro o que acontece no dia, inclusive o que deu errado?</li>
        <li><strong>Compromisso:</strong> vocês mantêm os planos que fizeram juntos e falam sobre os próximos?</li>
        <li><strong>Ideal e real:</strong> a última crítica que você fez ao parceiro foi sobre algo que ele fez ou sobre algo que ele não é?</li>
      </ul>
      <p>
        Se a resposta às duas primeiras perguntas é não há vários meses, esse é um critério para considerar terapia de casal,
        mesmo sem brigas frequentes.
      </p>
      <h2>Para ir além</h2>
      <p>
        O livro <a href="/livro/">Mapa Afetivo</a> apresenta esses resultados no Capítulo 4, junto com os maiores estudos
        publicados sobre o tema entre 2020 e 2025, e traz um exercício escrito para o casal. Antes de comprar, você pode
        fazer o <a href="/mapa/">diagnóstico gratuito do casal</a>.
      </p>
      <p>
        Atendo casais online, em português e inglês, com experiência em casais interculturais.
      </p>
      <p><em>Referência: Santos, F. M. S. (2019). Amor romântico, ideais e satisfação nos relacionamentos amorosos.
        Dissertação de mestrado, Universidade Federal da Bahia.</em></p>
    `,
  },
  {
    id: "terapia-casal-online-ibct",
    title: "Terapia de Casal Online: Por que a IBCT é a abordagem mais afetiva?",
    excerpt:
      "Entenda como a IBCT trabalha aceitação e mudança para transformar brigas repetidas em conversas que aproximam.",
    date: "01 de outubro de 2025",
    author: "Felipe Santos",
    image: "/blog-1.jpg",
    content: `
      <h2>O que é IBCT?</h2>
      <p>
        A Terapia Comportamental Integrada para Casais (IBCT, na sigla em inglês) é um modelo de terapia de casal
        que combina intervenções focadas em mudança de comportamento com um trabalho profundo de aceitação,
        validação mútua e flexibilização emocional. Em vez de tentar "consertar" o outro, o casal passa a olhar
        para o padrão que os aprisiona e a construir novas formas de se relacionar com esse padrão.
      </p>
      <p>
        O foco não é identificar quem está certo ou errado, mas compreender como cada parceiro responde à dor,
        à frustração e ao medo de perder o vínculo, e como essas respostas acabam alimentando ciclos de afastamento,
        crítica ou defesa. A partir daí, a terapia ajuda o casal a encontrar maneiras mais cuidadosas e comprometidas
        de lidar com os mesmos temas difíceis.
      </p>
      <h2>Por que o formato online funciona bem?</h2>
      <p>
        A IBCT se adapta muito bem ao formato online porque o elemento central é a conversa guiada entre o casal,
        com intervenções específicas do terapeuta. Recursos como quadro compartilhado, exercícios enviados por escrito
        e acompanhamento entre sessões ajudam a manter o processo vivo, mesmo quando cada um está em uma cidade ou país diferentes.
      </p>
      <ul>
        <li>Facilita o acesso de casais que moram em lugares diferentes.</li>
        <li>Reduz o tempo de deslocamento e aumenta a regularidade das sessões.</li>
        <li>Permite maior continuidade mesmo em viagens ou períodos de rotina intensa.</li>
      </ul>
      <h2>Um exemplo de situação trabalhada em sessão</h2>
      <p>
        Imagine um casal em que uma pessoa se sente constantemente sozinha nas decisões do dia a dia,
        enquanto a outra se sente criticada em qualquer tentativa de participação. Em IBCT, em vez de
        focar apenas em "como dividir melhor as tarefas", exploramos a história de cada um com responsabilidade,
        cobrança e cuidado, para que o casal possa reconhecer a vulnerabilidade por trás do ataque ou da fuga.
      </p>
      <p>
        Quando essa dor é nomeada e acolhida na relação, abre-se espaço para negociações mais honestas,
        combinados realistas e expressões de afeto que antes estavam bloqueadas pela defensividade.
      </p>
      <h2>Quando considerar buscar IBCT online</h2>
      <ul>
        <li>Quando as conversas importantes terminam sempre em briga ou silêncio tenso.</li>
        <li>Quando o casal sente que está vivendo "no automático", mais como sócios do que como parceiros.</li>
        <li>Quando houve um evento que abalou a confiança (como uma traição ou segredo relevante).</li>
        <li>Quando vocês querem prevenir o desgaste e fortalecer o compromisso antes que a relação chegue ao limite.</li>
      </ul>
      <h2>O que você pode esperar do processo</h2>
      <p>
        Ao longo das sessões, o casal aprende a reconhecer o ciclo em que está preso, a falar de forma mais clara
        sobre o que sente e precisa e a escolher, juntos, respostas mais alinhadas com os valores que desejam
        cultivar na relação. Não se trata de prometer um relacionamento sem conflitos, e sim de construir um vínculo
        mais honesto, flexível e cuidadoso com a vida a dois.
      </p>
    `,
  },
  {
    id: "ansiedade-autoestima-terapia-act",
    title: "Ansiedade e autoestima: como a ACT ajuda a viver com o que importa",
    excerpt:
      "Quando pensamentos invasivos e dúvidas sobre si mesmo atrapalham a relação, ACT pode ajudar a reorganizar escolhas.",
    date: "15 de setembro de 2025",
    author: "Felipe Santos",
    image: "/blog-2.jpg",
    content: `
      <h2>Quando a ansiedade começa a comandar a vida</h2>
      <p>
        A ansiedade, em si, não é um defeito. Ela é um sistema de proteção que nos ajuda a perceber riscos e a nos preparar
        para o que é importante. O problema surge quando esse sistema fica hiperativo: pensamentos catastróficos,
        antecipações negativas e autocrítica constante passam a ocupar tanto espaço que a pessoa deixa de viver
        de acordo com o que valoriza, apenas tentando evitar desconforto.
      </p>
      <p>
        Com o tempo, isso também afeta a autoestima. Em vez de se ver como alguém que enfrenta situações difíceis,
        a pessoa passa a se enxergar como fraca, incapaz ou "complicada demais", o que alimenta ainda mais o ciclo de ansiedade.
      </p>
      <h2>Como a ACT enxerga a autoestima</h2>
      <p>
        Na Terapia de Aceitação e Compromisso (ACT), autoestima não é pensada como um "sentir-se bem consigo mesmo o tempo todo",
        mas como a forma como nos relacionamos com nossos próprios pensamentos, emoções e histórias. Ter autoestima saudável,
        nessa perspectiva, é ser capaz de reconhecer a autocrítica sem precisar obedecê-la cegamente, escolhendo ações alinhadas
        com os valores pessoais, mesmo na presença de insegurança.
      </p>
      <h2>Seis processos centrais da ACT</h2>
      <p>
        A ACT trabalha com seis processos interligados: aceitação, desfusão de pensamentos, contato com o momento presente,
        perspectiva de self, valores e ação comprometida. Juntos, eles ajudam a pessoa a construir um espaço interno maior,
        no qual é possível sentir medo e, ainda assim, dar passos concretos na direção de uma vida significativa.
      </p>
      <ul>
        <li><strong>Aceitação:</strong> abrir espaço para emoções difíceis, em vez de gastar toda a energia lutando contra elas.</li>
        <li><strong>Desfusão:</strong> perceber pensamentos como eventos mentais, e não como verdades absolutas.</li>
        <li><strong>Valores:</strong> clarear o tipo de pessoa que se deseja ser nas diferentes áreas da vida.</li>
        <li><strong>Ação comprometida:</strong> transformar esses valores em comportamentos observáveis no cotidiano.</li>
      </ul>
      <h2>Pequenos exercícios para começar</h2>
      <p>
        Um exercício clássico é o de observar, por alguns minutos, os pensamentos ansiosos como se fossem manchetes de jornal,
        aparecendo e passando, enquanto você leva a atenção para a respiração ou para uma atividade concreta.
        Não se trata de "esvaziar a mente", mas de perceber que você é maior do que aquilo que pensa.
      </p>
      <p>
        Outro passo importante é escrever, com calma, três valores que gostaria de honrar nos próximos meses
        (por exemplo: cuidado, coragem, honestidade) e perguntar-se, ao final do dia: "Que pequenas ações de hoje
        estiveram a serviço desses valores?".
      </p>
      <h2>Quando buscar ajuda profissional</h2>
      <p>
        Se a ansiedade tem limitado de forma consistente sua vida social, familiar ou profissional, pode ser o momento
        de procurar acompanhamento psicoterapêutico. A ACT oferece um caminho para reconstruir a relação consigo mesmo
        com mais gentileza e direção, sem prometer uma vida sem medo, mas uma vida em que o medo deixa de ser o centro
        de todas as decisões.
      </p>
    `,
  },
  {
    id: "relacionamentos-espelhos-amor-consciente",
    title: "Nem tudo que te incomoda no seu parceiro é um problema a ser resolvido",
    excerpt:
      "Diferenças inevitáveis fazem parte de qualquer relação. O desafio é aprender a conviver com elas sem perder o cuidado.",
    date: "20 de agosto de 2025",
    author: "Felipe Santos",
    image: "/blog-3.jpg",
    content: `
      <h2>O espelho que mais evitamos</h2>
      <p>
        Poucas coisas revelam tanto sobre nós quanto a forma como nos relacionamos. Em um relacionamento amoroso,
        não aparecem apenas afeto e companheirismo, mas também medos antigos, expectativas silenciosas,
        crenças sobre valor próprio e modelos de amor herdados da família e da cultura.
      </p>
      <p>
        Quando esse espelho mostra algo que preferiríamos não ver – ciúme, controle, fuga, dificuldade de pedir ajuda –
        é comum culpar o parceiro ou a parceira, como se o problema estivesse apenas "no outro". Um passo importante
        em direção ao amor consciente é reconhecer que a relação mostra, mas não cria sozinha, muitos dos nossos dilemas.
      </p>
      <h2>Padrões que se repetem</h2>
      <p>
        Talvez você perceba que sempre assume o papel de cuidador exausto, ou de pessoa que evita conflitos a qualquer custo,
        ou ainda de alguém que exige provas constantes de amor. Esses papéis, muitas vezes, fazem sentido à luz da história
        de cada um, mas podem se tornar apertados demais quando são repetidos automaticamente em todas as relações.
      </p>
      <p>
        Enxergar o relacionamento como espelho não significa aceitar qualquer coisa, e sim perguntar:
        "O que esse vínculo está me mostrando sobre a forma como eu me vejo e me trato?".
      </p>
      <h2>Transformando o espelho em aliado</h2>
      <p>
        Quando o casal começa a falar sobre o que sente sem apontar culpados, abre-se espaço para uma investigação conjunta:
        que histórias estão em jogo aqui? Em que momentos nos afastamos de quem queremos ser um para o outro?
      </p>
      <ul>
        <li>Nomear o que dói, sem transformar o outro em inimigo.</li>
        <li>Reconhecer as repetições que nos fazem sofrer.</li>
        <li>Escolher, juntos, pequenos gestos diários que expressem o tipo de relação que desejamos construir.</li>
      </ul>
      <h2>Amor consciente como caminho, não como estado perfeito</h2>
      <p>
        Amor consciente não é um estado estável de plena harmonia, mas um processo em que o casal se dispõe a olhar
        para o espelho com honestidade e humildade. Em vez de buscar uma relação "sem conflitos", busca-se um vínculo
        em que os conflitos possam ser atravessados com respeito, curiosidade e responsabilidade compartilhada.
      </p>
      <p>
        Nessa perspectiva, cada crise deixa de ser apenas um sinal de fracasso e passa a ser também uma oportunidade
        de reorganizar prioridades, revisar acordos e reafirmar, na prática, o compromisso de cuidar um do outro
        sem abrir mão da verdade.
      </p>
    `,
  },
  {
    id: "quando-procurar-terapia-de-casal",
    title: "Quando procurar terapia de casal: antes, durante ou depois da crise?",
    excerpt:
      "Sinais de que está na hora de pedir ajuda, mitos comuns sobre terapia de casal e como se preparar para o primeiro encontro.",
    date: "10 de julho de 2025",
    author: "Felipe Santos",
    image: "/blog-1.jpg",
    content: `
      <h2>A ideia de que terapia de casal é "último recurso"</h2>
      <p>
        Muitas pessoas procuram terapia de casal apenas quando a relação já está à beira do rompimento.
        Embora seja possível fazer um bom trabalho mesmo em momentos de crise aguda, essa visão de "último recurso"
        impede casais de buscarem ajuda em fases anteriores, quando ainda há mais espaço para curiosidade,
        disponibilidade mútua e construção preventiva.
      </p>
      <h2>Momentos em que a terapia pode ajudar</h2>
      <p>
        A terapia de casal pode ser útil em diferentes fases do relacionamento. Em períodos mais tranquilos,
        ela atua como espaço de alinhamento, revisão de acordos e aprofundamento da intimidade. Em contextos de tensão,
        ajuda a desacelerar o conflito, organizar a conversa e construir respostas menos impulsivas à dor de cada um.
      </p>
      <ul>
        <li>
          <strong>Antes da crise:</strong> quando o casal percebe pequenos sinais de afastamento, repetição de conflitos
          em torno dos mesmos temas ou dificuldade de conversar sobre assuntos importantes.
        </li>
        <li>
          <strong>Durante a crise:</strong> quando as discussões se tornam frequentes, há sensação de injustiça permanente
          ou ameaça concreta de separação.
        </li>
        <li>
          <strong>Depois da crise:</strong> quando o casal decidiu continuar junto, mas ainda carrega mágoas,
          inseguranças e dúvidas sobre como reconstruir a confiança.
        </li>
      </ul>
      <h2>Sinais de que pode ser a hora de pedir ajuda</h2>
      <ul>
        <li>Vocês evitam determinados assuntos por medo de brigar.</li>
        <li>As conversas importantes terminam em silêncio hostil ou em explosões de raiva.</li>
        <li>Um dos dois sente que está sempre cedendo para manter a paz.</li>
        <li>Há sensação de solidão, mesmo estando na mesma casa.</li>
        <li>Um evento específico abalou a confiança, e o tema volta o tempo todo, sem resolução.</li>
      </ul>
      <h2>Como se preparar para o primeiro encontro</h2>
      <p>
        Antes da primeira sessão, pode ser útil que cada um reflita, em particular, sobre três perguntas:
        "O que ainda me faz querer investir nesta relação?", "Que tipo de parceiro(a) eu desejo ser?"
        e "Que mudanças estou disposto(a) a tentar, na prática?". Essas reflexões não são promessas prontas,
        mas pontos de partida para uma conversa mais honesta e menos defensiva.
      </p>
      <p>
        A terapia de casal não substitui as escolhas do casal, mas oferece um espaço estruturado para que essas escolhas
        sejam feitas com mais clareza, responsabilidade e cuidado com a história que vocês estão escrevendo juntos.
      </p>
    `,
  },
];

export const getBlogPost = (id: string): BlogPost | undefined =>
  blogPosts.find((post) => post.id === id);
