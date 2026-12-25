'use strict';

/* ============================================================
   Telc B2 Mündlich Trainer – Teil 1, Teil 2 und Teil 3
   Offline, kein Login, kein Backend.
   Speichert in localStorage; Export/Import als JSON-Datei.
   ============================================================ */

const STORAGE_KEY = 'telc-b2-muendlich-trainer-v1';
/* Bei neuer Start-Datenbasis erhöhen: Texte/Aufgaben werden dann neu geladen, Themen bleiben. */
const DATA_VERSION = 2;

/* ---------- Redemittel Teil 1 ---------- */
const REDEMITTEL = [
  {
    group: 'Einleitung',
    items: [
      'Ich möchte heute über das Thema „…“ sprechen.',
      'Mein Thema lautet …',
      'Ich habe dieses Thema gewählt, weil …',
      'Ich werde zuerst von meinen Erfahrungen berichten und dann Vor- und Nachteile nennen.',
    ],
  },
  {
    group: 'Über Erfahrungen berichten',
    items: [
      'Ich habe die Erfahrung gemacht, dass …',
      'Als ich … war, habe ich …',
      'Ich erinnere mich noch gut daran, wie …',
      'Bei mir persönlich ist es so, dass …',
      'In meinem Fall war es so, dass …',
    ],
  },
  {
    group: 'Beispiele geben',
    items: [
      'Ein Beispiel dafür ist …',
      'Zum Beispiel habe ich …',
      'Das zeigt sich zum Beispiel daran, dass …',
      'Ich kann das gut an einem Erlebnis erklären: …',
    ],
  },
  {
    group: 'Vor- und Nachteile nennen',
    items: [
      'Ein Vorteil ist, dass …',
      'Ein Nachteil ist, dass …',
      'Auf der einen Seite …, auf der anderen Seite …',
      'Andererseits sollte man nicht vergessen, dass …',
    ],
  },
  {
    group: 'Vergleichen',
    items: [
      'Im Vergleich zu …',
      'Früher war es so, dass …, heute dagegen …',
      'Während …, ist es bei … anders.',
    ],
  },
  {
    group: 'Meinung und Bewertung',
    items: [
      'Meiner Meinung nach …',
      'Ich persönlich finde, dass …',
      'Ich halte das für sinnvoll, weil …',
      'Ich bin der Ansicht, dass …',
    ],
  },
  {
    group: 'Schluss und Rückfragen',
    items: [
      'Zusammenfassend kann man sagen, dass …',
      'Damit bin ich am Ende meiner Präsentation.',
      'Vielen Dank für Ihre Aufmerksamkeit. Habt ihr noch Fragen dazu?',
      'Wie ist das bei dir? Hast du ähnliche Erfahrungen gemacht?',
    ],
  },
];

/* ---------- Selbstcheck Teil 1 ---------- */
const CHECKS = [
  'Ich habe das Thema genannt und kurz meine Gliederung erklärt.',
  'Ich habe von eigenen Erfahrungen berichtet.',
  'Ich habe mindestens ein Beispiel gegeben.',
  'Ich habe Vor- und Nachteile genannt.',
  'Ich habe meine Meinung mit einer Begründung gesagt.',
  'Ich habe einen Schluss formuliert.',
  'Ich habe frei gesprochen und nicht abgelesen.',
  'Ich habe B2-Grammatik benutzt (z. B. Konjunktiv II, Passiv, Nebensätze).',
  'Ich habe etwa 1,5 Minuten gesprochen.',
];

/* ---------- Start-Themen Teil 1 ---------- */
const SEED_TOPICS = [
  {
    title: 'Reisen und Urlaub',
    modelAnswer:
      'Ich möchte heute über das Thema „Reisen und Urlaub“ sprechen. Ich habe dieses Thema gewählt, weil ich sehr gern reise und viele schöne Erinnerungen daran habe.\n\n' +
      'Ich habe die Erfahrung gemacht, dass Reisen meinen Horizont erweitert. Als ich vor drei Jahren mit meiner Familie in Italien war, habe ich nicht nur das Meer und das gute Essen genossen, sondern auch viel über die Kultur und die Menschen dort gelernt. Ein Beispiel dafür ist, dass wir bei einer einheimischen Familie gewohnt haben. Dadurch habe ich gemerkt, wie wichtig es ist, eine Fremdsprache zu sprechen.\n\n' +
      'Natürlich hat Reisen auch Nachteile. Auf der einen Seite lernt man neue Orte kennen und erholt sich gut. Auf der anderen Seite kostet ein Urlaub viel Geld, und manchmal ist es stressig, weil man den Zug oder das Flugzeug nehmen muss. Außerdem ist der Tourismus für viele Städte eine Belastung für die Umwelt.\n\n' +
      'Meiner Meinung nach sollte man trotzdem regelmäßig verreisen, weil die gemeinsame Zeit mit der Familie oder mit Freunden einfach wertvoll ist. Zusammenfassend kann ich sagen, dass Reisen für mich die schönste Art ist, Neues zu entdecken. Vielen Dank für Ihre Aufmerksamkeit. Habt ihr noch Fragen dazu?',
  },
  { title: 'Sport und Fitness', modelAnswer: '' },
  { title: 'Musik und Konzerte', modelAnswer: '' },
  { title: 'Soziale Medien', modelAnswer: '' },
  { title: 'Umwelt und Umweltschutz', modelAnswer: '' },
  { title: 'Beruf und Arbeitswelt', modelAnswer: '' },
  { title: 'Ernährung und gesundes Essen', modelAnswer: '' },
];

/* ---------- Start-Texte Teil 2 (GermanJoin, 66 Texte) ---------- */
const SEED_TEXTS = [
  {
    title: "Wie entwickelt sich das Rauchen in Deutschland?",
    body: "Rauchen ist etwas, was Erwachsene und Filmstars tun und Kinder nicht dürfen. Kein Wunder, dass das Rauchen eine geradezu magische Anziehung auf Jugendliche ausübt! Nach dem Motto: „Seht her, jetzt bin ich auch erwachsen und kann tun und lassen, was ich will!“ Doch Raucher in der Werbung wirken schick, kühl und lässig, Raucher in der Wirklichkeit eher schwach, nervös und kränklich. Der ganze Zauber entpuppt sich als Illusion. Reingefallen? Du auch? Wie entwickelt sich das Rauchen in Deutschland? Es gibt insgesamt zwar immer weniger Raucher (ca. 21 Millionen), doch die Zahl der gerauchten Zigaretten nimmt weiterhin zu! Jugendliche fangen immer früher mit dem Rauchen an. Die Zahl der rauchenden Mädchen und Frauen hat sich erhöht. Was ist schuld daran, dass man die erste Zigarette ausprobiert? Die rauchenden Freunde üben Druck aus (Mutprobe ...). Man versucht, dadurch das geringe Ansehen innerhalb einer Gruppe auszugleichen oder anzuheben. Da seine Eltern und Geschwister schon seit Langem rauchen, hält man es für selbstverständlich und macht es nach. Man wird rauchenden Prominenten aus den Medien nacheifern, da sie einem als Vorbild dienen. Man lässt sich durch die geschickte Werbung verführen. Gerade in den Filmen kommen die rauchenden Hauptfiguren kühl rüber, und man wird es ihnen nachtun. Man wird zeigen, dass man erwachsen ist und tun und lassen kann, was einem die Eltern verbieten; man raucht aus Trotz und Protest erst recht. Man möchte durch das Rauchen seine persönliche Unsicherheit überspielen. Man ist einfach neugierig, wie es schmeckt.",
    modelAnswer: "A: In dem Text geht es darum, warum Jugendliche mit dem Rauchen anfangen. Es heißt, es gibt zwar weniger Raucher, aber Jugendliche fangen immer früher an. Hat dich das überrascht?\n\nB: Ehrlich gesagt nicht. Ich glaube, der wichtigste Grund ist der Druck in der Gruppe. Wenn alle Freunde rauchen, ist es schwer, Nein zu sagen. Das habe ich in meiner Schulzeit selbst erlebt.\n\nA: Das kann ich mir vorstellen. Im Text werden aber noch andere Gründe genannt, zum Beispiel die Eltern als Vorbild. Wer zu Hause sieht, dass die Eltern rauchen, findet es normal.\n\nB: Da stimme ich dir zu. Weniger überzeugt bin ich von dem Argument mit der Werbung. Bei uns ist Tabakwerbung inzwischen stark eingeschränkt. Ich denke, Filme und soziale Medien spielen heute eine größere Rolle.\n\nA: Das ist ein guter Punkt. Wenn die coolen Hauptfiguren in Serien rauchen, wirkt das attraktiv. Der Text sagt ja auch, dass Raucher in der Wirklichkeit eher nervös und kränklich wirken.\n\nB: Genau, und das ist der Widerspruch. Aber was kann man dagegen tun? Verbote allein helfen meiner Meinung nach nicht, weil viele Jugendliche gerade aus Protest rauchen.\n\nA: Das sehe ich ähnlich. Ich halte Aufklärung in der Schule für wichtig, aber nicht mit erhobenem Zeigefinger. Besser wäre es, wenn ehemalige Raucher erzählen, wie schwer es war, wieder aufzuhören.\n\nB: Gute Idee. Und man sollte das Selbstbewusstsein der Jugendlichen stärken. Wer sich in der Gruppe sicher fühlt, braucht keine Zigarette, um anerkannt zu werden.\n\nA: Stimmt, zum Beispiel durch Sport oder Theater-AGs. Ich finde außerdem, dass Zigaretten teurer werden sollten. Für Jugendliche mit wenig Taschengeld ist der Preis ein starkes Argument.\n\nB: Da bin ich nicht ganz sicher. Dann kaufen manche vielleicht billige Zigaretten auf dem Schwarzmarkt. Aber insgesamt sind wir uns ja einig: Man muss bei den Gründen ansetzen, nicht nur bei Verboten.\n\nA: Ja, das fasst es gut zusammen: Vorbilder, Aufklärung durch Betroffene und mehr Selbstbewusstsein sind wichtiger als Verbote.",
  },
  {
    title: "Verbot von Gewaltspielen – pro und kontra",
    body: "Nachdem sich in Deutschland mehrere Male Amokläufe ereigneten, bei denen die Täter Jugendliche waren, die teilweise noch zur Schule gingen, wurde von Lehrern und Politikern das Verbot gewaltverherrlichender Computerspiele gefordert. Doch abgesehen davon, dass ein solches Verbot kaum umsetzbar ist, ist unklar, ob es überhaupt Sinn ergibt und Gewalttaten verringern oder gar vermeiden würde. Einige Politiker meinen, dass man die globale und höchst problematische Diskussion um Gewaltausbrüche bei der jungen Generation nicht auf das bloße Verbot von Computerspielen verengen sollte. Vielmehr sollte das Gewaltphänomen breiter analysiert werden. Denn es sind komplexe Prozesse, die schließlich zu einem schrecklichen Ereignis führen können und nicht allein auf das Spielen solcher „Killerspiele“ zurückzuführen sind. Vielmehr spielt da das Umfeld des Kindes eine entscheidende Rolle, vor allem seine Eltern und Lehrer. Sie sollen für den Heranwachsenden richtige Vorbilder sein. Wenn sich das Kind einsam fühlt und zu den fraglichen Computerspielen greift, wäre es verfehlt, lediglich die Spiele für den möglichen Gewaltausbruch verantwortlich zu machen. Folglich würde ein Verbot am eigentlichen Ziel vorbeilaufen. Auf der anderen Seite bekommen Kinder in solchen Spielen virtuelle Vorbilder zu sehen. Brutale Computerspiele und Videofilme gaukeln Jugendlichen den schnellen Sieg des Stärkeren vor, und Auswege für den Verlierer bieten sie nicht. Wer andere Menschen mordet, der ist stark und wird als Gewinner geehrt. Diese Denkweisen werden vom heranwachsenden Gehirn aufgenommen und fälschlicherweise, wenn auch unter Einfluss anderer Faktoren, in die Wirklichkeit projiziert. Genau deshalb soll das Verbot ausgesprochen werden, und zwar sowohl ein Herstellungs- als auch ein Verbreitungsverbot. Das sei nach Meinung der Verbotsbefürworter notwendig, damit Jugendliche nicht zum Töten anderer Menschen motiviert werden, egal ob real oder virtuell. Würden sie im Falle einer Vernachlässigung durch Familie oder Freunde zu Freizeitaktivitäten greifen, die keine Gewalt beinhalten, so würden sie auch keine gewaltbereiten, pseudostarken Figuren vor Augen haben und viel weniger Lust verspüren, denen irgendwann ähnlich zu sein.",
    modelAnswer: "A: Der Text stellt die Frage, ob man gewaltverherrlichende Computerspiele verbieten sollte. Was ist deine Meinung dazu?\n\nB: Ich bin eher gegen ein Verbot. Wie im Text steht, wäre es kaum umsetzbar. Die Spiele kann man im Internet aus anderen Ländern herunterladen. Ein Verbot würde sie eher noch interessanter machen.\n\nA: Das ist ein wichtiges Argument. Trotzdem finde ich die andere Seite auch nachvollziehbar. In solchen Spielen wird man belohnt, wenn man andere tötet. Das kann besonders bei Kindern die Wahrnehmung beeinflussen.\n\nB: Das bestreite ich nicht. Aber der Text sagt auch, dass Gewalttaten komplexe Ursachen haben. Millionen Menschen spielen solche Spiele und werden nie gewalttätig. Entscheidend sind meiner Meinung nach das Umfeld und die Familie.\n\nA: Da hast du recht. Ein Jugendlicher, der einsam ist und keine Ansprechpartner hat, ist viel gefährdeter. Mein Neffe spielt zum Beispiel auch Actionspiele, aber er hat viele Freunde und macht Sport. Ich mache mir bei ihm keine Sorgen.\n\nB: Genau. Ich finde, statt eines Verbots brauchen wir klare Altersgrenzen, die auch kontrolliert werden. Ein Zwölfjähriger sollte solche Spiele nicht spielen.\n\nA: Einverstanden, aber die Kontrolle ist schwierig. Viele Eltern wissen gar nicht, was ihre Kinder spielen. Deshalb sollten Eltern besser informiert werden, zum Beispiel durch Elternabende in der Schule.\n\nB: Gute Idee. Und Lehrer sollten aufmerksam sein, wenn sich ein Kind zurückzieht. Schulen bräuchten mehr Psychologen und Sozialarbeiter.\n\nA: Das kostet Geld, aber es wäre sinnvoller als ein Verbot, das man nicht durchsetzen kann. Trotzdem würde ich besonders brutale Spiele für Jugendliche schwerer zugänglich machen.\n\nB: Da sind wir nicht ganz einer Meinung, aber wir sind uns einig, dass ein Verbot allein das Problem nicht löst. Wichtiger sind Altersgrenzen, informierte Eltern und mehr Unterstützung in den Schulen.\n\nA: Ja, so sehe ich das auch.",
  },
  {
    title: "Hochzeit nur zu zweit",
    body: "Für Christiane und Olaf Witte ist der Traum vom glücklichsten Tag im Leben endlich Wirklichkeit geworden. Vor drei Tagen haben sich die 29-jährige Bankkauffrau und der 30-jährige Berufsschullehrer aus dem hessischen Marburg das Ja-Wort gegeben. „Verheiratet zu sein ist ein unbeschreiblich schönes Gefühl. Wir sind sehr glücklich“, erzählt Christiane Witte. Auch Olaf Witte schwelgt in Erinnerungen: „Die Hochzeitszeremonie war fantastisch. Es war genau so, wie wir uns das vorgestellt und gewünscht haben.“ Es war eine Hochzeit ohne Gäste. Nur ein Standesbeamter und ein Fotograf begleiteten das Brautpaar an diesem besonderen Tag. Geheiratet wurde weit weg von zu Hause, im 400 Kilometer entfernten Sankt Peter-Ording an der Nordseeküste. Familie und Freunde waren nicht eingeladen. „Unsere Eltern denken, wir würden in Norddeutschland Urlaub machen. Wir hoffen, dass sie nicht allzu sehr enttäuscht sind und unsere Entscheidung akzeptieren“, gesteht Olaf Witte. Was die Hochzeitsfeierlichkeiten und die Flitterwochen gekostet haben? Etwa 1.800 Euro haben die beiden für alles eingeplant. Mit ihrem Wunsch, bescheiden zu heiraten, sind Christiane und Olaf Witte nicht allein. Während für die Deutschen in vielen Bereichen das Beste gerade gut genug ist, zeigen sie sich beim Thema Hochzeit von ihrer sparsamen Seite. Viele Paare wünschen sich statt Feierlichkeiten im großen Stil eine Eheschließung im kleinen Kreis ohne großen finanziellen Aufwand. 38 Prozent würden höchstens 5.000 Euro für den schönsten Tag ihres Lebens ausgeben. Neun Prozent der Deutschen ist die eigene Hochzeit sogar nur bis zu 1.000 Euro wert. Das sind Ergebnisse einer aktuellen Umfrage der CreditPlus Bank AG. Indessen genießt Familie Witte vor Ort ihre Hochzeitsreise. Geplant sind Tagesausflüge in die nähere Umgebung, romantische Spaziergänge am Strand und Wattwanderungen. Zwei Wochen pures Glück und Entspannung – aber ob sich Familie und Freunde wirklich mit den beiden freuen können, wenn sie von ihrer Hochzeitsreise zurückkommen?",
    modelAnswer: "A: In dem Text heiratet ein Paar ganz allein, nur mit einem Standesbeamten und einem Fotografen. Die Eltern wissen nicht einmal davon. Wie findest du das?\n\nB: Ich verstehe den Wunsch, nicht so viel Geld auszugeben. Eine große Hochzeit kann sehr teuer sein. Aber die Familie gar nicht einzuladen und ihr nichts zu sagen, finde ich ehrlich gesagt verletzend.\n\nA: Ich sehe das etwas anders. Die Hochzeit ist ein Tag für das Paar. Wenn sie es ruhig und romantisch möchten, ist das ihr gutes Recht. Viele Paare stehen bei großen Feiern unter enormem Stress.\n\nB: Das stimmt. Bei der Hochzeit meiner Cousine gab es zweihundert Gäste. Am Ende war sie völlig erschöpft und hat kaum etwas vom Tag gehabt. Trotzdem: Die Eltern freuen sich doch auch auf diesen Tag.\n\nA: Da hast du recht. Vielleicht wäre ein Kompromiss gut: standesamtlich im kleinen Kreis mit den engsten Familienmitgliedern und danach ein einfaches Fest, zum Beispiel ein Grillabend im Garten.\n\nB: Das finde ich eine gute Lösung. So bleibt es günstig und persönlich, und niemand fühlt sich ausgeschlossen. Interessant fand ich, dass laut der Umfrage im Text so viele Deutsche sparsam heiraten möchten.\n\nA: Ja, das hat mich auch überrascht. In meinem Heimatland ist das ganz anders. Dort feiert man oft mit sehr vielen Gästen, und die Familie würde es nie akzeptieren, nicht eingeladen zu werden.\n\nB: Das zeigt, wie stark solche Entscheidungen von der Kultur abhängen. Was meinst du, sollte das Paar es den Eltern wenigstens vorher sagen?\n\nA: Auf jeden Fall. Ich würde offen erklären, warum man allein heiraten möchte. Dann haben die Eltern die Chance, die Entscheidung zu verstehen, statt sich hintergangen zu fühlen.\n\nB: Genau, Ehrlichkeit ist hier das Wichtigste. Also: Eine kleine Hochzeit ist eine gute Idee, aber man sollte die Familie einbeziehen oder zumindest offen informieren.\n\nA: Da sind wir uns einig.",
  },
  {
    title: "Solarium im Winter – gut für die Gesundheit?",
    body: "Menschen brauchen Sonnenlicht fürs Wohlbefinden. Wenn im Winter die Sonne nur kurz scheint, wirkt sich das oft negativ aus. Nicht umsonst neigen immer mehr Menschen in Nordeuropa im Winter zu Depressionen und Lustlosigkeit. Doch nicht nur für das Wohlbefinden ist Sonnenlicht wichtig, sondern auch für die Produktion von Vitamin D. Also hat ein Solarium nur Vorteile? Nein, warnen zum Beispiel Ärzte, man muss – wie auch bei der echten Sonne – vorsichtig sein. Genau wie die natürliche Sonne kann Licht im Solarium Hautzellen schädigen und Hautkrebs auslösen. Auch Gesundheitsorganisationen und Krankenkassen warnen vor Solarienbesuchen zu kosmetischen Zwecken. Außerdem sind manche Geräte gefährlich, denn der Anteil an gesundheitsschädigenden Strahlen ist zu hoch. Wählen Sie lieber ein Gerät mit niedriger Strahlenbelastung. Dann müssen Sie auch keine Angst haben, im Winter plötzlich wie ein Brathähnchen auszusehen. Besonders Kinder und Jugendliche sind aufgrund ihrer empfindlichen Haut gefährdet und sollen gar nicht ins Solarium gehen. Auch Menschen mit sehr heller oder empfindlicher Haut sollen sich nicht dem künstlichen Licht im Solarium aussetzen. Aus diesen Gründen gehen viele Deutsche im Winter in das Sonnenstudio oder Solarium. Die meisten Besucher nutzen das Solarium jedoch, um immer so schön braun zu sein wie nach einem Spanienurlaub.",
    modelAnswer: "A: Der Text beschäftigt sich mit der Frage, ob ein Solarium im Winter gut für die Gesundheit ist. Gehst du manchmal ins Solarium?\n\nB: Nein, nie. Ich habe immer gehört, dass es gefährlich für die Haut ist. Der Text bestätigt das ja: Das künstliche Licht kann wie die echte Sonne Hautkrebs auslösen.\n\nA: Das stimmt. Andererseits schreibt der Text auch, dass viele Menschen im Winter zu wenig Licht bekommen und deshalb müde oder sogar depressiv werden. Das kenne ich von mir selbst. Im Februar fehlt mir die Sonne sehr.\n\nB: Das kann ich verstehen. Aber dagegen gibt es bessere Möglichkeiten. Man kann jeden Tag in der Mittagspause spazieren gehen, auch wenn es bewölkt ist. Das Tageslicht ist trotzdem viel heller als das Licht in Räumen.\n\nA: Ja, und es gibt spezielle Tageslichtlampen ohne UV-Strahlung. Eine Kollegin von mir benutzt so eine Lampe morgens beim Frühstück und sagt, es hilft ihr.\n\nB: Das finde ich eine gute Alternative. Und beim Vitamin D sollte man lieber mit dem Arzt sprechen. Er kann messen, ob man wirklich zu wenig hat, und eventuell Tabletten empfehlen.\n\nA: Einverstanden. Am Ende des Textes steht übrigens, dass die meisten gar nicht wegen der Gesundheit ins Solarium gehen, sondern um braun zu sein. Das finde ich eigentlich das größere Problem.\n\nB: Genau. Dieses Schönheitsideal ist gefährlich. Besonders Jugendliche sollten gar nicht ins Solarium. Ich finde es richtig, dass das bei uns für Minderjährige verboten ist.\n\nA: Da stimme ich zu. Man müsste vielleicht auch mehr darüber informieren, dass gebräunte Haut eigentlich geschädigte Haut ist.\n\nB: Ja. Zusammengefasst: Gegen den Lichtmangel im Winter gibt es gesündere Mittel als das Solarium, zum Beispiel Spaziergänge, Tageslichtlampen und eine Beratung beim Arzt.\n\nA: Und wer trotzdem ins Solarium geht, sollte es selten tun und ein Gerät mit niedriger Strahlung wählen, wie es im Text empfohlen wird.",
  },
  {
    title: "Elektroautos – Verkehrsmittel der näheren Zukunft?",
    body: "Elektroautos werden in den nächsten Jahren mehr und mehr auf Deutschlands Straßen Einzug halten. Welche Vor- und Nachteile haben Elektroautos aber eigentlich? Vorteilhaft sind die niedrigen Verbrauchskosten, die bei einem Elektroauto anfallen. Mit circa 1,50 Euro können Sie bis zu 100 Kilometer fahren. Und auch die sonstigen Kosten wie Kfz-Steuer und Kfz-Versicherung fallen deutlich geringer aus. Das heißt, hier können Sie sparen, wenn Sie ein Elektroauto kaufen. Ein weiterer Vorteil liegt in der Umweltfreundlichkeit, da das Auto keinerlei schädliche Abgase produziert. Auch die Lärmbelästigung wird gesenkt, da Elektromobile im Betrieb kaum Geräusche erzeugen. Hier sehen Verkehrsexperten aber gleichzeitig auch einen Nachteil: Dadurch, dass wir es gewohnt sind, uns im Straßenverkehr an Geräuschen zu orientieren, könnte es mehr Unfälle mit Elektroautos geben, weil sie überhört werden. Ein weiterer Nachteil von Elektroautos ist die kurze Akku-Lebensdauer. Die Akkus halten bislang im Schnitt nur drei bis fünf Jahre, dann müssen Sie sie austauschen. Um die Akkus komplett aufzuladen, sind meist zwischen acht und zehn Stunden nötig. Es gibt aber auch die Schnellladefunktion, mit der man circa 80 Prozent der Akkus innerhalb von nur einer halben Stunde aufladen kann. Aber die Ladestationen zum Aufladen der Akkus sind in Deutschland bisher nur spärlich vorhanden. Während es finanziell günstig ist, mit Elektroautos zu fahren, ist die Anschaffung eines Elektroautos erst einmal äußerst kostspielig. Schon für kleinere Fahrzeuge zahlen Sie gerne mal um die 23.000 Euro, und für ein Fahrzeug mit vier Sitzen unter Umständen auch mehr als 40.000 Euro. Der vielfach diskutierte Nachteil von Elektroautos in Sachen Reichweite ist ebenfalls gravierend. So variiert sie je nach Modell von 80 bis 300 Kilometern pro Vollladung. Der Kauf eines Elektromobils ist derzeit also eher dann empfehlenswert, wenn Sie sich oft in einem Radius von etwa 80 Kilometern von Ihrem Wohnsitz fortbewegen.",
    modelAnswer: "A: In dem Text werden Vor- und Nachteile von Elektroautos vorgestellt. Würdest du dir ein Elektroauto kaufen?\n\nB: Im Moment eher nicht. Ich fahre oft zu meinen Eltern, das sind fast 400 Kilometer. Laut Text liegt die Reichweite zwischen 80 und 300 Kilometern. Dann müsste ich unterwegs lange laden.\n\nA: Das ist verständlich. Allerdings sind die Angaben im Text wahrscheinlich nicht mehr ganz aktuell. Neuere Modelle schaffen deutlich mehr. Aber für deine Strecke wäre es immer noch unpraktisch.\n\nB: Genau. Für dich in der Stadt ist es vielleicht anders. Du fährst ja jeden Tag nur kurze Strecken zur Arbeit.\n\nA: Ja, für mich wäre es ideal. Die niedrigen Kosten pro Kilometer und die geringere Steuer sind große Vorteile. Und es gibt keine Abgase, das ist für die Luft in der Stadt wichtig.\n\nB: Das stimmt, wobei man auch bedenken muss, wie der Strom produziert wird. Wenn er aus Kohlekraftwerken kommt, ist das Auto nicht wirklich umweltfreundlich.\n\nA: Ein berechtigter Einwand. Deshalb sollte man Ökostrom nutzen. Mich stört eher der hohe Kaufpreis. Für viele Familien ist ein Elektroauto einfach zu teuer.\n\nB: Da bin ich ganz deiner Meinung. Der Staat müsste den Kauf stärker unterstützen und vor allem mehr Ladestationen bauen. Ohne Ladestationen kaufen die Leute keine Elektroautos.\n\nA: Interessant fand ich den Punkt mit dem Lärm. Elektroautos sind so leise, dass Fußgänger sie überhören können. Daran hatte ich nie gedacht.\n\nB: Ich auch nicht. Vielleicht braucht man ein künstliches Geräusch bei langsamer Fahrt. Also, unser Fazit: Elektroautos sind ideal für kurze Strecken in der Stadt, aber für lange Fahrten fehlen noch Reichweite und Ladestationen.\n\nA: Und damit sich mehr Menschen eins leisten können, müssen die Preise sinken oder der Staat muss helfen. Dann sind Elektroautos wirklich die Zukunft.",
  },
  {
    title: "Arbeiten bis 75 – eine utopische Vorstellung?",
    body: "Das Rentensystem in seiner derzeitigen Form ist auf Dauer nicht finanzierbar. Doch ist „Arbeiten bis 75“ die Lösung? In der Debatte um das Renteneintrittsalter wird stets darauf hingewiesen, dass in Deutschland wie auch im übrigen Europa die Rente im Durchschnitt deutlich vor dem gesetzlichen Rentenalter angetreten wird. Es sei gar nicht notwendig, das Rentenalter zu erhöhen; es würde reichen, es auch tatsächlich einzuhalten. Dem kann man entgegenhalten, dass das Pensionssystem vor 100 Jahren eingeführt wurde und dringend angepasst werden muss. Die Lebenserwartung ist seit den 1970er Jahren von 70 auf 81 Jahre angestiegen, und der Rentenzeitraum hat sich von sieben auf 23 Jahre verlängert. Diesen veränderten Gegebenheiten sollte Rechnung getragen werden. Doch schon jetzt haben es ältere Arbeitnehmer schwer, eine Beschäftigung zu finden. Spätestens ab 50 gelten Arbeitslose als kaum vermittelbar. Zudem kann nicht jeder bis ins hohe Alter arbeiten. Auch wenn die Menschen heute länger gesund bleiben, steigt die Neigung zu Krankheiten ab 65 dennoch stark an. Deshalb empfehlen viele Experten, das Rentenalter flexibel zu gestalten. Die Menschen sollen selbst entscheiden, wann sie in Rente gehen – mit entsprechenden Zuschlägen oder Abschlägen. So bringe man Menschen eher dazu, länger zu arbeiten, als mit Modellen, die nur die Zahl der Frührentner und Arbeitslosen in die Höhe schrauben. Skeptiker bezweifeln, dass eine Flexibilisierung die Lösung sein kann. Bei einer Nicht-Anpassung des gesetzlichen Rentenantrittsalters an die Lebenserwartung würde der Staat Milliarden weniger einnehmen. Zudem müsse auch das Eintrittsalter von Frauen an jenes der Männer angeglichen werden. Durch die längere Arbeitszeit hätten Frauen die Chance, beruflich Karriere zu machen und trotzdem eine Familie zu haben. Auch das Auftreten eines Pensionsschocks könnte durch einen späteren Renteneintritt verringert werden. Körperlich und geistig agile Personen könnten ihr Wissen an die Jungen weitergeben und sich noch gebraucht fühlen.",
    modelAnswer: "A: In dem Text geht es darum, ob man in Zukunft bis 75 arbeiten muss. Das klingt für mich zuerst erschreckend. Wie siehst du das?\n\nB: Mir geht es ähnlich. Aber der Text nennt gute Gründe: Die Menschen leben viel länger, und die Rente dauert heute im Durchschnitt 23 Jahre statt sieben. Das muss irgendwie finanziert werden.\n\nA: Das stimmt, aber nicht jeder kann so lange arbeiten. Ein Dachdecker oder eine Pflegerin kann mit 70 körperlich oft nicht mehr. Bei einem Bürojob ist das etwas anderes.\n\nB: Da hast du völlig recht. Deshalb finde ich den Vorschlag mit dem flexiblen Rentenalter gut. Jeder entscheidet selbst, wann er aufhört, und bekommt dann mehr oder weniger Rente.\n\nA: Im Prinzip ja. Aber wer körperlich schwer arbeitet, verdient oft wenig. Wenn er früher aufhören muss, bekommt er auch noch weniger Rente. Das finde ich ungerecht.\n\nB: Guter Punkt. Für solche Berufe müsste es Ausnahmen geben. Ein anderes Problem steht auch im Text: Ältere Arbeitnehmer finden kaum eine Stelle. Was nützt ein späteres Rentenalter, wenn man mit sechzig keinen Job bekommt?\n\nA: Genau das erlebt gerade mein Onkel. Er ist 58, hat seine Stelle verloren und bekommt nur Absagen, obwohl er viel Erfahrung hat.\n\nB: Das ist schade, denn ältere Menschen haben viel Wissen. Firmen sollten sie gezielt einstellen und ihre Erfahrung nutzen, zum Beispiel als Mentoren für junge Kollegen.\n\nA: Das finde ich eine gute Idee, das steht ja auch am Ende des Textes. Vielleicht wäre auch Teilzeit für Ältere eine Lösung. Man arbeitet weniger, bleibt aber aktiv.\n\nB: Ja, ein langsamer Übergang ist besser als ein plötzlicher „Pensionsschock“. Unser Fazit wäre also: Ein starres Rentenalter von 75 halten wir nicht für sinnvoll, aber flexible Modelle mit Ausnahmen für schwere Berufe schon.\n\nA: Und die Unternehmen müssen älteren Menschen eine echte Chance geben.",
  },
  {
    title: "Haustausch",
    body: "Dass es in dem Low-Budget-Feriendomizil weder ein Buffet noch eine Poollandschaft gibt, muss kein Nachteil sein. Der große Vorteil für den Familienurlaub ist, dass Sie auf keine anderen Hotelgäste oder Campingplatzbesucher Rücksicht nehmen müssen. Außerdem können Sie den Ferienort so erkunden, als würden Sie selbst dort wohnen. Das ist vor allem dann aufregend, wenn beide Tauschpartner möglichst weit voneinander entfernt leben, idealerweise sogar in verschiedenen Ländern. So können Sie den Alltag hinter sich lassen und das Leben in einer anderen Kultur kennenlernen. Neben den sehr geringen Kosten besteht der Reiz eines Haustauschs also vor allem in dem Abenteuer, sich auf etwas Neues einzulassen. Voraussetzung zum Haustausch: Vertrauen. Was für manche Menschen einen Vorteil darstellt, ist für andere ein gravierender Nachteil: Dadurch, dass Sie nicht genau wissen, worauf Sie sich einlassen, können Sie auch Pech beim Haustausch haben. Um zu vermeiden, dass Sie am Ferienort aus allen Wolken fallen, weil Ihnen die Einrichtung nicht zusagt oder Sie andere Hygienestandards haben, sollten Sie von Ihrem Tauschpartner nicht nur Adressen, sondern auch Fotos verlangen. Telefonieren Sie am besten ausführlich und legen Sie klare Regeln für den Familienurlaub im fremden Heim fest. Juristische Nachteile sind schwerwiegend: Der größte Nachteil des Haustauschtrends sind juristische Fallstricke: Da keine Verträge zwischen den beiden Parteien geschlossen werden, bleibt die Haftungsfrage ungeklärt. Im Klartext: Geht etwas kaputt oder verloren, besteht die Gefahr, dass Sie auf dem Schaden sitzen bleiben. Das jeweilige Webportal, das lediglich als Vermittler auftritt, kann nicht belangt werden. Und da die Verabredung zum Haustausch anonym via E-Mail vonstattengeht, bestehen auch kaum Möglichkeiten zur Prävention. Die Portale wollen an dem Problem arbeiten. Bis dahin sind Vertrauen und Menschenkenntnis Ihre einzige Möglichkeit, böse Überraschungen zu verhindern.",
    modelAnswer: "A: Der Text beschreibt den Haustausch als Urlaubsform. Man wohnt im Haus einer fremden Familie, und die wohnt in deinem Haus. Könntest du dir das vorstellen?\n\nB: Ehrlich gesagt hätte ich ein ungutes Gefühl. Fremde Leute in meiner Wohnung, mit all meinen persönlichen Sachen? Das wäre mir unangenehm.\n\nA: Das verstehe ich. Ich finde die Idee trotzdem reizvoll. Man spart die Kosten für ein Hotel, und man lebt wie ein Einheimischer. So lernt man eine fremde Kultur viel besser kennen als in einem Hotel.\n\nB: Das ist ein großer Vorteil, besonders für Familien. Mit Kindern ist ein Haus mit Garten natürlich praktischer als ein Hotelzimmer. Aber der Text nennt auch ein ernstes Problem: Es gibt keinen Vertrag.\n\nA: Stimmt, wenn etwas kaputtgeht, bleibt man vielleicht auf dem Schaden sitzen. Das finde ich auch bedenklich.\n\nB: Freunde von mir haben das einmal gemacht. Die Wohnung in Portugal war schön, aber die Tauschfamilie hat bei ihnen zu Hause eine teure Vase zerbrochen und nichts gesagt.\n\nA: Ärgerlich! Wie kann man sich davor schützen? Der Text empfiehlt, viel zu telefonieren und Fotos zu verlangen. Ich würde außerdem einen kleinen schriftlichen Vertrag machen, auch wenn das Portal das nicht verlangt.\n\nB: Gute Idee. Und man könnte wertvolle Dinge vorher wegschließen. Eine Versicherung, die solche Schäden abdeckt, wäre auch sinnvoll.\n\nA: Ja, und die Portale müssten mehr Verantwortung übernehmen, zum Beispiel durch Bewertungen der Tauschpartner, wie man es von anderen Plattformen kennt.\n\nB: Das würde das Vertrauen stärken. Ich glaube, mit solchen Regeln würde ich es vielleicht doch einmal ausprobieren, aber nur mit einer Familie, die schon gute Bewertungen hat.\n\nA: Dann sind wir uns einig: Haustausch ist eine günstige und spannende Urlaubsform, aber man braucht Vertrauen, klare Absprachen und eine gute Absicherung.",
  },
  {
    title: "Ist Schulqualität messbar?",
    body: "Ob PISA, VERA oder Ländervergleich – Untersuchungen der Schulqualität sind im deutschen Bildungssystem fest verankert. Sie sollen die Schwächen und Stärken der deutschen Schulen aufzeigen. Nur: Was wird gemessen und wie nützlich sind diese Erkenntnisse? Wie lässt sich Schulqualität überhaupt messen? In Deutschland hat ein Boom an Schulleistungsmessungen eingesetzt. Zu nennen sind insbesondere die Ländervergleiche, die in der 4. und 9. Jahrgangsstufe durchgeführt werden und Leistungen von Schülerinnen und Schülern in den Fächern Deutsch, Mathematik, erster Fremdsprache (meist Englisch) und den drei Naturwissenschaften (Biologie, Chemie, Physik) erheben. Diese Tests sollen Auskunft über die Leistungsfähigkeit des allgemeinbildenden Schulsystems in den 16 Ländern der Bundesrepublik Deutschland geben. Basis sind die länderübergreifenden Bildungsstandards der Kultusminister. Diese Bildungsstandards sind in weiten Teilen so formuliert, dass sich aus ihnen unmittelbar Vorgaben für die Testentwicklung ableiten lassen. Und insofern ist klar, dass man Schulqualität messen kann. Gegner der Schulleistungsmessung machen aber geltend, dass nur das Erreichen von Lernzielen gemessen werden kann. Wenn es um die pädagogische Qualität der Schule geht, kommen wir rasch an die Grenzen des Messens. Zudem schädigt das Messen sogar die Schulqualität, weil alle nur noch auf Lernziele in einigen Fächern achten, nicht aber auf die Art der Vermittlung von Wissen oder darauf, ob schwächere Schüler die notwendige Unterstützung erhalten. Auch wird nicht gemessen, ob sich die Schüler an einer Schule wohlfühlen und was sie sonst noch lernen: Engagement im Staat, Toleranz, Teamfähigkeit usw. So stellt sich nicht nur die Frage, was eine gute Schule ist, sondern auch, ob man den Schülern durch Messen von Schulleistung nicht mehr schadet als nützt.",
    modelAnswer: "A: Der Text fragt, ob man Schulqualität überhaupt messen kann. In Deutschland gibt es ja viele Tests wie PISA oder Ländervergleiche. Was hältst du davon?\n\nB: Ich finde solche Tests grundsätzlich sinnvoll. Sie zeigen, wo ein Schulsystem Schwächen hat. Ohne Vergleich weiß man nicht, ob die Schüler genug lernen.\n\nA: Das stimmt, aber die Tests messen nur bestimmte Fächer wie Mathe, Deutsch und Englisch. Ob eine Schule gute Werte vermittelt oder schwächere Schüler unterstützt, sieht man in den Ergebnissen nicht.\n\nB: Das ist ein wichtiger Kritikpunkt, den der Text auch nennt. Eine gute Schule ist mehr als gute Testergebnisse. Das Schulklima und die Lehrer spielen eine große Rolle.\n\nA: Genau. Und ich habe die Sorge, dass Lehrer nur noch für die Tests unterrichten. Meine Schwester ist Lehrerin, und sie erzählt, dass vor den Vergleichsarbeiten wochenlang nur geübt wird.\n\nB: Das ist natürlich nicht im Sinne der Sache. Trotzdem würde ich die Tests nicht abschaffen. Man sollte sie aber anders nutzen, nämlich um Schulen zu helfen, nicht um sie unter Druck zu setzen.\n\nA: Wie meinst du das?\n\nB: Wenn eine Schule schlecht abschneidet, sollte sie mehr Geld und mehr Lehrer bekommen, statt öffentlich kritisiert zu werden. Viele Schulen haben schwierige Bedingungen, zum Beispiel viele Kinder, die noch nicht gut Deutsch sprechen.\n\nA: Das finde ich überzeugend. Zusätzlich könnte man die Qualität auf andere Weise messen, zum Beispiel durch Befragungen von Schülern und Eltern. Die wissen oft am besten, wie es in der Schule läuft.\n\nB: Gute Idee. Dann hätte man ein vollständigeres Bild. Zusammenfassend würde ich sagen: Messen ist nützlich, aber nur ein Teil der Wahrheit.\n\nA: Ja, und die Ergebnisse sollten zur Unterstützung dienen, nicht zum Bestrafen. Da sind wir uns einig.",
  },
  {
    title: "Trinkgeld geben",
    body: "Sie tragen unsere Koffer, halten uns die Tür auf, fahren uns zur angegebenen Adresse oder bedienen uns bei Tisch: In Hotels und Restaurants, beim Friseur oder im Taxi ist es üblich, den Angestellten Trinkgeld zu geben. Warum eigentlich? Weshalb sollte man Dienstleistungen, für die man ohnehin bezahlen muss, noch extra belohnen? Allgemein gilt der kleine Extrabetrag, den wir zusätzlich zur Rechnung oder für einen kleinen Dienst geben, als Anerkennung für freundlichen oder kompetenten Service. Manche sehen im Trinkgeld auch einen Anreiz für bevorzugte Behandlung oder sogar eine Art von Bestechung, vor allem, wenn es im Voraus bezahlt wird. Wo wir Trinkgeld geben, stehen wir als Person im Mittelpunkt. Wir werden persönlich angesprochen, bedient, chauffiert, verschönert. Diese Dienste sind ein kleiner Luxus, und wir bedanken uns dafür durch eine kleine Geste der Anerkennung. Dabei ist es zum Teil schwer nachvollziehbar, wer tatsächlich Trinkgeld bekommt: Der Kellnerin steht es zu, der Stewardess im Flugzeug nicht. War es früher üblich, dem Zugschaffner ein Trinkgeld zuzustecken, würde das heute niemand mehr verstehen. Tatsache ist, dass in manchen Berufen Trinkgeld als fester Bestandteil des Lohnes gilt und das Grundgehalt deshalb eher niedrig angesetzt wird. Hier sind die Angestellten auf die Großzügigkeit der Kunden angewiesen. Allerdings sollte man aus einem bescheidenen Trinkgeld nicht unmittelbar auf einen Mangel an Großzügigkeit schließen. Menschen, die selbst wenig Geld zur Verfügung haben, können auch keine großen Beträge verteilen. Als selbstverständlich sollte Trinkgeld ohnehin nicht vorausgesetzt werden. Wer sich schlecht oder unfreundlich bedient fühlt, hat auch das Recht, dies durch Verzicht auf Trinkgeld zu bekunden. Oft gibt es Unsicherheiten über die Höhe des Trinkgeldes, zumal sich die Gepflogenheiten diesbezüglich von Land zu Land unterscheiden. Es gibt auch Länder, in denen Trinkgeld nicht üblich ist. Da ist es gut, sich vor einer Reise über die jeweiligen Gewohnheiten zu informieren.",
    modelAnswer: "A: In dem Text geht es um das Trinkgeld. Der Autor fragt, warum man für eine Dienstleistung, die man sowieso bezahlt, noch extra Geld geben sollte. Gibst du immer Trinkgeld?\n\nB: Im Restaurant fast immer, etwa zehn Prozent, wenn ich zufrieden war. Für mich ist das ein Dankeschön für einen freundlichen Service.\n\nA: So sehe ich das auch. Der Text erwähnt aber einen Punkt, der mich nachdenklich macht: In manchen Berufen ist das Trinkgeld fest eingeplant, und deshalb ist das Grundgehalt niedrig.\n\nB: Ja, das finde ich problematisch. Dann hängt das Einkommen einer Kellnerin von der Laune der Gäste ab. Eigentlich müssten die Arbeitgeber faire Löhne zahlen.\n\nA: Das stimmt. Andererseits würde dann wahrscheinlich das Essen teurer. In den USA ist das Trinkgeld noch viel wichtiger. Als ich dort war, musste ich mindestens fünfzehn Prozent geben, sonst war der Kellner beleidigt.\n\nB: Das habe ich auch gehört. In Japan dagegen ist Trinkgeld sogar unhöflich. Das zeigt, wie unterschiedlich die Regeln in den Kulturen sind.\n\nA: Interessant fand ich, dass der Text sagt, man dürfe aus einem kleinen Trinkgeld nicht gleich auf Geiz schließen. Viele Menschen, die selbst wenig verdienen, können einfach nicht viel geben.\n\nB: Da hast du recht. Und manche ältere Menschen kennen die Regeln vielleicht nicht mehr so genau. Ich finde, Trinkgeld sollte immer freiwillig bleiben.\n\nA: Einverstanden. Problematisch wird es, wenn man es im Voraus gibt, um besser behandelt zu werden. Dann ist es eher eine Art Bestechung, wie im Text steht.\n\nB: Stimmt. Was wäre also die Lösung? Ich würde sagen: faire Löhne für alle Servicekräfte und Trinkgeld nur als freiwillige Anerkennung.\n\nA: Genau. Dann wäre Trinkgeld wirklich ein Dankeschön und keine Notwendigkeit.",
  },
  {
    title: "Die Schuluniform – pro und kontra",
    body: "Der Gruppenzwang unter den Jugendlichen ist ein Problem, das man mit allen möglichen Mitteln zu bekämpfen versucht. Wer die falschen Klamotten trägt, kann schnell zum Außenseiter werden. Ist die Schuluniform vielleicht eine Hilfe? Seit Jahren klagt man über die zunehmende Markenorientierung von Schülern und die damit verbundene soziale Ausgrenzung. Der dadurch entstehende soziale Druck, teure und angesagte Marken zu tragen, ist für Schülerinnen und Schüler extrem hoch und trägt nicht selten zum angespannten Arbeitsklima und zur abgeschwächten Konzentration im Unterricht bei. Wer nicht mitmachen möchte oder nicht mithalten kann, wird leicht ausgegrenzt und in einem negativen Licht betrachtet. Eine einheitliche Schulkleidung würde das Zusammengehörigkeitsgefühl der Schülerinnen und Schüler untereinander stärken. Mehrere erfolgreiche Modellversuche belegen, dass – wenn Äußerlichkeiten keine so große Rolle spielen – auch die Integration von Kindern unterschiedlicher sozialer und ökonomischer Herkunft, Nationalität und Religion verbessert werden kann. Außerdem sollen die Jugendlichen lernen, sich mehr über ihre Persönlichkeit und soziale Kompetenz zu identifizieren und weniger über ihre Kleidung. Auf der anderen Seite sind Schuluniformen kein Allheilmittel. Sie werden vorgeschlagen oder sogar eingesetzt, um viele Probleme im jugendlichen Dasein zu entschärfen. Dabei wird jedoch gerne übersehen, dass dieser Konflikt nicht so einfach zu lösen ist. Denn Aggressionen lassen sich durch Uniformen nicht verhindern, ganz im Gegenteil: Die Einführung von Uniformen verdeckt nur ein Problem, das offen besprochen und gemeinsam gelöst werden sollte. Die Vermittlung von grundlegenden Werten wie gegenseitigem Respekt oder der Akzeptanz unterschiedlicher Geschmäcker und Ansichten kann nur im Dialog mit allen Beteiligten erfolgen. Darum halten es viele für ein völlig falsches Vorgehen, den Schulen Uniformen zu verordnen.",
    modelAnswer: "A: Der Text diskutiert, ob Schuluniformen gegen Gruppenzwang und Markenwahn helfen. Hattest du in deiner Schulzeit eine Uniform?\n\nB: Ja, in meinem Heimatland war das Pflicht. Ich fand es damals langweilig, aber im Nachhinein sehe ich auch Vorteile. Niemand wurde wegen seiner Kleidung ausgelacht.\n\nA: Das ist auch das Hauptargument im Text: Wer nicht die richtigen Marken trägt, wird schnell zum Außenseiter. Eine Uniform könnte das Gemeinschaftsgefühl stärken.\n\nB: Genau. Und morgens muss man nicht lange überlegen, was man anzieht. Für Eltern mit wenig Geld ist es auch eine Entlastung, weil der Druck, teure Kleidung zu kaufen, wegfällt.\n\nA: Da bin ich nicht ganz sicher. Gute Schuluniformen kosten auch Geld, besonders wenn man mehrere Teile braucht. Und die Unterschiede zeigen sich dann eben bei Schuhen, Taschen oder Handys.\n\nB: Das stimmt, ganz verschwinden die Unterschiede nicht. Der Text sagt ja auch, dass Uniformen kein Allheilmittel sind. Aber sie können das Problem kleiner machen.\n\nA: Mich stört eher, dass die Jugendlichen ihre Persönlichkeit nicht zeigen können. In der Pubertät ist Kleidung ein wichtiger Teil der Identität.\n\nB: Ein berechtigtes Argument. Vielleicht wäre ein Kompromiss gut: keine strenge Uniform, sondern einheitliche Oberteile, zum Beispiel ein T-Shirt oder einen Pullover mit dem Schullogo, und den Rest wählt jeder selbst.\n\nA: Das gefällt mir besser. Und die Schüler könnten das Design selbst mitbestimmen. Dann tragen sie es lieber.\n\nB: Gute Idee. Wichtig ist aber auch, dass Lehrer und Eltern mit den Jugendlichen über Gruppenzwang sprechen. Kleidung ist nur ein Teil des Problems.\n\nA: Einverstanden. Also: Einheitliche Schulkleidung kann helfen, wenn die Schüler mitentscheiden dürfen, aber sie ersetzt keine Erziehung zu Toleranz.",
  },
  {
    title: "Kinder unterschätzen Gefahren von Handy und Internet",
    body: "Die EU-Kommission hat eine Befragung von Kindern und Jugendlichen zur Handy- und Internetnutzung durchgeführt. Im Ergebnis zeigt sich, dass sich die jungen Nutzer zwar selbstbewusst mit den neuen Medien auseinandersetzen, die Gefahren und Risiken allerdings unterschätzen. Dabei sind die neuen Technologien oft nicht ungefährlich, denn mit den Geräten können Gewaltspiele und pornographische Inhalte abgerufen werden. Auch Telefonterror gegen Kinder in Form von Drohungen, Erpressungen oder Beschimpfungen kommt immer häufiger vor. Und nicht zuletzt lädt die Fotofunktion von Handys zu Missbräuchen ein. Auf unbemerkt gemachten Fotos kann man sich plötzlich im Internet wiederfinden. Für Kinder und Jugendliche in Europa ist die Internet- und Handynutzung selbstverständlich geworden und im Allgemeinen sind ihnen die Gefahren in der virtuellen Welt bekannt. Bei Problemen würden sie allerdings nur als letzten Ausweg einen Erwachsenen um Hilfe bitten. Das ist das Ergebnis einer Befragung von Kindern im Alter von 9 bis 10 und von 12 bis 14 Jahren aus allen EU-Mitgliedsstaaten sowie Norwegen und Island, die im Auftrag der Europäischen Union durchgeführt wurde. Vor allem die Mobilfunknutzung wird von Kindern und Jugendlichen als gefahrlos eingestuft. Knapp 75 Prozent der 9- bis 10-Jährigen und sogar 90 Prozent der 12- bis 14-Jährigen besitzen ein Handy. Obwohl vielen der jungen Nutzer die Risiken der Handy- und Internetnutzung durchaus bewusst sind, würden die meisten versuchen, das Problem selbst oder mit Hilfe von Freunden zu lösen, und ihren Eltern nur in ernsten Fällen davon erzählen. „Ich würde allen außer meinen Eltern davon erzählen“, so ein befragtes Mädchen im Alter von 9 bis 10 Jahren aus Deutschland.",
    modelAnswer: "A: Laut dem Text unterschätzen Kinder die Gefahren von Handy und Internet. Sie kennen zwar die Risiken, würden aber erst ganz am Ende einen Erwachsenen um Hilfe bitten. Überrascht dich das?\n\nB: Nicht wirklich. Kinder haben oft Angst, dass ihnen die Eltern dann das Handy wegnehmen. Deshalb versuchen sie, Probleme allein zu lösen.\n\nA: Das ist ein wichtiger Punkt. Die Reaktion der Eltern ist entscheidend. Wenn ein Kind von einem Problem erzählt und dann bestraft wird, erzählt es beim nächsten Mal nichts mehr.\n\nB: Genau. Meine Nichte wurde in einer Chatgruppe gemobbt und hat es wochenlang niemandem gesagt. Erst als ihre Noten schlechter wurden, haben die Eltern gemerkt, dass etwas nicht stimmt.\n\nA: Das ist schlimm. Der Text nennt ja viele Gefahren: Drohungen, gewalttätige Inhalte und heimlich gemachte Fotos, die im Internet landen. Ich finde, das letzte Problem wird oft unterschätzt.\n\nB: Absolut. Viele Jugendliche denken nicht darüber nach, dass ein Foto für immer im Netz bleiben kann. Was können Eltern und Schulen tun?\n\nA: Ich halte Medienerziehung in der Schule für sehr wichtig, und zwar schon in der Grundschule. Die Kinder sollten lernen, wie man sich schützt und an wen man sich wenden kann.\n\nB: Einverstanden. Und die Eltern sollten sich selbst informieren und mit ihren Kindern offen sprechen, ohne sofort mit Verboten zu reagieren. Technische Filter können bei jüngeren Kindern zusätzlich helfen.\n\nA: Filter finde ich nur begrenzt sinnvoll. Ältere Kinder umgehen sie schnell. Wichtiger ist Vertrauen. Vielleicht helfen auch ältere Schüler als Ansprechpartner, sogenannte Medienscouts.\n\nB: Das ist eine gute Idee, weil Kinder mit Gleichaltrigen oft offener sprechen. Also: Medienerziehung früh beginnen, Eltern informieren und Vertrauen schaffen.\n\nA: Genau. Dann holen sich Kinder hoffentlich früher Hilfe, bevor aus einem kleinen Problem ein großes wird.",
  },
  {
    title: "Fernsehen macht Kinder dumm",
    body: "Wer als Kind viel fernsieht, erreicht als junger Erwachsener einen schlechteren Schulabschluss als jene, die seltener fernsehen. Neue Studien bestätigen zudem: Je früher Kinder vor dem Fernsehgerät sitzen, desto schwächer sind ihre späteren Lernerfolge. Und: Kinder mit einem Fernsehgerät in ihrem Zimmer haben durchschnittlich schlechtere Noten als Gleichaltrige ohne eigenen TV-Anschluss. Ein zu früher und zu häufiger Fernsehkonsum hat, da sind sich die Experten einig, einen negativen Einfluss auf die Gesundheit der Kinder. Denn der passive Fernsehkonsum verführt die Kinder zu körperlicher Inaktivität. Außerdem kommen Fernsehen konsumierende Kinder früher in Kontakt mit Alkohol, Tabak und anderen Drogen. Neue Studien bestätigen nun eine oft geäußerte, aber bislang nicht belegte Vermutung: dass sich der TV-Konsum schädlich auf die Bildung von Kindern auswirkt. Jene, die als Kinder am meisten vor dem Fernsehgerät gesessen hatten (mehr als drei Stunden pro Tag), hatten öfter keinen Schulabschluss, während die mit dem niedrigsten TV-Konsum in der Kindheit später die häufigsten Universitätsabschlüsse aufweisen konnten – unabhängig vom IQ und von den sozioökonomischen Gegebenheiten. Das Deutsche Grüne Kreuz e. V. rät daher zu einem gemäßigten Konsum von Filmen oder Computerspielen. Bis zu einer Stunde täglich ist akzeptabel. Hausaufgaben sollten auf keinen Fall vor dem Fernseher gemacht werden. Bilder und Ton lenken viel zu sehr ab. Das Gehirn kann sich so die Inhalte des Lehrstoffes nicht lange merken, das Büffeln war umsonst. Eine Stunde vor dem Schlafengehen sind Fernsehen oder Computer ebenfalls tabu.",
    modelAnswer: "A: Die Überschrift des Textes ist ziemlich provokant: „Fernsehen macht Kinder dumm“. Laut den Studien im Text erreichen Kinder, die viel fernsehen, später schlechtere Schulabschlüsse. Was meinst du dazu?\n\nB: Ich finde die Überschrift übertrieben. Fernsehen an sich macht nicht dumm. Es kommt darauf an, was und wie viel man sieht. Es gibt auch gute Dokumentationen und Wissenssendungen für Kinder.\n\nA: Da hast du recht, die Inhalte sind wichtig. Aber der Text betont die Menge: Kinder, die mehr als drei Stunden täglich vor dem Bildschirm sitzen, haben weniger Zeit für Bewegung, Lesen und Freunde.\n\nB: Das stimmt. Drei Stunden sind wirklich viel. Und ein Fernseher im Kinderzimmer finde ich auch keine gute Idee, weil die Eltern dann gar keine Kontrolle mehr haben.\n\nA: Genau. Bei uns gab es früher eine klare Regel: eine Sendung am Tag, und das gemeinsam mit den Eltern. So konnten wir auch über das Gesehene sprechen.\n\nB: Das finde ich vorbildlich. Heute ist das Problem aber eher das Smartphone und Videos im Internet. Da ist die Kontrolle noch schwieriger als beim Fernsehen.\n\nA: Stimmt, der Text ist da vielleicht nicht mehr ganz aktuell. Die Empfehlung, höchstens eine Stunde pro Tag, gilt aber auch für Handy und Tablet.\n\nB: Und Hausaufgaben vor dem Bildschirm, wie im Text erwähnt, sind eine schlechte Idee. Man kann sich nicht konzentrieren.\n\nA: Was können Eltern also tun? Ich denke, Regeln sind wichtig, aber die Eltern müssen auch Vorbild sein. Wenn sie selbst den ganzen Abend vor dem Fernseher sitzen, wirken Verbote unglaubwürdig.\n\nB: Da stimme ich dir völlig zu. Und man sollte attraktive Alternativen anbieten: Sport, Bücher, Spiele mit der Familie. Kinder schauen oft nur fern, weil sie sich langweilen.\n\nA: Also unser Fazit: Nicht das Fernsehen an sich ist das Problem, sondern zu viel und unkontrolliert. Feste Regeln, gute Inhalte und Vorbilder sind entscheidend.",
  },
  {
    title: "Eine Woche ohne Internet",
    body: "Sind Seepferdchen Fische oder Säugetiere? Schnell hat das Kind mein inkompetentes Gerede satt und schlägt vor: „Schau doch im Computer nach!“ Aber das kann ich nicht, denn das Experiment heißt: eine Woche ohne Netz. Ab sofort gibt es auch keinen Zugang mehr zu Sehnsuchtsdingen wie einer neuen Schultasche oder der kommenden Sommermode. Die tauchen nämlich ebenfalls im Rechner auf, um wenige Tage später geliefert zu werden. In den Augen des Kindes ist der Computer deshalb eine Art moderner Weihnachtsmann. Am Ende der Woche hatte ich Rückenschmerzen, weil ich dank eines Online-Lieferservice verlernt habe, wie man Getränkekisten korrekt aus den Knien stemmt. Und es gab einen unerfreulichen Aufenthalt am Bahnhof, wo ich versuchte, zwei Fahrscheine zu kaufen. Im Internet dauert das etwa drei Minuten. Am Schalter brauchte ich ein Vielfaches der Zeit. Möglicherweise hat mir das Internet abgewöhnt, auch in schwierigen Situationen Gespräche höflich zu führen? Die Bahnangestellte signalisierte jedenfalls etwas in der Art. Am Samstag waren wir zu einer Party von Freunden eingeladen. Wir fanden die Adresse, obwohl wir den alten Stadtplan benutzten. Doch die Bar lag im Dunkeln, ein Fenster war mit Brettern vernagelt. Als wir unsere Freunde auf dem Handy anriefen, klingelte es ins Leere, wahrscheinlich hörte es keiner wegen der Musik. Und natürlich hatten sie Bescheid gegeben. Am nächsten Morgen las ich in einer E-Mail: „Im Pudel hat es gebrannt. Wir feiern deshalb im …“ Am Ende der Woche notierte ich: Das Internet ist so etwas wie ein allwissender Weihnachtsmann, der allen Menschen gewogen ist und sie zueinanderbringt. Der hätte ebenfalls gewusst, dass Seepferdchen Fische sind.",
    modelAnswer: "A: Im Text beschreibt jemand, wie er eine Woche ohne Internet gelebt hat. Er hatte viele Probleme, zum Beispiel am Bahnhof oder auf dem Weg zu einer Party. Könntest du eine Woche ohne Internet leben?\n\nB: Ehrlich gesagt wäre das für mich sehr schwierig. Ich brauche das Internet für die Arbeit, für Bankgeschäfte und um mit meiner Familie im Ausland Kontakt zu halten.\n\nA: Mir ginge es genauso. Der Text zeigt sehr gut, wie abhängig wir geworden sind. Der Autor konnte nicht einmal mehr Getränkekisten richtig tragen, weil er alles liefern lässt.\n\nB: (lacht) Ja, das ist witzig geschrieben. Aber es hat auch eine ernste Seite: Wir verlernen Dinge, die früher selbstverständlich waren, zum Beispiel Stadtpläne lesen oder Fahrkarten am Schalter kaufen.\n\nA: Stimmt. Andererseits ist das Internet eine große Erleichterung. Ein Ticket online zu kaufen dauert drei Minuten statt einer halben Stunde am Schalter. Ich finde nicht, dass das etwas Schlechtes ist.\n\nB: Natürlich nicht. Problematisch wird es erst, wenn man ohne Internet gar nicht mehr zurechtkommt. Interessant fand ich die Szene mit der Party: Alle wurden per E-Mail informiert, nur er nicht.\n\nA: Ja, wer offline ist, wird schnell ausgeschlossen. Das betrifft vor allem ältere Menschen, die das Internet nicht benutzen. Ihnen fehlen heute viele Informationen.\n\nB: Da hast du recht. Ich finde, es sollte immer auch Möglichkeiten ohne Internet geben, zum Beispiel Schalter bei der Bahn oder bei Behörden.\n\nA: Und für uns selbst? Ich habe einmal ein Wochenende ohne Handy gemacht. Am Anfang war ich nervös, aber dann habe ich mehr gelesen und besser geschlafen.\n\nB: Das könnte ich mir auch vorstellen, vielleicht nicht eine Woche, aber einen Tag pro Woche ohne soziale Medien. Das wäre ein guter Ausgleich.\n\nA: Also: Das Internet macht vieles leichter, aber wir sollten bewusst Pausen machen und darauf achten, dass niemand ausgeschlossen wird, der offline lebt.",
  },
  {
    title: "Musik statt Bohrgeräusche beim Zahnarzt",
    body: "Zahnarztbesuche könnten in Zukunft entspannter werden. Britische Wissenschaftler haben einen Kopfhörer entwickelt, der das durchdringende Geräusch des Bohrers ausblendet. Diese neueste Entwicklung soll Patienten helfen, den Zahnarztbesuch ohne Angst durchzustehen. „Antischall“ nennt sich dieses Prinzip. Die Idee ist nicht neu: Der Deutsche Paul Lueg hatte die Idee, Schall durch Antischall zu mindern, bereits 1933 zum Patent angemeldet. Doch bis vor wenigen Jahren fehlten einfach die technischen Möglichkeiten, um diese Idee auch umzusetzen. Das Prinzip klingt einfach: Ein Mikrofon nimmt die Außengeräusche auf und eine Elektronik erzeugt dann eine möglichst genau entgegengesetzte Schallwelle. Nach den bekannten physikalischen Prinzipien, der sogenannten Interferenz, sollen sich die beiden Schallwellen dann auslöschen, man hört also nichts. Dass der Antischall funktioniert, zeigt der Einsatz in Flugzeugen oder lauten Umgebungen. Hier gibt es bereits kommerzielle Produkte. Das wäre für viele bei ihrem nächsten Zahnarztbesuch sicher traumhaft: Das Quietschen und Kreischen der Bohrer ist gar nicht mehr zu hören. Viele Patienten haben ja nur vor den Geräuschen Angst und sind schon nass geschwitzt, wenn sie einen Zahnarztbohrer hören. Durch eine weitere Möglichkeit könnte der Zahnarztbesuch noch angenehmer werden: Die Patienten sollen gleichzeitig während der Behandlung ihre eigene Musik hören können. Nun könnte man befürchten, dass dadurch die Kommunikation mit dem Zahnarzt schwierig wird. Was tun, wenn der Zahnarzt mir eine wichtige Anweisung gibt, die ich gar nicht höre? Die Entwickler sagen jedoch, dass Patienten trotz des Kopfhörers weiter hören können, was der Zahnarzt sagt. Jetzt fehlt nur noch ein Partner aus der Wirtschaft zur Weiterentwicklung und Vermarktung, denn günstig sind diese Kopfhörer nicht. Und hier könnte ein weiteres Problem liegen: Vielleicht können Patienten die neue Technologie nur nutzen, wenn sie dafür bei jedem Zahnarztbesuch etwas zusätzlich bezahlen. Wäre Ihnen solch eine Maßnahme Geld wert?",
    modelAnswer: "A: In dem Text geht es um einen neuen Kopfhörer für den Zahnarzt, der das Geräusch des Bohrers ausblendet. Man kann sogar seine eigene Musik hören. Was hältst du davon?\n\nB: Ich finde die Idee großartig. Ich habe nämlich große Angst vor dem Zahnarzt, und es ist vor allem das Geräusch des Bohrers, das mich nervös macht. Der Text sagt ja auch, dass viele Patienten genau davor Angst haben.\n\nA: Das kann ich gut verstehen. Mir geht es nicht so, aber meine Mutter vermeidet Zahnarztbesuche, bis die Schmerzen zu stark werden. Für Menschen wie sie wäre so ein Kopfhörer eine große Hilfe.\n\nB: Genau, und das ist wichtig für die Gesundheit. Wer aus Angst nicht zum Zahnarzt geht, hat später oft größere Probleme.\n\nA: Ich sehe aber auch ein Problem: Der Zahnarzt muss mit dem Patienten sprechen können, zum Beispiel wenn es weh tut oder wenn man den Mund weiter öffnen soll.\n\nB: Das stimmt. Vielleicht könnte der Kopfhörer nur das Bohrgeräusch ausblenden, aber die Stimme des Arztes durchlassen. Technisch ist das bestimmt möglich, wenn man an moderne Kopfhörer denkt.\n\nA: Interessant fand ich, dass die Idee schon fast hundert Jahre alt ist. Die Technik war damals einfach noch nicht so weit.\n\nB: Ja, das zeigt, wie lange es manchmal dauert, bis eine Erfindung im Alltag ankommt. Eine andere Frage ist der Preis. Wer bezahlt das? Die Krankenkasse oder der Patient?\n\nA: Ich denke, am Anfang zahlen die Patienten selbst, wie bei vielen Extras. Wenn sich zeigt, dass mehr Menschen regelmäßig zum Zahnarzt gehen, lohnt es sich vielleicht auch für die Krankenkassen.\n\nB: Das wäre sinnvoll. Unabhängig davon helfen auch einfache Dinge gegen die Angst, zum Beispiel ein Arzt, der alles ruhig erklärt, oder vereinbarte Handzeichen für Pausen.\n\nA: Einverstanden. Also: Der Kopfhörer ist eine gute Erfindung gegen die Angst, aber die Kommunikation mit dem Arzt muss möglich bleiben, und ein einfühlsamer Arzt ist genauso wichtig.",
  },
  {
    title: "Praktische Lerntipps",
    body: "Forschungen haben gezeigt, dass beim mehrkanaligen Lernen – durch Lesen und Anschauen, Hören, Sprechen und Schreiben (Tun) – der Lernerfolg höher ist. Die Sinne sollen also beim Lernen zusammenarbeiten. Die folgenden Durchschnittswerte zeigen, wie viel man bei den einzelnen Aktivitäten behält: Hören 20 %, Sehen 30 %, Hören + Sehen 50 %, Hören + Sehen + Reden 70 %, Hören + Sehen + Reden + Tun 90 %. Versuchen Sie, den Lernstoff in eigene Worte zu fassen. Versuchen Sie, Zusammenhänge bildhaft darzustellen (z. B. in einem Diagramm). Schreiben Sie bei einem Vortrag mit; dabei gilt: nicht wörtlich, sondern sinngemäß. Überlernen heißt, mehr zu lernen, als eigentlich nötig wäre, also noch Lernzeit aufzuwenden, obwohl man den Lernstoff eigentlich schon beherrscht. Mit dieser Methode können Sie Ihre Behaltensleistung vor allem auf Dauer ganz erheblich steigern. Unbegrenzt funktioniert dieses Prinzip jedoch nicht: Ab einem bestimmten Punkt müssen Sie immer mehr Zeit aufwenden, ohne wesentlich bessere Ergebnisse zu erzielen. Mit anderen Worten: Übertreiben Sie das Überlernen nicht. Wiederholen, wiederholen, wiederholen! Die richtige und rationelle Methode, um das Lernen durch Verknüpfungen dauerhaft zu machen, ist das Wiederholen – anfangs in kurzen Zeitabständen, die dann immer länger werden. Hilfreich ist hier eine Art Wiederholungskalender, in dem Sie feste Termine für Wiederholungsübungen einplanen. Natürlich gibt es noch viel mehr Punkte, die man beachten sollte, z. B. Zeitmanagement, absolute Ruhe beim Lernen, den Biorhythmus oder Pausen zur rechten Zeit. Wichtig ist nur, dass Sie den Lernstoff behalten und ihn später bei Bedarf anhand dieses Systems reproduzieren können.",
    modelAnswer: "A: Der Text gibt praktische Lerntipps. Die wichtigste Aussage ist wohl, dass man mehr behält, wenn man mit mehreren Sinnen lernt: hören, sehen, sprechen und selbst etwas tun. Stimmt das mit deiner Erfahrung überein?\n\nB: Absolut. Beim Deutschlernen merke ich mir neue Wörter viel besser, wenn ich sie laut ausspreche und in einem eigenen Satz benutze. Nur zu lesen bringt bei mir fast nichts.\n\nA: Bei mir ist es ähnlich. Ich schreibe Vokabeln auf Karteikarten und klebe Zettel an Gegenstände in der Wohnung, zum Beispiel „der Kühlschrank“ an den Kühlschrank.\n\nB: (lacht) Das habe ich auch gemacht. Interessant finde ich die Zahlen im Text: angeblich behält man neunzig Prozent, wenn man hört, sieht, redet und etwas tut. Ich weiß nicht, ob man das so genau messen kann.\n\nA: Da bin ich auch skeptisch, die Zahlen wirken sehr genau. Aber die Richtung stimmt sicher: Je aktiver man lernt, desto mehr bleibt hängen.\n\nB: Ein anderer Tipp im Text ist das Wiederholen in immer längeren Abständen. Das finde ich besonders hilfreich. Viele lernen vor einer Prüfung alles in einer Nacht und vergessen es danach sofort.\n\nA: Genau, das habe ich in der Schule oft gemacht. Heute nutze ich eine Lern-App, die mir Wörter genau dann wieder zeigt, wenn ich sie fast vergessen habe. Das funktioniert gut.\n\nB: Und was hältst du vom „Überlernen“? Also mehr lernen, als eigentlich nötig ist?\n\nA: Für eine Prüfung finde ich das sinnvoll, weil man in der Situation nervös ist und dann trotzdem sicher sein will. Aber der Text sagt ja selbst, dass man es nicht übertreiben sollte.\n\nB: Stimmt, irgendwann ist man nur noch müde. Pausen sind genauso wichtig. Ich würde zu den Tipps im Text noch ergänzen: genug schlafen und in einer Gruppe lernen, weil man sich gegenseitig erklärt, was man nicht versteht.\n\nA: Gute Ergänzung. Zusammengefasst: aktiv mit mehreren Sinnen lernen, regelmäßig wiederholen, nicht übertreiben und genug Pausen machen.",
  },
  {
    title: "Rette Leben mit einer Blutspende",
    body: "Wer denkt heute schon an morgen? Unfälle passieren jeden Tag, und auch vor Krankheiten ist kein Mensch gefeit. Jeder kann unvorhergesehen fremdes Blut brauchen und ist froh, im Ernstfall ausreichend durch Blutkonserven versorgt zu werden. 15.000 Blutspenden werden in Deutschland täglich benötigt. Es droht ein Mangel an Blutkonserven: Tatsächlich spenden nur etwa drei bis fünf Prozent der Bevölkerung Blut, so Dr. Hans Gert Heuft, Leiter des Blutspendedienstes der Medizinischen Hochschule Hannover (MHH). Mittelfristig werden aber mehr Blutspenden gebraucht. Wie bereite ich mich auf eine Blutspende vor? Vor einer Spende ist es wichtig zu essen und viel zu trinken. Vor der Blutentnahme erfolgt ein kleiner Gesundheitscheck, um die Spendetauglichkeit festzustellen. Wenn keine Krankheit zu erkennen ist, geht es weiter zur Blutentnahme. Ein kleiner Pieks und nach 20 bis 30 Minuten ist schon alles vorbei. Was bleibt, ist das gute Gefühl, mit der eigenen Spende Leben gerettet zu haben. Wer ist geeignet, Blut zu spenden? Blutspenden ist keine große Sache, dauert nicht besonders lange, tut nicht weh, und es kann fast jeder gesunde Mensch, der zwischen 18 und 68 Jahren alt ist und mindestens 50 Kilogramm wiegt. Frauen dürfen maximal viermal, Männer höchstens sechsmal im Jahr spenden gehen, damit der Körper eine ausreichende Erholungszeit bekommt.",
    modelAnswer: "A: In dem Text wird für die Blutspende geworben. Laut Text spenden nur drei bis fünf Prozent der Bevölkerung Blut, obwohl jeden Tag sehr viele Spenden gebraucht werden. Hast du schon einmal Blut gespendet?\n\nB: Ja, zweimal, an der Uni. Ehrlich gesagt hatte ich vorher Angst vor der Nadel, aber es war wirklich nicht schlimm. Der Text hat recht: Nach einer halben Stunde war alles vorbei.\n\nA: Ich habe es noch nie gemacht. Ich glaube, viele Menschen haben genau diese Angst oder denken einfach nicht daran. Man denkt erst daran, wenn man selbst oder jemand aus der Familie Blut braucht.\n\nB: Das stimmt. Mein Vater brauchte nach einer Operation mehrere Blutkonserven. Seitdem weiß ich, wie wichtig das ist. Deshalb finde ich, man sollte mehr darüber informieren.\n\nA: Wie könnte man mehr Menschen motivieren? In manchen Ländern bekommt man Geld für eine Blutspende. Wäre das eine Lösung?\n\nB: Da bin ich skeptisch. Wenn es Geld gibt, spenden vielleicht Menschen, die nicht ganz ehrlich über ihre Gesundheit sind. Eine kleine Anerkennung, zum Beispiel ein Imbiss, finde ich besser.\n\nA: Das ist ein guter Einwand. Ich denke, man müsste Blutspenden einfacher machen: Termine online, mobile Spendestellen in Firmen und Unis, damit man keinen weiten Weg hat.\n\nB: Ja, und die Aufklärung in der Schule wäre wichtig. Wer früh erfährt, wie einfach es ist, verliert vielleicht die Angst. Mit achtzehn darf man ja schon spenden.\n\nA: Vielleicht probiere ich es selbst einmal. Was muss man beachten?\n\nB: Laut Text sollte man vorher gut essen und viel trinken. Außerdem macht der Arzt vorher einen kleinen Gesundheitscheck, man muss also keine Angst haben, dass etwas Gefährliches passiert.\n\nA: Gut zu wissen. Also unser Fazit: Blutspenden ist einfach und rettet Leben. Man sollte besser informieren, es bequemer machen und die Angst nehmen, aber kein Geld dafür zahlen.",
  },
  {
    title: "Soll digitales Unterrichtsmaterial in den Schulen eingesetzt werden?",
    body: "In Amerika zum Teil bereits Realität, in Deutschland an manchen Schulen in Erprobung: Wird der Einsatz von elektronischem Unterrichtsmaterial bald flächendeckend Wirklichkeit werden? Noch scheint dies in ferner Zukunft zu liegen, auch wenn die Buchmessen zunehmend im Zeichen der Digitalisierung stehen. Befürworter argumentieren, dass traditionelle Schulbücher bereits jetzt auf Zusatzmaterial aus dem Internet verweisen. Es sei also nur folgerichtig, dass Lerninhalte über elektronische Bücher vermittelt würden. Dies sei auch unbedingt notwendig, damit die Schule den Anschluss an aktuelle Entwicklungen nicht verliere. Dagegen wenden die Verfechter gedruckter Schulbücher ein, dass die Schule kein Experimentierfeld für neue Technologien werden dürfe. Methoden und Auswirkungen eines breiten Einsatzes von E-Books seien unzureichend erforscht. Darüber hinaus sei die Finanzierung eines solchen Vorhabens mehr als unsicher. Dass es beachtlicher Investitionen bedarf, um E-Books im Unterricht einzuführen, räumen selbst die Befürworter ein. Aber angesichts der vielen Vorteile besteht ihrer Meinung nach kein Zweifel, dass diese Investitionen sinnvoll wären. Zur Verteidigung von E-Books wird angeführt, dass diese rasch und unkompliziert aktualisiert werden können, während Schulbücher schnell veraltet sind. Zahlreiche Funktionen unterstützen in ihren Augen die Schüler beim Lernen: Verlinkungen bieten zusätzliche Informationen; die Vorlesefunktion schult das Hörverständnis und Notizfunktionen ergänzen und festigen das Gelernte. Schüler gehen heute längst ganz selbstverständlich mit mobilen Endgeräten um, und der Einsatz digitaler Medien im Unterricht fördert die Medienkompetenz, die Kritikfähigkeit und die Selbstorganisation der Schüler, so das Fazit der Befürworter.",
    modelAnswer: "A: Der Text diskutiert, ob Schulen digitale Bücher statt gedruckter Schulbücher verwenden sollten. Bist du dafür oder dagegen?\n\nB: Ich bin grundsätzlich dafür. Wie im Text steht, lassen sich E-Books schnell aktualisieren. Gedruckte Bücher sind oft schon nach ein paar Jahren veraltet, besonders in Fächern wie Geschichte oder Informatik.\n\nA: Das ist ein Vorteil. Außerdem müssten die Kinder nicht mehr so schwere Schultaschen tragen. Meine Tochter schleppt jeden Tag fast fünf Kilo in die Schule.\n\nB: Genau. Und digitale Bücher können Videos, Animationen und interaktive Übungen enthalten. Das macht das Lernen abwechslungsreicher.\n\nA: Trotzdem habe ich auch Bedenken. Der Text sagt, dass die Auswirkungen noch nicht genug erforscht sind. Viele Kinder verbringen schon jetzt sehr viel Zeit vor Bildschirmen.\n\nB: Das ist ein wichtiger Punkt. Lesen auf dem Bildschirm ist auch anstrengender für die Augen. Und manche Studien zeigen, dass man auf Papier konzentrierter liest.\n\nA: Dazu kommt die Finanzierung. Jedes Kind braucht ein Gerät, und die Geräte gehen kaputt oder werden geklaut. Wer bezahlt das? Familien mit wenig Geld dürfen nicht benachteiligt werden.\n\nB: Da hast du recht, die Schule müsste die Geräte stellen. Vielleicht wäre eine Mischung die beste Lösung: gedruckte Bücher für das konzentrierte Lesen und digitale Materialien für Übungen und aktuelle Themen.\n\nA: Das finde ich vernünftig. Und die Lehrer müssten gut geschult werden. Die beste Technik nützt nichts, wenn niemand sie richtig benutzen kann.\n\nB: Stimmt. Außerdem sollte man die Einführung wissenschaftlich begleiten, damit man sieht, ob die Schüler wirklich besser lernen.\n\nA: Also: Digitale Bücher haben viele Vorteile, aber sie sollten gedruckte Bücher eher ergänzen als ersetzen, und die Kosten dürfen nicht an den Familien hängen bleiben.",
  },
  {
    title: "Hausaufgaben – unnötig oder unvermeidlich?",
    body: "Jeder kennt sie, viele drücken sich vor ihnen und so mancher erinnert sich mit Schrecken: Die Rede ist von Hausaufgaben. Generationen von Schülern waren es gewohnt, in ihrer Freizeit diese unangenehme Pflicht zu erledigen. Doch stellt sich heute, da nach modernen Methoden und neuen pädagogischen Ansätzen unterrichtet wird, immer mehr die Frage, ob Hausaufgaben noch zeitgemäß sind. Sowohl Gegner als auch Befürworter von Hausaufgaben haben hier gute Argumente auf ihrer Seite. Nicht nur viele Schüler, auch manche Eltern und Pädagogen sind der Auffassung, dass man Hausaufgaben abschaffen sollte. Ganztagsunterricht, Sport- und Musikkurse sowie die Vorbereitung auf Tests und Abschlussprüfungen führen dazu, dass viele Schüler abends völlig müde am Schreibtisch sitzen und der Lerneffekt weitestgehend auf der Strecke bleibt. Gegner von Hausaufgaben geben außerdem zu bedenken, dass in diesem Bereich wenig Chancengleichheit herrscht. Manche Schüler bekommen Hilfe von ihren Eltern, andere sind auf sich alleine gestellt und haben entsprechend mehr Mühe. Dadurch sinkt bei diesen Schülern die Motivation, was wiederum zu schlechteren schulischen Leistungen führt und den Abstand zwischen guten und schlechten Schülern erhöht. Befürworter von Hausaufgaben weisen darauf hin, dass für das Lernen von neuem Stoff das Wiederholen erwiesenermaßen eine wirksame Methode sei, sodass ein gewisses Maß an konzentriertem, ungestörtem Lernen zu Hause nötig sei. Und zu Hause bietet sich die Möglichkeit, das im Unterricht Gelernte in neue Zusammenhänge zu setzen und richtig zu durchdenken. Denn wenn es nicht nur vom Lehrer erklärt wird, sondern vom Schüler selbst nochmals erarbeitet wird, wird das Gelernte wirklich verinnerlicht. Unbestritten ist sicherlich, dass Hausaufgaben durchaus auf das wirkliche Leben nach der Schulzeit vorbereiten. Schon in jungen Jahren werden Selbstdisziplin und die Fähigkeit, Probleme selbstständig zu lösen, herausgebildet. Schließlich bringt auch das Erwachsenenleben viele unangenehme und schwierige Aufgaben mit sich, die erledigt werden müssen, bevor man sich seinem Hobby widmen kann.",
    modelAnswer: "A: In dem Text geht es um die Frage, ob Hausaufgaben noch zeitgemäß sind. Was meinst du, sollte man sie abschaffen?\n\nB: Ganz abschaffen würde ich sie nicht. Bestimmte Dinge muss man einfach üben, zum Beispiel Vokabeln oder Rechenaufgaben. Im Unterricht ist dafür oft keine Zeit.\n\nA: Das verstehe ich. Aber der Text nennt ein wichtiges Gegenargument: Viele Kinder haben Ganztagsunterricht und kommen erst am späten Nachmittag nach Hause. Dann sind sie zu müde, um noch sinnvoll zu lernen.\n\nB: Stimmt, das ist ein Problem. Mein Neffe ist bis halb vier in der Schule, hat danach Fußballtraining und sitzt abends noch über den Hausaufgaben. Das ist wirklich zu viel.\n\nA: Und das zweite Argument finde ich noch wichtiger: Nicht alle Kinder haben die gleichen Chancen. Manche bekommen Hilfe von den Eltern, andere nicht, weil die Eltern arbeiten oder selbst nicht gut Deutsch sprechen.\n\nB: Da hast du völlig recht. So werden die Unterschiede zwischen den Schülern noch größer. Vielleicht wäre eine Lösung, die Übungsaufgaben in die Schulzeit zu verlegen, zum Beispiel in betreute Lernzeiten.\n\nA: Das gibt es an manchen Ganztagsschulen schon. Dort helfen Lehrer oder Studenten bei den Aufgaben. Dann muss zu Hause niemand mehr helfen, und alle haben gleiche Bedingungen.\n\nB: Das finde ich ideal. Allerdings lernen manche Kinder besser allein in Ruhe zu Hause. Und für ältere Schüler ist selbstständiges Arbeiten auch eine wichtige Vorbereitung auf das Studium.\n\nA: Ein guter Punkt. Vielleicht kann man es nach dem Alter unterscheiden: Für jüngere Kinder Lernzeiten in der Schule, für ältere Schüler weniger, aber sinnvollere Hausaufgaben, zum Beispiel kleine Projekte.\n\nB: Ja, Qualität statt Menge. Und die Lehrer sollten die Hausaufgaben auch wirklich besprechen, sonst fühlen sich die Schüler nicht ernst genommen.\n\nA: Einverstanden. Unser Fazit: Hausaufgaben sollten nicht ganz verschwinden, aber weniger, sinnvoller und gerechter organisiert werden.",
  },
  {
    title: "Sollen Schönheitsoperationen bei Minderjährigen verboten werden?",
    body: "Politiker fordern ein Verbot unnötiger Eingriffe bei Minderjährigen. Ihre Forderung stützen diese Politiker auf eine Reihe von Argumenten. Für sie stellen Schönheitsoperationen bei Minderjährigen eine Körperverletzung dar und müssen daher verboten werden. Die Risiken sind ihrer Meinung nach noch größer als jene bei Erwachsenen. Sie sehen allerdings auch, dass es Ausnahmen gibt, bei denen auch bei Jugendlichen eine Operation notwendig ist. Wenn ein Kind beispielsweise nach einem Unfall schwere Brandverletzungen im Gesicht hat, muss es zweifellos operiert werden, weil die seelische Belastung sonst unzumutbar wäre. Gegner des Verbots geben aber zu bedenken, dass es schwer ist, eine klare Grenze zwischen seelischen Schmerzen und Schönheitsidealen zu ziehen. Das könne man nicht in die Praxis umsetzen, und ein gesetzliches Verbot ist daher sinnlos. Was genau wäre denn strafbar? Die abstehenden Ohren eines Kindes zu korrigieren? Ein Muttermal auf der Nase zu entfernen? Eine Brust zu verkleinern? Darüber hinaus würde ein Verbot die Rechte von Eltern beschneiden. Aber was ist wichtiger? Elternrecht oder der Schutz des Kindes? Manche Eltern seien zu schwach, um ihrem Kind Grenzen zu setzen. Dem wird entgegengehalten, dass staatliche Regulierung keine falschen Schönheitsideale korrigieren kann. Aufklärung ist hier gefragt. Lehrer können solche Schönheitsbilder mit ihren Klassen diskutieren, um deutlich zu machen, wie willkürlich sie sind. Ein verantwortungsvoller Arzt wird Eltern davon überzeugen, dass ihr Kind keine Schönheitsoperation braucht, sondern jemanden, der ihm hilft, selbstbewusster zu werden. Die Entscheidung über eine Schönheitsoperation kann die Justiz nicht treffen, sie muss bei Eltern und Ärzten bleiben.",
    modelAnswer: "A: Der Text beschäftigt sich mit der Frage, ob Schönheitsoperationen bei Minderjährigen verboten werden sollten. Einige Politiker fordern ein Verbot. Wie stehst du dazu?\n\nB: Ich bin eher für ein Verbot. Jugendliche sind oft unsicher und lassen sich stark von Schönheitsidealen aus den sozialen Medien beeinflussen. Mit sechzehn trifft man vielleicht eine Entscheidung, die man mit dreißig bereut.\n\nA: Das verstehe ich. Aber der Text zeigt auch die Schwierigkeit: Wo ist die Grenze? Wenn ein Kind wegen abstehender Ohren in der Schule gemobbt wird, leidet es wirklich. Sollte man ihm dann nicht helfen dürfen?\n\nB: Gute Frage. Solche Fälle sind eher medizinisch begründet, wie die Operation nach einem Unfall, die im Text erwähnt wird. Ich meine vor allem Operationen, die nur dem Aussehen dienen, zum Beispiel eine Nasenkorrektur, weil man wie ein Star aussehen möchte.\n\nA: Aber wer entscheidet, was medizinisch und was nur kosmetisch ist? Das ist genau das Problem, das die Gegner des Verbots nennen.\n\nB: Vielleicht müsste ein unabhängiger Arzt oder ein Psychologe das prüfen, bevor operiert wird. Dann entscheiden nicht nur die Eltern und der Schönheitschirurg, der ja auch Geld verdienen will.\n\nA: Das finde ich eine gute Idee. So schützt man das Kind, ohne alles zu verbieten. Die Eltern haben zwar ein Recht mitzuentscheiden, aber der Schutz des Kindes ist wichtiger.\n\nB: Genau. Und man sollte an der Ursache ansetzen: Jugendliche sollten in der Schule lernen, dass viele Bilder im Internet bearbeitet sind. Viele vergleichen sich mit Fotos, die gar nicht echt sind.\n\nA: Das stimmt. Eine Freundin von mir wollte als Teenager unbedingt ihre Nase operieren lassen. Heute ist sie froh, dass ihre Eltern nein gesagt haben.\n\nB: Das zeigt, wie sich die Meinung mit dem Alter ändert. Also: kein Verbot für medizinisch notwendige Eingriffe, aber für rein kosmetische Operationen eine unabhängige Prüfung und mehr Aufklärung über falsche Schönheitsideale.\n\nA: Da sind wir uns einig.",
  },
  {
    title: "Gesund durch Lachen",
    body: "Zwei Nachbarinnen unterhalten sich. Sagt die eine: „Ich konnte die ganze Nacht vor Zahnschmerzen nicht schlafen.“ Sagt die andere: „Das kann mir nicht passieren. Ich und meine Zähne schlafen getrennt.“ Ganz ehrlich: Wann haben Sie das letzte Mal gelacht? Vor zehn Minuten? Heute noch gar nicht? Gestern Abend, als Sie Ihr Kind ins Bett gebracht haben? Kinder lachen öfter als Erwachsene. Bis zu 400 Mal am Tag. Erwachsene verziehen nur 15 Mal am Tag die Mundwinkel nach oben. Das haben die Lachforscher herausgefunden. Kinderkrankenhäuser setzen Lachen sogar in der Therapie ein. Bei schmerzhaften Behandlungen sind manchmal Clowns dabei. Wer lacht, hat weniger Angst, verkrampft nicht so sehr und hat dadurch nicht so große Schmerzen. Eine Minute Lachen soll so erfrischend wie 45 Minuten Entspannungstraining sein. Wer sich beim Lachen so richtig ausschüttelt, bewegt bis zu 80 Muskeln. Für diese kurze Zeit gerät der Körper in einen positiven Stress-Zustand, der unser Leben erfrischt und das Immunsystem stärkt. Aber warum verkümmert im Laufe unseres Lebens der wichtigste Lachmuskel? Sind wir zu ernst oder ist es das Leben? „Spaß beiseite“ soll eine der liebsten Redewendungen der Deutschen sein. Interkulturelle Missverständnisse sind denn auch beim Lachen vorprogrammiert. Schließlich lachen nicht in allen Kulturen alle Menschen gleich viel und nicht zu den gleichen Anlässen. Das Lachen ist auch nicht immer und nicht für jeden lustig. Innerhalb der eigenen Gruppe stärkt es das Gemeinschafts- und Zusammengehörigkeitsgefühl. Eine gegenteilige Wirkung entfaltet es aber bei denen, die nicht zur Gruppe gehören. Diese können leicht zu denjenigen werden, über die und auf deren Kosten gelacht wird (zum Beispiel als Opfer von hämischem, geringschätzigem „Auslachen“). Das Lachen kann aus der Sicht des Verlachten zu einer demütigenden, ehrverletzenden Waffe werden und ist dann überhaupt nicht mehr erheiternd.",
    modelAnswer: "A: Der Text beginnt mit einem Witz und stellt dann die Frage: Wann haben Sie das letzte Mal gelacht? Und wann hast du zuletzt richtig gelacht?\n\nB: (lacht) Gestern Abend, bei einer Komödie mit Freunden. Aber du hast recht, im Alltag lache ich viel weniger als früher. Der Text sagt ja, dass Kinder bis zu vierhundertmal am Tag lachen und Erwachsene nur fünfzehnmal.\n\nA: Die Zahlen finde ich erstaunlich. Woran liegt das wohl? Ich glaube, Erwachsene haben mehr Stress und Verantwortung: Arbeit, Rechnungen, Familie.\n\nB: Ja, und vielleicht denken wir, dass Lachen nicht ernst genug ist, zum Beispiel im Büro. Dabei hat der Text interessante Argumente: Lachen reduziert Angst und Schmerzen und stärkt das Immunsystem.\n\nA: Besonders beeindruckt hat mich das Beispiel mit den Clowns im Kinderkrankenhaus. Ich habe einmal gelesen, dass die Kinder dort weniger Angst vor Behandlungen haben.\n\nB: Das kann ich mir gut vorstellen. Wenn Lachen so gesund ist, sollten wir es bewusster in den Alltag einbauen. Aber wie? Man kann ja nicht auf Kommando lachen.\n\nA: Es gibt sogar Lachyoga, bei dem Menschen in einer Gruppe ohne Grund lachen, bis es irgendwann echt wird. Ich finde das ein bisschen seltsam, aber vielleicht funktioniert es.\n\nB: Für mich wäre das nichts. Ich lache lieber mit Freunden oder bei einem guten Film. Vielleicht sollten wir uns einfach öfter mit Menschen treffen, die uns zum Lachen bringen.\n\nA: Das finde ich einen guten Rat. Interessant ist auch der Hinweis auf interkulturelle Missverständnisse. In meinem Heimatland macht man über andere Dinge Witze als in Deutschland.\n\nB: Stimmt, Humor ist sehr kulturabhängig. Manchmal verstehe ich deutsche Witze erst beim zweiten Mal, weil sie mit Wortspielen arbeiten.\n\nA: (lacht) Mir geht es genauso. Also: Lachen ist gesund, wir Erwachsenen lachen zu wenig, und wir sollten uns bewusst Situationen schaffen, in denen wir lachen können – auf unsere eigene Art.",
  },
  {
    title: "Antibiotika – gibt es Alternativen?",
    body: "Als Antibiotika werden Medikamente bezeichnet, die gegen krankmachende Bakterien eingesetzt werden. Früher starben auch in Deutschland Menschen an Halsentzündung oder Lungenentzündungen. Das ist durch Antibiotika heute kaum noch der Fall. Doch in den letzten Jahren haben Ärzte und Patienten immer öfter festgestellt: Das Medikament, das Antibiotikum, wirkt nicht mehr. Bestimmte Bakterien lassen sich nicht mehr mit Antibiotika bekämpfen. Sie sind gegen Antibiotika resistent geworden und wieder so gefährlich wie früher. Gründe für diese Resistenzentwicklung sind einerseits darin zu sehen, dass Antibiotika oft verschrieben wurden, obwohl es gar nicht nötig war – bei einer banalen Erkältung mit Halsweh, Husten und Schnupfen zum Beispiel, die in der Regel gar nicht durch Bakterien verursacht wird. Der Einsatz von Antibiotika in der Tierhaltung fördert auch über unsere Nahrung die Resistenzen. Auf der anderen Seite kann sicherlich auch die unsachgemäße Anwendung durch den Patienten für die schwindende Wirksamkeit der Antibiotika mitverantwortlich gemacht werden. Insbesondere ein vorzeitiger Abbruch der Therapie bei abnehmenden Beschwerden kann dazu führen, dass einige Bakterien überleben, sich erneut vermehren und dabei auch noch Resistenzen gegen das Medikament entwickeln. Was soll man also tun? Für viele bakteriell verursachte Beschwerden können zunächst Heilpflanzen eingesetzt werden. So hilft Salbei bei Entzündungen im Mund- und Rachenraum, Thymian gegen Husten oder Teebaumöl bei Hautinfektionen. Es gibt noch immer Patienten, die lieber Tabletten schlucken wollen, weil sie sie für wirksamer halten, aber hier müssen Ärzte die Patienten besser informieren. Auf der anderen Seite wollen viele Patienten heute gar keine Antibiotika mehr nehmen, weil sie schlechte Erfahrungen gemacht haben. Aber Vorsicht, auch das ist gefährlich. Noch immer gibt es Bakterien, die lebensgefährlich für den Menschen sein können, und dann hilft meist nichts anderes als ein Antibiotikum. Wenn eine Behandlung mit Antibiotika unumgänglich ist, sollten die Patienten in der Arztpraxis auch über die Folgen einer fehlerhaften Einnahme aufgeklärt werden.",
    modelAnswer: "A: Der Text erklärt, warum Antibiotika immer häufiger nicht mehr wirken: Bakterien werden resistent. Wusstest du, dass das so ein großes Problem ist?\n\nB: Ich hatte davon gehört, aber nicht gewusst, wie viele Ursachen es gibt. Der Text nennt drei: Antibiotika werden zu oft verschrieben, sie werden in der Tierhaltung eingesetzt, und Patienten brechen die Therapie zu früh ab.\n\nA: Den ersten Punkt kenne ich aus meiner Heimat. Dort bekommt man Antibiotika sogar bei einer einfachen Erkältung, obwohl die meistens von Viren verursacht wird, wie im Text steht.\n\nB: In Deutschland sind die Ärzte vorsichtiger geworden, glaube ich. Aber manche Patienten drängen den Arzt, weil sie schnell wieder gesund werden wollen. Da tragen auch die Patienten Verantwortung.\n\nA: Genau. Und der Therapieabbruch ist ein typischer Fehler. Wenn es einem nach drei Tagen besser geht, hört man auf. Ich habe das früher auch gemacht, ohne zu wissen, dass es gefährlich ist.\n\nB: Deshalb ist Aufklärung so wichtig. Der Arzt oder die Apotheke sollte klar erklären, warum man die Packung zu Ende nehmen muss – so, wie es der Arzt verordnet hat.\n\nA: Der Punkt mit der Tierhaltung hat mich am meisten überrascht. Über die Nahrung kommen resistente Bakterien zu uns. Hier müsste die Politik strengere Regeln machen.\n\nB: Da stimme ich dir zu. Als Verbraucher kann man auch Fleisch aus Haltung mit weniger Medikamenten kaufen, auch wenn es teurer ist. Oder einfach weniger Fleisch essen.\n\nA: Und die Frage aus der Überschrift: Gibt es Alternativen? Bei einer leichten Erkältung helfen oft Ruhe, viel Trinken und Hausmittel. Bei einer echten bakteriellen Infektion braucht man aber natürlich weiterhin Antibiotika.\n\nB: Genau, man sollte das immer mit dem Arzt besprechen und nicht selbst entscheiden. Also: Antibiotika nur, wenn sie wirklich nötig sind, die Therapie nicht abbrechen und weniger Antibiotika in der Tierhaltung.\n\nA: Ja, nur so bleiben diese wichtigen Medikamente auch in Zukunft wirksam.",
  },
  {
    title: "Ist „bequemes Essen“ gut für uns?",
    body: "Immer schneller und einfacher soll unser Leben werden, auch beim Essen. Es soll gut schmecken, abwechslungsreich und bequem zuzubereiten sein. Convenience-Food, also vorgefertigte oder teilfertige Lebensmittel, scheinen all diese Eigenschaften zu erfüllen. Aber ist dieses Essen gut für uns? Ja, meinen viele. Diese durchaus praktischen Produkte ersparen im Alltag viel Zeit, gewährleisten eine stets gleich bleibende Qualität und sind saisonunabhängig. Genau in diesem Zeitvorteil sehen Gegner einen schwerwiegenden Nachteil, denn Essen finde so immer mehr schnell und nebenbei, sozusagen im Vorbeigehen, statt. Schnelles Essen sei jedoch nicht nur unserem körperlichen Wohlbefinden abträglich, sondern nehme uns auch die Möglichkeit zum bewussten Pausenmachen in der Hektik des Alltags. Auch die Argumente der gleich bleibenden Qualität und der Saisonunabhängigkeit möchten Gegner von Fertigprodukten nicht gelten lassen. Durch die Konservierungsverfahren gehen viele wertvolle Nährstoffe der Lebensmittel verloren, die dem fertigen Produkt dann fehlen oder künstlich hinzugefügt werden müssen. Und zu essen, was je nach Jahreszeit zur Verfügung stehe, sei ganz im Sinne eines bewussten Umgangs mit Lebensmittelressourcen. Zudem seien Fertigprodukte wesentlich am erhöhten Müllaufkommen beteiligt. Die Kritiker führen auch an, dass Fertigprodukte häufig hohe Mengen an Salz, Zucker und Fett enthalten und so wesentlich zu Übergewicht und Zivilisationskrankheiten wie Diabetes oder Herz- und Kreislauferkrankungen beitragen. Qualität und Bequemlichkeit müssen jedoch kein Widerspruch sein, entgegnen die Befürworter schnellen Essens. Fertigprodukte gebe es in allen Qualitätsklassen; das Angebot reiche von regionalen Produkten in Bio-Qualität bis zu hochwertigen Produkten für die Spitzengastronomie. Für die Gegner steht Convenience-Food aber in jedem Fall für einen kulturellen und sozialen Verlust. Wissen um bewusste Ernährung und vielfältige Kochkenntnisse gingen verloren. Vor allem aber das gemeinsame Vorbereiten und Verzehren von Speisen sei im Zusammenleben von unschätzbarem Wert.",
    modelAnswer: "A: Im Text geht es um Fertiggerichte, also „Convenience-Food“. Die einen sagen, es spart Zeit und ist praktisch, die anderen meinen, es ist ungesund. Wie oft isst du so etwas?\n\nB: Ehrlich gesagt ziemlich oft, vor allem unter der Woche. Wenn ich um sieben nach Hause komme, habe ich keine Lust mehr, eine Stunde zu kochen. Eine Tiefkühlpizza ist dann einfach praktisch.\n\nA: Das kann ich verstehen. Aber der Text nennt ein Argument, das mich überzeugt: Durch die Konservierung gehen viele Nährstoffe verloren, und oft ist viel Salz, Zucker oder Fett drin.\n\nB: Das stimmt, gesund ist das nicht. Interessant finde ich auch den anderen Punkt im Text: Wir essen immer mehr nebenbei und machen keine richtigen Pausen mehr. Das kenne ich vom Mittagessen am Schreibtisch.\n\nA: Ja, das ist bei mir genauso. Dabei ist eine Mittagspause wichtig, um abzuschalten. In meinem Heimatland isst man mittags meistens zusammen mit Kollegen oder der Familie, und das dauert eine Stunde.\n\nB: Das klingt schön, aber in vielen deutschen Firmen ist das kaum üblich. Ich glaube, die Lösung liegt nicht darin, Fertiggerichte ganz zu verbieten, sondern sie bewusster zu nutzen.\n\nA: Wie meinst du das?\n\nB: Zum Beispiel könnte man am Wochenende vorkochen und das Essen einfrieren. Dann hat man unter der Woche auch schnelles Essen, aber selbst gemacht und mit frischen Zutaten.\n\nA: Gute Idee. Und es gibt einfache Gerichte, die in zwanzig Minuten fertig sind, zum Beispiel Nudeln mit Gemüse. Wichtig ist auch, saisonal einzukaufen, wie im Text erwähnt.\n\nB: Stimmt, saisonales Gemüse ist oft günstiger und schmeckt besser. Ganz verzichten werde ich auf Fertiggerichte aber trotzdem nicht.\n\nA: (lacht) Das musst du auch nicht. Unser Fazit: Fertigprodukte sind im Notfall in Ordnung, aber Vorkochen, einfache Rezepte und bewusste Pausen sind die gesündere Alternative.",
  },
  {
    title: "Wie lange dürfen Jugendliche abends ausgehen?",
    body: "Viele Eltern verlangen von ihren minderjährigen Kindern, dass sie spätestens um 22.00 Uhr zu Hause sind. Um ihre Entscheidung zu untermauern, berufen sie sich dabei gerne auf die Autorität des Jugendschutzgesetzes. Bei vielen öffentlichen Veranstaltungen gilt für Jugendliche unter 16 Jahren tatsächlich die Grenze von 22.00 Uhr. Das Jugendschutzgesetz regelt aber lediglich den Aufenthalt Jugendlicher an bestimmten Orten. Grundsätzlich bleibt es Sache der Eltern, zu entscheiden, wie lange sie ihren Kindern Ausgang gewähren. Damit argumentieren die Jugendlichen, wenn sie von ihren Eltern verlangen, bis 23.00 oder 24.00 Uhr Ausgang zu bekommen. Aber die Angst, ihre Aufsichtspflicht zu verletzen und mit dem Gesetz in Konflikt zu geraten, ist ohnehin nicht der entscheidende Grund, weshalb Eltern ihre Sprösslinge gerne früh zu Hause sehen. Sie möchten sie in erster Linie vor schlechten Einflüssen und vor Gefahren schützen, die Jugendliche vielleicht noch nicht richtig einschätzen können. Andererseits sollten Eltern natürlich auch die Fähigkeit ihrer Kinder, selbst für sich Verantwortung zu übernehmen, zunehmend fördern. Dies kann aber nur auf der Grundlage gegenseitigen Vertrauens geschehen. Wenn Eltern ihre Kinder länger ausgehen lassen sollen, müssen sie sich auf sie verlassen können. Sie müssen wissen, mit wem und wo ihre Kinder sich aufhalten, und sie müssen sicher sein können, dass diese sich auch an verabredete Zeiten halten. Um ein zufriedenstellendes Gleichgewicht zwischen Eigenverantwortung und Schutz zu finden, wird ein Vorschuss an Vertrauen unerlässlich sein.",
    modelAnswer: "A: Der Text beschäftigt sich mit der Frage, wie lange Jugendliche abends ausgehen dürfen. Viele Eltern sagen „um zehn Uhr zu Hause“. Wie war das bei dir als Jugendlicher?\n\nB: Bei mir war es sehr streng. Mit sechzehn musste ich spätestens um zehn zu Hause sein, auch am Wochenende. Damals fand ich das sehr ungerecht, weil meine Freunde länger bleiben durften.\n\nA: Ich durfte länger weg, aber ich musste immer sagen, wo ich bin und mit wem. Interessant finde ich, dass das Jugendschutzgesetz die Uhrzeit gar nicht für zu Hause regelt, sondern nur für bestimmte Orte. Die Entscheidung liegt also bei den Eltern.\n\nB: Genau. Und die Eltern haben ja gute Gründe. Sie wollen ihre Kinder vor Gefahren schützen, zum Beispiel vor Alkohol oder unsicheren Heimwegen in der Nacht.\n\nA: Das verstehe ich. Aber der Text sagt auch, dass Jugendliche lernen müssen, Verantwortung zu übernehmen. Wenn man immer nur Verbote hat, lernt man das nicht.\n\nB: Da hast du recht. Ich glaube, entscheidend ist das Vertrauen. Wenn ein Jugendlicher sich an Absprachen hält, kann man ihm mehr Freiheit geben.\n\nA: Ja, Schritt für Schritt. Mit vierzehn vielleicht bis zehn Uhr, mit sechzehn bis zwölf, wenn alles gut klappt. Und wichtig wäre, dass Eltern und Kinder die Regeln gemeinsam festlegen.\n\nB: Einverstanden. Außerdem sollte der Heimweg sicher sein. Ich finde, Eltern könnten anbieten, ihr Kind abzuholen oder ein Taxi zu bezahlen, statt es einfach früher nach Hause zu schicken.\n\nA: Gute Idee. Und Jugendliche sollten erreichbar sein und sich melden, wenn es später wird. Das Handy macht das heute ja einfach.\n\nB: Genau. Ich habe meinen Eltern damals oft nicht gesagt, wo ich war. Heute verstehe ich besser, dass sie sich Sorgen gemacht haben.\n\nA: So geht es vielen. Unser Fazit wäre also: keine feste Uhrzeit für alle, sondern gemeinsame Regeln, die mit dem Alter und dem Vertrauen wachsen – und ein sicherer Heimweg.",
  },
  {
    title: "Darf man behalten, was man findet?",
    body: "Was sollte man tun, wenn man Geld oder eine Brieftasche auf der Straße findet? Und was, wenn man etwas sehr Wertvolles entdeckt, wie zum Beispiel Schmuck oder einen Lottoschein, der tatsächlich gewonnen hat? Während einige die Fundsache im Fundbüro abgeben möchten, besinnen sich manch andere auf das Kinderlied: „Der Finder behält es, der Verlierer weint.“ Das klingt verlockend, ist aber nicht richtig. Vor Kurzem wurde ein deutsches Pärchen zu einer Haftstrafe verurteilt, weil es einen gefundenen Lottoschein über 30.000 Euro eingelöst und die Hälfte des Geldes ausgegeben hatte. Außerdem wurden die beiden angewiesen, der Dame, die den Lottoschein ursprünglich gekauft hatte, die restlichen 15.000 Euro zurückzuzahlen. In den meisten Ländern der Erde muss der Finder von Gesetzes wegen alle zumutbaren Mittel aufwenden, um den Eigentümer zu finden. In zahlreichen Ländern steht dem Finder eine Belohnung zu, oft ein prozentualer Anteil am Wert des Gegenstandes. Selbstverständlich kann man eine 1-Euro-Münze aufheben und behalten. Bei wertvolleren Dingen gilt jedoch eine rechtlich genauere Regel: Finder dürfen etwas nur dann behalten, wenn sie versucht haben, den Eigentümer zu finden, aber kein Eigentümer ermittelt werden kann. Und diejenigen, die etwas verloren haben, haben den besten Rechtsanspruch. Aber was passiert im wirklichen Leben?",
    modelAnswer: "A: Der Text fragt, ob man behalten darf, was man findet. Er erzählt von einem Paar, das einen gefundenen Lottoschein eingelöst hat und dafür verurteilt wurde. Was würdest du tun, wenn du eine Brieftasche findest?\n\nB: Ich würde sie auf jeden Fall abgeben, entweder im Fundbüro oder bei der Polizei. Ich habe selbst einmal mein Portemonnaie verloren. Das war schrecklich, vor allem wegen der Ausweise und Karten.\n\nA: Das kann ich gut verstehen. Ich glaube, die meisten Menschen würden eine Brieftasche abgeben. Bei Bargeld ohne Namen ist es schwieriger. Wenn man fünfzig Euro auf der Straße findet, weiß man ja nicht, wem sie gehören.\n\nB: Das stimmt. Laut Text muss man trotzdem versuchen, den Eigentümer zu finden. Nur bei sehr kleinen Beträgen, wie einer Münze, darf man es einfach behalten.\n\nA: Das wusste ich nicht genau. Ich finde es gut, dass es in vielen Ländern eine Belohnung für den Finder gibt. Das motiviert die Leute, ehrlich zu sein.\n\nB: Ja, aber eigentlich sollte man auch ohne Belohnung ehrlich sein. Man stelle sich vor, man hätte selbst etwas Wertvolles verloren.\n\nA: Natürlich. Trotzdem ist eine Belohnung eine schöne Geste. Bei dem Lottoschein im Text hätte das Paar ja auch einen Finderlohn bekommen können, statt im Gefängnis zu landen.\n\nB: (lacht) Das war wirklich keine kluge Entscheidung. Ich finde, man sollte schon Kindern beibringen, dass „Der Finder behält es“ nicht stimmt. Viele glauben das ja wirklich.\n\nA: Einverstanden. Und die Fundbüros könnten bekannter sein. Viele Menschen wissen gar nicht, wo das nächste Fundbüro ist. Vielleicht wäre eine Online-Datenbank für Fundsachen hilfreich.\n\nB: Gute Idee, dann findet man verlorene Dinge viel schneller wieder. Also: Gefundenes sollte man abgeben, Ehrlichkeit lohnt sich, und es sollte einfacher sein, Fundsachen zu melden.\n\nA: Genau, so sehe ich das auch.",
  },
  {
    title: "Teilzeitarbeit auch für Männer?",
    body: "Teilzeitjobs machen Männer krank. Zu diesem Ergebnis kam jüngst eine Krankenkassen-Studie, der zufolge Teilzeitarbeiter mit 20 Stunden wöchentlicher Arbeitszeit häufiger depressiv werden und mehr Psychopharmaka einnehmen als Männer mit Vollzeitjobs. Ist der Schluss für die Unternehmen also, keine Männer in Teilzeit anzustellen? Durchaus nicht, denn aus Sicht der Unternehmen spricht eine Reihe von Argumenten dafür, auch Männern halbe Arbeitsstellen anzubieten. Die meisten Teilzeitarbeitenden kümmern sich während der Zeit, die sie nicht am Arbeitsplatz verbringen, um ihre Kinder. Erfahrungen in diesem Bereich äußern sich nach Meinung vieler Experten in besonderen Fähigkeiten, die dem Unternehmen zugutekommen: Organisationstalent, Flexibilität oder die Fähigkeit zu rascher und unkomplizierter Problemlösung. Wenn Arbeitnehmer weniger Zeit für bestimmte Aufgaben zur Verfügung haben, nutzen sie diese oft viel effizienter, indem sie konzentrierter arbeiten und weniger „Leerlauf“ haben. Dadurch steigt auch die Zufriedenheit mit der eigenen Leistung, was sich wiederum positiv auf das Arbeitsumfeld auswirken kann. Günstig ist für ein Unternehmen unter Umständen auch die Arbeitsplatzteilung, bei der zwei oder mehr Mitarbeiter einen Aufgabenbereich untereinander aufteilen. Damit wird ein spezifisches Know-how geteilt, und das Wissen in diesem bestimmten Bereich bleibt auch dann erhalten, wenn einer der Betroffenen aus dem Unternehmen ausscheidet. Urlaub oder Krankheitsfälle sind leichter zu bewältigen, wenn immer eine kompetente Kraft bereitsteht. Teilzeitarbeit ist freilich mit höheren Versicherungskosten und einem zusätzlichen Verwaltungsaufwand in der Personalabteilung verbunden. Auch die Ausgaben für die Weiterbildung der Mitarbeiter steigen mit der Zahl der Beschäftigten. Insgesamt bietet Teilzeitarbeit von Männern für Unternehmen eine ganze Reihe von Vorteilen, und für die Männer selbst sollten sich weniger Stress und mehr Zeit für die Familie auf Dauer positiv auswirken. So kommen die Studienleiter denn auch zu dem Schluss, dass Männer vor allem lernen müssen, sich von klassischen Rollenbildern zu verabschieden und ihre Selbstbestätigung nicht nur aus dem Beruf zu beziehen.",
    modelAnswer: "A: In dem Text geht es um Teilzeitarbeit für Männer. Eine Studie sagt, dass Männer in Teilzeit häufiger depressiv werden. Gleichzeitig nennt der Text viele Vorteile für die Unternehmen. Was denkst du darüber?\n\nB: Die Studie hat mich überrascht. Vielleicht liegt es daran, dass Männer in Teilzeit oft nicht ernst genommen werden. Viele denken immer noch, ein richtiger Mann arbeitet Vollzeit.\n\nA: Das glaube ich auch. Das Problem ist dann nicht die Teilzeit, sondern die Einstellung der Gesellschaft. Mein Bruder arbeitet in Teilzeit, um mehr Zeit für seine Kinder zu haben, und seine Kollegen machen manchmal dumme Witze.\n\nB: Das ist schade. Dabei nennt der Text gute Argumente: Wer sich um Kinder kümmert, lernt Organisation und Flexibilität. Und wer weniger Zeit hat, arbeitet oft konzentrierter.\n\nA: Genau, das kenne ich von mir selbst. Wenn ich weiß, dass ich um zwei Uhr gehen muss, verschwende ich keine Zeit. Trotzdem gibt es auch Nachteile: weniger Geld und später weniger Rente.\n\nB: Das stimmt, und manchmal schlechtere Karrierechancen. Führungspositionen sind fast immer Vollzeitstellen. Ich finde, hier müssten die Firmen umdenken, zum Beispiel mit geteilten Führungsstellen.\n\nA: Das Jobsharing wird im Text ja auch erwähnt. Ich finde das eine gute Idee, weil zwei Personen mehr Ideen haben und sich gegenseitig vertreten können.\n\nB: Ja, aber es erfordert viel Absprache. Nicht jeder Job eignet sich dafür. In einer Produktion mit Schichtarbeit ist das sicher schwieriger als im Büro.\n\nA: Natürlich. Ich denke trotzdem, dass mehr Männer in Teilzeit gut für die Gleichberechtigung wären. Dann könnten auch Frauen leichter mehr arbeiten, wenn sie möchten.\n\nB: Da stimme ich dir zu. Also unser Fazit: Teilzeit sollte für Männer genauso normal sein wie für Frauen, Firmen sollten flexible Modelle anbieten, und die Gesellschaft muss ihre Vorurteile ablegen.\n\nA: Genau. Dann wird Teilzeit hoffentlich auch für Männer kein Grund mehr zum Krankwerden sein.",
  },
  {
    title: "Englisch als weltweite Unternehmenssprache",
    body: "Für international tätige Firmen ist die Konzernsprache Englisch selbst in anderssprachigen lokalen Märkten selbstverständlich geworden. Das Internet hat diese Entwicklung noch weiter beschleunigt. Über die Vor- und Nachteile kann man geteilter Meinung sein. Faktum ist, dass Englisch die Sprache der Wirtschaft und Wissenschaft geworden ist, und daran wird sich kaum etwas ändern. Kritiker dieser Entwicklung wenden jedoch ein, dass Sprache mehr sei als bloße Information. Die farblose und emotionslose Verwendung von oft unzulänglich beherrschtem Englisch sei nicht geeignet, wirklich Brücken zu schlagen. Dem halten Befürworter entgegen, dass für praktisch alle global tätigen Unternehmen, unabhängig von ihrem Heimatstandort, Englisch zur Sprache für das Anknüpfen und Pflegen von Kontakten auf der Welt geworden sei: vielleicht ein ungeschliffenes Mittel, um die Geschäftskulturen zusammenzubringen, aber immerhin ein erster Schritt. Außerdem spare man so beträchtliche Mittel für Dolmetscher und Übersetzungen. Was sich für die Unternehmen wirtschaftlich rechnet, löst bei den Mitarbeitern aber oft Ängste aus. Sie fühlen sich in ihren Fähigkeiten eingeschränkt. Besitzen sie in ihrer Muttersprache einen großen Wortschatz und können sich sicher ausdrücken, verlieren sie diese Fähigkeiten oft in einer Fremdsprache. Eine gemeinsame Sprache erleichtere zweifellos die Kommunikation und die Teambildung, räumen die Gegner ein. Aber eine gemeinsame Sprache vermittle den Menschen auch die Illusion, dass sie tatsächlich wirksam miteinander kommunizieren. Die gleichen Wörter können in anderen lokalen Gegebenheiten jedoch eine völlig unterschiedliche Bedeutung bekommen, und eine andere Aussprache oder ein starker Akzent könne den Austausch alles andere als leicht machen. Unterschiedliche Denkmuster, die mit Sprache verbunden seien, könnten in solchen Unternehmenskulturen gar nicht zum Tragen kommen, und die Organisation könne somit das mögliche Potenzial an Ideen und Perspektiven ihrer Mitarbeiter nur beschränkt nutzen. Deshalb müsse Sprachenvielfalt bewahrt und gefördert werden, auch wenn man sich auf eine gemeinsame Sprache einigen wolle.",
    modelAnswer: "A: Der Text diskutiert, ob Englisch als Unternehmenssprache sinnvoll ist. In vielen internationalen Firmen wird ja nur noch Englisch gesprochen. Wie ist das in deiner Firma?\n\nB: Bei uns sind die E-Mails und Besprechungen mit dem Ausland auf Englisch, aber im Team sprechen wir Deutsch. Ich finde diese Mischung eigentlich gut.\n\nA: In meiner früheren Firma war alles auf Englisch, sogar die Gespräche in der Kaffeeküche. Das war für manche Kollegen schwierig, die nicht so gut Englisch konnten. Sie haben in Besprechungen kaum etwas gesagt.\n\nB: Genau das beschreibt der Text auch: Mitarbeiter fühlen sich eingeschränkt, wenn sie nicht in ihrer Muttersprache sprechen. Gute Ideen gehen verloren, weil sich jemand nicht traut.\n\nA: Andererseits ist eine gemeinsame Sprache für internationale Firmen notwendig. Man kann nicht für jedes Gespräch Dolmetscher bezahlen. Und Englisch ist nun einmal die Sprache der Wirtschaft.\n\nB: Das bestreite ich nicht. Aber der Text sagt auch, dass Sprache mehr ist als Information. In der Muttersprache kann man Humor und Gefühle viel besser ausdrücken. Das ist wichtig für ein gutes Arbeitsklima.\n\nA: Da hast du recht. Was wäre also eine gute Lösung? Ich denke, die Firmen sollten ihren Mitarbeitern Englischkurse anbieten, und zwar während der Arbeitszeit.\n\nB: Einverstanden. Und man könnte wie bei uns unterscheiden: Englisch für internationale Kommunikation, die Landessprache im lokalen Team. Dann fühlt sich niemand ausgeschlossen.\n\nA: Und umgekehrt sollten ausländische Mitarbeiter die Möglichkeit bekommen, die Landessprache zu lernen. Das hilft auch im Alltag außerhalb der Firma.\n\nB: Gute Ergänzung. Also unser Fazit: Englisch als gemeinsame Sprache ist praktisch und oft nötig, aber Firmen müssen ihre Mitarbeiter unterstützen und die Muttersprache nicht ganz verdrängen.\n\nA: Ja, so könnte man die Vorteile verbinden.",
  },
  {
    title: "Spezielle Schulen für hochbegabte Schüler: Separation oder Integration?",
    body: "Bekannt sind sie als Wunderkinder und Genies, doch ihr Potenzial können hochbegabte Kinder nur dann entfalten, wenn sie als solche erkannt und entsprechend gefördert werden. Aber wie fördert man außergewöhnliche Talente richtig? Eine Frage, über die Pädagogen und Bildungspolitiker seit Jahren debattieren. Unbestritten ist die Tatsache, dass talentierte Sportler nur dann zu Olympiasiegern werden, wenn sie in Schwerpunktzentren ihre Fähigkeiten gezielt entwickeln können. Was für Musiker, Sportler oder Tänzer gilt, wird für intellektuell Hochbegabte nicht immer akzeptiert. Unterricht muss auf einem hohen Niveau stattfinden, und viele zusätzliche Angebote in Kleingruppen sind notwendig. Denn auch hochbegabte Schüler sind verschieden. Dies können Spezialschulen bieten. Andererseits sollen außergewöhnlich begabte Schüler nicht ausgegrenzt werden. Eine ganzheitliche Begabungsentfaltung und Persönlichkeitsentwicklung erfordert Klassen, die aus hochbegabten und normal begabten Schülern zusammengesetzt sind. Andernfalls erreicht man eine einseitige Förderung im kognitiven Bereich. Doch was ist eigentlich Hochbegabung? Hochbegabung ist zunächst nichts anderes als die Fähigkeit („Potenzial“), Leistungen zu erbringen. Hochbegabung ist nicht dasselbe wie hohe Leistung selbst. Damit außergewöhnliche Begabungen auch tatsächlich zu außergewöhnlichen Leistungen führen können, sind neben der Intelligenz des Kindes weitere Faktoren nötig: Kreativität, Motivation, soziale Kompetenz, bestimmte Persönlichkeitsmerkmale und nicht zuletzt ein liebevolles, herausforderndes Umfeld, das das Kind anerkennt und optimal unterstützt.",
    modelAnswer: "A: Der Text fragt, ob hochbegabte Kinder spezielle Schulen besuchen sollten oder ob sie besser in normalen Klassen lernen. Was meinst du?\n\nB: Ich verstehe das Argument für Spezialschulen. Der Text vergleicht das mit Sportlern: Ein Talent braucht besondere Förderung. In einer normalen Klasse langweilen sich hochbegabte Kinder oft.\n\nA: Das stimmt. In meiner Schule gab es einen Jungen, der in Mathe viel weiter war als alle anderen. Er war gelangweilt und hat dann im Unterricht gestört. Die Lehrer dachten zuerst, er sei einfach frech.\n\nB: Genau das ist das Problem. Hochbegabung wird oft gar nicht erkannt. Trotzdem habe ich Zweifel an Spezialschulen. Wenn die Kinder nur unter Hochbegabten sind, fehlt ihnen vielleicht der Kontakt zu anderen.\n\nA: Das sagt der Text auch: Es geht nicht nur um Wissen, sondern auch um die Persönlichkeit. Später im Beruf müssen sie mit ganz unterschiedlichen Menschen zusammenarbeiten.\n\nB: Richtig. Vielleicht wäre eine Mischung die beste Lösung: Die Kinder bleiben in ihrer normalen Klasse, bekommen aber zusätzliche Angebote, zum Beispiel Kurse in Kleingruppen oder Projekte an der Universität.\n\nA: Das finde ich gut. Man könnte sie auch in einem Fach in eine höhere Klasse schicken. Dann sind sie gefordert, bleiben aber in ihrer Klassengemeinschaft.\n\nB: Ja. Allerdings brauchen die Lehrer dafür eine gute Ausbildung, damit sie Hochbegabung überhaupt erkennen. Viele Lehrer haben dafür keine Zeit bei dreißig Schülern in der Klasse.\n\nA: Das ist ein wichtiger Punkt. Kleinere Klassen würden übrigens allen Schülern helfen, nicht nur den Hochbegabten.\n\nB: Absolut. Ich finde es auch wichtig, dass man die Kinder nicht unter Druck setzt. Hochbegabt heißt ja nicht, dass man immer die besten Noten haben muss.\n\nA: Einverstanden. Unser Fazit: Statt Spezialschulen lieber gezielte Förderung in normalen Schulen, besser ausgebildete Lehrer und kleinere Klassen.",
  },
  {
    title: "Sind Klassenfahrten sinnvoll?",
    body: "Klassenfahrten sind unserer Meinung nach wichtig und gut, weil sie die Klassengemeinschaft stärken. Man lernt sich noch besser kennen und lernt Lehrer auch mal etwas anders kennen und nicht nur vom Unterricht her. Man lernt, miteinander klarzukommen, und ist selber für sich verantwortlich. Vernünftige Klassenfahrtsziele sind von der 4. bis zur 9. Klasse eventuell Nordsee, Köln und Berlin. Ab der 10. Klasse oder Oberstufe sind auch Spanien oder Frankreich in Ordnung. Klassenfahrten sollten nicht zu teuer sein, damit auch Familien mit nicht so viel Geld es sich leisten können. Falls es nicht bezahlt werden kann, sollte die Stadt oder die Schule finanziell ein bisschen nachhelfen, damit jeder Schüler dabei sein kann. Eine Klassenfahrt sollte maximal 500 € kosten und eine Woche lang sein. Klassenfahrtsziele wie Australien oder Südamerika sind eher nicht so angebracht. Eine Klassenfahrt sollte von vornherein gut strukturiert sein, damit die Schüler sich an einen Tagesablauf halten können und damit es nicht langweilig wird. Angebrachte Sehenswürdigkeiten sind z. B. in Berlin das Brandenburger Tor, der Reichstag oder in Köln der Dom. Es sollte auch Wert auf die Wünsche und Vorschläge der Schüler gelegt werden. (Malte, Noah) Die Hauptgründe von Klassenfahrten sind die Stärkung der Klassengemeinschaft und des Zusammenhaltes sowie das Bilden von Freundschaften (z. B. die Kennenlernfahrt in der 5. Klasse, die extra darauf ausgelegt ist) und diese sind meiner Meinung nach gar nicht so schlecht, gerade wenn es um Sachen wie Stadtrallyes geht, wo man viel Zeit mit seinen Klassenkameraden verbringen muss. Da kann man sich auf eine Art und Weise kennenlernen, die im normalen Alltag nicht stattfinden kann. Demnach sind Klassenfahrten meiner Meinung nach gut, wenn sie gut durchdacht sind und die Schüler auch genug Zeit haben, sich auszuruhen. (Dominik) Unserer Meinung nach sind Klassenfahrten sehr gut, weil sich die Schüler im fünften Jahrgang zum Beispiel besser kennenlernen können. Außerdem machen Klassenfahrten den Schülern und Lehrern meistens sehr viel Spaß und sie sind pädagogisch wertvoll, da man auch Dinge besichtigt, die man nicht immer in den Schulbüchern finden kann. Es ist eine sehr gute Möglichkeit für Schüler, deren Eltern nicht so viel Geld haben, wichtige Städte und Landschaften zu besichtigen. Wenn die Klassenfahrten dann doch zu teuer sind für manche Eltern, können sie Unterstützung von der Gemeinde bzw. Stadt beantragen. Außerdem stärken Klassenfahrten die Klassengemeinschaft und die Schüler bekommen ein besseres Verhältnis zu ihren Lehrern, woraufhin sie im Unterricht besser klarkommen können.",
    modelAnswer: "A: Der Text ist eine Meinung von Schülern zu Klassenfahrten. Sie finden Klassenfahrten wichtig, weil sie die Gemeinschaft stärken. Siehst du das auch so?\n\nB: Ja, auf jeden Fall. Meine schönsten Erinnerungen an die Schulzeit sind von Klassenfahrten. Wir waren in der achten Klasse in Berlin, und danach war die Klasse viel enger zusammen.\n\nA: Bei mir war es ähnlich. Man lernt auch die Lehrer von einer anderen Seite kennen. Unser Mathelehrer war auf der Fahrt plötzlich richtig lustig.\n\nB: (lacht) Das kenne ich. Ein Punkt im Text ist mir besonders wichtig: Die Fahrt darf nicht zu teuer sein. Es gibt Familien, die sich fünfhundert Euro nicht leisten können.\n\nA: Da stimme ich zu. Fünfhundert Euro sind für viele schon sehr viel. Ich finde die Idee gut, dass die Schule oder die Stadt hilft. Kein Kind sollte zu Hause bleiben müssen, weil die Eltern nicht genug Geld haben.\n\nB: Genau. Man könnte auch als Klasse Geld sammeln, zum Beispiel mit einem Kuchenverkauf oder einem Sponsorenlauf. Dann wird es für alle günstiger, und es stärkt schon vorher die Gemeinschaft.\n\nA: Gute Idee. Bei den Zielen finde ich den Vorschlag im Text vernünftig: Für jüngere Schüler Ziele in Deutschland, für ältere vielleicht ins Ausland. Australien wäre wirklich übertrieben.\n\nB: Ja. Mir gefällt auch, dass die Schüler mitbestimmen sollen. Wenn sie das Programm mitplanen, sind sie motivierter. Aber es braucht auch klare Regeln, damit es nicht chaotisch wird.\n\nA: Natürlich, die Lehrer tragen ja die Verantwortung. Manche Eltern und Lehrer kritisieren allerdings, dass auf Klassenfahrten nicht viel gelernt wird.\n\nB: Das sehe ich anders. Man lernt Selbstständigkeit, Rücksicht und Teamarbeit. Das ist genauso wichtig wie Mathe oder Deutsch. Und man sieht Sehenswürdigkeiten, über die man sonst nur liest.\n\nA: Da hast du recht. Also unser Fazit: Klassenfahrten sind sinnvoll, wenn sie bezahlbar sind, die Schüler mitplanen dürfen und es klare Regeln gibt.",
  },
  {
    title: "Zweisprachigkeit bei Kindern",
    body: "Die Gründe für eine zwei- oder mehrsprachige Erziehung können ganz vielfältig sein. Tatsächlich ist die Mehrheit aller Menschen bilingual. Viele wohnen in mehrsprachigen Ländern, andere lernen neben der Landessprache auch die Sprache(n) ihrer Eltern oder Großeltern. Auch die Erziehung in einer Fremdsprache ist möglich, wenn die Eltern diese Sprache gut beherrschen und gerne in ihr kommunizieren. Die Vorteile einer mehrsprachigen Erziehung liegen meist auf der Hand. Indem Eltern in ihrer Muttersprache mit ihrem Kind sprechen, helfen sie diesem, eine Beziehung zu ihrer Kultur aufzubauen und eine eigene kulturelle Identität zu entwickeln. Wer sein Kind in mehr als einer Sprache erzieht, möchte ihm zudem vielleicht einen Vorsprung für später – für die Schule, den Beruf und das Reisen – geben. Doch das Aufwachsen mit mehreren Sprachen bringt nicht nur Vorteile für die Kommunikation oder etwa die Karriere. „Mehrsprachigkeit erlaubt Kindern, die Welt in einem vollkommen anderen Licht zu sehen“, sagt Stephanie Meade vom Online-Magazin InCultureParent. Sie werden offener und toleranter anderen Kulturen gegenüber und verfügen über die besten Voraussetzungen, um ihren Horizont ihr Leben lang zu erweitern. Ist es denn sinnvoll, Kinder mehrsprachig zu erziehen? Während noch vor wenigen Jahrzehnten angenommen wurde, dass eine zweisprachige Erziehung Kinder überfordert, ihre Entwicklung hemmt oder sie beide Sprachen nur unvollkommen lernen lässt, sind heute die kognitiven Vorteile einer mehrsprachigen Erziehung anerkannt. Unter Wissenschaftlern besteht Übereinstimmung, dass mehrsprachige Kinder mühelos zwischen den verschiedenen Sprachen unterscheiden und separate Kompetenzen in ihnen entwickeln können. Die „Critical Period Hypothesis“ geht darüber hinaus davon aus, dass Kinder nicht nur problemlos mehrere Sprachen lernen können, sondern dass sie es sogar besser tun als Erwachsene und dabei größere Erfolge erzielen als Menschen, die erst später im Leben anfangen, eine Sprache zu lernen. Unumstritten ist diese These allerdings nicht. So vertritt der Sprachwissenschaftler François Grosjean beispielsweise die Ansicht, dass man in jedem Alter mehrsprachig werden kann und oft nur seinen Akzent beibehält. Der entscheidende Vorteil beim Spracherwerb von Kindern ist allerdings offensichtlich: Während Erwachsene meist systematisch Vokabeln, Grammatik und Syntax einer neuen Sprache pauken müssen, lernen Kinder diese intuitiv und relativ mühelos.",
    modelAnswer: "A: Der Text beschreibt die Vorteile, wenn Kinder zweisprachig aufwachsen: Sie entwickeln eine Beziehung zur Kultur ihrer Eltern, haben später Vorteile im Beruf und werden offener. Hast du Erfahrungen damit?\n\nB: Ja, meine Kinder wachsen mit Persisch und Deutsch auf. Zu Hause sprechen wir Persisch, im Kindergarten Deutsch. Mir ist es sehr wichtig, dass sie mit ihren Großeltern sprechen können.\n\nA: Das finde ich toll. Genau das meint der Text mit kultureller Identität. Funktioniert es gut, oder gibt es auch Schwierigkeiten?\n\nB: Am Anfang haben sie die Sprachen oft gemischt. Mein Sohn hat zum Beispiel deutsche Wörter in persische Sätze eingebaut. Ich hatte Angst, dass er keine Sprache richtig lernt.\n\nA: Das ist eine typische Sorge. Ich habe gelesen, dass Mischen normal ist und mit der Zeit aufhört. Wichtig ist wohl, dass jeder Elternteil konsequent bei einer Sprache bleibt.\n\nB: Ja, so machen wir es jetzt. Was mich am Text etwas stört: Er klingt so, als hätte Zweisprachigkeit nur Vorteile. Für die Eltern ist es auch anstrengend, besonders wenn die Kinder lieber Deutsch sprechen, weil alle Freunde Deutsch sprechen.\n\nA: Das kann ich mir vorstellen. Vielleicht helfen Bücher, Filme oder Spielgruppen in der Familiensprache. Dann merken die Kinder, dass die Sprache nicht nur zu Hause wichtig ist.\n\nB: Genau, in unserer Stadt gibt es einen Samstagskurs für Kinder, die Persisch lernen. Dort treffen sie andere Kinder in der gleichen Situation. Das motiviert sie sehr.\n\nA: Und was denkst du über Eltern, die in einer Fremdsprache erziehen, zum Beispiel Deutsche, die mit ihren Kindern Englisch sprechen? Das wird im Text auch erwähnt.\n\nB: Wenn sie die Sprache wirklich sehr gut sprechen, warum nicht. Aber ich finde, Gefühle drückt man am besten in der Muttersprache aus. Das ist für die Beziehung zum Kind wichtig.\n\nA: Da stimme ich zu. Unser Fazit: Zweisprachigkeit ist eine große Chance, braucht aber Geduld, Konsequenz und Unterstützung außerhalb der Familie.",
  },
  {
    title: "Sparkonto für Kinder",
    body: "Früher gab es Geld ins Sparschwein, das einmal im Jahr aufs Sparbuch wanderte. Oder einen Banksparplan mit monatlichen Einzahlungen. Beides lohnt sich derzeit nicht mehr, wenn man Geld für seine Kinder, Enkel oder Paten sparen will. Die Zeitschrift „Finanztest“ hat in ihrer neuesten Ausgabe Geldanlagen von rund 150 Banken für Kinder untersucht. Das Ergebnis: Es ist gar nicht so einfach, noch eine einigermaßen zufriedenstellende Rendite zu finden – aber es geht. Dabei unterscheiden die Experten zwischen verschiedenen Kategorien: Spar- oder Girokonten für kleine Geldgeschenke: Viele Banken und Sparkassen bieten spezielle Guthabenkonten für Minderjährige an, die meist besser verzinst sind als normale Konten – allerdings gelten dafür in der Regel Höchstanlagebeträge. Bundesweit bietet etwa die Evenord-Bank das E-Elefanto-Sparbuch an, bei dem Beträge bis 2500 Euro mit zwei Prozent pro Jahr verzinst werden. In Berlin oder Hamburg bieten auch die Sparkassen attraktive Zinsen für kleine Sparbeträge. Einmalanlagen für größere Geldgeschenke: Bei höheren Beträgen rät „Finanztest“ zum Festgeldkonto. Auch dabei gibt es teilweise spezielle Angebote für Minderjährige. Bei der Frankfurter Eurocity Bank etwa erhalten Kinder und Jugendliche für Summen ab 5000 Euro derzeit 1,85 Prozent Zinsen pro Jahr, wenn sie das Geld auf zehn Jahre festlegen. Bei der Cronbank aus Dreieich sind es immerhin 1,8 Prozent, dafür reicht schon eine Mindestanlage von 1000 Euro. ETF-Sparpläne für monatliche Einzahlungen: Wer das Risiko nicht scheut, kann mit einem ETF-Sparplan deutlich mehr Rendite rausholen. „Finanztest“ empfiehlt solche Pläne für alle, die dem Nachwuchs ein kleines Vermögen aufbauen wollen. Dabei reicht oft schon eine Einzahlung von 25 Euro pro Monat, das Geld fließt in sogenannte Indexfonds (ETF), die einen bestimmten Aktienindex nachbilden. Die Experten empfehlen dabei möglichst breit gefasste Indizes wie den MSCI World oder den MSCI ALL Country World, da diese das Risiko stärker streuen als etwa der deutsche Aktienindex.",
    modelAnswer: "A: Im Text geht es darum, wie man Geld für Kinder sparen kann. Früher hatte man ein Sparbuch, heute lohnt sich das laut Text kaum noch, weil die Zinsen niedrig sind. Sparst du für deine Kinder?\n\nB: Ja, wir legen jeden Monat einen kleinen Betrag zur Seite. Ehrlich gesagt haben wir uns aber nie genau informiert, welche Anlage am besten ist. Das Geld liegt einfach auf einem Sparkonto.\n\nA: So geht es vielen Eltern. Der Text zeigt, dass es große Unterschiede zwischen den Banken gibt. Es lohnt sich also, Angebote zu vergleichen, zum Beispiel mit Tests von Verbraucherzeitschriften.\n\nB: Das stimmt. Allerdings muss man vorsichtig sein. Banken werben gern mit hohen Zinsen, aber oft nur für kleine Beträge oder für kurze Zeit. Das steht meistens im Kleingedruckten.\n\nA: Genau, im Text wird auch erwähnt, dass es Höchstbeträge gibt. Und bei langfristigen Anlagen sollte man sich gut beraten lassen, am besten von einer unabhängigen Stelle und nicht nur von der eigenen Bank.\n\nB: Da hast du recht. Für mich ist aber eine andere Frage noch wichtiger: Wofür sparen wir eigentlich? Für das Studium, den Führerschein oder die erste Wohnung?\n\nA: Das ist ein guter Punkt. Je nach Ziel braucht man das Geld früher oder später, und dann passt eine andere Anlage. Wichtig finde ich auch, dass die Kinder selbst etwas über Geld lernen.\n\nB: Absolut. Wir geben unserer Tochter Taschengeld, und sie spart einen Teil davon in einer Spardose. So lernt sie, dass man auf etwas warten muss, wenn man es sich wünscht.\n\nA: Das finde ich vorbildlich. Ich glaube, dieses Wissen ist am Ende wertvoller als ein paar Prozent Zinsen.\n\nB: Da stimme ich dir völlig zu. Also: früh anfangen, auch mit kleinen Beträgen, Angebote vergleichen, sich unabhängig beraten lassen und die Kinder an den Umgang mit Geld gewöhnen.\n\nA: Genau, so haben die Kinder später doppelt etwas davon.",
  },
  {
    title: "Haushaltsgeräte erleichtern die Hausarbeit",
    body: "Elektrische Küchengeräte sind wahre Multitalente! Sie mixen, kneten und schlagen, erhitzen, kochen und braten. Es gibt kaum eine Küchenarbeit, die unter Zuhilfenahme eines ausgeklügelten Haushaltsgeräts nicht zu meistern wäre. Dank ihnen können selbst blutige Anfänger in Windeseile zu talentierten Küchenprofis werden und dabei weniger Zeit benötigen als erfahrene Küchenkräfte. Gerade weil sie so viel Kraft und Zeit sparen, sind elektrische Küchengeräte eine beliebte Geschenkoption zum Weihnachtsfest. Kaffeepad-Maschinen: perfekte Dosierung und beste Qualität auf Knopfdruck. Zu den wohl beliebtesten Haushaltsgeräten zählen moderne Kaffee- und Espressomaschinen. Beide werden viel gebraucht: Egal ob am Morgen zum Wachwerden oder am Nachmittag zu Gebäck und Kuchen. Das schwarze Heißgetränk ist das Liebste der Deutschen und wird darum besonders häufig angeboten! Neben den klassischen Kaffeemaschinen mit Filter zum Einlegen sind es vor allem die superkomfortablen Pad-Maschinen, die es den immer anspruchsvoller werdenden Kaffeegenießern von heute angetan haben. Das ist gut nachzuvollziehen, denn ihre Anwendung ist angenehm leicht und schnell vollzogen. Darüber hinaus ist es zur Freude vieler Single-Haushalte nicht länger erforderlich, in großen Mengen zu kochen. Man profitiert von einer deutlich einfacheren Dosierung und einer Technik, die es schafft, ein bis zwei große oder auch kleine Tassen optimal mit Kaffee zu befüllen – ohne, dass man selbst hinzusehen oder einzuschreiten braucht. Spart Zeit und Geld: viele Funktionen in einer Maschine. Auch praktische Küchenmaschinen und starke Mixer liegen hoch im Kurs. Kein Wunder, denn es handelt sich um wahre Multitalente. So kann ein einziges Gerät gleich viele andere ersetzen: Innovative Küchenmaschinen können Teig rühren oder Sahne schlagen, ohne dass etwas danebengeht, besitzen einen Durchlaufschnitzler und einen Fleischwolf. Dabei sind sie stromsparend und weitaus günstiger zu haben, als es die meisten jetzt vermuten würden. Sicheres Arbeiten steht dabei stets im Vordergrund: Die vorteilhaften Haushaltsgeräte kommen mit integriertem Kabel-Staufach, Schutzdeckel und Einfüllhilfen sowie mit einem eingebauten Schutzmechanismus, der das Gerät automatisch abschaltet, bevor es sich überlasten kann. Der Standmixer – eines der beliebtesten Haushaltsgeräte: Kraftvolle Mixer sind ebenfalls Bestandteil vieler Küchenmaschinen. Dennoch gehören sie nach wie vor zu den Haushaltsgeräten, die von den meisten Kunden am liebsten separat angeschafft werden.",
    modelAnswer: "A: Der Text lobt elektrische Küchengeräte, die angeblich alles können: mixen, kneten, kochen. Er klingt fast wie Werbung. Wie siehst du das?\n\nB: Ja, das ist mir auch aufgefallen. Der Text ist ziemlich einseitig. Natürlich erleichtern manche Geräte die Arbeit, aber man braucht nicht alles, was es zu kaufen gibt.\n\nA: Das finde ich auch. Ich habe eine Küchenmaschine, die ich wirklich oft benutze, zum Beispiel für Brotteig. Aber in meinem Schrank steht auch ein Waffeleisen, das ich in fünf Jahren zweimal benutzt habe.\n\nB: (lacht) So etwas hat fast jeder. Viele Geräte werden verschenkt, wie der Text sagt, und dann stehen sie herum. Das ist eigentlich Verschwendung, auch für die Umwelt.\n\nA: Genau. Interessant finde ich die Kaffeepad-Maschinen, die im Text gelobt werden. Die sind praktisch, aber sie produzieren viel Müll, und der Kaffee ist pro Tasse ziemlich teuer.\n\nB: Das stimmt. Ich trinke meinen Kaffee lieber aus einer normalen Filtermaschine. Der Text behauptet außerdem, dass Anfänger mit den Geräten schnell zu Profis werden. Das glaube ich nicht. Kochen lernt man durch Übung, nicht durch Technik.\n\nA: Da gebe ich dir recht. Andererseits können Geräte älteren Menschen oder Menschen mit wenig Kraft wirklich helfen. Meine Großmutter kann wegen ihrer Hände nicht mehr gut rühren, für sie ist ein Handmixer eine große Hilfe.\n\nB: Das ist ein gutes Beispiel. Es kommt also darauf an, wer das Gerät benutzt und wofür. Ich würde vor dem Kauf immer überlegen: Brauche ich das wirklich, und wie oft werde ich es benutzen?\n\nA: Und man könnte Geräte auch leihen oder teilen, zum Beispiel unter Nachbarn. Einen Entsafter braucht man ja vielleicht nur im Sommer.\n\nB: Gute Idee. Unser Fazit: Küchengeräte können sehr nützlich sein, aber man sollte bewusst kaufen, auf Qualität und Umwelt achten und nicht alles glauben, was die Werbung verspricht.\n\nA: Genau, weniger Geräte, die man wirklich nutzt, sind besser als ein voller Schrank.",
  },
  {
    title: "Einkaufen mit dem elektronischen Personalausweis",
    body: "Sicher Geld überweisen, einen schnellen Blick aufs Rentenkonto werfen oder die unkomplizierte Alterskontrolle beim Online-Shop. All das und noch viel mehr soll der „elektronische Personalausweis“ (E-Perso) möglich machen. Denn zusammen mit einem Lesegerät und einer PC-Software namens AusweisApp können sich Besitzer eines E-Persos im Internet ausweisen. Doch kaum jemand nutzt die neuen Möglichkeiten. Viele Bürger haben Angst um ihre Daten und kaufen lieber umständlich ein, statt ihren Ausweis dafür zu benutzen. Vielleicht liegt der mangelnde Erfolg aber auch daran, dass der E-Perso durch die neuen Funktionen teurer geworden ist. Wer den E-Perso bestellt, zahlt dafür etwa 30 Euro. Und damit die Onlinefunktionen nutzbar sind, muss die sogenannte digitale Identifizierung bei Aushändigung des Ausweises aktiviert werden. Auch ein Lesegerät muss der Nutzer kaufen, um den Ausweis im Internet einsetzen zu können. Zudem: Die Zahl der Firmen, die Dienstleistungen mit Einsatz des E-Perso unterstützen, ist eher klein: Die Kosten sind für die meisten Anbieter zu hoch, und außerdem existieren Alternativen, wenn Kunden sich identifizieren müssen. Trotzdem glauben Experten an den E-Perso und sagen: Es wird in Zukunft mehr Anwendungen geben. Ähnlich sieht das der Sprecher des zuständigen Bundesministeriums, Philipp Spauschus: „Je mehr Bürgerinnen und Bürger die Funktion eingeschaltet lassen, desto eher rechnen sich die Investitionen der Wirtschaft und der Verwaltung in die Entwicklung von attraktiven Angeboten.“ Bis 2020 soll jeder Deutsche einen E-Perso erhalten. Derzeit sind nur ca. 13,5 Millionen neue Ausweise im Umlauf und wiederum nur bei ca. 3,8 Millionen ist die sogenannte digitale Identifizierung aktiviert worden, das heißt, nur diese Personen wollen den Ausweis überhaupt zur Identifizierung z. B. im Internet verwenden. Bis alle Bürgerinnen und Bürger den Ausweis dafür verwenden, wird es also wohl noch lange dauern. Oder wird der E-Perso wieder abgeschafft?",
    modelAnswer: "A: In dem Text geht es um den elektronischen Personalausweis. Man kann sich damit online ausweisen, zum Beispiel bei Behörden oder beim Einkaufen. Laut Text nutzt ihn aber kaum jemand. Nutzt du die Online-Funktion?\n\nB: Nein, ehrlich gesagt nicht. Ich wusste lange gar nicht, dass mein Ausweis das kann. Und als ich es wusste, hatte ich die PIN nicht mehr.\n\nA: (lacht) Das geht vielen so. Der Text nennt als Grund vor allem die Angst um die eigenen Daten. Kannst du das verstehen?\n\nB: Ja, teilweise. Man hört ja oft von Hackerangriffen und gestohlenen Daten. Wenn mein Ausweis online genutzt wird, habe ich Angst, dass jemand meine Identität missbraucht.\n\nA: Ich glaube allerdings, dass der elektronische Ausweis eher sicherer ist als viele andere Methoden. Man braucht ja den Ausweis und die PIN. Ein einfaches Passwort ist viel leichter zu stehlen.\n\nB: Das ist ein gutes Argument. Ein anderes Problem steht auch im Text: Es gibt nur wenige Angebote, bei denen man den Ausweis benutzen kann, und man brauchte früher extra ein Lesegerät.\n\nA: Stimmt, aber heute kann man oft das Smartphone als Lesegerät benutzen. Der Text ist da vielleicht nicht mehr ganz aktuell. Trotzdem kennen viele Menschen diese Möglichkeit nicht.\n\nB: Ich denke, der Staat müsste besser informieren und mehr Dienste anbieten, die wirklich nützlich sind, zum Beispiel einen Antrag beim Amt online stellen statt stundenlang zu warten.\n\nA: Das wäre ein echter Vorteil. Wenn man merkt, dass man dadurch Zeit spart, nutzt man es auch. Wichtig wäre aber auch, dass es weiterhin den normalen Weg gibt, für Menschen ohne Internet.\n\nB: Einverstanden. Also: Der elektronische Ausweis hat Potenzial, aber er braucht mehr Angebote, bessere Information und Vertrauen in den Datenschutz.\n\nA: Genau. Vielleicht probiere ich es selbst einmal aus – wenn ich meine PIN wiederfinde.",
  },
  {
    title: "Fernsehen bildet",
    body: "Weit verbreitet ist die Ansicht, dass das Fernsehen nichts zur Bildung beiträgt, sondern im Gegenteil seine Zuschauer verdummt. Betrachtet man den Großteil der Sendungen, scheint sich diese Ansicht zu bestätigen. Der Großteil der Fernsehsendungen besteht aus Unterhaltung, wenn auch in unterschiedlicher Form. Von Spielfilmen, Serien, Talkshows und den immer populärer werdenden Reality-Shows wird kaum jemand ernsthaft behaupten, dass sie zu einem Wissenszuwachs beitragen. Anders sieht es bei den Informations- und Wissenssendungen aus, welche durchaus bildend wirken können. „Vor allem der TV-Wissenschaftsjournalismus hat sich in den letzten Jahren weiter differenziert“, so Prof. Ruhrmann von der Jenaer Universität. Inhaltlich sei er serviceorientierter und unterhaltsamer geworden. Außerdem gebe es mehr und bessere Bilder, die umfassender eingeordnet und erklärt werden. Dies sei ein Gewinn für die Zuschauer. „Denn Bilder und Filmbeiträge wirken viel eindringlicher und stärker als gelesene oder gesprochene Texte“, weiß Medien-Experte Ruhrmann. Um also beim Fernsehen einen Lerneffekt zu erzielen, kommt es auf die Wahl der Programme und somit auch auf ein gutes Maß an Selbstdisziplin an. Denn ist es nicht verlockend, anstatt der Berichterstattung über die Grundlagen gesunder Ernährung einen unterhaltsamen Film anzuschauen? Gerade für Kinder ist daher der Nutzen des Fernsehens gering, insbesondere wenn sie unbeaufsichtigt fernsehen. Zwar gibt es eine Reihe gut gemachter, lehrreicher und unterhaltsamer Wissens- und Informationssendungen für Kinder, und dessen sind sich viele Eltern und Lehrer bewusst. Allerdings ergab eine Umfrage des Medienpädagogischen Forschungsverbundes Südwest, dass lediglich acht Prozent der befragten Kinder auf den Ratschlag ihrer Eltern hin und fünf Prozent auf die Empfehlung ihrer Lehrer solche Sendungen ansehen. Doch wenn diese Sendungen von Kindern gesehen werden, können sie eine Ergänzung zum schulischen Wissen sein und die Hemmschwelle vor der Wissenschaft senken. Denn Wissen lässt sich Kindern am schnellsten spielerisch vermitteln, zum Beispiel durch Quizfragen.",
    modelAnswer: "A: Der Text widerspricht der verbreiteten Meinung, dass Fernsehen dumm macht. Er sagt, dass vor allem Wissenssendungen durchaus bilden können. Stimmst du zu?\n\nB: Teilweise. Der Text gibt ja selbst zu, dass der größte Teil des Programms Unterhaltung ist: Serien, Talkshows, Reality-Shows. Davon lernt man wirklich wenig.\n\nA: Das stimmt. Aber es gibt auch sehr gute Dokumentationen. Ich habe zum Beispiel durch eine Dokumentation über das Meer mehr verstanden als früher im Biologieunterricht.\n\nB: Das kann ich mir vorstellen. Bilder bleiben oft besser im Gedächtnis als Texte. Das sagt auch der Experte im Text. Beim Deutschlernen helfen mir zum Beispiel Nachrichten mit Untertiteln sehr.\n\nA: Genau, das ist auch eine Art Bildung. Allerdings muss man aktiv zuschauen. Wenn der Fernseher nur nebenbei läuft, bleibt nicht viel hängen.\n\nB: Richtig. Ich glaube, viele Menschen schauen fern, um abzuschalten, nicht um zu lernen. Und das ist ja auch in Ordnung. Problematisch wird es erst, wenn man nur noch so konsumiert.\n\nA: Da hast du recht. Und heute schauen viele Menschen gar nicht mehr klassisches Fernsehen, sondern Videos im Internet. Dort gibt es auch viele gute Erklärvideos, aber leider auch viele falsche Informationen.\n\nB: Das ist ein wichtiger Punkt. Im Fernsehen gibt es Redaktionen, die die Informationen prüfen. Im Internet muss man selbst kritisch sein und auf die Quellen achten.\n\nA: Deshalb finde ich, man sollte in der Schule lernen, wie man gute von schlechten Sendungen oder Videos unterscheidet. Medienkompetenz ist heute genauso wichtig wie Lesen.\n\nB: Einverstanden. Unser Fazit wäre also: Fernsehen kann bilden, wenn man bewusst gute Sendungen auswählt und aktiv zuschaut, aber der größte Teil des Programms ist Unterhaltung.\n\nA: Und egal ob Fernsehen oder Internet: Man sollte immer kritisch bleiben.",
  },
  {
    title: "Selbst gekocht schmeckt es am besten",
    body: "Kochen am eigenen Herd liegt im Trend: „Selbst gekocht schmeckt besser, und ich weiß, was drin ist.“ Dieser Meinung sind immerhin 84 Prozent aller Deutschen, wie eine Befragung der Gesellschaft für Konsumforschung (GfK) ergab. Das ist jedoch nur einer der guten Gründe dafür, dass Selberkochen viel Zukunft hat. Warum noch selbst kochen, wo doch Fertiggerichte, Fast Food und Essen außer Haus die bequeme Lösung der täglichen Nahrungsfrage versprechen? Weil das Essen auf die Schnelle nicht selten mit Einbußen bei Geschmack und Qualität verbunden ist. Dabei liegen die vielen Vorteile des Selbstkochens auf der Hand. Man weiß, was im Essen drin ist. Wo Zutaten wie Obst, Gemüse und Kartoffeln im Supermarkt, auf dem Wochenmarkt oder beim Erzeuger eingekauft werden, bleiben Konservierung und Zusatzstoffe weitgehend aus dem Spiel. Selbstgekochtes bürgt für eine weitgehend natürliche Kost mit einem Minimum an unerwünschten Fremd- oder Hilfsstoffen. Gesundheit und Geschmack lassen sich am leichtesten verbinden, wenn man selbst kocht. So hat man sein „Ernährungsschicksal“ ganz in der eigenen Hand. Wer mit ernährungsbedingten Beschwerden kämpft, z. B. Menschen mit Lebensmittelallergien oder anderen Unverträglichkeiten, kann persönliche Risikolebensmittel oder bestimmte Inhaltsstoffe am eigenen Herd am leichtesten vermeiden. Selbstkochen bringt Qualität und Frische auf den Tisch. Wer regelmäßig kocht, entwickelt bald einen Blick für die Frische und Qualität. Wer seine Sinne beim Einkauf benutzt, lernt schnell, Frisches und Knackiges zu erkennen.",
    modelAnswer: "A: Laut dem Text finden 84 Prozent der Deutschen, dass selbst gekochtes Essen besser schmeckt, weil man weiß, was drin ist. Kochst du viel selbst?\n\nB: Am Wochenende ja, sehr gern. Unter der Woche fehlt mir oft die Zeit. Aber ich stimme dem Text zu: Wenn ich selbst koche, weiß ich genau, welche Zutaten ich verwende, und ich spare oft Geld.\n\nA: Das finde ich auch. Für mich ist Kochen außerdem Entspannung. Nach der Arbeit stehe ich gern in der Küche, höre Musik und schneide Gemüse. Das ist mein Ausgleich.\n\nB: Schön. Für mich ist es eher Stress, wenn ich müde nach Hause komme. Deshalb finde ich den Text etwas idealistisch. Nicht jeder hat Zeit und Lust, jeden Tag frisch zu kochen.\n\nA: Das stimmt, besonders Familien, in denen beide Eltern arbeiten. Aber man muss ja nicht aufwendig kochen. Ein einfaches Gericht mit frischen Zutaten ist oft schneller fertig, als man denkt.\n\nB: Das ist richtig. Vielleicht fehlt vielen Menschen einfach das Wissen. In meiner Familie hat niemand richtig kochen gelernt, deshalb haben wir oft Fertiggerichte gegessen.\n\nA: Ich finde, Kochen sollte in der Schule unterrichtet werden, und zwar als richtiges Fach. Dann lernen Kinder früh, wie man gesund und günstig kocht.\n\nB: Gute Idee. Außerdem macht gemeinsames Kochen Spaß. Mit Freunden zu kochen ist für mich viel schöner, als ins Restaurant zu gehen.\n\nA: Ja, und man lernt dabei voneinander. Eine Freundin hat mir zum Beispiel gezeigt, wie man ein schnelles Curry macht. Das koche ich jetzt jede Woche.\n\nB: Siehst du, das ist der beste Weg. Also unser Fazit: Selbst kochen ist gesünder und oft günstiger, aber man braucht einfache Rezepte, etwas Wissen und am besten Gesellschaft, damit es Spaß macht.\n\nA: Genau, und man muss nicht perfekt sein, um gut zu kochen.",
  },
  {
    title: "Kinderkonten: Kleine Sparer, großes Geld",
    body: "Für Max ist die Bank schlichtweg ein Ort, an dem es Geld gibt. „Er freut sich über jeden Kontoauszug“, erzählt seine Mutter. Zwölf Euro Taschengeld bekommt der Achtjährige aus Berlin im Monat: Sechs Euro geben ihm seine Eltern in bar, sechs Euro zahlen sie auf sein Kinderkonto ein. Max ist sparsam, nur manchmal leistet er sich ein Real-Madrid-Trikot oder einen EM-Fußball. 500 Euro hat er bereits angespart. Max' Eltern haben sich für ein Kinderkonto entschieden, um ihren Sohn frühzeitig an den richtigen Umgang mit Geld zu gewöhnen. Max sollte lernen, dass das Geld nicht einfach so aus dem Geldautomaten kommt. „Max weiß inzwischen, dass man auf dem Konto nicht unendlich viel Geld hat und dass Mama und Papa dafür arbeiten müssen“, berichtet seine Mutter. Fast drei Milliarden Euro haben allein die 6- bis 13-Jährigen derzeit in Deutschland zusammengespart. Das geht aus einer Umfrage des Egmont-Verlages hervor. Entsprechend groß ist der Wunsch der Banken, die Kleinen als Kunden zu gewinnen. Doch viele Eltern stehen dem Angebot eher skeptisch gegenüber. „Zu uns kommen auch Eltern, die Vorbehalte gegen ein klassisches Kinderkonto haben. Sie befürchten einen Trick der Banken, die es auf ihr Geld abgesehen haben“, erzählt Brigitte Müller (40), Bankkauffrau aus Berlin. Dieses Argument könne sie persönlich nicht gelten lassen: „Es ist allgemein bekannt, dass vor allem viele junge Menschen in Deutschland hoch verschuldet sind, noch bevor sie ihr Berufsleben beginnen und selbst Geld verdienen können. Sie haben nicht gelernt, mit dem Geld, das sie zur Verfügung haben, auszukommen.“ Die 40-Jährige hat selbst zwei Kinder im Grundschulalter und weiß um die Gefahren eines unkontrollierten Konsumverhaltens bei Kindern und Jugendlichen. Im Sommer möchte Max seinen Eltern eine ganz besondere Überraschung machen: 15 Euro möchte er für die Urlaubskasse beisteuern. Einmal Eis essen gehen mit der ganzen Familie.",
    modelAnswer: "A: In dem Text geht es um Kinderkonten. Der achtjährige Max bekommt einen Teil seines Taschengelds auf ein eigenes Konto und hat schon 500 Euro gespart. Was hältst du von Bankkonten für Kinder?\n\nB: Ich finde die Idee gut. Max lernt, dass Geld nicht einfach aus dem Automaten kommt, sondern dass die Eltern dafür arbeiten müssen. Das ist eine wichtige Lektion.\n\nA: Das stimmt. Aber ist ein Bankkonto mit acht Jahren nicht ein bisschen früh? Eine Spardose, in der man das Geld sieht und zählen kann, ist für kleine Kinder vielleicht verständlicher.\n\nB: Da hast du recht, Bargeld ist für Kinder anschaulicher. Ich finde, der Text zeigt eine gute Lösung: Max bekommt die Hälfte bar und die Hälfte aufs Konto. So lernt er beides kennen.\n\nA: Das ist ein guter Kompromiss. Mich macht aber nachdenklich, dass die Banken die Kinder unbedingt als Kunden gewinnen wollen. Laut Text haben Kinder in Deutschland Milliarden gespart.\n\nB: Ja, das ist natürlich ein Geschäft. Die Banken hoffen, dass die Kinder später als Erwachsene Kunden bleiben. Deshalb sollten Eltern genau hinschauen, ob das Konto wirklich kostenlos ist.\n\nA: Und ob das Kind mit einer Karte Geld abheben kann. Ich finde, bei jüngeren Kindern sollten die Eltern immer zustimmen müssen.\n\nB: Unbedingt. Wichtiger als das Konto ist aber, dass man mit den Kindern über Geld spricht: Was kostet etwas, warum spart man, was ist ein Wunsch und was brauche ich wirklich?\n\nA: Genau. Bei uns zu Hause wurde über Geld nie gesprochen. Als ich mit achtzehn mein erstes Gehalt bekam, hatte ich es nach zwei Wochen ausgegeben.\n\nB: (lacht) So eine Erfahrung haben viele gemacht. Also unser Fazit: Ein Kinderkonto kann sinnvoll sein, aber nur zusammen mit Bargeld, unter Kontrolle der Eltern und mit vielen Gesprächen über den Umgang mit Geld.\n\nA: Ja, dann lernen Kinder früh, verantwortungsvoll mit Geld umzugehen.",
  },
  {
    title: "Ganztagsschule – pro und kontra",
    body: "Die richtige Schule zu finden, ist für Kinder und Eltern ein wachsendes Problem. Schule ist erst einmal Ländersache und damit von Bundesland zu Bundesland verschieden und immer abhängig von der jeweiligen Landesregierung. Entsprechend vielfältig sind nach der Grundschule die weiterführenden Schulformen und Bezeichnungen quer durch die Republik: Hauptschule, Realschule, Regionalschule, Regelschule, Sekundarschule, Mittelschule, Oberschule, Realschule plus, erweiterte Realschule, Gesamtschule, Förderschule, Gymnasium und berufsbildende Schule. Andererseits gibt es aber einen gemeinsamen bundesweiten Trend – hin zu mehr Ganztagsschulen für Grundschüler und die der sogenannten Sekundarstufe I von der fünften bis zur zehnten Klasse. Haben 2002 rund 10 % der Schüler eine Ganztagsschule besucht, waren es 2014 bereits knapp 36 %. Auch 2016 nahm die Zahl der Ganztagsschüler noch einmal zu und stieg auf 42,5 %. Nach einer aktuellen Umfrage aus 2019 sprechen sich 78 % für einen Ausbau des Systems der Ganztagsschulen aus. Was Ganztagsschule bedeutet: Prinzipiell gibt es die Ganztagsschule für jede Schulform, egal ob Grund-, Haupt- oder Realschule bzw. Gymnasium. Doch „die“ Ganztagsschule gibt es nicht. Per Definition der deutschen Kultusministerkonferenz im Oktober 2003 sind Schulen, die im Primar- oder Sekundarbereich I über den Vormittagsunterricht hinaus an mindestens drei Tagen in der Woche ein ganztägiges Angebot haben, das täglich mindestens sieben Zeitstunden umfasst, Ganztagsschulen. Das bedeutet: Wo Ganztagsschule draufsteht, ist nicht unbedingt eine Schule drin, die tatsächlich jeden Tag der Schulwoche eine Ganztagsbetreuung bietet. Und weil eben jedes Bundesland seine eigene Ganztagsschulpolitik verfolgt, gibt es einige wichtige Unterschiede bei den Unterrichtsformen, Betreuungskonzepten und auch den Kosten für die Eltern. Einzig gleich ist, dass niemand Anspruch auf den Besuch einer Ganztagsschule hat. Dass es kein einheitliches Ganztagsschulkonzept gibt, hat verschiedene Gründe, aber im Kern geht es um Kosten, Chancengleichheit und die Frage, in welchem Maß Eltern oder Staat für die Bildung der Kinder verantwortlich sind – oder sein sollen. Die wichtige Frage, ob Schüler einer Ganztagsschule – unabhängig von der Schulform – bessere oder schlechtere Leistungen als an einer Halbtagsschule erbringen, ist bislang nicht geklärt, denn die Unterschiede von Schule zu Schule sind zu vielfältig, um sie vergleichen zu können. Die Entscheidung für oder gegen den Besuch einer Ganztagsschule ist daher in erster Linie abhängig von individuellen Ansichten, Wünschen und Bedürfnissen des Schülers und seiner Eltern.",
    modelAnswer: "A: Der Text beschreibt, dass es in Deutschland immer mehr Ganztagsschulen gibt und dass die meisten Menschen das gut finden. Bist du für Ganztagsschulen?\n\nB: Grundsätzlich ja. Für Familien, in denen beide Eltern arbeiten, ist das eine große Erleichterung. Die Kinder sind gut betreut und essen mittags zusammen in der Schule.\n\nA: Das stimmt. Und Kinder aus Familien, in denen niemand bei den Hausaufgaben helfen kann, bekommen in der Schule Unterstützung. Das ist gerechter.\n\nB: Genau. In meinem Heimatland gab es immer Ganztagsschulen, deshalb kenne ich es gar nicht anders. Ich fand es gut, weil man nachmittags auch Sport oder Musik in der Schule machen konnte.\n\nA: Ich sehe aber auch Nachteile. Die Kinder sind sehr lange in der Schule und haben wenig freie Zeit. Mein Sohn ist nach einem Ganztag oft total erschöpft.\n\nB: Das kann ich verstehen. Es hängt sehr davon ab, wie der Nachmittag gestaltet ist. Wenn es nur noch mehr Unterricht gibt, ist es zu viel. Wenn es Pausen, Spiel und freiwillige Angebote gibt, ist es etwas anderes.\n\nA: Da hast du recht. Leider fehlt oft das Personal. In der Schule meines Sohnes gibt es nachmittags zu wenige Betreuer, und dann sitzen die Kinder nur im Raum und warten.\n\nB: Das ist ein großes Problem. Wenn der Staat Ganztagsschulen ausbauen will, muss er auch genug Geld für gutes Personal und schöne Räume geben. Sonst ist es nur eine Aufbewahrung.\n\nA: Und ich finde, die Familien sollten wählen können. Nicht jedes Kind braucht einen ganzen Tag in der Schule. Manche Eltern möchten ihre Kinder mittags lieber selbst betreuen.\n\nB: Ein flexibles Angebot wäre ideal, zum Beispiel bis zwölf, bis drei oder bis fünf Uhr. Also unser Fazit: Ganztagsschulen sind sinnvoll, wenn der Nachmittag gut gestaltet ist, genug Personal da ist und die Familien wählen können.\n\nA: Ja, Qualität ist wichtiger als nur die Zahl der Ganztagsschulen.",
  },
  {
    title: "Tiere – eine gute Geschenkidee?",
    body: "Ältere Verwandte könnten etwas mehr Gesellschaft und Bewegung gebrauchen. Oder die Kinder möchten endlich einen Hund oder eine Katze bekommen. Was liegt dann näher – gerade zu Weihnachten oder zu einem großen Familienfest – als auf den Gedanken zu kommen, ein Tier zu verschenken? Stellen Sie sich die Augen der Kinder unter dem Weihnachtsbaum vor oder die Reaktionen der anderen Gratulanten auf einem Familienfest. Ihr Geschenk wäre mit Sicherheit das originellste! Für einen Hund oder eine Katze als Geschenk spricht, dass Sie den Beschenkten eine große Freude machen, indem Sie ihnen einen Gefährten für viele Jahre schenken. Doch gerade hierin liegt auch die Schattenseite eines solchen Geschenks. Auch wenn Sie sich sicher sind, dass der Beschenkte sich nichts sehnlicher wünscht, bleiben Unsicherheiten, über die Sie sich im Klaren sein sollten. Hätte sich der Beschenkte wirklich dieses Tier ausgesucht? Was, wenn sich Tier und Mensch nicht verstehen? Hat der Beschenkte ausreichend Platz und Zeit für das Tier? Wird der Beschenkte auch in einigen Wochen, Monaten oder Jahren noch Freude an seinem tierischen Begleiter haben? Einem tierischen Begleiter ein Zuhause zu geben, ist eine langfristige und verantwortungsvolle Aufgabe. Diese Entscheidung zu treffen, bedarf einer langen und intensiven Überlegung und sollte nicht spontan geschehen. Leichtfertigkeit, Mitleidskäufe kurz vor Weihnachten oder der Wunsch eines Kindes nach einem tierischen Freund mögen Auslöser für den Kauf eines Tieres sein. Doch bedenken Sie: Tiere sind Lebewesen und keine Handelsware, die wie ein Pullover nach Weihnachten einfach wieder umgetauscht werden kann. Und gerade bei Kindern geschieht es oft, dass sie schnell das Interesse an dem ehemals heiß herbeigesehnten Vierbeiner verlieren. Andererseits hat ein Tier bei Kindern einen pädagogischen Wert: Sie lernen, Verantwortung zu übernehmen. Und älteren Menschen können Sie mit einem Hund, mit dem man jeden Tag spazieren gehen muss, ein Stück Gesundheit schenken. Was also kann man empfehlen?",
    modelAnswer: "A: In dem Text geht es um die Frage, ob man Tiere verschenken sollte, zum Beispiel einen Hund zu Weihnachten. Was hältst du davon?\n\nB: Ich halte das für keine gute Idee. Ein Tier ist ja kein Spielzeug, sondern ein Lebewesen, für das man viele Jahre verantwortlich ist. Der Text nennt diese Schattenseite auch.\n\nA: Ich sehe das ähnlich. Aber es kommt darauf an. Wenn sich die Kinder seit Jahren einen Hund wünschen und die ganze Familie das gemeinsam entschieden hat, finde ich es in Ordnung.\n\nB: Dann ist es eigentlich keine Überraschung mehr, sondern eine Familienentscheidung. Problematisch ist es, wenn man jemandem ein Tier schenkt, ohne zu fragen, zum Beispiel einer älteren Verwandten.\n\nA: Ja, der Text fragt ja: Hat der Beschenkte genug Platz, Zeit und Geld? Ein Hund kostet für Futter, Tierarzt und Versicherung jedes Jahr ziemlich viel.\n\nB: Genau. Und viele Tiere landen nach Weihnachten im Tierheim, weil die Leute merken, wie viel Arbeit sie machen. Eine Freundin arbeitet im Tierheim und sagt, dass im Januar und Februar besonders viele Tiere abgegeben werden.\n\nA: Das ist traurig. Was wäre also eine bessere Lösung? Man könnte zum Beispiel einen Gutschein schenken, mit dem man das Tier dann gemeinsam aussucht.\n\nB: Gute Idee. Oder man schenkt erst einmal Zubehör wie ein Hundebett und ein Buch über Hundeerziehung. Dann können sich die Beschenkten in Ruhe vorbereiten.\n\nA: Und man sollte überlegen, ein Tier aus dem Tierheim zu holen statt vom Züchter. Dort gibt es viele Tiere, die ein Zuhause suchen.\n\nB: Da stimme ich dir völlig zu. Also: Ein Tier sollte man nicht als Überraschung verschenken. Die Entscheidung muss gemeinsam und gut überlegt getroffen werden.\n\nA: Genau, und mit einem Gutschein kann man trotzdem eine große Freude machen.",
  },
  {
    title: "Fast Food kann süchtig machen",
    body: "Unappetitliches Ergebnis eines Tierversuchs: Fettiges Essen kann offenbar ebenso süchtig machen wie Drogen. In dem Experiment verloren Ratten zunehmend die Kontrolle über ihr Verhalten. Am Ende waren sie selbst mit Elektroschocks nicht mehr vom Fressen abzuhalten. Nikotin, Kokain, Heroin – und Fast Food? US-Forscher vergleichen exzessives Essen stark fetthaltiger Speisen jetzt auch mit Drogenkonsum. Wer sich hemmungslos mit Fettem, aber auch mit Kuchen mit Sahne vollstopfe, ähnle einem Junkie: Das Hirn reagiere auf extrem kalorienreiches Essen auf die gleiche Weise wie auf Drogenkonsum. „Wenn das Tier die Hirnzentren fürs Wohlbefinden mit dem schmackhaften Essen überreizt, passt sich das System an und schraubt seine Aktivität zurück“, sagt Kenny. Wie bei einer Drogensucht verlange das Hirn dann immer mehr Junk Food, „um nicht in einen Dauerzustand negativen Befindens zu verfallen“, so der Forscher. Diesen Zusammenhang haben Paul Kenny und Paul Johnson vom Scripps-Forschungsinstitut in Jupiter (US-Bundesstaat Florida) nach eigenen Angaben jetzt festgestellt. Sie hatten erste Ergebnisse im Oktober bei einer Tagung vorgestellt und ein internationales Presseecho ausgelöst. Die jetzt veröffentlichte Studie geht deutlich über die damals bekannten Details hinaus. In ihren Experimenten fütterten die Forscher Ratten mit allem, was auch für Menschen verlockend ist: Würstchen, Schinkenspeck und Käsekuchen. Kaum hatte das Experiment begonnen, legten die Tiere an Gewicht zu. Als ihnen das fette Essen dann entzogen wurde, verweigerten sie gesundes Futter und hungerten lieber. Der Mechanismus in den Rattenhirnen ist vergleichbar mit dem, der bei der menschlichen Sucht nach Rauschmitteln auftritt: Der Konsum aktiviert das Belohnungssystem des Gehirns und sorgt für Wohlgefühl. Doch je mehr man konsumiert, desto mehr Nachschub verlangt das Gehirn, um das gleiche Glücksgefühl wie beim letzten Mal zu erzeugen. „Wir haben herausgefunden, dass die Entwicklung von Fettleibigkeit mit einem immer größer werdenden Defizit in der neuronalen Belohnung einhergeht“, schreiben Johnson und Kenny. Zwar betonen die Wissenschaftler, dass die Ergebnisse nicht eins zu eins auf den Menschen übertragbar seien. „Aber die Studie zeigt, dass übermäßiger Konsum von kalorienreicher Nahrung suchtähnliche Reaktionen im Gehirn auslösen kann und dass Junk Food Ratten in zwanghafte Esser verwandeln kann.“ Selbst negative Reize waren wirkungslos, um die Ratten von der Völlerei abzubringen. Sie hatten zuvor leichte Elektroschocks bekommen, wenn ein Licht auftauchte. Hatten die Nager aber Zugang zu Snacks im Überfluss, scherten sie sich nicht um die Gefahr – sie fraßen einfach weiter.",
    modelAnswer: "A: Der Text berichtet über einen Tierversuch: Ratten, die viel fettiges Essen bekamen, verhielten sich ähnlich wie Drogenabhängige. Die Forscher sagen, Fast Food kann süchtig machen. Glaubst du das?\n\nB: Ich finde den Vergleich mit Drogen etwas übertrieben. Aber ich kenne das Gefühl: Wenn ich einmal mit Chips anfange, kann ich kaum aufhören.\n\nA: (lacht) Das geht mir genauso. Interessant ist die Erklärung im Text: Das Gehirn gewöhnt sich an das sehr kalorienreiche Essen und will immer mehr davon. Das erklärt, warum es so schwer ist, sich gesund zu ernähren.\n\nB: Ja. Trotzdem muss man vorsichtig sein, einen Versuch mit Ratten direkt auf Menschen zu übertragen. Menschen essen nicht nur aus Lust, sondern auch aus Gewohnheit, Stress oder Langeweile.\n\nA: Da hast du recht. Ich esse zum Beispiel vor allem dann Fast Food, wenn ich gestresst bin oder keine Zeit habe. Das ist eher eine Gewohnheit als eine Sucht.\n\nB: Genau. Aber die Lebensmittelindustrie weiß natürlich genau, wie man Produkte so macht, dass wir mehr davon essen wollen, mit viel Fett, Zucker und Salz. Das finde ich problematisch, besonders bei Kindern.\n\nA: Das stimmt. Werbung für Fast Food richtet sich oft direkt an Kinder, zum Beispiel mit Spielzeug im Menü. Ich finde, das sollte man einschränken.\n\nB: Einverstanden. Und man könnte eine klare Kennzeichnung auf den Verpackungen einführen, damit man auf einen Blick sieht, wie ungesund etwas ist.\n\nA: Gute Idee. Aber am Ende ist jeder auch selbst verantwortlich. Man kann Fast Food als Ausnahme genießen, aber es sollte nicht jeden Tag auf dem Teller landen.\n\nB: Ja, und es hilft, gesunde Snacks zu Hause zu haben, zum Beispiel Obst oder Nüsse. Dann greift man nicht so schnell zur Pizza.\n\nA: Unser Fazit also: Ob man wirklich von Sucht sprechen kann, ist unsicher, aber Fast Food kann uns zu mehr verführen. Hilfreich sind weniger Werbung für Kinder, klare Kennzeichnung und eigene gesunde Gewohnheiten.",
  },
  {
    title: "Alternative Lebensform im Alter",
    body: "Das Leben in einer Wohngemeinschaft, einer WG: Man liebt es oder man hasst es. Und nicht jeder ist dafür gemacht. Dennoch sammeln viele Menschen im Laufe ihres Lebens Erfahrungen mit Wohngemeinschaften. Mit Gleichgesinnten oder Freunden zusammenzuwohnen, birgt allerdings Konflikte. Während unter Studenten noch Berge ungespülten Geschirrs zum Zank führen, sind die Reibungspunkte zwischen älteren Menschen ganz andere. Dabei blicken ältere Menschen auf ein wesentlich längeres Leben zurück. Andere Aspekte lassen das Ideal der Pflege-WGs erstrebenswert erscheinen: ein selbstbestimmtes, möglichst unabhängiges Leben in Gemeinschaft führen, der gefürchteten Alterseinsamkeit entgehen und trotzdem professionelle Unterstützung erhalten. Die sozialen Verbände fürchten hingegen eine Verschlechterung der aktuellen Pflegesituation und sprechen von einer Lösung, bei der schwer pflegebedürftige Menschen aus Kostengründen in WGs abgeschoben werden sollen. Auch Pflegebedürftige, die in einer Wohngemeinschaft leben, werden weiter auf ambulante Pflege oder eine angestellte Pflegekraft angewiesen sein, viele pflegebedürftige Menschen wünschen sich aber genau das: lediglich Hilfestellungen, um einen durch Selbstständigkeit geprägten Lebens- und Wohnstil so weit wie möglich beibehalten zu können. Ein verklärter Blick auf vermeintlich selbstbestimmtes Leben in Pflege-Wohngemeinschaften mag naiv erscheinen. Für den einen oder anderen kann es aber genau das Richtige sein.",
    modelAnswer: "A: Im Text geht es um Wohngemeinschaften für ältere Menschen, auch für Pflegebedürftige. Die einen sehen darin eine gute Alternative zum Heim, die anderen befürchten, dass alte Menschen dort aus Kostengründen „abgeschoben“ werden. Was meinst du?\n\nB: Ich finde die Idee grundsätzlich sehr schön. Viele ältere Menschen sind einsam, besonders wenn der Partner gestorben ist. In einer WG haben sie Gesellschaft und können trotzdem selbstständig leben.\n\nA: Das sehe ich auch so. Meine Großmutter lebt allein, und sie sagt oft, dass ihr die Gespräche fehlen. Ein Heim wollte sie nie, aber eine WG mit anderen Frauen in ihrem Alter könnte ihr gefallen.\n\nB: Genau, sie behält ihre Selbstständigkeit. Allerdings ist das Zusammenleben nicht immer einfach. Der Text erwähnt ja auch Konflikte. Wer sein ganzes Leben allein gewohnt hat, muss sich erst an andere gewöhnen.\n\nA: Das stimmt. Deshalb sollte man es vielleicht zuerst ausprobieren, bevor man seine Wohnung aufgibt. Und es braucht klare Regeln, wie in jeder WG.\n\nB: Die Kritik der Sozialverbände finde ich aber auch wichtig. Wenn Menschen schwer pflegebedürftig sind, brauchen sie professionelle Pflege rund um die Uhr. Eine WG darf nicht nur eine billige Lösung sein.\n\nA: Da hast du recht. Wichtig ist, dass ein Pflegedienst regelmäßig kommt und dass es genug Fachkräfte gibt. Sonst haben die Bewohner am Ende schlechtere Pflege als im Heim.\n\nB: Ja. Ich denke, für Menschen, die noch relativ fit sind, ist eine WG ideal. Für schwer kranke Menschen braucht man andere Lösungen.\n\nA: Einverstanden. Und die Städte könnten solche Wohnprojekte fördern, zum Beispiel mit passenden Wohnungen ohne Treppen und mit Gemeinschaftsräumen.\n\nB: Gute Idee. Also: Senioren-WGs sind eine gute Alternative gegen Einsamkeit, aber die Pflegequalität muss stimmen, und die Bewohner müssen freiwillig und gut vorbereitet einziehen.\n\nA: So sehe ich das auch.",
  },
  {
    title: "Darf man Hausfrau auf Lebenszeit sein?",
    body: "Die bürgerliche Hausfrau war über Jahrhunderte eine machtvolle Person. Sie war Wirtschafterin – das Wort „Haushalt“ bedeutet ja nichts anderes als Ökonomie. Sie war Schneiderin, Wäscherin und Bäuerin, Krankenschwester und Lehrerin. Und heute? Hausfrau sein könne ein alternativer Lebensentwurf sein, ein Widerstand gegen alle Aufdringlichkeiten des Zeitgeistes. Die bewusste Hausfrau habe, was Kinder zum Großwerden brauchen, sagen Befürworter dieses Lebensentwurfs: Zeit. Zeit zum Spazierengehen, zum Plätzchenbacken, zum Basteln, zum Vorlesen. Die Entscheidung einer Frau, sich für den absehbaren Rest ihres Lebens nur noch um die Familie und den Haushalt zu kümmern, betreffe nicht nur ihr eigenes Leben, sondern auch das des Mannes, lautet ein Einwand gegen diese Vorstellung. Sie verpasse ihm die alleinige Rolle des Ernährers, was nicht mehr zeitgemäß sei. Biologisch sei das nicht länger notwendig als bis zum Ende der Stillzeit. Zudem würde in die Bildung von Mädchen Geld investiert, und diese Bildung solle der Gesellschaft zugutekommen. Diesem Einwand kann man entgegenhalten, dass die Ausbildung nicht brachliegt, sondern in die Erziehung der Kinder einfließt und Hausfrauen dadurch einen unschätzbaren Beitrag zur Zukunft der Gesellschaft leisten. Die Hausfrau sei eine wohltuende altruistische Erscheinung in einer Welt von Egomanen; sie arbeite nicht an ihrer Selbstoptimierung, sondern am Wohlergehen anderer, an der Stabilität von Bindungen in einer Zeit der Unverbindlichkeit, meinen Befürworter. Einer solchen Arbeit fehle es an Anerkennung, lautet ein Einwand, und mit der Zeit würden die betroffenen Frauen darunter leiden, ihre eigene Biografie dauernd rechtfertigen zu müssen. Wenn die Kinder erwachsen seien, würde den „Nur-Hausfrauen“ zudem klar, dass die Zeit zu Hause eine nicht rückholbare Lebenszeit gewesen sei. Früher sei eine Eheschließung ein Versorgungspakt gewesen, der jedem der beiden Beteiligten seine Rolle zuschrieb. Heute sei eine Partnerschaft eine Vereinbarung, den zunehmend unberechenbaren Erwerbsweg gemeinsam zu bewältigen – mit wechselnden Rollenverteilungen.",
    modelAnswer: "A: Der Text diskutiert die Frage, ob eine Frau ihr Leben lang Hausfrau sein darf. Befürworter sagen, Hausfrauen haben Zeit für die Kinder, Kritiker meinen, das sei nicht mehr zeitgemäß. Was ist deine Meinung?\n\nB: Ich finde, das sollte jede Familie selbst entscheiden. Wenn eine Frau gern zu Hause ist und die Familie davon leben kann, ist das ihr gutes Recht. Genauso könnte das auch der Mann machen.\n\nA: Da stimme ich zu, die freie Entscheidung ist wichtig. Aber ich sehe auch ein Risiko. Wenn die Ehe nicht hält, steht die Frau ohne eigenes Einkommen und ohne Rente da.\n\nB: Das ist ein sehr wichtiger Punkt. Eine Bekannte von mir war zwanzig Jahre Hausfrau. Nach der Scheidung hatte sie große Probleme, wieder eine Arbeit zu finden.\n\nA: Genau das meine ich. Der Text erwähnt auch, dass Mädchen heute eine gute Ausbildung bekommen. Es wäre schade, wenn diese Ausbildung ganz verloren geht.\n\nB: Andererseits unterschätzt man oft, wie viel Arbeit Hausarbeit ist. Kochen, Putzen, Kinder erziehen, Arzttermine – das ist ein Vollzeitjob, auch wenn er nicht bezahlt wird.\n\nA: Absolut. Ich finde, diese Arbeit sollte mehr anerkannt werden, zum Beispiel bei der Rente. Aber vielleicht ist ein Mittelweg am besten: einige Jahre zu Hause, solange die Kinder klein sind, und danach wieder in Teilzeit arbeiten.\n\nB: Das finde ich vernünftig. Dafür braucht man aber flexible Arbeitgeber und gute Kinderbetreuung. Und die Hausarbeit sollte auch dann zwischen beiden Partnern aufgeteilt werden.\n\nA: Natürlich. Interessant finde ich die Bemerkung im Text, dass die Entscheidung auch das Leben des Mannes betrifft. Er ist dann allein für das Einkommen verantwortlich. Das ist auch ein großer Druck.\n\nB: Stimmt, daran denkt man selten. Also unser Fazit: Hausfrau oder Hausmann zu sein ist eine legitime Entscheidung, aber man sollte sich finanziell absichern und den Wiedereinstieg in den Beruf offenhalten.\n\nA: Ja, und Hausarbeit verdient mehr Anerkennung.",
  },
  {
    title: "Mehrsprachige Erziehung",
    body: "Ein spanisches Kindermädchen, eine mehrsprachige Kindertagesstätte und abends noch Kinderlieder auf Englisch – viele Eltern wollen ihre Kinder schon früh zum Global Player machen. Psychologen und Erzieher warnen vor zu viel Ehrgeiz. Sprachstress kann später zu Lernproblemen führen. In Zeiten der Globalisierung, so sehen es Eltern oft, sind Fremdsprachenkenntnisse die Basis einer ordentlichen Karriere. Aus entwicklungspsychologischer Sicht bringt die Mehrsprachigkeit im Kindesalter tatsächlich einige Vorteile mit sich: multilingual erzogene Kinder lernen später auch andere Fremdsprachen leichter, weil sie schon früh ein Gefühl für die Systematik hinter einer Sprache entwickeln, sagt die Psychologin Nicola Küpelikilinc. Außerdem falle es diesen Kindern leichter, einen anderen Blickwinkel auf Sachverhalte zu bekommen und kreativ auf ihren Alltag zu reagieren. Auch die kommunikative Kompetenz ist laut Küpelikilinc bei mehrsprachig erzogenen Kindern meist ausgeprägter. Doch nicht jeder Sprachimpuls in der Kindheit fällt auch auf fruchtbaren Boden. Die gebürtige Britin Küpelikilinc hat ihre eigenen Kinder dreisprachig erzogen. Sie ist sich sicher: „Die mehrsprachige Erziehung funktioniert nur dann, wenn das Kind eine emotionale Bindung zu der Sprache aufbauen kann.“ Sie rät daher Eltern, die diese Erziehungsmethode wagen wollen, sich im Vorfeld erst einmal damit zu beschäftigen, welche Sprache ihnen selbst am ehesten liegt. Denn wer sich in der Fremdsprache nicht wohlfühle, könne sie nicht authentisch vermitteln. So könnten zum Beispiel die Herkunft der Eltern, eine Tante in Frankreich oder eine fremdsprachige Erzieherin eine Basis bilden, durch die Kinder auch kulturell den Bezug zu der Fremdsprache finden. Die Psychologin warnt vor allzu großen Erwartungen an die mehrsprachige Erziehung. Manchmal reagierten die Kinder zwar schon nach kurzer Zeit auf die neue Sprache, weigerten sich aber, sie selbst aktiv anzuwenden. Bedenklich sei allerdings, wenn das Kind unter Druck gesetzt werde. „Zu hohe Ansprüche der Eltern führen schnell zu einem regelrechten Lernstress, dem das Kind ausgesetzt wird. Dann kann es sein, dass diese negative Erfahrung mit Fremdsprachen später zu Lernproblemen führt“, warnt die Expertin.",
    modelAnswer: "A: Der Text warnt davor, Kinder zu früh mit zu vielen Sprachen zu überfordern: spanisches Kindermädchen, mehrsprachige Kita, englische Lieder. Gleichzeitig nennt er Vorteile der Mehrsprachigkeit. Wie siehst du das?\n\nB: Ich finde, man muss zwei Situationen unterscheiden. Wenn die Eltern verschiedene Muttersprachen haben, ist Mehrsprachigkeit natürlich. Wenn Eltern aber nur wegen der Karriere mehrere Fremdsprachen auf einmal wollen, kann das zu viel sein.\n\nA: Das sehe ich genauso. Der Text spricht ja von „Sprachstress“. Ein Kind braucht Zeit zum Spielen, nicht nur Lernprogramme.\n\nB: Genau. Bekannte von uns haben ihre Tochter zu einem Englischkurs, einem Chinesischkurs und zum Klavierunterricht geschickt. Das Mädchen war erst fünf und oft sehr müde.\n\nA: Das klingt wirklich nach zu viel Ehrgeiz. Trotzdem sind die Vorteile, die der Text nennt, real: Mehrsprachige Kinder lernen später leichter weitere Sprachen und sehen Dinge aus verschiedenen Blickwinkeln.\n\nB: Da hast du recht. Ich glaube, entscheidend ist, wie die Sprache gelernt wird. Wenn ein Kind eine Sprache im Alltag hört, beim Spielen oder mit Menschen, die es mag, lernt es ganz natürlich.\n\nA: Ja, Druck ist der falsche Weg. Eine englische Kinderserie oder Lieder können Spaß machen. Aber Vokabeltests mit vier Jahren finde ich übertrieben.\n\nB: Und die Eltern sollten auf das Kind achten. Wenn es keine Lust hat oder gestresst wirkt, sollte man das Programm reduzieren.\n\nA: Einverstanden. Ich würde außerdem sagen: Die Muttersprache sollte zuerst gut entwickelt werden. Sie ist die Basis für alle anderen Sprachen.\n\nB: Gute Ergänzung. Also unser Fazit: Mehrsprachigkeit ist eine Chance, aber sie sollte natürlich und spielerisch entstehen, nicht durch Druck und volle Terminkalender.\n\nA: Genau. Ein glückliches Kind lernt sowieso besser.",
  },
  {
    title: "Wie sinnvoll sind Nahrungsergänzungsmittel?",
    body: "Das Angebot an Nahrungsergänzungsmitteln in Form von Pulver, Kapseln, Tabletten oder Tropfen nimmt ständig zu. Nahrungsergänzungsmittel enthalten hoch dosierte Nährstoffe wie Mineralstoffe, Vitamine oder Spurenelemente und sollen die Gesundheit in besonderem Maße fördern. Nahrungsergänzungen sind keine Arzneimittel und haben daher auch keine heilende Wirkung, aber sie sollen die Leistungsfähigkeit steigern und unsere Abwehrkräfte stärken. Angesichts des steigenden Angebots stellt sich die Frage: Brauchen wir Nahrungsergänzungsmittel? Viele Experten weisen darauf hin, dass eine frische, ausgewogene Ernährung vollkommen ausreicht, um den Körper mit den nötigen Nährstoffen zu versorgen. Dagegen könnte man einwenden, dass in den Industrieländern zwar das richtige Angebot an Nahrungsmitteln vorhanden ist, viele Menschen sich aber nicht die Zeit nehmen, um gut durchdachte Mahlzeiten zusammenzustellen. Der Zeitmangel hindert sie dabei nicht nur daran, Nahrungsmittel mit Bedacht auszuwählen, sondern Stress verstärkt noch einmal den Bedarf an Nährstoffen. Zusätzlich wird argumentiert, dass unsere Lebensmittel aufgrund der industriellen Herstellung viel weniger Nährstoffe enthalten als früher und wir daher trotz eines reichen Angebotes an Nahrungsmitteln nur unzureichend mit lebenswichtigen Wirkstoffen versorgt werden. Hier sollen nun Nahrungsergänzungsmittel eine einfache Möglichkeit darstellen, um Krankheiten vorzubeugen. Auch bei besonderen Ernährungsgewohnheiten wie dem Veganismus, das heißt dem Verzicht auf jede Art von tierischen Produkten, wird oft die Einnahme solcher Mittel empfohlen, um Mangelerscheinungen zu vermeiden. Für viele sind Nahrungsergänzungsmittel allerdings nichts weiter als eine Möglichkeit, mit der Gutgläubigkeit von Menschen, die sich um ihre Gesundheit sorgen, viel Geld zu machen. Es sei falsch vorzugeben, dass man mit Hilfe von Pillen ungesunde Ernährungs- und Lebensgewohnheiten ausgleichen könne.",
    modelAnswer: "A: Im Text geht es um Nahrungsergänzungsmittel wie Vitamintabletten oder Mineralstoffe. Viele Experten sagen, dass man sie bei einer ausgewogenen Ernährung nicht braucht. Nimmst du solche Mittel?\n\nB: Im Winter nehme ich manchmal Vitamin D, weil mein Arzt bei einer Blutuntersuchung festgestellt hat, dass ich zu wenig habe. Sonst nehme ich nichts.\n\nA: Das finde ich vernünftig, weil es ärztlich empfohlen wurde. Viele Menschen kaufen solche Produkte aber einfach so, weil die Werbung verspricht, dass man fitter und gesünder wird.\n\nB: Genau, und das ist das Problem. Der Text betont ja, dass Nahrungsergänzungsmittel keine Medikamente sind und nicht heilen können. Trotzdem geben manche Leute viel Geld dafür aus.\n\nA: Eine Kollegin von mir nimmt jeden Tag fünf verschiedene Tabletten. Ich frage mich, ob das nicht sogar schädlich sein kann, wenn man zu viel von bestimmten Vitaminen nimmt.\n\nB: Das kann ich mir vorstellen. Bei hohen Dosen sollte man auf jeden Fall vorher mit einem Arzt sprechen. Andererseits nennt der Text auch ein Argument dafür: Viele Menschen haben keine Zeit, sich gesund zu ernähren.\n\nA: Das stimmt, aber ich finde, die Lösung ist dann nicht die Tablette, sondern eine bessere Ernährung. Ein Apfel und eine Handvoll Nüsse brauchen nicht mehr Zeit als eine Tablette.\n\nB: (lacht) Das ist ein gutes Argument. Es gibt aber Gruppen, für die zusätzliche Nährstoffe sinnvoll sein können, zum Beispiel Schwangere oder ältere Menschen. Das sollte man aber immer mit dem Arzt besprechen.\n\nA: Einverstanden. Und die Werbung für solche Produkte sollte strenger kontrolliert werden, damit sie keine falschen Versprechen macht.\n\nB: Da stimme ich zu. Also unser Fazit: Für die meisten Menschen ersetzt eine gute Ernährung die Tabletten. Nahrungsergänzungsmittel sind nur in bestimmten Fällen sinnvoll – und dann nach Rücksprache mit dem Arzt.\n\nA: Genau. Und man sollte der Werbung nicht alles glauben.",
  },
  {
    title: "Stadtwohnung oder Haus im Grünen",
    body: "Junge Singles oder kinderlose Paare entscheiden sich oft für eine Stadtwohnung. In der Stadt finden sie Arbeit und Ausbildung, Kultur und Vergnügen im Idealfall direkt vor der Tür. Doch bei vielen Stadtbewohnern taucht spätestens mit dem Wunsch nach Kindern auch die Sehnsucht nach einem Haus im Grünen auf. Leben in den eigenen vier Wänden inmitten saftiger Wiesen erscheint als erstrebenswerte Idylle. Die Kinder sollen möglichst frei aufwachsen, ohne Autoabgase, ohne Lärm und ohne Hektik. Entspricht diese Vorstellung der Wirklichkeit? Experten warnen immer wieder, dass gerade der Wunsch so vieler Menschen nach einem eigenen Haus, oft außerhalb gewachsener Ortsgebiete, die viel beklagte Zersiedelung begünstigt. Ausgedehnte Siedlungsbereiche wachsen in die Landschaft hinein. Oft werden dafür Wald- und Ackerflächen in Bauland umgewidmet, obwohl es verfügbare Baugründe innerhalb der Orte gibt. Das Bestreben nach einem Leben auf dem Land gefährdet damit die Natur und die Kulturlandschaften. In den wenigsten Fällen werden solche Siedlungsgebiete durch öffentliche Verkehrsmittel bedient, und oft wird ein zweites Auto erforderlich, damit die Familien den Weg zur Arbeit und zur Schule bewältigen können. Dadurch wächst der Verkehr und mithin die Umweltbelastung. Oft sind auch die Kinder auf ihre Eltern und deren Auto angewiesen, um Freunde zu besuchen, zum Fußballplatz zu kommen oder die Musikschule zu erreichen – von freiem Aufwachsen kann also keine Rede sein. Natürlich ist es einzusehen, dass Menschen der Enge einer Stadtwohnung entfliehen und vor allem im Sommer den Garten genießen möchten. Ein Haus bietet ihnen zudem mehr Möglichkeiten, es nach ihren eigenen Wünschen zu gestalten. In der Stadt bekommt man dagegen selten die Gelegenheit, nach eigenen Vorstellungen zu planen.",
    modelAnswer: "A: Der Text vergleicht das Leben in der Stadtwohnung mit dem Haus im Grünen. Viele junge Leute wohnen in der Stadt, wünschen sich aber mit Kindern ein Haus auf dem Land. Wo würdest du lieber wohnen?\n\nB: Im Moment eindeutig in der Stadt. Ich gehe gern ins Kino, in Restaurants und zu Konzerten, und meine Arbeit ist mit dem Fahrrad erreichbar. Auf dem Land bräuchte ich für alles ein Auto.\n\nA: Das verstehe ich. Wir haben zwei kleine Kinder, und ich träume tatsächlich von einem Haus mit Garten. Die Kinder könnten draußen spielen, ohne dass ich Angst vor dem Verkehr haben muss.\n\nB: Das ist ein großer Vorteil. Aber der Text fragt ja, ob diese Vorstellung der Wirklichkeit entspricht. Auf dem Land sind die Wege zur Schule, zum Arzt oder zu Freunden oft weit. Dann wird man als Eltern zum Taxi.\n\nA: (lacht) Das sagen meine Freunde auf dem Land auch. Und wenn die Kinder Teenager sind, langweilen sie sich vielleicht, weil es keine Angebote gibt.\n\nB: Genau. Interessant finde ich die Kritik der Experten im Text: Wenn alle ein eigenes Haus im Grünen wollen, werden immer mehr Wiesen und Wälder bebaut. Das zerstört genau die Natur, die man sucht.\n\nA: Daran hatte ich nie gedacht. Das ist eigentlich ein Widerspruch. Vielleicht wäre ein Haus in einem schon bestehenden Ort besser als ein Neubaugebiet am Rand.\n\nB: Ja, oder man sucht einen Kompromiss: eine Wohnung am Stadtrand, nahe an einem Park, mit guten Verbindungen ins Zentrum. Dann hat man etwas Grün und trotzdem die Vorteile der Stadt.\n\nA: Das klingt vernünftig. Wichtig ist auch der Preis. In vielen Städten sind große Wohnungen für Familien kaum bezahlbar. Das treibt die Leute aufs Land.\n\nB: Stimmt. Die Städte müssten mehr bezahlbare Familienwohnungen bauen. Also unser Fazit: Das Haus im Grünen hat Vorteile, aber auch Nachteile für Familie und Umwelt. Ein Leben am grünen Stadtrand kann ein guter Mittelweg sein.\n\nA: Ja, und vielleicht ziehe ich doch nicht so weit weg, wie ich dachte.",
  },
  {
    title: "Gleiche Chancen für Männer und Frauen – per Gesetz geregelt?",
    body: "Frauen und Männer sollen beruflich und gesellschaftlich gleiche Chancen haben. Dieses von der Frauenbewegung in den siebziger Jahren erkämpfte Ziel wurde in den achtziger und neunziger Jahren des zwanzigsten Jahrhunderts Schritt für Schritt umgesetzt. Um das Ziel der Gleichberechtigung der Geschlechter zu erreichen, wurde eine gesetzliche Regelung in Deutschland und vielen anderen europäischen Ländern erlassen: die Frauenquote. Die Frauenquote bedeutet, dass, wenn es bei der Bewerbung um eine Stelle mehrere Personen mit gleich guter Qualifikation gibt, eine Bewerberin statt eines Bewerbers eingestellt werden muss, wenn weniger als 50 % der Beschäftigten Frauen sind. Gleiches gilt auch für Führungspositionen in Firmen und für die Politik. Hintergrund für die Einführung der Frauenquote ist, dass Frauen in der Gesellschaft bei Entscheidungsprozessen, z.B. bei Neueinstellungen in Firmen oder beim beruflichen Aufstieg, benachteiligt werden, weil sie Frauen sind. Es ist eine Tatsache, dass Frauen sehr oft in schlechter bezahlten Berufen arbeiten als Männer und weitaus seltener in Parlamenten und Führungspositionen zu finden sind. Dies steht im deutlichen Widerspruch dazu, dass Frauen und Männer zu gleichen Teilen das Abitur machen, dass an den Universitäten der Anteil der Frauen und Männer unter den Studierenden nahezu gleich ist, dass Frauen laut einer Studie der Universität Hamburg schneller ein Studium erfolgreich beenden als Männer und dass es schließlich weltweit mehr Frauen als Männer gibt. Warum haben Frauen also oft schlechtere Karten als Männer, wenn sie eine qualifizierte und gut bezahlte Arbeit suchen? Stimmt es tatsächlich, dass Männer Männer bevorzugen, weil sie glauben, dass man(n) mit Frauen nicht zusammenarbeiten kann? Liegt es etwa daran, dass Personalchefs Angst haben, ihre Firma würde zu viel Geld verlieren, wenn eine Mitarbeiterin wegen Schwangerschaft und Elternurlaub ausfällt? Seltsam nur: Die Möglichkeit, dass der Mann den Elternurlaub beansprucht, scheint nicht zu beunruhigen. Die Frauenquote soll hier den Frauen zu ihrem Recht auf gleiche Chancen verhelfen. Natürlich hat das Gesetz auch Kritiker, die befürchten, die Frauenquote könnte auf Kosten der beruflichen Qualifikation gehen. Doch auch mit dem Gesetz zur Gleichberechtigung von Frauen liegt noch ein weiter Weg vor der Verwirklichung der Ziele der Frauen: denn die Verwirklichung muss auch in den Köpfen stattfinden, besonders in denen der Männer.",
    modelAnswer: "A: Der Text erklärt die Frauenquote: Wenn Bewerberinnen und Bewerber gleich gut qualifiziert sind und in einem Bereich weniger Frauen arbeiten, soll die Frau eingestellt werden. Was hältst du davon?\n\nB: Ich habe gemischte Gefühle. Einerseits finde ich es richtig, dass Frauen gleiche Chancen bekommen. Es gibt immer noch viel weniger Frauen in Führungspositionen, obwohl sie oft genauso gut ausgebildet sind.\n\nA: Genau, und ohne Regeln ändert sich das nur sehr langsam. In meiner Firma sind alle Abteilungsleiter Männer, obwohl über die Hälfte der Mitarbeiter Frauen sind.\n\nB: Andererseits höre ich auch Kritik von Frauen selbst. Manche möchten nicht „die Quotenfrau“ sein. Sie wollen wegen ihrer Leistung befördert werden und nicht wegen ihres Geschlechts.\n\nA: Das kann ich verstehen. Aber die Quote gilt ja nur bei gleicher Qualifikation. Es wird also niemand eingestellt, der schlechter ist.\n\nB: Das stimmt, das hatte ich nicht so bedacht. Trotzdem glaube ich, dass eine Quote allein die Ursachen nicht löst. Viele Frauen steigen beruflich aus, weil Familie und Karriere schwer zu vereinbaren sind.\n\nA: Da hast du recht. Man braucht zusätzlich bessere Kinderbetreuung, flexible Arbeitszeiten und Führungspositionen in Teilzeit. Und die Männer sollten mehr Familienarbeit übernehmen.\n\nB: Genau. Wenn Väter genauso Elternzeit nehmen wie Mütter, ist es für Arbeitgeber auch kein „Risiko“ mehr, eine junge Frau einzustellen.\n\nA: Das ist ein sehr guter Punkt. Ich sehe die Quote eher als vorübergehendes Mittel. Wenn sich die Situation normalisiert hat, braucht man sie vielleicht nicht mehr.\n\nB: So könnte ich ihr auch zustimmen. Also unser Fazit: Die Frauenquote kann helfen, Ungleichheit schneller abzubauen, aber sie muss durch bessere Vereinbarkeit von Familie und Beruf ergänzt werden.\n\nA: Genau, damit Männer und Frauen wirklich die gleichen Chancen haben.",
  },
  {
    title: "Tattoo – Schmuck für die Ewigkeit",
    body: "Wie leicht ist es geschehen, kaum hat man sich versehen, und schon ist die geliebte Kette oder die schöne Uhr weg. Schnell ist das Lieblingsschmuckstück verloren, und man ärgert sich und fragt sich, wo es wohl geblieben ist. Und die Lösung? Haben Sie schon einmal über eine Tätowierung nachgedacht? Ein Tattoo bietet die Möglichkeit, seinen Schmuck nie zu verlieren oder gestohlen zu bekommen. Im Sommer wird es für jeden offensichtlich: Was Fußball-Profis, Musiker und sogar die Frau des ehemaligen deutschen Bundespräsidenten Christian Wulff vormachen, findet viele Nachahmer. Tätowierungen sind gesellschaftsfähig geworden. In den letzten Jahren ist zu beobachten, dass sich immer mehr Menschen den Wunsch nach einem Tattoo erfüllen. Viele Deutsche haben ein Faible für Tätowierungen, was auch die Zahlen belegen. Etwa 5000 Tattoostudios sind vom Verein der Deutschen organisierten Tätowierer (DOT) registriert, Tendenz steigend. Auf jeden Fall sollte die Entscheidung für eine Tätowierung nicht übereilt getroffen werden. Welchen Teil des Körpers das Tattoo schmücken soll, ist eine wichtige Entscheidung. Gut sichtbare Varianten, die durch Kleidung nicht zu bedecken sind, sollten vor allem von Personen, die aus beruflichen Gründen in der Öffentlichkeit stehen, eher nicht gewählt werden. Doch nicht nur die Wahl der Körperstelle, auch die des Motivs spielt eine wichtige Rolle. Denn wer sich etwa den Namen des Partners bzw. der Partnerin auf dem Unterarm verewigen lässt, hat beim möglichen Ende der Beziehung ein Problem mehr. Zum gebrochenen Herzen kommt dann noch die Frage, wie sich das Tattoo wieder entfernen lässt. Am verbreitetsten ist die Entfernung von Tätowierungen mittels einer Laserbehandlung. Aber trotz des immensen Fortschritts auf diesem Gebiet muss ganz klar gesagt werden, dass die Tätowierung immer noch für die Ewigkeit ist und nachträgliches Entfernen langwierig, kostenintensiv und schmerzhaft ausfallen kann. Und dann stellt sich noch die Frage: Ist ein Tattoo überhaupt schön?",
    modelAnswer: "A: Der Text beschreibt Tattoos als „Schmuck für die Ewigkeit“, den man nicht verlieren kann. Er sagt auch, dass Tätowierungen heute gesellschaftlich akzeptiert sind. Hast du ein Tattoo?\n\nB: Ja, ein kleines am Handgelenk, die Geburtsdaten meiner Kinder. Ich habe lange darüber nachgedacht und bereue es überhaupt nicht.\n\nA: Schön. Ich selbst habe keins. Mich stört genau das, was der Text als Vorteil beschreibt: Es ist für immer. Mit zwanzig gefällt einem vielleicht ein Motiv, das man mit fünfzig peinlich findet.\n\nB: Da hast du recht, deshalb habe ich mich für etwas entschieden, das mir immer wichtig sein wird. Ich finde, man sollte keine Namen von Partnern oder Modemotive wählen.\n\nA: (lacht) Ja, Namen von Ex-Partnern sind ein Klassiker. Der Text sagt auch, dass man die Entscheidung nicht überstürzt treffen soll. Das finde ich den wichtigsten Rat.\n\nB: Absolut. Und man muss ein seriöses Studio wählen, wegen der Hygiene. Eine Entzündung oder eine Allergie gegen die Farben kann ziemlich unangenehm sein.\n\nA: Was ist mit dem Beruf? Auch wenn Tattoos verbreiteter sind: In manchen Berufen, zum Beispiel bei Banken oder bei der Polizei, sind sichtbare Tattoos vielleicht immer noch ein Problem.\n\nB: Das hat sich viel verbessert, aber ganz verschwunden ist das Vorurteil nicht. Deshalb würde ich ein Tattoo an einer Stelle machen, die man bei Bedarf verdecken kann.\n\nA: Das ist klug. Und das Entfernen ist teuer und schmerzhaft, habe ich gehört. Man sollte also wirklich sicher sein.\n\nB: Ja. Ich finde aber, jeder Erwachsene darf selbst über seinen Körper entscheiden. Wichtig ist nur, dass man gut informiert ist.\n\nA: Da sind wir uns einig. Unser Fazit: Ein Tattoo kann ein schöner, persönlicher Schmuck sein, aber man sollte sich Zeit lassen, ein zeitloses Motiv und ein seriöses Studio wählen.",
  },
  {
    title: "Alkoholmissbrauch",
    body: "Zum Festpreis so viel Alkohol trinken, wie man möchte – solche Angebote soll es nicht mehr geben, wenn es nach den Unions-Innenministern geht. Sie sprechen sich für ein bundesweites Verbot aus. Ein kleines Bundesland ist allerdings schneller. Die Innenminister der Union wollen sogenannte Flatrate-Partys, bei denen es zum Festpreis unbegrenzt viele alkoholische Getränke gibt, verbieten. „Wir sind uns einig, dass wir es bundesweit unterbinden wollen“, sagte Bremens Innensenator Thomas Rowekamp nach einer Konferenz mit seinen Länderkollegen in Bremen. In der Hansestadt sei die Verabredung für ein Verbot bereits getroffen worden. Das kleine Bundesland werde dies über das Gaststättenrecht verwirklichen. Der Tod eines 16 Jahre alten Schülers Ende März in Berlin hatte die bundesweite Diskussion um Alkoholverbote neu entfacht. Nach Ansicht mehrerer Politiker müssen bestehende Bestimmungen im Jugendschutz- und Gaststättengesetz strenger als bisher umgesetzt werden. Dem Gaststättengesetz nach dürfen in Deutschland Bier, Wein und Sekt nicht an unter 16-Jährige, sogenannte branntweinhaltige Getränke nicht an unter 18-Jährige abgegeben werden. Außerdem ist es Wirten nicht erlaubt, offensichtlich Betrunkenen weiteren Alkohol auszuschenken. Nach Angaben der Bundeszentrale für gesundheitliche Aufklärung hat bundesweit bereits mehr als ein Drittel der 12- bis 17-Jährigen einen Alkoholrausch erlebt. In der Hauptstadt nimmt der Alkoholmissbrauch unter Kindern nach Angaben der Fachstelle für Suchtprävention im Land Berlin stark zu. Von 2000 bis 2005 verdoppelte sich die Anzahl der 15- bis 19-Jährigen, die mit einer Alkoholvergiftung in einer Klinik behandelt wurden. Auch die Jüngeren sind keine Ausnahme. Allein im Jahr 2005 mussten 74 Zehn- bis Vierzehnjährige wegen einer Alkoholvergiftung stationär behandelt werden. 2004 waren es noch 48 Jungen und Mädchen gewesen.",
    modelAnswer: "A: Im Text geht es um sogenannte Flatrate-Partys, bei denen man zum Festpreis unbegrenzt Alkohol trinken kann. Politiker wollen sie verbieten, nachdem ein Jugendlicher nach starkem Alkoholkonsum gestorben ist. Wie stehst du zu einem Verbot?\n\nB: Ich bin für ein Verbot. Solche Angebote verführen gerade junge Leute dazu, möglichst viel zu trinken, weil man ja schon bezahlt hat. Der tragische Fall zeigt, wie gefährlich das sein kann.\n\nA: Das sehe ich auch so. Für die Wirte ist das ein Geschäft, aber auf Kosten der Gesundheit der Gäste. Ein Verbot wäre ein klares Signal.\n\nB: Allerdings löst ein Verbot nicht das ganze Problem. Viele Jugendliche trinken vor der Party zu Hause oder im Park, weil Alkohol im Supermarkt sehr billig ist.\n\nA: Das stimmt. Man spricht vom „Vorglühen“. Vielleicht müsste man auch die Preise für Alkohol erhöhen oder den Verkauf an Jugendliche strenger kontrollieren.\n\nB: Der Text sagt ja auch, dass die bestehenden Gesetze strenger umgesetzt werden müssen. Die Regeln gibt es schon, aber viele Geschäfte und Gaststätten kontrollieren das Alter nicht richtig.\n\nA: Genau. Ich finde aber auch die Prävention wichtig. Jugendliche sollten in der Schule lernen, was Alkohol im Körper macht und wann es gefährlich wird.\n\nB: Einverstanden. Und das Vorbild der Erwachsenen spielt eine große Rolle. Wenn bei jedem Familienfest viel getrunken wird, halten Jugendliche das für normal.\n\nA: Da hast du recht. Außerdem sollten Jugendliche wissen, dass sie Hilfe holen dürfen, wenn es einem Freund schlecht geht, ohne Angst vor Ärger zu haben. Im Notfall zählt jede Minute.\n\nB: Das ist ein sehr wichtiger Punkt. Also unser Fazit: Flatrate-Partys sollten verboten werden, aber zusätzlich braucht man strengere Kontrollen, Aufklärung und gute Vorbilder.\n\nA: Genau, nur so kann man solche tragischen Fälle hoffentlich verhindern.",
  },
  {
    title: "Leistungssport und Doping",
    body: "Dass Doping im Hochleistungssport gängige Praxis und Dopingkontrollen nicht unbedingt wirksam sind, belegen zuletzt wieder die negativen Schlagzeilen um die nachträgliche Aberkennung einer Reihe von Siegen in der Tour de France. Es gibt durchaus Stimmen, die eine Freigabe von Dopingmitteln fordern und dabei argumentieren, dass damit endlich der Verlogenheit ein Ende gesetzt würde. Leistungssteigernde Mittel würden schließlich auch in anderen Bereichen unserer Gesellschaft eingesetzt. Menschen greifen zu biochemischen Stimulationsmitteln wie Kaffee, Zigaretten oder Kokain; der Gebrauch von Psychopharmaka ist bei Schülern innerhalb der vergangenen zehn Jahre um das Hundertfache gestiegen. Wenn also die ganze Gesellschaft dopt, warum sollte es dann im Leistungssport verboten sein? Dem halten die Gegner einer Freigabe entgegen, dass gerade der Sport Vorbild sein sollte im Kampf gegen den Gebrauch leistungssteigernder Substanzen. Ihrer Meinung nach ist Drogenkonsum ungesund und mit Sport unvereinbar. Im Übrigen vertreten sie die Ansicht, dass Dopingmittel unfair seien, weil bei ihrer Benutzung keine Chancengleichheit mehr gegeben ist. Im Gegenteil, entgegnen die Befürworter. Einzelne Athleten werden stets Mittel und Wege finden, Kontrollen zu umgehen, und die Chancenungleichheit würde dadurch verstärkt. Offensichtlich seien Kontrollen nicht in der Lage, den Missbrauch zu verhindern, sondern erhöhen lediglich die unkontrollierte Einnahme. Bei sachgemäßer, kontrollierter Einnahme seien die Gesundheitsrisiken aber überschaubar. Darüber hinaus sei es Privatsache eines jeden Sportlers, ob er chemische Substanzen einnimmt, um seine Leistung zu steigern. Dass die derzeitigen Kontrollen offenbar leicht zu umgehen sind, ist auch den Verfechtern eines drogenfreien Leistungssports klar. Überprüfungen müssen eben wirksamer gestaltet werden. Die möglichen Nebenwirkungen seien selbst bei einer kontrollierten Einnahme viel zu gefährlich. Wenn man Doping im Leistungssport erlauben würde, würden auch im Freizeitbereich die Sportler vermehrt dopen. Die Folgen einer weit verbreiteten Einnahme von Dopingmitteln wären unabsehbar.",
    modelAnswer: "A: Der Text diskutiert Doping im Leistungssport. Einige fordern sogar, Doping freizugeben, weil es sowieso alle machen und weil auch die Gesellschaft leistungssteigernde Mittel nutzt. Was hältst du von diesem Argument?\n\nB: Ich finde es nicht überzeugend. Nur weil eine Regel oft gebrochen wird, sollte man sie nicht abschaffen. Sonst müsste man auch andere Verbote aufheben, die schwer zu kontrollieren sind.\n\nA: Das sehe ich genauso. Außerdem geht es um die Gesundheit. Viele Dopingmittel haben schwere Nebenwirkungen. Wenn Doping erlaubt wäre, müssten alle Sportler mitmachen, um eine Chance zu haben.\n\nB: Genau, dann gäbe es einen enormen Druck. Und junge Sportler würden ihre Gesundheit noch früher riskieren. Die Gegner im Text sagen ja, dass gerade der Sport ein Vorbild sein sollte.\n\nA: Ja, viele Kinder bewundern Profisportler. Wenn die Stars dopen, denken Jugendliche vielleicht, dass man ohne Mittel keinen Erfolg haben kann.\n\nB: Allerdings verstehe ich auch die Kritik an der Heuchelei. Man feiert Rekorde und erwartet immer bessere Leistungen, aber gleichzeitig soll alles sauber sein. Dieser Druck kommt auch von den Medien, den Sponsoren und den Zuschauern.\n\nA: Das ist ein wichtiger Punkt. Vielleicht müssten wir als Zuschauer unsere Erwartungen ändern. Ein spannender Wettkampf ist nicht nur spannend, wenn ein Weltrekord fällt.\n\nB: Schön gesagt. Ich finde, die Kontrollen müssten besser und unabhängiger werden. Und Sportler, die erwischt werden, sollten länger gesperrt werden.\n\nA: Einverstanden. Wichtig wäre auch, dass Ärzte und Trainer, die beim Doping helfen, bestraft werden, nicht nur die Sportler.\n\nB: Absolut. Also unser Fazit: Eine Freigabe von Doping wäre der falsche Weg. Man braucht bessere Kontrollen, härtere Strafen für alle Beteiligten und weniger Druck auf die Sportler.\n\nA: Genau, damit Sport wieder für Fairness steht.",
  },
  {
    title: "Die Kleinen wollen's wissen",
    body: "Lernen in den Ferien? Für über 500 Kinder, die sich im großen Hörsaal der Tübinger Universität versammelt haben, beginnt eine aufregende Zeit. Seit 2002 bietet die Universität Tübingen als erste deutsche Universität Lehrveranstaltungen für Kinder an. Gelernt wird hier in den Sommerferien ohne Schulstress und Noten. Es wird gelauscht, gefragt und gestaunt. Der Besuch der Veranstaltungen ist freiwillig. Das Angebot richtet sich an besonders interessierte Kinder im Alter von acht bis zwölf Jahren. Und die Kleinen wollen es ganz genau wissen. Typische Veranstaltungstitel sind etwa: Warum ist Spielen wichtig? Warum müssen wir sterben? Warum sind wir schlauer als Roboter? Die erste Kinderuniversität im deutschsprachigen Raum war die Junge Uni Innsbruck in Österreich, die 2001 ins Leben gerufen wurde. Der Anlass damals: Zehn Jahre zuvor hatten Urlauber im österreichischen Ötztal die über 5000 Jahre alte Mumie eines Mannes gefunden. Zum zehnjährigen Jubiläum dieses sensationellen Fundes startete die Junge Uni Innsbruck eine entsprechende Veranstaltungsreihe für Kinder. Heute sind die Kinderuniversitäten aus dem Uni-Alltag nicht mehr wegzudenken. Über 50 Kinderuniversitäten gibt es mittlerweile in Deutschland. Doch die Idee, für Kinder die Türen der Universitäten zu öffnen, findet nicht nur Befürworter. Vor allem Ärzte und Eltern melden sich mit kritischen Stimmen zu Wort. Grundsätzlich seien Veranstaltungen dieser Art eine gute Sache, erklärt Kinderarzt Dr. Kleinschmied. Allerdings sollten die Eltern darauf achten, dass auch sportliche Aktivitäten nicht zu kurz kämen. Viele Kinder würden sich zu wenig bewegen. Das schade der Gesundheit der Kinder. Auch bei den Eltern stößt die Idee der Kinderuniversität nicht immer auf grenzenlose Begeisterung. Michael König, Vater von zwei Kindern, erklärt, warum: Die Veranstaltungen würden hauptsächlich von guten Schülern besucht. Deutschland brauche aber dringend innovative Lernkonzepte, die auch lernschwache Schüler intensiv fördern. Die Kinderstudenten aus Tübingen sind sich einig: Wissenschaft macht Spaß. Der anhaltende Erfolg gibt den Kinderuniversitäten Recht. Die Zahl der Anmeldungen steigt jährlich, sodass die Kinderunis uns auch in Zukunft erhalten bleiben dürften. Die Kinder jedenfalls wird es freuen.",
    modelAnswer: "A: Der Text beschreibt die Kinderuni in Tübingen. Kinder zwischen acht und zwölf Jahren besuchen in den Ferien freiwillig Vorlesungen, ohne Noten und ohne Stress. Was hältst du davon?\n\nB: Ich finde die Idee wunderbar. Kinder sind von Natur aus neugierig und stellen viele Fragen. Die Titel im Text zeigen das: „Warum müssen wir sterben?“ oder „Warum sind wir schlauer als Roboter?“ Das sind spannende Fragen.\n\nA: Genau. Und die Kinder lernen die Universität kennen. Für Kinder aus Familien, in denen noch niemand studiert hat, kann das ein wichtiger erster Kontakt sein.\n\nB: Das ist ein wichtiger Aspekt. Allerdings frage ich mich, welche Kinder wirklich kommen. Wahrscheinlich vor allem Kinder, deren Eltern sich sowieso sehr für Bildung interessieren.\n\nA: Das kann gut sein. Deshalb sollten Schulen die Kinderuni bekannter machen und vielleicht ganze Klassen hinbringen. Dann erreicht man alle Kinder.\n\nB: Gute Idee. Ich frage mich aber auch, ob Kinder in den Ferien nicht einfach spielen sollten. Lernen ohne Pause ist auch nicht gut.\n\nA: Da hast du recht, aber die Kinderuni ist ja freiwillig und dauert nur wenige Stunden. Wenn es Spaß macht, ist es eher wie ein Ausflug als wie Schule.\n\nB: Das stimmt. Mein Neffe war einmal bei einer Kinderuni und hat danach wochenlang über Dinosaurier gesprochen. Er war total begeistert.\n\nA: (lacht) Das ist genau der Effekt, den man sich wünscht. Wichtig ist aber, dass die Professoren kindgerecht erklären können. Nicht jeder Wissenschaftler kann komplizierte Dinge einfach darstellen.\n\nB: Ja, das ist eine Kunst. Vielleicht könnten die Universitäten ihre Dozenten dafür speziell vorbereiten. Also unser Fazit: Die Kinderuni ist eine tolle Möglichkeit, Neugier zu fördern, wenn sie wirklich alle Kinder erreicht und kindgerecht gestaltet ist.\n\nA: Genau, und wenn sie Spaß macht und kein Druck entsteht.",
  },
  {
    title: "Glücklich ohne Geld und Karriere",
    body: "Wenig oder gar kein Geld, kaum Karrierechancen, aber zufrieden: Zu diesem Ergebnis kommt eine Befragung von Praktikanten in Deutschland. Praktikanten soll im Rahmen der beruflichen Ausbildung praktische Erfahrung im künftigen Beruf vermittelt werden. Fast zwei Drittel aller Praktikanten sind zufrieden mit ihren Einblicken in die Berufswelt, obwohl sie nur sehr wenig oder gar nichts verdienen. Zufrieden mit ihren Erfahrungen sind vor allem Praktikanten in den Branchen Konsumgüterindustrie, Versicherungen, Telekommunikation und Internet/Multimedia (84 Prozent). In der Gastronomie und der Metallverarbeitung sind dagegen über 50 Prozent der Befragten unglücklich. Außerdem gibt es einen deutlichen Unterschied zwischen Praktikanten mit Hochschulabschluss und solchen aus anderen Ausbildungsgängen: Je qualifizierter die Teilnehmer, desto zufriedener sind sie. Das liegt vielleicht daran, dass gerade Hochschulabsolventen zwar viel Theorie gelernt haben, aber die berufliche Praxis an der Hochschule nicht kennenlernen. Einige Experten halten die „Generation Praktikum“ aber vor allem für ein von den Medien konstruiertes Gebilde. Das Phänomen, dass ein Praktikant von einem Unternehmen zum nächsten wechseln muss und nie eine Festanstellung bekommt, sei höchstens in einigen wenigen Branchen anzutreffen. In der Vergangenheit hat die Politik mehrfach versucht, ein Gesetz zu Arbeitsverträgen und zur Entlohnung von Praktikanten einzuführen, bislang aber ohne Erfolg.",
    modelAnswer: "A: Laut dem Text sind fast zwei Drittel der Praktikanten in Deutschland zufrieden, obwohl sie wenig oder gar nichts verdienen. Überrascht dich das?\n\nB: Ein bisschen schon. Ich hätte gedacht, dass mehr Praktikanten unzufrieden sind, weil sie oft viel arbeiten und kaum Geld bekommen.\n\nA: Ich glaube, viele sehen das Praktikum als Investition. Sie sammeln Erfahrungen und Kontakte, die ihnen später bei der Jobsuche helfen. Ich habe während meines Studiums auch ein unbezahltes Praktikum gemacht und dort viel gelernt.\n\nB: Das kann ich verstehen. Aber man muss es sich auch leisten können. Wer kein Geld von den Eltern bekommt, kann nicht drei Monate umsonst arbeiten. Das ist ungerecht.\n\nA: Da hast du völlig recht. So bekommen nur Studierende aus wohlhabenden Familien die guten Praktika. Ich finde, ein Praktikum sollte zumindest so bezahlt werden, dass man davon leben kann.\n\nB: Genau. Interessant finde ich auch den Unterschied zwischen den Branchen im Text. In der Gastronomie sind über die Hälfte unzufrieden. Vielleicht werden die Praktikanten dort vor allem als billige Arbeitskräfte eingesetzt.\n\nA: Das vermute ich auch. Ein gutes Praktikum sollte einen Betreuer haben und abwechslungsreiche Aufgaben, nicht nur Kaffee kochen und kopieren.\n\nB: (lacht) Das klassische Bild vom Praktikanten. Ich denke, Firmen sollten klare Regeln haben: Was lernt der Praktikant, wer betreut ihn, und wie lange dauert das Praktikum?\n\nA: Und es sollte eine zeitliche Grenze geben. Manche Absolventen machen nach dem Studium ein Praktikum nach dem anderen, statt eine richtige Stelle zu bekommen.\n\nB: Stimmt, das nennt man ja „Generation Praktikum“. Also unser Fazit: Praktika sind wertvoll für den Berufseinstieg, aber sie sollten fair bezahlt, gut betreut und zeitlich begrenzt sein.\n\nA: Genau, dann haben beide Seiten etwas davon.",
  },
  {
    title: "Spielen für die Karriere",
    body: "Nach der Übernahme einer frisch gegründeten Airline soll der Nachwuchs-Manager das Unternehmen aus den roten Zahlen holen. Er muss Fluglizenzen für die wichtigsten Airports weltweit besorgen, zusätzliche Flugzeuge kaufen, qualifiziertes Personal einstellen, aber das Geld ist knapp. Soll er neue Flugzeuge leasen oder lieber gebrauchte Flieger kaufen? Billig-Tickets anbieten oder Kunden für teurere Flüge gewinnen? Wenn er bei seinen Entscheidungen in dieser kritischen Phase nicht stets alles im Blick behält, geht die Fluggesellschaft pleite. Auf dem Notebook-Bildschirm blinkt dann die Meldung: „Ende des Spiels.“ Denn das Ganze ist nur eine Simulation. Bei der Fluggesellschaft Lufthansa spielen Nachwuchskräfte stundenlang am Computer, statt sich durch Schulungsunterlagen oder Vorträge zu quälen. Mit dem Computer-Spiel Airline Company lernen Mitarbeiter, wie man eine Airline gründet und betreibt: Sie legen Flugrouten fest, stellen Flotten zusammen, engagieren Personal, bilden Mitarbeiter aus, starten Marketing-Kampagnen und müssen am Ende Gewinn machen und die Konkurrenz besiegen. Alle technischen Daten zu den Flugzeugen und Flughäfen entsprechen der Realität. Gerade junge Mitarbeiter und Azubis sind von solchen spielerischen Ansätzen begeistert. „Und sie bekommen durch das Spiel schnell einen Überblick darüber, wie das Unternehmen funktioniert“, sagt Ronald Urgast, Bildungsmanager bei Lufthansa. Das gemeinsame Spielen sei nicht nur unterhaltsamer als klassische Weiterbildungskurse, sondern auch effektiver. „Würden wir den Nachwuchskräften dieselben Inhalte in einer Präsentation anbieten, würden sie sich deutlich weniger merken.“ „Aufmerksamkeit und Konzentration sind im Spiel viel größer“, sagt Urgast. Mehrere andere Firmen experimentieren bereits seit einigen Jahren mit solchen Computersimulationen bei der Ausbildung von Fach- und Führungskräften. Mit den „ernsten Spielen“ wollen sie vor allem junge Mitarbeiter für ihr Unternehmen begeistern. Studien zeigen: Attraktive Weiterbildungsangebote sind für Nachwuchskräfte aus der Generation der Digital Natives ein wichtiges Kriterium bei der Entscheidung für einen Arbeitgeber. Der größte Nachteil für die Firmen sind die Kosten: Ein individuell produziertes Lernspiel ist mindestens doppelt so teuer wie ein klassisches E-Learning-Programm. Das ist für die meisten Unternehmen viel zu teuer.",
    modelAnswer: "A: Im Text wird beschrieben, wie eine große Fluggesellschaft ihre Nachwuchskräfte mit einem Computerspiel schult. Sie müssen eine virtuelle Airline führen, statt Vorträge zu hören. Was hältst du von dieser Methode?\n\nB: Ich finde sie spannend. Man lernt durch eigene Entscheidungen und sieht sofort die Folgen. Wenn die Airline pleitegeht, ist es nur ein Spiel, und man kann es noch einmal versuchen.\n\nA: Genau, Fehler kosten in der Simulation kein echtes Geld. Ich glaube auch, dass man sich Dinge besser merkt, wenn man selbst aktiv ist, statt nur zuzuhören.\n\nB: Das stimmt. In meinem letzten Job mussten wir stundenlange Schulungen mit Folien über uns ergehen lassen. Nach einer Woche hatte ich fast alles vergessen.\n\nA: (lacht) Das kenne ich. Trotzdem habe ich auch Zweifel. Ein Spiel ist immer eine Vereinfachung. In der Realität gibt es Menschen, Gefühle und unerwartete Probleme, die ein Programm nicht abbildet.\n\nB: Ein guter Einwand. Zum Beispiel lernt man im Spiel nicht, wie man ein schwieriges Gespräch mit Mitarbeitern führt. Dafür braucht man echte Erfahrung oder Rollenspiele mit anderen Menschen.\n\nA: Ja. Und es besteht die Gefahr, dass man nur noch auf Zahlen schaut und vergisst, dass hinter den Zahlen echte Menschen stehen, zum Beispiel beim Personalabbau.\n\nB: Deshalb finde ich, das Spiel sollte nur ein Teil der Ausbildung sein. Danach sollte man mit einem Trainer besprechen, warum man welche Entscheidung getroffen hat.\n\nA: Gute Idee, so verbindet man Spaß und Reflexion. Ich könnte mir solche Simulationen auch in Schulen vorstellen, zum Beispiel im Fach Wirtschaft.\n\nB: Das wäre bestimmt motivierender als ein Lehrbuch. Also unser Fazit: Lernspiele sind eine gute Methode, um Zusammenhänge zu verstehen, aber sie ersetzen keine echte Erfahrung und sollten immer besprochen werden.\n\nA: Einverstanden.",
  },
  {
    title: "Wo sollen wir einkaufen?",
    body: "Jana (8 Jahre) wohnt gerne in Frankfurt. Auf Familientage, die sie zusammen mit ihrem Bruder und ihren Eltern verbringt, freut sich die Schülerin ganz besonders. Dann fahren sie in die Frankfurter Innenstadt und machen auf der Zeil, Frankfurts beliebtester Einkaufsstraße, einen Schaufensterbummel. „Immer wenn wir auf der Zeil sind, gehen wir Eis essen. Und ich muss nicht auf den Verkehr achten, weil hier keine Autos fahren dürfen. Das finde ich ganz besonders schön“, erzählt Jana. Die Zeil ist eine Fußgängerzone. Fußgängerzonen gibt es in Deutschland seit Anfang der 50er-Jahre. Zuvor wurden an verschiedenen Orten autofreie Zonen bzw. autofreie Straßen eingerichtet, so etwa in den USA oder in Argentiniens Hauptstadt Buenos Aires. Bei Geschäftsleuten stieß das Konzept einer autofreien Innenstadt anfangs nicht selten auf Widerstand. Die Händler befürchteten, dass sie dadurch viele Kunden verlieren würden. Was damals als ein Experiment mit einem ungewissen Ausgang begann, ist heute ein wesentliches Element modernen Städtebaus in Deutschland. Die Fußgängerzonen sind zu autofreien Oasen mit zahlreichen Restaurants, Straßencafés und Kaufhäusern geworden. Sie sind ein Symbol für Lebensqualität und umweltbewusstes Wohnen. Wer beim Einkaufen dennoch nicht auf sein Auto verzichten will, findet in einem Einkaufszentrum alles, was er braucht. Betreiber dieser Konsumpaläste versprechen ihren gestressten Kunden vor allem eins: bequemes Einkaufen. Unter einem Dach sind hier zahlreiche Fachgeschäfte, Dienstleistungs- und Gastronomiebetriebe untergebracht. Nicht selten werden die Einkaufszentren in der Nähe von Autobahnen gebaut. Die Kunden schätzen die gute Erreichbarkeit und ein großzügiges Parkplatzangebot. „Wir beobachten diese Entwicklung mit Sorge“, berichtet Walter Niemeyer (47), Stadtplaner aus Frankfurt. „Wenn viele Kunden in Einkaufszentren einkaufen, müssen Geschäfte in Innenstädten schließen. Dadurch gehen Arbeitsplätze verloren und die Innenstädte veröden. Die Innenstädte sollten uns als traditionelle Orte der Begegnung, des Verweilens und anspruchsvollen Konsums erhalten bleiben.“ Die Verbreitung von Fußgängerzonen ist weitgehend auf Europa beschränkt geblieben. So gibt es in Deutschland heute in vielen Groß-, Mittel- und Kleinstädten Fußgängerzonen, während in den USA nur noch wenige übrig geblieben sind.",
    modelAnswer: "A: In dem Text erzählt ein Mädchen, wie gern sie mit ihrer Familie durch die Fußgängerzone bummelt. Der Text erklärt auch, dass die Geschäftsleute früher Angst vor autofreien Innenstädten hatten. Gehst du gern in der Fußgängerzone einkaufen?\n\nB: Ja, sehr gern. Man kann in Ruhe von Geschäft zu Geschäft gehen, ohne auf den Verkehr aufzupassen. Und es gibt Cafés und Straßenmusiker. Das ist viel angenehmer als in einem Einkaufszentrum.\n\nA: Das finde ich auch. Für Familien mit Kindern sind Fußgängerzonen ideal, wie das Beispiel im Text zeigt. Interessant ist, dass die Händler damals befürchtet haben, Kunden zu verlieren.\n\nB: Ja, heute ist es genau umgekehrt. In den Fußgängerzonen sind die Mieten am höchsten, weil dort die meisten Menschen unterwegs sind. Die Angst war also unbegründet.\n\nA: Allerdings haben viele Fußgängerzonen heute andere Probleme. In meiner Stadt stehen viele Läden leer, weil die Leute online bestellen.\n\nB: Das stimmt leider. Und in vielen Fußgängerzonen gibt es nur noch die gleichen großen Ketten. Jede Innenstadt sieht gleich aus.\n\nA: Was könnte man dagegen tun? Ich finde, die Städte sollten kleine, besondere Geschäfte unterstützen, zum Beispiel mit günstigeren Mieten für leere Läden.\n\nB: Gute Idee. Und man könnte die Innenstädte attraktiver machen, nicht nur zum Einkaufen. Mehr Grün, Bänke, Spielplätze und Veranstaltungen, damit die Menschen gern dort Zeit verbringen.\n\nA: Genau, ein Besuch in der Stadt muss ein Erlebnis sein, das man online nicht hat. Wichtig ist aber auch, dass man die Fußgängerzone gut mit Bus und Bahn erreichen kann.\n\nB: Absolut. Also unser Fazit: Fußgängerzonen sind eine gute Idee und haben sich bewährt, aber um lebendig zu bleiben, brauchen sie Vielfalt, Aufenthaltsqualität und gute Verkehrsverbindungen.\n\nA: Und vielleicht ein gutes Eiscafé, wie im Text.",
  },
  {
    title: "Gleiches Geld für alle",
    body: "Die Idee ist folgende: Der Staat garantiert allen Bürgern vom Säugling bis zum Greis lebenslang ein existenzsicherndes monatliches Einkommen. Das Grundeinkommen wird bedingungslos und damit ohne bürokratischen Aufwand ausbezahlt. Alle erhalten das Grundeinkommen, unabhängig davon, ob jung oder alt, beschäftigt oder arbeitslos, verheiratet oder Single. Das Grundeinkommen bleibt steuerfrei. Auf alle anderen Einkünfte werden Steuern gezahlt. Anstelle all der vielen bisherigen Sozialleistungen wie Grundrente, Sozialhilfe, Arbeitslosengeld, Wohn- und Kindergeld sollte es nur noch das Grundeinkommen geben. Ein immer wieder erhobener Einwand gegen das Grundeinkommen ist, dass alle das Geld erhalten – auch jene, die genug Geld haben. Auf den ersten Blick scheint es in der Tat ungerecht, wenn Gutverdiener und Vermögende staatliche Unterstützung bekommen. Aber dieses Argument lässt sich leicht entkräften. Zwar bekommen auch Reiche das Grundeinkommen. Sie finanzieren dieses Grundeinkommen aber auch – durch ihre Steuern. Der Sinn des Grundeinkommens steht und fällt mit der Höhe der Geldleistung. Ein hohes Grundeinkommen erfordert hohe Steuersätze, ein niedriges Grundeinkommen ermöglicht niedrige Steuersätze. Aber: Ein hohes Grundeinkommen und hohe Steuersätze verringern den Anreiz zu arbeiten, ein niedriges Grundeinkommen und niedrige Steuersätze verstärken hingegen den Anreiz zu arbeiten. Daher muss die Höhe des Grundeinkommens gut überlegt sein. Natürlich wird ein bedingungsloses Grundeinkommen nicht aus der Realität ein Paradies machen. Es wird weiterhin Menschen geben, die auch dieses System hintergehen, missbrauchen und zu ihren eigenen Gunsten ausnutzen. Aber darum geht es nicht. Es geht um die Suche nach einer neuen Sozialpolitik.",
    modelAnswer: "A: Der Text stellt die Idee des bedingungslosen Grundeinkommens vor: Jeder Bürger bekommt jeden Monat genug Geld zum Leben, egal ob er arbeitet oder nicht. Dafür fallen andere Sozialleistungen weg. Was hältst du davon?\n\nB: Die Idee klingt zunächst sehr attraktiv. Niemand müsste Angst vor Armut haben, und es gäbe viel weniger Bürokratie, weil man keine Anträge mehr prüfen muss.\n\nA: Das ist ein Vorteil. Aber ich frage mich: Würden dann noch genug Menschen arbeiten? Wenn ich ohne Arbeit genug Geld bekomme, warum sollte ich dann jeden Tag ins Büro gehen?\n\nB: Das ist der häufigste Einwand. Ich glaube aber, die meisten Menschen wollen mehr als nur das Existenzminimum. Außerdem ist Arbeit für viele auch eine Frage der Anerkennung und der sozialen Kontakte.\n\nA: Das stimmt für interessante Berufe. Aber wer würde noch unangenehme Arbeiten machen, zum Beispiel nachts putzen oder Müll abholen?\n\nB: Vielleicht müssten diese Arbeiten dann besser bezahlt werden. Das fände ich eigentlich gerecht. Heute sind gerade die anstrengenden Jobs oft schlecht bezahlt.\n\nA: Interessanter Gedanke. Mich überzeugt auch das Argument mit den Reichen noch nicht ganz. Laut Text bekommen auch Reiche das Geld, finanzieren es aber über höhere Steuern. Das ist kompliziert.\n\nB: Ja, die Finanzierung ist die große Frage. Es kostet enorm viel Geld. Vielleicht sollte man es erst einmal in einem Pilotprojekt ausprobieren, mit einer Gruppe von Menschen über mehrere Jahre.\n\nA: Das finde ich vernünftig. Dann hätte man echte Daten statt nur Vermutungen. Ich könnte mir vorstellen, dass ein Grundeinkommen besonders für Menschen hilfreich wäre, die sich um Kinder oder kranke Angehörige kümmern.\n\nB: Genau, ihre Arbeit wird heute kaum anerkannt. Also unser Fazit: Das Grundeinkommen ist eine interessante Idee mit großen Chancen, aber wichtige Fragen wie die Finanzierung und die Motivation zu arbeiten müssen erst in Tests geklärt werden.\n\nA: Einverstanden.",
  },
  {
    title: "Tierversuche: pro und kontra",
    body: "Pro-Argumente für Tierversuche: Lebensretter für Menschen: Viele Errungenschaften der modernen Medizin basieren auf Tierversuchen und dabei insbesondere der Grundlagenforschung. Tuberkulose, Diabetes und viele Krebsleiden konnten nur mithilfe von Tierversuchen erforscht werden. Alternativen sind begrenzt: Medikamente oder Chemikalien können nicht nur an einzelnen Zellen im Reagenzglas getestet werden. Vielmehr muss erforscht werden, wie sie sich auf einen lebenden Organismus auswirken. Auch Computersimulationen sind begrenzt einsetzbar: Eine virtuelle Hausmaus kann man nur programmieren, wenn man alle Mechanismen im Körper kennt. Tierversuche sind streng reglementiert, genehmigungspflichtig und finden nur dann statt, wenn dadurch ein erheblicher Nutzen für den Menschen entsteht. Contra-Argumente gegen Tierversuche: Leiden der Versuchstiere: Ja. Je nachdem, was erforscht wird, können den Tieren erheblicher Schmerz und Leid zugefügt werden. Zudem werden die Tiere nach Ende der Versuche meistens getötet. Viele halten es ethisch nicht für vertretbar, Tiere für das Wohl des Menschen leiden zu lassen. Grundlagenforschung: Viele Experimente finden in der Grundlagenforschung statt. Dieses Experimentieren „ins Blaue“, ohne klares Ziel, halten einige für nicht vertretbar, wenn auf der anderen Seite das Leid von Tieren steht. Übertragbarkeit auf den Menschen: Auch wenn Ratten und Mäuse dem Menschen ähnlich sind, viele Erkenntnisse lassen sich dennoch nicht auf den Menschen übertragen. Dann sind die Tierversuche sinnlos. Alternativen verfügbar: Die Forschung ist inzwischen so weit, dass künstliche Organe gezüchtet werden können, hierauf sollten sich Versuche beschränken. Auch Computersimulationen sind eine Alternative.",
    modelAnswer: "A: Der Text nennt Argumente für und gegen Tierversuche. Auf der einen Seite haben sie viele medizinische Fortschritte ermöglicht, auf der anderen Seite leiden die Tiere. Wie stehst du dazu?\n\nB: Das ist ein schwieriges Thema. Ich bin grundsätzlich gegen Tierleid, aber ich weiß auch, dass viele Medikamente, die ich selbst schon genommen habe, an Tieren getestet wurden.\n\nA: Genau dieser Widerspruch macht es so kompliziert. Der Text sagt, dass Krankheiten wie Diabetes oder Tuberkulose nur mithilfe von Tierversuchen erforscht werden konnten. Das hat Millionen Menschen geholfen.\n\nB: Das stimmt. Trotzdem finde ich, man muss klar unterscheiden. Tierversuche für lebenswichtige Medikamente kann ich eher akzeptieren als Tierversuche für Kosmetik. Die sind in der EU zum Glück verboten.\n\nA: Da stimme ich dir zu. Wichtig finde ich auch, dass es strenge Regeln gibt. Laut Text müssen Tierversuche genehmigt werden und einen erheblichen Nutzen haben.\n\nB: Ja, aber man sollte viel mehr in Alternativen investieren, zum Beispiel in Zellkulturen oder Computermodelle. Der Text sagt zwar, dass diese noch begrenzt sind, aber sie werden immer besser.\n\nA: Das finde ich auch. Wenn mehr Geld in diese Forschung fließt, könnte man die Zahl der Tierversuche Schritt für Schritt reduzieren.\n\nB: Und wenn Tierversuche nötig sind, sollte man den Tieren so wenig Leid wie möglich zufügen. Gute Haltung und Schmerzmittel sollten selbstverständlich sein.\n\nA: Einverstanden. Ich finde es auch wichtig, dass die Forschung transparent ist. Die Öffentlichkeit sollte wissen, welche Versuche gemacht werden und warum.\n\nB: Gute Ergänzung. Also unser Fazit: Ganz ohne Tierversuche geht es in der Medizin derzeit nicht, aber sie sollten auf das Nötigste beschränkt werden, und man muss viel stärker in Alternativen investieren.\n\nA: Genau, das ist für mich der beste Kompromiss.",
  },
  {
    title: "Ein Leben in der Öffentlichkeit: Haben Prominente ein Recht auf Privatsphäre?",
    body: "Welche Schauspielerin trug das schönste Kleid beim Filmfestival? Welcher Popstar ist frisch verliebt? Und wo machen die Spieler der Fußballnationalmannschaft Urlaub? Viele Menschen sind von prominenten Persönlichkeiten fasziniert und wollen möglichst alles über sie wissen. Das Interesse der Öffentlichkeit gehört zum Leben Prominenter dazu und kann sehr positive Auswirkungen auf ihren beruflichen Erfolg haben. Das wissen die Stars natürlich und nutzen die öffentliche Aufmerksamkeit ganz bewusst, um Werbung für sich zu machen. Sie lächeln für Selfies mit ihren Fans, erzählen in exklusiven Interviews über ihr Familienleben und posten private Fotos in den sozialen Medien. Wer sich gut verkauft, hat Aussicht auf eine erfolgreiche Karriere und ein glamouröses Leben. Bekanntheit und ständige Medienpräsenz haben jedoch auch ihre Schattenseiten. Wohin sie auch gehen, werden Prominente von Reporterinnen und Reportern verfolgt, die jeden ihrer Schritte genauestens beobachten und nur darauf warten, möglichst private Details an die Öffentlichkeit zu bringen. Skandale aller Art sind besonders gern gesehen – je schockierender, desto besser. Viele Prominente beklagen sich, dass es immer schwieriger wird, ihr Privatleben zu schützen. Aber ist das nicht der Preis, den sie für ihr Leben im Scheinwerferlicht bezahlen müssen? Wer sich für einen Beruf in der Öffentlichkeit entscheidet, weiß schließlich, worauf er sich einlässt. Und wer von den Vorteilen öffentlicher Aufmerksamkeit profitieren möchte, muss auch mit den Nachteilen leben. Andererseits: Hat nicht jeder Mensch – auch diejenigen, die in der Öffentlichkeit stehen – ein Recht auf Privatsphäre? Und wenn ja, wo beginnt sie?",
    modelAnswer: "A: Der Text beschäftigt sich mit der Frage, ob Prominente ein Recht auf Privatsphäre haben. Einerseits nutzen Stars die Öffentlichkeit für ihre Karriere, andererseits werden sie ständig von Reportern verfolgt. Was meinst du?\n\nB: Ich finde, auch Prominente haben ein Recht auf Privatsphäre. Ein Schauspieler wird für seine Filme bekannt, nicht dafür, dass man ihn beim Einkaufen fotografiert.\n\nA: Grundsätzlich stimme ich zu. Aber der Text zeigt auch, dass viele Stars ihr Privatleben selbst öffentlich machen, zum Beispiel mit Fotos in den sozialen Medien. Dann können sie sich nicht beschweren, wenn sich die Leute dafür interessieren.\n\nB: Da ist etwas dran. Trotzdem gibt es einen Unterschied: Wenn ein Star selbst ein Foto postet, entscheidet er, was er zeigt. Wenn ein Fotograf ihn heimlich im Urlaub fotografiert, entscheidet er nicht mehr selbst.\n\nA: Das ist ein guter Punkt. Besonders die Kinder von Prominenten finde ich schützenswert. Sie haben sich ihre Situation nicht ausgesucht.\n\nB: Absolut. Kinder sollten in den Medien gar nicht gezeigt werden, wenn die Eltern das nicht wollen. Es gab ja schon Fälle, in denen Prominente vor Gericht gegen solche Fotos gewonnen haben.\n\nA: Aber wir als Leser sind auch mitverantwortlich. Solange solche Zeitschriften gekauft und solche Artikel geklickt werden, wird es immer Fotografen geben, die Stars verfolgen.\n\nB: Da hast du recht. Ich gebe zu, dass ich beim Friseur auch manchmal diese Zeitschriften durchblättere.\n\nA: (lacht) Ich auch. Aber vielleicht sollten wir bewusster entscheiden, was wir lesen. Wichtig finde ich auch klare Gesetze, die die Privatsphäre schützen, besonders im Zeitalter von Smartphones, mit denen jeder fotografieren kann.\n\nB: Einverstanden. Also unser Fazit: Prominente müssen ein gewisses öffentliches Interesse akzeptieren, aber ihr Privatleben, vor allem ihre Familie, sollte geschützt bleiben. Und wir Leser tragen auch Verantwortung.\n\nA: So sehe ich das auch.",
  },
  {
    title: "Jungen – das benachteiligte Geschlecht?",
    body: "Laut einem Bericht des Bundesbildungsministeriums bekommen Jungen in der Schule schlechtere Noten als Mädchen, auch wenn sie den gleichen Wissensstand haben. Diese offensichtliche Diskriminierung liege möglicherweise unter anderem daran, dass das sozial zumeist angepasstere Verhalten der Mädchen in die Note einfließe. Etwas provozierend formuliert: Mädchen bekommen bessere Noten, weil sie braver sind. Insgesamt schneiden männliche Schüler nämlich deutlich schlechter ab als weibliche. So betrage der Jungenanteil an den Hauptschulen 56 Prozent, an den Gymnasien aber nur 46 Prozent. Diese Zahlen belegen, dass Jungen offensichtlich größere Schwierigkeiten in der Schule haben als Mädchen. Was sind nun aber die Gründe dafür? Auffällig ist, dass wegen des hohen Anteils weiblicher Lehrkräfte den Jungen männliche Identifikationspersonen fehlen, die sie oft auch im Elternhaus nicht haben. In den Grundschulen Brandenburgs unterrichten beispielsweise nur 7 Prozent männliche Lehrer, auf alle Schulformen gerechnet sind es gerade einmal 22 Prozent. „Erschwerend kommt hinzu, dass das traditionelle Geschlechterbild eines ‚richtigen Jungen‘ als immer weniger erstrebenswert angesehen wird. Die daraus resultierende Verunsicherung kann zu Aggressionen bis hin zur Schulverweigerung führen, da diese überkommene Vorstellung von Männlichkeit in einer modernen Welt keinen Erfolg mehr bietet“, heißt es in dem Bericht. Außerdem wurde festgestellt, dass die Literaturauswahl im Schulunterricht mit einem Schwerpunkt auf erzählenden Texten sich an den Bedürfnissen der Mädchen orientiert. Jungen würden stärker zu Sach- und Gebrauchstexten tendieren. Wenn die Schule weiterhin den spezifischen Bedürfnissen von Jungen nicht gerecht wird, drohen auf lange Sicht schlimme Konsequenzen wie zum Beispiel ein Anstieg der Jugendkriminalität. Das Bildungssystem muss den Jungen wieder besser gerecht werden. Dazu müssten im Schulalltag die Unterschiede zwischen den Geschlechtern berücksichtigt werden. Wie das aber umgesetzt werden kann, ohne wiederum die Mädchen zu benachteiligen, darüber zerbrechen sich die Experten noch die Köpfe.",
    modelAnswer: "A: Der Text behauptet, dass Jungen in der Schule benachteiligt werden. Sie bekommen schlechtere Noten als Mädchen, auch bei gleichem Wissen, und es gibt weniger Jungen auf dem Gymnasium. Was denkst du darüber?\n\nB: Das hat mich überrascht. Lange Zeit hat man ja vor allem über die Benachteiligung von Mädchen gesprochen. Aber die Zahlen im Text sind schon deutlich.\n\nA: Ja. Die Erklärung im Text ist interessant: Mädchen bekommen vielleicht bessere Noten, weil sie ruhiger und angepasster sind. Das würde bedeuten, dass das Verhalten in die Note einfließt.\n\nB: Das kann ich mir vorstellen. Mein Sohn ist ein guter Schüler, aber er ist sehr lebhaft und kann nicht lange stillsitzen. Seine Lehrerin sieht das oft negativ.\n\nA: Das zweite Argument im Text finde ich auch wichtig: In den Grundschulen gibt es kaum männliche Lehrer. Jungen fehlen dadurch Vorbilder, mit denen sie sich identifizieren können.\n\nB: Da stimme ich zu. Mehr Männer im Lehrerberuf wären gut für alle Kinder. Leider ist der Beruf für viele Männer nicht attraktiv genug, vielleicht wegen des Gehalts oder des Images.\n\nA: Ich würde aber vorsichtig sein, alles nur mit dem Geschlecht zu erklären. Jedes Kind ist anders. Es gibt auch ruhige Jungen und lebhafte Mädchen.\n\nB: Natürlich. Trotzdem sollte die Schule mehr Bewegung in den Unterricht einbauen und Lernformen anbieten, die verschiedenen Kindern entsprechen, zum Beispiel praktisches Arbeiten und Projekte.\n\nA: Gute Idee. Und Noten sollten wirklich die Leistung bewerten und nicht das Verhalten. Vielleicht könnte man das Verhalten getrennt beurteilen.\n\nB: Das finde ich fair. Also unser Fazit: Jungen haben in der Schule teilweise Nachteile. Man sollte mehr männliche Lehrkräfte gewinnen, den Unterricht abwechslungsreicher gestalten und Leistung und Verhalten getrennt bewerten.\n\nA: Und dabei jedes Kind als Individuum sehen.",
  },
  {
    title: "Onlinehandel versus Einzelhandel / Mehr Sofa statt City",
    body: "Licht und Schatten liegen derzeit im deutschen Einzelhandel nahe beieinander. Die Kauflaune der Verbraucher ist zwar gut, doch während der Siegeszug des Onlinehandels ungebrochen ist, geraten Läden in den Innenstädten teilweise dramatisch unter Druck. Die Shoppinglaune der Kunden ist hoch, doch nicht alle Geschäfte profitieren davon. Der Handelsverband hat 1000 Betriebe gefragt, und das Ergebnis ist deutlich: „Die Innenstadtlagen sind stärker unter Druck, denn 49 Prozent der Händler sagen, dass sich die Geschäftslage verschlechtert hat. Fast jeder zweite Laden in den Fußgängerzonen ist also unzufrieden“, sagt Stefan Genth vom Handelsverband Deutschland. Während das Geschäft bei den Onlinehändlern boomt, machen sich kleine Fachgeschäfte und Boutiquen Sorgen. Das liegt daran, dass fast 90 Prozent der Einzelhandelsbetriebe Geschäfte mit weniger als fünf Beschäftigten sind, die eher davon betroffen sind. Kunden aber mögen die „guten, alten Geschäfte“, die das Flair einer Innenstadt ausmachen. „Ich glaube, es ist wichtig, dass man den Menschen auch originelle Läden bietet. Wir brauchen nicht den 23. Drogeriemarkt, aber das Aussterben einiger Traditionsläden hat bereits begonnen“, fasst Stefan Genth vom HDE die Situation zusammen. Zwar haben inzwischen 40 Prozent der Geschäfte auch Online-Shops oder verkaufen über Marktplätze wie eBay, aber 60 Prozent tun dies nicht. Sie sind auf Besucher in den Läden angewiesen. Natürlich spielen in manchen Jahren auch das Wetter oder andere Dinge eine Rolle beim Kaufverhalten der Kunden. Doch 2018 erwarten die Geschäfte in den Innenstädten ein Umsatzplus von einem Prozent, während der Onlinehandel um zehn Prozent wächst. Das bedeutet: Immer größere Umsatzanteile verschieben sich ins Netz. Die großen Städte haben das Problem mittlerweile erkannt und arbeiten an Lösungen. So wird investiert und man versucht bei den Mieten, diese vernünftig anzusetzen, nachdem sie viele Jahre überzogen waren. Dadurch lässt man den Geschäften in den Städten wieder mehr Luft zum Atmen. Ein langer Weg aber ist es für den Einzelhandel allemal.",
    modelAnswer: "A: Laut dem Text geht es dem Onlinehandel sehr gut, während viele kleine Geschäfte in den Innenstädten Probleme haben. Fast jeder zweite Händler in der Fußgängerzone sagt, dass sich die Lage verschlechtert hat. Kaufst du viel online?\n\nB: Ehrlich gesagt ja, vor allem Bücher und Elektronik. Online ist es bequem, oft günstiger, und ich kann rund um die Uhr bestellen. Nach der Arbeit habe ich keine Lust, durch die Stadt zu laufen.\n\nA: Das verstehe ich. Ich kaufe Kleidung aber lieber im Geschäft. Ich will sie anprobieren und anfassen. Online schicke ich die Hälfte wieder zurück, und das ist auch nicht gut für die Umwelt.\n\nB: Stimmt, die vielen Rücksendungen sind ein Problem. Und die Paketdienste fahren ständig durch die Wohngebiete. Daran denkt man beim Bestellen selten.\n\nA: Genau. Der Text sagt außerdem, dass die meisten Geschäfte in der Innenstadt kleine Betriebe mit wenigen Mitarbeitern sind. Wenn sie schließen, verschwinden Arbeitsplätze und die Stadt verliert ihren Charakter.\n\nB: Das finde ich auch traurig. Ich mag eigentlich die kleinen Buchhandlungen mit persönlicher Beratung. Vielleicht sollte ich dort wieder öfter einkaufen.\n\nA: Viele kleine Geschäfte bieten heute auch online etwas an. Man kann zum Beispiel ein Buch im Internet bei der lokalen Buchhandlung bestellen und es am nächsten Tag abholen.\n\nB: Das ist eine gute Verbindung. So kombiniert man die Bequemlichkeit des Internets mit der Beratung vor Ort. Die Geschäfte müssen sich eben anpassen.\n\nA: Ja, und die Städte könnten helfen, zum Beispiel mit niedrigeren Gebühren oder gemeinsamer Werbung. Und die Innenstädte müssen attraktiver werden, mit Cafés und Veranstaltungen.\n\nB: Einverstanden. Also unser Fazit: Der Onlinehandel ist praktisch, aber er hat auch Nachteile für die Umwelt und die Städte. Kleine Geschäfte haben eine Chance, wenn sie online und offline verbinden und wir als Kunden sie bewusst unterstützen.\n\nA: Genau, am Ende entscheiden wir mit unserem Einkaufsverhalten.",
  },
  {
    title: "Mehrsprachige Erziehung / „Mommy, my knee tut weh!“",
    body: "Spanisches Au-Pair-Mädchen, mehrsprachige Kita und abends Kinderlieder auf Englisch. Psychologen und Erzieher warnen vor zu viel Ehrgeiz: Sprachstress kann später zu Lernproblemen führen. Eltern glauben, dass Fremdsprachenkenntnisse die Basis einer Karriere sind. Aus entwicklungspsychologischer Sicht bringt die Mehrsprachigkeit im Kindesalter tatsächlich einige Vorteile mit sich: „Multilingual erzogene Kinder lernen später auch andere Fremdsprachen leichter“, sagt Nicola Küpelikilinc, Psychologin und Fachreferentin für Sprachförderung der Stadt Hanau. Die gebürtige Britin Küpelikilinc hat ihre eigenen Kinder dreisprachig erzogen. Sie ist sich sicher: „Die mehrsprachige Erziehung funktioniert nur, wenn das Kind eine emotionale Bindung zu der Sprache aufbauen kann.“ Die Expertin ist daher skeptisch, wenn Eltern ihre Kinder aus rein intellektuellen Gründen mehrsprachig erziehen möchten. „Schulische Erfolge sollten nicht der Hauptgrund für die Multilingualität sein. Es ist wichtiger, dass die Sprache für das Kind emotional und sozial relevant ist.“ So könnten die Herkunft der Eltern, eine Tante in Frankreich oder eine fremdsprachige Erzieherin eine Basis bilden, durch die Kinder den Bezug zu der Fremdsprache finden. Man kann mit der mehrsprachigen Erziehung auch erst im Kindergartenalter beginnen. „Das Zeitfenster, in dem ein Kind eine Sprache noch durch bilinguale Erziehung erlernen kann, ist nicht genau festgelegt. Aber ungefähr bis zum zehnten Lebensjahr stehen die Chancen sehr gut“, sagt die Psychologin. Es sei auch denkbar, dass beispielsweise die spanische Mutter mit ihrem Kind zu Hause immer nur Spanisch spreche, unterwegs aber auf Deutsch umspringe. Eine Sprachverwirrung durch die Multilingualität oder gar eine Verzögerung in der Entwicklung des Kindes müssen Eltern nicht befürchten, sagt Küpelikilinc. Bedenklich sei allerdings, wenn das Kind unter Druck gesetzt werde. „Zu hohe Ansprüche der Eltern führen zu einem regelrechten Lernstress beim Kind. Dann kann es sein, dass diese negative Erfahrung mit Fremdsprachen später zu Lernproblemen führt“, warnt die Expertin. Es sei daher besonders wichtig, das Kind durch die Mehrsprachigkeit zu begleiten und es bei Anzeichen von Überforderung zu entlasten.",
    modelAnswer: "A: Die Expertin im Text sagt, mehrsprachige Erziehung funktioniert nur, wenn das Kind eine emotionale Bindung zu der Sprache hat. Was bedeutet das deiner Meinung nach?\n\nB: Ich verstehe das so: Ein Kind lernt eine Sprache gut, wenn es sie mit Menschen verbindet, die es liebt, zum Beispiel mit der Mutter, dem Vater oder den Großeltern. Eine Sprache nur aus einer App zu lernen, ist etwas anderes.\n\nA: Das leuchtet mir ein. Die Überschrift „Mommy, my knee tut weh!“ zeigt ja, wie Kinder die Sprachen mischen. Ich finde das eigentlich süß, aber manche Eltern machen sich Sorgen.\n\nB: Das Mischen ist meiner Erfahrung nach ganz normal. Meine Nichte macht das auch. Mit sechs Jahren hat sie aber schon gut gewusst, mit wem sie welche Sprache spricht.\n\nA: Interessant. Kritisch sieht die Expertin Eltern, die nur wegen der späteren Karriere mehrere Sprachen fördern. Kannst du das nachvollziehen?\n\nB: Ja. Wenn Eltern selbst kein Englisch sprechen, aber ein englisches Au-pair einstellen, nur damit das Kind später bessere Chancen hat, fehlt diese emotionale Verbindung. Dann kann es für das Kind Stress werden.\n\nA: Andererseits lernen manche Kinder durch ein Au-pair, das sie sehr mögen, eine Sprache wirklich gut. Die Bindung kann ja auch zu einer anderen Person entstehen.\n\nB: Das stimmt, das hatte ich nicht bedacht. Es kommt also weniger darauf an, wer die Sprache spricht, sondern wie die Beziehung ist und ob das Kind Spaß daran hat.\n\nA: Genau. Ich finde außerdem wichtig, dass die Eltern geduldig sind. Mehrsprachige Kinder fangen manchmal etwas später an zu sprechen, holen das aber schnell auf.\n\nB: Ja, Druck schadet nur. Also unser Fazit: Mehrsprachigkeit gelingt am besten durch echte Beziehungen und Freude an der Sprache, nicht durch Ehrgeiz und volle Terminpläne.\n\nA: Genau so sehe ich das auch.",
  },
  {
    title: "Ein Kind, mehrere Sprachen / Mehrsprachigkeit als Chance oder als Risiko?",
    body: "Ob in der ersten Grundschulklasse oder schon im Kindergarten: Für viele Eltern kann der Fremdsprachenunterricht für ihr Kind nicht früh genug beginnen. Und tatsächlich deuten viele Studien darauf hin, dass es vorteilhaft sein kann, wenn Kinder früh mit einer zweiten Sprache in Berührung kommen. Das Motto „je früher, desto besser“ gilt allerdings nicht immer, mahnen Experten. Vor 50 Jahren dachten Sprach- und Bildungsforscher, der Mensch sei ein einsprachiges Wesen. Die Sprache würde angeblich leiden, aber auch die Sitte, wenn ein Kind mehrere Sprachen gleichzeitig lernt. Inzwischen sehen das Experten anders. „Die Annahme, Zweisprachigkeit sei schädlich, ist Unsinn“, sagt Frank König, Professor für Allgemeine Didaktik an der Universität Marburg. Kinder können problemlos zwei Sprachen erlernen und mitunter sogar beeindruckende Kompetenzen entwickeln. Das Fazit aktueller Forschungsbefunde: In den Tests schneiden diese Kinder besser ab als Gleichaltrige. Schaden verursacht der doppelte Input in aller Regel nicht. Der frühe Kontakt mit zwei Sprachen könne die Gedächtnisleistung positiv beeinflussen. Das gilt bereits für Kleinkinder ab einem Alter von neun Monaten, wenn die Sprache noch gar nicht aktiv gesprochen wird. Zweisprachige Kinder können Informationen schneller verarbeiten und sie machen weniger Fehler, denn sie können zwischen unterschiedlichen Sprachsystemen hin- und herschalten. Bilinguale Kinder sind auch oft kreativer und sie können zwischen den einzelnen Kulturen hin- und herspringen. Allerdings eignen sich nicht alle Kinder gleichermaßen für Mehrsprachigkeit. „Die Kinder müssen in ihrer Muttersprache ihrem Alter entsprechend gefestigt sein, sonst besteht die Gefahr, dass das Kind am Ende weder die eine noch die andere Sprache ordentlich sprechen kann“, so Bernd Schröter von der Freien Universität Berlin. Der Marburger Sprachenforscher Maximilian Maurer warnt trotz der vielen positiven Forschungsbefunde davor, bilinguale Konzepte wie im Saarland flächendeckend in deutschen Kindergärten einzusetzen. Der Spruch „je früher, desto besser“ sei sowieso überholt, denn zum Sprachenlernen ist es nie zu spät.",
    modelAnswer: "A: Der Text sagt, dass viele Eltern ihre Kinder möglichst früh eine Fremdsprache lernen lassen wollen, schon im Kindergarten. Das Motto „je früher, desto besser“ gilt aber laut Experten nicht immer. Was denkst du?\n\nB: Ich finde es grundsätzlich gut, wenn Kinder früh mit einer anderen Sprache in Kontakt kommen. Kleine Kinder lernen spielerisch und haben keine Angst, Fehler zu machen.\n\nA: Das stimmt. Interessant finde ich, dass man vor fünfzig Jahren glaubte, Zweisprachigkeit sei schädlich. Heute sagt ein Professor im Text, diese Annahme sei Unsinn.\n\nB: Ja, die Forschung hat sich stark verändert. Trotzdem frage ich mich, warum die Experten vor zu frühem Unterricht warnen.\n\nA: Ich vermute, es kommt auf die Art des Unterrichts an. Wenn Kinder im Kindergarten auf Englisch singen und spielen, ist das etwas ganz anderes als Grammatikunterricht in der ersten Klasse.\n\nB: Das ergibt Sinn. Und wenn ein Kind die erste Sprache noch nicht sicher beherrscht, zum Beispiel weil zu Hause eine andere Sprache gesprochen wird, sollte man es nicht mit einer dritten Sprache überfordern.\n\nA: Genau. In meiner Heimat beginnt der Englischunterricht erst in der fünften Klasse, und trotzdem sprechen viele später gut Englisch. Der Zeitpunkt allein entscheidet also nicht.\n\nB: Ja, wichtiger sind wahrscheinlich gute Lehrer und genug Kontakt mit der Sprache, zum Beispiel durch Filme oder Reisen.\n\nA: Und die Motivation. Ein Kind, das eine Sprache mag, lernt viel schneller als ein Kind, das dazu gezwungen wird.\n\nB: Da stimme ich dir zu. Also unser Fazit: Ein früher Kontakt mit Fremdsprachen kann eine Chance sein, wenn er spielerisch ist und das Kind nicht überfordert. Der frühe Beginn allein garantiert aber keinen Erfolg.\n\nA: Genau, Qualität und Freude sind wichtiger als das Alter.",
  },
  {
    title: "Elektroautos auf dem Vormarsch / Die grüne Alternative auf Deutschlands Straßen",
    body: "„Der Umweltschutz geht uns alle an“ – so formulierte es Friedrich Mauser auf der letzten Klimakonferenz in Tokio. Besonders wichtig sei es, den Ausstoß an CO2 zu verringern, denn nur dadurch ließe sich der weitere Anstieg der weltweiten Temperatur vermeiden. Autos belasten die Umwelt nicht nur durch klimaschädliche Treibhausgase und durch Feinstaub, sondern auch durch den Verbrauch von Rohstoffen wie Öl. Elektroautos verbrauchen kein Öl, stoßen kein CO2 aus und gelten deshalb als besonders umweltfreundlich. Deshalb möchte die deutsche Bundesregierung den Verkauf von Elektroautos mit einer Prämie von bis zu 4.000 € finanziell fördern. Momentan fahren in Deutschland 43,8 Millionen Autos, von denen lediglich 83.000 einen reinen Elektromotor haben. Das entspricht einem Anteil von 0,2 % auf Deutschlands Straßen. Von einer echten Elektro-Mobilität kann deshalb noch keine Rede sein. Während klassische Autos mit Verbrennungsmotor die Tankstelle aufsuchen müssen, stehen Besitzer von Elektroautos vor dem Problem, eine geeignete Ladestation zu finden. Einige Firmen besitzen diese schon und auch auf einigen öffentlichen Plätzen sind sie zu finden. Natürlich ließe sich eine Ladestation auch daheim einbauen, doch hier ist mit Kosten von bis zu 2.000 € zu rechnen. Außerdem sollten künftige Besitzer von E-Autos daran denken, dass das Aufladen des Autos Strom und damit Geld kostet. Elektroautos haben den Nachteil, dass sie nur kürzere Strecken fahren können, bevor sie an die Steckdose müssen, weshalb sie sich vor allem als Stadtautos lohnen würden. Die Luft in den Innenstädten wäre dann deutlich sauberer. Andererseits wird kritisiert, dass der Strom aus der Steckdose von Kernkraftwerken oder Kohlekraftwerken kommt, die nicht umweltfreundlich sind. Der Ausbau der erneuerbaren Energien müsste deutlich schneller vorangehen und der hohe Anschaffungspreis von mehr als 30.000 € für ein Elektroauto müsste deutlich sinken. Umweltverbände fordern deshalb zusätzlich, in den öffentlichen Nahverkehr zu investieren. Das wäre dann neben den Elektroautos eine weitere grüne Alternative.",
    modelAnswer: "A: In diesem Text geht es wieder um Elektroautos, diesmal vor allem um die Umwelt und um eine Kaufprämie vom Staat. Trotzdem gab es damals laut Text nur 0,2 Prozent Elektroautos in Deutschland. Hältst du eine Prämie für sinnvoll?\n\nB: Grundsätzlich ja. Elektroautos sind teuer, und eine Prämie macht sie für mehr Menschen bezahlbar. Ohne finanzielle Hilfe kaufen viele lieber ein günstiges Auto mit Benzinmotor.\n\nA: Das stimmt. Aber ich frage mich, wer von der Prämie profitiert. Meistens kaufen Menschen mit gutem Einkommen ein neues Auto. Bezahlt wird die Prämie aber von allen Steuerzahlern.\n\nB: Das ist ein berechtigter Kritikpunkt. Vielleicht wäre es gerechter, das Geld in Busse und Bahnen zu investieren. Davon profitieren auch Menschen ohne Auto.\n\nA: Genau das denke ich auch. Der Text betont, dass Elektroautos kein CO2 ausstoßen. Aber die Produktion der Batterien braucht viel Energie und Rohstoffe. Ganz so grün sind sie also nicht.\n\nB: Stimmt, man muss die ganze Lebenszeit des Autos betrachten. Trotzdem sind sie in der Stadt besser für die Luft, weil sie keine Abgase produzieren.\n\nA: Das gebe ich zu. Ich glaube, das größte Problem ist aber nicht die Art des Motors, sondern die Menge der Autos. Wenn wir alle Benzinautos durch Elektroautos ersetzen, haben wir immer noch Staus und zu wenig Parkplätze.\n\nB: Ein wichtiger Gedanke. Vielleicht ist Carsharing eine gute Ergänzung: Man nutzt ein Auto nur, wenn man es wirklich braucht.\n\nA: Ja, und mehr Fahrradwege. In meiner Stadt fahren viel mehr Menschen Rad, seit es sichere Radwege gibt.\n\nB: Also unser Fazit: Elektroautos sind ein Schritt in die richtige Richtung, aber eine Prämie allein reicht nicht. Wichtiger ist eine Mischung aus besserem Nahverkehr, Carsharing, Radwegen und sauberen Autos.\n\nA: Genau. Umweltschutz im Verkehr bedeutet nicht nur andere Autos, sondern auch weniger Autos.",
  },
  {
    title: "Immer online – Studie zum Medienverhalten von Kindern und Jugendlichen",
    body: "Die Hälfte der Jugendlichen in Deutschland ist nach Ansicht der Eltern zu viel online. Das geht aus einer Umfrage der Techniker Krankenkasse (TK) hervor. Dabei wurden 1.000 Eltern zum Mediennutzungsverhalten ihrer 12- bis 17-jährigen Kinder befragt. Die Studie ist Teil einer neuen Kampagne der TK zur Medienkompetenz. Dr. Jens Baas, Vorstandsvorsitzender der TK: „Digitale Medien nehmen einen großen Raum im Alltag der Jugendlichen ein. 80 Prozent besitzen ein eigenes Smartphone. Sie chatten mit Freunden, spielen online, recherchieren für die Schule. Das ist auch gut so. Wir möchten aber eine Diskussion dazu anstoßen, wie Kinder und Jugendliche zu einem gesunden Umgang mit digitalen Medien kommen.“ Laut der TK-Studie kontrollieren nur drei von zehn Elternteilen, wo ihre Kinder im Internet unterwegs sind. 40 Prozent der Eltern geben keine Limits vor, wie viel ihre Kinder online sind. „Wenn wir über Gesundheitsförderung sprechen, geht es um Ernährung, Bewegung und Stressbewältigung“, so TK-Chef Baas. „Ich denke, dass wir diesen Begriff in der digitalen Gesellschaft um das Thema Medienkompetenz erweitern müssen. Die starke Mediennutzung hat nämlich Auswirkungen auf die mentale Gesundheit von Jugendlichen. Viele Jugendliche haben Chatgruppen in Klassenstärke, so dass sie es am Tag schnell auf über 500 Nachrichten bringen.“ Heiko Schulz, Psychologe bei der TK, sieht die Folgen ungesunden Medienkonsums durch die Studie bestätigt. „Die Umfragedaten zeigen, dass Kinder, die laut ihrer Eltern deutlich zu viel online sind, auch stärker von gesundheitlichen Belastungen betroffen sind. Der Anteil der Jugendlichen, die unter Stress, Konzentrations- und Schlafstörungen leiden, ist bei den Extremsurfern deutlich höher.“ Die Studie zeigt zudem, dass die Jugendlichen mit auffälligem Netzverhalten auch häufiger von körperlichen Beschwerden betroffen sind. Fast ein Fünftel von ihnen leidet an Rückenschmerzen, bei den anderen Jugendlichen ist es nur jeder Zehnte.",
    modelAnswer: "A: Laut der Studie im Text findet die Hälfte der Eltern, dass ihre Kinder zu viel online sind. Gleichzeitig kontrollieren nur drei von zehn Eltern, was ihre Kinder im Internet machen. Ist das nicht ein Widerspruch?\n\nB: Ja, irgendwie schon. Ich glaube, viele Eltern wissen einfach nicht, wie sie das kontrollieren sollen. Die Kinder kennen sich mit der Technik oft besser aus als die Eltern.\n\nA: Das stimmt. Außerdem gibt es Streit, wenn man das Handy wegnimmt. Viele Eltern vermeiden diesen Konflikt lieber. Bei uns zu Hause gibt es fast jeden Abend Diskussionen darüber.\n\nB: Das kenne ich von meinen Nachbarn. Ich finde aber, dass Eltern Regeln setzen müssen, auch wenn es unbequem ist. Zum Beispiel kein Handy beim Essen und eine feste Uhrzeit, ab der das Handy aus ist.\n\nA: Einverstanden. Wichtig ist aber auch, dass die Regeln gemeinsam besprochen werden. Wenn Jugendliche mitentscheiden dürfen, halten sie sich eher daran.\n\nB: Gute Idee. Der Text zeigt ja auch, dass das Internet viele positive Seiten hat: Die Jugendlichen chatten mit Freunden und recherchieren für die Schule. Es geht also nicht um ein Verbot.\n\nA: Genau, es geht um einen gesunden Umgang. Und hier sind die Eltern Vorbilder. Wenn die Eltern selbst ständig aufs Handy schauen, wirken die Regeln nicht glaubwürdig.\n\nB: Das ist leider oft so, mich eingeschlossen. Was mir noch wichtig ist: Die Schulen sollten Medienkompetenz unterrichten, damit Jugendliche Gefahren wie Cybermobbing oder Fake News erkennen.\n\nA: Da stimme ich zu. Und es gibt Apps, mit denen man die Bildschirmzeit sehen kann. Manche Jugendliche sind selbst überrascht, wie viele Stunden sie online sind.\n\nB: Das kann ein guter Anstoß sein. Also unser Fazit: Ein Verbot ist keine Lösung, aber Eltern sollten gemeinsam mit den Kindern klare Regeln festlegen, selbst Vorbild sein und die Schulen sollten Medienkompetenz fördern.\n\nA: Genau, dann lernen Jugendliche, das Internet sinnvoll zu nutzen.",
  },
  {
    title: "Landleben versus Stadtleben – Idylle oder Trubel?",
    body: "Hektischer Großstadt-Trubel oder die Landlust mit ihrer einsamen Idylle? Eine Grundsatzfrage, die das Leben eines Menschen beträchtlich beeinflussen kann. Zum einen durch den Wohlstand und zum anderen durch die bisher erlangte Freiheit haben immer mehr Menschen die Möglichkeit, selbst zu entscheiden, ob sie in der Großstadt oder auf dem Land leben möchten. Der langjährige Trend zeigt eine Zunahme von Stadtbewohnern, die Menschen siedeln sich immer öfter in immer größeren Städten an. Das ist vor allem auch deshalb so, weil es in größeren Städten mehr Arbeitsplätze gibt. Zuerst tendiert der Mensch dabei zum Grundbedürfnis eines sicheren Einkommens, um sein und das Leben seiner Familie zu sichern. Das Landleben: Mittlerweile kann man allerdings auch schon wieder einen kleinen Gegentrend beobachten, der auch als Stadtflucht bezeichnet wird. Ausgepowerte Karrieremenschen wie auch „Öko-Bürger“ und sogar „alternative Jugendsubkulturen“ sehnen sich nach frischer Luft, nach friedlicher Ruhe und nach intensiverem Kontakt zu Mutter Erde samt ihrem holzigen Duft. Die ersten Anzeichen dafür gab es durch die Entdeckung des „sanften Erholungstourismus“. In nahezu allen ländlichen Gebieten bekommt man mittlerweile Urlaub auf dem Bauernhof angeboten. Inzwischen hört man auch immer öfter von Grundstückskäufen von Großstädtern im ländlichen Raum. Das Großstadtleben: Die große Stadt hingegen hat auf den ersten Blick sehr viel zu bieten. Einkaufen, Gastronomie sowie Entertainment – 24 Stunden am Tag, sieben Tage die Woche. Richtige Großstädte schlafen nicht. Die City ist wie ein Riesenkarussell, das sich rund um die Uhr dreht. Sie kann der Ort für die verschiedensten Erlebnisse und Erfahrungen sein. Aufgrund zahlreicher Möglichkeiten kann man hier minütlich neue Menschen kennenlernen. Für die spezifischsten Vorlieben gibt es im Stadtleben soziale Netzwerke, denen man sich anschließen kann. Etwa Lust, um Mitternacht noch schnell eine Pizza zu bestellen? Kein Problem! Oder man geht noch mal kurz raus und holt sich eine Bratwurst, einen Kebap oder ein leckeres Asia-to-go-Menü um die Ecke. Das Leben am Puls der Zeit hat allerdings auch seine Schattenseiten: Reizüberflutung, Hektik und Stress sind nur einige der Schlagwörter, die die Sorgen von Großstadtbewohnern zum Ausdruck bringen sollen. Über soziale Kälte und düstere öffentliche Verkehrsmittel wird ebenso gerne genörgelt.",
    modelAnswer: "A: Der Text beschreibt, dass immer mehr Menschen in große Städte ziehen, weil es dort mehr Arbeit gibt. Gleichzeitig gibt es einen Gegentrend: Manche flüchten aus der Stadt aufs Land. Welche Gründe hat diese „Stadtflucht“ deiner Meinung nach?\n\nB: Ich glaube, viele Menschen sind von der Großstadt erschöpft: Lärm, Stress, volle Busse und hohe Mieten. Auf dem Land suchen sie Ruhe und Natur.\n\nA: Ja, und seit man öfter von zu Hause arbeiten kann, ist das auch einfacher geworden. Ein Kollege von mir ist aufs Land gezogen und fährt nur noch zweimal pro Woche ins Büro.\n\nB: Das ist ein wichtiger Punkt, den der Text noch nicht so stark erwähnt. Homeoffice verändert die Frage, wo man wohnen möchte. Allerdings kann nicht jeder von zu Hause arbeiten, zum Beispiel Krankenpfleger oder Verkäuferinnen.\n\nA: Stimmt. Und das Leben auf dem Land hat auch Nachteile: wenige Ärzte, schlechte Busverbindungen und manchmal langsames Internet. Ohne Auto ist es schwierig.\n\nB: Genau. Ich bin auf dem Dorf aufgewachsen. Als Jugendlicher fand ich es langweilig, weil es kaum Angebote gab. Heute als Erwachsener würde ich die Ruhe vielleicht mehr schätzen.\n\nA: Interessant, wie sich die Bedürfnisse im Laufe des Lebens ändern. Viele junge Leute wollen in die Stadt, Familien eher aufs Land und ältere Menschen manchmal wieder zurück in die Stadt, wegen der Ärzte.\n\nB: Das ist eine gute Beobachtung. Was müsste passieren, damit das Land attraktiver wird?\n\nA: Ich denke, schnelles Internet, bessere Busverbindungen und Arztpraxen sind entscheidend. Und Gemeinschaftsräume, in denen man arbeiten kann, sogenannte Coworking-Spaces.\n\nB: Ja. Also unser Fazit: Ob Stadt oder Land besser ist, hängt von der Lebensphase und vom Beruf ab. Damit das Land eine echte Alternative wird, braucht es aber gute Infrastruktur.\n\nA: Genau, und jeder sollte die Wahl haben.",
  },
  {
    title: "Fast Food – schnelle Alternative oder gesundheitliches Risiko?",
    body: "Fast Food und der „American Way of Life“ sind in den Vorstellungen vieler Menschen eng miteinander verknüpft. Dabei gab es erste Vorläufer des modernen Schnellrestaurants bereits vor 2000 Jahren. Damals konnte man warmes Essen zum schnellen Verzehr an vielen Straßenecken kaufen. Ende der 1940er Jahre entwickelten Richard und Maurice McDonald diese Idee in Kalifornien (USA) weiter und in den nächsten Jahrzehnten konnte man fast überall auf der Welt seinen Burger essen. Heute gibt es aber nicht nur Fast-Food-Ketten wie McDonald's. Fast jede landestypische Küche entwickelte Fast-Food-Rezepte, und so entstanden Döner Kebap, Currywurst, Pizza oder Frühlingsrollen. Für jeden Geschmack ist etwas dabei. Selbst in fremden Ländern weiß der Kunde immer genau, was er für sein Geld bekommt, wenn er einen Burger oder einen Döner bestellt. Man ist mit dem Geschmack vertraut und kann schnell etwas essen. Mit der wachsenden Popularität von Fast Food aber häufte sich die Kritik. Plötzlich hieß es, es mache dick und sei ungesund. Tatsächlich ist es fast unmöglich, sich mit Fast Food gesund zu ernähren, denn neben ungesunden Inhaltsstoffen enthält es zu viel Fett und zu wenig Ballaststoffe. Die im Fast Food enthaltenen Kalorien entsprechen dem Anteil einer vollwertigen Mahlzeit, werden jedoch oft gegen den kleinen Hunger eingenommen. Andererseits spricht nichts dagegen, sich manchmal mit Fast Food zu versorgen, wenn man auf einen gesunden Lebensstil achtet und Sport treibt. Wer jedoch Stammgast in einem Fast-Food-Laden ist, der setzt sich einer gesundheitlichen Gefahr aus. Im Jahr 2004 sorgte der Dokumentarfilm „Super Size Me“ für Aufsehen, in dem der Amerikaner Morgan Spurlock sich ausschließlich von Fast-Food-Produkten ernährte. Das Ergebnis war erschreckend. Bereits nach wenigen Tagen litt er unter Kopfweh, Herzschmerzen und Müdigkeit. Außerdem nahm er am Ende des 30-tägigen Versuchs insgesamt 11,1 Kilogramm zu. Wissenschaftliche Studien belegen zudem ein erhöhtes Risiko für Herz-Kreislauf-Erkrankungen. Doch nach wie vor ist Fast Food überall sehr beliebt.",
    modelAnswer: "A: Der Text erzählt die Geschichte des Fast Foods: Schon vor 2000 Jahren gab es warmes Essen an Straßenecken, und heute hat fast jede Küche ihr eigenes Fast Food, zum Beispiel Döner, Currywurst oder Frühlingsrollen. Isst du gern Fast Food?\n\nB: Ab und zu ja, besonders einen Döner. Ich finde es interessant, dass Fast Food keine moderne Erfindung ist. Menschen hatten schon immer wenig Zeit zum Essen.\n\nA: Genau. Der Text nennt auch einen Vorteil: Man weiß überall auf der Welt, was man bekommt. Wenn ich im Ausland bin und mich nicht auskenne, ist das manchmal beruhigend.\n\nB: Das verstehe ich, aber auf Reisen probiere ich lieber das typische Essen vom Straßenstand. Das ist ja auch eine Art Fast Food, aber es gehört zur Kultur des Landes.\n\nA: Das ist ein schöner Gedanke. Fast Food ist also nicht automatisch schlecht. Ein frisch gemachter Döner mit viel Salat ist vielleicht gesünder als manches Fertiggericht.\n\nB: Stimmt. Problematisch wird es bei sehr fettigen und zuckerhaltigen Produkten, vor allem wenn man sie jeden Tag isst. Und bei großen Ketten auch wegen der Umwelt, Stichwort Verpackungsmüll.\n\nA: Ja, die vielen Einwegverpackungen stören mich auch. Inzwischen kann man in manchen Restaurants eigene Behälter mitbringen. Das finde ich eine gute Entwicklung.\n\nB: Gut. Und ich sehe noch einen anderen Aspekt: Durch die großen Ketten sehen viele Innenstädte überall auf der Welt gleich aus. Kleine, traditionelle Imbisse verschwinden.\n\nA: Das ist schade. Ich gehe lieber zum kleinen Imbiss um die Ecke, da kennt man den Besitzer, und das Essen ist oft frischer.\n\nB: Ich auch. Also unser Fazit: Fast Food an sich ist nicht schlecht und hat eine lange Tradition. Entscheidend sind die Qualität, die Menge und wie viel Müll dabei entsteht.\n\nA: Genau, und ab und zu darf man sich ruhig etwas gönnen.",
  },
  {
    title: "Schuluniform – eine gute Alternative?",
    body: "In England werden überall an den Schulen Schuluniformen getragen. Für die Jungs besteht sie aus einem Hemd, einem Blazer und einer Krawatte. Für die Mädchen aus einer weißen Bluse, einem Rock und teilweise einer Krawatte. Auch in anderen Ländern wie Indien, Australien und Südafrika werden Schuluniformen getragen. In den USA gibt es nur noch einen „Dresscode“, eine Kleiderordnung, die den Schülern gewisse Regeln aufzeigt, wie zum Beispiel die Rocklänge oder das Tragen von Mützen. Seit vielen Jahren wird diskutiert, die Schuluniform auch an deutschen Schulen einzuführen. Doch bei uns spalten sich die Meinungen dazu. Viele Schüler wären nur dazu bereit, eine Uniform zu tragen, wenn sie modischen Ansprüchen entspräche und noch dazu modern und farbenfroh aussähe. Ein Vorteil einer Schuluniform ist, dass sie das Wir-Gefühl und den Zusammenhalt der Schüler stärken soll. Außerdem würde es dadurch keinen Neid geben. Sie hilft auch den Kindern, die aus finanziell schwächeren Familien kommen, da diese dadurch nicht gleich als solche erkannt werden. So würde es weniger Mobbing geben. „Ich fände es okay, wenn es Schuluniformen gäbe, weil man sich keine Gedanken darüber machen müsste, was man am anderen Tag anzieht“, sagte Paulina Klöffer aus dem Kepler-Gymnasium zu den Vorteilen. Nachteile jedoch sind, dass es kein Selbstbestimmungsrecht mehr gäbe. Erwachsene haben oft einen anderen Geschmack als Kinder oder Jugendliche, und die Schüler befürchten, dass es einheitliche und langweilige Schuluniformen geben würde. „Ich fände Schuluniformen nicht gut, da alle gleich aussehen würden und kein Platz mehr für die Individualisten bliebe. Wenn ich mich umsehe, sehe ich viele Kleidungsstile. Das alles wäre mit einer Schuluniform nicht möglich. Außerdem sieht das auf Dauer doch langweilig aus!“, sagt Benedict Maisano, ebenfalls aus dem Kepler-Gymnasium. Die Diskussion zu diesem Thema wird deshalb noch lange anhalten.",
    modelAnswer: "A: Der Text vergleicht Schuluniformen in verschiedenen Ländern: In England tragen Schüler Hemd, Blazer und Krawatte, in den USA gibt es nur eine Kleiderordnung. In Deutschland wird darüber diskutiert. Welches Modell findest du am besten?\n\nB: Ich finde das amerikanische Modell mit der Kleiderordnung am sinnvollsten. Es gibt ein paar Regeln, zum Beispiel keine zu kurzen Röcke oder keine Mützen im Unterricht, aber die Schüler können trotzdem ihren eigenen Stil zeigen.\n\nA: Das ist ein guter Mittelweg. Eine englische Uniform mit Krawatte fände ich für Kinder ziemlich unbequem, besonders im Sommer.\n\nB: Genau. Interessant finde ich die Aussage im Text, dass viele Schüler nur dann eine Uniform tragen würden, wenn sie modisch und farbenfroh wäre. Das zeigt, wie wichtig Kleidung für Jugendliche ist.\n\nA: Ja, und das kann man ernst nehmen. Warum sollten die Schüler die Uniform nicht selbst entwerfen? In einem Kunstprojekt könnten sie verschiedene Entwürfe machen und dann abstimmen.\n\nB: Das ist eine kreative Idee. Dann identifizieren sie sich viel mehr damit. Ich frage mich nur, wer die Kleidung bezahlt. Für Familien mit mehreren Kindern kann das teuer werden.\n\nA: Vielleicht könnte die Schule gebrauchte Uniformen günstig weiterverkaufen, wenn die Kinder herausgewachsen sind. So machen es viele Schulen in England.\n\nB: Gute Lösung, das ist auch nachhaltig. Der Text nennt als Vorteil das Wir-Gefühl. Bei Sportvereinen sieht man ja, dass gleiche Trikots tatsächlich verbinden.\n\nA: Das stimmt. Trotzdem glaube ich nicht, dass Kleidung allein den Zusammenhalt in einer Klasse schafft. Dafür braucht es gemeinsame Erlebnisse und ein gutes Klassenklima.\n\nB: Da bin ich ganz deiner Meinung. Also unser Fazit: Wenn überhaupt, dann eher eine lockere Kleiderordnung oder eine Schulkleidung, die die Schüler selbst mitgestalten, günstig und bequem ist.\n\nA: Genau, und die wichtigsten Dinge für eine gute Klassengemeinschaft sind trotzdem andere.",
  },
  {
    title: "Schönes langes Leben / Über die Manipulierbarkeit des Alterns",
    body: "Unter dem Begriff „alt“ versteht man längst nicht mehr die Zeitspanne ab dem sechzigsten Lebensjahr, sondern den Lebensabschnitt ab 80 Jahren. Einige der Faktoren für ein längeres Leben sind recht gut bekannt: Sie haben vor allem mit einer verbesserten Medizin und deren Technik sowie mit Hygiene zu tun. So werden die Menschen immer älter, die Zahl der Hundertjährigen immer größer. Die moderne Forschung kann tatsächlich viel: Bei Mäusen gelang es den Forschern, die Lebensspanne um ein Drittel und mehr zu verlängern. Diese im Labor gezüchteten „Methusalem-Mäuse“ können allerdings nur in einer extrem künstlichen Umwelt am Leben und gesund erhalten werden. Auch wenn Mäuse und Menschen viele Gene gemeinsam haben, sind diese Ergebnisse nicht übertragbar. Oder noch nicht? Manche Menschen träumen davon, 150 Jahre alt zu werden, für andere ist es eine Horrorvorstellung. Mit zunehmendem Alter fürchten sie die Gebrechlichkeit des Körpers. An die dritten Zähne haben wir uns gewöhnt, ebenso an das Hörgerät und an die Lesebrille. Das künstliche Hüftgelenk aus Titan sieht man nicht und spürt man kaum; das fremde Herz schlägt im Verborgenen. Die Medizin wird in der Zukunft sicher weitere Fortschritte machen und altersbedingte Krankheiten reduzieren. Für viele Körperteile wie etwa das Hüftgelenk, Arme und Beine gibt es heute schon erstaunlich guten Ersatz und auch Organtransplantationen werden immer häufiger durchgeführt. Dem chronischen Mangel an Herzen, Lebern oder Nieren wird die Gentechnik vielleicht bald ein Ende bereiten können. Doch ist das wirklich erstrebenswert? Abgesehen von immensen Kosten, die durch eine solche „Gesundheitsversorgung“ entstehen, ist die Vorstellung, aus vielen Ersatzteilen zu bestehen, doch noch ziemlich befremdlich. Und es betrifft ja nicht nur die Organe oder Gelenke im Körper, man will ja auch noch jung aussehen. Also braucht man die tadellose Babyhaut, gewonnen aus Eigenzellen, Haarimplantate, um die schüttere Pracht wieder voll zu machen usw. Wo ist da dann ein Ende? Vielleicht sollte man deshalb das Altern doch lieber der Natur überlassen und nicht der Medizin.",
    modelAnswer: "A: Der Text beschäftigt sich damit, dass Menschen immer älter werden, und mit der Frage, ob man das Altern künstlich verlangsamen kann. Bei Mäusen ist es Forschern gelungen. Möchtest du gern 150 Jahre alt werden?\n\nB: Ehrlich gesagt nur, wenn ich gesund bleibe. Ein langes Leben mit Krankheiten und Schmerzen wäre für mich keine schöne Vorstellung.\n\nA: Genau das ist der Punkt. Der Text sagt, dass viele Menschen im Alter vor allem Angst vor Krankheit und Abhängigkeit haben. Es geht also nicht nur darum, wie lange man lebt, sondern wie gut.\n\nB: Ja. Meine Großmutter ist 92 und noch sehr fit. Sie sagt immer, das Geheimnis sei Bewegung, gute Freunde und dass sie jeden Tag etwas Neues lernt.\n\nA: Das finde ich toll. Solche Faktoren kann jeder beeinflussen, ohne Hightech-Medizin. Die Forschung an Mäusen kann man laut Text ja auch nicht einfach auf Menschen übertragen.\n\nB: Richtig. Und selbst wenn es irgendwann möglich wäre: Wer könnte sich eine solche Behandlung leisten? Vielleicht nur reiche Menschen. Das fände ich ungerecht.\n\nA: Das ist ein wichtiger ethischer Aspekt. Außerdem: Wenn alle viel länger leben, wie finanziert man dann die Renten, und gibt es genug Platz und Ressourcen?\n\nB: Gute Frage. Ich denke, die Gesellschaft müsste sich stark verändern, zum Beispiel müssten ältere Menschen länger arbeiten oder sich anders engagieren.\n\nA: Viele ältere Menschen möchten ja auch aktiv bleiben. Wichtig wäre, dass sie gebraucht werden und nicht einsam sind.\n\nB: Einverstanden. Also unser Fazit: Ein langes Leben ist nur dann wünschenswert, wenn man gesund und aktiv bleibt. Statt das Altern künstlich zu verlängern, sollten wir mehr dafür tun, dass alte Menschen gut leben können.\n\nA: Genau, Lebensqualität ist wichtiger als Lebensjahre.",
  },
  {
    title: "Vor der Hochzeit auf die Volkshochschule / Kurse bereiten auf Beziehung vor",
    body: "Viele junge Paare träumen von der perfekten Partnerschaft. Liebe und gegenseitige Achtung sollen nie erlöschen, bis dass der Tod das Paar in ferner Zukunft scheide. Sind solche Wünsche überhaupt realistisch? Gibt es überhaupt eine perfekte Partnerschaft oder ist das alles nur reine Glückssache? Nein, mitnichten, findet der Amerikaner Rob Scuka, der seit Längerem schon Vorbereitungskurse für Heiratswillige anbietet. Mit Leitsätzen wie „Lernen Sie, ‚wir‘ anstatt ‚ich‘ zu sagen“ und „Hören Sie dem anderen zu“ hält er seine Schülerinnen und Schüler dazu an, auf den Partner einzugehen und nicht zu viel an sich selbst zu denken. Jetzt gibt es auch in anderen Ländern, sogar in Deutschland, erste Kurse für Heiratswillige. Hierzulande sind es die Volkshochschulen, die Partnerschafts- und Beziehungsseminare anbieten, aber auch andere Institutionen wie zum Beispiel Pro Familia sind auf diesem Gebiet aktiv. Zu den Kursen kommen die verschiedensten Menschen: junge Leute, die zum ersten Mal vor den Traualtar treten wollen oder auch Geschiedene, die wieder heiraten und Fehler aus der ersten Ehe vermeiden wollen, um nicht ein zweites Mal zu scheitern. Oder es kommen Singles, die zwar im Moment keinen Partner haben, aber darauf vorbereitet sein möchten, wenn es einmal so weit ist. Der Unterricht wird mit Hilfe von Fragebögen und Rollenspielen durchgeführt. Die Antworten und die Rollenspiele werden später ausgewertet und intensiv besprochen. Manchmal kann es dabei passieren, dass der Seminarleiter einem Paar davon abrät zu heiraten, weil im Unterricht herauskommt, dass die beiden Partner unvereinbare Persönlichkeiten besitzen. „Manchmal sieht man einfach, das kann nie gut gehen mit den beiden“, sagt Scuka. Die meisten Kursteilnehmer sind begeistert: „Wenn jemand Autofahren lernt, dann lernt er Gas, Bremse und den Blinker zu bedienen. Warum soll man dann in etwas so Kompliziertes wie eine Beziehung gehen, ohne zu lernen, wie so etwas überhaupt funktioniert?“ Die Kurse finden meist an zwei bis drei Wochenenden statt und kosten zwischen 150 € und 500 €.",
    modelAnswer: "A: Im Text geht es um Kurse für Paare vor der Hochzeit. Dort lernt man zum Beispiel, „wir“ statt „ich“ zu sagen und dem Partner zuzuhören. In Deutschland bieten Volkshochschulen solche Kurse an. Würdest du so einen Kurs besuchen?\n\nB: Ehrlich gesagt hätte ich zuerst Vorbehalte. Ich denke, eine Beziehung ist etwas Persönliches. Muss man dafür wirklich einen Kurs machen?\n\nA: Das habe ich am Anfang auch gedacht. Aber wenn man darüber nachdenkt: Für fast alles im Leben bereiten wir uns vor, für den Führerschein oder den Beruf. Für die Ehe, die vielleicht das ganze Leben dauert, aber nicht.\n\nB: Das ist ein interessanter Vergleich. Und die Leitsätze im Text sind eigentlich sinnvoll. Viele Streitigkeiten entstehen, weil man nicht richtig zuhört.\n\nA: Genau. Freunde von uns haben so ein Seminar gemacht. Sie sagen, sie haben gelernt, über schwierige Themen wie Geld oder Kinderwunsch zu sprechen, bevor es zum Streit kommt.\n\nB: Das klingt hilfreich. Gerade bei solchen Themen gibt es oft unterschiedliche Erwartungen, über die man vorher nie gesprochen hat. Ich frage mich aber, ob man Liebe und Beziehung wirklich lernen kann.\n\nA: Liebe vielleicht nicht, aber Kommunikation schon. Man kann lernen, wie man Konflikte fair löst. Das ist ja keine Frage des Gefühls, sondern der Technik.\n\nB: Da hast du recht. Ein Kurs ist natürlich keine Garantie, dass die Ehe hält. Aber er kann helfen, typische Fehler zu vermeiden.\n\nA: Und wichtig ist, dass beide Partner freiwillig mitmachen. Wenn einer dazu gezwungen wird, bringt es wenig.\n\nB: Einverstanden. Also unser Fazit: Ein Vorbereitungskurs ist keine Garantie für eine glückliche Ehe, aber er kann Paaren helfen, besser miteinander zu reden und wichtige Themen rechtzeitig zu klären.\n\nA: Vielleicht würde ich ihn doch besuchen.",
  },
  {
    title: "Lieber Urlaub zu Hause",
    body: "Morgens um fünf aufstehen und zum Flughafen hasten? Stundenlang vor Check-in und Sicherheitscheckschaltern anstehen und in die genervten Gesichter anderer Flugreisender schauen? Müde und abgespannt im Urlaubshotel irgendwo in Spanien, Griechenland oder Italien ankommen, nur um festzustellen, dass das Zimmer noch nicht frei ist? Nein, danke. Ich bleibe, wo ich bin. Zu Hause kann ich morgens ausschlafen und mein Frühstück in Ruhe genießen. Mit dem Auto oder Fahrrad kann ich die Landschaft und Natur meiner Umgebung entdecken, ohne auf Gewohntes verzichten zu müssen. Und am Abend kehre ich in mein eigenes Bett zurück, nicht ohne vorher gemütlich irgendwo zu Abend gegessen zu haben. Anders in den Touristikzentren am Mittelmeer: Die Strände und Promenaden überlaufen von der alljährlichen Touristeninvasion, niemand hat Zeit, alle beeilen sich, in den zwei oder drei Wochen ihres sogenannten Urlaubs möglichst viel von ihrem Urlaubsort „mitzunehmen“. Warteschlangen vor Restaurants und Cafés, Gedränge selbst in den Kirchen und Museen, Stress pur, schlimmer noch als zur schlimmsten Arbeitszeit. Und das soll Urlaub sein? Entspannung? Und noch dazu der Ärger in den Hotels mit unsauberen Zimmern, defekten Sanitäreinrichtungen, zu hohen Preisen. Das alles erspare ich mir lieber! Wie viel gibt es zu Hause zu entdecken, wenn man sich nur dafür Zeit nimmt. Ich habe mir unlängst einen Reiseführer gekauft und gestaunt, was ich noch nicht gesehen habe an interessanten kulturellen Denkmälern in meiner Heimat. Und das alles kann ich ohne Zeitdruck besichtigen, denn was ich jetzt nicht schaffe, kann ich später einfach nachholen. So kann ich mich entspannen und Ruhe finden, bevor der Arbeitsalltag nach dem Urlaub wiederbeginnt. Nur manchmal überkommt mich so ein kleines Gefühl von Fernweh, möchte ich doch einmal ganz andere Gegenden der Welt kennenlernen. Dann fahre ich zum nächsten Flughafen und sehe mir eine halbe Stunde lang die Hektik und die ärgerlichen Gesichter dort an. Und schon weiß ich wieder: Ich bleibe lieber zu Hause.",
    modelAnswer: "A: Der Text ist ein persönlicher Kommentar: Der Autor macht lieber Urlaub zu Hause. Er möchte nicht früh zum Flughafen, nicht in überfüllten Touristenorten sein und genießt es, in seinem eigenen Bett zu schlafen. Kannst du das verstehen?\n\nB: Teilweise schon. Der Stress am Flughafen nervt mich auch. Aber für mich gehört das Reisen zum Urlaub dazu. Ich möchte andere Länder, Kulturen und Menschen kennenlernen.\n\nA: Das geht mir genauso. Trotzdem finde ich die Idee nicht schlecht. Letzten Sommer haben wir aus Geldgründen Urlaub zu Hause gemacht und viele Ausflüge in der Umgebung unternommen. Ich habe Orte entdeckt, die ich nach zehn Jahren in der Stadt noch nicht kannte.\n\nB: Das ist ein großer Vorteil. Man spart Geld, man vermeidet den Stress der Anreise, und es ist besser für die Umwelt, weil man nicht fliegt.\n\nA: Genau, der Umweltaspekt wird im Text gar nicht erwähnt, aber er ist wichtig. Ein Nachteil ist allerdings, dass man zu Hause schlecht abschalten kann. Man sieht die Wäsche, die Rechnungen, und manchmal ruft der Chef an.\n\nB: (lacht) Das stimmt. Man muss sich bewusst Urlaub nehmen und das Handy ausschalten. Sonst ist es kein Urlaub, sondern nur ein freier Tag.\n\nA: Ich finde auch den Ton des Textes etwas übertrieben. Nicht alle Urlaubsorte am Mittelmeer sind überfüllt. Wenn man außerhalb der Hauptsaison reist, ist es oft ruhig und günstig.\n\nB: Da hast du recht. Vielleicht ist die Lösung, beides zu kombinieren: einmal im Jahr eine größere Reise, vielleicht mit dem Zug statt mit dem Flugzeug, und sonst kurze Ausflüge in der Nähe.\n\nA: Das finde ich eine gute Idee. Mit dem Zug zu reisen ist auch entspannter, und man sieht unterwegs etwas von der Landschaft.\n\nB: Also unser Fazit: Urlaub zu Hause kann erholsam, günstig und umweltfreundlich sein, wenn man wirklich abschaltet. Reisen in andere Länder ist aber eine wertvolle Erfahrung, auf die wir nicht ganz verzichten möchten.\n\nA: Genau, es kommt auf die richtige Mischung an.",
  },
];

/* ---------- Phrase cards Teil 2 ---------- */
const PHRASE_CARDS = [
  {
    title: 'Meinung äußern',
    items: [
      'Meiner Meinung nach …',
      'Ich bin der Ansicht, dass …',
      'Ich finde, dass …, weil …',
      'Ich halte das für (nicht) sinnvoll, weil …',
      'Ich stehe dem Thema … gegenüber.',
    ],
  },
  {
    title: 'Zustimmen',
    items: [
      'Da stimme ich dir zu.',
      'Das sehe ich genauso.',
      'Du hast recht, das ist ein wichtiger Punkt.',
      'Das ist ein gutes Argument.',
    ],
  },
  {
    title: 'Widersprechen',
    items: [
      'Das sehe ich anders.',
      'Da bin ich anderer Meinung.',
      'Ich verstehe deinen Punkt, aber …',
      'Das stimmt zwar, aber man muss auch bedenken, dass …',
      'Im Gegenteil: …',
    ],
  },
  {
    title: 'Nachfragen',
    items: [
      'Wie meinst du das genau?',
      'Könntest du das bitte erklären?',
      'Was meinst du dazu?',
      'Wie siehst du das?',
    ],
  },
  {
    title: 'Beispiele und Gründe',
    items: [
      'Ein Beispiel dafür ist …',
      'Ein Grund dafür ist, dass …',
      'Das liegt daran, dass …',
      'Im Gegensatz dazu …',
    ],
  },
  {
    title: 'Abschluss',
    items: [
      'Zusammenfassend würde ich sagen, dass …',
      'Wir sind uns also einig, dass …',
      'Lass uns überlegen, ob es einen Kompromiss gibt.',
      'Damit bin ich am Ende meiner Meinung.',
    ],
  },
];

/* ---------- Start-Aufgaben Teil 3 (GermanJoin, 66 Aufgaben) ---------- */
const SEED_TASKS = [
  {
    title: "Stadtbesichtigung für eine Studierendengruppe planen",
    body: "Ihr Chef hat Ihnen mitgeteilt, dass Sie sich nächste Woche um eine Gruppe von Studentinnen und Studenten kümmern sollen. Die Gruppe möchte Ihre Stadt besichtigen. Planen Sie gemeinsam mit Ihrem Partner / Ihrer Partnerin ein gutes Programm.",
    modelAnswer: "A: Hallo! Du, unser Chef hat mir gesagt, dass wir uns nächste Woche um eine Gruppe von Studierenden kümmern sollen. Sie möchten unsere Stadt kennenlernen. Hast du schon eine Idee, wie wir das Programm gestalten könnten?\n\nB: Ja, davon habe ich auch gehört. Ich finde, wir sollten zuerst klären, wie viel Zeit die Gruppe hat. Weißt du, ob sie einen ganzen Tag bleiben oder nur ein paar Stunden?\n\nA: Soweit ich weiß, haben sie einen ganzen Tag Zeit, ungefähr von zehn bis siebzehn Uhr. Wie wäre es, wenn wir mit einer Führung durch die Altstadt anfangen? Dann bekommen sie gleich einen guten Überblick.\n\nB: Das ist eine gute Idee. Allerdings sind klassische Führungen für junge Leute manchmal ein bisschen langweilig. Was hältst du davon, wenn wir stattdessen eine Stadtrallye machen? Die Studierenden bilden kleine Gruppen und lösen an verschiedenen Orten Aufgaben.\n\nA: Hm, das klingt lustig. Aber ich habe ein bisschen Bedenken, dass sie dann wichtige Informationen verpassen. Vielleicht können wir beides kombinieren: am Vormittag eine kurze Führung von etwa einer Stunde und danach die Rallye.\n\nB: Einverstanden, so machen wir es. Und was ist mit dem Mittagessen? Ich würde vorschlagen, dass wir einen Tisch in einem typischen Restaurant reservieren, damit sie auch die regionale Küche probieren können.\n\nA: Grundsätzlich gern, aber wir sollten an das Budget denken. Studierende haben meistens nicht viel Geld. Die Mensa der Universität wäre eine günstigere Alternative – dort lernen sie auch gleich Studierende aus unserer Stadt kennen.\n\nB: Stimmt, daran habe ich nicht gedacht. Dann gehen wir in die Mensa. Für den Nachmittag könnten wir das Stadtmuseum besuchen. Dort gibt es gerade eine Ausstellung über die Geschichte der Stadt.\n\nA: Das passt gut, wenn das Wetter schlecht ist. Bei schönem Wetter würde ich lieber eine Bootsfahrt auf dem Fluss machen. Was meinst du?\n\nB: Dann machen wir es vom Wetter abhängig und planen beides ein. Bleibt noch die Frage, wer sich um die Organisation kümmert.\n\nA: Ich kann die Führung und die Bootsfahrt buchen. Könntest du die Aufgaben für die Rallye vorbereiten und mit der Mensa sprechen?\n\nB: Ja, das übernehme ich. Lass uns kurz zusammenfassen: Um zehn Uhr eine Führung durch die Altstadt, danach die Rallye, Mittagessen in der Mensa und am Nachmittag je nach Wetter Museum oder Bootsfahrt.\n\nA: Genau. Ich glaube, das wird ein abwechslungsreicher Tag für die Gruppe.",
  },
  {
    title: "Museumsbesuch mit dem Sprachkurs organisieren",
    body: "Sie wollen mit Ihren Kolleginnen und Kollegen aus dem Sprachkurs ein Museum besuchen. Überlegen Sie gemeinsam, was Sie tun können. Teilen Sie Ihrem Partner / Ihrer Partnerin Ihre Ideen mit. Entwickeln Sie dann gemeinsam Ihre Vorschläge für den Besuch.",
    modelAnswer: "A: Unser Kurs möchte ja gemeinsam ein Museum besuchen. Hast du schon eine Idee, welches Museum wir nehmen könnten?\n\nB: Ich habe an das Technikmuseum gedacht. Dort kann man viele Dinge selbst ausprobieren, und die Erklärungen sind meistens nicht zu schwierig. Das wäre gut für unser Sprachniveau.\n\nA: Das klingt interessant, aber nicht alle interessieren sich für Technik. Was hältst du vom Stadtmuseum? Da erfahren wir etwas über die Geschichte der Stadt, in der wir jetzt leben.\n\nB: Stimmt, das wäre für alle nützlich. Vielleicht können wir im Kurs kurz abstimmen. Dann ist niemand enttäuscht.\n\nA: Gute Idee. Ich würde zwei, drei Museen vorschlagen und die Gruppe entscheiden lassen. Wichtig ist auch der Termin. Wann hätten die meisten Zeit?\n\nB: Am besten wäre ein Samstagvormittag, weil viele unter der Woche arbeiten. Außerdem ist der Eintritt am Wochenende in manchen Museen günstiger.\n\nA: Apropos Eintritt: Wir sollten fragen, ob es eine Gruppenermäßigung gibt. Für Sprachkurse gibt es oft einen reduzierten Preis.\n\nB: Das kann ich übernehmen. Ich rufe beim Museum an und frage auch, ob es eine Führung in einfachem Deutsch gibt. So verstehen wir mehr und lernen gleichzeitig neue Wörter.\n\nA: Super. Und ich könnte vorher im Unterricht ein kleines Arbeitsblatt vorbereiten, zum Beispiel mit Fragen, die wir im Museum beantworten. Dann ist der Besuch auch eine richtige Übung.\n\nB: Das gefällt mir. Allerdings sollten es nicht zu viele Aufgaben sein, sonst haben die Leute keinen Spaß mehr.\n\nA: Einverstanden, höchstens fünf Fragen. Und nach dem Museum? Wir könnten noch zusammen in ein Café gehen und darüber sprechen, was uns gefallen hat.\n\nB: Ja, das ist eine schöne Abschlussrunde. Fassen wir zusammen: Abstimmung über das Museum, Samstagvormittag, Gruppenpreis und Führung organisiere ich, du machst das Arbeitsblatt, und danach gehen wir ins Café.\n\nA: Perfekt. Dann stellen wir unseren Plan morgen im Kurs vor.",
  },
  {
    title: "Reise in ein deutschsprachiges Land planen",
    body: "Viele Teilnehmerinnen und Teilnehmer aus Ihrem Kurs möchten eine Reise in eines der deutschsprachigen Länder machen. Sie sollen gemeinsam bei der Planung helfen. Überlegen Sie gemeinsam, was Sie tun können.",
    modelAnswer: "A: Viele aus unserem Kurs möchten gemeinsam in ein deutschsprachiges Land reisen. Wir sollen bei der Planung helfen. Wo fangen wir an?\n\nB: Ich denke, zuerst müssen wir das Ziel festlegen. Deutschland kennen wir schon ein bisschen. Wie wäre es mit Österreich oder der Schweiz?\n\nA: Österreich finde ich gut. Wien ist eine tolle Stadt mit Museen, Kaffeehäusern und viel Kultur. Die Schweiz ist zwar wunderschön, aber leider ziemlich teuer – das können sich nicht alle leisten.\n\nB: Da hast du recht, das Budget spielt eine große Rolle. Also Wien. Wie lange sollte die Reise dauern?\n\nA: Ich würde ein verlängertes Wochenende vorschlagen, von Freitag bis Montag. Dann müssen die Berufstätigen nur ein oder zwei Tage Urlaub nehmen.\n\nB: Gut. Für die Anreise ist der Zug am bequemsten. Wenn wir früh buchen, gibt es oft günstige Gruppentickets. Mit dem Bus wäre es billiger, aber die Fahrt dauert viel länger.\n\nA: Ich bin für den Zug. Und wo übernachten wir? Ein Hotel ist für eine große Gruppe teuer. Eine Jugendherberge oder ein Hostel wäre wahrscheinlich die beste Lösung.\n\nB: Einverstanden, solange es Zimmer für zwei oder vier Personen gibt. Nicht jeder möchte mit acht Leuten in einem Raum schlafen.\n\nA: Das schreibe ich auf. Für das Programm schlage ich eine Stadtführung, einen Besuch im Schloss Schönbrunn und einen Abend in einem typischen Heurigen vor.\n\nB: Klingt super. Wir sollten aber auch freie Zeit einplanen, damit jeder etwas allein unternehmen kann.\n\nA: Genau, zum Beispiel am Sonntagnachmittag. Wer kümmert sich um was? Ich könnte die Unterkunft suchen und Angebote vergleichen.\n\nB: Dann übernehme ich die Zugtickets und frage im Kurs, wer genau mitkommt. Lass uns bis nächste Woche eine Liste mit Kosten erstellen, damit alle wissen, was sie bezahlen müssen.\n\nA: Sehr gut. Also: verlängertes Wochenende in Wien, Anreise mit dem Zug, Übernachtung im Hostel, Programm mit freier Zeit – und nächste Woche legen wir die Kosten vor.",
  },
  {
    title: "Informationsveranstaltung zu Schule, Ausbildung und Beruf organisieren",
    body: "Sie wollen an einer Schule eine Informationsveranstaltung zum Thema „Schule, Ausbildung, Beruf“ organisieren. Überlegen Sie, welche Expertinnen und Experten oder welche Redner Sie zu einem Vortrag einladen möchten. Besprechen Sie auch die Rahmenbedingungen (wann, Räume, Dauer, evtl. Verpflegung) und was Sie sonst noch brauchen, z. B. Material und Technik.",
    modelAnswer: "A: Wir sollen also eine Informationsveranstaltung zum Thema „Schule, Ausbildung, Beruf“ organisieren. Am wichtigsten sind wohl die Rednerinnen und Redner. Wen sollten wir deiner Meinung nach einladen?\n\nB: Ich denke, eine Beraterin von der Agentur für Arbeit wäre sinnvoll. Sie kennt sich mit Ausbildungsberufen und dem Arbeitsmarkt gut aus. Außerdem fände ich es gut, wenn junge Leute von ihren eigenen Erfahrungen erzählen, zum Beispiel ein Auszubildender und eine Studentin.\n\nA: Das finde ich auch. Erfahrungsberichte sind oft überzeugender als Statistiken. Zusätzlich könnten wir eine Firma aus der Region einladen, die Ausbildungsplätze anbietet. Dann können die Schülerinnen und Schüler direkt Kontakte knüpfen.\n\nB: Gute Idee. Wir sollten aber aufpassen, dass es nicht zu viele Vorträge werden. Sonst ist das Publikum nach einer Stunde müde.\n\nA: Da hast du recht. Wie wäre es, wenn jeder Vortrag höchstens fünfzehn Minuten dauert und wir danach Zeit für Fragen lassen? Insgesamt kämen wir so auf etwa zwei Stunden.\n\nB: Einverstanden. Und wann soll die Veranstaltung stattfinden? Ich schlage einen Abend unter der Woche vor, zum Beispiel einen Donnerstag ab achtzehn Uhr. Dann können auch die Eltern kommen.\n\nA: Das ist sinnvoll, denn viele Eltern möchten bei der Berufswahl mitreden. Als Raum käme die Aula der Schule infrage. Dort gibt es genug Plätze und eine Bühne.\n\nB: Die Aula ist gut. Für die Gespräche mit der Firma bräuchten wir aber zusätzlich zwei, drei Klassenräume, in denen kleine Gruppen Fragen stellen können.\n\nA: Stimmt. Was die Verpflegung betrifft: Wir könnten Getränke und belegte Brötchen anbieten. Vielleicht verkauft die Abschlussklasse die Snacks und sammelt so Geld für ihre Abschlussfahrt.\n\nB: Das ist eine schöne Idee, dann haben alle etwas davon. Jetzt fehlt noch die Technik. Wir brauchen einen Beamer, ein Mikrofon und eine Leinwand. Außerdem sollten wir Infomaterial ausdrucken, zum Beispiel eine Liste mit Ausbildungsberufen und Ansprechpartnern.\n\nA: Um die Technik kann sich der Hausmeister kümmern, ich frage ihn morgen. Übernimmst du das Infomaterial und die Einladungen an die Redner?\n\nB: Ja, mache ich. Also: Donnerstagabend in der Aula, drei kurze Vorträge mit Fragerunde, danach Gespräche in kleinen Gruppen und Snacks von der Abschlussklasse.\n\nA: Prima, damit haben wir einen guten Plan.",
  },
  {
    title: "Renovierung eines Kulturzentrums organisieren",
    body: "Ein Kulturzentrum in Ihrer Stadt muss renoviert werden, aber die Stadt hat nicht genug Geld dafür. Sie möchten helfen. Überlegen Sie gemeinsam, was Sie tun können. Denken Sie beispielsweise daran, ob Sie Geld für Renovierungsfirmen sammeln oder selbst renovieren möchten und wie Sie das machen könnten.",
    modelAnswer: "A: Hast du gelesen? Das Kulturzentrum muss renoviert werden, aber die Stadt hat kein Geld dafür. Ich finde, wir sollten helfen. Dort finden ja so viele Kurse und Konzerte statt.\n\nB: Unbedingt. Die Frage ist nur, wie. Sollen wir Geld sammeln, damit eine Firma die Arbeiten macht, oder renovieren wir selbst?\n\nA: Ich glaube, eine Mischung wäre am besten. Einfache Arbeiten wie Streichen oder Aufräumen können freiwillige Helfer übernehmen. Für das Dach oder die Elektrik brauchen wir aber unbedingt Fachleute.\n\nB: Stimmt, bei der Elektrik sollten wir kein Risiko eingehen. Dann brauchen wir also beides: Helfer und Geld. Wie könnten wir Spenden sammeln?\n\nA: Wir könnten ein Benefizfest im Kulturzentrum organisieren – mit Musik, Essen und Tombola. Die Musikgruppen, die dort proben, spielen bestimmt gern kostenlos.\n\nB: Gute Idee. Zusätzlich könnten wir eine Spendenseite im Internet einrichten. Dort können auch Leute spenden, die nicht zum Fest kommen.\n\nA: Ja, aber dann müssen wir genau erklären, wofür das Geld verwendet wird. Die Leute spenden lieber, wenn sie wissen, was mit ihrem Geld passiert.\n\nB: Da hast du recht. Wir könnten Fotos vom Zustand des Gebäudes zeigen und regelmäßig berichten, was schon geschafft wurde. Außerdem sollten wir lokale Firmen fragen. Ein Baumarkt spendet vielleicht Farbe oder Werkzeug.\n\nA: Das wäre super. Und für die Helfer: Wir könnten Aushänge in der Nachbarschaft machen und in der Lokalzeitung einen Aufruf veröffentlichen.\n\nB: Und wir sollten mit der Leitung des Kulturzentrums sprechen, bevor wir anfangen. Sie muss ja einverstanden sein, und vielleicht gibt es Vorschriften, die wir beachten müssen.\n\nA: Richtig, das machen wir als Erstes. Ich vereinbare einen Termin mit der Leitung. Kannst du dich um die Spendenseite und die Firmen kümmern?\n\nB: Ja, mache ich. Also: Gespräch mit der Leitung, Benefizfest und Online-Spenden für die Fachfirmen, freiwillige Helfer für die einfachen Arbeiten.\n\nA: Genau. Wenn viele mitmachen, ist das Kulturzentrum bald wieder schön.",
  },
  {
    title: "Freund beim Umzug in eine andere Stadt helfen",
    body: "Ihr Freund möchte in eine andere Stadt umziehen, und Sie wollen beim Umzug helfen. Überlegen Sie, wie Sie helfen können, und machen Sie Ihrem Partner / Ihrer Partnerin Vorschläge.",
    modelAnswer: "A: Hast du schon gehört? Markus zieht nächsten Monat nach Hamburg. Ich würde ihm gern beim Umzug helfen. Machst du mit?\n\nB: Klar, gern. Ein Umzug ist ja immer viel Arbeit. Womit fangen wir am besten an?\n\nA: Ich finde, zuerst sollte er entscheiden, ob er eine Umzugsfirma beauftragt oder ob wir alles selbst machen. Eine Firma ist bequem, aber ziemlich teuer.\n\nB: Das stimmt. Bei einer so langen Strecke wäre eine Firma vielleicht trotzdem sinnvoll. Andererseits hat Markus nicht besonders viele Möbel. Wir könnten auch einen Transporter mieten und selbst fahren.\n\nA: Das wäre deutlich günstiger. Allerdings muss sich jemand zutrauen, so ein großes Auto zu fahren. Hast du damit Erfahrung?\n\nB: Ja, ich bin letztes Jahr bei meinem eigenen Umzug einen Transporter gefahren. Das war kein Problem. Ich könnte also fahren.\n\nA: Super, dann ist das schon mal geklärt. Vorher muss aber alles verpackt werden. Ich schlage vor, dass wir am Wochenende davor zu ihm gehen und beim Packen helfen. Kartons bekommt man oft kostenlos im Supermarkt oder günstig im Baumarkt.\n\nB: Gute Idee. Und wir sollten die Kartons beschriften, damit er in der neuen Wohnung sofort weiß, was in welches Zimmer gehört.\n\nA: Genau. Außerdem muss Markus einiges erledigen: die alte Wohnung kündigen, sich in Hamburg anmelden und seiner Bank und seiner Versicherung die neue Adresse mitteilen. Daran denkt man oft zu spät.\n\nB: Vielleicht schreiben wir ihm eine Checkliste, dann vergisst er nichts. Und was macht er mit den Sachen, die er nicht mehr braucht?\n\nA: Die könnte er verkaufen oder verschenken. Dann muss er weniger transportieren. Ich helfe ihm gern, die Anzeigen online zu stellen.\n\nB: Prima. Und am Umzugstag selbst würde ich noch zwei, drei Freunde fragen, damit das Tragen schneller geht.\n\nA: Unbedingt, je mehr Leute, desto schneller. Ich könnte für alle Helfer belegte Brote und Getränke mitbringen.\n\nB: Das ist nett von dir. Also: Ich miete den Transporter und frage noch ein paar Freunde, du kümmerst dich um die Verpflegung, und am Wochenende davor packen wir gemeinsam.\n\nA: Genau so machen wir es. Ich rufe Markus heute Abend an und erzähle ihm von unserem Plan.",
  },
  {
    title: "Lehrveranstaltung \"Deutsch als Fremdsprache\" vorbereiten",
    body: "Ihre Lehrerin hat Sie zu einer Lehrveranstaltung mit dem Titel „Deutsch als Fremdsprache“ eingeladen, und Sie möchten bei der Vorbereitung helfen. Überlegen Sie, wie Sie helfen können, und machen Sie Ihrem Partner / Ihrer Partnerin Vorschläge.",
    modelAnswer: "A: Unsere Lehrerin hat uns zu ihrer Veranstaltung „Deutsch als Fremdsprache“ eingeladen. Ich würde ihr gern bei der Vorbereitung helfen. Was meinst du, wie könnten wir sie unterstützen?\n\nB: Ich fände es gut, wenn wir als Lernende von unseren eigenen Erfahrungen berichten. Zum Beispiel, was uns beim Deutschlernen schwergefallen ist und was uns geholfen hat.\n\nA: Das ist eine sehr gute Idee, denn die Zuhörer wollen sicher wissen, wie es aus der Sicht der Lernenden aussieht. Wir könnten eine kurze Präsentation mit Beispielen machen.\n\nB: Genau. Ich würde über die Artikel und die Aussprache sprechen. Bei mir waren das die größten Probleme.\n\nA: Und ich könnte erzählen, welche Apps und Podcasts mir geholfen haben. Allerdings sollten wir vorher mit der Lehrerin klären, wie viel Zeit wir haben.\n\nB: Stimmt, sonst reden wir zu lange. Wir könnten aber auch praktisch helfen, zum Beispiel beim Aufbau: Stühle stellen, die Technik testen und Namensschilder vorbereiten.\n\nA: Gute Idee. Vielleicht braucht sie auch Hilfe bei den Unterlagen. Wir könnten Handouts kopieren oder eine Teilnehmerliste erstellen.\n\nB: Was hältst du davon, wenn wir außerdem eine kleine Umfrage im Kurs machen? Wir fragen alle, warum sie Deutsch lernen und was sie am schwierigsten finden. Die Ergebnisse könnten wir in einer Grafik zeigen.\n\nA: Das finde ich klasse, das macht die Veranstaltung lebendiger. Aber die Umfrage sollte anonym sein, damit alle ehrlich antworten.\n\nB: Natürlich. Ich erstelle den Fragebogen, und du sprichst mit der Lehrerin über die Zeit und den Ablauf?\n\nA: Ja, das mache ich gleich morgen nach dem Unterricht. Dann bereiten wir die Präsentation gemeinsam am Wochenende vor.\n\nB: Prima. Zusammengefasst: Erfahrungsbericht mit Präsentation, anonyme Umfrage im Kurs und Hilfe beim Aufbau und bei den Unterlagen.\n\nA: Ich bin sicher, unsere Lehrerin freut sich über so viel Unterstützung.",
  },
  {
    title: "Museumsexkursion mit dem Sprachkurs planen",
    body: "Sie wollen mit Ihrem Sprachkurs eine Exkursion zu einem Museum im deutschsprachigen Raum unternehmen. Einigen Sie sich schnell auf ein Ziel. Falls Ihnen keines einfällt: Besuchen Sie doch die Pinakothek der Moderne in München. Bereiten Sie dann die Exkursion vor. Denken Sie auch an eine Führung und daran, was Sie sonst am Zielort unternehmen können. Planen Sie gemeinsam, was zu tun ist.",
    modelAnswer: "A: Wir sollen mit unserem Sprachkurs eine Exkursion zu einem Museum machen. Hast du eine Idee für ein Ziel?\n\nB: In der Aufgabe wird die Pinakothek der Moderne in München vorgeschlagen. Ich finde, das passt gut: Dort gibt es Kunst, Design und Architektur, also für jeden etwas.\n\nA: Einverstanden, dann nehmen wir München. Das spart Zeit. Wie kommen wir hin?\n\nB: Mit dem Zug. Für Gruppen gibt es günstige Tickets, und unterwegs kann man sich unterhalten. Wir sollten aber früh buchen.\n\nA: Gut. Im Museum wäre eine Führung sinnvoll. Moderne Kunst versteht man ohne Erklärungen manchmal nicht so leicht. Wir könnten fragen, ob es eine Führung für Deutschlernende gibt.\n\nB: Ja, und die Führung sollte nicht länger als eine Stunde dauern, sonst ist die Konzentration weg. Danach könnten alle noch eine Stunde allein durch das Museum gehen.\n\nA: Das finde ich gut. Und was machen wir nach dem Museum? Wenn wir schon in München sind, sollten wir auch etwas von der Stadt sehen.\n\nB: Wir könnten einen Spaziergang durch die Altstadt machen, zum Marienplatz und zum Viktualienmarkt. Dort kann man auch gut etwas essen.\n\nA: Oder wir gehen in den Englischen Garten, falls das Wetter schön ist. Das ist nicht weit und kostet nichts.\n\nB: Stimmt, das ist eine gute Alternative. Machen wir es vom Wetter abhängig. Wichtig ist, dass wir einen festen Treffpunkt und eine Uhrzeit für die Rückfahrt ausmachen.\n\nA: Richtig, damit niemand den Zug verpasst. Wer übernimmt was? Ich könnte die Führung buchen und die Gruppe informieren.\n\nB: Dann kümmere ich mich um die Zugtickets und schreibe einen kleinen Plan mit allen Zeiten und Treffpunkten.\n\nA: Super. Also: Pinakothek der Moderne mit Führung, danach Altstadt oder Englischer Garten, und alle bekommen vorher einen Plan.",
  },
  {
    title: "Interview mit einem berühmten Sänger vorbereiten",
    body: "Sie haben als Journalisten einer großen Zeitung die Chance, einen sehr bekannten Sänger zu interviewen. Bereiten Sie gemeinsam einen Fragenkatalog vor. Einigen Sie sich zunächst auf eine Person, die Sie interviewen wollen. Überlegen Sie dann gemeinsam, was Sie beruflich oder privat von dieser Person wissen wollen.",
    modelAnswer: "A: Wir haben die Chance, einen sehr bekannten Sänger zu interviewen. Zuerst müssen wir uns auf eine Person einigen. Hast du einen Wunsch?\n\nB: Ich würde gern einen Sänger nehmen, der schon lange erfolgreich ist und viele Generationen anspricht. Dann interessiert das Interview viele Leserinnen und Leser.\n\nA: Das sehe ich auch so. Für unsere Übung nehmen wir einen erfundenen Sänger, nennen wir ihn Jonas Berger. Er macht seit dreißig Jahren Musik und gibt immer noch große Konzerte.\n\nB: Gut. Dann sollten wir die Fragen in zwei Bereiche teilen: Beruf und Privatleben. Beim Beruf würde ich fragen, wie er angefangen hat und was ihn heute noch motiviert.\n\nA: Ja, und wie sich die Musikbranche verändert hat. Früher hat man CDs gekauft, heute hört man Musik vor allem im Internet. Mich würde interessieren, was er davon hält.\n\nB: Sehr gute Frage. Außerdem könnten wir fragen, wie ein neues Lied entsteht – ob er zuerst den Text oder die Melodie schreibt.\n\nA: Beim Privatleben müssen wir vorsichtig sein. Zu persönliche Fragen sind unhöflich, und er antwortet vielleicht nicht.\n\nB: Stimmt. Wir könnten eher allgemein fragen, wie er sich nach einer langen Tournee erholt oder was er in seiner Freizeit gern macht.\n\nA: Und vielleicht, ob er sich für soziale Projekte engagiert. Das interessiert die Leser und ist nicht zu privat.\n\nB: Einverstanden. Ich schlage vor, dass wir mit einer leichten Frage beginnen, damit er sich wohlfühlt, und die schwierigeren Fragen in die Mitte setzen.\n\nA: Gute Idee. Zum Schluss könnten wir fragen, was seine Pläne für die Zukunft sind. Das ist ein schöner Abschluss.\n\nB: Dann schreibe ich die Fragen zum Beruf auf, und du formulierst die Fragen zur Freizeit und zu den Projekten. Morgen bringen wir alles in eine gute Reihenfolge.\n\nA: Abgemacht. Insgesamt sollten es nicht mehr als zehn Fragen werden, damit das Interview nicht zu lang wird.",
  },
  {
    title: "Freund beim Umzug in eine andere Stadt helfen",
    body: "Ihr Freund möchte in eine andere Stadt umziehen, und Sie wollen beim Umzug helfen. Überlegen Sie, wie Sie helfen können, und machen Sie Ihrem Partner / Ihrer Partnerin Vorschläge.",
    modelAnswer: "A: Du weißt ja, dass Lukas im nächsten Monat für seine neue Stelle nach Leipzig zieht. Er hat gefragt, ob wir ihm helfen können. Hast du Zeit?\n\nB: Ja, natürlich. Aber wir sollten gut planen, denn er hat nur zwei Wochen Zeit und arbeitet bis zum letzten Tag.\n\nA: Eben. Deshalb finde ich, dass er dieses Mal eine Umzugsfirma nehmen sollte. Er bekommt von seinem neuen Arbeitgeber vielleicht sogar einen Teil der Kosten zurück.\n\nB: Das ist ein guter Punkt. Das sollte er unbedingt in der Personalabteilung nachfragen. Wenn die Firma den Transport übernimmt, können wir uns um alles andere kümmern.\n\nA: Zum Beispiel um das Ausmisten. Lukas hat sehr viele Bücher und alte Elektrogeräte. Vieles davon braucht er sicher nicht mehr.\n\nB: Wir könnten am Samstag gemeinsam alles durchgehen. Was noch gut ist, bringen wir in ein Sozialkaufhaus oder verschenken es online. Kaputte Geräte gehören auf den Wertstoffhof.\n\nA: Gute Idee. Außerdem braucht er Hilfe bei der Wohnungssuche in Leipzig. Ich kenne dort jemanden, der ihm Tipps zu den Stadtteilen geben kann.\n\nB: Das hilft bestimmt. Und für die alte Wohnung muss er einen Nachmieter finden oder rechtzeitig kündigen. Sonst zahlt er zwei Mieten.\n\nA: Stimmt, die Kündigungsfrist beträgt meistens drei Monate. Er sollte mit seinem Vermieter sprechen, ob ein Nachmieter möglich ist. Ich kann ihm helfen, eine Anzeige zu schreiben.\n\nB: Und am letzten Abend organisieren wir ein kleines Abschiedsfest mit seinen Freunden. Das wäre doch schön.\n\nA: Ja, aber nicht in seiner Wohnung, die ist dann ja leer. Wir könnten ihn zu mir einladen.\n\nB: Perfekt. Also: Er fragt wegen der Umzugsfirma beim Arbeitgeber nach, wir misten am Samstag gemeinsam aus, du hilfst bei der Nachmieter-Anzeige, und ich organisiere das Abschiedsfest.\n\nA: Genau so. Ich schreibe ihm heute noch eine Nachricht mit unserem Plan.",
  },
  {
    title: "Geburtstagsfeier für einen Kursteilnehmer organisieren",
    body: "Ein Teilnehmer aus Ihrem Sprachkurs hat am Wochenende Geburtstag. Überlegen Sie, was der Kurs ihm schenken und wie die Feier ablaufen könnte. Teilen Sie Ihrem Partner / Ihrer Partnerin Ihre Ideen mit. Entwickeln Sie dann gemeinsam Ihre Vorschläge für das Geschenk und das Programm der Feier am Wochenende.",
    modelAnswer: "A: Weißt du schon, dass Marco am Wochenende Geburtstag hat? Ich finde, wir als Kurs sollten ihm etwas schenken und vielleicht eine kleine Feier organisieren.\n\nB: Ja, unbedingt. Er ist immer so hilfsbereit. Was könnten wir ihm schenken? Hast du eine Idee?\n\nA: Ich habe gehört, dass er gern kocht. Wie wäre es mit einem Kochbuch mit deutschen Rezepten? Dann übt er gleichzeitig Deutsch.\n\nB: Schöne Idee, aber ein Buch ist vielleicht ein bisschen wenig von einem ganzen Kurs. Was hältst du davon, wenn wir zusätzlich einen Gutschein für einen Kochkurs kaufen? Wenn alle fünf Euro geben, reicht das Geld.\n\nA: Das gefällt mir, so hat er ein Erlebnis und ein Andenken. Außerdem könnte jeder eine kurze Karte schreiben – auf Deutsch natürlich.\n\nB: Ja, das ist persönlich. Und die Feier? Am Samstag haben viele Zeit. Wir könnten uns am Nachmittag im Park treffen und picknicken, wenn das Wetter mitspielt.\n\nA: Im Park ist es schön, aber was machen wir, wenn es regnet? Vielleicht dürfen wir den Kursraum benutzen. Ich frage die Schule, ob das möglich ist.\n\nB: Gute Idee, dann haben wir einen Plan B. Zum Essen könnte jeder etwas mitbringen, am besten etwas aus seinem Heimatland. Das passt zu unserem internationalen Kurs.\n\nA: Und einen Kuchen brauchen wir natürlich. Ich backe gern, das übernehme ich. Sollen wir auch Musik oder Spiele einplanen?\n\nB: Ein paar Spiele wären lustig, zum Beispiel ein Quiz über Marco. Wir müssen aber aufpassen, dass er vorher nichts erfährt, sonst ist die Überraschung weg.\n\nA: Stimmt. Ich erstelle eine Gruppe im Messenger ohne ihn. Kannst du das Geld einsammeln und den Gutschein kaufen?\n\nB: Klar. Dann fassen wir zusammen: Kochbuch und Gutschein mit Karten als Geschenk, Samstagnachmittag im Park oder bei Regen im Kursraum, Buffet mit Spezialitäten, dein Kuchen und ein Quiz.\n\nA: Genau. Marco wird sich bestimmt freuen.",
  },
  {
    title: "Spendenaktion für Straßenkinder organisieren",
    body: "Sie wollen gemeinsam Geld für Straßenkinder sammeln. Sie kennen eine Hilfsorganisation, die in den nächsten drei Monaten ein spezielles Programm für diese Kinder durchführt. Besprechen Sie mit Ihrem Partner / Ihrer Partnerin, welche Ideen Sie haben, und einigen Sie sich über die Einzelheiten: wer was wann usw. machen soll.",
    modelAnswer: "A: Die Hilfsorganisation startet in drei Monaten ihr Programm für Straßenkinder, und wir wollen Geld dafür sammeln. Welche Ideen hast du?\n\nB: Ich dachte an einen Kuchenverkauf, zum Beispiel vor dem Supermarkt oder auf dem Wochenmarkt. Das ist einfach zu organisieren und bringt schnell etwas Geld.\n\nA: Ja, aber mit einem Kuchenverkauf allein kommt nicht viel zusammen. Wir sollten zusätzlich etwas Größeres planen, zum Beispiel einen Spendenlauf.\n\nB: Ein Spendenlauf ist eine tolle Idee. Die Läufer suchen sich Sponsoren, die für jede Runde einen bestimmten Betrag zahlen. Da könnten auch Schulen und Sportvereine mitmachen.\n\nA: Genau. Dafür brauchen wir aber eine Genehmigung von der Stadt, wenn wir im Park laufen wollen. Das dauert vielleicht ein paar Wochen.\n\nB: Dann müssen wir das zuerst erledigen. Ich schlage folgenden Zeitplan vor: Im ersten Monat kümmern wir uns um die Genehmigung und suchen Helfer, im zweiten Monat machen wir Werbung, und Anfang des dritten Monats findet der Lauf statt.\n\nA: Das klingt realistisch. Den Kuchenverkauf könnten wir schon im ersten Monat machen, dann haben wir gleich etwas Geld für Plakate und Getränke für die Läufer.\n\nB: Sehr schlau. Wer macht was? Ich könnte mit der Stadt sprechen und den Antrag stellen.\n\nA: Und ich frage beim Supermarkt, ob wir dort einen Stand aufbauen dürfen, und suche Leute, die Kuchen backen. Wer kümmert sich um die Werbung?\n\nB: Vielleicht kann uns die Hilfsorganisation dabei unterstützen. Sie hat bestimmt Plakate und Fotos von ihrer Arbeit. Damit sehen die Leute, wofür sie spenden.\n\nA: Gute Idee, dann rufe ich dort an. Wichtig ist auch, dass wir am Ende genau zeigen, wie viel Geld zusammengekommen ist.\n\nB: Unbedingt. Wir veröffentlichen das Ergebnis in der Lokalzeitung und in den sozialen Netzwerken. Also: Kuchenverkauf im ersten Monat, Spendenlauf im dritten, ich kümmere mich um die Genehmigung, du um den Stand und den Kontakt zur Organisation.\n\nA: Einverstanden. Lass uns nächste Woche wieder treffen und schauen, wie weit wir sind.",
  },
  {
    title: "Präsentation zum Fremdsprachenlernen für Schüler vorbereiten",
    body: "Sie sind von einer Schule eingeladen worden, um aus Ihrer Sicht und aus Ihren Erfahrungen über die Notwendigkeit des Fremdsprachenlernens zu berichten. Sammeln Sie Argumente und machen Sie Ihrem Partner / Ihrer Partnerin Vorschläge. Erstellen Sie zusammen eine Liste mit Stichpunkten für eine 15-minütige Präsentation vor den Schülerinnen und Schülern.",
    modelAnswer: "A: Wir sollen an einer Schule eine Präsentation darüber halten, warum es wichtig ist, Fremdsprachen zu lernen. Fünfzehn Minuten sind nicht viel. Was sollten wir unbedingt sagen?\n\nB: Ich würde mit unserer eigenen Geschichte beginnen. Wir können erzählen, warum wir Deutsch lernen und wie die Sprache unser Leben verändert hat. Persönliche Beispiele sind für Jugendliche interessanter als Theorie.\n\nA: Einverstanden. Danach sollten wir die wichtigsten Argumente nennen. Das erste ist für mich der Beruf: Wer mehrere Sprachen spricht, hat bessere Chancen auf dem Arbeitsmarkt.\n\nB: Ja, und viele Firmen arbeiten international. Als zweites Argument würde ich Reisen und Kontakte nennen. Mit einer Fremdsprache kann man sich mit Menschen aus anderen Ländern direkt unterhalten.\n\nA: Und man versteht andere Kulturen besser. Man merkt, dass es verschiedene Sichtweisen gibt. Das finde ich besonders wichtig.\n\nB: Stimmt. Vielleicht sollten wir auch sagen, dass Sprachenlernen das Gehirn trainiert. Aber wir müssen aufpassen, dass wir nicht zu viele Punkte nennen. Drei, vier Argumente reichen.\n\nA: Da hast du recht. Wir sollten auch über die Schwierigkeiten sprechen. Sonst denken die Schüler, dass alles ganz leicht ist. Wir könnten erzählen, was uns geholfen hat, wenn wir keine Lust mehr hatten.\n\nB: Gute Idee, das macht uns glaubwürdig. Zum Schluss könnten wir ein paar konkrete Tipps geben: Filme in der Originalsprache, ein Austauschprogramm oder eine Sprach-App.\n\nA: Und am Ende fünf Minuten für Fragen. Jugendliche haben oft gute Fragen, wenn sie sich trauen.\n\nB: Dann schlage ich vor, dass wir uns die Zeit teilen: Ich beginne mit unserer Geschichte und den Berufschancen, du sprichst über Kultur, Schwierigkeiten und Tipps.\n\nA: Einverstanden. Lass uns die Stichpunkte noch einmal festhalten: eigene Erfahrungen, Beruf, Kontakte und Kultur, Gehirntraining, Schwierigkeiten, Tipps, Fragerunde.\n\nB: Perfekt. Und wir sollten ein paar Fotos auf Folien zeigen, damit die Präsentation lebendiger wird.\n\nA: Gut, die Folien mache ich bis Freitag.",
  },
  {
    title: "Infotag zum Arbeitsalltag verschiedener Berufe organisieren",
    body: "An einer Schule in Ihrer Stadt soll ein Infotag zum Arbeitsalltag in verschiedenen Berufen stattfinden. Sie möchten sich daran beteiligen. Überlegen Sie gemeinsam, was Sie tun können. Denken Sie beispielsweise daran, welche Berufe Sie vorstellen wollen, wie Sie den Arbeitsalltag präsentieren können (Vortrag, Videos, Beispiele vorspielen …), welches Material Sie brauchen und/oder für die Schüler mitbringen können.",
    modelAnswer: "A: An der Realschule hier in der Nähe gibt es einen Infotag über den Arbeitsalltag in verschiedenen Berufen. Wir könnten uns beteiligen. Welche Berufe würdest du vorstellen?\n\nB: Am besten die Berufe, die wir selbst kennen. Ich arbeite ja als Krankenpfleger und du in der IT. Damit hätten wir zwei ganz unterschiedliche Bereiche.\n\nA: Gute Idee, dann können wir aus erster Hand erzählen. Wie präsentieren wir den Arbeitsalltag? Ein langer Vortrag ist für Schüler bestimmt langweilig.\n\nB: Das stimmt. Ich würde einen typischen Tag zeigen, zum Beispiel mit Fotos oder einem kurzen Video: wann man anfängt, was man macht, welche Probleme es gibt.\n\nA: Ein Video ist gut, aber wir müssen beim Filmen im Krankenhaus aufpassen. Patienten dürfen nicht zu sehen sein. Vielleicht reichen Fotos von leeren Räumen und Geräten.\n\nB: Richtig, Datenschutz ist wichtig. Außerdem könnten die Schüler etwas ausprobieren. Bei mir zum Beispiel Blutdruck messen und bei dir ein kleines Programm schreiben.\n\nA: Das finde ich super. Ausprobieren ist viel spannender als zuhören. Dafür brauche ich ein paar Laptops. Ich frage die Schule, ob sie welche hat.\n\nB: Und ich bringe zwei Blutdruckmessgeräte mit. Was können die Schüler mit nach Hause nehmen?\n\nA: Wir könnten ein Infoblatt machen: welche Ausbildung man braucht, wie lange sie dauert und was man ungefähr verdient. Das interessiert Jugendliche besonders.\n\nB: Stimmt, nach dem Gehalt fragen sie immer. Und wir sollten ehrlich auch die Nachteile nennen, zum Beispiel Schichtarbeit bei mir.\n\nA: Auf jeden Fall. Wie viel Zeit haben wir? Ich würde pro Beruf etwa zwanzig Minuten planen: zehn Minuten Präsentation, zehn Minuten Ausprobieren und Fragen.\n\nB: Gut. Also: Krankenpflege und IT, Fotos statt Video im Krankenhaus, Stationen zum Ausprobieren, ein Infoblatt mit Ausbildung, Gehalt und Nachteilen.\n\nA: Genau. Ich schreibe der Schule heute noch, dass wir mitmachen.",
  },
  {
    title: "Hochzeitsüberraschung für einen Freund planen",
    body: "Ein gemeinsamer Freund von Ihnen will heiraten. Organisieren Sie eine Hochzeitsüberraschung für ihn. Überlegen Sie, welche Überraschungsideen Sie haben, und machen Sie Ihrem Partner / Ihrer Partnerin Vorschläge.",
    modelAnswer: "A: Hast du schon gehört? Thomas heiratet im Juni! Wir sollten uns eine schöne Überraschung für die Hochzeit überlegen. Hast du eine Idee?\n\nB: Wie wäre es mit einem Video? Wir bitten Freunde und Verwandte, kurze Glückwünsche aufzunehmen, und schneiden alles zu einem Film zusammen. Den zeigen wir dann auf der Feier.\n\nA: Das ist eine schöne Idee, sehr persönlich. Aber wir müssen vorher fragen, ob es auf der Feier einen Beamer gibt. Und das Video sollte nicht länger als zehn Minuten sein.\n\nB: Stimmt, sonst wird es langweilig. Ich kann die Technik mit dem Brautpaar oder dem Restaurant klären – natürlich ohne zu verraten, wofür.\n\nA: Ich hätte noch eine Idee: Thomas und seine Freundin haben sich auf einer Reise in Portugal kennengelernt. Wir könnten ein kleines Fotobuch über ihre gemeinsame Zeit machen.\n\nB: Das ist süß. Allerdings brauchen wir dafür die Fotos. Wenn wir Thomas fragen, ist die Überraschung weg.\n\nA: Wir könnten seine Schwester fragen. Sie hat bestimmt viele Fotos und hilft uns gern.\n\nB: Gute Lösung. Als Geschenk würde ich außerdem etwas vorschlagen, das sie gemeinsam erleben können, zum Beispiel einen Gutschein für ein Abendessen oder einen Kochkurs für zwei.\n\nA: Ja, das passt. Viele haben schon alles für den Haushalt. Wir könnten das Geld bei den Freunden sammeln, dann wird es ein größeres Geschenk.\n\nB: Einverstanden. Wir sollten aber nicht zu viel planen, sonst wird es zu stressig. Video und Gutschein reichen eigentlich. Das Fotobuch wäre ein schönes Extra, wenn wir Zeit haben.\n\nA: Okay, dann machen wir das Fotobuch nur, wenn die Schwester die Fotos rechtzeitig schickt. Ich spreche mit ihr, und du kümmerst dich um das Video und die Technik?\n\nB: Mache ich. Und das Geld für den Gutschein sammeln wir zusammen. Also: Glückwunschvideo, Gutschein für ein gemeinsames Erlebnis und vielleicht ein Fotobuch.\n\nA: Super. Thomas wird sich riesig freuen.",
  },
  {
    title: "Infotag zum Thema Gesundheit organisieren",
    body: "In einem Gesundheitszentrum in Ihrer Stadt soll ein Infotag zum Thema „Gesundheit“ stattfinden. Sie sollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Denken Sie beispielsweise an Aufklärungskampagnen, Vorträge oder einen Ernährungsplan. Planen Sie gemeinsam, was Sie organisieren können.",
    modelAnswer: "A: Wir sollen bei der Planung des Infotags „Gesundheit“ im Gesundheitszentrum helfen. Was sollte es dort deiner Meinung nach geben?\n\nB: Ich fände kurze Vorträge gut, zum Beispiel über gesunde Ernährung, Bewegung im Alltag und Stress. Das sind Themen, die fast alle betreffen.\n\nA: Einverstanden. Die Vorträge sollten aber von Fachleuten gehalten werden, also von einer Ärztin, einer Ernährungsberaterin oder einem Physiotherapeuten. Sonst sind die Informationen nicht zuverlässig.\n\nB: Natürlich. Neben den Vorträgen sollte es auch etwas zum Mitmachen geben. Ich denke an eine Station, an der man Blutdruck und Blutzucker messen lassen kann.\n\nA: Gute Idee, viele Menschen gehen selten zum Arzt. So eine Messung könnte zeigen, ob man etwas tun sollte. Und für die Ernährung könnten wir einen Wochenplan mit einfachen, gesunden Rezepten verteilen.\n\nB: Den Plan sollten wir aber so gestalten, dass er auch für Familien mit wenig Geld funktioniert. Gesund essen muss nicht teuer sein.\n\nA: Da hast du völlig recht. Vielleicht gibt es auch eine Kochvorführung mit kleinen Kostproben. Das zieht die Leute an.\n\nB: Und für Kinder könnten wir ein Bewegungsspiel anbieten, damit die Eltern in Ruhe zuhören können.\n\nA: Sehr gut. Jetzt fehlt noch die Werbung. Wir könnten Plakate in Apotheken, Arztpraxen und Supermärkten aufhängen und eine Meldung an die Lokalzeitung schicken.\n\nB: Und wir sollten den Infotag auf einen Samstag legen, damit auch Berufstätige kommen können. Wichtig wäre auch, dass alles kostenlos ist.\n\nA: Einverstanden. Ich kümmere mich um die Fachleute für die Vorträge und um die Messstation. Übernimmst du den Ernährungsplan und die Werbung?\n\nB: Ja, gern. Also: Samstag, Vorträge von Fachleuten, Messstation, günstiger Ernährungsplan mit Kochvorführung, Kinderprogramm und Plakate in der ganzen Stadt.\n\nA: Genau. So wird der Infotag hoffentlich gut besucht.",
  },
  {
    title: "Flohmarkt im Stadtviertel organisieren",
    body: "Zum Frühlingsbeginn möchten Sie in Ihrem Stadtviertel einen Flohmarkt organisieren. Sie wollen Ihre Nachbarn einladen, ihn gemeinsam zu organisieren. Überlegen Sie, wie Sie möglichst viele Nachbarn zum Mitmachen bewegen können, und machen Sie Ihrem Partner / Ihrer Partnerin Vorschläge. Legen Sie gemeinsam ein passendes Datum und einen geeigneten Ort fest und besprechen Sie die organisatorischen Details.",
    modelAnswer: "A: Ich finde, ein Flohmarkt in unserem Viertel zum Frühlingsbeginn wäre toll. Aber allein schaffen wir das nicht. Wie können wir die Nachbarn zum Mitmachen bewegen?\n\nB: Ich würde mit einem Aushang im Treppenhaus und an der Bushaltestelle anfangen. Außerdem gibt es doch die Nachbarschafts-App. Dort erreichen wir viele Leute auf einmal.\n\nA: Gute Idee. Noch besser wäre ein kleines Treffen, bei dem sich alle kennenlernen und Ideen einbringen können. Wenn die Leute mitplanen dürfen, machen sie eher mit.\n\nB: Stimmt, persönlicher Kontakt ist wichtig. Wir könnten zum Treffen Kaffee und Kuchen anbieten. Jetzt zum Datum: Wie wäre es mit dem letzten Samstag im März?\n\nA: Im März kann es noch kalt sein. Ich würde Mitte April vorschlagen. Dann ist das Wetter meistens besser, und es ist noch vor den Osterferien.\n\nB: Einverstanden, Mitte April. Und der Ort? Der Platz vor der Grundschule wäre ideal. Er ist groß, und am Wochenende ist dort nichts los.\n\nA: Dafür brauchen wir aber die Erlaubnis der Schule oder der Stadt. Alternativ könnten wir den Flohmarkt in den Höfen der Häuser machen. Dann verkauft jeder vor seiner eigenen Tür.\n\nB: Das ist auch eine schöne Idee, aber für die Besucher ist ein zentraler Ort übersichtlicher. Lass uns zuerst bei der Schule fragen. Wenn es nicht klappt, nehmen wir die Höfe.\n\nA: Gut. Dann müssen wir noch klären, ob die Stände etwas kosten. Ich würde nichts verlangen, aber jeder bringt seinen eigenen Tisch mit.\n\nB: Genau. Und wir könnten einen Stand mit Getränken und Waffeln machen. Das Geld spenden wir dem Kindergarten im Viertel. Das ist ein gutes Argument für die Werbung.\n\nA: Super. Wir sollten auch an die Müllentsorgung denken. Am Ende muss der Platz sauber sein.\n\nB: Richtig. Ich frage bei der Schule und kümmere mich um die Aushänge. Organisierst du das Nachbarschaftstreffen und den Waffelstand?\n\nA: Ja, gern. Also: Treffen mit den Nachbarn, Flohmarkt Mitte April vor der Grundschule oder in den Höfen, Stände kostenlos, Waffeln für den Kindergarten.",
  },
  {
    title: "Kochnachmittag im Deutschkurs planen",
    body: "Sie organisieren in Ihrem Deutschkurs einen Kochnachmittag. Planen Sie mit Ihrem Partner / Ihrer Partnerin ein Programm für den Kochnachmittag. Überlegen Sie, was Sie anbieten können, und machen Sie gemeinsam Vorschläge.",
    modelAnswer: "A: Wir organisieren einen Kochnachmittag in unserem Deutschkurs. Wie sollen wir ihn gestalten? Ich dachte, jeder könnte ein Gericht aus seinem Heimatland vorstellen.\n\nB: Das ist eine schöne Idee, weil unser Kurs so international ist. Aber wenn alle gleichzeitig kochen, wird es in der Küche chaotisch. Wie viele Herde hat die Schule eigentlich?\n\nA: Nur zwei, soweit ich weiß. Dann sollten wir kleine Gruppen bilden. Jede Gruppe bereitet ein Gericht zu, zum Beispiel eine Vorspeise, zwei Hauptgerichte und ein Dessert.\n\nB: Gute Lösung. Und damit es auch ein Deutschkurs bleibt, könnte jede Gruppe ihr Rezept vorher auf Deutsch aufschreiben. Dann lernen wir viele neue Wörter, zum Beispiel für Zutaten und Küchengeräte.\n\nA: Super, das gefällt bestimmt auch unserer Lehrerin. Am Ende könnten wir alle Rezepte in einem kleinen Kochbuch sammeln.\n\nB: Ja, und beim Kochen sprechen wir nur Deutsch. Wer ein englisches Wort benutzt, muss den Abwasch machen.\n\nA: (lacht) Das ist eine gute Motivation. Wir müssen aber auch an Allergien und an Essgewohnheiten denken. Manche essen kein Fleisch, andere kein Schweinefleisch.\n\nB: Richtig. Am besten fragen wir das vorher mit einer kurzen Liste ab. Mindestens ein Hauptgericht sollte vegetarisch sein.\n\nA: Und wer bezahlt die Zutaten? Ich würde vorschlagen, dass jeder fünf Euro gibt. Dann kauft jede Gruppe für ihr Gericht ein.\n\nB: Einverstanden. Zum Programm: Wir beginnen um vierzehn Uhr mit dem Kochen, essen um sechzehn Uhr zusammen, und danach räumen alle gemeinsam auf.\n\nA: Während des Essens könnte jede Gruppe kurz erzählen, wann man das Gericht in ihrem Land isst. Das ist eine gute Sprechübung.\n\nB: Sehr gut. Ich mache die Liste für Allergien und sammle das Geld. Kannst du die Gruppen einteilen und mit der Schule wegen der Küche sprechen?\n\nA: Ja, mache ich. Also: Gruppen mit je einem Gericht, Rezepte auf Deutsch, ein vegetarisches Hauptgericht, fünf Euro pro Person und kurze Präsentationen beim Essen.",
  },
  {
    title: "Kinderbetreuung für die erkrankte Nachbarin organisieren",
    body: "Ihre alleinerziehende Nachbarin wurde unerwartet ins Krankenhaus eingeliefert. Sie haben es sich zur Aufgabe gemacht, in der ersten Zeit bei der Betreuung ihrer Kinder zu helfen. Überlegen Sie gemeinsam, was zu organisieren ist (z. B. Schule, Kochen, Einkaufen, Übernachtungen …) und wer was übernimmt.",
    modelAnswer: "A: Hast du gehört? Frau Weber von nebenan liegt im Krankenhaus. Sie ist alleinerziehend, und ihre beiden Kinder sind jetzt allein. Wir müssen helfen.\n\nB: Natürlich. Lea ist acht und Paul elf, oder? Zuerst müssen wir klären, wo die Kinder übernachten. Hat Frau Weber Verwandte in der Nähe?\n\nA: Ihre Schwester wohnt in Köln, sie kann aber erst am Wochenende kommen. Bis dahin könnten die Kinder abwechselnd bei uns schlafen. Ich habe ein Gästezimmer.\n\nB: Ich glaube, es ist besser, wenn die Kinder zusammenbleiben. In so einer Situation brauchen sie einander. Sie könnten beide bei dir schlafen, und ich übernehme dafür andere Aufgaben.\n\nA: Da hast du recht, das gibt ihnen Sicherheit. Was ist mit der Schule? Die beiden gehen auf verschiedene Schulen.\n\nB: Ich fange erst um neun an zu arbeiten. Ich kann Lea morgens zur Grundschule bringen. Paul fährt ja schon allein mit dem Bus.\n\nA: Gut. Wir sollten aber die Schulen informieren, damit die Lehrer Bescheid wissen. Vielleicht sind die Kinder in den nächsten Tagen unkonzentriert.\n\nB: Stimmt. Und wer holt Lea nachmittags ab? Ihr Unterricht endet um eins.\n\nA: Montags und mittwochs kann ich das machen. An den anderen Tagen müssten wir jemanden fragen. Vielleicht kann Frau Schulz aus dem Erdgeschoss helfen, sie ist Rentnerin.\n\nB: Gute Idee, ich frage sie heute Abend. Beim Kochen und Einkaufen können wir uns abwechseln. Ich koche am Dienstag und Donnerstag, und ich mache am Samstag den Großeinkauf.\n\nA: Prima. Und wir sollten mit den Kindern ihre Mutter im Krankenhaus besuchen, wenn es erlaubt ist. Das ist für alle wichtig.\n\nB: Unbedingt. Ich rufe im Krankenhaus an und frage nach den Besuchszeiten. Also: Die Kinder schlafen bei dir, ich bringe Lea zur Schule, Frau Schulz hilft beim Abholen, Kochen teilen wir uns, und am Wochenende kommt die Tante.\n\nA: Genau. Ich schreibe alles auf einen Plan und hänge ihn bei mir an den Kühlschrank, damit die Kinder auch Bescheid wissen.",
  },
  {
    title: "Straßenfest mit den Nachbarn organisieren",
    body: "In vielen deutschen Städten gibt es im Sommer Straßenfeste. Oft werden diese Feste von allen Nachbarn einer Straße organisiert, auch wenn sie sich nicht oder nur wenig kennen. Bänke und Tische werden auf der Straße aufgestellt, und alle Nachbarn feiern zusammen bei selbst gemachtem Essen, Musik und Spielen für die Kinder. Ein solches Straßenfest kann von morgens bis abends oder auch nur ein paar Stunden dauern. Sie finden diese Idee sehr schön und möchten auch in Ihrer Straße ein Fest mit allen Nachbarn organisieren. Sammeln Sie Ideen für das Fest und teilen Sie die Aufgaben unter sich auf. Sie haben insgesamt 6 Minuten Zeit.",
    modelAnswer: "A: Ich finde die Idee eines Straßenfestes toll. In unserer Straße kennen sich die meisten Nachbarn kaum. So ein Fest wäre eine gute Gelegenheit, das zu ändern.\n\nB: Das sehe ich auch so. Wir haben nur sechs Minuten, also sammeln wir schnell Ideen. Wann soll das Fest stattfinden?\n\nA: Ich schlage einen Samstag im Juli vor, nachmittags ab drei Uhr bis etwa zehn Uhr abends. Dann können Familien mit Kindern und Berufstätige kommen.\n\nB: Einverstanden. Für das Essen könnte jeder Haushalt etwas Selbstgemachtes mitbringen, zum Beispiel einen Salat oder Kuchen. Und wir stellen einen Grill auf.\n\nA: Gute Idee. Für die Kinder brauchen wir Spiele: Sackhüpfen, Kinderschminken, vielleicht Straßenmalkreide. Und für die Erwachsenen etwas Musik.\n\nB: Musik ja, aber nicht zu laut und nur bis zehn Uhr, sonst beschweren sich die Nachbarn, die nicht mitfeiern.\n\nA: Richtig. Außerdem müssen wir die Straße sperren lassen. Dafür braucht man eine Genehmigung von der Stadt.\n\nB: Das übernehme ich, ich kenne mich mit Anträgen aus. Und Tische und Bänke? Die Kirchengemeinde verleiht doch Bierzeltgarnituren.\n\nA: Stimmt, ich frage dort nach. Und wie laden wir die Nachbarn ein? Ich würde einen Zettel in jeden Briefkasten werfen und am Eingang jedes Hauses einen Aushang machen.\n\nB: Gut. Wir sollten auch eine Liste machen, in die sich die Leute eintragen können: wer was mitbringt und wer beim Auf- und Abbau hilft.\n\nA: Sehr gut, so verteilt sich die Arbeit auf viele Schultern. Dann fassen wir zusammen: Ich kümmere mich um die Einladungen, die Tische und die Kinderspiele.\n\nB: Und ich um die Genehmigung, den Grill und die Musik. Die Helferliste hängen wir zusammen auf.\n\nA: Perfekt. Ich freue mich schon darauf, endlich alle Nachbarn kennenzulernen.",
  },
  {
    title: "Infotag zum Thema Neue Medien organisieren",
    body: "An einem Bildungsinstitut in Ihrer Stadt soll ein Infotag zum Thema „Neue Medien: Internet, Handys/Smartphones und mehr“ stattfinden. Sie sollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Denken Sie beispielsweise an Informationsmaterial oder Poster, Vorträge/Präsentationen, aber auch an Werbung für den Infotag.",
    modelAnswer: "A: Das Bildungsinstitut plant einen Infotag zum Thema „Neue Medien“. Wir sollen bei der Planung helfen. Welche Themen sollten wir unbedingt aufgreifen?\n\nB: Ich denke, Sicherheit im Internet ist das wichtigste Thema: sichere Passwörter, Betrug per E-Mail und der Schutz persönlicher Daten. Davon sind alle Altersgruppen betroffen.\n\nA: Einverstanden. Ein zweites Thema könnte die Mediennutzung von Kindern und Jugendlichen sein. Viele Eltern fragen sich, wie viel Zeit am Smartphone in Ordnung ist.\n\nB: Ja, dafür könnten wir eine Medienpädagogin für einen Vortrag einladen. Für die Sicherheit im Internet wäre ein Experte von der Verbraucherzentrale gut.\n\nA: Neben den Vorträgen sollten die Besucher aber auch praktisch etwas lernen. Ich denke an kleine Workshops, zum Beispiel: Wie richte ich mein Smartphone sicher ein?\n\nB: Das finde ich wichtig, vor allem für ältere Menschen. Wir könnten auch eine Sprechstunde anbieten, in der man persönliche Fragen stellen kann.\n\nA: Und als Informationsmaterial schlage ich Poster mit einfachen Tipps vor, zum Beispiel „Fünf Regeln für sichere Passwörter“. Dazu ein kurzes Faltblatt zum Mitnehmen.\n\nB: Gut, aber die Texte sollten wirklich einfach sein. Viele Menschen kennen die Fachbegriffe nicht. Vielleicht auch in mehreren Sprachen, wenn möglich.\n\nA: Das ist ein guter Punkt. Jetzt zur Werbung: Wir könnten Plakate in Bibliotheken, Schulen und Seniorentreffs aufhängen und den Termin in der Lokalzeitung ankündigen.\n\nB: Und natürlich in den sozialen Medien – das passt ja zum Thema. Die Schulen könnten die Information auch an die Eltern weiterleiten.\n\nA: Super. Wer macht was? Ich kümmere mich um die Referenten und die Workshops.\n\nB: Dann übernehme ich die Poster, das Faltblatt und die Werbung. Also: zwei Vorträge, praktische Workshops, eine Sprechstunde, einfache Materialien und Werbung in der Stadt und online.\n\nA: Genau. Lass uns nächste Woche einen Zeitplan für den Tag erstellen.",
  },
  {
    title: "Theaterstück für einen wohltätigen Zweck organisieren",
    body: "Sie organisieren ein Theaterstück und wollen die Einnahmen für einen wohltätigen Zweck spenden. Sie sollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Planen Sie gemeinsam, was Sie organisieren können.",
    modelAnswer: "A: Wir wollen ein Theaterstück aufführen und die Einnahmen spenden. Zuerst sollten wir entscheiden, wem das Geld zugutekommen soll. Hast du einen Vorschlag?\n\nB: Ich würde ein Projekt in unserer Stadt unterstützen, zum Beispiel die Tafel oder ein Frauenhaus. Dann sehen die Zuschauer, dass das Geld direkt hier hilft.\n\nA: Gute Idee. Ich bin für die Tafel, weil sie vielen Familien hilft. Und welches Stück spielen wir? Es sollte nicht zu lang und nicht zu schwierig sein.\n\nB: Ich würde eine Komödie wählen. Die Leute kommen lieber, wenn sie lachen können. Vielleicht gibt es eine kurze Komödie, für die man keine teuren Rechte bezahlen muss.\n\nA: Daran habe ich nicht gedacht. Das müssen wir unbedingt prüfen. Als Schauspieler könnten wir Freunde und Leute aus dem Sprachkurs fragen. Wir brauchen auch jemanden für Licht und Ton.\n\nB: Und einen Ort. Die Aula des Gymnasiums wäre gut. Dort gibt es eine Bühne und genug Plätze. Vielleicht bekommen wir sie kostenlos, wenn wir erklären, dass es für einen guten Zweck ist.\n\nA: Das hoffe ich. Was die Eintrittskarten betrifft: Wir könnten zehn Euro verlangen und für Kinder fünf. In der Pause verkaufen wir Getränke und Kuchen, das bringt zusätzliches Geld.\n\nB: Gut. Wir sollten auch lokale Geschäfte fragen, ob sie Preise für eine Tombola spenden. Das macht den Abend noch attraktiver.\n\nA: Und Werbung brauchen wir natürlich: Plakate, ein Artikel in der Lokalzeitung und Beiträge in den sozialen Medien. Wichtig ist, dass überall steht, wofür das Geld gespendet wird.\n\nB: Genau. Für die Proben brauchen wir ungefähr zwei Monate, wenn wir einmal pro Woche üben. Dann wäre die Aufführung Ende Mai.\n\nA: Einverstanden. Ich suche das Stück aus und kläre die Rechte. Kannst du dich um die Aula und die Tombola kümmern?\n\nB: Ja. Und die Schauspieler suchen wir gemeinsam. Also: Komödie für die Tafel, Aufführung Ende Mai in der Aula, Karten für zehn Euro, Pausenverkauf und Tombola.\n\nA: Klingt nach einem guten Plan. Hoffentlich wird es ausverkauft!",
  },
  {
    title: "Blutspendeaktion organisieren",
    body: "In einem Gesundheitszentrum in Ihrer Stadt soll eine Blutspendeaktion stattfinden. Sie sollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Denken Sie beispielsweise an Informationsmaterial oder Poster. Planen Sie gemeinsam, was Sie organisieren können.",
    modelAnswer: "A: Im Gesundheitszentrum soll eine Blutspendeaktion stattfinden. Das Wichtigste ist wohl, dass möglichst viele Menschen kommen. Wie erreichen wir sie?\n\nB: Viele wissen gar nicht, wie einfach Blutspenden ist, oder sie haben Angst davor. Deshalb würde ich mit Informationen beginnen: Wer darf spenden, wie lange dauert es, tut es weh?\n\nA: Genau. Wir könnten ein Faltblatt mit den häufigsten Fragen und Antworten machen. Und Poster mit einem kurzen, starken Satz, zum Beispiel: „Eine Spende kann bis zu drei Leben retten.“\n\nB: Das ist gut, aber wir sollten prüfen, ob diese Zahl stimmt. Am besten fragen wir beim Blutspendedienst nach. Die haben bestimmt auch fertiges Material, das wir benutzen können.\n\nA: Richtig, das spart Arbeit, und die Informationen sind dann zuverlässig. Wo hängen wir die Poster auf?\n\nB: In Arztpraxen, Apotheken, an der Universität und in großen Firmen. Junge Leute erreicht man außerdem gut über die sozialen Medien.\n\nA: Und wir könnten Firmen fragen, ob ihre Mitarbeiter während der Arbeitszeit zur Spende gehen dürfen. Das würde sicher mehr Leute motivieren.\n\nB: Gute Idee. Am Tag selbst sollten wir für eine angenehme Atmosphäre sorgen: Getränke und ein kleiner Imbiss nach der Spende, das ist ja wichtig für den Kreislauf.\n\nA: Und vielleicht ein kleines Dankeschön, zum Beispiel einen Gutschein von einem Café in der Nähe. Wir müssten nur jemanden finden, der das sponsert.\n\nB: Ich frage beim Café an der Ecke. Wichtig ist auch, dass man online einen Termin buchen kann. Dann gibt es keine langen Wartezeiten.\n\nA: Stimmt, Warten schreckt viele ab. Ich kümmere mich um die Plakate und die Kontakte zu den Firmen.\n\nB: Und ich spreche mit dem Blutspendedienst über das Material und die Online-Termine und organisiere den Imbiss. Also: Information gegen die Angst, Poster und Social Media, Firmen ins Boot holen, Imbiss, Dankeschön und Online-Termine.\n\nA: Sehr gut. Hoffentlich kommen viele Erstspender.",
  },
  {
    title: "Programm für einen kranken Freund im Krankenhaus planen",
    body: "Ihr Freund Valentin hat sich das Bein gebrochen und muss noch eine Woche im Krankenhaus bleiben. Er langweilt sich, weil er nicht herumlaufen darf. Überlegen Sie, wie Sie ihn aufmuntern können. Diskutieren Sie Ihre Ideen mit Ihrem Partner / Ihrer Partnerin und denken Sie sich gemeinsam einen Plan für die Woche aus.",
    modelAnswer: "A: Valentin muss noch eine ganze Woche im Krankenhaus bleiben und langweilt sich furchtbar. Wir sollten ihn aufmuntern. Was meinst du?\n\nB: Unbedingt. Am wichtigsten ist, dass er nicht so viel allein ist. Wir könnten einen Besuchsplan machen, damit jeden Tag jemand kommt.\n\nA: Gute Idee. Aber nicht zu viele Leute auf einmal, sonst stören wir seine Zimmernachbarn und er wird zu müde. Höchstens zwei Besucher pro Tag.\n\nB: Einverstanden. Was könnten wir mitbringen? Ich würde ihm Bücher oder Zeitschriften bringen. Er liest doch gern Krimis.\n\nA: Und Spiele! Wir könnten Karten oder ein Brettspiel mitnehmen und mit ihm spielen. Das macht mehr Spaß, als nur am Bett zu sitzen.\n\nB: Stimmt. Außerdem könnten wir ihm ein Tablet mit Filmen und Serien leihen. Ich habe eins, das ich gerade nicht brauche. Kopfhörer nicht vergessen, wegen der anderen Patienten.\n\nA: Sehr gut. Vielleicht kann er auch an die frische Luft. Wenn der Arzt es erlaubt, könnten wir ihn im Rollstuhl in den Krankenhauspark schieben.\n\nB: Das wäre schön, aber das müssen wir vorher mit der Station klären. Und beim Essen? Krankenhausessen ist oft nicht so lecker. Wir könnten ihm einmal sein Lieblingsgericht mitbringen.\n\nA: Auch das sollten wir lieber vorher fragen, vielleicht muss er eine Diät einhalten. Und für die Abende könnten wir einen Videoanruf mit seinen Freunden organisieren.\n\nB: Gute Idee. Dann machen wir einen Plan: Montag bringe ich das Tablet und Bücher, Dienstag kommst du mit Spielen, Mittwoch kommen Anna und Tim, Donnerstag gehen wir in den Park, wenn es erlaubt ist.\n\nA: Freitag bringe ich sein Lieblingsessen, falls der Arzt einverstanden ist, und am Wochenende machen wir den Videoanruf mit allen Freunden.\n\nB: Perfekt. Ich schreibe den Plan in unsere Gruppe, damit sich alle eintragen können.\n\nA: Und ich frage morgen auf der Station nach Besuchszeiten, Park und Essen. Valentin wird sich bestimmt freuen.",
  },
  {
    title: "Tipps für ein Vorstellungsgespräch geben",
    body: "Ihr Freund hat ein wichtiges Vorstellungsgespräch. Überlegen Sie, welche Tipps Sie ihm für einen guten ersten Eindruck geben können, und machen Sie Ihrem Partner / Ihrer Partnerin Vorschläge.",
    modelAnswer: "A: Jan hat nächste Woche ein Vorstellungsgespräch bei einer großen Versicherung. Er ist sehr nervös. Welche Tipps könnten wir ihm geben?\n\nB: Das Wichtigste ist eine gute Vorbereitung. Er sollte sich genau über die Firma informieren: Was bietet sie an, wie groß ist sie, welche Werte hat sie? Dann kann er im Gespräch zeigen, dass er sich wirklich interessiert.\n\nA: Genau. Und er sollte typische Fragen üben, zum Beispiel „Was sind Ihre Stärken und Schwächen?“ oder „Warum möchten Sie bei uns arbeiten?“. Wir könnten mit ihm ein Probegespräch machen.\n\nB: Das ist eine sehr gute Idee. Einer von uns spielt den Chef, der andere beobachtet und gibt danach Feedback, zum Beispiel zur Körpersprache.\n\nA: Körpersprache ist wichtig: Blickkontakt halten, nicht mit den Armen vor der Brust sitzen und am Anfang freundlich lächeln. Der erste Eindruck entsteht in wenigen Sekunden.\n\nB: Deshalb ist auch die Kleidung wichtig. Bei einer Versicherung sollte er eher formell gekleidet sein, also Anzug oder zumindest Hemd und Sakko.\n\nA: Ja, aber er sollte sich darin wohlfühlen. Wenn er nie einen Anzug trägt, wirkt er vielleicht steif. Am besten probiert er die Kleidung vorher einmal einen ganzen Tag lang aus.\n\nB: Guter Punkt. Und natürlich Pünktlichkeit: lieber zehn Minuten zu früh als eine Minute zu spät. Er sollte den Weg vorher einmal abfahren.\n\nA: Außerdem sollte er selbst ein, zwei Fragen vorbereiten, zum Beispiel zur Einarbeitung oder zum Team. Das zeigt Interesse.\n\nB: Aber er sollte im ersten Gespräch nicht gleich nach Urlaub und Gehalt fragen, das wirkt nicht so gut – es sei denn, man fragt ihn danach.\n\nA: Einverstanden. Wann machen wir das Probegespräch mit ihm? Ich hätte am Mittwochabend Zeit.\n\nB: Mittwoch passt mir auch. Ich bereite die Fragen vor, du achtest auf die Körpersprache und gibst ihm danach Tipps.\n\nA: Gut. Also: über die Firma informieren, Fragen üben, passende Kleidung, pünktlich sein, eigene Fragen stellen – und am Mittwoch üben wir mit ihm.",
  },
  {
    title: "Buchpräsentation im Kurs planen",
    body: "Sie sollen gemeinsam ein Buch in Ihrer Klasse vorstellen. Überlegen Sie, welches Buch Sie präsentieren möchten, wie Sie die Präsentation strukturieren (kapitelweise, gesamt) und wer von Ihnen welche Schwerpunkte übernehmen soll (Inhalt, Interpretation, Hintergrundinformationen). Überlegen Sie auch, ob Sie aus dem Buch vorlesen möchten und ob Sie Handzettel (mit welchem Inhalt?) erstellen und verteilen möchten. Planen Sie gemeinsam, was Sie tun wollen.",
    modelAnswer: "A: Wir sollen zusammen ein Buch im Kurs vorstellen. Ich würde gern „Tschick“ von Wolfgang Herrndorf nehmen. Kennst du das?\n\nB: Ja, das habe ich gelesen. Zwei vierzehnjährige Jungen fahren in den Sommerferien mit einem gestohlenen Auto durch Ostdeutschland. Das Buch ist lustig, aber auch berührend. Ich finde, das passt gut, weil die Sprache nicht zu schwer ist.\n\nA: Genau. Wie wollen wir die Präsentation aufbauen? Kapitelweise wäre zu lang, das Buch hat fast fünfzig Kapitel. Ich würde das Buch als Ganzes vorstellen.\n\nB: Einverstanden. Wir könnten mit den Hintergrundinformationen anfangen: wer der Autor ist, wann das Buch erschienen ist und dass es auch verfilmt wurde.\n\nA: Das kannst du gern übernehmen. Ich würde dann den Inhalt vorstellen, also die Hauptfiguren und die wichtigsten Stationen der Reise – ohne das Ende zu verraten.\n\nB: Gut, dann bleibt noch die Interpretation. Darüber sollten wir gemeinsam sprechen: Es geht um Freundschaft, um Außenseiter und darum, erwachsen zu werden. Jeder von uns könnte ein Thema erklären.\n\nA: Das finde ich gut, so sprechen wir beide gleich viel. Sollen wir auch vorlesen?\n\nB: Ja, eine kurze Stelle von höchstens zwei Minuten. Das macht neugierig. Ich würde die Szene nehmen, in der die beiden losfahren.\n\nA: Einverstanden, aber wir sollten vorher schwierige Wörter erklären, damit alle mitkommen. Dafür wäre ein Handzettel praktisch.\n\nB: Was soll auf dem Handzettel stehen? Ich schlage vor: Angaben zum Autor, die Hauptfiguren, eine kurze Inhaltsangabe und ein kleines Glossar mit fünf, sechs Wörtern.\n\nA: Perfekt. Und am Ende könnten wir eine Frage an die Klasse stellen, zum Beispiel: „Würdet ihr so eine Reise machen?“ Dann gibt es noch eine kleine Diskussion.\n\nB: Schöne Idee. Ich mache die Hintergrundinformationen und den Handzettel, du den Inhalt und die Abschlussfrage, und die Interpretation teilen wir.\n\nA: Abgemacht. Lass uns die Präsentation am Freitag einmal zusammen üben.",
  },
  {
    title: "Kinobesuch zum Kursabschluss planen",
    body: "Nächsten Freitag ist der letzte Tag des Deutschkurses, und Sie wollen zusammen ins Kino gehen. Schmieden Sie mit Ihrem Partner / Ihrer Partnerin anhand des aktuellen Kinoprogramms einen Plan. Überlegen Sie, was Sie machen können, und machen Sie gemeinsam Vorschläge.",
    modelAnswer: "A: Am Freitag ist unser letzter Kurstag, und wir wollen zusammen ins Kino. Ich habe mir das Programm angesehen. Es laufen eine deutsche Komödie, ein Actionfilm und ein Dokumentarfilm über Berlin.\n\nB: Ich wäre für die deutsche Komödie. Dann üben wir noch einmal Deutsch, und eine Komödie passt gut zu einem fröhlichen Abschluss.\n\nA: Das finde ich auch. Allerdings sprechen die Schauspieler in Komödien oft schnell und benutzen viel Umgangssprache. Gibt es eine Vorstellung mit deutschen Untertiteln?\n\nB: Ja, um 18 Uhr gibt es eine Vorstellung mit Untertiteln. Das wäre ideal. Dann verstehen auch die, die noch nicht so sicher sind.\n\nA: Gut. 18 Uhr ist auch eine gute Zeit, weil der Kurs um 16 Uhr endet. Was machen wir in den zwei Stunden dazwischen?\n\nB: Wir könnten vorher zusammen etwas essen gehen. In der Nähe des Kinos gibt es eine Pizzeria, die nicht teuer ist.\n\nA: Oder wir machen ein kleines Abschlussfest im Kursraum und gehen dann gemeinsam zum Kino. Dann kann jeder etwas mitbringen, und wir sparen Geld.\n\nB: Das ist auch eine gute Idee, aber dann müssen wir danach aufräumen und kommen vielleicht zu spät. Ich glaube, die Pizzeria ist einfacher.\n\nA: Okay, überzeugt. Wegen der Karten: Wir sollten sie vorher reservieren, damit wir nebeneinander sitzen. Vielleicht gibt es auch einen Gruppenrabatt.\n\nB: Ich rufe morgen beim Kino an und frage danach. Und wir sollten unsere Lehrerin einladen – sie war schließlich die ganze Zeit für uns da.\n\nA: Unbedingt! Und nach dem Film könnten wir noch kurz über den Film sprechen. Das wäre die letzte Deutschübung.\n\nB: (lacht) Typisch Deutschkurs. Also: Komödie mit Untertiteln um 18 Uhr, vorher Pizzeria, ich reserviere die Karten, du fragst in der Pizzeria nach einem Tisch, und wir laden die Lehrerin ein.\n\nA: Super, ich schreibe es gleich in die Kursgruppe.",
  },
  {
    title: "Besuch im Kinderkrankenhaus organisieren",
    body: "Sie organisieren einen Besuch im Kinderkrankenhaus und sollen bei der Planung helfen. Überlegen Sie, wie der Besuch im Kinderkrankenhaus ablaufen sollte. Entwickeln Sie dann gemeinsam einen Plan, wie Sie den Kindern eine Freude machen können.",
    modelAnswer: "A: Wir sollen einen Besuch im Kinderkrankenhaus planen. Ich finde, zuerst müssen wir mit der Station sprechen. Wir können nicht einfach mit einer großen Gruppe kommen.\n\nB: Da hast du völlig recht. Die Kinder sind krank, manche dürfen vielleicht keinen Besuch haben oder müssen sich viel ausruhen. Die Ärzte und Pflegekräfte wissen am besten, was möglich ist.\n\nA: Genau. Außerdem müssen wir an die Hygiene denken: Hände desinfizieren, und wer erkältet ist, bleibt zu Hause.\n\nB: Richtig. Und wie können wir den Kindern eine Freude machen? Ich dachte an ein Kasperletheater oder einen Zauberer. Darüber freuen sich Kinder in jedem Alter.\n\nA: Gute Idee, aber es gibt bestimmt auch Kinder, die nicht aus dem Bett aufstehen dürfen. Für sie könnten wir in die Zimmer gehen und vorlesen oder etwas basteln.\n\nB: Stimmt, wir brauchen also zwei Angebote: eine Vorstellung im Spielzimmer und kleine Besuche in den Zimmern. Wir könnten auch kleine Geschenke mitbringen, zum Beispiel Malbücher oder Kuscheltiere.\n\nA: Bei Geschenken müssen wir vorsichtig sein. Kuscheltiere sind wegen der Hygiene vielleicht nicht erlaubt. Malbücher und Buntstifte sind sicher unproblematischer.\n\nB: Das fragen wir am besten auch auf der Station. Wann wäre ein guter Zeitpunkt für den Besuch?\n\nA: Ich würde einen Nachmittag vorschlagen, nicht zu lang, vielleicht anderthalb Stunden. Morgens sind meistens Untersuchungen.\n\nB: Gut. Und wer macht mit? Ich kenne jemanden aus meinem Sportverein, der zaubern kann. Ich frage ihn.\n\nA: Super. Dann kümmere ich mich um das Gespräch mit der Station und um die Malbücher. Wir sollten auch fragen, ob die Eltern dabei sein dürfen.\n\nB: Gute Idee. Also: Absprache mit der Station, Zaubervorstellung im Spielzimmer, Vorlesen und Basteln in den Zimmern, Malbücher als Geschenk, Besuch an einem Nachmittag.\n\nA: Ich bin sicher, die Kinder werden sich sehr freuen.",
  },
  {
    title: "Spielemesse organisieren",
    body: "In einem Kulturzentrum in Ihrer Stadt soll eine Spielemesse stattfinden. Sie sollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Denken Sie beispielsweise an Informationsmaterial oder Poster.",
    modelAnswer: "A: Im Kulturzentrum soll eine Spielemesse stattfinden, und wir helfen bei der Planung. Zuerst: Für wen soll die Messe sein? Für Familien oder eher für Erwachsene?\n\nB: Ich würde sie für alle Altersgruppen öffnen. Brettspiele sind gerade sehr beliebt, auch bei Erwachsenen. Wir könnten verschiedene Bereiche einrichten: Kinderspiele, Familienspiele und Strategiespiele.\n\nA: Gute Idee, dann findet jeder etwas. An jedem Tisch sollte jemand sein, der die Spiele erklärt. Spielregeln zu lesen dauert oft zu lange.\n\nB: Stimmt. Vielleicht helfen uns Spieleverlage oder Spielwarengeschäfte aus der Region. Sie stellen ihre neuen Spiele vor und bringen Personal mit.\n\nA: Und für die Geschäfte ist es gleichzeitig Werbung. Zusätzlich könnten wir ein kleines Turnier organisieren, zum Beispiel im Schach oder in einem bekannten Kartenspiel.\n\nB: Ein Turnier ist spannend, aber dann brauchen wir Preise. Die Geschäfte könnten Spiele als Preise spenden.\n\nA: Und was ist mit dem Informationsmaterial? Ich schlage einen Plan des Kulturzentrums vor, auf dem man sieht, welches Spiel wo steht, und für jedes Spiel eine kleine Karte mit Alter, Spieldauer und Spielerzahl.\n\nB: Sehr praktisch. Für die Werbung brauchen wir Poster. Ich würde sie bunt gestalten, mit großen Würfeln oder Spielfiguren, damit man sofort sieht, worum es geht.\n\nA: Die Poster könnten wir in Schulen, Bibliotheken und Cafés aufhängen. Und wir sollten den Eintritt niedrig halten, Kinder vielleicht kostenlos.\n\nB: Einverstanden. Für Essen und Trinken sorgt hoffentlich das Café im Kulturzentrum. Das frage ich nach.\n\nA: Gut. Ich kümmere mich um die Verlage und Geschäfte und um das Turnier. Kannst du die Poster und den Plan übernehmen?\n\nB: Ja, gern. Also: Bereiche für alle Altersgruppen, Erklärer an jedem Tisch, ein Turnier mit gespendeten Preisen, ein Plan und Spielkarten als Material und bunte Poster als Werbung.\n\nA: Klingt gut. Ich glaube, das wird ein voller Erfolg.",
  },
  {
    title: "Bücherspendenaktion für die Bibliothek organisieren",
    body: "Sie organisieren eine Veranstaltung, bei der Bücherspenden für die Bibliothek in Ihrer Straße gesammelt werden. Sammeln Sie Ideen für diese gemeinsame Aktion und teilen Sie die Aufgaben unter sich auf.",
    modelAnswer: "A: Die kleine Bibliothek in unserer Straße braucht neue Bücher. Wir wollen eine Aktion organisieren, bei der Leute Bücher spenden. Welche Ideen hast du?\n\nB: Ich dachte an einen Büchertag vor der Bibliothek. Die Leute bringen gut erhaltene Bücher, und dafür gibt es Kaffee und Kuchen. So wird es ein kleines Fest.\n\nA: Schön. Wir sollten aber vorher mit der Bibliothek klären, welche Bücher sie überhaupt brauchen. Wahrscheinlich keine alten Lexika, sondern eher Kinderbücher und aktuelle Romane.\n\nB: Stimmt, sonst haben wir am Ende Kisten voller Bücher, die niemand will. Wir könnten eine Wunschliste der Bibliothek auf die Einladung drucken.\n\nA: Gute Idee. Und was passiert mit den Büchern, die nicht passen? Wir könnten sie auf einem Bücherflohmarkt verkaufen und mit dem Geld neue Bücher für die Bibliothek kaufen.\n\nB: Das ist clever. Für die Kinder könnten wir eine Vorlesestunde anbieten. Vielleicht liest eine bekannte Person aus unserem Viertel vor, zum Beispiel die Buchhändlerin oder ein Lehrer.\n\nA: Das lockt bestimmt Familien an. Wann soll der Büchertag stattfinden?\n\nB: An einem Samstagvormittag im Herbst, wenn die Leute wieder mehr lesen. Wir brauchen Tische, Kisten und ein paar Helfer zum Sortieren.\n\nA: Ich frage die Nachbarn, ob sie Tische und Kisten leihen, und hänge Plakate im Treppenhaus und in den Geschäften auf.\n\nB: Dann spreche ich mit der Bibliothek über die Wunschliste und frage die Buchhändlerin wegen der Vorlesestunde. Und den Kuchen backen wir gemeinsam?\n\nA: Abgemacht. Wir sollten auch ein Schild aufstellen, auf dem steht, wie viele Bücher schon gespendet wurden. Das motiviert.\n\nB: Schöne Idee. Also: Büchertag am Samstagvormittag, Wunschliste auf der Einladung, Flohmarkt für die übrigen Bücher, Vorlesestunde für Kinder, Kaffee und Kuchen.\n\nA: Genau. Und ich übernehme die Plakate und die Tische, du die Bibliothek und die Vorlesestunde.",
  },
  {
    title: "Ausstellung über das eigene Land organisieren",
    body: "In einem Kulturzentrum in Ihrer Stadt soll eine Ausstellung über Ihr Land stattfinden. Sie wollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Denken Sie beispielsweise an Informationsmaterial oder Poster.",
    modelAnswer: "A: Das Kulturzentrum plant eine Ausstellung über mein Heimatland, Marokko, und hat uns um Hilfe gebeten. Was sollten die Besucher deiner Meinung nach sehen?\n\nB: Ich würde zeigen, wie vielfältig das Land ist: die Städte, die Wüste, das Atlasgebirge und die Küste. Große Fotos wirken da am besten.\n\nA: Ja, und neben den Landschaften sollten wir auch das Alltagsleben zeigen: Märkte, Familienleben, Feste. Sonst bekommen die Leute nur ein Bild wie aus einem Reiseprospekt.\n\nB: Guter Punkt. Ich habe einen Bekannten, der fotografiert. Vielleicht hat er Bilder aus dem Alltag, die wir verwenden dürfen.\n\nA: Das wäre toll. Für das Informationsmaterial schlage ich kurze Texte neben den Fotos vor, auf Deutsch und vielleicht auch auf Arabisch und Französisch. Viele Besucher werden auch Marokkaner aus der Stadt sein.\n\nB: Gute Idee. Und ein Poster mit einer Karte und den wichtigsten Fakten: Hauptstadt, Sprachen, Einwohnerzahl, Klima. Das hilft beim Überblick.\n\nA: Die Zahlen müssen wir aber genau prüfen, damit nichts Falsches an der Wand steht. Ich suche aktuelle Angaben aus zuverlässigen Quellen.\n\nB: Sehr gut. Damit die Ausstellung lebendig wird, könnten wir auch Gegenstände zeigen, zum Beispiel Teppiche, Keramik oder eine Teekanne – vielleicht mit einer Teezeremonie am Eröffnungsabend.\n\nA: Oh ja, Pfefferminztee gehört einfach dazu. Und vielleicht Musik und ein paar typische Süßigkeiten. Dann kommen die Besucher auch ins Gespräch.\n\nB: Für die Werbung machen wir Plakate mit einem schönen Foto und dem Datum der Eröffnung. Ich würde sie in der Stadtbibliothek, in Cafés und an der Volkshochschule aufhängen.\n\nA: Einverstanden. Ich kümmere mich um die Texte, die Fakten und die Teezeremonie.\n\nB: Dann übernehme ich die Fotos, die Gegenstände und die Plakate. Also: Landschaften und Alltag auf Fotos, mehrsprachige Texte, Infoposter, Gegenstände zum Anschauen und ein Eröffnungsabend mit Tee und Musik.\n\nA: Ich freue mich schon. So können die Leute mein Land ein bisschen kennenlernen.",
  },
  {
    title: "Infotag zum Thema Lernen mit Musik organisieren",
    body: "Ihre Sprachschule möchte einen Infotag zum Thema „Lernen mit Musik“ durchführen. Sie sollen bei der Planung helfen. Überlegen Sie, was Sie tun können, und denken Sie z. B. auch an Unterrichtsbeispiele. Planen Sie gemeinsam, was zu tun ist.",
    modelAnswer: "A: Unsere Sprachschule plant einen Infotag „Lernen mit Musik“. Wir sollen helfen. Ich finde das Thema spannend, weil ich selbst viel mit Liedern lerne. Wie fangen wir an?\n\nB: Ich würde mit einem kurzen Vortrag beginnen, warum Musik beim Lernen hilft. Man merkt sich Wörter und Sätze leichter, wenn sie eine Melodie haben, und man übt gleichzeitig die Aussprache.\n\nA: Das stimmt. Den Vortrag könnte eine Lehrerin halten, die schon mit Musik unterrichtet. Danach sollten die Besucher aber selbst etwas ausprobieren, sonst bleibt es zu theoretisch.\n\nB: Genau, wir brauchen Unterrichtsbeispiele. Zum Beispiel einen Lückentext zu einem deutschen Lied: Man hört das Lied und ergänzt die fehlenden Wörter.\n\nA: Das ist ein Klassiker, der immer funktioniert. Für Anfänger könnten wir einfache Lieder nehmen, zum Beispiel Kinderlieder, und für Fortgeschrittene aktuelle Popsongs.\n\nB: Gute Idee. Ein zweites Beispiel: Grammatik mit Musik. Es gibt Lieder, in denen viele Verben im Perfekt oder Präpositionen vorkommen. Damit kann man Strukturen wiederholen.\n\nA: Und vielleicht ein gemeinsames Singen am Ende. Das macht Spaß und nimmt die Angst vor dem Sprechen. Allerdings singen nicht alle gern vor anderen.\n\nB: Dann machen wir es freiwillig, ganz locker. Wer nicht singen will, kann mitklatschen. Wir sollten auch eine Liste mit Liedern und Apps zum Mitnehmen vorbereiten.\n\nA: Bei den Liedern müssen wir an die Rechte denken. Für den Unterricht in der Schule ist das meistens erlaubt, aber wir sollten das mit der Schulleitung klären.\n\nB: Richtig, das frage ich nach. Und die Technik: Wir brauchen gute Lautsprecher und einen Beamer für die Liedtexte.\n\nA: Ich kümmere mich um die Technik und bereite den Lückentext vor. Kannst du die Lehrerin für den Vortrag fragen und die Liste mit Liedern und Apps erstellen?\n\nB: Ja, gern. Also: Vortrag über Lernen mit Musik, zwei Unterrichtsbeispiele – Lückentext und Grammatik mit Liedern –, freiwilliges Singen und eine Liste zum Mitnehmen.\n\nA: Perfekt. Das wird ein Infotag, an dem man auch etwas lernt.",
  },
  {
    title: "Einem Kind mit schlechten Schulnoten helfen",
    body: "Das dreizehnjährige Kind eines Freundes hat schlechte Noten in der Schule. Überlegen Sie, was Sie tun können, um ihm zu helfen, seine Noten zu verbessern. Entwickeln Sie dann gemeinsam einen Plan, wie das Kind in der Schule erfolgreicher werden kann.",
    modelAnswer: "A: Die Tochter von Markus, Mia, ist dreizehn und hat in der Schule schlechte Noten, vor allem in Mathe und Englisch. Markus hat uns um Rat gefragt. Was meinst du, wie können wir helfen?\n\nB: Zuerst sollten wir herausfinden, warum ihre Noten schlechter geworden sind. Versteht sie den Stoff nicht, oder hat sie gerade andere Probleme, zum Beispiel mit Freunden?\n\nA: Das ist ein wichtiger Punkt. In dem Alter verändert sich viel. Markus sollte in Ruhe mit ihr sprechen, ohne Vorwürfe, und vielleicht auch mit den Lehrern.\n\nB: Genau. Wenn es am Stoff liegt, könnten wir selbst helfen. Ich bin ziemlich gut in Mathe. Ich könnte zweimal pro Woche mit ihr üben.\n\nA: Das wäre toll. Und für Englisch? Ich spreche zwar gut Englisch, aber ich weiß nicht, ob ich es gut erklären kann. Vielleicht wäre eine Nachhilfe von einer älteren Schülerin sinnvoll. Das ist günstiger und oft lockerer.\n\nB: Gute Idee. Jugendliche lernen manchmal lieber von jemandem, der fast im gleichen Alter ist. Außerdem braucht Mia feste Lernzeiten. Ein Wochenplan könnte helfen.\n\nA: Ja, aber der Plan sollte realistisch sein und auch Freizeit enthalten. Wenn sie nur noch lernt, verliert sie die Motivation.\n\nB: Stimmt. Und das Handy sollte während der Hausaufgaben in einem anderen Zimmer liegen. Das hilft vielen Jugendlichen, sich zu konzentrieren.\n\nA: Wichtig finde ich auch, dass wir kleine Erfolge loben. Wenn sie eine bessere Note schreibt, sollten alle das merken. Das motiviert mehr als Kritik.\n\nB: Einverstanden. Also, unser Plan: Markus spricht zuerst mit Mia und den Lehrern. Ich übe dienstags und donnerstags Mathe mit ihr, für Englisch suchen wir eine Nachhilfe.\n\nA: Und ich helfe ihr, einen Wochenplan mit Lern- und Freizeiten zu machen. In sechs Wochen setzen wir uns zusammen und schauen, ob es besser geworden ist.\n\nB: Gut, dann sage ich Markus heute noch Bescheid.",
  },
  {
    title: "Sportveranstaltung für Kinder organisieren",
    body: "In Ihrer Stadt organisieren Sie eine Sportveranstaltung für Kinder. Sie sollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Planen Sie gemeinsam, was Sie organisieren können.",
    modelAnswer: "A: Wir organisieren eine Sportveranstaltung für Kinder in unserer Stadt. Ich finde, es sollte nicht um Leistung gehen, sondern um Spaß an der Bewegung. Was denkst du?\n\nB: Ganz meine Meinung. Viele Kinder bewegen sich heute zu wenig. Wenn wir einen Wettkampf machen, haben die unsportlichen Kinder gleich keine Lust mehr.\n\nA: Deshalb schlage ich verschiedene Stationen vor: Hüpfen, Werfen, Balancieren, ein Hindernisparcours. Die Kinder bekommen einen Laufzettel und an jeder Station einen Stempel.\n\nB: Gute Idee. Wer alle Stempel hat, bekommt eine Urkunde und eine kleine Medaille. So ist jedes Kind ein Gewinner.\n\nA: Genau. Für welches Alter planen wir? Ich würde sagen, von fünf bis zwölf Jahren. Für die Kleinen brauchen wir dann leichtere Stationen.\n\nB: Vielleicht machen wir zwei Bereiche, einen für Kindergartenkinder und einen für Schulkinder. Und wo findet das Ganze statt? Der Sportplatz der Gesamtschule wäre gut.\n\nA: Ja, dort gibt es auch Toiletten und eine Halle, falls es regnet. Wir müssen nur rechtzeitig bei der Schule fragen. Wir brauchen auch viele Helfer für die Stationen.\n\nB: Die Sportvereine der Stadt helfen bestimmt gern. Für sie ist das eine gute Gelegenheit, neue Mitglieder zu gewinnen. Sie könnten an einem Stand über ihr Angebot informieren.\n\nA: Das ist clever, dann profitieren alle. Wir dürfen aber die Sicherheit nicht vergessen: Ein Erste-Hilfe-Team sollte vor Ort sein, vielleicht vom Roten Kreuz.\n\nB: Unbedingt. Und Getränke, vor allem Wasser, und gesunde Snacks wie Obst. Das passt zum Thema.\n\nA: Ich kümmere mich um den Sportplatz und das Erste-Hilfe-Team. Kannst du die Vereine ansprechen und die Stationen planen?\n\nB: Klar. Also: Stationen mit Laufzettel statt Wettkampf, zwei Altersbereiche, Sportplatz der Gesamtschule, Helfer aus den Vereinen, Erste Hilfe vor Ort, Wasser und Obst.\n\nA: Super. Und am Ende bekommt jedes Kind eine Medaille.",
  },
  {
    title: "Bücherspendenaktion für die Bibliothek organisieren",
    body: "Sie organisieren eine Veranstaltung, bei der Bücherspenden für die Bibliothek in Ihrer Straße gesammelt werden. Sammeln Sie Ideen für diese gemeinsame Aktion und teilen Sie die Aufgaben unter sich auf.",
    modelAnswer: "A: Die Stadtteilbibliothek bittet um Bücherspenden. Ich hätte Lust, eine Aktion dafür zu organisieren. Diesmal vielleicht etwas anderes als einen Flohmarkt. Hast du eine Idee?\n\nB: Wie wäre es mit einer „Bücherwoche“? Eine Woche lang stellen wir in mehreren Geschäften in unserer Straße Spendenkisten auf, zum Beispiel beim Bäcker, in der Apotheke und im Supermarkt.\n\nA: Das ist praktisch, weil die Leute ihre Bücher beim Einkaufen abgeben können. Aber wir müssen die Geschäfte vorher fragen, und jemand muss die Kisten regelmäßig leeren.\n\nB: Das könnten wir abwechselnd machen, jeden zweiten Tag. Auf die Kisten kleben wir einen Zettel, welche Bücher willkommen sind: Kinderbücher, Jugendbücher, Romane der letzten zehn Jahre.\n\nA: Gut. Und zum Abschluss der Woche könnten wir eine kleine Veranstaltung in der Bibliothek machen, zum Beispiel einen Leseabend, bei dem Nachbarn ihr Lieblingsbuch vorstellen.\n\nB: Das gefällt mir. So lernen sich die Nachbarn kennen, und die Bibliothek bekommt neue Besucher. Wer ein Buch spendet, könnte einen Gutschein für einen Kaffee bekommen.\n\nA: Der Kaffee müsste aber gesponsert werden. Vielleicht macht das Café gegenüber mit, das wäre auch Werbung für sie.\n\nB: Ich frage dort nach. Wir brauchen außerdem Flyer, auf denen die Aktion erklärt wird. Die können wir in die Briefkästen werfen.\n\nA: Und für die jüngeren Leute einen Beitrag in der Nachbarschaftsgruppe im Internet. Wann soll die Bücherwoche stattfinden?\n\nB: Ich schlage die erste Novemberwoche vor. Dann ist es draußen ungemütlich, und die Leute lesen gern.\n\nA: Einverstanden. Ich spreche mit den Geschäften und der Bibliothek wegen des Leseabends. Du übernimmst das Café, die Flyer und den Internetbeitrag?\n\nB: Ja, gern. Also: Spendenkisten in drei Geschäften, eine Liste mit erwünschten Büchern, Leerung jeden zweiten Tag, Kaffeegutschein für Spender und ein Leseabend zum Abschluss.\n\nA: Super, so wird die Bibliothek hoffentlich viele neue Bücher bekommen.",
  },
  {
    title: "Einem amerikanischen Freund den Urlaub in Deutschland planen",
    body: "Ein Freund kommt aus Amerika nach Deutschland, um hier Urlaub zu machen, und Sie wollen ihm helfen. Überlegen Sie gemeinsam, was Sie tun können.",
    modelAnswer: "A: Mein Freund Kevin aus Chicago kommt im August für zwei Wochen nach Deutschland. Er war noch nie in Europa. Ich möchte ihm helfen, den Urlaub zu planen. Machst du mit?\n\nB: Gern. Zuerst sollten wir wissen, was ihn interessiert. Mag er eher Städte und Kultur oder lieber Natur?\n\nA: Er interessiert sich für Geschichte und Architektur, wandert aber auch gern. Ich dachte an eine Mischung: Berlin, dann vielleicht Dresden und zum Schluss ein paar Tage in Bayern in den Bergen.\n\nB: Das klingt gut, aber in zwei Wochen sollte er nicht zu viele Orte besuchen. Drei Stationen sind genug, sonst verbringt er die halbe Zeit im Zug.\n\nA: Stimmt. Apropos Zug: Er kennt das Bahnfahren aus Amerika kaum. Wir sollten ihm erklären, wie man Tickets kauft und dass frühe Buchungen günstiger sind.\n\nB: Und vielleicht ist ein Ticket für den Nahverkehr praktisch, mit dem man in ganz Deutschland mit Regionalzügen und Bussen fahren kann. Das ist vor allem in den Städten günstig.\n\nA: Gute Idee. Bei der Unterkunft kann er die erste Woche bei mir in Berlin wohnen. Danach braucht er Hotels oder Ferienwohnungen.\n\nB: Für die Berge würde ich eine Pension in einem kleinen Ort empfehlen, das ist gemütlicher und günstiger als ein großes Hotel.\n\nA: Wir sollten ihm auch ein paar kulturelle Tipps geben: Sonntags sind die meisten Geschäfte geschlossen, und in vielen Restaurants kann man nicht immer mit Karte bezahlen.\n\nB: Ja, das überrascht Amerikaner oft. Und das Trinkgeld ist hier niedriger als in den USA. Vielleicht schreiben wir ihm eine kleine Liste mit solchen Tipps.\n\nA: Super. Ich plane die Woche in Berlin und erkläre ihm das Bahnfahren. Kannst du die Unterkünfte in Dresden und in Bayern heraussuchen?\n\nB: Mache ich. Und die Tipps-Liste schreiben wir zusammen. Also: Berlin, Dresden, Bayern, Bahn mit früher Buchung, Pension in den Bergen und eine Liste mit kulturellen Tipps.\n\nA: Kevin wird begeistert sein. Ich schicke ihm heute Abend unseren Vorschlag.",
  },
  {
    title: "Programm für Austauschschüler planen",
    body: "Ihre Schule nimmt an einem Austauschprogramm mit deutschen Schülerinnen und Schülern teil. Die ausländischen Gastschüler bleiben vier Wochen in Ihrem Land. Organisieren Sie den ganzen Aufenthalt mit Programmvorschlägen!",
    modelAnswer: "A: Unsere Schule bekommt für vier Wochen Besuch von deutschen Austauschschülern. Wir sollen das Programm für den ganzen Aufenthalt planen. Das ist ziemlich viel Zeit. Wie wollen wir sie aufteilen?\n\nB: Ich würde jede Woche unter ein Thema stellen. Die erste Woche zum Ankommen: Stadtführung, Schule kennenlernen, Zeit mit den Gastfamilien.\n\nA: Gute Idee, am Anfang brauchen sie Ruhe und Orientierung. In der zweiten Woche könnten sie am Unterricht teilnehmen und vielleicht ein gemeinsames Projekt mit unseren Schülern machen, zum Beispiel eine Zeitung über beide Länder.\n\nB: Das finde ich gut, weil sie dabei wirklich zusammenarbeiten. In der dritten Woche sollten wir einen Ausflug machen, zum Beispiel ans Meer oder in eine andere Stadt mit Übernachtung.\n\nA: Ein Ausflug mit Übernachtung ist toll, aber teuer. Wir müssten klären, wer das bezahlt. Vielleicht gibt es Geld aus einem Austauschprogramm.\n\nB: Das fragen wir die Schulleitung. Wenn nicht, machen wir zwei Tagesausflüge. Die vierte Woche ist die letzte, da könnten wir ein Abschlussfest planen, bei dem die Gruppen ihr Projekt vorstellen.\n\nA: Schön. Und die Nachmittage? Nicht jeder Tag muss voll sein, die Schüler brauchen auch freie Zeit mit ihren Gastgeschwistern.\n\nB: Einverstanden. Wir könnten aber ein paar freiwillige Angebote machen: Sport, Kochen mit typischen Gerichten oder einen Sprachkurs in unserer Sprache für Anfänger.\n\nA: Der Sprachkurs ist eine sehr gute Idee. Dann können sie im Alltag ein paar Sätze sagen. Wir sollten auch an Notfälle denken: Jeder Gastschüler braucht eine Telefonnummer, unter der er immer jemanden erreicht.\n\nB: Richtig. Ich übernehme die Planung der Ausflüge und frage wegen des Geldes. Kannst du das Projekt und den Sprachkurs organisieren?\n\nA: Ja, gern. Und das Abschlussfest planen wir zusammen. Also: Woche eins ankommen, Woche zwei Unterricht und Projekt, Woche drei Ausflug, Woche vier Abschlussfest, nachmittags freiwillige Angebote.\n\nB: Perfekt. Ich schreibe den Plan auf und schicke ihn an die Lehrer.",
  },
  {
    title: "Abschiedsfeier für eine Kursleiterin organisieren",
    body: "Ihre Deutschlehrerin verlässt die Sprachschule und zieht in eine andere Stadt. Der Kurs möchte sich mit einer kleinen Feier bei ihr bedanken. Überlegen Sie gemeinsam, was Sie organisieren können, und machen Sie Ihrer Partnerin / Ihrem Partner konkrete Vorschläge.",
    modelAnswer: "A: Frau Lehmann verlässt die Sprachschule und zieht nach Hamburg. Wir wollen uns mit einer kleinen Feier bei ihr bedanken. Was schlägst du vor?\n\nB: Ich würde die Feier am letzten Kurstag machen, direkt nach dem Unterricht im Kursraum. Dann sind alle da, und wir müssen keinen extra Raum suchen.\n\nA: Einverstanden. Es sollte aber eine Überraschung sein. Wir könnten eine Kollegin bitten, Frau Lehmann für zehn Minuten aus dem Raum zu holen, während wir alles vorbereiten.\n\nB: Gute Idee. Beim Essen schlage ich ein Buffet vor, zu dem jeder etwas beiträgt. Unser Kurs ist so international, das passt.\n\nA: Und als Geschenk? Ich fände etwas Persönliches schön, zum Beispiel ein Fotobuch mit Bildern aus dem Kurs und einer Seite von jedem Teilnehmer.\n\nB: Das ist eine wunderbare Idee, aber für ein Fotobuch brauchen wir mindestens eine Woche. Haben wir so viel Zeit?\n\nA: Ihr letzter Tag ist in zwei Wochen, das könnte klappen. Jeder schickt mir bis Freitag ein Foto und ein paar Sätze, und ich bestelle das Buch am Wochenende.\n\nB: Gut. Zusätzlich könnten wir einen Gutschein schenken, der ihr in Hamburg hilft, zum Beispiel für eine Hafenrundfahrt. Dann lernt sie ihre neue Stadt gleich kennen.\n\nA: Schöne Idee! Und vielleicht hält jemand eine kurze Rede. Es muss nichts Großes sein, nur ein Dankeschön im Namen des Kurses.\n\nB: Du sprichst sehr gut, möchtest du das übernehmen? Ich sammle dafür das Geld für den Gutschein, ungefähr zehn Euro pro Person.\n\nA: Okay, ich halte die Rede. Wir sollten aber eine Liste machen, wer was zum Buffet mitbringt, damit wir nicht zehn Kuchen und keinen Salat haben.\n\nB: (lacht) Gute Idee. Also: Überraschungsfeier am letzten Kurstag im Kursraum, Buffet mit Liste, Fotobuch und Gutschein für eine Hafenrundfahrt und eine kurze Rede von dir.\n\nA: Genau. Ich bin sicher, Frau Lehmann wird sich sehr freuen.",
  },
  {
    title: "Buchmesse organisieren",
    body: "In einem Kulturzentrum in Ihrer Stadt soll eine Buchmesse stattfinden. Sie wollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Denken Sie beispielsweise an Informationsmaterial oder Poster.",
    modelAnswer: "A: Im Kulturzentrum soll eine Buchmesse stattfinden, und wir helfen bei der Planung. Wer soll dort ausstellen? Ich dachte an Buchhandlungen und kleine Verlage aus der Region.\n\nB: Gute Idee. Kleine Verlage haben selten die Chance, ihre Bücher zu zeigen. Wir könnten auch Autorinnen und Autoren aus der Gegend einladen, die aus ihren Büchern lesen.\n\nA: Lesungen sind ein guter Magnet für Besucher. Wir sollten sie aber über den Tag verteilen, zum Beispiel eine pro Stunde, damit immer etwas los ist.\n\nB: Stimmt. Und es sollte einen Bereich für Kinder geben, mit Bilderbüchern und einer Vorlesecke. Dann kommen auch Familien.\n\nA: Was das Informationsmaterial betrifft: Ich schlage ein Programmheft vor, mit dem Zeitplan der Lesungen und einer Liste aller Aussteller mit Standnummern.\n\nB: Und einen großen Lageplan am Eingang. In einem Kulturzentrum mit mehreren Räumen verliert man sonst schnell die Orientierung.\n\nA: Genau. Für die Werbung brauchen wir Poster. Ich würde ein Motiv mit einem aufgeschlagenen Buch wählen und das Datum groß darauf schreiben.\n\nB: Die Poster könnten in Buchhandlungen, Bibliotheken und Schulen hängen. Außerdem könnten die Autoren selbst in den sozialen Medien auf ihre Lesung hinweisen. Das kostet uns nichts.\n\nA: Sehr gut. Sollen die Besucher Eintritt bezahlen?\n\nB: Ich wäre für freien Eintritt. Die Aussteller zahlen eine kleine Standgebühr, davon können wir die Werbung bezahlen. So kommen mehr Leute, und die Verlage verkaufen mehr.\n\nA: Einverstanden. Ich kümmere mich um die Aussteller und die Standgebühren. Kannst du die Lesungen organisieren und das Programmheft gestalten?\n\nB: Gern. Und die Poster entwerfen wir gemeinsam. Also: Verlage und Buchhandlungen aus der Region, stündliche Lesungen, Kinderecke, Programmheft, Lageplan, Poster und freier Eintritt.\n\nA: Klingt nach einer gelungenen Buchmesse.",
  },
  {
    title: "Umweltprojekt im Stadtviertel starten",
    body: "In Ihrem Stadtviertel liegt seit Wochen viel Müll auf den Straßen und in den Grünanlagen. Sie möchten gemeinsam mit Ihren Nachbarn ein kleines Umweltprojekt starten. Überlegen Sie, wie Sie das Projekt organisieren können, und sprechen Sie über mögliche Aktionen.",
    modelAnswer: "A: Hast du gesehen, wie viel Müll in letzter Zeit im Park und auf den Gehwegen liegt? Ich finde, wir sollten mit den Nachbarn etwas dagegen tun.\n\nB: Unbedingt, das ärgert mich auch. Wie wäre es mit einer gemeinsamen Aufräumaktion an einem Samstag? Jeder bringt Handschuhe mit, und wir sammeln zwei Stunden lang Müll.\n\nA: Das ist ein guter Anfang. Die Stadtreinigung stellt für solche Aktionen oft kostenlos Müllsäcke und Greifzangen zur Verfügung und holt den Müll danach ab. Ich frage dort nach.\n\nB: Sehr gut. Aber eine einzige Aktion reicht nicht. Wenn wir nichts ändern, liegt in drei Wochen wieder genauso viel Müll herum.\n\nA: Stimmt. Vielleicht gibt es zu wenige Mülleimer im Park. Wir könnten die Stadt bitten, mehr Mülleimer aufzustellen, vor allem an den Bänken und am Spielplatz.\n\nB: Und wir könnten mit der Schule und dem Kindergarten zusammenarbeiten. Kinder, die selbst einmal Müll gesammelt haben, werfen später weniger weg.\n\nA: Gute Idee. Eine Klasse könnte Plakate malen, zum Beispiel „Unser Park ist kein Mülleimer“. Die hängen wir dann im Park auf.\n\nB: Das gefällt mir. Für die Organisation brauchen wir eine kleine Gruppe von Nachbarn. Wir könnten einen Aushang im Haus machen und eine Chatgruppe gründen.\n\nA: Und nach der Aufräumaktion ein kleines Picknick im sauberen Park. Dann macht das Ganze mehr Spaß, und die Leute lernen sich kennen.\n\nB: Einverstanden. Und wir könnten die Aktion jeden Frühling und Herbst wiederholen. Dann wird es eine Tradition.\n\nA: Super. Ich kümmere mich um die Stadtreinigung und frage wegen der Mülleimer. Sprichst du mit der Schule und dem Kindergarten?\n\nB: Ja, und ich mache den Aushang und die Chatgruppe. Also: Aufräumaktion mit Picknick, Material von der Stadtreinigung, mehr Mülleimer, Plakate von den Kindern und zwei Aktionen pro Jahr.\n\nA: Perfekt, dann fangen wir gleich an.",
  },
  {
    title: "Sprachtandem-Programm an der Sprachschule einführen",
    body: "An Ihrer Sprachschule gibt es noch kein Tandem-Programm, bei dem sich Deutschlernende und Muttersprachler zum gemeinsamen Üben treffen. Sie möchten der Schulleitung ein solches Programm vorschlagen. Überlegen Sie gemeinsam, wie es organisiert werden könnte, und sammeln Sie Ideen.",
    modelAnswer: "A: An unserer Sprachschule gibt es noch kein Tandem-Programm. Ich finde, das wäre eine große Hilfe. Lass uns überlegen, wie wir es der Schulleitung vorschlagen können.\n\nB: Gern. Zuerst brauchen wir Muttersprachler, die mitmachen. Woher bekommen wir die?\n\nA: Viele Deutsche lernen selbst eine Fremdsprache, zum Beispiel Spanisch, Arabisch oder Türkisch. Sie könnten mit unseren Kursteilnehmern ein Tandem bilden: eine halbe Stunde Deutsch, eine halbe Stunde die andere Sprache.\n\nB: Gute Idee. Wir könnten an der Volkshochschule und an der Universität Aushänge machen. Dort gibt es viele, die eine Sprache lernen.\n\nA: Und wie bringen wir die Partner zusammen? Ich würde ein kurzes Formular vorschlagen: welche Sprache, welches Niveau, welche Hobbys und wann man Zeit hat.\n\nB: Ja, dann passen die Partner besser zusammen. Für das erste Treffen könnte die Schule einen Raum zur Verfügung stellen, damit sich niemand unsicher fühlt.\n\nA: Das ist wichtig, besonders für Frauen, die sich nicht gern mit Fremden im Café treffen. Später können sich die Partner selbst verabreden.\n\nB: Wir sollten auch ein paar Regeln aufschreiben, zum Beispiel: pünktlich sein, beide Sprachen gleich lang sprechen, Fehler freundlich korrigieren.\n\nA: Und vielleicht ein Heft mit Gesprächsthemen für den Anfang. Am Anfang weiß man oft nicht, worüber man reden soll.\n\nB: Gute Idee. Einmal im Monat könnte es außerdem einen Tandem-Abend für alle geben, mit Spielen und Getränken. Dort kann man auch neue Partner finden.\n\nA: Das klingt alles überzeugend. Ich schreibe den Vorschlag für die Schulleitung, und du entwirfst das Formular und die Regeln?\n\nB: Einverstanden. Also: Partner über Aushänge finden, Anmeldeformular, erstes Treffen in der Schule, Regeln und Gesprächsthemen, monatlicher Tandem-Abend.\n\nA: Super. Dann können wir den Vorschlag nächste Woche abgeben.",
  },
  {
    title: "Freund beim Start im Ausland unterstützen",
    body: "Ihr Freund hat ein Stellenangebot in einem Land erhalten, in dem Sie selbst eine Weile gelebt haben. Sie möchten ihm helfen, sich auf das Leben dort einzustellen. Überlegen Sie gemeinsam, was Sie tun können. Welche Vorschläge können Sie ihm machen?",
    modelAnswer: "A: Daniel hat eine Stelle in Kanada angeboten bekommen. Du hast doch drei Jahre in Toronto gelebt. Wie können wir ihm helfen, sich gut einzuleben?\n\nB: Ich kann ihm viel aus eigener Erfahrung erzählen. Am wichtigsten ist am Anfang die Wohnungssuche. In Toronto sind die Mieten sehr hoch, er sollte nicht sofort einen langen Mietvertrag unterschreiben.\n\nA: Was würdest du ihm stattdessen raten?\n\nB: Die ersten Wochen in einer möblierten Wohnung zu wohnen und sich in Ruhe verschiedene Stadtteile anzusehen. Dann weiß er, wo er gern leben möchte.\n\nA: Gute Idee. Außerdem muss er sich um viel Bürokratie kümmern: Arbeitsvisum, Bankkonto, Krankenversicherung. Wir könnten ihm eine Checkliste machen, was er vorher und was er vor Ort erledigen muss.\n\nB: Genau. Die Sozialversicherungsnummer zum Beispiel braucht man sehr schnell, um überhaupt bezahlt zu werden. Das wissen viele nicht.\n\nA: Und wie findet er Kontakte? Allein in einem neuen Land kann man sich schnell einsam fühlen.\n\nB: Ich habe dort noch Freunde. Ich könnte ihn mit zwei, drei Leuten bekannt machen. Außerdem gibt es viele Vereine und Sportgruppen, in denen man leicht Leute kennenlernt.\n\nA: Das ist viel wert. Ich würde ihm auch raten, sich vorher ein bisschen mit der Kultur zu beschäftigen. Manche Dinge sind anders, zum Beispiel die Trinkgeldkultur oder der Umgang im Büro.\n\nB: Ja, Kanadier sind sehr höflich und direkte Kritik ist eher selten. Das sollte er wissen. Und er braucht warme Kleidung, die Winter dort sind wirklich kalt.\n\nA: (lacht) Das ist ein wichtiger Tipp. Also: Ich schreibe die Checkliste für die Bürokratie, und du erzählst ihm von den Stadtteilen und stellst ihm deine Freunde vor.\n\nB: Einverstanden. Lass uns ihn am Wochenende zum Essen einladen und alles in Ruhe besprechen.\n\nA: Gute Idee. Ich bin sicher, mit unserer Hilfe wird der Start leichter für ihn.",
  },
  {
    title: "Kursraum verschönern",
    body: "Ihre Kursleiterin will den Kursraum freundlicher gestalten und bittet Sie um Hilfe. Welche Vorschläge können Sie ihr machen? Überlegen Sie gemeinsam, was zu tun ist, und denken Sie dabei auch an die Kosten und daran, wer helfen könnte.",
    modelAnswer: "A: Unsere Kursleiterin möchte den Kursraum freundlicher gestalten. Ehrlich gesagt ist er ziemlich grau und kahl. Was könnten wir vorschlagen?\n\nB: Am meisten würde schon frische Farbe helfen. Eine Wand in einer hellen, warmen Farbe, zum Beispiel hellgelb, macht den Raum sofort freundlicher.\n\nA: Ja, aber dürfen wir einfach streichen? Das müssen wir vorher mit der Schulleitung klären. Vielleicht muss es auch ein Maler machen.\n\nB: Stimmt. Wenn wir nicht streichen dürfen, könnten wir mit Bildern und Plakaten arbeiten. Zum Beispiel eine Wand mit Fotos aus unseren Heimatländern und eine mit Grammatikplakaten, die wir selbst gestalten.\n\nA: Das ist eine schöne Idee, weil der Raum dann unser Raum wird. Und Pflanzen! Ein paar grüne Pflanzen am Fenster machen viel aus und kosten wenig.\n\nB: Allerdings muss sich jemand um die Pflanzen kümmern, auch in den Ferien. Wir könnten pflegeleichte Pflanzen nehmen, die nicht viel Wasser brauchen.\n\nA: Gute Lösung. Was ist mit den Tischen? Im Moment stehen sie in Reihen. Wenn wir sie in Gruppen stellen, können wir besser miteinander sprechen.\n\nB: Das kostet gar nichts. Jetzt zu den Kosten insgesamt: Farbe, Pflanzen und Bilderrahmen kosten vielleicht hundert Euro. Wer bezahlt das?\n\nA: Vielleicht beteiligt sich die Schule. Den Rest könnten wir im Kurs sammeln, zum Beispiel drei Euro pro Person. Und die Pflanzen spendet vielleicht ein Gärtner aus der Nachbarschaft.\n\nB: Und wer hilft? Ich glaube, viele aus dem Kurs machen gern mit, wenn wir an einem Samstagvormittag zusammen arbeiten und danach etwas essen.\n\nA: Einverstanden. Ich spreche mit der Schulleitung über die Farbe und das Geld. Kannst du die Fotos und Plakate organisieren?\n\nB: Ja, gern. Also: eine Wand streichen, wenn es erlaubt ist, Fotowand und Grammatikplakate, pflegeleichte Pflanzen, Tische in Gruppen, Kosten teilen mit der Schule, und am Samstag arbeiten wir alle zusammen.\n\nA: Perfekt. Ich bin gespannt, wie der Raum danach aussieht.",
  },
  {
    title: "Multikulturelles Fest der Sprachschule planen",
    body: "Ihre Sprachschule veranstaltet einmal pro Jahr ein großes Fest, das den ganzen Tag dauert. Dieses Jahr soll es ein multikulturelles Fest sein. Sie sollen zu zweit dieses Fest planen. Überlegen Sie, was für ein Programm Sie anbieten können, wer welche Aufgaben übernimmt und was Sie alles brauchen und organisieren müssen. Machen Sie Ihrem Partner / Ihrer Partnerin Vorschläge und entwickeln Sie dann gemeinsam ein Programm.",
    modelAnswer: "A: Das Fest unserer Sprachschule soll dieses Jahr multikulturell sein, und wir planen das Programm. Es dauert den ganzen Tag. Wie wollen wir den Tag aufteilen?\n\nB: Ich würde mit einem gemütlichen Brunch beginnen, bei dem jeder ein Gericht aus seiner Heimat mitbringt. Essen verbindet und ist ein guter Start.\n\nA: Einverstanden. Wir brauchen aber Schilder bei den Gerichten, auf denen steht, was es ist und welche Zutaten drin sind – wegen Allergien und weil manche kein Fleisch oder Alkohol mögen.\n\nB: Sehr wichtig. Am Nachmittag könnten verschiedene Workshops stattfinden: ein Tanzkurs, Kalligrafie, ein Kochkurs oder Spiele aus verschiedenen Ländern. Die Teilnehmer können sie selbst anbieten.\n\nA: Gute Idee, dann zeigt jeder etwas von seiner Kultur. Wir müssen nur rechtzeitig fragen, wer was anbieten möchte, und einen Zeitplan mit Räumen machen.\n\nB: Das übernehme ich gern. Und am Abend ein Bühnenprogramm mit Musik, Tanz und vielleicht einer Modenschau mit traditioneller Kleidung.\n\nA: Das wird bestimmt der Höhepunkt. Zum Schluss könnten wir zusammen tanzen, mit Musik aus allen Ländern. Was brauchen wir dafür?\n\nB: Eine Musikanlage, Mikrofone, Bänke und Tische und Dekoration, zum Beispiel Fahnen aus allen Ländern unserer Teilnehmer. Wir sollten auch an Getränke denken.\n\nA: Bei den Fahnen müssen wir aufpassen, dass wir kein Land vergessen. Ich mache eine Liste aller Herkunftsländer. Und wer kümmert sich um die Technik?\n\nB: Der Hausmeister kennt sich mit der Musikanlage aus. Ich frage ihn. Wir brauchen auch Helfer für den Aufbau und das Aufräumen.\n\nA: Ich mache eine Helferliste und hänge sie im Flur auf. Außerdem gestalte ich die Plakate und die Einladungen.\n\nB: Gut. Dann zusammengefasst: Brunch mit Speisen aus aller Welt, Workshops am Nachmittag, Bühnenprogramm und Tanz am Abend. Ich organisiere die Workshops und die Technik, du die Liste der Länder, die Helfer und die Werbung.\n\nA: Genau. Das wird ein bunter Tag.",
  },
  {
    title: "Fahrradreise mit dem Sprachkurs planen",
    body: "Sie möchten mit einigen Teilnehmern aus Ihrem Sprachkurs eine 3-tägige Reise mit dem Fahrrad durch eine schöne Landschaft in Deutschland oder in Ihrem Heimatland machen. Planen Sie gemeinsam den Aufenthalt der Gruppe. Wenn Sie aus unterschiedlichen Heimatländern kommen, einigen Sie sich bitte ganz schnell auf ein Reiseziel. Überlegen Sie, wie weit Sie täglich fahren möchten, was Sie dabei eventuell besichtigen können und wo und wie Sie übernachten wollen. Wie sieht das optimale Reisegepäck aus?",
    modelAnswer: "A: Ein paar Leute aus dem Kurs möchten eine dreitägige Fahrradreise machen. Da wir aus verschiedenen Ländern kommen, schlage ich vor, dass wir in Deutschland bleiben. Wie wäre es mit dem Bodensee?\n\nB: Einverstanden, der Bodensee ist ideal. Es gibt dort einen gut ausgebauten Radweg rund um den See, und die Landschaft ist wunderschön. Wie weit sollten wir täglich fahren?\n\nA: Nicht alle sind sportlich. Ich würde höchstens fünfzig Kilometer pro Tag vorschlagen. Dann haben wir genug Zeit für Pausen und Besichtigungen.\n\nB: Gute Idee. Was könnten wir unterwegs besichtigen? Ich habe gelesen, dass die Insel Mainau sehr schön sein soll, mit vielen Blumen und Gärten.\n\nA: Ja, und in Meersburg gibt es eine alte Burg. Wir könnten auch einmal mit der Fähre über den See fahren. Das ist eine schöne Abwechslung.\n\nB: Und wo übernachten wir? Jugendherbergen sind günstig und oft fahrradfreundlich. Wir müssen aber früh buchen, im Sommer ist es dort voll.\n\nA: Einverstanden. Alternativ gibt es auch Campingplätze, aber dann müssten wir Zelte mitnehmen, und das Gepäck wird schwer.\n\nB: Deshalb lieber Jugendherbergen. Apropos Gepäck: Was sollte jeder mitnehmen? Ich denke an Regenjacke, Sonnencreme, Wasserflasche und einen Helm.\n\nA: Und Flickzeug für den Fall einer Panne, eine kleine Luftpumpe und ein Erste-Hilfe-Set. Das reicht aber für die ganze Gruppe einmal. Sonst nur leichte Kleidung zum Wechseln.\n\nB: Gut. Wir sollten Fahrradtaschen nehmen statt Rucksäcken, das ist für den Rücken besser. Wer kein eigenes Fahrrad hat, kann vor Ort eins leihen.\n\nA: Ich kümmere mich um die Route und die Jugendherbergen. Kannst du eine Packliste schreiben und die Fahrradverleihe heraussuchen?\n\nB: Mache ich. Also: drei Tage am Bodensee, höchstens fünfzig Kilometer pro Tag, Mainau, Meersburg und eine Fährfahrt, Übernachtung in Jugendherbergen und leichtes Gepäck in Fahrradtaschen.\n\nA: Super. Ich freue mich schon auf die Tour.",
  },
  {
    title: "Spendenaktion für Straßenkinder organisieren",
    body: "Sie wollen gemeinsam Geld für Straßenkinder sammeln. Sprechen Sie mit Ihrem Partner / Ihrer Partnerin darüber, welche Ideen Sie haben, und einigen Sie sich über die Einzelheiten: wer was wann usw. machen soll.",
    modelAnswer: "A: Wir wollen Geld für Straßenkinder sammeln. Ich habe gelesen, dass ein Verein in unserer Stadt Patenschaften für Kinder in Lateinamerika vermittelt. Sollen wir für diesen Verein sammeln?\n\nB: Ja, aber wir sollten vorher prüfen, ob der Verein seriös ist. Es gibt ein Spendensiegel, das zeigt, dass das Geld wirklich ankommt. Ich schaue nach, ob der Verein das hat.\n\nA: Sehr gut. Und wie sammeln wir das Geld? Ich hätte Lust auf ein Benefizkonzert. In unserer Musikschule gibt es viele Bands, die bestimmt gern auftreten.\n\nB: Ein Konzert bringt Eintrittsgeld und macht Spaß. Wir könnten die Aula der Musikschule nutzen. Zusätzlich könnten wir während des Konzerts Fotos und Informationen über die Kinder zeigen.\n\nA: Gute Idee, dann wissen die Leute, wofür sie bezahlen. Wann soll das Konzert stattfinden? Vor Weihnachten sind die Menschen besonders spendenbereit.\n\nB: Stimmt, Anfang Dezember wäre ideal. Dann haben wir sechs Wochen Zeit. In den ersten zwei Wochen suchen wir die Bands und reservieren die Aula.\n\nA: In der dritten und vierten Woche machen wir Werbung: Plakate, Lokalzeitung, soziale Medien. Ich könnte auch beim Radio fragen, ob sie das Konzert ankündigen.\n\nB: Das wäre toll. Und am Abend selbst brauchen wir Helfer für die Kasse, den Getränkeverkauf und den Aufbau. Ich frage im Freundeskreis.\n\nA: Wie viel Eintritt nehmen wir? Ich würde zehn Euro vorschlagen, für Schüler fünf. Wer mehr geben möchte, kann zusätzlich in eine Spendenbox werfen.\n\nB: Einverstanden. Nach dem Konzert sollten wir öffentlich machen, wie viel Geld zusammengekommen ist, und es gemeinsam mit dem Verein überreichen.\n\nA: Ja, das schafft Vertrauen. Also, wer macht was: Ich kümmere mich um die Bands, die Aula und das Radio.\n\nB: Und ich prüfe den Verein, mache die Plakate und organisiere die Helfer. Das Konzert findet Anfang Dezember statt, Eintritt zehn Euro, Schüler fünf.\n\nA: Super, dann legen wir los.",
  },
  {
    title: "Software-Seminar organisieren",
    body: "Sie organisieren ein Software-Seminar. Überlegen Sie gemeinsam, was Sie tun können. Teilen Sie Ihrem Partner / Ihrer Partnerin Ihre Ideen mit. Entwickeln Sie dann gemeinsam Ihre Vorschläge für das Seminar.",
    modelAnswer: "A: Wir sollen ein Software-Seminar organisieren. Zuerst müssen wir klären: Für wen ist das Seminar, und welche Software soll es sein?\n\nB: Ich denke an ein Seminar für Mitarbeiter in kleinen Firmen, die mit Tabellenkalkulation arbeiten. Viele benutzen nur die Grundfunktionen und verlieren dadurch viel Zeit.\n\nA: Das ist ein guter Ansatz. Dann sollte das Seminar sehr praktisch sein. Die Teilnehmer arbeiten am eigenen Laptop mit Beispieldateien aus dem Büroalltag.\n\nB: Genau. Wir könnten das Seminar in zwei Teile gliedern: am Vormittag Formeln und Funktionen, am Nachmittag Diagramme und Auswertungen.\n\nA: Und wer soll unterrichten? Wir brauchen eine Trainerin oder einen Trainer mit Erfahrung, der auch gut erklären kann. Nicht jeder Experte ist ein guter Lehrer.\n\nB: Da hast du recht. Ich kenne eine Dozentin von der Volkshochschule, die solche Kurse gibt. Ich frage sie, ob sie Zeit hat.\n\nA: Super. Wie viele Teilnehmer nehmen wir? Bei zu vielen kann die Trainerin nicht allen helfen. Ich würde höchstens zwölf Personen vorschlagen.\n\nB: Einverstanden. Für den Raum brauchen wir Strom an jedem Platz, einen Beamer und gutes WLAN. Vielleicht können wir einen Seminarraum im Gründerzentrum mieten.\n\nA: Und die Teilnehmer sollten vorher angeben, welche Programmversion sie haben. Sonst sehen die Menüs anders aus und alle sind verwirrt.\n\nB: Guter Punkt. Am Ende bekommt jeder eine Teilnahmebescheinigung und ein Handout mit den wichtigsten Tastenkombinationen.\n\nA: Und eine kurze Feedbackrunde, damit wir das nächste Seminar verbessern können. Ich kümmere mich um den Raum und die Anmeldung.\n\nB: Dann kläre ich alles mit der Dozentin und bereite die Beispieldateien vor. Also: Tagesseminar für Büroangestellte, praktisch am eigenen Laptop, höchstens zwölf Teilnehmer, Bescheinigung und Handout.\n\nA: Genau. Dann schreiben wir nächste Woche die Ausschreibung.",
  },
  {
    title: "Interkulturelles Sportfest organisieren",
    body: "In Ihrer Stadt organisieren Sie ein interkulturelles Sportfest. Sie sollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Planen Sie gemeinsam, was Sie organisieren können.",
    modelAnswer: "A: Unsere Stadt organisiert ein interkulturelles Sportfest, und wir helfen bei der Planung. Ich finde, es sollte zeigen, wie viele Sportarten es auf der Welt gibt. Was meinst du?\n\nB: Gute Idee. Neben Fußball und Volleyball könnten wir Sportarten vorstellen, die hier kaum jemand kennt, zum Beispiel Kabaddi aus Indien oder Sepak Takraw aus Südostasien.\n\nA: Das klingt spannend. Die Vereine und Gemeinden der verschiedenen Nationalitäten könnten ihre Sportart vorstellen und die Besucher mitmachen lassen.\n\nB: Genau, zum Mitmachen ist wichtig. Für die Kinder könnten wir traditionelle Spiele aus verschiedenen Ländern anbieten, zum Beispiel Seilspringen-Varianten oder Wurfspiele.\n\nA: Und ein gemeinsames Turnier wäre schön, aber mit gemischten Mannschaften. Also nicht ein Land gegen ein anderes, sondern Leute aus verschiedenen Ländern in einem Team.\n\nB: Das finde ich klasse, so lernen sich die Leute wirklich kennen und es gibt keine Rivalität zwischen Nationen. Wo soll das Fest stattfinden?\n\nA: Im Stadion oder im großen Park. Im Stadion gibt es Umkleiden und Toiletten. Das ist bei so vielen Menschen wichtig.\n\nB: Einverstanden, das Stadion. Zum Essen könnten die Gemeinden Stände mit Spezialitäten aus ihren Ländern aufbauen. Das passt perfekt zum Thema.\n\nA: Wir müssen dann aber auf die Hygieneregeln achten und das beim Ordnungsamt anmelden. Außerdem brauchen wir einen Sanitätsdienst, falls sich jemand verletzt.\n\nB: Richtig. Und für die Werbung mehrsprachige Plakate, damit sich alle angesprochen fühlen.\n\nA: Ich kümmere mich um das Stadion, den Sanitätsdienst und die Anmeldung beim Ordnungsamt. Kannst du die Vereine und Gemeinden ansprechen?\n\nB: Gern. Und das Turnier mit gemischten Teams organisieren wir zusammen. Also: Mitmach-Stationen mit Sportarten aus aller Welt, Kinderspiele, gemischte Turnier-Teams, Essensstände und mehrsprachige Werbung.\n\nA: Super. Das wird ein Fest, bei dem sich alle begegnen.",
  },
  {
    title: "Studienreise für eine Schülergruppe planen",
    body: "Eine Gruppe von Schülern macht eine Studienreise in Ihr Heimatland und möchte erfahren, wie man dort in der Schule lernt. Sie sollen zusammen ein Programm für die Gruppe planen. Wenn Sie aus unterschiedlichen Heimatländern kommen, einigen Sie sich bitte schnell auf ein Land. Überlegen Sie, was die Schüler interessieren könnte. Denken Sie an den Besuch von Schulen, Universitäten, Bibliotheken, Vorträgen usw. Planen Sie gemeinsam, was zu tun ist.",
    modelAnswer: "A: Eine Schülergruppe macht eine Studienreise und möchte erfahren, wie man in einem anderen Land lernt. Wir kommen aus verschiedenen Ländern. Ich schlage vor, wir nehmen Polen, da kenne ich mich gut aus.\n\nB: Einverstanden, das geht schnell. Was interessiert die Schüler wohl am meisten?\n\nA: Ich denke, der Schulalltag: Wie lange dauert ein Schultag, wie viele Fächer hat man, wie läuft der Unterricht? Deshalb sollten sie unbedingt einen Tag in einer Schule verbringen und am Unterricht teilnehmen.\n\nB: Gute Idee. Am besten in einer Schule, die eine Partnerschaft mit Deutschland hat. Dann gibt es Lehrer, die Deutsch sprechen und übersetzen können.\n\nA: Genau. Ein zweiter Programmpunkt könnte die Universität sein. Viele der Schüler denken ja schon über ein Studium nach. Eine Führung über den Campus und ein Gespräch mit Studierenden wären interessant.\n\nB: Und vielleicht ein Vortrag über das Bildungssystem, zum Beispiel über die Abiturprüfungen und den Weg zur Uni. Das sollte aber kurz und lebendig sein, nicht länger als eine halbe Stunde.\n\nA: Da hast du recht. Die Universitätsbibliothek ist auch sehenswert, sie hat einen schönen Dachgarten. Dort können die Schüler sehen, wie Studierende lernen.\n\nB: Wir sollten aber nicht nur Bildungsprogramm machen. Die Schüler wollen auch die Stadt kennenlernen und Spaß haben.\n\nA: Richtig. Am Abend könnten sie mit polnischen Schülern etwas unternehmen, zum Beispiel bowlen gehen oder zusammen kochen. So entstehen Kontakte.\n\nB: Schöne Idee. Ich würde vorschlagen: Montag Schule, Dienstag Universität und Bibliothek, Mittwoch Vortrag und Stadtführung und jeden Abend ein gemeinsames Freizeitangebot.\n\nA: Das passt. Ich nehme Kontakt zur Partnerschule und zur Universität auf.\n\nB: Und ich organisiere den Vortrag, die Stadtführung und die Abendprogramme. Lass uns den Plan bis Ende der Woche fertig machen.\n\nA: Einverstanden.",
  },
  {
    title: "Ausstellung \"Weltreise\" organisieren",
    body: "Im Rathaus Ihrer Stadt soll eine Ausstellung mit dem Titel „Weltreise“ stattfinden. Sie sollen bei der Planung helfen. Überlegen Sie, was Sie tun können. Denken Sie beispielsweise an Informationsmaterial oder Poster.",
    modelAnswer: "A: Im Rathaus soll eine Ausstellung mit dem Titel „Weltreise“ stattfinden. Wir helfen bei der Planung. Wie könnte die Ausstellung aufgebaut sein?\n\nB: Ich fände es schön, wenn man wirklich das Gefühl hat, eine Reise zu machen. Die Besucher gehen von Raum zu Raum, und jeder Raum steht für einen Kontinent.\n\nA: Tolle Idee. Und die Inhalte könnten von Menschen aus unserer Stadt kommen, die aus diesen Ländern stammen oder dort gelebt haben. Dann wird die Ausstellung persönlich.\n\nB: Genau. Wir könnten einen Aufruf in der Zeitung machen: Wer hat Fotos, Gegenstände oder Geschichten aus einem anderen Land? So entsteht eine Ausstellung von der Stadt für die Stadt.\n\nA: Wir müssen aber darauf achten, dass die Gegenstände sicher ausgestellt werden, zum Beispiel in Vitrinen. Manche Sachen sind wertvoll oder Erinnerungsstücke.\n\nB: Richtig. Für das Informationsmaterial schlage ich einen „Reisepass“ vor. Jeder Besucher bekommt am Eingang einen Pass und in jedem Raum einen Stempel. Das gefällt besonders Kindern.\n\nA: Sehr kreativ! Zusätzlich braucht jeder Raum eine Tafel mit kurzen Informationen zum Kontinent und eine große Weltkarte am Anfang.\n\nB: Und die Poster für die Werbung könnten wie ein altes Reiseplakat aussehen, mit einem Flugzeug und dem Satz „Eine Weltreise im Rathaus – Eintritt frei“.\n\nA: Das fällt auf. Wir könnten auch kleine Veranstaltungen anbieten, zum Beispiel Erzählstunden am Wochenende, bei denen die Leute von ihrer Heimat berichten.\n\nB: Das macht die Ausstellung lebendig. Ich kümmere mich um den Aufruf in der Zeitung und sammle die Beiträge.\n\nA: Dann gestalte ich den Reisepass, die Infotafeln und die Poster. Die Vitrinen fragen wir beim Museum an, vielleicht leihen sie uns welche.\n\nB: Gute Idee. Also: ein Raum pro Kontinent, Beiträge von Menschen aus der Stadt, Vitrinen, Reisepass mit Stempeln, Infotafeln, Weltkarte, Poster im Reisestil und Erzählstunden.\n\nA: Ich bin gespannt, was die Leute alles mitbringen.",
  },
  {
    title: "Betriebsausflug planen",
    body: "Organisieren Sie einen Betriebsausflug mit Ihren Kolleginnen und Kollegen aus der Firma. Dazu benötigen Sie Vorschläge. Besprechen Sie Ihr Vorhaben. Überlegen Sie, was Sie alles dazu brauchen (Ausflugsideen, Ziele, Kosten, Transportmöglichkeiten, Verpflegung usw.).",
    modelAnswer: "A: Die Geschäftsführung möchte, dass wir den diesjährigen Betriebsausflug organisieren. Wir sind etwa vierzig Personen. Hast du schon Ideen für ein Ziel?\n\nB: Ich würde etwas machen, bei dem man zusammenarbeiten muss, zum Beispiel einen Kletterpark oder eine Floßfahrt. Das stärkt den Teamgeist.\n\nA: Das klingt gut, aber nicht alle sind sportlich. Einige Kolleginnen und Kollegen sind älter oder haben gesundheitliche Probleme. Wir brauchen etwas, bei dem alle mitmachen können.\n\nB: Stimmt. Was hältst du von einer Weinprobe an der Mosel mit einer kurzen Schifffahrt? Dafür muss man nicht sportlich sein.\n\nA: Eine Schifffahrt ist schön, aber bei einer Weinprobe trinken nicht alle Alkohol. Vielleicht kombinieren wir: vormittags eine leichte Wanderung oder alternativ eine Stadtführung, nachmittags die Schifffahrt.\n\nB: Einverstanden, so kann jeder wählen. Wie kommen wir hin? Für vierzig Leute wäre ein Reisebus am praktischsten, dann muss niemand selbst fahren.\n\nA: Ja, und alle kommen gleichzeitig an. Zum Mittagessen könnten wir in einem Gasthaus einen Tisch reservieren. Wir sollten vorher abfragen, wer vegetarisch isst.\n\nB: Gut. Und die Kosten? Die Firma zahlt wahrscheinlich einen Teil. Wir sollten drei Angebote für den Bus einholen und vergleichen.\n\nA: Ich würde mit etwa fünfzig Euro pro Person rechnen: Bus, Schifffahrt, Mittagessen. Das müssen wir mit der Geschäftsführung klären.\n\nB: Und wann? Ein Freitag im Juni wäre gut, dann ist das Wetter meistens schön, und die Schulferien haben noch nicht angefangen.\n\nA: Einverstanden. Ich hole die Angebote für Bus und Schiff ein und spreche mit der Geschäftsführung über das Budget.\n\nB: Dann kümmere ich mich um das Gasthaus, die Umfrage zum Essen und die Einladung. Also: Freitag im Juni, Reisebus an die Mosel, Wanderung oder Stadtführung, Mittagessen im Gasthaus und nachmittags Schifffahrt.\n\nA: Klingt nach einem schönen Tag für alle.",
  },
  {
    title: "Spendenaktion für die Renovierung des Kindergartens",
    body: "Sie organisieren eine Spendenaktion für die Renovierung des Kindergartens. Planen Sie mit Ihrem Partner / Ihrer Partnerin ein Programm dafür und überlegen Sie, was Sie machen können.",
    modelAnswer: "A: Der Kindergarten unserer Kinder muss renoviert werden, und wir organisieren eine Spendenaktion. Ich finde, die Kinder sollten dabei mitmachen dürfen. Was meinst du?\n\nB: Unbedingt, dann sind die Eltern und Großeltern auch gern dabei. Wir könnten ein Sommerfest im Kindergarten veranstalten, bei dem die Kinder ein kleines Theaterstück oder Lieder vorführen.\n\nA: Schön. Und dazu einen Basar: Die Kinder basteln mit den Erzieherinnen Karten, Windlichter oder kleine Geschenke, die wir verkaufen.\n\nB: Gute Idee. Die Eltern könnten außerdem Kuchen backen und Kaffee verkaufen. Das bringt erfahrungsgemäß einiges ein.\n\nA: Wie viel Geld brauchen wir eigentlich? Wir sollten mit der Leitung klären, was genau renoviert werden muss und was es kostet. Dann können wir ein realistisches Ziel nennen.\n\nB: Stimmt. Ein Spendenbarometer am Eingang wäre gut. Dort sieht jeder, wie viel schon gesammelt wurde und wie viel noch fehlt.\n\nA: Und wir könnten lokale Firmen fragen, ob sie Material spenden oder Arbeiten günstiger machen. Der Malerbetrieb im Ort hat früher schon den Sportverein unterstützt.\n\nB: Sehr gut. Und eine Tombola mit Preisen von Geschäften aus der Nachbarschaft. Lose verkaufen sich auf Festen immer gut.\n\nA: Einverstanden. Vielleicht können die Eltern außerdem an einem Samstag selbst einfache Arbeiten übernehmen, zum Beispiel den Zaun streichen. Das spart Geld.\n\nB: Das ist eine gute Ergänzung. Wann soll das Fest sein? Ich schlage einen Samstag Ende Juni vor, bevor die Sommerferien anfangen.\n\nA: Passt. Ich spreche mit der Leitung über die Kosten und mit den Erzieherinnen über den Basar und die Aufführung.\n\nB: Und ich kümmere mich um die Kuchenliste, die Tombola und die Firmen. Also: Sommerfest Ende Juni mit Aufführung, Basar, Kuchenverkauf, Tombola, Spendenbarometer und Hilfe von Firmen und Eltern.\n\nA: Super. Ich bin sicher, die Kinder werden stolz sein, wenn sie mithelfen.",
  },
  {
    title: "Reise ans Meer mit dem Sprachkurs planen",
    body: "Sie möchten mit einigen Teilnehmern aus Ihrem Sprachkurs eine 3-tägige Reise ans Meer machen. Überlegen Sie, was Sie alles dazu brauchen. Planen Sie gemeinsam den Aufenthalt der Gruppe.",
    modelAnswer: "A: Ein paar Leute aus dem Kurs möchten drei Tage ans Meer fahren. Ich wäre für die Ostsee, zum Beispiel nach Warnemünde. Dort gibt es einen langen Sandstrand, und man kommt gut mit dem Zug hin.\n\nB: Die Ostsee finde ich gut. Wann wollen wir fahren? Im Juli und August ist es dort sehr voll und teuer. Ich würde Anfang Juni vorschlagen.\n\nA: Gute Idee, dann ist es schon warm, aber noch ruhiger. Was die Anreise betrifft: Mit dem Zug dauert es etwa drei Stunden. Mit einem Gruppenticket wird es günstiger.\n\nB: Und wo schlafen wir? Eine Ferienwohnung für sechs Personen wäre vielleicht günstiger als ein Hotel, und wir könnten selbst kochen.\n\nA: Das stimmt. Allerdings muss dann jemand einkaufen und kochen. Wir könnten das aufteilen: Frühstück und Abendessen machen wir selbst, mittags essen wir unterwegs.\n\nB: Einverstanden. Und das Programm? Natürlich Strand und Baden, wenn das Wetter mitspielt. Außerdem könnten wir eine Schiffsfahrt machen oder mit dem Fahrrad an der Küste entlangfahren.\n\nA: Und für schlechtes Wetter? An der Ostsee kann es auch im Juni regnen. Rostock ist ganz nah, da gibt es Museen und eine schöne Altstadt.\n\nB: Gut, dann haben wir einen Plan B. Was brauchen wir alles? Badesachen, Sonnencreme, aber auch eine Regenjacke und einen warmen Pullover, abends ist es am Meer kühl.\n\nA: Und wir sollten eine gemeinsame Kasse für das Essen machen, damit niemand ständig Geld auslegen muss.\n\nB: Gute Idee. Ich suche eine Ferienwohnung und vergleiche Preise. Kannst du dich um die Zugtickets kümmern?\n\nA: Ja, mache ich. Und ich schreibe eine Packliste für alle. Also: Anfang Juni nach Warnemünde, Zug mit Gruppenticket, Ferienwohnung, selbst kochen, Strand, Schiffsfahrt, Fahrrad und bei Regen Rostock.\n\nB: Perfekt. Ich frage im Kurs, wer genau mitkommt.",
  },
  {
    title: "Ferienprogramm für Kinder planen",
    body: "Ihre Stadt organisiert in den Sommerferien ein Ferienprogramm für Kinder. Sie sind an der Planung und Organisation beteiligt und sollen für eine Gruppe von Kindern im Alter von 8 bis 12 Jahren das Programm für einen Tag planen. Überlegen Sie gemeinsam, welche Aktivitäten den Kindern Spaß machen würden und welche Möglichkeiten es in Ihrer Stadt gibt, die Sie nutzen könnten. Bedenken Sie bei Ihrer Planung auch, dass das Wetter nicht immer gut ist.",
    modelAnswer: "A: Wir sollen für das Ferienprogramm einen Tag für Kinder zwischen acht und zwölf Jahren planen. Was macht Kindern in dem Alter Spaß?\n\nB: Vor allem Bewegung und etwas Spannendes. Ich würde den Tag mit einer Schnitzeljagd durch den Stadtpark beginnen. Die Kinder lösen in Gruppen Rätsel und finden am Ende einen „Schatz“.\n\nA: Das gefällt ihnen bestimmt. Wir brauchen aber genug Betreuer, damit keine Gruppe verloren geht. Mindestens eine erwachsene Person pro Gruppe.\n\nB: Klar. Nach dem Mittagessen könnten wir die Feuerwehr besuchen. Die Feuerwache bietet für Kindergruppen Führungen an, und die Kinder dürfen sich die Fahrzeuge ansehen.\n\nA: Super Idee, da sind Kinder immer begeistert. Wir müssen das aber früh anfragen, in den Ferien sind die Termine schnell weg.\n\nB: Stimmt. Zum Mittagessen könnten wir im Park grillen oder ein Picknick machen. Das ist günstiger als ein Restaurant.\n\nA: Und wenn es regnet? Dann fällt die Schnitzeljagd ins Wasser, und ein Picknick geht auch nicht.\n\nB: Dann gehen wir vormittags ins Naturkundemuseum. Dort gibt es eine Mitmachausstellung für Kinder. Und zum Essen gehen wir ins Jugendzentrum, dort gibt es eine Küche.\n\nA: Sehr gut, dann haben wir für beide Fälle einen Plan. Zum Abschluss könnten die Kinder noch basteln oder Spiele spielen, bevor die Eltern sie abholen.\n\nB: Und jedes Kind bekommt eine kleine Urkunde für die Schnitzeljagd. Das macht sie stolz.\n\nA: Wir sollten auch die Eltern informieren: Was die Kinder mitbringen sollen, also wetterfeste Kleidung und eine Trinkflasche, und eine Telefonnummer für Notfälle.\n\nB: Richtig. Ich bereite die Schnitzeljagd vor und frage bei der Feuerwehr an. Kümmerst du dich um das Essen, das Regenprogramm und den Elternbrief?\n\nA: Ja, gern. Also: vormittags Schnitzeljagd oder bei Regen Museum, mittags Picknick oder Jugendzentrum, nachmittags Feuerwehr und zum Schluss Basteln und Urkunden.",
  },
  {
    title: "Wochenendprogramm für Austauschschüler planen",
    body: "Im Rahmen eines Schüleraustauschs kommt eine Gruppe 15-jähriger Jugendlicher in Ihre Heimatstadt. Die Jugendlichen wohnen in Familien. Sie sollen miteinander für die Gruppe ein Wochenendprogramm planen. Wenn Sie aus unterschiedlichen Heimatländern kommen, einigen Sie sich bitte ganz schnell auf eine Stadt. Überlegen Sie, was für ein Programm Sie den Jugendlichen anbieten können, und machen Sie Ihrem Partner / Ihrer Partnerin Vorschläge. Entwickeln Sie dann gemeinsam ein Wochenendprogramm für die Gruppe.",
    modelAnswer: "A: Eine Gruppe fünfzehnjähriger Austauschschüler kommt in unsere Stadt. Wir kommen aus verschiedenen Ländern. Ich schlage vor, wir planen für Lyon, dort habe ich lange gewohnt. Einverstanden?\n\nB: Klar, das geht schnell. Die Jugendlichen wohnen in Familien, also sollten wir für das Wochenende nicht jede Minute verplanen. Was würdest du am Samstag machen?\n\nA: Am Samstagvormittag eine Stadtrallye durch die Altstadt. Die Jugendlichen lösen in gemischten Gruppen mit ihren Gastgeschwistern Aufgaben. So lernen sie die Stadt und die anderen kennen.\n\nB: Das finde ich besser als eine normale Führung, weil Jugendliche lieber aktiv sind. Am Nachmittag könnten wir in einen Kletterpark oder zum Bowling gehen.\n\nA: Kletterpark klingt toll, aber da brauchen wir die Erlaubnis der Eltern, wegen der Versicherung. Bowling ist unkomplizierter.\n\nB: Gut, dann Bowling. Und am Samstagabend? Fünfzehnjährige möchten bestimmt nicht früh schlafen gehen.\n\nA: Wir könnten ein gemeinsames Pizza-Essen mit Musik im Jugendzentrum organisieren. Dort sind sie unter sich, aber trotzdem betreut.\n\nB: Sehr gut. Und der Sonntag? Ich würde ihn freier gestalten. Vormittags Zeit mit den Gastfamilien und nachmittags vielleicht ein Fußballspiel oder eine Fahrradtour am Fluss.\n\nA: Einverstanden. Lyon ist auch für sein Essen bekannt. Vielleicht können die Gastfamilien am Sonntag ein typisches Gericht mit ihnen kochen.\n\nB: Das ist eine schöne Idee, dann lernen sie auch die Kultur kennen. Wir sollten einen Plan mit Zeiten und Treffpunkten an alle Familien schicken.\n\nA: Und eine Notfallnummer. Ich organisiere die Stadtrallye und das Bowling.\n\nB: Dann kümmere ich mich um den Abend im Jugendzentrum und den Plan für die Familien. Also: Samstag Rallye, Bowling und Pizza-Abend, Sonntag Familienzeit, Kochen und Fahrradtour.\n\nA: Perfekt. Das wird den Jugendlichen gefallen.",
  },
  {
    title: "Migranten beim Start in Deutschland unterstützen",
    body: "Ein guter Freund / Eine gute Freundin von Ihnen kommt als Migrant/Migrantin neu nach Deutschland. Er/Sie kennt sich nicht aus, kann die deutsche Sprache nicht und weiß nicht, an wen er/sie sich wenden soll. Sie sollen ihm/ihr für einige Zeit bei der Bewältigung des Alltags helfen. Überlegen Sie gemeinsam mit Ihrem Partner / Ihrer Partnerin, was Sie tun können, damit der Start Ihres Freundes / Ihrer Freundin in Deutschland gut verläuft. Sprechen Sie darüber, was Sie tun können und wo Sie helfen können (z. B. Behörden, Sprachkurse, Wohnung).",
    modelAnswer: "A: Unsere Freundin Hannah kommt nächsten Monat nach Deutschland. Sie spricht noch kein Deutsch und kennt sich hier gar nicht aus. Wie können wir ihr am Anfang helfen?\n\nB: Zuerst muss sie sich beim Bürgeramt anmelden. Ohne Anmeldung bekommt sie kein Bankkonto und keine Steuernummer. Ich könnte sie zum Termin begleiten und übersetzen.\n\nA: Sehr gut. Den Termin sollten wir schon jetzt online buchen, denn oft muss man ein paar Wochen warten. Wo wohnt sie am Anfang?\n\nB: Sie kann die ersten Wochen bei mir wohnen. Aber eine eigene Wohnung zu finden ist schwierig. Wir sollten ihr erklären, wie Wohnungsanzeigen funktionieren und welche Unterlagen Vermieter verlangen.\n\nA: Ja, zum Beispiel einen Einkommensnachweis. Das Wichtigste ist aber die Sprache. Sie sollte so schnell wie möglich einen Integrationskurs beginnen.\n\nB: Genau. Die Volkshochschule bietet solche Kurse an. Ich weiß, dass man sich dafür bei einer Beratungsstelle informieren kann, welche Kurse für sie in Frage kommen.\n\nA: Ich begleite sie gern zur Migrationsberatung. Dort helfen sie auch bei vielen anderen Fragen, zum Beispiel bei der Krankenversicherung oder bei Anträgen.\n\nB: Sehr gut. Und im Alltag? Wie fährt man Bus, wo kauft man günstig ein, wie trennt man den Müll? Das sind Kleinigkeiten, aber am Anfang ist alles neu.\n\nA: Wir könnten an einem Samstag eine kleine Tour durch das Viertel machen und ihr alles zeigen. Und ich frage, ob es in der Nähe ein Café oder einen Treffpunkt für Frauen gibt, damit sie Kontakte knüpft.\n\nB: Das ist wichtig, damit sie sich nicht einsam fühlt. Wir sollten auch eine Liste mit wichtigen Telefonnummern und Adressen für sie schreiben.\n\nA: Einverstanden. Ich begleite sie zur Beratungsstelle und kümmere mich um die Kontakte. Du übernimmst das Bürgeramt und hilfst bei der Wohnungssuche?\n\nB: Ja. Also: Anmeldung beim Bürgeramt, Beratung und Integrationskurs, Hilfe bei der Wohnung, eine Tour durch das Viertel, Kontakte zu anderen Frauen und eine Liste mit wichtigen Nummern.\n\nA: So hat sie einen guten Start.",
  },
  {
    title: "Alltagshilfe für eine verletzte Nachbarin organisieren",
    body: "Ihre Nachbarin, Frau Müller, ist alleinerziehend und hat sich beim Putzen der Wohnung beide Beine gebrochen. Nach einem Krankenhausaufenthalt ist sie jetzt wieder zu Hause, kann aber nur sehr wenig machen, da sie im Bett liegen muss. Sie hat eine 12 Jahre alte Tochter, die in die 6. Klasse des Gymnasiums geht. Außerdem hat sie eine Katze und einen Hund. Überlegen Sie gemeinsam mit Ihrem Partner / Ihrer Partnerin, was Sie tun können, damit der Tag von Frau Müller ohne Probleme verläuft. Denken Sie darüber nach, was Sie für Frau Müller und ihre Tochter tun können (z. B. einkaufen, von der Schule abholen), und helfen Sie bei der Organisation des Alltags.",
    modelAnswer: "A: Frau Müller hat sich beide Beine gebrochen und muss im Bett liegen. Sie ist alleinerziehend, ihre Tochter Lena ist zwölf, und dann sind da noch der Hund und die Katze. Wir sollten helfen.\n\nB: Unbedingt. Am dringendsten ist wohl der Hund, er muss mehrmals am Tag raus. Ich könnte morgens vor der Arbeit mit ihm Gassi gehen.\n\nA: Und ich übernehme den Abend, ich bin um fünf Uhr zu Hause. Mittags könnte vielleicht Lena nach der Schule gehen, sie ist ja schon zwölf.\n\nB: Gute Idee, das macht sie bestimmt gern. Die Katze ist einfacher, Futter und Katzenklo kann Lena auch übernehmen. Was ist mit dem Einkaufen?\n\nA: Ich würde einmal pro Woche einen Großeinkauf machen. Frau Müller schreibt uns eine Liste. Für Kleinigkeiten zwischendurch kann Lena mit zum Bäcker gehen.\n\nB: Und das Kochen? Frau Müller kann ja nicht in der Küche stehen. Wir könnten abwechselnd kochen und etwas mehr machen, das man aufwärmen kann.\n\nA: Gute Idee. Vielleicht fragen wir auch andere Nachbarn. Wenn jeder einen Tag übernimmt, ist es für niemanden zu viel.\n\nB: Stimmt. Und Lena? Sie geht aufs Gymnasium in der sechsten Klasse. Hausaufgaben könnte sie bei Frau Müller am Bett machen, aber vielleicht braucht sie Hilfe.\n\nA: Ich kann ihr bei Mathe und Englisch helfen. Den Schulweg schafft sie allein, aber bei Regen könnte ich sie abholen, wenn ich Zeit habe.\n\nB: Gut. Wir sollten auch an Arzttermine denken. Frau Müller muss bestimmt zur Kontrolle. Dafür braucht sie einen Krankentransport, das muss der Arzt verordnen.\n\nA: Ich rufe morgen in der Praxis an. Lass uns einen Wochenplan machen und ihn in der Küche aufhängen, damit alle wissen, wer wann was macht.\n\nB: Einverstanden. Also: Hund morgens ich, abends du, mittags Lena; Großeinkauf du; Kochen abwechselnd mit den Nachbarn; Hausaufgabenhilfe du, Arzttermine kläre ich.\n\nA: Moment, die Arzttermine kläre ich, das habe ich doch gerade gesagt. Du fragst die Nachbarn, okay?\n\nB: Stimmt, entschuldige. Dann frage ich die Nachbarn und mache den Wochenplan.",
  },
  {
    title: "Tag der offenen Tür an der Sprachschule planen",
    body: "Sie lernen gemeinsam Deutsch in einer Sprachschule. Die Leitung der Schule möchte, dass auch andere Menschen die Schule besser kennenlernen. Deshalb sollen Sie gemeinsam mit Ihrem Partner / Ihrer Partnerin an Ihrem Sprachinstitut für die Besucher einen Tag der offenen Tür planen. Überlegen Sie sich gemeinsam ein Programm und sprechen Sie darüber, wer welche Aufgaben übernimmt. Ihnen steht ein Budget von 500 € zur Verfügung.",
    modelAnswer: "A: Die Schulleitung möchte einen Tag der offenen Tür, und wir haben 500 Euro Budget. Wie könnte das Programm aussehen?\n\nB: Ich fände Schnupperstunden gut. Besucher können an einer kurzen Deutschstunde teilnehmen, zum Beispiel für Anfänger und für Fortgeschrittene. So erleben sie, wie der Unterricht wirklich ist.\n\nA: Sehr gut. Außerdem könnten wir Kursteilnehmer erzählen lassen, warum sie hier lernen und was ihnen geholfen hat. Das wirkt glaubwürdiger als Werbung.\n\nB: Genau. Und für Leute, die schon etwas Deutsch können, einen kostenlosen Einstufungstest. Dann wissen sie gleich, welcher Kurs passt.\n\nA: Und etwas Unterhaltung: Wir könnten ein internationales Buffet machen, bei dem die Kursteilnehmer Spezialitäten mitbringen. Das kostet die Schule wenig.\n\nB: Gute Idee. Wofür brauchen wir dann das Budget? Ich denke an Plakate und Flyer, ungefähr 150 Euro, und Getränke und Geschirr, etwa 100 Euro.\n\nA: Dekoration mit Luftballons und Fahnen vielleicht noch 50 Euro. Und kleine Preise für ein Sprachquiz, zum Beispiel Gutscheine für einen Kurs, die stiftet die Schule selbst.\n\nB: Dann bleiben noch etwa 200 Euro. Wir könnten eine Anzeige in der Lokalzeitung schalten, damit mehr Menschen davon erfahren.\n\nA: Oder wir werben kostenlos in den sozialen Medien und behalten einen Teil als Reserve. Bei Veranstaltungen gibt es immer unerwartete Kosten.\n\nB: Das ist vernünftig. Machen wir eine kleine Anzeige für 100 Euro und behalten 100 Euro als Reserve. Wer übernimmt was?\n\nA: Ich organisiere die Schnupperstunden mit den Lehrern und den Einstufungstest.\n\nB: Dann kümmere ich mich um das Buffet, die Dekoration und die Werbung. Also: Schnupperstunden, Erfahrungsberichte, Einstufungstest, internationales Buffet, Sprachquiz – und das Budget reicht mit Reserve.\n\nA: Super. Ich schreibe die Planung für die Schulleitung auf.",
  },
  {
    title: "Spendenaktion zur Erneuerung eines Spielplatzes",
    body: "In der Straße, in der Sie wohnen, gibt es einen alten Spielplatz für Kinder. Dieser muss dringend erneuert werden, damit die Kinder dort spielen können. Direkt neben dem Spielplatz befindet sich eine große Grillhütte, in der man auch feiern kann. Außerdem gibt es einen Rasenplatz, auf dem zum Beispiel Fußball gespielt werden kann. Die Hütte und der Rasenplatz stehen Ihnen an einem Wochenende kostenlos zur Verfügung. Sprechen Sie mit Ihrem Partner / Ihrer Partnerin darüber, was Sie alles tun können, um Geld zu sammeln bzw. zu verdienen, damit der Spielplatz erneuert werden kann. Welche Ideen gibt es und wer ist wofür verantwortlich? Sie haben insgesamt ca. 5 Minuten Zeit.",
    modelAnswer: "A: Der Spielplatz in unserer Straße muss dringend erneuert werden. Wir haben an einem Wochenende kostenlos die Grillhütte und den Rasenplatz. Das ist eine tolle Chance, Geld zu sammeln. Was meinst du?\n\nB: Ich würde ein Nachbarschaftsfest daraus machen. Am Samstag ein Fußballturnier auf dem Rasenplatz, jede Mannschaft zahlt eine Startgebühr.\n\nA: Gute Idee, da machen bestimmt auch die Sportvereine mit. Und in der Grillhütte verkaufen wir Würstchen, Salate und Getränke. Die Salate könnten Nachbarn spenden.\n\nB: Genau, dann ist fast alles Gewinn. Für die Kinder machen wir einen Flohmarkt mit Spielzeug. Die Kinder verkaufen ihre alten Sachen und spenden einen Teil.\n\nA: Schön, dann sind die Kinder selbst beteiligt. Wir haben nur fünf Minuten, also verteilen wir gleich die Aufgaben. Ich übernehme das Turnier.\n\nB: Dann kümmere ich mich um die Grillhütte und das Essen. Wer macht den Flohmarkt?\n\nA: Vielleicht der Elternbeirat des Kindergartens. Ich frage morgen dort. Und am Sonntag? Das Fest könnte zwei Tage dauern.\n\nB: Am Sonntag vielleicht ein Kuchenbuffet und ein Konzert der Musikschule in der Hütte. Spenden statt Eintritt.\n\nA: Einverstanden. Für die Werbung machen wir Plakate und Zettel in die Briefkästen. Darauf zeigen wir ein Foto vom kaputten Spielplatz, damit jeder sieht, warum wir sammeln.\n\nB: Gute Idee. Die Plakate gestalte ich. Und wir sollten mit der Stadt sprechen. Vielleicht gibt sie Geld dazu, wenn wir einen Teil selbst sammeln.\n\nA: Das mache ich zusammen mit dem Turnier. Also: Samstag Fußballturnier, Grillen und Spielzeugflohmarkt, Sonntag Kuchen und Konzert. Ich mache das Turnier und spreche mit der Stadt und dem Elternbeirat, du übernimmst Essen und Plakate.\n\nB: Genau. Ich bin gespannt, wie viel wir zusammenbekommen.",
  },
  {
    title: "Aktion zur Geldbeschaffung für den Kindergarten",
    body: "Sie engagieren sich für den Kindergarten, den Ihr Sohn / Ihre Tochter besucht. Da der Leitung nicht viel Geld zur Verfügung steht, um Spielsachen anzuschaffen oder den Außenbereich zu verschönern, wollen Sie gemeinsam mit Ihrem Partner / Ihrer Partnerin an einem Wochenende im Kindergarten eine Aktion starten, um Geld einzunehmen. Sprechen Sie mit Ihrem Partner / Ihrer Partnerin darüber, was Sie alles tun können, um Geld für den Kindergarten zu verdienen, damit Projekte gestartet werden können.",
    modelAnswer: "A: Der Kindergarten unserer Kinder hat kaum Geld für neue Spielsachen und den Garten. Wir wollen an einem Wochenende eine Aktion starten. Hast du Ideen?\n\nB: Ich dachte an einen Tag der offenen Tür mit einem Kinderflohmarkt. Eltern verkaufen gebrauchte Kinderkleidung und Spielzeug, und für jeden Stand zahlen sie eine kleine Gebühr an den Kindergarten.\n\nA: Gute Idee. Gebrauchte Kindersachen werden immer gesucht. Dazu könnten wir ein Café im Gruppenraum einrichten, mit Kuchen, die die Eltern backen.\n\nB: Genau. Und für die Kinder Mitmachangebote, zum Beispiel Kinderschminken für einen Euro oder eine Bastelecke. So bleiben die Familien länger.\n\nA: Vielleicht kann auch jemand Fotos machen. Ein Vater von uns ist Fotograf, oder? Er könnte Familienfotos im Garten machen, und die Familien bezahlen eine Spende.\n\nB: Das ist eine schöne Idee, weil es etwas Besonderes ist. Wir müssen aber vorher fragen, ob er bereit ist, kostenlos zu arbeiten.\n\nA: Ich spreche mit ihm. Was wollen wir mit dem Geld genau machen? Das sollten wir mit der Leitung klären, damit wir es auf den Plakaten nennen können.\n\nB: Ich habe gehört, dass sie ein neues Klettergerüst und Hochbeete für den Garten möchte. Mit einem konkreten Ziel spenden die Leute lieber.\n\nA: Stimmt. Wir könnten auch eine Wunschliste mit Spielsachen aushängen. Wer möchte, kauft etwas davon und schenkt es dem Kindergarten.\n\nB: Sehr gut. Für die Werbung hängen wir Plakate in der Nachbarschaft auf und schreiben in die Elterngruppe. Ich übernehme die Plakate und den Flohmarkt.\n\nA: Dann kümmere ich mich um das Café, die Kuchenliste und den Fotografen. Die Bastelecke fragen wir die Erzieherinnen.\n\nB: Einverstanden. Also: Flohmarkt mit Standgebühr, Elterncafé, Kinderschminken und Basteln, Familienfotos gegen Spende und eine Wunschliste – alles für Klettergerüst und Hochbeete.\n\nA: Super. Dann wird der Garten im nächsten Sommer hoffentlich schöner.",
  },
  {
    title: "Programm für Bewohner eines Altenheims planen",
    body: "Sie engagieren sich ehrenamtlich im Altenheim Ihrer Stadt für die Bewohner des Hauses. Jetzt sollen Sie für ein Wochenende ein Programm für die alten Menschen aufstellen und gemeinsam mit ihnen einen schönen Tag oder zwei schöne Tage verbringen. Sprechen Sie mit Ihrem Partner / Ihrer Partnerin darüber, wie dieses Programm aussehen kann und wer welche Aufgaben übernimmt. Die Leitung des Altenheims stellt Ihnen die Cafeteria zur Verfügung. Sie haben insgesamt 6 Minuten Zeit.",
    modelAnswer: "A: Wir dürfen für die Bewohner des Altenheims ein Wochenendprogramm planen, und die Cafeteria steht uns zur Verfügung. Wir haben sechs Minuten. Was schlägst du vor?\n\nB: Ich würde am Samstagnachmittag ein Kaffeekränzchen mit Musik veranstalten. Viele ältere Menschen singen gern alte Lieder. Vielleicht kommt ein Akkordeonspieler.\n\nA: Schöne Idee. Wir sollten aber vorher mit der Leitung klären, was die Bewohner mögen und was gesundheitlich möglich ist, zum Beispiel beim Kuchen wegen Diabetes.\n\nB: Richtig, dann gibt es auch zuckerfreien Kuchen. Am Sonntagvormittag könnten wir einen kleinen Ausflug in den Park machen, für die, die gut zu Fuß sind, und für Rollstuhlfahrer mit Begleitung.\n\nA: Dafür brauchen wir viele Helfer. Ich frage in unserem Kurs und bei den Angehörigen. Für die Bewohner, die nicht mitkommen können, bieten wir in der Cafeteria Gesellschaftsspiele an.\n\nB: Gute Idee, Bingo ist sehr beliebt. Und am Sonntagnachmittag könnten wir einen Erzählnachmittag machen. Die Bewohner erzählen, wie das Leben früher war, und wir hören zu.\n\nA: Das finde ich besonders schön. Ältere Menschen erzählen gern von früher, und man lernt viel. Vielleicht bringen sie alte Fotos mit.\n\nB: Und zum Abschluss ein gemeinsames Abendessen in der Cafeteria. Die Küche des Hauses könnte etwas Besonderes kochen.\n\nA: Das müssen wir mit der Küche absprechen. Ich kümmere mich um die Gespräche mit der Leitung und der Küche und um die Helfer.\n\nB: Dann organisiere ich die Musik, die Spiele und den Ausflug. Den Erzählnachmittag leiten wir zusammen.\n\nA: Einverstanden. Also: Samstag Kaffeekränzchen mit Musik, Sonntag Spaziergang im Park oder Spiele, nachmittags Erzählen mit alten Fotos und zum Schluss ein gemeinsames Abendessen.\n\nB: Ich glaube, die Bewohner und wir werden ein schönes Wochenende haben.",
  },
  {
    title: "Aktion zur Geldbeschaffung für Schul-Tablets",
    body: "Ihr Kind besucht die 2. Klasse der Grundschule. Nach den Herbstferien findet am Samstag von 9 bis 15 Uhr ein Wandertag statt, an dem alle Schülerinnen und Schüler der Klassen 1 bis 4 sowie deren Eltern teilnehmen. Während des Wandertages und danach in der Schule soll Geld eingenommen werden, um Tablets für die Schule zu kaufen. Sprechen Sie mit Ihrem Partner / Ihrer Partnerin darüber, was Sie tun können, um Geld einzunehmen. Die Schule stellt Ihnen die Räumlichkeiten in der Schule zur Verfügung. Ihr Ziel sind Einnahmen von mindestens 500 €. Sie haben insgesamt 5 Minuten Zeit.",
    modelAnswer: "A: Beim Wandertag der Grundschule wollen wir mindestens 500 Euro für Tablets einnehmen. Wir haben fünf Minuten. Welche Ideen hast du?\n\nB: Wir könnten einen Sponsorenlauf aus der Wanderung machen. Die Kinder suchen sich vorher Sponsoren in der Familie, die pro Kilometer einen Betrag zahlen, zum Beispiel einen Euro.\n\nA: Gute Idee. Bei etwa hundert Kindern und acht Kilometern kommt da schnell viel zusammen. Unterwegs könnten wir an einer Pause Getränke und Obst verkaufen.\n\nB: Und nach der Wanderung in der Schule ein Kuchenbuffet. Die Eltern backen, die Kuchen werden gespendet, also ist alles Gewinn.\n\nA: Wir dürfen die Räume der Schule nutzen. In der Turnhalle könnten wir eine kleine Tombola machen. Die Preise fragen wir bei Geschäften in der Nähe an.\n\nB: Gut. Wir sollten auch zeigen, wofür das Geld ist: Ein Tablet am Eingang, mit dem man sieht, wie die Kinder damit lernen. Das überzeugt die Eltern.\n\nA: Stimmt. Und eine Spendentafel, auf der wir eintragen, wie viel schon zusammengekommen ist. Wenn wir die 500 Euro erreichen, freuen sich alle.\n\nB: Gute Idee. Jetzt zu den Aufgaben: Ich organisiere den Sponsorenlauf und schreibe die Sponsorenkarten für die Kinder.\n\nA: Dann kümmere ich mich um das Kuchenbuffet und den Getränkestand unterwegs. Wer macht die Tombola?\n\nB: Vielleicht der Elternbeirat der vierten Klassen. Ich frage morgen nach. Und das Tablet am Eingang zeigt uns bestimmt die Klassenlehrerin.\n\nA: Einverstanden. Also: Sponsorenlauf während der Wanderung, Getränke und Obst in der Pause, danach Kuchenbuffet und Tombola in der Schule und eine Spendentafel.\n\nB: Damit schaffen wir die 500 Euro bestimmt. Und falls am Ende sogar mehr zusammenkommt, kann die Schule noch Kopfhörer für die Tablets kaufen.",
  },
  {
    title: "Programm für ein internationales Jugendtreffen planen",
    body: "Entwickeln Sie ein 2-Tages-Programm für ein Treffen junger Leute aus Ihren Heimatstädten und aus einer deutschen / österreichischen / schweizerischen Stadt. Die Stiftung Internationale Jugend finanziert das Treffen mit 30.000 €. Sprechen Sie mit Ihrem Partner / Ihrer Partnerin über ein mögliches Programm und darüber, was alles unternommen werden soll. Sie haben ca. 5 Minuten Zeit dafür.",
    modelAnswer: "A: Wir planen ein zweitägiges Treffen junger Leute aus unseren Heimatstädten und aus Wien. Die Stiftung gibt uns 30.000 Euro. Das ist viel Geld. Wo soll das Treffen stattfinden?\n\nB: Ich würde Wien vorschlagen. Dann reisen unsere Gruppen an, und die Wiener Jugendlichen sind Gastgeber. Mit dem Geld können wir Reisekosten und Unterkunft für alle bezahlen.\n\nA: Einverstanden. Für die Unterkunft eignet sich eine Jugendherberge, dort gibt es auch Seminarräume. Wie wollen wir den ersten Tag gestalten?\n\nB: Am Vormittag ein Kennenlernen mit Spielen, damit die Hemmungen fallen. Danach Workshops in gemischten Gruppen zu Themen, die junge Leute bewegen, zum Beispiel Klimaschutz oder Ausbildung.\n\nA: Gute Idee. Die Workshops sollten aber nicht zu schulisch sein. Vielleicht arbeiten die Gruppen an einem kleinen Video oder einer Ausstellung, die sie am Ende präsentieren.\n\nB: Das finde ich super, so haben sie ein gemeinsames Ergebnis. Am Abend könnten wir einen interkulturellen Abend machen, an dem jede Gruppe etwas aus ihrer Stadt vorstellt.\n\nA: Und am zweiten Tag? Ich würde Wien zeigen, aber nicht als langweilige Führung, sondern als Stadtrallye in gemischten Teams.\n\nB: Gut. Am Nachmittag präsentieren die Gruppen ihre Projekte, und zum Abschluss gibt es ein gemeinsames Essen. Für Sprachprobleme brauchen wir ein paar Übersetzer oder Leute, die mehrere Sprachen sprechen.\n\nA: Richtig. Beim Budget sollten wir eine Liste machen: Reisekosten, Unterkunft, Verpflegung, Material, Rallye, Dolmetscher. Und etwa zehn Prozent als Reserve.\n\nB: Einverstanden. Ich kümmere mich um die Unterkunft und das Budget. Kannst du das Programm und die Workshops planen?\n\nA: Ja, und die Wiener Partner fragen wir nach Ideen für die Rallye. Also: Treffen in Wien, Jugendherberge, Tag eins Kennenlernen, Projektworkshops und Abend der Städte, Tag zwei Rallye, Präsentationen und Abschlussessen.\n\nB: Perfekt. Ich schreibe der Stiftung, dass wir einen Plan haben.",
  },
  {
    title: "Programm für eine Studierendengruppe aus D-A-CH planen",
    body: "Eine Gruppe deutscher / österreichischer / schweizerischer Studenten und Studentinnen ist in Ihre Heimatstadt eingeladen worden. Überlegen Sie, was für diese Gruppe interessant sein könnte. Machen Sie Ihrem Partner / Ihrer Partnerin Vorschläge und erstellen Sie gemeinsam ein Programm für zwei Tage.",
    modelAnswer: "A: Eine Gruppe Studierender aus Deutschland, Österreich und der Schweiz kommt zwei Tage in unsere Stadt. Wir kommen beide aus Istanbul, also planen wir für Istanbul. Was könnte sie interessieren?\n\nB: Natürlich die Geschichte. Am ersten Vormittag würde ich die Altstadt zeigen: die Hagia Sophia, die Blaue Moschee und den Großen Basar. Das gehört einfach dazu.\n\nA: Einverstanden, aber wir sollten nicht zu viel an einem Tag machen. Dort gibt es viele Touristen und lange Schlangen. Lieber früh morgens anfangen.\n\nB: Gute Idee. Am Nachmittag könnten wir eine Universität besuchen. Studierende interessiert bestimmt, wie man bei uns studiert. Wir könnten ein Treffen mit türkischen Studierenden organisieren.\n\nA: Das finde ich sehr wichtig. So entsteht ein echter Austausch und nicht nur Tourismus. Am Abend vielleicht eine Bootsfahrt auf dem Bosporus mit Blick auf die Stadt.\n\nB: Das ist wunderschön, besonders bei Sonnenuntergang. Am zweiten Tag würde ich das moderne Istanbul zeigen: die Viertel auf der asiatischen Seite, Cafés, Märkte und Kunstgalerien.\n\nA: Und ein Mittagessen in einem einfachen Lokal, in dem auch Einheimische essen. Dann probieren sie echte türkische Küche und nicht nur Touristenessen.\n\nB: Genau. Für den Transport nehmen wir die Fähre und die Straßenbahn. Das ist günstig und gehört zum Erlebnis.\n\nA: Wir sollten ihnen vorher ein paar Tipps geben, zum Beispiel zur Kleidung beim Moscheebesuch und zu ein paar türkischen Wörtern.\n\nB: Gute Idee. Ich organisiere das Treffen an der Universität und die Bootsfahrt.\n\nA: Dann plane ich die Führungen und das Essen und schreibe die Tipps. Also: Tag eins Altstadt, Universität und Bosporus, Tag zwei modernes Istanbul, Essen bei Einheimischen.\n\nB: Klingt nach zwei unvergesslichen Tagen.",
  },
  {
    title: "Sportnachmittag für den Kurs planen",
    body: "Viele Teilnehmerinnen und Teilnehmer aus Ihrem Kurs finden, dass es gut wäre, sich sportlich zu betätigen. Sie sollen gemeinsam einen Nachmittag planen, an dem sportliche Betätigung, Spiele und Wettkämpfe auf dem Programm stehen. Natürlich wollen alle Beteiligten auch Spaß haben. Entwickeln Sie gemeinsam das Programm. Sie haben insgesamt 6 Minuten Zeit.",
    modelAnswer: "A: Viele im Kurs möchten mehr Sport machen. Wir sollen einen Sportnachmittag mit Spielen und Wettkämpfen planen, und alle sollen Spaß haben. Wir haben sechs Minuten. Wo fangen wir an?\n\nB: Mit dem Ort. Der Sportplatz neben der Schule wäre gut, dort ist Platz für alles. Bei Regen könnten wir in die Turnhalle gehen.\n\nA: Gut. Beim Programm sollten wir daran denken, dass nicht alle sportlich sind. Deshalb lieber Spiele, bei denen Glück und Teamarbeit wichtiger sind als Kraft.\n\nB: Zum Beispiel Staffelläufe mit lustigen Aufgaben, Sackhüpfen oder Eierlaufen. Da lachen alle, und es kommt nicht auf Fitness an.\n\nA: Und ein Mannschaftsspiel wie Völkerball oder Volleyball. Wir mischen die Teams, damit nicht die sportlichsten Leute zusammen spielen.\n\nB: Gute Idee. Zum Aufwärmen könnte jemand eine kurze Gymnastik anleiten. Das ist wichtig, damit sich niemand verletzt.\n\nA: Stimmt. Und als Wettkampf ein kleines Turnier, bei dem jede Mannschaft Punkte sammelt. Die Gewinner bekommen einen lustigen Preis, zum Beispiel einen selbstgebastelten Pokal.\n\nB: Und am Ende sitzen alle zusammen, trinken etwas und essen Obst oder Würstchen. Das gehört dazu.\n\nA: Wir brauchen Material: Bälle, Säcke, Löffel und Eier – vielleicht lieber Tischtennisbälle statt echter Eier. Ich frage in der Schule, was wir ausleihen können.\n\nB: (lacht) Ja, Tischtennisbälle sind sauberer. Ich kümmere mich um die Getränke und das Essen und mache die Mannschaften.\n\nA: Und ich leite das Turnier und mache den Pokal. Also: Sportplatz oder Turnhalle, Aufwärmen, lustige Staffelspiele, gemischte Mannschaften, Turnier mit Pokal und am Schluss ein Picknick.\n\nB: Super, das wird bestimmt ein lustiger Nachmittag. Ich schreibe heute Abend noch in die Kursgruppe, damit sich alle den Termin freihalten.",
  },
  {
    title: "Unterhaltungsabend zum Tag der offenen Tür planen",
    body: "In Ihrer Sprachschule ist „Tag der offenen Tür“. Sie sollen einen Unterhaltungsabend für deutsche Erwachsene (ca. 20 Personen) planen. Denken Sie zum Beispiel an typische Speisen und Getränke aus Ihren Heimatländern, typische Musik, Dekoration, Spiele usw. Am Ende des Abends soll jeder Gast ein kleines Geschenk erhalten. Entwickeln Sie gemeinsam das Programm. Sie haben insgesamt 6 Minuten Zeit.",
    modelAnswer: "A: Zum Tag der offenen Tür sollen wir einen Unterhaltungsabend für etwa zwanzig deutsche Erwachsene planen. Wir kommen aus Brasilien und aus Vietnam. Wie wäre es, wenn wir beide Länder zeigen?\n\nB: Sehr gern. Beim Essen könnten wir Spezialitäten aus beiden Ländern anbieten: aus Brasilien zum Beispiel Pão de Queijo, also Käsebällchen, und aus Vietnam Frühlingsrollen.\n\nA: Perfekt, das kann man gut im Stehen essen. Bei den Getränken würde ich Säfte aus tropischen Früchten und vietnamesischen Eiskaffee anbieten.\n\nB: Und Musik? Am Anfang leise Bossa Nova im Hintergrund, später vielleicht ein kleiner Samba-Tanzkurs. Die Gäste machen bestimmt mit, wenn wir sie lustig dazu einladen.\n\nA: Gute Idee, aber nicht alle tanzen gern. Für sie könnten wir parallel ein Spiel anbieten, zum Beispiel ein Quiz über unsere Länder mit kleinen Preisen.\n\nB: Gut, dann kann jeder wählen. Für die Dekoration nehmen wir die Farben der Fahnen, grün-gelb und rot, und vietnamesische Laternen. Die gibt es günstig zu kaufen.\n\nA: Und als Geschenk für jeden Gast? Es sollte klein, aber typisch sein.\n\nB: Vielleicht ein kleines Säckchen brasilianischer Kaffee. Oder ein vietnamesisches Lesezeichen aus Bambus.\n\nA: Wir könnten beides kombinieren: Jeder bekommt eine kleine Tüte mit Kaffee und einem Lesezeichen. Und wir legen eine Karte mit einem Rezept bei, damit sie zu Hause etwas nachkochen können.\n\nB: Sehr schöne Idee! Wie läuft der Abend ab? Ich schlage vor: Begrüßung mit Getränken, dann das Buffet, danach Quiz und Tanz, und zum Schluss die Geschenke.\n\nA: Einverstanden. Ich kümmere mich um das Essen und die Rezeptkarten.\n\nB: Dann übernehme ich die Musik, den Tanzkurs, die Dekoration und die Geschenke. Das Quiz schreiben wir zusammen.\n\nA: Super. Ich glaube, die Gäste werden einen fröhlichen Abend haben.",
  },
];

/* ---------- Phrase cards Teil 3 ---------- */
const PHRASE_CARDS_T3 = [
  {
    title: 'Vorschläge machen',
    items: [
      'Ich würde vorschlagen, dass …',
      'Wollen wir …?',
      'Wie wäre es, wenn wir …?',
      'Wir könnten auch …',
      'Am besten wäre es, wenn …',
    ],
  },
  {
    title: 'Auf Vorschläge reagieren',
    items: [
      'Das ist eine gute Idee.',
      'Das finde ich auch.',
      'Hmm, das finde ich nicht so gut, weil …',
      'Das ist mir zu teuer / zu weit / zu kompliziert.',
      'Da hätte ich einen anderen Vorschlag.',
    ],
  },
  {
    title: 'Zustimmen und ablehnen',
    items: [
      'Einverstanden.',
      'Ja, das machen wir.',
      'Gut, dann sind wir uns einig.',
      'Das sehe ich anders.',
      'Lieber nicht, weil …',
    ],
  },
  {
    title: 'Nachfragen und abwägen',
    items: [
      'Was meinst du dazu?',
      'Wärst du damit einverstanden?',
      'Was hältst du davon?',
      'Wer könnte das übernehmen?',
    ],
  },
  {
    title: 'Kompromiss finden',
    items: [
      'Wie wäre es, wenn wir beides machen?',
      'Wir könnten uns so einigen: …',
      'Vielleicht können wir einen Kompromiss finden.',
      'Dann machen wir es doch so: …',
    ],
  },
  {
    title: 'Aufgaben verteilen und abschließen',
    items: [
      'Ich kann mich um … kümmern.',
      'Übernimmst du …?',
      'Könntest du bitte …?',
      'Fassen wir zusammen: …',
      'Also, wir treffen uns am … um …',
    ],
  },
];

/* ---------- Hilfsfunktionen ---------- */
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2), value);
    } else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return node;
}

/* Fortschritt: beide Normalisierer ergänzen dieselben Felder. */
function normalizeProgress(raw, out) {
  out.lastPracticedAt = typeof raw.lastPracticedAt === 'string' ? raw.lastPracticedAt : '';
  out.practiceCount = Number.isFinite(raw.practiceCount) && raw.practiceCount > 0 ? Math.floor(raw.practiceCount) : 0;
}

function normalizeTopic(raw) {
  const t = raw && typeof raw === 'object' ? raw : {};
  const out = {
    id: typeof t.id === 'string' && t.id ? t.id : uid(),
    title: typeof t.title === 'string' && t.title.trim() ? t.title.trim() : 'Ohne Titel',
    notes: typeof t.notes === 'string' ? t.notes : '',
    modelAnswer: typeof t.modelAnswer === 'string' ? t.modelAnswer : '',
    prepNotes: typeof t.prepNotes === 'string' ? t.prepNotes : '',
    checks: Array.from({ length: CHECKS.length }, (_, i) => Boolean(t.checks && t.checks[i])),
  };
  normalizeProgress(t, out);
  return out;
}

/* Texte (Teil 2) und Aufgaben (Teil 3) haben dieselbe Form: { id, title, body } */
function normalizeText(raw) {
  const t = raw && typeof raw === 'object' ? raw : {};
  const out = {
    id: typeof t.id === 'string' && t.id ? t.id : uid(),
    title: typeof t.title === 'string' && t.title.trim() ? t.title.trim() : 'Ohne Titel',
    body: typeof t.body === 'string' ? t.body : '',
    modelAnswer: typeof t.modelAnswer === 'string' ? t.modelAnswer : '',
    prepNotes: typeof t.prepNotes === 'string' ? t.prepNotes : '',
  };
  normalizeProgress(t, out);
  return out;
}

function markPracticed(item) {
  item.lastPracticedAt = new Date().toISOString();
  item.practiceCount = (item.practiceCount || 0) + 1;
  saveState();
}

function seedTopics() {
  return SEED_TOPICS.map((t) => normalizeTopic({ title: t.title, modelAnswer: t.modelAnswer }));
}

function seedTexts() {
  return SEED_TEXTS.map((t) => normalizeText({ title: t.title, body: t.body, modelAnswer: t.modelAnswer }));
}

function seedTasks() {
  return SEED_TASKS.map((t) => normalizeText({ title: t.title, body: t.body, modelAnswer: t.modelAnswer }));
}

/* ---------- Zustand und Speicherung ---------- */
const state = {
  topics: [],
  texts: [],
  tasks: [],
  currentTopicId: null,
  currentTextId: null,
  currentTaskId: null,
  editingTopicId: null,
  editing: { texts: null, tasks: null },
  prep: null, // { part: 't1' | 't2' | 't3', id }
  exam: null, // laufende oder gespeicherte Prüfungssimulation
  examHistory: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.topics)) {
        state.topics = parsed.topics.map(normalizeTopic);
        if (parsed.dataVersion === DATA_VERSION) {
          state.texts = Array.isArray(parsed.texts) ? parsed.texts.map(normalizeText) : seedTexts();
          state.tasks = Array.isArray(parsed.tasks) ? parsed.tasks.map(normalizeText) : seedTasks();
        } else {
          // Alte Start-Daten (ohne dataVersion) durch die neuen 66er-Listen ersetzen.
          state.texts = seedTexts();
          state.tasks = seedTasks();
        }
        state.examHistory = Array.isArray(parsed.examHistory)
          ? parsed.examHistory.map(normalizeExamRecord).filter(Boolean)
          : [];
        state.exam = normalizeActiveExam(parsed.exam);
        saveState();
        return;
      }
    }
  } catch (err) {
    console.warn('Gespeicherte Daten konnten nicht gelesen werden.', err);
  }
  state.topics = seedTopics();
  state.texts = seedTexts();
  state.tasks = seedTasks();
  saveState();
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        dataVersion: DATA_VERSION,
        topics: state.topics,
        texts: state.texts,
        tasks: state.tasks,
        examHistory: state.examHistory,
        exam: serializeActiveExam(),
      })
    );
  } catch (err) {
    console.warn('Speichern fehlgeschlagen.', err);
  }
}

function currentTopic() {
  return state.topics.find((t) => t.id === state.currentTopicId) || null;
}

function nowLabel() {
  return new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
}

/* ---------- DOM-Referenzen ---------- */
const $ = (id) => document.getElementById(id);

const VIEWS = {
  't1-list': $('view-t1-list'),
  't1-practice': $('view-t1-practice'),
  't2-list': $('view-t2-list'),
  't2-practice': $('view-t2-practice'),
  't3-list': $('view-t3-list'),
  't3-practice': $('view-t3-practice'),
  'prep': $('view-prep'),
  'exam': $('view-exam'),
  'progress': $('view-progress'),
};
const TAB_BUTTONS = { t1: $('tab-t1'), t2: $('tab-t2'), t3: $('tab-t3'), exam: $('tab-exam'), progress: $('tab-progress') };
const dataCard = $('data-card');

const topicListEl = $('topic-list');
const addForm = $('add-form');
const newTopicInput = $('new-topic');
const dataMsg = $('data-msg');
const practiceTitle = $('practice-title');
const practiceMeta = $('practice-meta');
const notesEl = $('notes');
const notesStatus = $('notes-status');
const modelEl = $('model');
const checksEl = $('checks');
const checkSummary = $('check-summary');
const redemittelEl = $('redemittel');

const textListEl = $('text-list');
const addTextForm = $('add-text-form');
const addTextToggle = $('toggle-add-text');
const newTextTitle = $('new-text-title');
const newTextBody = $('new-text-body');
const t2Title = $('t2-title');
const t2TextEl = $('t2-text');
const t2ModelEl = $('t2-model');
const t2PhrasesEl = $('t2-phrases');

const taskListEl = $('task-list');
const addTaskForm = $('add-task-form');
const addTaskToggle = $('toggle-add-task');
const newTaskTitle = $('new-task-title');
const newTaskBody = $('new-task-body');
const t3Title = $('t3-title');
const t3TaskEl = $('t3-task');
const t3ModelEl = $('t3-model');
const t3PhrasesEl = $('t3-phrases');

const prepTitle = $('prep-title');
const prepMeta = $('prep-meta');
const prepTaskEl = $('prep-task');
const prepNotesEl = $('prep-notes');
const prepNotesStatus = $('prep-notes-status');
const prepContinueBtn = $('prep-continue');
const progressListEl = $('progress-list');

/* ---------- Ansichten ---------- */
let currentViewName = 't1-list';

function showView(name) {
  currentViewName = name;
  stopAllTts();
  for (const [key, node] of Object.entries(VIEWS)) node.hidden = key !== name;
  dataCard.hidden = name.endsWith('-practice') || name === 'prep' || name === 'exam';
  const part = name === 'prep' ? (state.prep ? state.prep.part : '') : name.split('-')[0];
  for (const [key, tab] of Object.entries(TAB_BUTTONS)) {
    const on = key === part;
    tab.classList.toggle('active', on);
    tab.setAttribute('aria-pressed', String(on));
  }
  audioRecorders.forEach((r) => r.onViewChange(name));
  window.scrollTo(0, 0);
}

TAB_BUTTONS.t1.addEventListener('click', () => {
  pauseAllTimers();
  state.editingTopicId = null;
  state.prep = null;
  renderTopicList();
  showView('t1-list');
});

TAB_BUTTONS.t2.addEventListener('click', () => {
  pauseAllTimers();
  state.editingTopicId = null;
  state.editing.texts = null;
  state.prep = null;
  textCollection.render();
  showView('t2-list');
});

TAB_BUTTONS.t3.addEventListener('click', () => {
  pauseAllTimers();
  state.editingTopicId = null;
  state.editing.tasks = null;
  state.prep = null;
  taskCollection.render();
  showView('t3-list');
});

TAB_BUTTONS.exam.addEventListener('click', () => {
  pauseAllTimers();
  state.editingTopicId = null;
  state.prep = null;
  renderExam();
  showView('exam');
});

TAB_BUTTONS.progress.addEventListener('click', () => {
  pauseAllTimers();
  state.editingTopicId = null;
  state.prep = null;
  renderProgress();
  showView('progress');
});

/* ---------- Teil 1: Themenliste ---------- */
function topicMetaText(t) {
  const done = t.checks.filter(Boolean).length;
  const parts = [
    t.modelAnswer.trim() ? 'Modellantwort vorhanden' : 'Noch keine Modellantwort',
  ];
  if (t.notes.trim()) parts.push('Notizen vorhanden');
  parts.push(`Selbstcheck ${done}/${CHECKS.length}`);
  return parts.join(' · ');
}

function renderTopicList() {
  topicListEl.textContent = '';

  if (state.topics.length === 0) {
    topicListEl.append(
      el('li', { class: 'hint', style: 'margin:0' }, 'Noch keine Themen. Füge oben dein erstes Thema hinzu.')
    );
    return;
  }

  state.topics.forEach((t, index) => {
    const li = el('li', { class: 'topic' });

    if (state.editingTopicId === t.id) {
      li.classList.add('edit');
      const input = el('input', {
        type: 'text',
        value: t.title,
        maxlength: '120',
        'aria-label': 'Thema umbenennen',
      });
      const save = () => {
        const value = input.value.trim();
        if (!value) {
          input.focus();
          return;
        }
        t.title = value;
        state.editingTopicId = null;
        saveState();
        renderTopicList();
      };
      const form = el(
        'form',
        {
          class: 'topic-edit-form',
          onsubmit: (e) => {
            e.preventDefault();
            save();
          },
        },
        input,
        el('button', { type: 'submit', class: 'btn primary' }, 'Speichern'),
        el(
          'button',
          {
            type: 'button',
            class: 'btn',
            onclick: () => {
              state.editingTopicId = null;
              renderTopicList();
            },
          },
          'Abbrechen'
        )
      );
      li.append(form);
      topicListEl.append(li);
      requestAnimationFrame(() => input.focus());
      return;
    }

    li.append(
      el(
        'div',
        { class: 'topic-main' },
        el('span', { class: 'topic-num' }, index + 1),
        el(
          'div',
          {},
          el('p', { class: 'topic-title' }, t.title),
          el('p', { class: 'hint topic-meta' }, topicMetaText(t))
        )
      ),
      el(
        'div',
        { class: 'row topic-actions' },
        el(
          'button',
          { type: 'button', class: 'btn', onclick: () => openPrep('t1', t.id) },
          'Vorbereiten'
        ),
        el(
          'button',
          { type: 'button', class: 'btn primary', onclick: () => openPractice(t.id) },
          'Üben'
        ),
        el(
          'button',
          {
            type: 'button',
            class: 'btn',
            onclick: () => {
              state.editingTopicId = t.id;
              renderTopicList();
            },
          },
          'Umbenennen'
        ),
        el(
          'button',
          {
            type: 'button',
            class: 'btn danger',
            onclick: () => deleteTopic(t.id),
          },
          'Löschen'
        )
      )
    );
    topicListEl.append(li);
  });
}

function deleteTopic(id) {
  const t = state.topics.find((x) => x.id === id);
  if (!t) return;
  const ok = window.confirm(`Thema „${t.title}“ löschen?\nNotizen, Modellantwort und Selbstcheck gehen verloren.`);
  if (!ok) return;
  state.topics = state.topics.filter((x) => x.id !== id);
  if (state.editingTopicId === id) state.editingTopicId = null;
  deleteRecordingFor('t1', id);
  saveState();
  renderTopicList();
}

addForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = newTopicInput.value.trim();
  if (!title) return;
  const topic = normalizeTopic({ title });
  state.topics.push(topic);
  saveState();
  newTopicInput.value = '';
  renderTopicList();
  newTopicInput.focus();
});

/* ---------- Redemittel Teil 1 rendern ---------- */
function renderRedemittel() {
  redemittelEl.textContent = '';
  for (const group of REDEMITTEL) {
    redemittelEl.append(
      el(
        'div',
        { class: 'redemittel-group' },
        el('h4', {}, group.group),
        el(
          'ul',
          {},
          group.items.map((item) => el('li', {}, item))
        )
      )
    );
  }
}

/* ---------- Selbstcheck Teil 1 ---------- */
function renderChecks(topic) {
  checksEl.textContent = '';
  CHECKS.forEach((text, i) => {
    const id = `check-${i}`;
    const checkbox = el('input', {
      type: 'checkbox',
      id,
      checked: topic.checks[i],
      onchange: (e) => {
        topic.checks[i] = e.target.checked;
        checkbox.closest('li').classList.toggle('done', e.target.checked);
        updateCheckSummary(topic);
        saveState();
        refreshPracticeMeta();
      },
    });
    checksEl.append(
      el(
        'li',
        { class: topic.checks[i] ? 'done' : '' },
        el('label', { for: id }, checkbox, el('span', {}, text))
      )
    );
  });
  updateCheckSummary(topic);
}

function updateCheckSummary(topic) {
  const done = topic.checks.filter(Boolean).length;
  checkSummary.textContent =
    done === CHECKS.length
      ? `Alle ${CHECKS.length} Punkte erreicht. Sehr gut!`
      : `${done} von ${CHECKS.length} Punkten erreicht.`;
}

/* ---------- Teil 1: Übungsansicht ---------- */
function refreshPracticeMeta() {
  const topic = currentTopic();
  if (topic) practiceMeta.textContent = topicMetaText(topic);
}

function openPractice(id) {
  const topic = state.topics.find((t) => t.id === id);
  if (!topic) return;

  state.currentTopicId = id;
  state.editingTopicId = null;
  markPracticed(topic);
  recT1.show(id);

  practiceTitle.textContent = topic.title;
  notesEl.value = topic.notes;
  notesStatus.textContent = '';
  modelEl.value = topic.modelAnswer;
  refreshPracticeMeta();
  renderChecks(topic);
  t1Timer.reset();

  showView('t1-practice');
}

function closePractice() {
  pauseAllTimers();
  state.currentTopicId = null;
  renderTopicList();
  showView('t1-list');
}

$('back-btn').addEventListener('click', closePractice);

notesEl.addEventListener('input', () => {
  const topic = currentTopic();
  if (!topic) return;
  topic.notes = notesEl.value;
  saveState();
  notesStatus.textContent = `Gespeichert um ${nowLabel()} Uhr.`;
});

modelEl.addEventListener('input', () => {
  const topic = currentTopic();
  if (!topic) return;
  topic.modelAnswer = modelEl.value;
  saveState();
  refreshPracticeMeta();
});

/* ---------- Timer (wiederverwendbar für alle Teile) ---------- */
let audioCtx = null;
const timers = [];

function createTimer(els, duration, messages) {
  let remaining = duration; // Sekunden
  let running = false;
  let endAt = 0;
  let tickId = null;

  const formatTime = (seconds) => {
    const total = Math.max(0, Math.ceil(seconds));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  function render() {
    els.display.textContent = formatTime(remaining);
    const ratio = Math.max(0, Math.min(1, remaining / duration));
    els.fill.style.width = `${ratio * 100}%`;

    const lowAt = Math.min(15, duration * 0.2);
    const isLow = remaining <= lowAt && remaining > 0;
    els.display.classList.toggle('low', running && isLow);
    els.display.classList.toggle('done', remaining <= 0);
    els.fill.classList.toggle('low', isLow);

    if (running) els.toggle.textContent = 'Pause';
    else if (remaining > 0 && remaining < duration) els.toggle.textContent = 'Weiter';
    else els.toggle.textContent = 'Start';
  }

  function tick() {
    remaining = Math.max(0, (endAt - Date.now()) / 1000);
    if (remaining <= 0) {
      running = false;
      clearInterval(tickId);
      tickId = null;
      render();
      els.status.textContent = messages.done;
      beep();
      return;
    }
    render();
  }

  const api = {
    start() {
      if (running) return;
      timers.forEach((t) => {
        if (t !== api) t.pause(true);
      });
      if (remaining <= 0.05) remaining = duration;
      running = true;
      endAt = Date.now() + remaining * 1000;
      clearInterval(tickId);
      tickId = setInterval(tick, 200);
      render();
      els.status.textContent = messages.running;
    },
    pause(silent = false) {
      if (!running) return;
      remaining = Math.max(0, (endAt - Date.now()) / 1000);
      running = false;
      clearInterval(tickId);
      tickId = null;
      render();
      if (!silent) els.status.textContent = messages.paused;
    },
    reset() {
      running = false;
      clearInterval(tickId);
      tickId = null;
      remaining = duration;
      render();
      els.status.textContent = messages.ready;
    },
  };

  els.toggle.addEventListener('click', () => (running ? api.pause() : api.start()));
  els.resetBtn.addEventListener('click', () => api.reset());
  render();
  timers.push(api);
  return api;
}

function pauseAllTimers() {
  timers.forEach((t) => t.pause(true));
}

function beep() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const start = audioCtx.currentTime;
    [0, 0.3].forEach((offset) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.0001, start + offset);
      gain.gain.exponentialRampToValueAtTime(0.25, start + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + offset + 0.22);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(start + offset);
      osc.stop(start + offset + 0.25);
    });
  } catch (err) {
    // Kein Ton möglich – kein Problem.
  }
}

/* ---------- Timer-Instanzen ---------- */
const timerEls = (prefix) => ({
  display: $(`${prefix}-display`),
  fill: $(`${prefix}-fill`),
  status: $(`${prefix}-status`),
  toggle: $(`${prefix}-toggle`),
  resetBtn: $(`${prefix}-reset`),
});

const t1Timer = createTimer(timerEls('timer'), 90, {
  ready: 'Bereit. Drücke „Start“, wenn du sprechen möchtest.',
  running: 'Läuft … Sprich frei und schau nur kurz auf deine Notizen.',
  paused: 'Pausiert.',
  done: 'Zeit um! Fülle jetzt den Selbstcheck aus.',
});

const t2OpinionTimer = createTimer(timerEls('t2-opinion'), 60, {
  ready: 'Bereit: 1 Minute für deine Meinung.',
  running: 'Läuft … Sag jetzt deine Meinung zum Text.',
  paused: 'Pausiert.',
  done: 'Zeit um! Starte jetzt die Diskussion (5 Minuten).',
});

const t2DiscussionTimer = createTimer(timerEls('t2-discussion'), 300, {
  ready: 'Bereit: 5 Minuten Diskussion.',
  running: 'Läuft … Diskutiert jetzt gemeinsam.',
  paused: 'Pausiert.',
  done: 'Zeit um! Die Diskussion ist beendet.',
});

const t3Timer = createTimer(timerEls('t3-timer'), 300, {
  ready: 'Bereit: 5 Minuten Planung.',
  running: 'Läuft … Macht Vorschläge, reagiert aufeinander und einigt euch.',
  paused: 'Pausiert.',
  done: 'Zeit um! Vergleicht euren Plan mit der Aufgabe.',
});

const prepTimer = createTimer(timerEls('prep-timer'), 1200, {
  ready: 'Bereit: 20 Minuten Vorbereitung.',
  running: 'Läuft … Lies die Aufgabe und mache dir Notizen.',
  paused: 'Pausiert.',
  done: 'Zeit um! Du kannst jetzt mit dem Sprechen beginnen.',
});

/* ---------- Sammlungen: Texte (Teil 2) und Aufgaben (Teil 3) ---------- */
function textPreview(body) {
  const flat = body.replace(/\s+/g, ' ').trim();
  return flat.length > 140 ? `${flat.slice(0, 140)}…` : flat;
}

function makeCollection(cfg) {
  const coll = {
    key: cfg.key,
    listEl: cfg.listEl,
    formEl: cfg.formEl,
    toggleEl: cfg.toggleEl,
    titleInput: cfg.titleInput,
    bodyInput: cfg.bodyInput,
    itemClass: cfg.itemClass,
    emptyText: cfg.emptyText,
    toggleOpenLabel: cfg.toggleOpenLabel,
    openPractice: cfg.openPractice,
    prepPart: cfg.prepPart,
    render: () => renderCollection(coll),
    deleteItem: (id) => {
      const item = state[coll.key].find((x) => x.id === id);
      if (!item) return;
      if (!window.confirm(`„${item.title}“ löschen?`)) return;
      state[coll.key] = state[coll.key].filter((x) => x.id !== id);
      if (state.editing[coll.key] === id) state.editing[coll.key] = null;
      deleteRecordingFor(coll.prepPart, id);
      saveState();
      coll.render();
    },
    setFormOpen: (open) => {
      coll.formEl.hidden = !open;
      coll.toggleEl.setAttribute('aria-expanded', String(open));
      coll.toggleEl.textContent = open ? 'Abbrechen' : coll.toggleOpenLabel;
      if (open) coll.titleInput.focus();
    },
  };

  coll.toggleEl.addEventListener('click', () => coll.setFormOpen(coll.formEl.hidden));

  coll.formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = coll.titleInput.value.trim();
    const body = coll.bodyInput.value.trim();
    if (!title || !body) return;
    state[coll.key].push(normalizeText({ title, body }));
    saveState();
    coll.titleInput.value = '';
    coll.bodyInput.value = '';
    coll.setFormOpen(false);
    coll.render();
    coll.toggleEl.focus();
  });

  return coll;
}

function renderCollection(coll) {
  const items = state[coll.key];
  coll.listEl.textContent = '';

  if (items.length === 0) {
    coll.listEl.append(el('p', { class: 'hint', style: 'margin:0' }, coll.emptyText));
    return;
  }

  items.forEach((item) => {
    const wrap = el('article', { class: coll.itemClass });

    if (state.editing[coll.key] === item.id) {
      const titleInput = el('input', {
        type: 'text',
        value: item.title,
        maxlength: '120',
        'aria-label': 'Titel bearbeiten',
      });
      const bodyInput = el('textarea', { rows: '8', 'aria-label': 'Text bearbeiten' });
      bodyInput.value = item.body;

      const form = el(
        'form',
        {
          class: 'text-edit-form',
          onsubmit: (e) => {
            e.preventDefault();
            const title = titleInput.value.trim();
            const body = bodyInput.value.trim();
            if (!title || !body) return;
            item.title = title;
            item.body = body;
            state.editing[coll.key] = null;
            saveState();
            coll.render();
          },
        },
        titleInput,
        bodyInput,
        el(
          'div',
          { class: 'row' },
          el('button', { type: 'submit', class: 'btn primary' }, 'Speichern'),
          el(
            'button',
            {
              type: 'button',
              class: 'btn',
              onclick: () => {
                state.editing[coll.key] = null;
                coll.render();
              },
            },
            'Abbrechen'
          )
        )
      );
      wrap.append(form);
      coll.listEl.append(wrap);
      requestAnimationFrame(() => titleInput.focus());
      return;
    }

    wrap.append(
      el(
        'div',
        { class: 'text-item-head' },
        el('h3', {}, item.title),
        el(
          'div',
          { class: 'row' },
          el('button', { type: 'button', class: 'btn', onclick: () => openPrep(coll.prepPart, item.id) }, 'Vorbereiten'),
          el('button', { type: 'button', class: 'btn primary', onclick: () => coll.openPractice(item.id) }, 'Üben'),
          el(
            'button',
            {
              type: 'button',
              class: 'btn',
              onclick: () => {
                state.editing[coll.key] = item.id;
                coll.render();
              },
            },
            'Bearbeiten'
          ),
          el('button', { type: 'button', class: 'btn danger', onclick: () => coll.deleteItem(item.id) }, 'Löschen')
        )
      ),
      el('p', { class: 'text-preview' }, textPreview(item.body) || 'Noch kein Text.')
    );
    coll.listEl.append(wrap);
  });
}

/* ---------- Phrase cards rendern ---------- */
function renderPhraseCards(container, cards) {
  container.textContent = '';
  for (const card of cards) {
    container.append(
      el(
        'div',
        { class: 'phrase-card' },
        el('h4', {}, card.title),
        el(
          'ul',
          {},
          card.items.map((item) => el('li', {}, item))
        )
      )
    );
  }
}

/* ---------- Teil 2: Übungsansicht ---------- */
function openTextPractice(id) {
  const text = state.texts.find((t) => t.id === id);
  if (!text) return;

  state.editing.texts = null;
  markPracticed(text);
  recT2.show(id);

  state.currentTextId = id;
  t2Title.textContent = text.title;
  t2TextEl.textContent = text.body;
  t2ModelEl.value = text.modelAnswer || '';
  if (playerT2) playerT2.load();
  renderPhraseCards(t2PhrasesEl, PHRASE_CARDS);
  t2OpinionTimer.reset();
  t2DiscussionTimer.reset();

  showView('t2-practice');
}

function closeTextPractice() {
  pauseAllTimers();
  state.currentTextId = null;
  textCollection.render();
  showView('t2-list');
}

$('t2-back-btn').addEventListener('click', closeTextPractice);

t2ModelEl.addEventListener('input', () => {
  const text = state.texts.find((t) => t.id === state.currentTextId);
  if (!text) return;
  text.modelAnswer = t2ModelEl.value;
  saveState();
  if (playerT2) playerT2.refreshText();
});

/* ---------- Teil 3: Übungsansicht ---------- */
function openTaskPractice(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;

  state.editing.tasks = null;
  markPracticed(task);
  recT3.show(id);

  state.currentTaskId = id;
  t3Title.textContent = task.title;
  t3TaskEl.textContent = task.body;
  t3ModelEl.value = task.modelAnswer || '';
  if (playerT3) playerT3.load();
  renderPhraseCards(t3PhrasesEl, PHRASE_CARDS_T3);
  t3Timer.reset();

  showView('t3-practice');
}

function closeTaskPractice() {
  pauseAllTimers();
  state.currentTaskId = null;
  taskCollection.render();
  showView('t3-list');
}

$('t3-back-btn').addEventListener('click', closeTaskPractice);

t3ModelEl.addEventListener('input', () => {
  const task = state.tasks.find((t) => t.id === state.currentTaskId);
  if (!task) return;
  task.modelAnswer = t3ModelEl.value;
  saveState();
  if (playerT3) playerT3.refreshText();
});

/* ---------- Vorbereitung (20 Minuten, vor Teil 1, 2 und 3) ---------- */
const PARTS = {
  t1: { tab: 'Teil 1', label: 'Teil 1: Über Erfahrungen sprechen' },
  t2: { tab: 'Teil 2', label: 'Teil 2: Diskussion' },
  t3: { tab: 'Teil 3', label: 'Teil 3: Gemeinsam etwas planen' },
};

function itemsForPart(part) {
  if (part === 't1') return state.topics;
  if (part === 't2') return state.texts;
  if (part === 't3') return state.tasks;
  return [];
}

function prepItem() {
  if (!state.prep) return null;
  const { part, id } = state.prep;
  return itemsForPart(part).find((x) => x.id === id) || null;
}

function prepTaskText(part, item) {
  if (part === 't1') {
    return (
      `Thema: „${item.title}“\n\n` +
      'Bereite einen Vortrag von etwa 1,5 Minuten vor. Gliederung:\n' +
      '– Einleitung: Thema und warum du es gewählt hast\n' +
      '– Eigene Erfahrungen und Erlebnisse\n' +
      '– Ein oder zwei Beispiele\n' +
      '– Vor- und Nachteile\n' +
      '– Schluss: Zusammenfassung und deine Meinung'
    );
  }
  return item.body;
}

function openPrep(part, id) {
  if (!PARTS[part]) return;
  const item = itemsForPart(part).find((x) => x.id === id);
  if (!item) return;

  state.prep = { part, id };
  pauseAllTimers();

  prepTitle.textContent = item.title;
  prepMeta.textContent = `${PARTS[part].label} · 20 Minuten Vorbereitung`;
  prepTaskEl.textContent = prepTaskText(part, item);
  prepNotesEl.value = item.prepNotes || '';
  prepNotesStatus.textContent = '';
  prepContinueBtn.textContent = `Weiter zu ${PARTS[part].tab} →`;
  prepTimer.reset();

  showView('prep');
}

function closePrepToList() {
  const part = state.prep ? state.prep.part : 't1';
  pauseAllTimers();
  state.prep = null;
  if (part === 't1') {
    state.editingTopicId = null;
    renderTopicList();
    showView('t1-list');
  } else if (part === 't2') {
    state.editing.texts = null;
    textCollection.render();
    showView('t2-list');
  } else {
    state.editing.tasks = null;
    taskCollection.render();
    showView('t3-list');
  }
}

$('prep-back-btn').addEventListener('click', closePrepToList);

prepContinueBtn.addEventListener('click', () => {
  if (!state.prep) return;
  const { part, id } = state.prep;
  pauseAllTimers();
  state.prep = null;
  if (part === 't1') openPractice(id);
  else if (part === 't2') openTextPractice(id);
  else openTaskPractice(id);
});

prepNotesEl.addEventListener('input', () => {
  const item = prepItem();
  if (!item) return;
  item.prepNotes = prepNotesEl.value;
  saveState();
  prepNotesStatus.textContent = `Gespeichert um ${nowLabel()} Uhr.`;
});

/* ---------- Fortschritt ---------- */
function formatPracticed(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function renderProgress() {
  progressListEl.textContent = '';
  for (const part of ['t1', 't2', 't3']) {
    const items = itemsForPart(part);
    const practiced = items.filter((x) => x.lastPracticedAt).length;
    const sorted = items
      .map((item, index) => ({ item, index }))
      .sort((a, b) => {
        const ta = a.item.lastPracticedAt || '';
        const tb = b.item.lastPracticedAt || '';
        if (ta && tb) return tb.localeCompare(ta) || a.index - b.index;
        if (ta) return -1;
        if (tb) return 1;
        return a.index - b.index;
      });

    const list = el('ul', { class: 'progress-list' });
    if (items.length === 0) {
      list.append(el('li', { class: 'progress-empty hint' }, 'Noch keine Einträge.'));
    } else {
      for (const { item } of sorted) {
        const count = item.practiceCount || 0;
        const meta = item.lastPracticedAt
          ? `Zuletzt geübt: ${formatPracticed(item.lastPracticedAt)} · ${count}× geübt`
          : 'Noch nicht geübt';
        list.append(
          el(
            'li',
            { class: `progress-item${item.lastPracticedAt ? ' done' : ''}` },
            el('span', { class: 'progress-title' }, item.title),
            el('span', { class: 'progress-meta' }, meta)
          )
        );
      }
    }

    progressListEl.append(
      el(
        'div',
        { class: 'progress-section' },
        el(
          'div',
          { class: 'progress-head' },
          el('h3', {}, PARTS[part].label),
          el('span', { class: 'hint' }, `${practiced} von ${items.length} geübt`)
        ),
        list
      )
    );
  }

  // Prüfungssimulation: alle Versuche, neueste zuerst.
  const exams = state.examHistory
    .slice()
    .sort((a, b) => (Date.parse(b.at) || 0) - (Date.parse(a.at) || 0));
  const examList = el('ul', { class: 'exam-history' });
  if (exams.length === 0) {
    examList.append(el('li', { class: 'progress-empty hint' }, 'Noch keine Prüfungsversuche.'));
  } else {
    for (const r of exams) {
      const result = `${r.points} / ${r.max} Punkte (${r.percent} %) · ${r.passed ? 'bestanden' : 'nicht bestanden'}`;
      examList.append(
        el(
          'li',
          { class: 'exam-history-item' },
          el(
            'span',
            {},
            el('span', { class: 'progress-title' }, r.title),
            ' · ',
            `${EXAM_PARTS[r.part].tab} · ${formatPracticed(r.at) || 'Unbekanntes Datum'}`
          ),
          el('span', { class: 'progress-meta' }, result)
        )
      );
    }
  }
  progressListEl.append(
    el(
      'div',
      { class: 'progress-section' },
      el(
        'div',
        { class: 'progress-head' },
        el('h3', {}, 'Prüfungssimulation'),
        el('span', { class: 'hint' }, `${exams.length} ${exams.length === 1 ? 'Versuch' : 'Versuche'}`)
      ),
      examList
    )
  );
}

/* ---------- Aufnahmen (IndexedDB, lokal im Browser) ---------- */
const AUDIO_DB = 'telc-b2-muendlich-trainer-audio';
const AUDIO_STORE = 'recordings';
const audioRecorders = [];
let audioDbPromise = null;

function openAudioDb() {
  if (!('indexedDB' in window)) return Promise.reject(new Error('IndexedDB nicht verfügbar'));
  if (!audioDbPromise) {
    audioDbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(AUDIO_DB, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(AUDIO_STORE)) db.createObjectStore(AUDIO_STORE, { keyPath: 'key' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return audioDbPromise;
}

async function dbRequest(mode, run) {
  const db = await openAudioDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(AUDIO_STORE, mode);
    const req = run(tx.objectStore(AUDIO_STORE));
    if (mode === 'readonly') {
      req.onsuccess = () => resolve(req.result === undefined ? null : req.result);
      req.onerror = () => reject(req.error);
    } else {
      tx.oncomplete = () => resolve(null);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    }
  });
}

const audioKey = (part, id) => `${part}:${id}`;
const dbGetRecording = (key) => dbRequest('readonly', (store) => store.get(key));
const dbPutRecording = (rec) => dbRequest('readwrite', (store) => store.put(rec));
const dbDeleteRecording = (key) => dbRequest('readwrite', (store) => store.delete(key));
const dbClearRecordings = () => dbRequest('readwrite', (store) => store.clear());

function deleteRecordingFor(part, id) {
  dbDeleteRecording(audioKey(part, id)).catch(() => {});
}

function clearAllRecordings() {
  dbClearRecordings().catch(() => {});
}

function audioSupported() {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}

function pickAudioMime() {
  if (typeof MediaRecorder.isTypeSupported !== 'function') return '';
  const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
  return types.find((t) => MediaRecorder.isTypeSupported(t)) || '';
}

function formatDuration(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

function makeRecorder(viewName, part, containerId) {
  const root = $(containerId);
  const recordBtn = el('button', { type: 'button', class: 'btn primary' }, 'Aufnahme starten');
  const deleteBtn = el('button', { type: 'button', class: 'btn danger' }, 'Aufnahme löschen');
  const timerEl = el('span', { class: 'rec-timer', role: 'status' });
  const statusEl = el('p', { class: 'hint rec-status', role: 'status' });
  const metaEl = el('p', { class: 'hint rec-meta' });
  const audioEl = el('audio', { controls: true, preload: 'metadata' });
  const playerEl = el('div', { class: 'rec-player', hidden: true }, metaEl, audioEl);
  root.append(el('div', { class: 'row' }, recordBtn, deleteBtn, timerEl), statusEl, playerEl);

  const supported = audioSupported();
  let itemId = null;
  let recording = null; // { blob, url, savedAt, durationMs }
  let mediaRecorder = null;
  let stream = null;
  let chunks = [];
  let startedAt = 0;
  let tickId = null;
  let saving = false;

  function update(message) {
    if (!supported) {
      recordBtn.hidden = true;
      deleteBtn.hidden = true;
      playerEl.hidden = true;
      timerEl.textContent = '';
      statusEl.textContent = 'Aufnahmen werden in diesem Browser nicht unterstützt.';
      return;
    }
    recordBtn.disabled = false;
    if (recording) {
      recordBtn.textContent = 'Neue Aufnahme';
      deleteBtn.hidden = false;
      playerEl.hidden = false;
      metaEl.textContent = `Aufnahme vom ${formatPracticed(recording.savedAt)} · ${formatDuration(recording.durationMs)}`;
      statusEl.textContent = message || '';
    } else {
      recordBtn.textContent = 'Aufnahme starten';
      deleteBtn.hidden = true;
      playerEl.hidden = true;
      statusEl.textContent = message || 'Noch keine Aufnahme.';
    }
  }

  function clearPlayback() {
    audioEl.pause();
    audioEl.removeAttribute('src');
    audioEl.load();
    if (recording && recording.url) URL.revokeObjectURL(recording.url);
    recording = null;
  }

  function stopStream() {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      stream = null;
    }
  }

  async function show(id) {
    itemId = id;
    clearPlayback();
    if (!supported) {
      update();
      return;
    }
    timerEl.textContent = '';
    statusEl.textContent = 'Aufnahme wird geladen …';
    deleteBtn.hidden = true;
    playerEl.hidden = true;
    try {
      const rec = await dbGetRecording(audioKey(part, id));
      if (itemId !== id) return;
      if (rec && rec.blob) {
        recording = {
          blob: rec.blob,
          url: URL.createObjectURL(rec.blob),
          savedAt: rec.savedAt || '',
          durationMs: rec.durationMs || 0,
        };
        audioEl.src = recording.url;
      }
      update();
    } catch (err) {
      if (itemId === id) update('Gespeicherte Aufnahmen können nicht geladen werden.');
    }
  }

  async function start() {
    if (!supported || itemId === null || saving) return;
    if (recording) {
      const ok = window.confirm('Neue Aufnahme starten? Die gespeicherte Aufnahme wird ersetzt.');
      if (!ok) return;
    }
    audioEl.pause();
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      statusEl.textContent = 'Kein Mikrofon verfügbar. Erlaube den Mikrofon-Zugriff im Browser.';
      return;
    }
    try {
      const mimeType = pickAudioMime();
      mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    } catch (err) {
      stopStream();
      statusEl.textContent = 'Aufnahme konnte nicht gestartet werden.';
      return;
    }
    chunks = [];
    startedAt = Date.now();
    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };
    mediaRecorder.onstop = finish;
    mediaRecorder.onerror = () => {
      statusEl.textContent = 'Aufnahme fehlgeschlagen.';
    };
    try {
      mediaRecorder.start();
    } catch (err) {
      mediaRecorder = null;
      stopStream();
      update('Aufnahme konnte nicht gestartet werden.');
      return;
    }
    recordBtn.textContent = '■ Aufnahme stoppen';
    deleteBtn.hidden = true;
    playerEl.hidden = true;
    statusEl.textContent = 'Aufnahme läuft …';
    timerEl.textContent = '● 0:00';
    tickId = setInterval(() => {
      timerEl.textContent = `● ${formatDuration(Date.now() - startedAt)}`;
    }, 200);
  }

  async function finish() {
    clearInterval(tickId);
    tickId = null;
    stopStream();
    const id = itemId;
    const durationMs = Date.now() - startedAt;
    const type = (mediaRecorder && mediaRecorder.mimeType) || 'audio/webm';
    const blob = new Blob(chunks, { type });
    chunks = [];
    mediaRecorder = null;
    if (id === null || !blob.size) {
      timerEl.textContent = '';
      update();
      return;
    }
    saving = true;
    recordBtn.disabled = true;
    statusEl.textContent = 'Aufnahme wird gespeichert …';
    const savedAt = new Date().toISOString();
    try {
      await dbPutRecording({ key: audioKey(part, id), blob, mime: type, durationMs, savedAt });
      if (itemId !== id) return;
      if (recording && recording.url) URL.revokeObjectURL(recording.url);
      recording = { blob, url: URL.createObjectURL(blob), savedAt, durationMs };
      audioEl.src = recording.url;
      timerEl.textContent = '';
      update('Aufnahme gespeichert.');
    } catch (err) {
      timerEl.textContent = '';
      if (itemId === id) update('Aufnahme konnte nicht gespeichert werden.');
    } finally {
      saving = false;
    }
  }

  function stop() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      try {
        mediaRecorder.stop();
      } catch (err) {
        // Aufnahme war schon beendet.
      }
    }
    audioEl.pause();
  }

  async function remove() {
    if (itemId === null) return;
    if (!window.confirm('Aufnahme löschen?')) return;
    const id = itemId;
    clearPlayback();
    timerEl.textContent = '';
    update('Aufnahme gelöscht.');
    try {
      await dbDeleteRecording(audioKey(part, id));
    } catch (err) {
      if (itemId === id) update('Aufnahme konnte nicht gelöscht werden.');
    }
  }

  recordBtn.addEventListener('click', () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') stop();
    else start();
  });
  deleteBtn.addEventListener('click', remove);

  update();

  const api = {
    show,
    onViewChange(view) {
      if (view !== viewName) stop();
    },
  };
  audioRecorders.push(api);
  return api;
}

const recT1 = makeRecorder('t1-practice', 't1', 'rec-t1');
const recT2 = makeRecorder('t2-practice', 't2', 'rec-t2');
const recT3 = makeRecorder('t3-practice', 't3', 'rec-t3');

/* ---------- Sammlungs-Instanzen ---------- */
const textCollection = makeCollection({
  key: 'texts',
  listEl: textListEl,
  formEl: addTextForm,
  toggleEl: addTextToggle,
  titleInput: newTextTitle,
  bodyInput: newTextBody,
  itemClass: 'text-item',
  emptyText: 'Noch keine Texte. Füge oben deinen ersten Text hinzu.',
  toggleOpenLabel: 'Neuen Text hinzufügen',
  openPractice: openTextPractice,
  prepPart: 't2',
});

const taskCollection = makeCollection({
  key: 'tasks',
  listEl: taskListEl,
  formEl: addTaskForm,
  toggleEl: addTaskToggle,
  titleInput: newTaskTitle,
  bodyInput: newTaskBody,
  itemClass: 'text-item',
  emptyText: 'Noch keine Aufgaben. Füge oben deine erste Aufgabe hinzu.',
  toggleOpenLabel: 'Neue Aufgabe hinzufügen',
  openPractice: openTaskPractice,
  prepPart: 't3',
});

/* ---------- Export / Import ---------- */
function showDataMsg(text) {
  dataMsg.textContent = text;
}

/* Löscht alte Bedienzustände, wenn die Daten ersetzt werden (Import, Zurücksetzen). */
function resetTransientUi() {
  pauseAllTimers();
  state.currentTopicId = null;
  state.currentTextId = null;
  state.currentTaskId = null;
  state.editingTopicId = null;
  state.editing = { texts: null, tasks: null };
  state.prep = null;
  cancelExam();
  clearAllRecordings();
  newTopicInput.value = '';
  textCollection.setFormOpen(false);
  taskCollection.setFormOpen(false);
}

$('export-btn').addEventListener('click', () => {
  const payload = JSON.stringify(
    {
      app: 'telc-b2-muendlich-trainer',
      version: 7,
      exportedAt: new Date().toISOString(),
      topics: state.topics,
      texts: state.texts,
      tasks: state.tasks,
      examHistory: state.examHistory,
    },
    null,
    2
  );
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = el('a', { href: url, download: 'telc-b2-muendlich-backup.json' });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showDataMsg('Datei wurde exportiert.');
});

$('import-input').addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!parsed || !Array.isArray(parsed.topics)) throw new Error('Keine Themen gefunden');
      state.topics = parsed.topics.map(normalizeTopic);
      state.texts = Array.isArray(parsed.texts) ? parsed.texts.map(normalizeText) : seedTexts();
      state.tasks = Array.isArray(parsed.tasks) ? parsed.tasks.map(normalizeText) : seedTasks();
      state.examHistory = Array.isArray(parsed.examHistory)
        ? parsed.examHistory.map(normalizeExamRecord).filter(Boolean)
        : [];
      resetTransientUi();
      saveState();
      renderTopicList();
      textCollection.render();
      taskCollection.render();
      renderProgress();
      showDataMsg(
        `Import ok: ${state.topics.length} Themen, ${state.texts.length} Texte und ${state.tasks.length} Aufgaben geladen.`
      );
    } catch (err) {
      showDataMsg('Import fehlgeschlagen: Die Datei ist keine gültige Sicherung.');
    }
    e.target.value = '';
  };
  reader.readAsText(file);
});

$('reset-btn').addEventListener('click', () => {
  const ok = window.confirm('Alle Themen, Texte, Aufgaben, Notizen, Modellantworten und der Fortschritt werden durch die Beispieldaten ersetzt. Fortfahren?');
  if (!ok) return;
  state.topics = seedTopics();
  state.texts = seedTexts();
  state.tasks = seedTasks();
  state.examHistory = [];
  resetTransientUi();
  saveState();
  renderTopicList();
  textCollection.render();
  taskCollection.render();
  renderProgress();
  showDataMsg('Beispieldaten wiederhergestellt.');
});

/* ---------- Sprachausgabe (TTS) und Shadowing für Teil 2 und Teil 3 ---------- */
/* Android nutzt die eingebaute Text-to-Speech-Engine (offline, deutsche Stimmen).
   Im Browser (Vorschau) gibt es einen Fallback über die Web Speech API. */
const TTS = {
  bridge: typeof window.TelcAndroidTts !== 'undefined' ? window.TelcAndroidTts : null,
  web: typeof window.speechSynthesis !== 'undefined',
  ready: false,
  failed: false,
  message: '',
  handlers: new Map(),
  seq: 0,
  listeners: [],
  stoppedListeners: [],

  init() {
    if (this.bridge) {
      window.onTtsEvent = (id, type, msg) => this.onEvent(id, type, msg);
      try {
        const st = String(this.bridge.getStatus() || '');
        if (st === 'ready') this.setState(true, false, '');
        else if (st.indexOf('error:') === 0) this.setState(false, true, st.slice(6));
      } catch (e) {
        this.setState(false, true, 'Sprachausgabe nicht erreichbar.');
      }
    } else if (this.web) {
      this.setState(true, false, '');
    } else {
      this.setState(false, true, 'Dieses Gerät hat keine Sprachausgabe.');
    }
  },

  setState(ready, failed, message) {
    this.ready = ready;
    this.failed = failed;
    this.message = message || '';
    for (const fn of this.listeners) fn();
  },

  onEvent(id, type, msg) {
    if (type === 'ready') {
      this.setState(true, false, msg || '');
      return;
    }
    if (type === 'error' && !id) {
      this.failAll(msg || 'Sprachausgabe nicht verfügbar.');
      return;
    }
    if (type === 'stopped') {
      this.handlers.clear();
      for (const fn of this.stoppedListeners) fn();
      return;
    }
    const h = this.handlers.get(id);
    if (!h) return;
    if (type === 'start') {
      if (h.onStart) h.onStart();
    } else if (type === 'done') {
      this.handlers.delete(id);
      if (h.onDone) h.onDone();
    } else if (type === 'error') {
      this.handlers.delete(id);
      if (h.onFail) h.onFail(msg || 'Fehler bei der Sprachausgabe.');
    }
  },

  failAll(msg) {
    const pending = Array.from(this.handlers.values());
    this.handlers.clear();
    this.setState(false, true, msg);
    for (const h of pending) if (h.onFail) h.onFail(msg);
  },

  speak(text, speaker, rate, cbs) {
    if (!this.ready) {
      if (cbs && cbs.onFail) cbs.onFail(this.message || 'Sprachausgabe ist noch nicht bereit.');
      return '';
    }
    const id = 'u' + (++this.seq);
    this.handlers.set(id, cbs || {});
    if (this.bridge) {
      this.bridge.speak(id, text, speaker, rate);
    } else {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'de-DE';
      u.rate = rate;
      u.pitch = speaker === 'B' ? 0.8 : 1;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const de = voices.filter((v) => v.lang && v.lang.toLowerCase().indexOf('de') === 0);
      if (de.length >= 2) u.voice = de[speaker === 'B' ? 1 : 0];
      else if (de.length === 1) u.voice = de[0];
      u.onstart = () => this.onEvent(id, 'start', '');
      u.onend = () => this.onEvent(id, 'done', '');
      u.onerror = (e) => {
        const err = e && e.error ? e.error : '';
        if (err === 'canceled' || err === 'interrupted') return;
        this.onEvent(id, 'error', 'Fehler bei der Sprachausgabe.');
      };
      window.speechSynthesis.speak(u);
    }
    return id;
  },

  stop() {
    this.handlers.clear();
    if (this.bridge) {
      try {
        this.bridge.stop();
      } catch (e) { /* ignorieren */ }
    } else if (this.web) {
      window.speechSynthesis.cancel();
    }
  },

  openSettings() {
    if (this.bridge) {
      try {
        this.bridge.openSettings();
      } catch (e) { /* ignorieren */ }
    }
  },
};

/* Modellantwort („A: …“ / „B: …“) in Zeilen zerlegen. */
function parseDialogue(text) {
  const src = String(text || '').trim();
  if (!src) return [];
  const turns = [];
  let sawSpeaker = false;
  for (const raw of src.split(/\n\s*\n/)) {
    const part = raw.trim();
    if (!part) continue;
    const m = part.match(/^([AB])\s*:\s*([\s\S]*)$/);
    if (m) {
      sawSpeaker = true;
      turns.push({ role: m[1], text: m[2].trim() });
    } else if (sawSpeaker && turns.length) {
      turns[turns.length - 1].text += '\n' + part;
    } else {
      turns.push({ role: 'A', text: part });
    }
  }
  return turns;
}

const dialoguePlayers = [];

function createDialoguePlayer(prefix) {
  const controlsEl = $(prefix + '-tts');
  const dialogueEl = $(prefix + '-dialogue');
  const textareaEl = $(prefix + '-model');
  const editBtn = $(prefix + '-edit-btn');
  if (!controlsEl || !dialogueEl || !textareaEl) return null;

  let turns = [];
  let lineEls = [];
  let mode = null; // null | 'all' | 'shadow' | 'single'
  let myRole = 'B';
  let rate = 1;
  let active = false;
  let currentIndex = -1;
  let waiting = false;
  let waitTimer = null;
  let waitEnd = 0;

  /* Steuerung */
  const playAllBtn = el(
    'button',
    { type: 'button', class: 'btn primary tts-play-all', onclick: () => clickPlayAll() },
    '▶ Ganze Antwort'
  );
  const rateSelect = el('select', { class: 'tts-rate', 'aria-label': 'Tempo' });
  for (const r of [0.7, 0.85, 1, 1.15]) {
    const opt = el('option', { value: String(r) }, `${String(r).replace('.', ',')}×`);
    if (r === 1) opt.selected = true;
    rateSelect.append(opt);
  }
  rateSelect.addEventListener('change', () => {
    rate = parseFloat(rateSelect.value) || 1;
  });

  const roleABtn = el(
    'button',
    { type: 'button', class: 'btn tts-role', 'aria-pressed': 'false', onclick: () => chooseRole('A') },
    'Ich bin A'
  );
  const roleBBtn = el(
    'button',
    { type: 'button', class: 'btn tts-role', 'aria-pressed': 'true', onclick: () => chooseRole('B') },
    'Ich bin B'
  );
  const shadowBtn = el(
    'button',
    { type: 'button', class: 'btn tts-shadow', onclick: () => clickShadow() },
    '▶ Shadowing'
  );
  const nextBtn = el(
    'button',
    { type: 'button', class: 'btn tts-next', onclick: () => skipWait() },
    'Weiter ▶'
  );
  nextBtn.hidden = true;

  const noteEl = el('p', { class: 'tts-note' }, '');
  const settingsBtn = el(
    'button',
    { type: 'button', class: 'btn tts-settings', onclick: () => TTS.openSettings() },
    'Stimme einstellen'
  );
  const msgEl = el('div', { class: 'tts-message' }, noteEl, settingsBtn);
  msgEl.hidden = true;
  const statusEl = el('p', { class: 'hint tts-status', role: 'status' }, '');

  controlsEl.textContent = '';
  controlsEl.append(
    el(
      'div',
      { class: 'row tts-row' },
      playAllBtn,
      el('label', { class: 'tts-tempo' }, 'Tempo ', rateSelect)
    ),
    el(
      'div',
      { class: 'row tts-row' },
      el('span', { class: 'tts-label' }, 'Shadowing:'),
      roleABtn,
      roleBBtn,
      shadowBtn,
      nextBtn
    ),
    msgEl,
    statusEl
  );

  function setStatus(text) {
    statusEl.textContent = text || '';
  }

  function clearWaitTimer() {
    if (waitTimer) {
      clearInterval(waitTimer);
      waitTimer = null;
    }
  }

  function updateHighlight() {
    lineEls.forEach((node, i) => {
      const speaking = active && i === currentIndex && !(mode === 'shadow' && waiting);
      const listening = active && mode === 'shadow' && waiting && i === currentIndex;
      node.classList.toggle('is-speaking', speaking);
      node.classList.toggle('is-listening', listening);
      const btn = node.querySelector('.line-play');
      if (btn) btn.textContent = speaking || listening ? '⏹' : '▶';
      if ((speaking || listening) && node.scrollIntoView) {
        try {
          node.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        } catch (e) { /* ignorieren */ }
      }
    });
  }

  function updateUi() {
    playAllBtn.textContent = active && mode === 'all' ? '⏹ Stop' : '▶ Ganze Antwort';
    shadowBtn.textContent =
      active && mode === 'shadow' ? '⏹ Stop' : `▶ Shadowing (ich bin ${myRole})`;
    roleABtn.setAttribute('aria-pressed', String(myRole === 'A'));
    roleBBtn.setAttribute('aria-pressed', String(myRole === 'B'));
    roleABtn.classList.toggle('active', myRole === 'A');
    roleBBtn.classList.toggle('active', myRole === 'B');
    const disabled = !TTS.ready;
    playAllBtn.disabled = disabled;
    shadowBtn.disabled = disabled;
    nextBtn.hidden = !waiting;

    if (TTS.failed) {
      noteEl.textContent = TTS.message || 'Sprachausgabe nicht verfügbar.';
      noteEl.classList.add('is-error');
      settingsBtn.hidden = !TTS.bridge;
      msgEl.hidden = false;
    } else if (TTS.message) {
      noteEl.textContent = TTS.message;
      noteEl.classList.remove('is-error');
      settingsBtn.hidden = true;
      msgEl.hidden = false;
    } else if (!TTS.ready) {
      noteEl.textContent = 'Sprachausgabe startet …';
      noteEl.classList.remove('is-error');
      settingsBtn.hidden = true;
      msgEl.hidden = false;
    } else {
      msgEl.hidden = true;
    }
  }

  function renderDialogue() {
    dialogueEl.textContent = '';
    lineEls = [];
    turns = parseDialogue(textareaEl.value);
    if (!turns.length) {
      dialogueEl.append(el('p', { class: 'hint' }, 'Noch keine Modellantwort.'));
      return;
    }
    turns.forEach((turn, i) => {
      const line = el(
        'div',
        { class: `dialogue-line role-${turn.role.toLowerCase()}` },
        el('span', { class: 'speaker' }, turn.role),
        el('p', { class: 'dialogue-text' }, turn.text),
        el(
          'button',
          {
            type: 'button',
            class: 'btn line-play',
            'aria-label': `Zeile ${i + 1} (${turn.role}) vorlesen`,
            onclick: () => playSingle(i),
          },
          '▶'
        )
      );
      lineEls.push(line);
      dialogueEl.append(line);
    });
  }

  function ensureReady() {
    if (TTS.ready) return true;
    setStatus(TTS.failed ? '' : 'Sprachausgabe startet noch …');
    updateUi();
    return false;
  }

  function stopOthers() {
    for (const p of dialoguePlayers) if (p !== player) p.stop();
  }

  function finish(text) {
    active = false;
    mode = null;
    waiting = false;
    currentIndex = -1;
    clearWaitTimer();
    updateHighlight();
    setStatus(text || '');
    updateUi();
  }

  function fail(msg) {
    active = false;
    mode = null;
    waiting = false;
    currentIndex = -1;
    clearWaitTimer();
    updateHighlight();
    if (msg && !TTS.failed) setStatus('Fehler: ' + msg);
    else setStatus('');
    updateUi();
  }

  function stopPlayback(showIdle, silent) {
    active = false;
    mode = null;
    waiting = false;
    currentIndex = -1;
    clearWaitTimer();
    if (!silent) TTS.stop();
    updateHighlight();
    if (showIdle) setStatus('');
    updateUi();
  }

  /* Eine Zeile abspielen */
  function playSingle(i) {
    if (active && mode === 'single' && currentIndex === i) {
      stopPlayback(true);
      return;
    }
    if (!ensureReady()) return;
    stopOthers();
    stopPlayback(false);
    if (!turns[i]) return;
    active = true;
    mode = 'single';
    currentIndex = i;
    setStatus(`${turns[i].role} liest Zeile ${i + 1}.`);
    updateUi();
    updateHighlight();
    TTS.speak(turns[i].text, turns[i].role, rate, {
      onDone: () => {
        if (active && mode === 'single' && currentIndex === i) finish('');
      },
      onFail: (msg) => fail(msg),
    });
  }

  /* Ganze Antwort abspielen (A und B abwechselnd) */
  function playAllFrom(i) {
    if (!active || mode !== 'all') return;
    if (i >= turns.length) {
      finish('Fertig.');
      return;
    }
    const turn = turns[i];
    currentIndex = i;
    setStatus(`${turn.role} spricht · Zeile ${i + 1} von ${turns.length}`);
    updateHighlight();
    TTS.speak(turn.text, turn.role, rate, {
      onDone: () => {
        if (active && mode === 'all' && currentIndex === i) playAllFrom(i + 1);
      },
      onFail: (msg) => fail(msg),
    });
  }

  function clickPlayAll() {
    if (active && mode === 'all') {
      stopPlayback(true);
      return;
    }
    if (!ensureReady()) return;
    stopOthers();
    stopPlayback(false);
    if (!turns.length) {
      setStatus('Keine Modellantwort vorhanden.');
      return;
    }
    active = true;
    mode = 'all';
    updateUi();
    playAllFrom(0);
  }

  /* Shadowing: Der Partner spricht, dann bist du dran. */
  function nextPartnerTurn(from) {
    for (let i = from; i < turns.length; i++) if (turns[i].role !== myRole) return i;
    return -1;
  }

  function nextMyTurn(from) {
    for (let i = from; i < turns.length; i++) if (turns[i].role === myRole) return i;
    return -1;
  }

  function updateShadowStatus() {
    const sec = Math.max(1, Math.ceil((waitEnd - Date.now()) / 1000));
    setStatus(`Jetzt du als ${myRole}: Sprich deine Zeile laut. Noch ${sec} s.`);
  }

  function shadowSpeak(from) {
    if (!active || mode !== 'shadow') return;
    const i = nextPartnerTurn(from);
    if (i < 0) {
      finish(`Fertig. Du hast alle deine Zeilen als ${myRole} gesprochen.`);
      return;
    }
    const turn = turns[i];
    currentIndex = i;
    waiting = false;
    setStatus(`${turn.role} spricht. Höre zu.`);
    updateHighlight();
    TTS.speak(turn.text, turn.role, rate, {
      onDone: () => {
        if (active && mode === 'shadow' && currentIndex === i) shadowPause(i + 1);
      },
      onFail: (msg) => fail(msg),
    });
  }

  function shadowPause(from) {
    const i = nextMyTurn(from);
    if (i < 0) {
      finish(`Fertig. Du hast alle deine Zeilen als ${myRole} gesprochen.`);
      return;
    }
    const words = turns[i].text.split(/\s+/).filter(Boolean).length;
    const duration = Math.max(3000, Math.round(words * 600 + 1500));
    currentIndex = i;
    waiting = true;
    waitEnd = Date.now() + duration;
    updateHighlight();
    updateShadowStatus();
    updateUi();
    clearWaitTimer();
    waitTimer = window.setInterval(() => {
      if (!active || !waiting) return;
      if (Date.now() >= waitEnd) skipWait();
      else updateShadowStatus();
    }, 250);
  }

  function skipWait() {
    if (!waiting) return;
    waiting = false;
    clearWaitTimer();
    updateUi();
    updateHighlight();
    shadowSpeak(currentIndex + 1);
  }

  function clickShadow() {
    if (active && mode === 'shadow') {
      stopPlayback(true);
      return;
    }
    if (!ensureReady()) return;
    stopOthers();
    stopPlayback(false);
    if (!turns.length) {
      setStatus('Keine Modellantwort vorhanden.');
      return;
    }
    active = true;
    mode = 'shadow';
    updateUi();
    shadowSpeak(0);
  }

  function chooseRole(role) {
    if (myRole === role) return;
    myRole = role;
    if (active && mode === 'shadow') {
      const from = currentIndex < 0 ? 0 : currentIndex + 1;
      stopPlayback(false);
      if (!ensureReady()) return;
      active = true;
      mode = 'shadow';
      updateUi();
      shadowSpeak(from);
    } else {
      updateUi();
    }
  }

  function resetEdit() {
    textareaEl.hidden = true;
    if (editBtn) {
      editBtn.setAttribute('aria-expanded', 'false');
      editBtn.textContent = 'Modellantwort bearbeiten';
    }
  }

  if (editBtn) {
    editBtn.addEventListener('click', () => {
      const show = textareaEl.hidden;
      textareaEl.hidden = !show;
      editBtn.setAttribute('aria-expanded', String(show));
      editBtn.textContent = show ? 'Bearbeitung schließen' : 'Modellantwort bearbeiten';
      if (show) textareaEl.focus();
    });
  }

  TTS.listeners.push(updateUi);
  TTS.stoppedListeners.push(() => {
    if (active) stopPlayback(true, true);
    else updateUi();
  });

  const player = {
    load() {
      stopPlayback(true);
      resetEdit();
      renderDialogue();
      updateUi();
    },
    refreshText() {
      if (active) stopPlayback(true);
      renderDialogue();
      updateUi();
    },
    stop() {
      stopPlayback(true);
    },
  };
  dialoguePlayers.push(player);
  return player;
}

const playerT2 = createDialoguePlayer('t2');
const playerT3 = createDialoguePlayer('t3');

function stopAllTts() {
  for (const p of dialoguePlayers) if (p) p.stop();
}

TTS.init();

/* ---------- Prüfungssimulation (Teil 2 oder Teil 3) ---------- */
/* Zufälliger Text oder zufällige Aufgabe, feste Zeiten ohne Pause,
   danach Selbstbewertung nach den vier telc-Kriterien (höchstens 25 Punkte). */
const EXAM_CRITERIA = [
  {
    key: 'ausdruck',
    title: 'Ausdrucksfähigkeit',
    desc: 'Wortschatz und Ausdruck passen zu Inhalt und Rolle. Du kannst sagen, was du sagen willst.',
    options: [
      ['A', 7, 'voll angemessen'],
      ['B', 5, 'im Großen und Ganzen angemessen'],
      ['C', 3, 'kaum noch akzeptabel'],
      ['D', 0, 'nicht ausreichend'],
    ],
  },
  {
    key: 'aufgabe',
    title: 'Aufgabenbewältigung',
    desc: 'Du beteiligst dich aktiv am Gespräch, reagierst auf deinen Partner und sprichst flüssig.',
    options: [
      ['A', 7, 'voll angemessen'],
      ['B', 5, 'im Großen und Ganzen angemessen'],
      ['C', 3, 'kaum noch akzeptabel'],
      ['D', 0, 'nicht ausreichend'],
    ],
  },
  {
    key: 'richtigkeit',
    title: 'Formale Richtigkeit',
    desc: 'Satzbau und Formen (Syntax und Morphologie).',
    options: [
      ['A', 7, 'keine oder nur sehr vereinzelte Fehler'],
      ['B', 5, 'wenige Fehler, die das Verständnis nicht stören'],
      ['C', 3, 'viele Fehler, die das Verständnis erheblich stören'],
      ['D', 0, 'so viele Fehler, dass das Verständnis nicht möglich ist'],
    ],
  },
  {
    key: 'aussprache',
    title: 'Aussprache und Intonation',
    desc: 'Man versteht dich gut. Aussprache und Betonung sind klar.',
    options: [
      ['A', 4, 'kaum Abweichungen von der Standardsprache'],
      ['B', 2, 'wenige Abweichungen, gut verständlich'],
      ['C', 1, 'deutliche Abweichungen, schwer verständlich'],
      ['D', 0, 'nicht verständlich'],
    ],
  },
];
const EXAM_MAX_POINTS = EXAM_CRITERIA.reduce((sum, c) => sum + Math.max(...c.options.map((o) => o[1])), 0);
const EXAM_PASS_POINTS = 15; // 60 % von 25 Punkten

const EXAM_PHASES = {
  t2: [
    { key: 'prep', label: 'Vorbereitung', seconds: 1200, hint: 'Lies den Text und mache dir Notizen. Die Zeit läuft ohne Pause.' },
    { key: 'opinion', label: 'Meinung', seconds: 60, hint: 'Sag jetzt etwa 1 Minute deine Meinung. Die Zeit läuft ohne Pause.' },
    { key: 'discussion', label: 'Diskussion', seconds: 300, hint: 'Diskutiere jetzt etwa 5 Minuten mit deinem Partner. Die Zeit läuft ohne Pause.' },
  ],
  t3: [
    { key: 'prep', label: 'Vorbereitung', seconds: 1200, hint: 'Lies die Aufgabe und plant euren Plan. Die Zeit läuft ohne Pause.' },
    { key: 'planning', label: 'Planung', seconds: 300, hint: 'Plant jetzt etwa 5 Minuten gemeinsam. Die Zeit läuft ohne Pause.' },
  ],
};

const EXAM_PARTS = {
  t2: { tab: 'Teil 2', label: 'Teil 2: Diskussion', listKey: 'texts', itemName: 'Texte' },
  t3: { tab: 'Teil 3', label: 'Teil 3: Gemeinsam etwas planen', listKey: 'tasks', itemName: 'Aufgaben' },
};

const examRoot = $('exam-root');
let examTickId = null;
let examDoneBeeped = false;
let examUiPhaseIndex = 0;
let examTimerRefs = null;

function normalizeExamRecord(raw) {
  const r = raw && typeof raw === 'object' ? raw : null;
  if (!r) return null;
  if (r.part !== 't2' && r.part !== 't3') return null;
  const points = Number(r.points);
  if (!Number.isFinite(points) || points < 0 || points > EXAM_MAX_POINTS) return null;
  return {
    part: r.part,
    itemId: typeof r.itemId === 'string' ? r.itemId : '',
    title: typeof r.title === 'string' && r.title.trim() ? r.title.trim() : 'Ohne Titel',
    points: Math.round(points),
    max: EXAM_MAX_POINTS,
    percent: Math.round((points / EXAM_MAX_POINTS) * 100),
    passed: points >= EXAM_PASS_POINTS,
    scores: r.scores && typeof r.scores === 'object' ? r.scores : {},
    at: typeof r.at === 'string' ? r.at : '',
  };
}

/* Laufende oder noch nicht bewertete Prüfung speichern und wiederherstellen.
   Die Startzeit bleibt erhalten, damit der strenge Timer beim Neustart weiterläuft. */
function serializeActiveExam() {
  const e = state.exam;
  if (!e || e.saved) return null;
  return {
    part: e.part,
    itemId: e.itemId,
    startedAt: e.startedAt,
    notes: typeof e.notes === 'string' ? e.notes : '',
    scores: e.scores && typeof e.scores === 'object' ? e.scores : {},
  };
}

function normalizeActiveExam(raw) {
  const e = raw && typeof raw === 'object' ? raw : null;
  if (!e) return null;
  if (e.part !== 't2' && e.part !== 't3') return null;
  const startedAt = Number(e.startedAt);
  if (!Number.isFinite(startedAt) || startedAt <= 0) return null;
  return {
    part: e.part,
    itemId: typeof e.itemId === 'string' ? e.itemId : '',
    startedAt,
    notes: typeof e.notes === 'string' ? e.notes : '',
    scores: e.scores && typeof e.scores === 'object' ? e.scores : {},
    saved: false,
    result: null,
  };
}

function examItems(part) {
  return state[EXAM_PARTS[part].listKey] || [];
}

function examItem(exam) {
  return examItems(exam.part).find((x) => x.id === exam.itemId) || null;
}

function formatClock(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(total / 60);
  return `${String(m).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function examTotalSeconds(part) {
  return EXAM_PHASES[part].reduce((sum, p) => sum + p.seconds, 0);
}

/* Aktuelle Phase aus der Startzeit berechnen: Die Zeit läuft immer weiter,
   auch wenn die App im Hintergrund ist. */
function examProgress(exam, now) {
  const phases = EXAM_PHASES[exam.part];
  const elapsed = Math.max(0, (now - exam.startedAt) / 1000);
  let offset = 0;
  for (let i = 0; i < phases.length; i++) {
    const p = phases[i];
    if (elapsed < offset + p.seconds) {
      return { index: i, phase: p, remaining: p.seconds - (elapsed - offset), done: false };
    }
    offset += p.seconds;
  }
  return { index: phases.length, phase: null, remaining: 0, done: true };
}

function stopExamTick() {
  if (examTickId) {
    clearInterval(examTickId);
    examTickId = null;
  }
}

function startExamTick() {
  stopExamTick();
  examTickId = setInterval(examOnTick, 250);
}

function cancelExam() {
  stopExamTick();
  state.exam = null;
  examTimerRefs = null;
  saveState();
}

function examOnTick() {
  const exam = state.exam;
  if (!exam || exam.saved) {
    stopExamTick();
    return;
  }
  const prog = examProgress(exam, Date.now());
  if (prog.done) {
    stopExamTick();
    if (currentViewName === 'exam') renderExam();
    else if (!examDoneBeeped) {
      examDoneBeeped = true;
      beep();
    }
    return;
  }
  if (currentViewName !== 'exam') return;
  if (prog.index !== examUiPhaseIndex) {
    // Nächste Phase beginnt.
    examUiPhaseIndex = prog.index;
    beep();
    renderExam();
    return;
  }
  updateExamTimerUi(prog);
}

function updateExamTimerUi(prog) {
  if (!examTimerRefs || !prog.phase) return;
  const { display, fill } = examTimerRefs;
  display.textContent = formatClock(prog.remaining);
  const ratio = Math.max(0, Math.min(1, prog.remaining / prog.phase.seconds));
  fill.style.width = `${ratio * 100}%`;
  const lowAt = Math.min(15, prog.phase.seconds * 0.2);
  const isLow = prog.remaining <= lowAt && prog.remaining > 0;
  display.classList.toggle('low', isLow);
  fill.classList.toggle('low', isLow);
}

function renderExam() {
  const exam = state.exam;
  if (!exam) {
    examTimerRefs = null;
    renderExamSetup();
    return;
  }
  if (exam.saved) {
    examTimerRefs = null;
    renderExamSaved(exam);
    return;
  }
  const prog = examProgress(exam, Date.now());
  if (prog.done) {
    stopExamTick();
    examTimerRefs = null;
    if (!examDoneBeeped) {
      examDoneBeeped = true;
      beep();
    }
    renderExamScore(exam);
    return;
  }
  renderExamRun(exam, prog);
}

/* Startseite: Teil wählen, letzte Versuche ansehen */
function renderExamSetup() {
  examRoot.textContent = '';
  const statusEl = el('p', { class: 'hint', role: 'status' });

  const startPart = (part) => {
    const cfg = EXAM_PARTS[part];
    const items = examItems(part);
    if (!items.length) {
      statusEl.textContent = `Keine ${cfg.itemName} vorhanden. Füge zuerst im Tab ${cfg.tab} einen Eintrag hinzu.`;
      return;
    }
    const item = items[Math.floor(Math.random() * items.length)];
    state.exam = {
      part,
      itemId: item.id,
      startedAt: Date.now(),
      notes: '',
      scores: {},
      saved: false,
      result: null,
    };
    examDoneBeeped = false;
    examUiPhaseIndex = 0;
    markPracticed(item);
    startExamTick();
    renderExam();
  };

  examRoot.append(
    el(
      'div',
      { class: 'card' },
      el('h2', {}, 'Prüfungssimulation'),
      el(
        'p',
        { class: 'hint' },
        'Wähle Teil 2 oder Teil 3. Die Simulation wählt zufällig einen Text oder eine Aufgabe. Die Zeiten laufen ohne Pause, wie in der Prüfung.'
      ),
      el(
        'ul',
        { class: 'checks' },
        el('li', {}, el('span', {}, 'Teil 2: 20 Min Vorbereitung · 1 Min Meinung · 5 Min Diskussion')),
        el('li', {}, el('span', {}, 'Teil 3: 20 Min Vorbereitung · 5 Min Planung'))
      ),
      el(
        'p',
        { class: 'hint' },
        `Danach bewertest du dich selbst mit den vier telc-Kriterien: höchstens ${EXAM_MAX_POINTS} Punkte, ab ${EXAM_PASS_POINTS} Punkten bestanden.`
      ),
      el(
        'div',
        { class: 'row' },
        el(
          'button',
          { type: 'button', class: 'btn primary', onclick: () => startPart('t2') },
          'Teil 2: Diskussion simulieren'
        ),
        el(
          'button',
          { type: 'button', class: 'btn primary', onclick: () => startPart('t3') },
          'Teil 3: Planung simulieren'
        )
      ),
      statusEl
    )
  );

  if (state.examHistory.length) {
    const list = el('ul', { class: 'exam-history' });
    for (const r of state.examHistory.slice(0, 10)) {
      const result = `${r.points} / ${r.max} Punkte (${r.percent} %) · ${r.passed ? 'bestanden' : 'nicht bestanden'}`;
      list.append(
        el(
          'li',
          { class: 'exam-history-item' },
          el('span', {}, `${formatPracticed(r.at) || 'Unbekanntes Datum'} · ${EXAM_PARTS[r.part].tab} · ${r.title}`),
          el('span', { class: 'progress-meta' }, result)
        )
      );
    }
    examRoot.append(el('div', { class: 'card' }, el('h3', {}, 'Letzte Versuche'), list));
  }
}

/* Laufende Prüfung: feste Phase, Timer ohne Pause, Aufgabe und Notizen */
function renderExamRun(exam, prog) {
  const cfg = EXAM_PARTS[exam.part];
  const phases = EXAM_PHASES[exam.part];
  const item = examItem(exam);
  if (!item) {
    cancelExam();
    renderExamSetup();
    return;
  }
  examUiPhaseIndex = prog.index;
  examRoot.textContent = '';

  const steps = el('ul', { class: 'exam-steps' });
  phases.forEach((p, i) => {
    const cls = i === prog.index ? 'exam-step current' : i < prog.index ? 'exam-step past' : 'exam-step';
    steps.append(el('li', { class: cls }, p.label));
  });
  steps.append(el('li', { class: 'exam-step' + (prog.done ? ' current' : '') }, 'Bewertung'));

  const display = el('div', { class: 'timer-display', 'aria-live': 'off' }, formatClock(prog.remaining));
  const fill = el('div', { class: 'timer-fill' });
  const phaseMinutes = Math.round(prog.phase.seconds / 60);

  const runCard = el(
    'div',
    { class: 'card' },
    el('p', { class: 'eyebrow' }, `Prüfungssimulation · ${cfg.label}`),
    el('h2', {}, item.title),
    steps
  );

  const timerCard = el(
    'div',
    { class: 'card timer-card' },
    el('h3', {}, `Phase: ${prog.phase.label} · ${phaseMinutes} ${phaseMinutes === 1 ? 'Minute' : 'Minuten'}`),
    display,
    el('div', { class: 'timer-bar' }, fill),
    el('p', { class: 'exam-strict' }, 'Zeit läuft ohne Pause.'),
    el('p', { class: 'hint', role: 'status' }, prog.phase.hint),
    el(
      'div',
      { class: 'row' },
      el('button', {
        type: 'button',
        class: 'btn danger',
        onclick: () => {
          if (!window.confirm('Prüfung abbrechen? Der Versuch wird nicht gespeichert.')) return;
          cancelExam();
          renderExam();
        },
      }, 'Prüfung abbrechen')
    )
  );

  const taskCard = el(
    'div',
    { class: 'card' },
    el('h3', {}, exam.part === 't2' ? 'Lesetext' : 'Aufgabe'),
    el('div', { class: 'exam-text' }, item.body)
  );

  const cards = [runCard, timerCard, taskCard];
  if (prog.phase.key === 'prep') {
    const notes = el('textarea', {
      rows: '6',
      placeholder: 'Stichpunkte für deine Argumente oder euren Plan …',
      'aria-label': 'Notizen für die Prüfung',
    });
    notes.value = exam.notes || '';
    notes.addEventListener('input', () => {
      if (!state.exam) return;
      state.exam.notes = notes.value;
      saveState();
    });
    cards.push(el('div', { class: 'card' }, el('h3', {}, 'Notizen'), el('p', { class: 'hint' }, 'Nur für die Vorbereitung.'), notes));
  } else {
    cards.push(
      el(
        'div',
        { class: 'card' },
        el('p', { class: 'hint' }, exam.part === 't2' ? 'Sprich frei. Schau nicht auf Notizen.' : 'Sprecht frei miteinander. Schaut nicht auf Notizen.')
      )
    );
  }

  for (const c of cards) examRoot.append(c);
  examTimerRefs = { display, fill };
  updateExamTimerUi(prog);
}

/* Selbstbewertung nach den telc-Kriterien */
function examPointsFor(scores) {
  let points = 0;
  for (const c of EXAM_CRITERIA) {
    const letter = scores && scores[c.key];
    const opt = c.options.find((o) => o[0] === letter);
    if (opt) points += opt[1];
  }
  return points;
}

function renderExamScore(exam) {
  const cfg = EXAM_PARTS[exam.part];
  const item = examItem(exam);
  examRoot.textContent = '';

  const totalEl = el('div', { class: 'exam-score-total' }, `0 / ${EXAM_MAX_POINTS} Punkte`);
  const msgEl = el('p', { class: 'hint', role: 'status' }, '');
  const saveBtn = el('button', { type: 'button', class: 'btn primary', disabled: true }, 'Bewertung speichern');

  const updateSummary = () => {
    const points = examPointsFor(exam.scores);
    totalEl.textContent = `${points} / ${EXAM_MAX_POINTS} Punkte`;
    const complete = EXAM_CRITERIA.every((c) => c.options.some((o) => o[0] === exam.scores[c.key]));
    saveBtn.disabled = !complete;
    msgEl.textContent = complete ? '' : 'Wähle für jedes Kriterium eine Stufe.';
  };

  const scoreCard = el('div', { class: 'card' });
  scoreCard.append(
    el('p', { class: 'eyebrow' }, `Prüfungssimulation · ${cfg.label}`),
    el('h2', {}, item ? item.title : 'Aufgabe'),
    el('p', { class: 'hint' }, 'Die Zeit ist um. Bewerte jetzt deine Leistung.'),
    el('h3', {}, 'Selbstbewertung nach telc-Kriterien'),
    el(
      'p',
      { class: 'hint' },
      `Wähle für jedes Kriterium die Stufe, die am besten passt. Höchstens ${EXAM_MAX_POINTS} Punkte; ab ${EXAM_PASS_POINTS} Punkten (60 %) hast du in diesem Teil bestanden.`
    )
  );

  EXAM_CRITERIA.forEach((c, ci) => {
    const wrap = el('div', { class: 'exam-criterion' }, el('h4', {}, `${ci + 1}. ${c.title}`), el('p', { class: 'hint' }, c.desc));
    const optionsEl = el('div', { class: 'exam-options' });
    c.options.forEach(([letter, pts, desc]) => {
      const radio = el('input', {
        type: 'radio',
        name: `exam-${c.key}`,
        value: letter,
        checked: exam.scores[c.key] === letter,
      });
      const label = el(
        'label',
        { class: 'exam-option' + (exam.scores[c.key] === letter ? ' selected' : '') },
        radio,
        el('span', {}, `${letter} – ${desc}`),
        el('span', { class: 'exam-option-points' }, `${pts} ${pts === 1 ? 'Punkt' : 'Punkte'}`)
      );
      radio.addEventListener('change', () => {
        if (!radio.checked) return;
        exam.scores[c.key] = letter;
        saveState();
        optionsEl.querySelectorAll('.exam-option').forEach((o) => o.classList.remove('selected'));
        label.classList.add('selected');
        updateSummary();
      });
      optionsEl.append(label);
    });
    wrap.append(optionsEl);
    scoreCard.append(wrap);
  });

  saveBtn.addEventListener('click', () => {
    const points = examPointsFor(exam.scores);
    exam.result = {
      part: exam.part,
      itemId: exam.itemId,
      title: item ? item.title : 'Aufgabe',
      points,
      max: EXAM_MAX_POINTS,
      percent: Math.round((points / EXAM_MAX_POINTS) * 100),
      passed: points >= EXAM_PASS_POINTS,
      scores: { ...exam.scores },
      at: new Date().toISOString(),
    };
    exam.saved = true;
    state.examHistory.unshift(normalizeExamRecord(exam.result));
    state.examHistory = state.examHistory.slice(0, 20);
    saveState();
    renderExam();
  });

  scoreCard.append(totalEl, el('div', { class: 'row' }, saveBtn), msgEl);

  examRoot.append(scoreCard);
  if (item) {
    examRoot.append(
      el(
        'div',
        { class: 'card' },
        el('h3', {}, exam.part === 't2' ? 'Lesetext' : 'Aufgabe'),
        el('div', { class: 'exam-text' }, item.body)
      )
    );
  }
  updateSummary();
}

/* Gespeichertes Ergebnis */
function renderExamSaved(exam) {
  const cfg = EXAM_PARTS[exam.part];
  const item = examItem(exam);
  const r = exam.result || normalizeExamRecord(exam.result);
  examRoot.textContent = '';

  const card = el(
    'div',
    { class: 'card' },
    el('p', { class: 'eyebrow' }, `Prüfungssimulation · ${cfg.label}`),
    el('h2', {}, r.title),
    el(
      'div',
      { class: 'exam-score-result' + (r.passed ? '' : ' fail') },
      `${r.points} von ${r.max} Punkten (${r.percent} %) · ${r.passed ? 'bestanden' : 'nicht bestanden'} (Grenze: ${EXAM_PASS_POINTS} Punkte)`
    ),
    el('h3', {}, 'Deine Bewertung'),
    el(
      'ul',
      { class: 'checks' },
      EXAM_CRITERIA.map((c) => {
        const opt = c.options.find((o) => o[0] === (r.scores && r.scores[c.key]));
        return el(
          'li',
          {},
          el('span', {}, `${c.title}: ${opt ? `${opt[0]} – ${opt[1]} ${opt[1] === 1 ? 'Punkt' : 'Punkte'}` : 'nicht bewertet'}`)
        );
      })
    ),
    el('p', { class: 'hint' }, 'Das ist deine Selbsteinschätzung, keine offizielle Bewertung.'),
    el(
      'div',
      { class: 'row' },
      item
        ? el(
            'button',
            {
              type: 'button',
              class: 'btn primary',
              onclick: () => {
                const part = exam.part;
                const id = exam.itemId;
                cancelExam();
                if (part === 't2') openTextPractice(id);
                else openTaskPractice(id);
              },
            },
            'Zur Übung mit Modellantwort'
          )
        : null,
      el(
        'button',
        {
          type: 'button',
          class: 'btn',
          onclick: () => {
            cancelExam();
            renderExam();
          },
        },
        'Neue Prüfung'
      )
    )
  );
  examRoot.append(card);
}

renderExam();

/* ---------- Android Zurück-Taste ---------- */
/* Gibt true zurück, wenn die App die Taste verarbeitet hat. false = auf der Hauptliste (App beenden). */
function handleAndroidBack() {
  if (currentViewName === 't1-list') {
    if (state.editingTopicId) {
      state.editingTopicId = null;
      renderTopicList();
      return true;
    }
    return false;
  }
  if (currentViewName === 't1-practice') {
    closePractice();
    return true;
  }
  if (currentViewName === 't2-practice') {
    closeTextPractice();
    return true;
  }
  if (currentViewName === 't3-practice') {
    closeTaskPractice();
    return true;
  }
  if (currentViewName === 'prep') {
    closePrepToList();
    return true;
  }
  if (currentViewName === 'exam') {
    if (state.exam) {
      if (!state.exam.saved && !window.confirm('Prüfung abbrechen? Der Versuch wird nicht gespeichert.')) return true;
      cancelExam();
      renderExam();
      return true;
    }
    // Startseite der Prüfung: zurück zur Hauptliste (Teil 1).
  }
  // Teil-2-Liste, Teil-3-Liste, Prüfung und Fortschritt: zurück zur Hauptliste (Teil 1).
  pauseAllTimers();
  state.editingTopicId = null;
  state.editing.texts = null;
  state.editing.tasks = null;
  state.prep = null;
  renderTopicList();
  showView('t1-list');
  return true;
}

window.handleAndroidBack = handleAndroidBack;

/* ---------- Start ---------- */
loadState();
renderTopicList();
renderRedemittel();
textCollection.render();
taskCollection.render();
renderProgress();
renderExam();
if (state.exam) {
  // Gespeicherte Prüfung wieder öffnen: richtige Phase und weiterlaufende Zeit.
  showView('exam');
  if (!state.exam.saved && !examProgress(state.exam, Date.now()).done) startExamTick();
} else {
  showView('t1-list');
}
