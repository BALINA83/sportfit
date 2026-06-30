import { useState } from 'react';
import './App.css';
import trainerMan from './assets/trainer-man.png';
type Lang = 'en' | 'ua' | 'hr';

const text = {
  en: {
    navPrograms: 'Programs',
    navTrainers: 'Trainers',
    navContact: 'Contact',
    label: 'React + TypeScript Website',
    title: 'Train Your Body. Build Your Power.',
    description:
      'A modern sport website for fitness programs, personal trainers and active lifestyle.',
    button: 'Start Training',
    statsItems: [
  ['500+', 'Active Members'],
  ['25+', 'Professional Trainers'],
  ['10+', 'Sport Programs'],
  ['5+', 'Years Experience'],
],  
    programsTitle: 'Sport Programs',
    visualTitle: 'Power. Energy. Motion.',
visualText: 'Build strength, improve endurance and train with confidence.',
whyTitle: 'Why Choose Us',
whyItems: [
  ['Personal Plan', 'Training programs for your goals and fitness level.'],
  ['Modern Workouts', 'Effective exercises for strength, endurance and health.'],
  ['Trainer Support', 'Professional trainers help you stay motivated.'],
],
    trainersTitle: 'Professional Trainers',
    trainersText:
      'Our trainers help people become stronger, healthier and more confident with modern training plans.',
     trainers: [
  ['Anna Smith', 'Fitness Coach'],
  ['Maria Johnson', 'Yoga Trainer'],
  ['Ramin Bezsonov', 'Strength Coach'],
], 
faqTitle: 'FAQ',
faqItems: [
  [
    'Do I need experience to start?',
    'No, our programs are suitable for beginners and advanced athletes.',
  ],
  [
    'How often should I train?',
    'For best results, we recommend training 3–4 times per week.',
  ],
  [
    'Can I choose a personal trainer?',
    'Yes, you can choose a trainer based on your goals and training style.',
  ],
],
    plansTitle: 'Training Plans',
plansItems: [
  ['Basic', 'For beginners', '€29 / month', ['3 workouts per week', 'Basic fitness plan', 'Online support']],
  ['Pro', 'Most popular', '€59 / month', ['5 workouts per week', 'Personal training plan', 'Trainer support']],
  ['Personal', 'For best results', '€99 / month', ['Personal coach', 'Custom nutrition tips', 'Full progress tracking']],
],
  reviewsTitle: 'What Clients Say',
reviewsItems: [
  ['Great trainers and a very motivating atmosphere.', 'Sophie Miller'],
  ['I became stronger and more confident in only two months.', 'Daniel Brown'],
  ['The personal plan helped me stay consistent and reach my goals.', 'Emily Davis'],
],
   contactTitle: 'Ready to start?',
contactText: 'Send us a message and we will help you choose the right training program.',
namePlaceholder: 'Your name',
emailPlaceholder: 'Your email',
goalPlaceholder: 'Training goal',
messagePlaceholder: 'Your message',
contactButton: 'Send Message',
    successMessage: 'Message sent successfully!',
    footerText: 'Modern sport website for active people and healthy lifestyle.',
    footerRights: 'All rights reserved.',
    cards: [
      ['Fitness', 'Strength and cardio workouts for every level.'],
      ['Yoga', 'Balance, flexibility and calm for your body.'],
      ['Boxing', 'Powerful training for endurance and confidence.'],
      ['Running', 'Improve your speed, stamina and health.'],
    ],
  },

  ua: {
    navPrograms: 'Програми',
    navTrainers: 'Тренери',
    navContact: 'Контакти',
    label: 'Сайт на React + TypeScript',
    title: 'Тренуй тіло. Створюй силу.',
    description:
      'Сучасний спортивний сайт для фітнес-програм, персональних тренерів та активного стилю життя.',
    button: 'Почати тренування',
    visualTitle: 'Сила. Енергія. Рух.',
visualText: 'Розвивай силу, покращуй витривалість і тренуйся впевнено.',
whyTitle: 'Чому обирають нас',
whyItems: [
  ['Персональний план', 'Програми тренувань під ваші цілі та рівень підготовки.'],
  ['Сучасні тренування', 'Ефективні вправи для сили, витривалості та здоровʼя.'],
  ['Підтримка тренера', 'Професійні тренери допомагають залишатися мотивованими.'],
],
  statsItems: [
  ['500+', 'Активних учасників'],
  ['25+', 'Професійних тренерів'],
  ['10+', 'Спортивних програм'],
  ['5+', 'Років досвіду'],
],
    programsTitle: 'Спортивні програми',
    trainersTitle: 'Професійні тренери',
    trainersText:
      'Наші тренери допомагають людям стати сильнішими, здоровішими та впевненішими.',
      trainers: [
  ['Анна Сміт', 'Фітнес-тренер'],
  ['Марія Джонсон', 'Тренер з йоги'],
  ['Рамін Безсонов', 'Тренер з силових тренувань'],
],
faqTitle: 'Питання та відповіді',
faqItems: [
  [
    'Чи потрібен досвід для початку?',
    'Ні, наші програми підходять як для початківців, так і для досвідчених спортсменів.',
  ],
  [
    'Як часто потрібно тренуватися?',
    'Для кращого результату ми рекомендуємо тренуватися 3–4 рази на тиждень.',
  ],
  [
    'Чи можна обрати персонального тренера?',
    'Так, ви можете обрати тренера відповідно до ваших цілей і стилю тренувань.',
  ],
],
   plansTitle: 'Тренувальні плани',
plansItems: [
  ['Basic', 'Для початківців', '€29 / місяць', ['3 тренування на тиждень', 'Базовий фітнес-план', 'Онлайн підтримка']],
  ['Pro', 'Найпопулярніший', '€59 / місяць', ['5 тренувань на тиждень', 'Персональний план', 'Підтримка тренера']],
  ['Personal', 'Для найкращого результату', '€99 / місяць', ['Персональний тренер', 'Поради з харчування', 'Відстеження прогресу']],
],
   reviewsTitle: 'Відгуки клієнтів',
reviewsItems: [
  ['Чудові тренери та дуже мотивуюча атмосфера.', 'Софія Міллер'],
  ['Я стала сильнішою та впевненішою лише за два місяці.', 'Даніель Браун'],
  ['Персональний план допоміг мені не зупинятися і досягти цілей.', 'Емілі Девіс'],
],
    contactTitle: 'Готові почати?',
contactText: 'Напишіть нам, і ми допоможемо підібрати правильну програму тренувань.',
namePlaceholder: 'Ваше імʼя',
emailPlaceholder: 'Ваш email',
goalPlaceholder: 'Мета тренування',
messagePlaceholder: 'Ваше повідомлення',
contactButton: 'Надіслати',
    successMessage: 'Повідомлення успішно надіслано!',
    footerText: 'Сучасний спортивний сайт для активних людей і здорового способу життя.',
    footerRights: 'Усі права захищені.',
    cards: [
      ['Фітнес', 'Силові та кардіо тренування для будь-якого рівня.'],
      ['Йога', 'Баланс, гнучкість і спокій для тіла.'],
      ['Бокс', 'Потужні тренування для витривалості та впевненості.'],
      ['Біг', 'Покращення швидкості, витривалості та здоровʼя.'],
    ],
  },

  hr: {
    navPrograms: 'Programi',
    navTrainers: 'Treneri',
    navContact: 'Kontakt',
    label: 'React + TypeScript stranica',
    title: 'Treniraj tijelo. Izgradi snagu.',
    description:
      'Moderna sportska web stranica za fitness programe, osobne trenere i aktivan stil života.',
    button: 'Počni trenirati',
    visualTitle: 'Snaga. Energija. Pokret.',
visualText: 'Izgradi snagu, poboljšaj izdržljivost i treniraj sa samopouzdanjem.',
whyTitle: 'Zašto odabrati nas',
whyItems: [
  ['Osobni plan', 'Programi treninga prema vašim ciljevima i razini kondicije.'],
  ['Moderni treninzi', 'Učinkovite vježbe za snagu, izdržljivost i zdravlje.'],
  ['Podrška trenera', 'Profesionalni treneri pomažu vam ostati motivirani.'],
],
  statsItems: [
  ['500+', 'Aktivnih članova'],
  ['25+', 'Profesionalnih trenera'],
  ['10+', 'Sportskih programa'],
  ['5+', 'Godina iskustva'],
],
    programsTitle: 'Sportski programi',
    trainersTitle: 'Profesionalni treneri',
    trainersText:
      'Naši treneri pomažu ljudima da postanu snažniji, zdraviji i sigurniji.',
      trainers: [
  ['Anna Smith', 'Fitness trenerica'],
  ['Maria Johnson', 'Trenerica joge'],
  ['Ramin Bezsonov', 'Trener snage'],
],
faqTitle: 'Česta pitanja',
faqItems: [
  [
    'Trebam li iskustvo za početak?',
    'Ne, naši programi su prikladni za početnike i napredne sportaše.',
  ],
  [
    'Koliko često trebam trenirati?',
    'Za najbolje rezultate preporučujemo trening 3–4 puta tjedno.',
  ],
  [
    'Mogu li odabrati osobnog trenera?',
    'Da, možete odabrati trenera prema svojim ciljevima i stilu treninga.',
  ],
],
   plansTitle: 'Planovi treninga',
plansItems: [
  ['Basic', 'Za početnike', '€29 / mjesec', ['3 treninga tjedno', 'Osnovni fitness plan', 'Online podrška']],
  ['Pro', 'Najpopularniji', '€59 / mjesec', ['5 treninga tjedno', 'Osobni plan treninga', 'Podrška trenera']],
  ['Personal', 'Za najbolje rezultate', '€99 / mjesec', ['Osobni trener', 'Savjeti za prehranu', 'Praćenje napretka']],
],
   reviewsTitle: 'Što kažu klijenti',
reviewsItems: [
  ['Odlični treneri i vrlo motivirajuća atmosfera.', 'Sophie Miller'],
  ['Postao sam snažniji i sigurniji za samo dva mjeseca.', 'Daniel Brown'],
  ['Osobni plan mi je pomogao ostati dosljedan i postići ciljeve.', 'Emily Davis'],
],
   contactTitle: 'Spremni za početak?',
contactText: 'Pošaljite nam poruku i pomoći ćemo vam odabrati pravi program treninga.',
namePlaceholder: 'Vaše ime',
emailPlaceholder: 'Vaš email',
goalPlaceholder: 'Cilj treninga',
messagePlaceholder: 'Vaša poruka',
contactButton: 'Pošalji poruku',
    successMessage: 'Poruka je uspješno poslana!',
    footerText: 'Moderna sportska web stranica za aktivne ljude i zdrav način života.',
    footerRights: 'Sva prava pridržana.',
    cards: [
      ['Fitness', 'Treninzi snage i kardio treninzi za sve razine.'],
      ['Joga', 'Ravnoteža, fleksibilnost i mir za vaše tijelo.'],
      ['Boks', 'Snažan trening za izdržljivost i samopouzdanje.'],
      ['Trčanje', 'Poboljšajte brzinu, izdržljivost i zdravlje.'],
    ],
  },
};
const programImages: string[] = [
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80',
];

