// Page routes with their titles and meta descriptions
import Home from './pages/Home';
import About from './pages/About';
import BookTraining from './pages/BookTraining';
import Contact from './pages/Contact';
import Events from './pages/Events';
import Services from './pages/Services';
import AnaphylaxisAsthmaTraining from './pages/services/AnaphylaxisAsthmaTraining';
import CommunityClinicalAwareness from './pages/services/CommunityClinicalAwareness';
import CprTraining from './pages/services/CprTraining';
import CustomTraining from './pages/services/CustomTraining';
import DrugAlcoholTesting from './pages/services/DrugAlcoholTesting';
import EventMedics from './pages/services/EventMedics';
import FirstAidEducationCare from './pages/services/FirstAidEducationCare';
import MedicineOnsiteSupport from './pages/services/MedicineOnsiteSupport';
import ProvideFirstAid from './pages/services/ProvideFirstAid';
import RamoapTraining from './pages/services/RamoapTraining';
import Statistics from './pages/Statistics';

export const routes = [
  { path: "/", element: <Home />, title: "First Aid Network Australia | Workplace First Aid Training", description: "First Aid Network Australia provides certified workplace first aid training, CPR courses, and safety programs across Australia." },
  { path: "/about", element: <About />, title: "First Aid Network Australia | Workplace First Aid Training", description: "First Aid Network Australia provides certified workplace first aid training, CPR courses, and safety programs across Australia." },
  { path: "/book-training", element: <BookTraining />, title: "First Aid Network Australia | Workplace First Aid Training", description: "First Aid Network Australia provides certified workplace first aid training, CPR courses, and safety programs across Australia." },
  { path: "/contact", element: <Contact />, title: "First Aid Network Australia | Workplace First Aid Training", description: "First Aid Network Australia provides certified workplace first aid training, CPR courses, and safety programs across Australia." },
  { path: "/events", element: <Events />, title: "Event Medical Services | First Aid Network Australia | First Aid Network Australia", description: "First Aid Network Australia provides qualified medics for events, ensuring the safety and wellbeing of participants." },
  { path: "/services", element: <Services />, title: "Our Services | First Aid Network Australia | First Aid Network Australia", description: "Comprehensive health and safety solutions including CPR, First Aid, Event Medics, and Drug Testing." },
  { path: "/services/anaphylaxis-asthma-training", element: <AnaphylaxisAsthmaTraining />, title: "Anaphylaxis & Asthma Management Training | First Aid Network Australia | First Aid Network Australia", description: "Training for the prevention, recognition, and emergency management of anaphylaxis and asthma incidents. Ideal for schools and childcare settings." },
  { path: "/services/community-clinical-awareness", element: <CommunityClinicalAwareness />, title: "Community Clinical Awareness Training | First Aid Network Australia | First Aid Network Australia", description: "A non-accredited course for disability support workers, aged care workers, and community carers. Covers stroke, heart attack, sepsis, and practical vital signs checks." },
  { path: "/services/cpr-training", element: <CprTraining />, title: "HLTAID009 Provide CPR | First Aid Network Australia | First Aid Network Australia", description: "Learn CPR for adults, children and infants. Nationally recognised HLTAID009 training covering DRSABCD, AED use, and life-threatening emergency response." },
  { path: "/services/custom-training", element: <CustomTraining />, title: "Custom Training Programs | First Aid Network Australia | First Aid Network Australia", description: "We offer customised training programs designed to meet the specific needs of organisations." },
  { path: "/services/drug-alcohol-testing", element: <DrugAlcoholTesting />, title: "Drug and Alcohol Testing | First Aid Network Australia | First Aid Network Australia", description: "We provide on-site workplace drug and alcohol testing services using approved saliva testing devices." },
  { path: "/services/event-medics", element: <EventMedics />, title: "Event Medics & On-Site Medical Support | First Aid Network Australia | First Aid Network Australia", description: "Qualified event medics for school carnivals, corporate functions, excursions and community gatherings. On-site medical support to keep your participants safe." },
  { path: "/services/first-aid-education-care", element: <FirstAidEducationCare />, title: "HLTAID012 First Aid in Education & Care | First Aid Network Australia | First Aid Network Australia", description: "Specifically designed for childcare educators, teachers and school staff. Covers infant and child CPR, anaphylaxis, asthma and paediatric emergencies." },
  { path: "/services/medicine-onsite-support", element: <MedicineOnsiteSupport />, title: "Medicine & On-Site Support | First Aid Network Australia | First Aid Network Australia", description: "Professional on-site medical support, medicine administration and health management for workplaces and specialised environments." },
  { path: "/services/provide-first-aid", element: <ProvideFirstAid />, title: "HLTAID011 Provide First Aid | First Aid Network Australia | First Aid Network Australia", description: "Australia's most comprehensive general first aid qualification. Covers CPR, AED use, medical emergencies, wound management, and more." },
  { path: "/services/ramoap-training", element: <RamoapTraining />, title: "RAMOAP Training for NSW Teachers | First Aid Network Australia | First Aid Network Australia", description: "Recognition and Management of Anaphylaxis Program for NSW school staff. Specifically designed to support teachers in recognising and responding to anaphylaxis in school-aged children." },
  { path: "/statistics", element: <Statistics />, title: "First Aid Network Australia | Workplace First Aid Training", description: "First Aid Network Australia provides certified workplace first aid training, CPR courses, and safety programs across Australia." },
];
