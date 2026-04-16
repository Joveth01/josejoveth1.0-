import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality } from "@google/genai";
import { motion, AnimatePresence } from "motion/react";
import { VolumeX, Play, Loader2, Mic, SkipForward, SkipBack, Download, History, Trash2, Clock, Globe } from "lucide-react";

type LanguageCode = 'en' | 'fr' | 'it' | 'es' | 'de' | 'el' | 'he' | 'zh' | 'ru';

const REFLECTIONS: Record<LanguageCode, string> = {
  en: `On Thursday, April 16, 2026, I went to Jean Piaget University to attend a certificate award ceremony for the completion of a Mandarin course. Present at the event were the Chinese ambassador to Angola, the Rector of Jean Piaget University, the Director of the Confucius Institute in Luanda, who was Angolan, and her Secretary, who was Chinese.

As the ceremony gradually unfolded, the Secretary of the Confucius Institute took the microphone and, after saying a few words while seated, stood up in order to hand the microphone to the master of ceremonies, who was in front of him on a considerably elevated stage.

As soon as he stood up, two Chinese individuals — specifically a man and a woman, who were Mandarin instructors — quickly walked toward the Secretary to receive the microphone, in order to prevent him from having to stand up or go through the effort of delivering it himself; however, without success, they were unable to arrive in time, as the Secretary had already handed over the microphone.

This very simple behavior sparked great curiosity in me. I found the promptness, humility, and willingness to serve beautiful; however, one question would not leave my mind: what if they were not Chinese displaying this attitude? What if they were people of other nationalities? What if they were Angolans? Would I think or feel the same?

From this, I reached a conclusion: context changes our perspective on certain realities. So, when you are undervalued or seen negatively, it does not mean that you have no value; it simply means that, within that context or for those people, you are not valued — and that is perfectly okay. It is merely the context and the perspective of others.

Therefore, to turn this situation around, you must build yourself piece by piece, brick by brick, so that, regardless of the context, you feel sufficient and self-valued. Invest in your growth and learn to interpret circumstances and, above all, context.`,
  fr: `Le jeudi 16 avril 2026, je me suis rendu à l’Université Jean Piaget pour assister à une cérémonie de remise de certificats de fin de formation en mandarin. Étaient présents l’ambassadeur de Chine en Angola, le recteur de l’Université Jean Piaget, la directrice de l’Institut Confucius à Luanda, qui était angolaise, ainsi que son secrétaire, qui était chinois.

Au fur et à mesure que la cérémonie se déroulait, le secrétaire de l’Institut Confucius prit le micro et, après avoir prononcé quelques mots en étant assis, se leva afin de le remettre au maître de cérémonie, qui se trouvait devant lui sur une estrade d’une hauteur assez marquée.

Dès qu’il se leva, deux personnes chinoises — précisément un homme et une femme, tous deux enseignants de mandarin — se dirigèrent rapidement vers le secrétaire afin de recevoir le micro, dans le but d’éviter qu’il ne se lève ou qu’il ne fasse l’effort de le remettre lui-même ; cependant, sans succès, ils ne purent arriver à temps, car le secrétaire avait déjà remis le micro.

Ce comportement, pourtant très simple, éveilla en moi une grande curiosité. J’ai trouvé belle la promptitude, l’humilité et la volonté de servir ; cependant, une question ne quittait pas mon esprit : et si ce n’étaient pas des Chinois qui avaient cette attitude ? Et s’il s’agissait de personnes d’autres nationalités ? Et s’il s’agissait d’Angolais ? Est-ce que je penserais ou ressentirais la même chose ?

De là, je suis arrivé à une conclusion : le contexte modifie notre perception de certaines réalités. Ainsi, lorsque tu es sous-estimé ou mal perçu, cela ne signifie pas que tu n’as pas de valeur ; cela signifie simplement que, dans ce contexte ou pour ces personnes, tu n’es pas valorisé — et cela est tout à fait acceptable. Il s’agit simplement du contexte et de la perspective des autres.

Par conséquent, pour inverser cette situation, tu dois te construire toi-même, pièce par pièce, brique par brique, afin que, quel que soit le contexte, tu te sentes suffisant et valorisé. Investis dans ta croissance et apprennez à interpréter les circonstances et, surtout, le contexte.`,
  it: `Giovedì 16 aprile 2026, mi sono recato all'Università Jean Piaget per assistere a una cerimonia di consegna dei certificati di fine corso di mandarino. Erano presenti l'ambasciatore cinese in Angola, il rettore dell'Università Jean Piaget, la direttrice dell'Istituto Confucio di Luanda, che era angolana, e il suo segretario, che era cinese.

Durante lo svolgimento della cerimonia, il segretario dell'Istituto Confucio prese il microfono e, dopo aver pronunciato poche parole da seduto, si alzò per consegnarlo al maestro di cerimonie, che si trovava davanti a lui su un palco piuttosto alto.

Non appena si alzò, due cittadini cinesi — un uomo e una donna, entrambi insegnanti di mandarino — si diressero rapidamente verso il segretario per prendere il microfono, al fine di evitargli di alzarsi o di fare lo sforzo di consegnarlo personalmente; tuttavia, senza successo, non arrivarono in tempo poiché il segretario lo aveva già consegnato.

Questo comportamento, seppur molto semplice, accese in me una grande curiosità. Trovai splendida la prontezza, l'umiltà e la volontà di servire; tuttavia, una domanda continuava a ronzarmi in testa: e se non fossero stati cinesi ad avere questo atteggiamento? E se fossero state persone di altre nazionalità? E se fossero stati angolani? Avrei pensato o provato la stessa cosa?

Da questo episodio, sono giunto a una conclusione: il contesto modifica la nostra percezione di certe realtà. Quindi, quando vieni sottovalutato o considerato negativamente, non significa che tu non valga nulla; significa semplicemente che, in quel contesto o per quelle persone, non sei valorizzato — e va bene così. È solo questione di contesto e della prospettiva altrui.

Pertanto, per ribaltare questa situazione, devi costruirti pezzo dopo pezzo, mattone su mattone, affinché, a prescindere dal contesto, tu possa sentirti sufficiente e darti il giusto valore. Investi nella tua crescita e impara a interpretare le circostanze e, soprattutto, il contesto.`,
  es: `El jueves 16 de abril de 2026, fui a la Universidad Jean Piaget para asistir a una ceremonia de entrega de certificados de finalización del curso de mandarín. Estuvieron presentes el embajador de China en Angola, el rector de la Universidad Jean Piaget, la directora del Instituto Confucio en Luanda, que era angoleña, y su secretario, que era chino.

A medida que la ceremonia se desarrollaba, el secretario del Instituto Confucio tomó el micrófono y, después de pronunciar algunas palabras sentado, se levantó para entregarlo al maestro de ceremonias, que se encontraba frente a él en una tarima de altura considerable.

Cuando se levantó, inmediatamente dos personas chinas —un hombre y una mujer, ambos instructores de mandarín— caminaron rápidamente hacia el secretario para recibir el micrófono, con el fin de evitar que él tuviera que levantarse o hacer el esfuerzo de entregarlo personalmente; sin embargo, no tuvieron éxito, ya que no llegaron a tiempo y el secretario ya había entregado el micrófono.

Este comportamiento tan simple despertó en mí una gran curiosidad. Me pareció hermosa la prontitud, la humildad y la voluntad de servir; sin embargo, una pregunta no salía de mi mente: ¿y si no hubieran sido chinos quienes tuvieron esta actitud? ¿Y si fueran personas de otras nacionalidades? ¿Y si fueran angoleños? ¿Pensaría o sentiría lo mismo?

A partir de ahí llegué a una conclusión: el contexto cambia nuestra percepción de ciertas realidades. Por lo tanto, cuando eres desvalorizado o mal visto, no significa que no tengas valor; significa simplemente que, en ese contexto o para esas personas, no eres valorado — y eso está bien. Es solo el contexto y la perspectiva de los demás.

Por lo tanto, para cambiar esta situación, debes construirte a ti mismo, pieza por pieza, ladrillo por ladrillo, para que, independientemente del contexto, te sientas suficiente y con valor propio. Invierte en tu crecimiento y aprende a interpretar las circunstancias y, sobre todo, el contexto.`,
  de: `Am Donnerstag, den 16. April 2026, ging ich zur Jean-Piaget-Universität, um an einer Zeremonie zur Verleihung von Zertifikaten für den Abschluss eines Mandarinkurses teilzunehmen. An der Veranstaltung nahmen der chinesische Botschafter in Angola, der Rektor der Jean-Piaget-Universität, die Direktorin des Konfuzius-Instituts in Luanda, die Angolanerin war, und ihr Sekretär, der Chinese war, teil.

Während die Zeremonie nach und nach ihren Lauf nahm, nahm der Sekretär des Konfuzius-Instituts das Mikrofon und erhob sich, nachdem er im Sitzen ein paar Worte gesagt hatte, um das Mikrofon dem Zeremonienmeister zu übergeben, der vor ihm auf einer beträchtlich erhöhten Bühne stand.

Sobald er aufstand, gingen zwei Chinesen – ein Mann und eine Frau, die Mandarinausbilder waren – schnell auf den Sekretär zu, um das Mikrofon entgegenzunehmen, damit er nicht aufstehen oder sich die Mühe machen musste, es selbst zu übergeben; jedoch ohne Erfolg, da sie nicht rechtzeitig ankamen, da der Sekretär das Mikrofon bereits übergeben hatte.

Dieses sehr einfache Verhalten weckte in mir große Neugier. Ich fand die Schnelligkeit, Bescheidenheit und Hilfsbereitschaft schön; jedoch ließ mich eine Frage nicht los: Was wäre, wenn es keine Chinesen wären, die diese Einstellung zeigten? Was, wenn es Menschen anderer Nationalitäten wären? Was, wenn es Angolaner wären? Würde ich das Gleiche denken oder fühlen?

Daraus zog ich eine Schlussfolgerung: Der Kontext verändert unsere Perspektive auf bestimmte Realitäten. Wenn man also unterschätzt oder negativ gesehen wird, bedeutet das nicht, dass man keinen Wert hat; es bedeutet lediglich, dass man in diesem Kontext oder für diese Menschen nicht geschätzt wird – und das ist völlig in Ordnung. Es ist lediglich der Kontext und die Perspektive anderer.

Um diese Situation umzukehren, muss man sich daher Stück für Stück, Stein für Stein aufbauen, damit man sich unabhängig vom Kontext ausreichend und selbst geschätzt fühlt. Investieren Sie in Ihr Wachstum und lernen Sie, Umstände und vor allem den Kontext zu interpretieren.`,
  el: `Την Πέμπτη 16 Απριλίου 2026, πήγα στο Πανεπιστήμιο Jean Piaget για να παραβρεθώ σε μια τελετή απονομής πιστοποιητικών για την ολοκλήρωση ενός μαθήματος Μανδαρινικών. Παρόντες στην εκδήλωση ήταν ο Κινέζος πρεσβευτής στην Ανγκόλα, ο Πρύτανης του Πανεπιστημίου Jean Piaget, η Διευθύντρια του Ινστιτούτου Κομφούκιος στη Λουάντα, η οποία ήταν Ανγκολανή, και ο Γραμματέας της, ο οποίος ήταν Κινέζος.

Καθώς η τελετή εξελισσόταν σταδιακά, ο Γραμματέας τού Ινστιτούτου Κομφούκιος πήρε το μικρόφωνο και, αφού είπε λίγα λόγια καθισμένος, σηκώθηκε για να παραδώσει το μικρόφωνο στον τελετάρχη, ο οποίος βρισκόταν μπροστά του σε μια αρκετά υπερυψωμένη σκηνή.

Μόλις σηκώθηκε, δύο Κινέζοι — συγκεκριμένα ένας άνδρας και μια γυναίκα, που ήταν εκπαιδευτές Μανδαρινικών — περπάτησαν γρήγορα προς τον Γραμματέα για να παραλάβουν το μικρόφωνο, προκειμένου να τον εμποδίσουν από το να χρειαστεί να σηκωθεί ή να καταβάλει την προσπάθεια να το παραδώσει ο ίδιος. Ωστόσο, χωρίς επιτυχία, δεν κατάφεραν να φτάσουν εγκαίρως, καθώς ο Γραμματέας είχε ήδη παραδώσει το μικρόφωνο.

Αυτή η πολύ απλή συμπεριφορά μου προκάλεσε μεγάλη περιέργεια. Βρήκα την αμεσότητα, την ταπεινοφροσύνη και την προθυμία για προσφορά όμορφες. Ωστόσο, μια ερώτηση δεν έφευγε από το μυαλό μου: τι θα γινόταν αν δεν ήταν Κινέζοι αυτοί που επεδείκνυαν αυτή τη στάση; Τι θα γινόταν αν ήταν άνθρωποι άλλων εθνικοτήτων; Τι θα γινόταν αν ήταν Ανγκολανοί; Θα σκεφτόμουν ή θα ένιωθα το ίδιο;

Από αυτό, κατέληξα σε ένα συμπέρασμα: το πλαίσιο αλλάζει την προοπτική μας για ορισμένες πραγματικότητες. Έτσι, όταν υποτιμάσαι ή σε βλέπουν αρνητικά, δεν σημαίνει ότι δεν έχεις αξία. Σημαίνει απλώς ότι, μέσα σε εκείνο το πλαίσιο ή για εκείνους τους ανθρώπους, δεν εκτιμάσαι — και αυτό είναι απόλυτα εντάξει. Είναι απλώς το πλαίσιο και η προοπτική των άλλων.

Επομένως, για να αντιστρέψεις αυτή την κατάσταση, πρέπει να χτίσεις τον εαυτό σου κομμάτι-κομμάτι, τούβλο-τούβλο, έτσι ώστε, ανεξάρτητα από το πλαίσιο, να νιώθεις επαρκής και να αυτοεκτιμάσαι. Επενδύστε στην ανάπτυξή σας και μάθετε να ερμηνεύετε τις περιστάσεις και, κυρίως, το πλαίσιο.`,
  he: `ביום חמישי, 16 באפריל 2026, הלכתי לאוניברסיטת ז'אן פיאז'ה כדי להשתתף בטקס הענקת תעודות על סיום קורס מנדרינית. באירוע נכחו שגריר סין באנגולה, רקטור אוניברסיטת ז'אן פיאז'ה, מנהלת מכון קונפוציוס בלואנדה, שהייתה אנגולית, ומזכירה, שהיה סיני.

ככל שהטקס התקדם, מזכיר מכון קונפוציוס לקח את המיקרופון ואחרי שאמר כמה מילים בישיבה, קם כדי למסור את המיקרופון למנחה הטקס, שעמד לפניו על במה מוגבהת במידה ניכרת.

ברגע שקם, שני אנשים סינים - גבר ואישה, שהיו מדריכי מנדרינית - צעדו במהירות לעבר המזכיר כדי לקבל את המיקרופון, על מנת למנוע ממנו את הצורך לקום או להתאמץ למסור אותו בעצמו; עם זאת, ללא הצלחה, הם לא הצליחו להגיע בזמן, שכן המזכיר כבר מסר את המיקרופון.

ההתנהגות הפשוטה הזו עוררה בי סקרנות גדולה. מצאתי את המיידיות, הענווה והנכונות לשרת יפהפיות; עם זאת, שאלה אחת לא הרפתה ממני: מה אם אלו לא היו סינים שמפגינים את הגישה הזו? מה אם אלו היו אנשים מלאומים אחרים? מה אם אלו היו אנגולים? האם הייתי חושב או מרגיש אותו דבר?

מתוך כך הגעתי למסקנה: הקשר משנה את הפרספקטיבה שלנו על מציאויות מסוימות. לכן, כשאתה לא מוערך מספיק או נתפס באופן שלילי, זה לא אומר שאין לך ערך; זה פשוט אומר שבתוך ההקשר הזה או עבור האנשים האלה, אתה לא מוערך - וזה בסדר גמור. זה רק ההקשר והפרספקטיבה של אחרים.

לכן, כדי להפוך את המצב הזה, עליך לבנות את עצמך חתיכה אחר חתיכה, לבנה אחר לבנה, כך שלא משנה מה ההקשר, תרגיש מספיק ובעל ערך עצמי. השקע בצמיחה שלך ולמד לפרש נסיבות ובעיקר, הקשר.`,
  zh: `2026年4月16日，星期四，我前往让·皮亚杰大学参加曼德林课程结业证书颁发仪式。出席活动的有中国驻安哥拉大使、让·皮亚杰大学校长、罗安达孔子学院院长（安哥拉籍）及其秘书（中国籍）。

随着仪式逐渐展开，孔子学院秘书拿起麦克风，坐着说了几句话后，站起身来准备将麦克风交给在他面前一个相当高的台上的礼仪主持人。

他刚一站起身，两名中国人——具体来说是一男一女，都是曼德林助教——迅速走向秘书去接麦克风，为了防止他不得不站起来或费力亲自递交；然而，由于秘书已经递交了麦克风，他们没能及时赶到。

这个非常简单的行为激起了我极大的好奇心。我觉得那种敏捷、谦逊和服务的意愿非常美好；然而，一个问题始终萦绕在我的脑海中：如果展现这种态度的不是中国人呢？如果是其他国籍的人呢？如果是安哥拉人呢？我会产生同样的想法或感受吗？

由此，我得出了一个结论：背景改变了我们对某些现实的看法。所以，当你被低估或被负面看待时，并不意味着你没有价值；它仅仅意味着，在那个背景下或对于那些人来说，你没有得到重视——而这完全没关系。这仅仅是背景和他人的看法。

因此，为了扭转这种局面，你必须一点一滴、一砖一瓦地构建自己，这样无论在什么背景下，你都会感到充实和自我价值。投资于你的成长，学会解读环境，尤其是背景。`,
  ru: `В четверг, 16 апреля 2026 года, я отправился в Университет имени Жана Пиаже на церемонию вручения сертификатов об окончании курса китайского языка. На мероприятии присутствовали посол Китая в Анголе, ректор Университета Жана Пиаже, директор Института Конфуция в Луанде (анголка по национальности) и ее секретарь (китаец).

По мере того как церемония постепенно разворачивалась, секретарь Института Конфуция взял микрофон и, произнеся несколько слов сидя, встал, чтобы передать микрофон ведущему, который находился перед ним на довольно высокой сцене.

Как только он встал, двое китайцев — мужчина и женщина, инструкторы китайского языка — быстро направились к секретарю, чтобы забрать микрофон и избавить его от необходимости вставать или прилагать усилия для его передачи; однако безуспешно: они не успели вовремя, так как секретарь уже передал микрофон.

Это очень простое поведение вызвало у меня огромное любопытство. Я нашел эту оперативность, смирение и готовность служить прекрасными; однако один вопрос не давал мне покоя: что, если бы такое отношение проявили не китайцы? Что, если бы это были люди других национальностей? Что, если бы это были ангольцы? Думал ли я или чувствовал бы то же самое?

Из этого я сделал вывод: контекст меняет наше восприятие определенных реальностей. Поэтому, когда вас недооценивают или воспринимают негативно, это не значит, что у вас нет ценности; это просто означает, что в данном контексте или для этих людей вы не ценитесь — и это совершенно нормально. Это всего лишь контекст и точка зрения окружающих.

Следовательно, чтобы изменить эту ситуацию, вы должны строить себя по крупицам, кирпичик за кирпичиком, чтобы, независимо от контекста, вы чувствовали себя самодостаточными и ценными. Инвестируйте в свой рост и учитесь интерпретировать обстоятельства и, прежде всего, контекст.`
};

