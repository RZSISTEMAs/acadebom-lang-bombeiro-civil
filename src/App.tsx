import { useEffect, useState } from 'react';

const whatsappNumber = '5516991817205';
const whatsappMessage =
  'Olá, ACADEBOM! Quero garantir uma das 20 vagas promocionais do curso de Bombeiro Civil por R$ 899 para a nova turma de 2027.';
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
const officialLogoUrl = 'https://i.imgur.com/RIypr0F.png';
const heroImageUrl =
  'https://media.githubusercontent.com/media/RZSISTEMAs/acadebom-lang-bombeiro-civil/main/public/assets/acadebom-bombeiros-hero.webp';

type IconName =
  | 'arrow'
  | 'badge'
  | 'book'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'fire'
  | 'helmet'
  | 'location'
  | 'moon'
  | 'phone'
  | 'shield'
  | 'sun'
  | 'users';

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    badge: <><path d="M12 2 9.5 5 5.6 4.5 5 8.4 2 11l3 2.6.6 3.9 3.9-.5 2.5 3 2.5-3 3.9.5.6-3.9 3-2.6-3-2.6-.6-3.9-3.9.5Z" /><path d="m9 12 2 2 4-4" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    fire: <path d="M12 22c4.4 0 8-3.3 8-7.8 0-3.1-1.7-5.5-3.7-7.5.1 2.1-1.1 3.9-2.5 4.5.1-3.6-2-6.8-5.1-9.2.2 4.7-4.7 6.5-4.7 12.2C4 18.7 7.6 22 12 22Zm0-2.5c-1.8 0-3.2-1.3-3.2-3 0-1.5 1-2.5 2-3.4 0 1.2.7 2 1.5 2.4 0-1.7.8-3.2 1.9-4.3.2 2 1.1 3.1 1.1 5.2 0 1.8-1.5 3.1-3.3 3.1Z" />,
    helmet: <><path d="M4 13a8 8 0 0 1 16 0" /><path d="M3 13h18v4H3z" /><path d="M12 5v8" /></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const modules = [
  { number: '01', title: 'Prevenção e combate a incêndios', text: 'Classes de incêndio, agentes extintores, equipamentos e táticas de combate seguro.' },
  { number: '02', title: 'Primeiros socorros', text: 'Avaliação da vítima, suporte básico de vida e atendimento inicial em emergências.' },
  { number: '03', title: 'Abandono de área', text: 'Rotas de fuga, ponto de encontro, comunicação e condução organizada de pessoas.' },
  { number: '04', title: 'Análise e gestão de riscos', text: 'Identificação de perigos, inspeções preventivas e atuação em cenários críticos.' },
  { number: '05', title: 'Produtos perigosos', text: 'Reconhecimento, isolamento de área e primeiros procedimentos em ocorrências.' },
  { number: '06', title: 'Prática operacional', text: 'Treinamentos simulados para transformar conhecimento técnico em prontidão.' },
];

const faqs = [
  ['Preciso ter experiência anterior?', 'Não. A formação é indicada para quem deseja iniciar na área e também para profissionais que buscam ampliar sua preparação para emergências. Os requisitos de matrícula são confirmados pela equipe no atendimento.'],
  ['O curso é presencial?', 'A formação tem atividades presenciais e práticas. Você pode escolher entre Sertãozinho e Ribeirão Preto, conforme a disponibilidade da nova turma.'],
  ['Qual a diferença entre brigadista e bombeiro civil?', 'O brigadista atua de forma preventiva e inicial dentro da organização em que trabalha. O bombeiro civil possui formação profissional mais ampla para prevenção, inspeção e resposta a emergências, conforme a legislação e as normas aplicáveis.'],
  ['O valor de R$ 899 vale para todos?', 'A condição é exclusiva para as 20 primeiras pessoas que entrarem em contato pelo WhatsApp e confirmarem a elegibilidade e a matrícula com a equipe ACADEBOM.'],
  ['Quando começa a turma?', 'A campanha é para a nova turma de 2027, com inscrições e processo de entrada imediatos. Datas, horários e disponibilidade por cidade são confirmados no WhatsApp.'],
];