function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [selectedProgram, setSelectedProgram] = useState<number | null>(null);
  const t = text[lang];
  const selectedCard = selectedProgram !== null ? t.cards[selectedProgram] : null;
  const [isSent, setIsSent] = useState(false);
  return (
    <div className="app">
      <header className="hero">
        <nav className="navbar">
          <h2>SportFit</h2>

          <div className="nav-right">
            <div className="nav-links">
              <a href="#programs">{t.navPrograms}</a>
              <a href="#trainers">{t.navTrainers}</a>
              <a href="#contact">{t.navContact}</a>
            </div>

            <div className="lang-switcher">
              <button
                className={lang === 'en' ? 'active-lang' : ''}
                onClick={() => setLang('en')}
              >
                EN
              </button>

              <button
                className={lang === 'ua' ? 'active-lang' : ''}
                onClick={() => setLang('ua')}
              >
                UA
              </button>

              <button
                className={lang === 'hr' ? 'active-lang' : ''}
                onClick={() => setLang('hr')}
              >
                HR
              </button>
            </div>
          </div>
        </nav>

        <div className="hero-content">
          
          <h1>{t.title}</h1>
          <p>{t.description}</p>
          <a href="#contact" className="hero-button">
  {t.button}
</a>
        </div>
      </header>
      <section className="sport-visual">
  <div className="visual-card">
    <div className="sport-3d">
      <div className="ball">⚡</div>
      <div className="ring ring-one"></div>
      <div className="ring ring-two"></div>
    </div>

   <div className="visual-text">
  <h2>{t.visualTitle}</h2>
  <p>{t.visualText}</p>
</div> 
  </div>

 </section>
     <section className="why-section">
  <h2>{t.whyTitle}</h2>

  <div className="why-cards">
    {t.whyItems.map((item) => (
      <div className="why-card" key={item[0]}>
        <h3>{item[0]}</h3>
        <p>{item[1]}</p>
      </div>
    ))}
  </div>
</section> 
<section className="stats-section">
  <div className="stats-grid">
    {t.statsItems.map((stat) => (
      <div className="stat-card" key={stat[1]}>
        <h3>{stat[0]}</h3>
        <p>{stat[1]}</p>
      </div>
    ))}
  </div>
</section>

      <section className="section" id="programs">
        <h2>{t.programsTitle}</h2>

       <div className="cards">
  {t.cards.map((card, index) => (
    <div
      className={`card ${selectedProgram === index ? 'active-card' : ''}`}
      key={card[0]}
      onClick={() => setSelectedProgram(index)}
    >
      <h3>{card[0]}</h3>
      <p>{card[1]}</p>
    </div>
  ))}
</div>
</section> 

{selectedProgram !== null && selectedCard && (
  <div className="program-preview">
    <div className="preview-header">
      <h3>{selectedCard[0]}</h3>

      <button
        className="close-preview"
        onClick={() => setSelectedProgram(null)}
      >
        ×
      </button>
    </div>

    <img
      src={programImages[selectedProgram]}
      alt={selectedCard[0]}
    />

    <p>{selectedCard[1]}</p>
  </div>
)}
      

     <section className="trainers" id="trainers">
  <h2>{t.trainersTitle}</h2>
  <p className="trainers-text">{t.trainersText}</p>

 <div className="trainer-cards">
  <div className="trainer-card">
    <img
      src="https://images.unsplash.com/photo-1609899537878-88d5ba429bdb?auto=format&fit=crop&w=800&q=80"
      alt={t.trainers[0][1]}
    />
    <h3>{t.trainers[0][0]}</h3>
    <span>{t.trainers[0][1]}</span>
  </div>

  <div className="trainer-card">
    <img
     src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80" 
      alt={t.trainers[1][1]}
    />
    <h3>{t.trainers[1][0]}</h3>
    <span>{t.trainers[1][1]}</span>
  </div>

  <div className="trainer-card">
    <img
      src={trainerMan}
      alt={t.trainers[2][1]}
    />
    <h3>{t.trainers[2][0]}</h3>
    <span>{t.trainers[2][1]}</span>
  </div>
</div>
</section> 
<section className="faq-section">
  <h2>{t.faqTitle}</h2>

  <div className="faq-list">
    {t.faqItems.map((item) => (
      <div className="faq-item" key={item[0]}>
        <h3>{item[0]}</h3>
        <p>{item[1]}</p>
      </div>
    ))}
  </div>
</section>
<section className="plans-section">
  <h2>{t.plansTitle}</h2>

  <div className="plans-cards">
    {t.plansItems.map((plan, index) => (
      <div
        className={`plan-card ${index === 1 ? 'popular-plan' : ''}`}
       key={String(plan[0])}
      >
        <span className="plan-label">{plan[1]}</span>
        <h3>{plan[0]}</h3>
        <strong>{plan[2]}</strong>

        <ul>
          {(plan[3] as string[]).map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <a href="#contact" className="plan-button">
          {t.contactButton}
        </a>
      </div>
    ))}
  </div>
</section>
<section className="reviews-section">
  <h2>{t.reviewsTitle}</h2>

  <div className="reviews-cards">
    {t.reviewsItems.map((review) => (
      <div className="review-card" key={review[1]}>
        <div className="stars">★★★★★</div>
        <p>“{review[0]}”</p>
        <h3>{review[1]}</h3>
      </div>
    ))}
  </div>
</section>

   <section className="contact" id="contact">
  <div className="contact-content">
    <h2>{t.contactTitle}</h2>
    <p>{t.contactText}</p>

      <form
  className="contact-form"
  onSubmit={(event) => {
    event.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
    }, 3000);
  }}
>
      <div className="form-row">
        <input type="text" placeholder={t.namePlaceholder} />
        <input type="email" placeholder={t.emailPlaceholder} />
      </div>

      <input type="text" placeholder={t.goalPlaceholder} />

      <textarea placeholder={t.messagePlaceholder}></textarea>

      <button type="submit">{t.contactButton}</button>
      {isSent && <p className="success-message">{t.successMessage}</p>}
    </form>
  </div>
</section>  
    <footer className="footer">
  <div className="footer-logo">
    <h2>SportFit</h2>
    <p>{t.footerText}</p>
  </div>

  <div className="footer-links">
    <a href="#programs">{t.navPrograms}</a>
    <a href="#trainers">{t.navTrainers}</a>
    <a href="#contact">{t.navContact}</a>
  </div>

  <p className="footer-copy">
    © 2026 SportFit. {t.footerRights}
  </p>
</footer>  
    </div>
  );
 }

export default App;