const UI_TRANSLATIONS: Record<LanguageCode, any> = {
  en: {
    series: "Narrative Series", title: "On Context & Value", transcript: "Transcript", readingMode: "Reading Mode Active", archiveTitle: "Local Archive",
    close: "Close", emptyArchive: "No saved narrations yet.", viewArchive: "View Archive", download: "Download Narrative", langName: "English",
    composerMode: "Composer Mode", composerPlaceholder: "Type your own story here...", translating: "Translating...",
    ttsPrompt: (text: string) => `Read this reflection with a calm, thoughtful, and professional tone. Emphasize the narrative shift at "This very simple behavior" and the philosophical conclusion at "From this, I reached a conclusion":\n\n${text}`,
    conclusionPrefix: 'From this, I reached a conclusion', highlightTrigger: 'This very simple behavior'
  },
  fr: {
    series: "Série Narrative", title: "Sur le Contexte et la Valeur", transcript: "Transcription", readingMode: "Mode Lecture Actif", archiveTitle: "Archives Locales",
    close: "Fermer", emptyArchive: "Aucune narration sauvée.", viewArchive: "Voir les Archives", download: "Télécharger la narration", langName: "Français",
    composerMode: "Mode Compositeur", composerPlaceholder: "Tapez votre propre histoire ici...", translating: "Traduction...",
    ttsPrompt: (text: string) => `Lisez cette réflexion avec un ton calme, réfléchi et professionnel en français. Mettez l'accent sur le changement narratif à "Ce comportement, pourtant très simple" et la conclusion philosophique à "De là, je suis arrivé à une conclusion":\n\n${text}`,
    conclusionPrefix: 'De là, je suis arrivé à une conclusion', highlightTrigger: 'Ce comportement, pourtant très simple'
  },
  it: {
    series: "Serie Narrativa", title: "Sul Contesto e il Valore", transcript: "Trascrizione", readingMode: "Modalità Lettura Attiva", archiveTitle: "Archivio Locale",
    close: "Chiudi", emptyArchive: "Nessuna narrazione salvata.", viewArchive: "Vedi Archivio", download: "Scarica Narrazione", langName: "Italiano",
    composerMode: "Modalità Compositore", composerPlaceholder: "Scrivi la tua storia qui...", translating: "Traduzione...",
    ttsPrompt: (text: string) => `Leggi questa riflessione con un tono calmo, riflessivo e professionale in italiano. Enfatizza il passaggio narrativo a "Questo comportamento, seppur molto semplice" e la conclusione filosofica a "Da questo episodio, sono giunto a una conclusione":\n\n${text}`,
    conclusionPrefix: 'Da questo episodio, sono giunto a una conclusione', highlightTrigger: 'Questo comportamento, seppur molto semplice'
  },
  es: {
    series: "Serie Narrativa", title: "Sobre el Contexto y el Valor", transcript: "Transcripción", readingMode: "Modo Lectura Activo", archiveTitle: "Archivo Local",
    close: "Cerrar", emptyArchive: "Aún no hay narraciones guardadas.", viewArchive: "Ver Archivo", download: "Descargar Narración", langName: "Español",
    composerMode: "Modo Compositor", composerPlaceholder: "Escribe tu propia historia aquí...", translating: "Traduciendo...",
    ttsPrompt: (text: string) => `Lee esta reflexión con un tono tranquilo, reflexivo y profesional en español. Enfatiza el cambio narrativo en "Este comportamiento tan simple" y la conclusión filosófica en "A partir de ahí llegué a una conclusión":\n\n${text}`,
    conclusionPrefix: 'A partir de ahí llegué a una conclusión', highlightTrigger: 'Este comportamiento tan simple'
  },
  de: {
    series: "Erzählserie", title: "Über Kontext & Wert", transcript: "Transkript", readingMode: "Lesemodus Aktiv", archiveTitle: "Lokales Archiv",
    close: "Schließen", emptyArchive: "Noch keine gespeicherten Erzählungen.", viewArchive: "Archiv Anzeigen", download: "Erzählung Herunterladen", langName: "Deutsch",
    composerMode: "Komponisten-Modus", composerPlaceholder: "Schreiben Sie hier Ihre eigene Geschichte...", translating: "Übersetzen...",
    ttsPrompt: (text: string) => `Lies diese Reflexion in einem ruhigen, nachdenklichen und professionellen Ton auf Deutsch. Hebe den narrativen Wechsel bei „Dieses sehr einfache Verhalten“ und die philosophische Schlussfolgerung bei „Daraus zog ich eine Schlussfolgerung“ hervor:\n\n${text}`,
    conclusionPrefix: 'Daraus zog ich eine Schlussfolgerung', highlightTrigger: 'Dieses sehr einfache Verhalten'
  },
  el: {
    series: "Σειρά Αφήγησης", title: "Σχετικά με το Πλαίσιο και την Αξία", transcript: "Μεταγραφή", readingMode: "Λειτουργία Ανάγνωσης Ενεργή", archiveTitle: "Τοπικό Αρχείο",
    close: "Κλείσιμο", emptyArchive: "Δεν υπάρχουν ακόμα αποθηκευμένες αφηγήσεις.", viewArchive: "Προβολή Αρχείου", download: "Λήψη Αφήγησης", langName: "Ελληνικά",
    composerMode: "Λειτουργία Σύνθεσης", composerPlaceholder: "Γράψτε τη δική σας ιστορία εδώ...", translating: "Μετάφραση...",
    ttsPrompt: (text: string) => `Διαβάστε αυτή τη σκέψη με ήρεμο, στοχαστικό και επαγγελματικό ύφος στα Ελληνικά. Δώστε έμφαση στη στροφή της αφήγησης στο "Αυτή η πολύ απλή συμπεριφορά" και στο φιλοσοφικό συμπέρασμα στο "Από αυτό, κατέληξα σε ένα συμπέρασμα":\n\n${text}`,
    conclusionPrefix: 'Από αυτό, κατέληξα σε ένα συμπέρασμα', highlightTrigger: 'Αυτή η πολύ απλή συμπεριφορά'
  },
  he: {
    series: "סדרת נרטיב", title: "על הקשר וערך", transcript: "תמליל", readingMode: "מצב קריאה פעיל", archiveTitle: "ארכיון מקומי",
    close: "סגור", emptyArchive: "אין עדיין קריינות שמורות.", viewArchive: "צפה בארכיון", download: "הורד נרטיב", langName: "עברית",
    composerMode: "מצב מלחין", composerPlaceholder: "הקלד את הסיפור שלך כאן...", translating: "מתרגם...",
    ttsPrompt: (text: string) => `קרא את ההרהור הזה בטון רגוע, מלא מחשבה ומקצועי בעברית. הדגש את התפנית הנרטיבית ב "ההתנהגות הפשוטה הזו" ואת המסקנה הפילוסופית ב "מתוך כך הגעתי למסקנה":\n\n${text}`,
    conclusionPrefix: 'מתוך כך הגעתי למסקנה', highlightTrigger: 'ההתנהגות הפשוטה הזו'
  },
  zh: {
    series: "叙事系列", title: "论背景与价值", transcript: "文本", readingMode: "阅读模式开启", archiveTitle: "本地存储",
    close: "关闭", emptyArchive: "暂无保存的内容。", viewArchive: "查看存档", download: "下载叙事", langName: "中文",
    composerMode: "创作模式", composerPlaceholder: "在此处输入您自己的故事...", translating: "翻译中...",
    ttsPrompt: (text: string) => `以冷静、深入且专业的口吻用中文阅读这段反思。强调以“这个非常简单的行为”开始的叙事转折，以及以“由此，我得出了一个结论”开始的哲学结论：\n\n${text}`,
    conclusionPrefix: '由此，我得出了一个结论', highlightTrigger: '这个非常简单的行为'
  },
  ru: {
    series: "Серия повествований", title: "О контексте и ценности", transcript: "Транскрипт", readingMode: "Режим чтения активен", archiveTitle: "Локальный архив",
    close: "Закрыть", emptyArchive: "Сохраненных повествований пока нет.", viewArchive: "Посмотреть архив", download: "Скачать повествование", langName: "Русский",
    composerMode: "Режим композитора", composerPlaceholder: "Напишите свою историю здесь...", translating: "Перевод...",
    ttsPrompt: (text: string) => `Прочитайте это размышление спокойным, в두мчивым и профессиональным тоном на русском языке. Сделайте акцент на смене повествования в фразе "Это очень простое поведение" и на философском выводе в фразе "Из этого я сделал вывод":\n\n${text}`,
    conclusionPrefix: 'Из этого я сделал вывод', highlightTrigger: 'Это очень простое поведение'
  }
};