function App() {
  const [dark, setDark] = useState(() => {
    const savedTheme = window.localStorage.getItem('acadebom-theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    window.localStorage.setItem('acadebom-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#conteudo-principal">Ir para o conteúdo principal</a>
      <div className="top-strip">
        <span><Icon name="fire" size={15} /> Condição exclusiva para a nova turma 2027</span>
        <span className="top-strip-detail">Somente 20 vagas promocionais</span>
      </div>

      <header className="navbar">
        <a href="#inicio" className="brand" aria-label="ACADEBOM - início">
          <img className="brand-logo" src={officialLogoUrl} alt="" width="512" height="512" />
          <span><strong>ACADEBOM</strong><small>FORMAÇÃO PROFISSIONAL</small></span>
        </a>
        <nav id="main-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Navegação principal">
          <a href="#curso" onClick={closeMenu}>O curso</a>
          <a href="#formacao" onClick={closeMenu}>Formação</a>
          <a href="#unidades" onClick={closeMenu}>Unidades</a>
          <a href="#duvidas" onClick={closeMenu}>Dúvidas</a>
        </nav>
        <div className="nav-actions">
          <button type="button" className="theme-button" onClick={() => setDark(!dark)} aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}>
            <Icon name={dark ? 'sun' : 'moon'} size={18} />
          </button>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button button-small">
            Falar com a equipe <Icon name="arrow" size={17} />
          </a>
          <button type="button" className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="main-navigation">
            <span /><span />
          </button>
        </div>
      </header>

      <main id="conteudo-principal">
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Sua nova profissão começa aqui</div>
            <h1>Torne-se <em>Bombeiro Civil.</em></h1>
            <div className="hero-location-title"><Icon name="location" size={18} /> Sertãozinho <i>ou</i> Ribeirão Preto</div>
            <p className="hero-lead">Formação em <strong>Bombeiro Civil</strong> com prática, técnica e a confiança para agir quando cada segundo importa.</p>
            <div className="offer-card">
              <div>
                <span className="offer-label">VALOR PROMOCIONAL</span>
                <div className="price"><small>R$</small> 899</div>
                <span className="offer-note">Condição especial para as 20 primeiras pessoas</span>
              </div>
              <div className="offer-divider" />
              <div className="offer-meta">
                <span><Icon name="location" size={17} /> Sertãozinho ou Ribeirão Preto</span>
                <span><Icon name="clock" size={17} /> Inscrições com início imediato</span>
              </div>
            </div>
            <div className="hero-actions">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button button-primary">
                Quero garantir minha vaga <Icon name="arrow" />
              </a>
              <a href="#curso" className="text-link">Conheça a formação <Icon name="chevron" size={17} /></a>
            </div>
            <p className="microcopy"><Icon name="shield" size={15} /> Atendimento direto e sem compromisso pelo WhatsApp</p>
          </div>
          <div className="hero-visual">
            <img className="hero-photo" src={heroImageUrl} alt="Equipe de bombeiros civis em ambiente de treinamento" width="1024" height="1280" fetchPriority="high" decoding="async" />
            <div className="image-vignette" />
            <div className="hero-emblem">
              <img src={officialLogoUrl} alt="Logo oficial ACADEBOM CFBC" width="512" height="512" />
              <span>Centro de Formação<br />Tático Avançado</span>
            </div>
            <div className="availability-card">
              <span className="pulse-dot" />
              <div><small>CAMPANHA ATIVA</small><strong>20 vagas com valor bônus</strong></div>
            </div>
            <div className="hero-number" aria-hidden="true">20</div>
          </div>
        </section>

        <section className="trust-bar" aria-label="Destaques da formação">
          <div><Icon name="book" /><span><strong>Formação completa</strong><small>Teoria que prepara</small></span></div>
          <div><Icon name="helmet" /><span><strong>Vivência prática</strong><small>Treino que transforma</small></span></div>
          <div><Icon name="badge" /><span><strong>Foco profissional</strong><small>Pronto para novos desafios</small></span></div>
          <div><Icon name="location" /><span><strong>2 unidades</strong><small>Na região de Ribeirão Preto</small></span></div>
        </section>

        <section className="section intro-section" id="curso">
          <div className="section-heading">
            <div className="eyebrow"><span /> Uma carreira com propósito</div>
            <h2>Não é apenas combater incêndios. É estar pronto.</h2>
          </div>
          <div className="intro-copy">
            <p>O Bombeiro Civil atua na <strong>prevenção de riscos</strong>, proteção de pessoas e patrimônio e primeira resposta a emergências em empresas, eventos, indústrias, condomínios e outros ambientes.</p>
            <p>Na ACADEBOM, você desenvolve visão preventiva, preparo técnico e postura profissional para tomar decisões com segurança em situações reais.</p>
          </div>
        </section>

        <section className="section role-grid">
          <article className="role-card role-card-featured">
            <span className="card-icon"><Icon name="helmet" size={28} /></span>
            <span className="role-kicker">FORMAÇÃO PROFISSIONAL</span>
            <h3>Bombeiro Civil</h3>
            <p>Profissional capacitado para atuar continuamente na prevenção, inspeção de equipamentos, elaboração de procedimentos e resposta a emergências.</p>
            <ul>
              <li><Icon name="check" size={16} /> Atuação preventiva e operacional</li>
              <li><Icon name="check" size={16} /> Primeira resposta em emergências</li>
              <li><Icon name="check" size={16} /> Proteção de vidas e patrimônio</li>
            </ul>
          </article>
          <article className="role-card">
            <span className="card-icon"><Icon name="shield" size={28} /></span>
            <span className="role-kicker">PREPARAÇÃO INTERNA</span>
            <h3>Brigadista</h3>
            <p>Colaborador treinado para prevenção, abandono de área, combate inicial e primeiros socorros no local onde exerce sua função principal.</p>
            <ul>
              <li><Icon name="check" size={16} /> Identificação de riscos</li>
              <li><Icon name="check" size={16} /> Orientação em evacuações</li>
              <li><Icon name="check" size={16} /> Combate ao princípio de incêndio</li>
            </ul>
          </article>
          <aside className="role-note">
            <span>ENTENDA A DIFERENÇA</span>
            <p>O brigadista é essencial na resposta inicial. O <strong>Bombeiro Civil</strong> transforma a emergência em profissão.</p>
          </aside>
        </section>

        <section className="curriculum" id="formacao">
          <div className="section curriculum-inner">
            <div className="curriculum-heading">
              <div className="eyebrow light"><span /> Conteúdo da formação</div>
              <h2>Conhecimento que vira ação.</h2>
              <p>Uma jornada construída para desenvolver raciocínio, segurança e capacidade de resposta.</p>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button button-outline">Receber informações <Icon name="arrow" size={18} /></a>
            </div>
            <div className="module-list">
              {modules.map((module) => (
                <article className="module-item" key={module.number}>
                  <span>{module.number}</span>
                  <div><h3>{module.title}</h3><p>{module.text}</p></div>
                  <Icon name="chevron" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section locations" id="unidades">
          <div className="locations-copy">
            <div className="eyebrow"><span /> Perto de você</div>
            <h2>Escolha onde começar sua transformação.</h2>
            <p>Duas opções na região para você fazer sua formação presencial com a estrutura e o acompanhamento da ACADEBOM.</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button button-primary">Consultar turmas <Icon name="arrow" /></a>
          </div>
          <div className="location-cards">
            <article>
              <div className="city-index">01</div>
              <span className="card-icon"><Icon name="location" /></span>
              <div><small>UNIDADE</small><h3>Sertãozinho</h3><p>Formação presencial • SP</p></div>
            </article>
            <article>
              <div className="city-index">02</div>
              <span className="card-icon"><Icon name="location" /></span>
              <div><small>UNIDADE</small><h3>Ribeirão Preto</h3><p>Formação presencial • SP</p></div>
            </article>
          </div>
        </section>

        <section className="section journey">
          <div className="section-heading centered">
            <div className="eyebrow"><span /> O próximo passo é simples</div>
            <h2>Sua nova jornada começa agora.</h2>
          </div>
          <div className="steps">
            <article><span>1</span><Icon name="phone" /><h3>Chame no WhatsApp</h3><p>Fale diretamente com a equipe ACADEBOM.</p></article>
            <article><span>2</span><Icon name="location" /><h3>Escolha a unidade</h3><p>Sertãozinho ou Ribeirão Preto.</p></article>
            <article><span>3</span><Icon name="badge" /><h3>Garanta sua condição</h3><p>Confirme uma das 20 vagas por R$ 899.</p></article>
            <article><span>4</span><Icon name="fire" /><h3>Comece sua formação</h3><p>Prepare-se para uma carreira com propósito.</p></article>
          </div>
        </section>

        <section className="section faq-section" id="duvidas">
          <div className="faq-heading">
            <div className="eyebrow"><span /> Dúvidas frequentes</div>
            <h2>Antes de dar o primeiro passo.</h2>
            <p>Ainda ficou com alguma dúvida? Nossa equipe está pronta para orientar você.</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="text-link">Conversar com a equipe <Icon name="arrow" size={18} /></a>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <article className={openFaq === index ? 'faq-item open' : 'faq-item'} key={question}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>{question}<i>+</i>
                </button>
                <div id={`faq-answer-${index}`} className="faq-answer" role="region" aria-hidden={openFaq !== index}><p>{answer}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <div className="final-cta-bg" />
          <div className="final-cta-content">
            <span className="final-tag"><span className="pulse-dot" /> ÚLTIMAS VAGAS PROMOCIONAIS</span>
            <h2>Quem está preparado<br />faz a diferença.</h2>
            <p>Garanta agora sua condição exclusiva na nova turma de Bombeiro Civil 2027.</p>
            <div className="final-offer"><small>VALOR BÔNUS</small><strong><sup>R$</sup> 899</strong><span>para as 20 primeiras pessoas</span></div>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button button-white">Chamar no WhatsApp <Icon name="arrow" /></a>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <a href="#inicio" className="brand"><img className="brand-logo footer-logo" src={officialLogoUrl} alt="" width="512" height="512" loading="lazy" /><span><strong>ACADEBOM</strong><small>FORMAÇÃO PROFISSIONAL</small></span></a>
          <p>Preparando profissionais para proteger o que realmente importa.</p>
        </div>
        <div><small>CONTATO</small><a href={whatsappUrl} target="_blank" rel="noreferrer">(16) 99181-7205</a></div>
        <div><small>UNIDADES</small><p>Sertãozinho • SP<br />Ribeirão Preto • SP</p></div>
        <p className="legal">A disponibilidade, requisitos, cronograma, conteúdo e condições comerciais devem ser confirmados com a ACADEBOM. Promoção sujeita ao limite de vagas.</p>
      </footer>

      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="floating-whatsapp" aria-label="Falar com a ACADEBOM no WhatsApp">
        <Icon name="phone" size={22} /><span>Falar agora</span>
      </a>
    </div>
  );
}

export default App;
