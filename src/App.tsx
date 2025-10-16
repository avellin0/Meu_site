import './App.css'
import dashboard from "./assets/dashboard.png"
import roupa from "./assets/loja-de-roupa.png"
import extude from "./assets/extude.png"
import library from "./assets/Library.png"
import salao from "./assets/salao.png"
import chat from "./assets/chat.png"

function App() {

  const HandleDonwload = () => {
    const a = document.createElement("a")
    a.href = "/curriculo/curriculo_novo.pdf"
    a.download = "Curriculo_DaviAvelino.pdf"
    a.click();
  }

  const redirect = (url: string) => {
    const a = document.createElement("a")
    a.href = `https://${url}/`
    a.click();
  }


  return (
    <div id='app_scope'>
      <header><h1>Davi Avelino</h1></header>

      <div id='introduction'>
        <div id='main_left_content'>
          <h2>Olá,eu sou o Davi</h2>
          <h2>Desenvolvedor Back-End</h2>
          <p>Na area de desenvolvimente de
            software à mais de 3 anos criando APIs e soluções que transformam
            ideias em ferramentas reais -
            usando Nodejs, Typescript, JavaScript e Python</p>
          <div id='main_buttons'>
            <button className='button' id='ver_projetos'>Ver Projetos</button>
            <button className='button' onClick={() => HandleDonwload()}>Baixar Curriculo</button>
          </div>
        </div>

        <div id='main_right_content'>
          <div id='profile_image'>
            <img src={dashboard} alt="" id='profile_img' />
          </div>

        </div>
      </div>

      <div id='projects'>
        <h1>Projetos</h1>
        <div id='projects_content'>

          <div className='project_column'>
             <div className='project_card'>

              <div className='project_image'>
                <img src={library} alt="" className='project_img' />
              </div>

              <div className='project_info'>
                <h2>Library</h2>
                <p>Biblioteca Virtual com Centenas de livros disponiveis + Leitor e Conversor Epub</p>
                <p className='project_technologies'>Nodejs, Express, MongoDB, Mongoose, TypeScript, JavaScript</p>
              </div>

              <div className='project_buttons'>
                <button className='button_project_button' onClick={() => redirect("github.com/avellin0/Library")}>Ver Código</button>
                <button className='button_project_button_demo' onClick={() => redirect("library-iota-silk.vercel.app/")}>Acessar Demo</button>
              </div>

            </div>

            <div className='project_card'>

              <div className='project_image'>
                <img src={salao} alt="" className='project_img' />
              </div>

              <div className='project_info'>
                <h2>Fashion Place</h2>
                <p>Loja virtual de roupas</p>
                <p className='project_technologies'>Nodejs, Express, MongoDB, Mongoose, TypeScript, JavaScript</p>
              </div>

              <div className='project_buttons'>
                <button className='button_project_button'>Ver Código</button>
                <button className='button_project_button_demo'>Acessar Demo</button>
              </div>

            </div>
          </div>

          <div className='project_column'>
            <div className='project_card'>

              <div className='project_image'>
                <img src={extude} alt="" className='project_img' />
              </div>

              <div className='project_info'>
                <h2>Extude</h2>
                <p>Um conjuto se ferramentas que permite usuarios estudarem qualquer assunto</p>
                <p className='project_technologies'>Nodejs, Typescript, PostgresSql, Prisma, React, Redis [...]</p>
              </div>

              <div className='project_buttons'>
                <button className='button_project_button' onClick={() => redirect("github.com/avellin0/extude/tree/main/src")}>Ver Código</button>
                <button className='button_project_button_demo' onClick={() => redirect("extude.vercel.app/")}>Acessar Demo</button>
              </div>

            </div>

            <div className='project_card'>

              <div className='project_image'>
                <img src={roupa} alt="" className='project_img' />
              </div>

              <div className='project_info'>
                <h2>Fashion Place</h2>
                <p>Loja virtual de roupas</p>
                <p className='project_technologies'>Nodejs, Express, MongoDB, Mongoose, TypeScript, JavaScript</p>
              </div>

              <div className='project_buttons'>
                <button className='button_project_button'>Ver Código</button>
                <button className='button_project_button_demo'>Acessar Demo</button>
              </div>

            </div>
          </div>

          <div className='project_column'>

            <div className='project_card'>
              <div className='project_image'>
                <img src={chat} alt="" className='project_img' />
              </div>

              <div className='project_info'>
                <h2>FalaDay</h2>
                <p>Um chat que permite a comunicação em tempo real entre vários usuários conectados.</p>
                <p className='project_technologies'>Nodejs, TypeScript, Socket.io, Redis</p>
              </div>

              <div className='project_buttons'>
                <button className='button_project_button' onClick={() => redirect("github.com/avellin0/chat-service")}>Ver Código</button>
                <button className='button_project_button_demo' onClick={() => redirect("chat-service-hy6z.vercel.app/")}>Acessar Demo</button>
              </div>

            </div>
          

          </div>
        </div>
      </div>

      <div id='about'>
        <div id='about-me'>
          <h1>Sobre Mim</h1>
          <p>Minha história com a programação começou cedo — por volta dos 13 anos — quando descobri o Python e percebi que linhas de código podiam dar vida a ideias.
            Naquela época, eu não entendia muito bem o que fazia, mas algo naquela lógica me despertava curiosidade.
          </p>
          <p>Alguns anos depois, entre idas e vindas, me aproximei de JavaScript e React, mergulhando no universo da web e entendendo o prazer de construir algo do zero. Também tive uma fase em que explorei CyberSecurity,
            o que me ensinou sobre sistemas, redes e segurança — e principalmente sobre como a tecnologia é profunda.
          </p>
          <p>
            Aos 16, enquanto trabalhava em um bar e terminava o ensino médio, percebi que queria algo diferente. Eu já estudava programação por amor, mas naquele momento entendi que queria viver disso.
            Saí do emprego e decidi apostar totalmente naquilo que me movia: criar soluções reais e transformar ideias em código.
          </p>
          <p>
            Hoje, com foco em Node.js, TypeScript, React e PostgreSQL, desenvolvo aplicações completas, sempre buscando unir funcionalidade, clareza e propósito. Meu projeto mais marcante é o Extude — um ambiente de estudo digital que reúne ferramentas para estudantes de todas as áreas, como to-do list, chat, biblioteca e player de vídeo.
          </p>
          <p>
            Mais do que programar, eu gosto de construir experiências.
            Cada projeto é uma forma de crescer, aprender e deixar algo útil para o mundo — e essa é a linha que guia meu caminho como desenvolvedor.
          </p>
        </div>

        <div id='about-journey'>
          {/* <div id='about-journey-timeline'>
            <div className='checkpoint' />
            <div className='line' />
            <div className='checkpoint' />
            <div className='line' />
            <div className='checkpoint' />
            <div className='line' />
            <div className='checkpoint' />
           
          </div> */}

          <div id='about-journey-exp-scope'>

            <div className="about-journey-exp">
              <h2>2025 – Consolidação como desenvolvedor</h2>
              <ul>
                <li>Hoje trabalho principalmente com Node.js, TypeScript, React e PostgreSQL.</li>
                <li>Tenho maior afinidade com o Back-End, mas também gosto de criar layouts e experiências visuais no Front-End</li>
                <li>O projeto mais marcante que criei até agora foi o Extude — um ambiente de estudo completo que reúne várias ferramentas voltadas a estudantes:
                  to-do list, timer, biblioteca, chat, player de vídeo e muito mais
                </li>
                <li>Usei nele Python + TypeScript + Node.js, reunindo praticamente tudo o que aprendi até hoje.</li>
                <li>O Extude representa meu crescimento como desenvolvedor e meu desejo de criar soluções reais e úteis</li>
              </ul>
            </div>

            <div className="about-journey-exp">
              <h2>2023 – O ponto de virada</h2>
              <ul>
                <li>Aos 16 anos, comecei a trabalhar em um bar e permaneci lá por cerca de um ano.</li>
                <li>No 3º ano do ensino médio, percebi que queria seguir um caminho diferente, algo que me inspirasse.</li>
                <li>Já estudava programação por amor, mas foi nesse momento que decidi me tornar desenvolvedor de software.</li>
                <li>Saí do emprego e passei a estudar com foco total, planejando viver de tecnologia e construir meus próprios projetos.</li>
              </ul>
            </div>

            <div className="about-journey-exp">
              <h2>2022 - Retorno com JavaScript e React</h2>
              <ul>
                <li>Voltei a estudar com 15 anos, focando em JavaScript, React e React Native.</li>
                <li>Foi nesse período que descobri o prazer de criar interfaces e entender a lógica por trás dos apps.</li>
                <li>Explorei segurança cibernética, aprendendo noções sobre terminal, redes (TCP/IP) e conceitos de proteção de dados.</li>
                <li>Mesmo sem aprofundar, esse período refinou meu entendimento técnico e minha curiosidade por sistemas.</li>
              </ul>
            </div>

            <div className="about-journey-exp">
              <h2>2020 - Primeiro contato com programação</h2>
              <ul>
                <li>Comecei a aprender Python por conta própria, com cerca de 13 anos.</li>
                <li>Tinha curiosidade sobre como programas funcionavam e gostava de explorar coisas novas.</li>
                <li>Esse foi meu primeiro passo no mundo da tecnologia.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <footer>
        <h1>Vamos conversar ?</h1>
        <p>Estou aberto a oportunidade como desenvolvedor:<br/> Back-end, Front-End e Full-Stack & Freelancer</p>
        <div id='footer_buttons'>
          <button className='button_footer' onClick={() => redirect("outlook.live.com/mail/0/")}>Email</button>
          <button className='button_footer' onClick={() => redirect("www.linkedin.com/in/avellin0/")}>Linkedin</button>
          <button className='button_footer' onClick={() => redirect("github.com/avellin0")}>Github</button>

        </div>
      </footer>
    </div >
  )
}

export default App