// WAV encoding helper for raw PCM data
function encodeWAV(samples: Int16Array, sampleRate: number) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  
  const writeString = (offset: number, string: string) => {
    for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 32 + samples.length * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM - integer
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  for (let i = 0; i < samples.length; i++) {
      view.setInt16(44 + i * 2, samples[i], true);
  }

  return new Blob([view], { type: 'audio/wav' });
}

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isComposerMode, setIsComposerMode] = useState(false);
  const [composerText, setComposerText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [archive, setArchive] = useState<{id: string, date: string}[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [lang, setLang] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('app-lang');
    return (saved as LanguageCode) || 'en';
  });
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const dbRef = useRef<IDBDatabase | null>(null);

  const t = UI_TRANSLATIONS[lang];
  const reflectionText = REFLECTIONS[lang];

  // Initialize IndexedDB
  useEffect(() => {
    const request = indexedDB.open('AudioArchiveDB', 1);
    request.onupgradeneeded = (e: any) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('archives')) {
        db.createObjectStore('archives', { keyPath: 'id' });
      }
    };
    request.onsuccess = (e: any) => {
      dbRef.current = e.target.result;
      loadArchiveList();
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('app-lang', lang);
  }, [lang]);

  const loadArchiveList = () => {
    if (!dbRef.current) return;
    const transaction = dbRef.current.transaction(['archives'], 'readonly');
    const store = transaction.objectStore('archives');
    const fetchRequest = store.getAll();
    fetchRequest.onsuccess = (e: any) => {
      const items = e.target.result.map((item: any) => ({
        id: item.id,
        date: item.date
      })).sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setArchive(items);
    };
  };

  const saveToArchive = (blob: Blob) => {
    if (!dbRef.current) return;
    const id = `narration-${Date.now()}`;
    const date = new Date().toLocaleString();
    const transaction = dbRef.current.transaction(['archives'], 'readwrite');
    const store = transaction.objectStore('archives');
    store.add({ id, blob, date });
    transaction.oncomplete = () => loadArchiveList();
  };

  const deleteFromArchive = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!dbRef.current) return;
    const transaction = dbRef.current.transaction(['archives'], 'readwrite');
    const store = transaction.objectStore('archives');
    store.delete(id);
    transaction.oncomplete = () => loadArchiveList();
  };

  const loadFromArchive = (id: string) => {
    if (!dbRef.current) return;
    const transaction = dbRef.current.transaction(['archives'], 'readonly');
    const store = transaction.objectStore('archives');
    const request = store.get(id);
    request.onsuccess = (e: any) => {
      const item = e.target.result;
      if (item) {
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        const url = URL.createObjectURL(item.blob);
        setAudioUrl(url);
        setShowHistory(false);
      }
    };
  };

  const stopAudio = () => {
    if (sourceRef.current) {
      sourceRef.current.stop();
      sourceRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsPlaying(false);
  };

  const handleSpeech = async () => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    let textToSpeak = reflectionText;

    if (isComposerMode) {
      if (!composerText.trim()) return;
      setIsTranslating(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
        const translationResponse = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: [{ 
            parts: [{ 
              text: `Translate the following text into ${t.langName}. Only provide the translation, no extra comments:\n\n${composerText}` 
            }] 
          }]
        });
        const result = translationResponse.text;
        if (!result) throw new Error("Translation failed.");
        textToSpeak = result;
        setTranslatedText(result);
      } catch (err: any) {
        console.error("Translation error:", err);
        setError("Translation failed. Please try again.");
        setIsTranslating(false);
        return;
      } finally {
        setIsTranslating(false);
      }
    }

    setIsLoading(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ 
          parts: [{ 
            text: isComposerMode ? textToSpeak : t.ttsPrompt(textToSpeak)
          }] 
        }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        throw new Error("No audio data received from the AI.");
      }

      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      const int16View = new Int16Array(bytes.buffer);
      
      const blob = encodeWAV(int16View, 24000);
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      saveToArchive(blob);

      const ctx = new AudioContext({ sampleRate: 24000 });
      audioContextRef.current = ctx;
      
      const audioBuffer = ctx.createBuffer(1, int16View.length, 24000);
      const channelData = audioBuffer.getChannelData(0);

      for (let i = 0; i < int16View.length; i++) {
        channelData[i] = int16View[i] / 32768;
      }

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.onended = () => {
        setIsPlaying(false);
        audioContextRef.current = null;
        sourceRef.current = null;
      };
      
      sourceRef.current = source;
      source.start();
      setIsPlaying(true);
    } catch (err: any) {
      console.error("Speech error:", err);
      setError(err.message || "An error occurred while generating speech.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    // Download Audio if exists
    if (audioUrl) {
      const a = document.createElement('a');
      a.href = audioUrl;
      a.download = `narration-${lang}-${new Date().toISOString().slice(0, 10)}.wav`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    // Download Transcript
    const transcriptText = isComposerMode ? (translatedText || composerText) : reflectionText;
    const blob = new Blob([transcriptText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const aText = document.createElement('a');
    aText.href = url;
    aText.download = `transcript-${lang}-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(aText);
    aText.click();
    document.body.removeChild(aText);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4 selection:bg-accent selection:text-dark-bg">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[1024px] aspect-[1024/768] lg:h-[600px] bg-dark-surface border border-border-subtle rounded-[24px] grid grid-cols-1 lg:grid-cols-[320px_1fr] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] relative"
      >
        {/* History Panel */}
        <AnimatePresence>
          {showHistory && (
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="absolute inset-y-0 left-0 w-[320px] bg-dark-surface border-r border-border-subtle z-50 p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-serif italic text-accent">{t.archiveTitle}</h3>
                <button onClick={() => setShowHistory(false)} className="text-text-dim hover:text-text-main text-xs uppercase tracking-widest">{t.close}</button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {archive.length === 0 ? (
                  <p className="text-text-dim text-sm italic">{t.emptyArchive}</p>
                ) : (
                  archive.map((item) => (
                    <div key={item.id} onClick={() => loadFromArchive(item.id)} className="group p-4 bg-white/5 border border-white/5 rounded-xl cursor-pointer hover:border-accent/30 transition-all">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <p className="text-[10px] text-accent uppercase tracking-widest font-sans flex items-center gap-1"><Clock size={10} /> {item.date}</p>
                        </div>
                        <button onClick={(e) => deleteFromArchive(item.id, e)} className="opacity-0 group-hover:opacity-100 p-2 text-red-500/50 hover:text-red-500 transition-opacity"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Player Side */}
        <aside className="border-b lg:border-b-0 lg:border-r border-border-subtle p-8 flex flex-col justify-between bg-gradient-to-b from-accent/5 to-transparent relative">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[3px] text-text-dim">{t.series}</p>
                <h2 className="text-2xl font-serif italic text-accent leading-tight">{t.title}</h2>
              </div>
              <div className="flex gap-1 relative">
                <button 
                  onClick={() => setIsComposerMode(!isComposerMode)} 
                  className={`p-2 transition-colors ${isComposerMode ? 'text-accent' : 'text-text-dim hover:text-accent'}`}
                  title={t.composerMode}
                >
                  <Mic size={18} />
                </button>
                <button onClick={() => setShowLangMenu(!showLangMenu)} className={`p-2 transition-colors ${showLangMenu ? 'text-accent' : 'text-text-dim hover:text-accent'}`} title="Select Language">
                  <Globe size={18} />
                </button>
                <AnimatePresence>
                  {showLangMenu && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute top-10 right-0 bg-dark-bg border border-border-subtle rounded-lg py-2 min-w-[120px] z-[60] shadow-2xl">
                      {(Object.keys(UI_TRANSLATIONS) as LanguageCode[]).map((l) => (
                        <button key={l} onClick={() => { setLang(l); setShowLangMenu(false); stopAudio(); }} className={`w-full text-left px-4 py-2 text-xs transition-colors hover:bg-white/5 ${lang === l ? 'text-accent font-bold' : 'text-text-dim'}`}>
                          {UI_TRANSLATIONS[l].langName}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
                <button onClick={() => setShowHistory(true)} className="p-2 text-text-dim hover:text-accent transition-colors" title={t.viewArchive}><History size={18} /></button>
                <button onClick={handleDownload} className="p-2 text-accent/60 hover:text-accent transition-colors" title={t.download}><Download size={18} /></button>
              </div>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center my-8 lg:my-0">
            <div className="w-[180px] h-[180px] lg:w-[220px] lg:h-[220px] bg-gradient-to-br from-[#1A1A1E] to-[#2A2A30] border border-border-subtle rounded-xl flex items-center justify-center relative overflow-hidden group shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle,var(--color-accent)_0%,transparent_70%)] opacity-10" />
              <motion.div animate={isPlaying ? { scale: [1, 1.05, 1], rotate: [0, 1, -1, 0] } : {}} transition={{ repeat: Infinity, duration: 2 }}>
                <Mic size={56} className="text-accent relative z-10" strokeWidth={1} />
              </motion.div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <div className="w-full h-[2px] bg-white/10 relative overflow-hidden rounded-full font-mono">
                {(isPlaying || isLoading) && (
                  <motion.div initial={{ x: '-100%' }} animate={{ x: isLoading ? '-50%' : '0%' }} transition={isLoading ? { repeat: Infinity, duration: 1, ease: "linear" } : { duration: 70, ease: "linear" }} className="absolute inset-0 bg-accent" />
                )}
              </div>
              <div className="flex justify-between font-mono text-[10px] text-text-dim tracking-widest">
                <span>{isPlaying ? '01:42' : '00:00'}</span>
                <span>04:55</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-6">
              <button className="text-text-dim hover:text-text-main transition-colors"><SkipBack size={20} fill="currentColor" /></button>
              <button onClick={handleSpeech} disabled={isLoading} className="w-16 h-16 rounded-full bg-accent text-dark-bg flex items-center justify-center hover:scale-110 active:scale-95 transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(197,164,126,0.3)]">
                {isLoading ? <Loader2 className="animate-spin" size={28} /> : isPlaying ? <VolumeX size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
              </button>
              <button className="text-text-dim hover:text-text-main transition-colors"><SkipForward size={20} fill="currentColor" /></button>
            </div>
          </div>
        </aside>

        {/* Text Side */}
        <main className="p-8 lg:p-12 flex flex-col h-full overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(197,164,126,0.03),transparent)]">
          <div className="flex justify-between items-center text-[11px] uppercase tracking-[4px] text-text-dim border-b border-border-subtle pb-4 mb-10">
            <span className="font-sans font-medium">{t.transcript}</span>
            <div className="flex items-center gap-3">
              <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2 }} className="w-2 h-2 bg-accent rounded-full shadow-[0_0_12px_var(--color-accent)]" />
              <span className="font-sans">{t.readingMode}</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-6 custom-scrollbar scroll-smooth" dir={lang === 'he' ? 'rtl' : 'ltr'}>
            <AnimatePresence mode="wait">
              {isComposerMode ? (
                <motion.div 
                  key="composer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="h-full flex flex-col space-y-4"
                >
                  <textarea
                    value={composerText}
                    onChange={(e) => setComposerText(e.target.value)}
                    placeholder={t.composerPlaceholder}
                    className="flex-1 w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-text-main font-serif text-xl leading-relaxed focus:outline-none focus:border-accent/30 transition-colors resize-none custom-scrollbar"
                  />
                  {translatedText && !isTranslating && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-6 bg-accent/5 border border-accent/10 rounded-2xl text-accent/80 italic font-serif text-lg leading-relaxed"
                    >
                      {translatedText}
                    </motion.div>
                  )}
                  {isTranslating && (
                    <div className="flex items-center gap-2 text-accent/60 font-sans text-xs uppercase tracking-widest animate-pulse">
                      <Loader2 size={12} className="animate-spin" />
                      {t.translating}
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div 
                  key="reflection"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="font-serif text-[21px] leading-[1.8] text-text-main/90 space-y-8"
                >
                  {reflectionText.split('\n\n').map((para, i) => {
                    const isConclusion = para.startsWith(t.conclusionPrefix);
                    if (isConclusion) {
                      return (
                        <motion.blockquote key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="border-l-[3px] border-accent/40 pl-8 my-10 italic text-accent/90 text-2xl font-medium tracking-tight">
                          {para}
                        </motion.blockquote>
                      );
                    }
                    const isHighlight = para.includes(t.highlightTrigger);
                    return (
                      <p key={i} className={`relative transition-colors duration-500 ${isHighlight ? "after:absolute after:inset-y-0 after:-left-4 after:w-1 after:bg-accent/20" : ""}`}>
                        {para}
                      </p>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl text-center font-mono">
                {error}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.05); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.1); }
      `}} />
    </div>
  );
}
