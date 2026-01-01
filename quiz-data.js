// Quiz vragen per niveau
const quizData = {
    1: [
        {
            question: "Wat betekent het vaktaalwoord 'kleur'?",
            answers: [
                { text: "De tint of toon van iets", correct: true },
                { text: "De grootte van iets", correct: false },
                { text: "De vorm van iets", correct: false },
                { text: "De textuur van iets", correct: false }
            ]
        },
        {
            question: "Wat is 'lijn' in vormgeving?",
            answers: [
                { text: "Een rechte of gebogen streep", correct: true },
                { text: "Een vlak", correct: false },
                { text: "Een punt", correct: false },
                { text: "Een ruimte", correct: false }
            ]
        },
        {
            question: "Wat betekent 'vorm'?",
            answers: [
                { text: "De buitenkant van een object", correct: true },
                { text: "De kleur van een object", correct: false },
                { text: "De grootte van een object", correct: false },
                { text: "De textuur van een object", correct: false }
            ]
        },
        {
            question: "Wat is 'textuur'?",
            answers: [
                { text: "Hoe iets aanvoelt of eruit ziet", correct: true },
                { text: "De kleur van iets", correct: false },
                { text: "De vorm van iets", correct: false },
                { text: "De grootte van iets", correct: false }
            ]
        },
        {
            question: "Wat betekent 'ruimte' in vormgeving?",
            answers: [
                { text: "De lege of gevulde plek tussen elementen", correct: true },
                { text: "De kleur van een element", correct: false },
                { text: "De vorm van een element", correct: false },
                { text: "De textuur van een element", correct: false }
            ]
        },
        {
            question: "Wat is 'vlak' in vormgeving?",
            answers: [
                { text: "Een tweedimensionaal oppervlak met lengte en breedte", correct: true },
                { text: "Een driedimensionaal object", correct: false },
                { text: "Een lijn", correct: false },
                { text: "Een punt", correct: false }
            ]
        },
        {
            question: "Wat betekent 'volume'?",
            answers: [
                { text: "De ruimte die een object inneemt", correct: true },
                { text: "De kleur van een object", correct: false },
                { text: "De textuur van een object", correct: false },
                { text: "De vorm van een object", correct: false }
            ]
        },
        {
            question: "Wat is 'licht' in vormgeving?",
            answers: [
                { text: "Hoe licht valt op een object en schaduw creëert", correct: true },
                { text: "De kleur van een object", correct: false },
                { text: "De vorm van een object", correct: false },
                { text: "De grootte van een object", correct: false }
            ]
        },
        {
            question: "Wat betekent 'schaduw'?",
            answers: [
                { text: "Het donkere gebied waar licht wordt geblokkeerd", correct: true },
                { text: "De kleur van een object", correct: false },
                { text: "De vorm van een object", correct: false },
                { text: "De textuur van een object", correct: false }
            ]
        },
        {
            question: "Wat is 'perspectief'?",
            answers: [
                { text: "De manier waarop objecten kleiner lijken naarmate ze verder weg zijn", correct: true },
                { text: "De kleur van objecten", correct: false },
                { text: "De textuur van objecten", correct: false },
                { text: "De grootte van objecten", correct: false }
            ]
        }
    ],
    2: [
        {
            question: "Wat betekent 'contrast'?",
            answers: [
                { text: "Het verschil tussen elementen", correct: true },
                { text: "De overeenkomst tussen elementen", correct: false },
                { text: "De kleur van elementen", correct: false },
                { text: "De grootte van elementen", correct: false }
            ]
        },
        {
            question: "Wat is 'balans' in vormgeving?",
            answers: [
                { text: "De verdeling van elementen zodat het stabiel oogt", correct: true },
                { text: "De kleur van elementen", correct: false },
                { text: "De grootte van elementen", correct: false },
                { text: "De vorm van elementen", correct: false }
            ]
        },
        {
            question: "Wat betekent 'ritme'?",
            answers: [
                { text: "Herhaling van elementen die beweging suggereert", correct: true },
                { text: "De kleur van elementen", correct: false },
                { text: "De grootte van elementen", correct: false },
                { text: "De vorm van elementen", correct: false }
            ]
        },
        {
            question: "Wat is 'hiërarchie'?",
            answers: [
                { text: "De volgorde van belangrijkheid van elementen", correct: true },
                { text: "De kleur van elementen", correct: false },
                { text: "De grootte van elementen", correct: false },
                { text: "De vorm van elementen", correct: false }
            ]
        },
        {
            question: "Wat betekent 'compositie'?",
            answers: [
                { text: "De manier waarop elementen zijn gerangschikt", correct: true },
                { text: "De kleur van elementen", correct: false },
                { text: "De grootte van elementen", correct: false },
                { text: "De vorm van elementen", correct: false }
            ]
        },
        {
            question: "Wat is 'harmonie' in vormgeving?",
            answers: [
                { text: "Wanneer elementen goed samenwerken en een aangename combinatie vormen", correct: true },
                { text: "Wanneer elementen tegen elkaar zijn", correct: false },
                { text: "Wanneer er veel verschillende kleuren zijn", correct: false },
                { text: "Wanneer elementen willekeurig zijn geplaatst", correct: false }
            ]
        },
        {
            question: "Wat betekent 'variatie'?",
            answers: [
                { text: "Het gebruik van verschillen om interesse te creëren", correct: true },
                { text: "Het gebruik van alleen dezelfde elementen", correct: false },
                { text: "Het gebruik van alleen één kleur", correct: false },
                { text: "Het gebruik van alleen één vorm", correct: false }
            ]
        },
        {
            question: "Wat is 'nadruk' in vormgeving?",
            answers: [
                { text: "Het benadrukken van een belangrijk element om aandacht te trekken", correct: true },
                { text: "Het verbergen van elementen", correct: false },
                { text: "Het gebruik van kleine elementen", correct: false },
                { text: "Het gebruik van grijze kleuren", correct: false }
            ]
        },
        {
            question: "Wat betekent 'beweging' in vormgeving?",
            answers: [
                { text: "Het gevoel van beweging of flow in een ontwerp", correct: true },
                { text: "Stilstaande elementen", correct: false },
                { text: "Alleen horizontale lijnen", correct: false },
                { text: "Alleen verticale lijnen", correct: false }
            ]
        },
        {
            question: "Wat is 'patroon'?",
            answers: [
                { text: "Een herhaalde decoratieve of functionele vorm", correct: true },
                { text: "Een willekeurige vorm", correct: false },
                { text: "Een enkele vorm", correct: false },
                { text: "Een kleur", correct: false }
            ]
        }
    ],
    3: [
        {
            question: "Hoe zou je 'symmetrie' uitleggen in een gesprek?",
            answers: [
                { text: "Wanneer beide helften van een ontwerp gelijk zijn", correct: true },
                { text: "Wanneer elementen willekeurig zijn geplaatst", correct: false },
                { text: "Wanneer er veel kleuren worden gebruikt", correct: false },
                { text: "Wanneer elementen verschillende groottes hebben", correct: false }
            ]
        },
        {
            question: "Wat betekent 'proportie' in een ontwerp?",
            answers: [
                { text: "De verhouding tussen de grootte van verschillende elementen", correct: true },
                { text: "De kleur van elementen", correct: false },
                { text: "De vorm van elementen", correct: false },
                { text: "De textuur van elementen", correct: false }
            ]
        },
        {
            question: "Hoe beschrijf je 'witruimte'?",
            answers: [
                { text: "De lege ruimte tussen elementen die rust geeft", correct: true },
                { text: "De ruimte gevuld met witte elementen", correct: false },
                { text: "De ruimte met veel kleuren", correct: false },
                { text: "De ruimte met veel tekst", correct: false }
            ]
        },
        {
            question: "Wat is 'eenheid' in vormgeving?",
            answers: [
                { text: "Wanneer alle elementen samen een geheel vormen", correct: true },
                { text: "Wanneer elementen los van elkaar staan", correct: false },
                { text: "Wanneer er veel verschillende kleuren zijn", correct: false },
                { text: "Wanneer elementen verschillende groottes hebben", correct: false }
            ]
        },
        {
            question: "Hoe leg je 'nadruk' uit?",
            answers: [
                { text: "Het benadrukken van een belangrijk element", correct: true },
                { text: "Het verbergen van elementen", correct: false },
                { text: "Het gebruik van veel kleuren", correct: false },
                { text: "Het gebruik van kleine elementen", correct: false }
            ]
        },
        {
            question: "Wat betekent 'ritme' in vormgeving?",
            answers: [
                { text: "Herhaling van elementen die beweging suggereert", correct: true },
                { text: "De kleur van elementen", correct: false },
                { text: "De grootte van elementen", correct: false },
                { text: "De vorm van elementen", correct: false }
            ]
        },
        {
            question: "Hoe beschrijf je 'contrast'?",
            answers: [
                { text: "Het verschil tussen elementen om interesse te creëren", correct: true },
                { text: "De overeenkomst tussen elementen", correct: false },
                { text: "De kleur van elementen", correct: false },
                { text: "De grootte van elementen", correct: false }
            ]
        },
        {
            question: "Wat is 'balans' in een ontwerp?",
            answers: [
                { text: "De verdeling van elementen zodat het stabiel oogt", correct: true },
                { text: "De kleur van elementen", correct: false },
                { text: "De grootte van elementen", correct: false },
                { text: "De vorm van elementen", correct: false }
            ]
        },
        {
            question: "Hoe leg je 'hiërarchie' uit?",
            answers: [
                { text: "De volgorde van belangrijkheid van elementen", correct: true },
                { text: "De kleur van elementen", correct: false },
                { text: "De grootte van elementen", correct: false },
                { text: "De vorm van elementen", correct: false }
            ]
        },
        {
            question: "Wat betekent 'compositie' in vormgeving?",
            answers: [
                { text: "De manier waarop elementen zijn gerangschikt", correct: true },
                { text: "De kleur van elementen", correct: false },
                { text: "De grootte van elementen", correct: false },
                { text: "De vorm van elementen", correct: false }
            ]
        }
    ],
    4: [
        {
            question: "Hoe zou je 'typografie' bespreken in een gesprek over verschillende onderwerpen?",
            answers: [
                { text: "De kunst en techniek van het rangschikken van letters en tekst", correct: true },
                { text: "Alleen de keuze van lettertype", correct: false },
                { text: "De kleur van tekst", correct: false },
                { text: "De grootte van tekst", correct: false }
            ]
        },
        {
            question: "Wat betekent 'grid' in verschillende contexten?",
            answers: [
                { text: "Een rasterstructuur die helpt bij het ordenen van elementen", correct: true },
                { text: "Alleen een lijnpatroon", correct: false },
                { text: "Een kleurenschema", correct: false },
                { text: "Een tekststijl", correct: false }
            ]
        },
        {
            question: "Hoe bespreek je 'branding' in vormgeving?",
            answers: [
                { text: "De visuele identiteit en uitstraling van een merk", correct: true },
                { text: "Alleen het logo", correct: false },
                { text: "Alleen de kleuren", correct: false },
                { text: "Alleen de lettertypes", correct: false }
            ]
        },
        {
            question: "Wat is 'infographic'?",
            answers: [
                { text: "Een visuele weergave van informatie en data", correct: true },
                { text: "Alleen een grafiek", correct: false },
                { text: "Alleen een foto", correct: false },
                { text: "Alleen tekst", correct: false }
            ]
        },
        {
            question: "Hoe leg je 'user experience' uit?",
            answers: [
                { text: "De totale ervaring die een gebruiker heeft met een product of dienst", correct: true },
                { text: "Alleen het uiterlijk", correct: false },
                { text: "Alleen de functionaliteit", correct: false },
                { text: "Alleen de kleuren", correct: false }
            ]
        },
        {
            question: "Wat is 'interactie design'?",
            answers: [
                { text: "Het ontwerpen van de interactie tussen gebruikers en producten", correct: true },
                { text: "Alleen het uiterlijk van een product", correct: false },
                { text: "Alleen de kleuren van een product", correct: false },
                { text: "Alleen de tekst van een product", correct: false }
            ]
        },
        {
            question: "Hoe bespreek je 'prototyping'?",
            answers: [
                { text: "Het maken van een eerste versie of model om te testen", correct: true },
                { text: "Alleen het maken van het eindproduct", correct: false },
                { text: "Alleen het kiezen van kleuren", correct: false },
                { text: "Alleen het schrijven van tekst", correct: false }
            ]
        },
        {
            question: "Wat betekent 'iteratie' in design?",
            answers: [
                { text: "Het herhaaldelijk verbeteren en verfijnen van een ontwerp", correct: true },
                { text: "Alleen het maken van één versie", correct: false },
                { text: "Alleen het kopiëren van anderen", correct: false },
                { text: "Alleen het gebruik van templates", correct: false }
            ]
        },
        {
            question: "Hoe leg je 'usability' uit?",
            answers: [
                { text: "Hoe gemakkelijk en gebruiksvriendelijk een product is", correct: true },
                { text: "Alleen hoe mooi een product is", correct: false },
                { text: "Alleen hoe duur een product is", correct: false },
                { text: "Alleen hoe groot een product is", correct: false }
            ]
        },
        {
            question: "Wat is 'wireframing'?",
            answers: [
                { text: "Het maken van een schematische weergave van de structuur van een ontwerp", correct: true },
                { text: "Alleen het maken van het eindproduct", correct: false },
                { text: "Alleen het kiezen van kleuren", correct: false },
                { text: "Alleen het schrijven van tekst", correct: false }
            ]
        }
    ],
    5: [
        {
            question: "Hoe bespreek je 'gestalt principes' in detail?",
            answers: [
                { text: "Psychologische principes over hoe mensen visuele elementen waarnemen en groeperen", correct: true },
                { text: "Alleen de wet van nabijheid", correct: false },
                { text: "Alleen kleurtheorie", correct: false },
                { text: "Alleen typografie regels", correct: false }
            ]
        },
        {
            question: "Wat betekent 'visuele hiërarchie' in complexe ontwerpen?",
            answers: [
                { text: "Het strategisch ordenen van elementen om aandacht te sturen en informatie te structureren", correct: true },
                { text: "Alleen de grootte van elementen", correct: false },
                { text: "Alleen de kleur van elementen", correct: false },
                { text: "Alleen de plaatsing van elementen", correct: false }
            ]
        },
        {
            question: "Hoe leg je 'design thinking' proces uit?",
            answers: [
                { text: "Een iteratief proces van empathie, definiëren, ideeren, prototypen en testen", correct: true },
                { text: "Alleen het maken van mooie ontwerpen", correct: false },
                { text: "Alleen het gebruik van software", correct: false },
                { text: "Alleen het kiezen van kleuren", correct: false }
            ]
        },
        {
            question: "Wat is 'responsive design' in detail?",
            answers: [
                { text: "Een ontwerpbenadering die zich aanpast aan verschillende schermgroottes en apparaten", correct: true },
                { text: "Alleen mobiel design", correct: false },
                { text: "Alleen desktop design", correct: false },
                { text: "Alleen tablet design", correct: false }
            ]
        },
        {
            question: "Hoe bespreek je 'accessibility' in vormgeving?",
            answers: [
                { text: "Het ontwerpen voor gebruikers met verschillende vaardigheden en beperkingen, inclusief kleurenblindheid en leesbaarheid", correct: true },
                { text: "Alleen het gebruik van grote letters", correct: false },
                { text: "Alleen het gebruik van veel contrast", correct: false },
                { text: "Alleen het gebruik van simpele vormen", correct: false }
            ]
        },
        {
            question: "Wat betekent 'semantiek' in design?",
            answers: [
                { text: "De betekenis en context van visuele elementen", correct: true },
                { text: "Alleen de kleur van elementen", correct: false },
                { text: "Alleen de grootte van elementen", correct: false },
                { text: "Alleen de vorm van elementen", correct: false }
            ]
        },
        {
            question: "Hoe leg je 'design system' uit?",
            answers: [
                { text: "Een verzameling herbruikbare componenten en richtlijnen voor consistent design", correct: true },
                { text: "Alleen één ontwerp", correct: false },
                { text: "Alleen kleuren", correct: false },
                { text: "Alleen lettertypes", correct: false }
            ]
        },
        {
            question: "Wat is 'micro-interactie'?",
            answers: [
                { text: "Kleine, subtiele interacties die feedback geven aan gebruikers", correct: true },
                { text: "Alleen grote animaties", correct: false },
                { text: "Alleen statische elementen", correct: false },
                { text: "Alleen tekst", correct: false }
            ]
        },
        {
            question: "Hoe bespreek je 'performance' in design?",
            answers: [
                { text: "Hoe snel en efficiënt een ontwerp werkt en laadt", correct: true },
                { text: "Alleen hoe mooi een ontwerp is", correct: false },
                { text: "Alleen hoe groot een ontwerp is", correct: false },
                { text: "Alleen de kleuren van een ontwerp", correct: false }
            ]
        },
        {
            question: "Wat betekent 'scalability' in design?",
            answers: [
                { text: "Hoe goed een ontwerp kan groeien en zich aanpassen aan verschillende behoeften", correct: true },
                { text: "Alleen de grootte van elementen", correct: false },
                { text: "Alleen de kleur van elementen", correct: false },
                { text: "Alleen de vorm van elementen", correct: false }
            ]
        }
    ]
};


