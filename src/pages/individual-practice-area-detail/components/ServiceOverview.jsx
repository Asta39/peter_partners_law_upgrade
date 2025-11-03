import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const ServiceOverview = () => {
  const [searchParams] = useSearchParams();
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const practiceArea = searchParams.get('area') || 'corporate-law';

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const serviceOverviews = {
    'corporate-law': {
      en: {
        title: 'Corporate Law Excellence',
        description: `At Peter & Partners Advocates LLP, we understand that corporate law forms the backbone of successful business operations. Our comprehensive corporate law practice encompasses everything from business formation and corporate governance to complex mergers and acquisitions.\n\nOur approach combines deep legal expertise with practical business acumen, ensuring that our clients receive not just legal compliance but strategic advantage. We work closely with entrepreneurs, established businesses, and multinational corporations to navigate the complex regulatory landscape while achieving their business objectives.`,
        importance: 'Corporate law is essential for protecting business interests, ensuring regulatory compliance, and facilitating growth. Proper legal structure and governance can mean the difference between business success and costly legal complications.',
        approach: 'We take a proactive approach to corporate law, anticipating potential issues before they arise and structuring solutions that support long-term business success. Our team stays current with evolving regulations and market trends to provide cutting-edge legal counsel.'
      },
      sw: {
        title: 'Ubora wa Sheria ya Makampuni',
        description: `Katika Peter & Partners Advocates LLP, tunaelewa kwamba sheria ya makampuni ni msingi wa utendaji mzuri wa biashara. Utendaji wetu wa kina wa sheria ya makampuni unajumuisha kila kitu kutoka uundaji wa biashara na utawala wa makampuni hadi kuunganisha na ununuzi wa kigumu.\n\nMbinu yetu inachanganya utaalamu wa kina wa kisheria na busara ya vitendo ya biashara, kuhakikisha kwamba wateja wetu wanapokea si tu kufuata sheria bali faida ya kimkakati. Tunafanya kazi kwa karibu na wajasiriamali, biashara zilizosimama, na makampuni ya kimataifa kupitia mazingira magumu ya udhibiti wakati tukifikia malengo yao ya biashara.`,
        importance: 'Sheria ya makampuni ni muhimu kwa kulinda maslahi ya biashara, kuhakikisha kufuata kanuni, na kuwezesha ukuaji. Muundo sahihi wa kisheria na utawala unaweza kumaanisha tofauti kati ya mafanikio ya biashara na matatizo ya kisheria ya gharama kubwa.',
        approach: 'Tunachukua mbinu ya kutangulia katika sheria ya makampuni, kutabiri masuala yanayoweza kutokea kabla hayajatokea na kuunda suluhisho zinazounga mkono mafanikio ya muda mrefu ya biashara. Timu yetu inabaki na kanuni zinazobadilika na mienendo ya soko kutoa ushauri wa kisheria wa kisasa.'
      }
    },
    'family-law': {
      en: {
        title: 'Compassionate Family Law Services',
        description: `Family law matters are among the most personal and emotionally challenging legal issues individuals face. At Peter & Partners Advocates LLP, we approach family law with sensitivity, understanding, and unwavering commitment to protecting our clients' interests and those of their loved ones.\n\nOur family law practice covers all aspects of domestic relations, from divorce and separation to child custody and adoption. We recognize that each family situation is unique and requires personalized attention and tailored legal strategies.`,
        importance: 'Family law affects the most important relationships in our lives. Proper legal representation ensures that your rights are protected, your children\'s best interests are served, and fair resolutions are achieved during difficult times.',
        approach: 'We combine legal expertise with emotional intelligence, providing not just legal representation but also guidance and support throughout the process. Our goal is to achieve favorable outcomes while minimizing conflict and emotional trauma.'
      },
      sw: {
        title: 'Huduma za Sheria ya Familia za Huruma',
        description: `Mambo ya sheria ya familia ni miongoni mwa masuala ya kisheria ya kibinafsi na ya changamoto za kihisia zaidi ambayo watu binafsi wanakabiliwa nayo. Katika Peter & Partners Advocates LLP, tunafikia sheria ya familia kwa unyeti, uelewa, na kujitolea bila kusita kulinda maslahi ya wateja wetu na ya wapendwa wao.\n\nUtendaji wetu wa sheria ya familia unashughulikia vipengele vyote vya mahusiano ya nyumbani, kutoka talaka na kuachana hadi ulinzi wa watoto na kupokea watoto. Tunakubali kwamba kila hali ya familia ni ya kipekee na inahitaji umakini wa kibinafsi na mikakati ya kisheria iliyotengenezwa maalum.`,
        importance: 'Sheria ya familia inaathiri mahusiano muhimu zaidi katika maisha yetu. Uwakilishi sahihi wa kisheria unahakikisha kwamba haki zako zinalindwa, maslahi bora ya watoto wako yanatumikiwa, na maamuzi ya haki yanapatikana wakati wa magumu.',
        approach: 'Tunachanganya utaalamu wa kisheria na akili za kihisia, kutoa si tu uwakilishi wa kisheria bali pia uongozi na msaada katika mchakato wote. Lengo letu ni kufikia matokeo mazuri wakati tukipunguza migogoro na trauma za kihisia.'
      }
    },
    'property-law': {
      en: {
        title: 'Comprehensive Property Law Solutions',
        description: `Property law forms the foundation of wealth creation and asset protection in Kenya. At Peter & Partners Advocates LLP, we provide comprehensive property law services that cover every aspect of real estate transactions, from initial acquisition to final disposition.\n\nOur property law expertise encompasses residential and commercial real estate, land development, property disputes, and regulatory compliance. We understand the complexities of Kenyan property law and help clients navigate the intricate processes of property ownership and transfer.`,
        importance: 'Property represents one of the most significant investments most people make. Proper legal guidance ensures clear title, protects against disputes, and maximizes the value of your property investments.',
        approach: 'We provide thorough due diligence, comprehensive documentation, and proactive risk management to ensure smooth property transactions. Our team works closely with surveyors, valuers, and other professionals to deliver complete property law solutions.'
      },
      sw: {
        title: 'Suluhisho Kamili za Sheria ya Mali',
        description: `Sheria ya mali ni msingi wa uundaji wa utajiri na ulinzi wa mali nchini Kenya. Katika Peter & Partners Advocates LLP, tunatoa huduma kamili za sheria ya mali ambazo zinashughulikia kila kipengele cha miamala ya mali, kutoka upatikanaji wa awali hadi utupaji wa mwisho.\n\nUtaalamu wetu wa sheria ya mali unajumuisha mali za makazi na za kibiashara, maendeleo ya ardhi, migogoro ya mali, na kufuata kanuni. Tunaelewa utata wa sheria ya mali ya Kenya na tunasaidia wateja kupitia michakato ngumu ya umiliki wa mali na uhamisho.`,
        importance: 'Mali inawakilisha moja ya uwekezaji mkubwa zaidi ambao watu wengi wanafanya. Uongozi sahihi wa kisheria unahakikisha hati safi, kulinda dhidi ya migogoro, na kuongeza thamani ya uwekezaji wako wa mali.',
        approach: 'Tunatoa utafiti wa kina, nyaraka kamili, na usimamizi wa hatari wa kutangulia kuhakikisha miamala laini ya mali. Timu yetu inafanya kazi kwa karibu na wapimaji, wathamini, na wataalamu wengine kutoa suluhisho kamili za sheria ya mali.'
      }
    },
    'criminal-defense': {
      en: {
        title: 'Strategic Criminal Defense',
        description: `Criminal charges can have life-altering consequences, affecting not just your freedom but your reputation, career, and family. At Peter & Partners Advocates LLP, we provide aggressive and strategic criminal defense representation to protect your rights and fight for the best possible outcome.\n\nOur criminal defense practice covers all types of criminal matters, from minor offenses to serious felonies. We understand the Kenyan criminal justice system and work tirelessly to build strong defenses for our clients.`,
        importance: 'Criminal charges carry serious consequences including imprisonment, fines, and permanent criminal records. Experienced legal representation is crucial to protecting your rights and achieving the best possible outcome.',
        approach: 'We conduct thorough investigations, challenge evidence, and build comprehensive defense strategies. Our team works aggressively to protect your rights while exploring all available legal options and defenses.'
      },
      sw: {
        title: 'Utetezi wa Kimkakati wa Jinai',
        description: `Mashtaka ya jinai yanaweza kuwa na matokeo ya kubadilisha maisha, yakiathiri si tu uhuru wako bali pia sifa yako, kazi, na familia. Katika Peter & Partners Advocates LLP, tunatoa uwakilishi mkali na wa kimkakati wa utetezi wa jinai kulinda haki zako na kupigania matokeo bora zaidi yanayowezekana.\n\nUtendaji wetu wa utetezi wa jinai unashughulikia aina zote za mambo ya jinai, kutoka makosa madogo hadi makosa makubwa. Tunaelewa mfumo wa haki za jinai wa Kenya na tunafanya kazi bila kuchoka kujenga utetezi imara kwa wateja wetu.`,
        importance: 'Mashtaka ya jinai yana matokeo makubwa ikiwa ni pamoja na kifungo, faini, na rekodi za jinai za kudumu. Uwakilishi wa kisheria wa uzoefu ni muhimu kulinda haki zako na kufikia matokeo bora zaidi yanayowezekana.',
        approach: 'Tunafanya uchunguzi wa kina, tunapinga ushahidi, na kujenga mikakati ya kina ya utetezi. Timu yetu inafanya kazi kwa ukali kulinda haki zako wakati tukichunguza chaguo zote za kisheria zinazopatikana na utetezi.'
      }
    }
  };

  const currentOverview = serviceOverviews[practiceArea] || serviceOverviews['corporate-law'];
  const content = currentOverview[currentLanguage];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary mb-4">
              {content.title}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="space-y-8">
            {/* Main Description */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-border-light">
              <div className="prose prose-lg max-w-none">
                {content.description.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-text-secondary leading-relaxed mb-6 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Key Points */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border border-primary/10">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                    <Icon name="Target" size={24} color="white" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-text-primary mb-3">
                      {currentLanguage === 'en' ? 'Why It Matters' : 'Kwa Nini Ni Muhimu'}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {content.importance}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-secondary/20 to-surface/20 rounded-2xl p-8 border border-secondary/20">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
                    <Icon name="Compass" size={24} color="white" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-text-primary mb-3">
                      {currentLanguage === 'en' ? 'Our Approach' : 'Mbinu Yetu'}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {content.approach}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;