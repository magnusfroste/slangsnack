'use strict';
// Slangsnack: the content. Explanations in Swedish, the language itself in English.
// Everything is common, harmless slang with the meaning it has in everyday use. All names are invented.

// ---------- Station 1: words in the feed ----------
// [phrase, a line where it is used, the meaning in Swedish, why / where it comes from]
const SLANG = [
  ['no cap', 'This pizza is the best in town, no cap.', 'på riktigt, jag ljuger inte', '"Cap" betyder lögn i slang. "No cap" = ingen lögn – jag menar det.'],
  ['lowkey', 'I lowkey want to stay home tonight.', 'lite grann, i smyg', '"Lowkey" tonar ner: man erkänner något försiktigt, utan att göra stor sak av det.'],
  ['highkey', 'I highkey love this song.', 'verkligen, helt öppet', '"Highkey" är motsatsen till "lowkey": man säger det rakt ut.'],
  ['slaps', 'This new track slaps.', 'är riktigt bra (musik, mat)', 'Något som "slaps" är riktigt bra – oftast musik. Ingen smäll inblandad.'],
  ['mid', 'The movie was kinda mid.', 'medelmåttig, inget särskilt', '"Mid" kommer av "middle": mitt emellan bra och dåligt.'],
  ['salty', 'He\'s still salty about losing the match.', 'sur, bitter', 'Den som är "salty" är sur eller bitter – ofta efter en förlust.'],
  ['sus', 'That link looks sus, don\'t click it.', 'misstänkt, skum', '"Sus" är kort för "suspicious" – misstänkt.'],
  ['Bet.', 'A: Meet at the park at 6? B: Bet.', 'okej, kör!', '"Bet" som svar betyder "okej, det gör vi" – man går med på förslaget.'],
  ['ngl', 'ngl, that was really funny.', 'ska inte ljuga', '"ngl" = "not gonna lie". Man inleder något ärligt.'],
  ['lmk', 'lmk if you want to come.', 'säg till', '"lmk" = "let me know" – hör av dig, säg till.'],
  ['rn', 'Can\'t talk, I\'m busy rn.', 'just nu', '"rn" = "right now".'],
  ['tbh', 'tbh I didn\'t read the book.', 'ärligt talat', '"tbh" = "to be honest".'],
  ['W', 'Free pizza at lunch? Huge W.', 'en vinst, något bra', '"W" = win. Motsatsen är "L" = loss.'],
  ['L', 'Forgot my headphones at home. Big L.', 'en förlust, något dåligt', '"L" = loss. "Big L" = en riktig motgång.'],
  ['goated', 'Our goalkeeper is goated.', 'bäst, helt grym', '"GOAT" = greatest of all time. "Goated" = så bra att man är bäst.'],
  ['slayed', 'You slayed that presentation!', 'gjorde det jättebra', '"Slay" betyder ordagrant "dräpa", men i slang: göra något riktigt bra.'],
  ['ghosted', 'She just ghosted the group chat.', 'slutade svara utan förklaring', 'Att "ghosta" är att försvinna som ett spöke – sluta svara utan att säga varför.'],
  ['FOMO', 'I\'ve got FOMO, everyone\'s at the party.', 'rädsla för att missa något', '"FOMO" = fear of missing out.'],
  ['hits different', 'Hot chocolate after skating hits different.', 'känns extra bra just då', 'Något som "hits different" känns starkare eller bättre i en viss situation.'],
  ['cringe', 'My old videos are so cringe.', 'pinsamt', '"Cringe" är när man skäms (eller skäms å någon annans vägnar).'],
  ['Spill the tea', 'Spill the tea! What happened at practice?', 'berätta vad som hänt', '"Tea" är skvaller eller nyheter. "Spill the tea" = berätta!'],
  ['Say less.', 'A: Want to play later? B: Say less.', 'självklart, du behöver inte säga mer', '"Say less" = jag är redan med, du behöver inte övertyga mig.'],
  ['flexing', 'He keeps flexing his new sneakers.', 'skryter med, visar upp', 'Att "flexa" är att spänna musklerna – i slang att visa upp och skryta.'],
  ['glow up', 'Your room had a real glow up!', 'en förvandling till det bättre', 'En "glow up" är en stor förbättring – av ett rum, en stil, en person.'],
  ['extra', 'Ten alarms to wake up? You\'re so extra.', 'överdriven', 'Den som är "extra" gör mer än det behövs – lite överdrivet.'],
  ['touch grass', 'You\'ve been gaming for nine hours. Go touch grass.', 'gå ut, ta en paus från skärmen', '"Touch grass" = gå ut och känn på riktigt gräs. Sägs skämtsamt till den som är för mycket online.'],
  ['fire', 'These fries are fire.', 'jättebra', '"Fire" om mat eller musik = riktigt bra.'],
  ['not that deep', 'Relax, it\'s not that deep.', 'ingen stor grej', '"It\'s not that deep" = övertänk inte, det är inte så allvarligt.'],
  ['vibe', 'This café has such a nice vibe.', 'stämning, känsla', '"Vibe" är stämningen på ett ställe eller i en låt.'],
  ['shook', 'I was shook when I saw the ending.', 'chockad', '"Shook" (av "shaken") = chockad, skakad.'],
  ['rent free', 'That song lives rent free in my head.', 'jag kan inte sluta tänka på den', 'Något som bor "rent free" i huvudet – utan att betala hyra – sitter kvar hela tiden.'],
  ['I\'m dead 💀', 'That video of the cat? I\'m dead 💀', 'jag dör av skratt', '"I\'m dead" och 💀 betyder att något var så roligt att man "dog" av skratt.'],
  ['fr', 'That test was hard fr.', 'på riktigt', '"fr" = "for real".'],
  ['idk', 'idk what to wear tomorrow.', 'jag vet inte', '"idk" = "I don\'t know".'],
  ['imo', 'imo the first movie was better.', 'enligt mig', '"imo" = "in my opinion".'],
  ['bussin', 'Grandma\'s pancakes are bussin.', 'supergott', '"Bussin" säger man om mat som är riktigt god.'],
];
const PEOPLE = ['mia.draws', 'Pix3lPete', 'noor_k', 'leo.skates', 'ash_plays', 'jules.mp3', 'Tomo', 'zara.b', 'kit.codes', 'sunny_r'];

// ---------- Station 2: chat or e-mail? ----------
// Explore: the same thing at three levels, and what changed
const LEVELS = ['Chatt med en kompis', 'Till en vuxen du känner', 'Mejl till en lärare'];
const EXPLORE = [
  { what: 'Du var sjuk och vill ha läxan.', v: [
    'hey can u send me the hw? was sick lol',
    'Hi! Could you send me the homework? I was sick yesterday. Thanks!',
    'Dear Ms Clark,\nI was ill yesterday and missed the lesson. Could you please send me the homework?\nKind regards,\nAlex'],
    notes: [
      'Förkortningar (u, hw), små bokstäver och "lol". Helt okej – med en kompis.',
      'Hela ord, en hälsning och ett tack. "Could you" gör frågan artig.',
      '"Dear" + namnet, en mening om varför, "please", en avslutning och ditt namn. "Ill" är lite formellare än "sick".'] },
  { what: 'Bussen är sen och du kommer för sent.', v: [
    'omw but bus is late 😩 10 min',
    'Hi! I\'m on my way, but the bus is late. I\'ll be there in about 10 minutes.',
    'Dear Mr Patel,\nI am sorry, but I will be about ten minutes late because my bus is delayed.\nBest wishes,\nAlex'],
    notes: [
      '"omw" = on my way. En emoji visar känslan i stället för ord.',
      'Hela meningar, men "I\'m" och "I\'ll" (sammandragningar) är fortfarande vardagligt.',
      'Inga sammandragningar ("I am", "I will"), en ursäkt och ett skäl. "Delayed" är formellare än "late".'] },
  { what: 'Du vill tacka för hjälpen.', v: [
    'thx for the help today!! 🙌',
    'Thanks a lot for helping me today!',
    'Dear Ms Clark,\nThank you very much for your help today. It made the task much clearer.\nKind regards,\nAlex'],
    notes: [
      '"thx", två utropstecken och en emoji – glatt och kort.',
      'Hela ord, men "Thanks a lot" är fortfarande ledigt.',
      '"Thank you very much" och en mening om varför hjälpen betydde något.'] },
];
// The challenge: [what you want to say, the chat line, the e-mail line, a blunt line that fits nobody]
const REG = [
  ['läxan, du var sjuk', 'can u send me the hw? i was sick', 'Could you please send me the homework? I was ill yesterday.', 'Send me the homework. I was sick.'],
  ['du blir sen', 'gonna be late, bus is stuck 😩', 'I am sorry, but I will be a few minutes late because my bus is delayed.', 'I\'m late. The bus.'],
  ['lämna in senare', 'can i hand it in on fri instead?', 'Would it be possible to hand in the essay on Friday instead?', 'I\'ll hand it in Friday.'],
  ['vad som kommer på provet', 'wait what\'s on the test tmrw??', 'Could you tell me which chapters the test tomorrow will cover?', 'Tell me what\'s on the test.'],
  ['du missade en lektion', 'missed class, what did we do?', 'I missed today\'s lesson. Could you tell me what we worked on?', 'What did I miss? Answer quickly.'],
  ['du förstår inte en uppgift', 'i don\'t get q4 at all 😩', 'I am having trouble with question 4. Could you explain it again?', 'Question 4 makes no sense.'],
  ['låna boken', 'can i borrow the book this weekend?', 'May I borrow the book over the weekend?', 'Give me the book for the weekend.'],
  ['tacka för hjälpen', 'thx for the help today!! 🙌', 'Thank you very much for your help today.', 'Ok. Help received.'],
  ['om utflykten blir av', 'is the trip still on tmrw?', 'Could you confirm whether the school trip is still happening tomorrow?', 'Is the trip on or not.'],
  ['fråga om betyget', 'why did i get a C?? 🤔', 'Could you explain how my essay was graded? I would like to improve.', 'Why did I get a C? It\'s unfair.'],
  ['gå med i schackklubben', 'can i still join chess club?', 'Is it still possible to join the chess club?', 'Put me in the chess club.'],
  ['du är sjuk i dag', 'sick today, not coming 🤒', 'I am unwell today and will not be able to attend the lesson.', 'Not coming.'],
];
const TEACHERS = ['Ms Clark', 'Mr Patel', 'Ms Lind', 'Mr Evans'];
const FRIENDS = ['Kim', 'Robin', 'Noor', 'Max'];

// ---------- Station 3: the gaming chat ----------
// { who, msg, term, mean, wrong means, reply (right), wrong replies, why }
const GAME = [
  { who: 'NovaFox', msg: 'gg everyone', term: 'gg', mean: 'good game – bra match', bad: ['go go – skynda dig', 'get gold – samla guld'], reply: 'gg wp!', no: ['brb', 'nerf this'], why: '"gg" = good game. Man skriver det efter en match – oavsett om man vann eller förlorade. Det är artigt.' },
  { who: 'Tank_77', msg: 'wp on that last round!', term: 'wp', mean: 'well played – snyggt spelat', bad: ['wait please – vänta', 'wrong player – fel spelare'], reply: 'thanks, you too!', no: ['afk', 'gg ez'], why: '"wp" = well played. Ett beröm – svara med tack.' },
  { who: 'Pix3l', msg: 'afk 5 min, dog needs to go out', term: 'afk', mean: 'away from keyboard – borta en stund', bad: ['all for kills – full attack', 'ask for keys – be om nycklar'], reply: 'np, we\'ll wait', no: ['nice clutch!', 'gl hf'], why: '"afk" = away from keyboard. Personen är borta en stund. "np" = no problem.' },
  { who: 'Mosi', msg: 'brb, pizza\'s here 🍕', term: 'brb', mean: 'be right back – strax tillbaka', bad: ['big red button – stora röda knappen', 'be ready, buddy – var redo'], reply: 'ok, see you in a bit', no: ['gg wp', 'nerf pizza'], why: '"brb" = be right back. Personen kommer tillbaka snart.' },
  { who: 'Juno', msg: 'that 1v3 at the end was such a clutch!', term: 'clutch', mean: 'att klara en nästan omöjlig situation i sista stund', bad: ['ett misstag i slutet', 'en fuskkod'], reply: 'thanks, I was so nervous lol', no: ['sorry, my bad', 'ok, afk'], why: '"Clutch" är när någon räddar matchen i en svår situation i sista stund – ett beröm.' },
  { who: 'Ravi', msg: 'they finally nerfed the laser sword', term: 'nerfed', mean: 'gjorde svagare', bad: ['gjorde starkare', 'tog bort helt'], reply: 'good, it was way too strong', no: ['yay, now it\'s even stronger!', 'gl hf'], why: 'Att "nerfa" är att göra något svagare i en uppdatering. Motsatsen är "buff".' },
  { who: 'Ellie', msg: 'healers got a buff in the update', term: 'buff', mean: 'blev starkare', bad: ['blev svagare', 'blev borttagna'], reply: 'nice, they\'ll be stronger now', no: ['oh no, now they\'re weaker', 'brb'], why: 'En "buff" gör något starkare. Motsatsen är "nerf".' },
  { who: 'Tank_77', msg: 'that new character is so OP', term: 'OP', mean: 'overpowered – för stark', bad: ['old player – veteran', 'out of play – utslagen'], reply: 'yeah, they should nerf it', no: ['yeah, totally useless', 'gg'], why: '"OP" = overpowered – så stark att det blir orättvist.' },
  { who: 'Mosi', msg: 'sorry, so much lag rn', term: 'lag', mean: 'spelet hackar, fördröjning', bad: ['laget förlorar', 'man är lat'], reply: 'maybe restart your router?', no: ['gg wp', 'nice buff'], why: '"Lag" är när spelet hackar för att uppkopplingen är långsam. "rn" = right now.' },
  { who: 'Ash', msg: 'I\'m a total noob at this game, any tips?', term: 'noob', mean: 'nybörjare', bad: ['proffs', 'fuskare'], reply: 'sure! stay near the team and watch the map', no: ['lol L', 'afk'], why: '"Noob" = nybörjare (från "newbie"). Den här personen ber om hjälp – ett vänligt tips är bästa svaret.' },
  { who: 'Juno', msg: 'gl hf everyone!', term: 'gl hf', mean: 'good luck, have fun – lycka till och ha kul', bad: ['go left, hold fire – gå vänster', 'game lost, hurry fast – skynda'], reply: 'gl hf!', no: ['gg', 'mb'], why: '"gl hf" = good luck, have fun. Man skriver det när en match börjar och svarar likadant.' },
  { who: 'Ravi', msg: 'nt, we almost had them', term: 'nt', mean: 'nice try – bra försök', bad: ['not today – inte i dag', 'new team – nytt lag'], reply: 'yeah, next round!', no: ['thanks for the win!', 'brb'], why: '"nt" = nice try. Man peppar laget efter en förlorad runda.' },
  { who: 'Ellie', msg: 'you totally carried us', term: 'carried', mean: 'du spelade så bra att du bar laget', bad: ['du bar på för mycket', 'du var för långsam'], reply: 'haha thanks, team effort!', no: ['sorry for losing', 'lag?'], why: 'Att "carry" är att spela så bra att man "bär" hela laget till vinst.' },
  { who: 'Pix3l', msg: 'should we ff? we\'re down 0–5', term: 'ff', mean: 'forfeit – ge upp matchen', bad: ['full force – attackera', 'friendly fire – skjuta på laget'], reply: 'let\'s try one more round first', no: ['nice buff!', 'gl hf'], why: '"ff" = forfeit, att ge upp. Ett lugnt förslag är ett bra svar.' },
  { who: 'Mosi', msg: 'gonna grind some levels tonight', term: 'grind', mean: 'spela samma sak länge för att samla poäng', bad: ['krossa motståndarna', 'sluta spela'], reply: 'good luck with the XP!', no: ['you\'re so OP', 'mb'], why: 'Att "grinda" är att nöta – spela samma sak om och om igen för nivåer eller saker.' },
  { who: 'Juno', msg: 'someone is camping near our spawn 😤', term: 'camping', mean: 'står still och väntar på ett ställe', bad: ['tältar i spelet', 'flyger runt'], reply: 'let\'s go out the other way', no: ['gg wp', 'nice loot'], why: 'Att "campa" är att stå och lura på samma ställe. "Spawn" är där man börjar eller återuppstår.' },
  { who: 'Ash', msg: 'any good loot in that chest?', term: 'loot', mean: 'saker man hittar eller vinner i spelet', bad: ['en fälla', 'en karta'], reply: 'just some arrows and a shield', no: ['ff?', 'gl hf'], why: '"Loot" är byte – sakerna man hittar i kistor eller får av motståndare.' },
  { who: 'Ravi', msg: 'is the shield build still meta?', term: 'meta', mean: 'det som är starkast och vanligast att använda just nu', bad: ['något som är borttaget', 'en fusk-kod'], reply: 'yeah, everyone uses it now', no: ['brb', 'what\'s a shield?'], why: '"Meta" är det sätt att spela som just nu anses bäst – det de flesta väljer.' },
  { who: 'Tank_77', msg: 'mb, I pressed the wrong button', term: 'mb', mean: 'my bad – mitt fel', bad: ['maybe – kanske', 'mega bonus – extrapoäng'], reply: 'np, happens to everyone', no: ['L', 'you carried us'], why: '"mb" = my bad, mitt fel. "np" = no problem – ett vänligt svar.' },
  { who: 'Ellie', msg: 'ty for the heal!', term: 'ty', mean: 'thank you – tack', bad: ['try you – din tur', 'too young – för ung'], reply: 'np!', no: ['ff', 'nerf heals'], why: '"ty" = thank you. Svara "np" (no problem) eller "yw" (you\'re welcome).' },
  { who: 'Juno', msg: 'omw to the flag', term: 'omw', mean: 'on my way – på väg', bad: ['oh my word – oj', 'only my weapon – bara mitt vapen'], reply: 'ok, I\'ll cover you', no: ['gg', 'afk'], why: '"omw" = on my way. Ett bra svar hjälper laget.' },
  { who: 'R4ge', msg: 'gg ez', term: 'gg ez', mean: 'good game, easy – en pik: "det var lätt att vinna över er"', bad: ['good game, everyone – snällt', 'get going, easy – ta det lugnt'], reply: 'gg, see you next match', no: ['you\'re trash', 'ez? you were lucky, noob'], why: '"gg ez" anses osportsligt. Bästa svaret är lugnt – att bråka tillbaka gör bara chatten sämre. Blir det otrevligt: blockera och rapportera.' },
];
const PLAYER_COLORS = { NovaFox: '#f59e0b', Tank_77: '#60a5fa', Pix3l: '#a78bfa', Mosi: '#34d399', Juno: '#f472b6', Ravi: '#fb7185', Ellie: '#38bdf8', Ash: '#facc15', R4ge: '#f87171' };

// ---------- Station 4: tone ----------
// { post, by, comment, tone: 'pos' | 'neg' | 'sarc', sig: signal words, why }
const TONE = [
  { post: 'My bus was 40 minutes late again.', comment: 'Oh great, my favourite way to start the day.', tone: 'sarc', sig: ['Oh great', 'favourite'], why: 'Ingen gillar en sen buss. "Oh great" och "favourite" om något dåligt = man menar motsatsen.' },
  { post: 'First time making pancakes! (They\'re a bit black.)', comment: 'Wow, a true master chef. 🙄', tone: 'sarc', sig: ['true master chef', '🙄'], why: 'Brända pannkakor + stort beröm + 🙄 (himlar med ögonen) = sarkasm.' },
  { post: 'Finished my first 5 km run!', comment: 'That\'s amazing, well done! 💪', tone: 'pos', sig: ['amazing', 'well done'], why: 'Beröm som passar situationen – ett första lopp är bra. Här menar man det.' },
  { post: 'Patch 2.1: we removed the save button.', comment: 'Thanks a lot, devs. Exactly what nobody asked for.', tone: 'sarc', sig: ['Thanks a lot', 'nobody asked for'], why: '"Thanks a lot" + något ingen ville ha = ett ironiskt tack.' },
  { post: 'New phone – the battery dies in 3 hours.', comment: 'Mine too. Really disappointing, I\'m returning it.', tone: 'neg', sig: ['disappointing', 'returning it'], why: 'Kritiken sägs rakt ut med negativa ord. Inget dolt – personen menar det.' },
  { post: 'Made a cake for my sister\'s birthday.', comment: 'It looks so good! Can you share the recipe?', tone: 'pos', sig: ['looks so good', 'share the recipe'], why: 'Beröm + en följdfråga. Den som vill ha receptet menar berömmet.' },
  { post: 'Rain every single day of our holiday.', comment: 'Sounds lovely. Really living the dream 🙃', tone: 'sarc', sig: ['Sounds lovely', 'living the dream', '🙃'], why: 'Regn hela semestern är inte "lovely". 🙃 (upp och ner) är en vanlig ironi-signal.' },
  { post: 'How to tie a tie in 30 seconds (tutorial)', comment: 'This was really helpful, thank you!', tone: 'pos', sig: ['really helpful', 'thank you'], why: 'En instruktionsvideo som hjälpte – tacket passar situationen.' },
  { post: 'School lunch today: grey soup.', comment: 'Yum. Can\'t wait for seconds.', tone: 'sarc', sig: ['Yum', 'Can\'t wait for seconds'], why: 'Grå soppa + "Yum" och "kan inte vänta på påfyllning" = överdrift som betyder motsatsen.' },
  { post: 'Review: the film is three hours long.', comment: 'Way too long, and the ending made no sense.', tone: 'neg', sig: ['Way too long', 'made no sense'], why: 'Kritik sagd rakt ut. Orden och åsikten pekar åt samma håll.' },
  { post: 'I fixed my bike myself!', comment: 'Nice job! That\'s a really useful skill.', tone: 'pos', sig: ['Nice job', 'useful skill'], why: 'Att laga en cykel själv är bra – berömmet passar.' },
  { post: 'Server down again – in the middle of the tournament.', comment: 'Wow. Perfect timing, as always.', tone: 'sarc', sig: ['Perfect timing', 'as always'], why: '"Perfect timing" om en krasch mitt i en turnering – och "as always" visar att det hänt förut.' },
  { post: 'The app now asks you to log in four times a day.', comment: 'Annoying. I\'ve stopped using it.', tone: 'neg', sig: ['Annoying', 'stopped using it'], why: 'Rak kritik: "annoying" och att personen slutat använda appen.' },
  { post: 'Our new song is out today!', comment: 'This is on repeat, I love it.', tone: 'pos', sig: ['on repeat', 'love it'], why: '"On repeat" = man spelar den om och om igen. Uppriktigt beröm.' },
  { post: 'Waited two hours for customer support.', comment: 'Great service, 10/10, would wait again 👏', tone: 'sarc', sig: ['Great service', '10/10, would wait again', '👏'], why: 'Två timmars väntan är inte bra service. "10/10, would wait again" är ett vanligt skämtsätt att säga motsatsen.' },
  { post: 'The library is open late this week.', comment: 'Perfect, I really need somewhere quiet to study.', tone: 'pos', sig: ['Perfect', 'need somewhere quiet'], why: 'Samma ord som kan vara sarkastiskt – "Perfect" – men här passar det: kvällsöppet är bra för den som pluggar. Situationen avgör.' },
  { post: 'The printer broke right before my deadline.', comment: 'Classic. Printers always know when you need them most 🙄', tone: 'sarc', sig: ['Classic', 'always know when you need them most', '🙄'], why: 'Skrivare "vet" ingenting – det är ett ironiskt skämt om otur. 🙄 bekräftar.' },
  { post: 'The shop raised its prices again.', comment: 'I don\'t think the new prices are fair. I\'ll shop somewhere else.', tone: 'neg', sig: ['don\'t think', 'fair', 'somewhere else'], why: 'En saklig, negativ åsikt – sagd rakt ut, med ett skäl.' },
  { post: 'Updated graphics in the game today.', comment: 'The new graphics look really clean, good work.', tone: 'pos', sig: ['really clean', 'good work'], why: '"Clean" om grafik = snygg och tydlig. Uppriktigt beröm.' },
  { post: 'The ice cream machine is broken. Again.', comment: 'Shocking. I am so surprised. 😐', tone: 'sarc', sig: ['Shocking', 'so surprised', '😐'], why: 'Den som säger "Shocking" med 😐 är inte alls förvånad – maskinen är ju trasig "igen".' },
  { post: '10 easy steps to clean your room', comment: 'Step 1 didn\'t work and step 2 is confusing. I gave up.', tone: 'neg', sig: ['didn\'t work', 'confusing', 'gave up'], why: 'Rak kritik av instruktionen – inga dolda signaler.' },
  { post: 'My cat learned to open doors.', comment: 'Haha, that\'s so clever!', tone: 'pos', sig: ['Haha', 'so clever'], why: 'En smart katt är roligt – "Haha" och berömmet är på riktigt.' },
  { post: 'Lost my phone on the first day of the trip.', comment: 'Oh no, that\'s awful. Hope you find it!', tone: 'neg', sig: ['Oh no', 'awful'], why: 'Här är "negativt" medkänsla: situationen är dålig och personen säger det rakt ut – och menar det.' },
];
const TONE_BINS = { pos: 'Menar det – positivt', neg: 'Menar det – negativt', sarc: 'Sarkasm' };

// ---------- Station 5: chat with Sam ----------
// Sam is invented. Each script has five turns; every reply has a strategy:
// confirm (bekräfta), follow (följdfråga), clarify (be om förklaring), share (berätta själv), close (avsluta artigt), poor
const STRATS = {
  confirm: ['Bekräfta', 'Visa att du lyssnar: "Oh nice!", "Same!", "That sounds fun."'],
  follow: ['Följdfråga', 'Fråga vidare om det den andra just sa.'],
  clarify: ['Be om förklaring', 'Fråga vad ett ord betyder eller be den andra säga det på ett annat sätt.'],
  share: ['Berätta själv', 'Bidra med något eget – en åsikt eller en erfarenhet.'],
  close: ['Avsluta artigt', 'Säg hej då så att den andra vet att samtalet är slut.'],
};
const SAM_INTRO = 'Hey! I\'m Sam 👋 I\'m 14 and I live in Leeds, in England.';
const SCRIPTS = [
  { topic: 'Spel', turns: [
    { sam: `${SAM_INTRO} I just started a new game called Star Harbour. Have you played anything good lately?`,
      opts: [
        ['Yes, a football game with my friends. What\'s Star Harbour about?', 'follow', 'Football games are fun! Star Harbour is a space game – you build a harbour for spaceships.', 'Du svarade på frågan OCH frågade tillbaka – samtalet fortsätter av sig självt.'],
        ['I mostly play racing games. They\'re so relaxing.', 'share', 'Racing games are nice! Star Harbour is a space game where you build a harbour for spaceships.', 'Du berättade något eget – då har Sam något att svara på.'],
        ['no', 'poor', 'Oh… okay 😅 Well, Star Harbour is a space game where you build a harbour for spaceships.', 'Ett "no" stänger samtalet. Berätta lite mer eller fråga tillbaka, så blir det lättare att prata.']] },
    { sam: 'The music in it lowkey slaps 🎧',
      opts: [
        ['Sorry, what does "lowkey slaps" mean?', 'clarify', 'Haha, "lowkey" means "kind of" and "slaps" means "it\'s really good". So the music is kind of amazing!', 'Att fråga vad ett ord betyder är en bra strategi – det gör alla, även de som har engelska som modersmål.'],
        ['Haha nice, that sounds fun!', 'confirm', 'It is! I play it every evening.', 'Du visade att du lyssnade. Kort, vänligt och lagom.'],
        ['ok', 'poor', 'Yeah… so, anyway.', '"ok" kan låta som att du inte bryr dig. Lägg till lite mer, eller fråga om ordet om du inte förstod.']] },
    { sam: 'My little brother keeps stealing my controller though 😂 Do you have any brothers or sisters?',
      opts: [
        ['Yes, an older sister. She\'s always on her phone haha.', 'share', 'Haha, sounds like every big sister!', 'Ett svar med en liten detalj gör samtalet levande.'],
        ['No, I don\'t. Is your brother good at the game?', 'follow', 'Not really, he\'s eight – he mostly flies into asteroids 😂', 'Du svarade och ställde en följdfråga om det Sam just berättade.'],
        ['idc', 'poor', 'Oh. Okay then.', '"idc" = I don\'t care. Det låter otrevligt – Sam vet inte att du kanske bara inte ville svara. Säg hellre "Not really" eller byt ämne vänligt.']] },
    { sam: 'What do you usually do after school?',
      opts: [
        ['I play football and chill. What about you?', 'follow', 'Same, I chill a lot. And I walk our dog.', '"What about you?" är det enklaste sättet att skicka tillbaka frågan.'],
        ['Mostly homework and gaming, I guess.', 'share', 'Same here. Homework first… sometimes 😅', 'Ett ärligt, kort svar – precis som man svarar en kompis.'],
        ['Why do you want to know?', 'poor', 'Oh, just curious! You don\'t have to say.', 'Frågan låter misstänksam. Det är bra att inte dela personliga saker (adress, skola), men vad du gör efter skolan går bra att svara på i allmänna ord.']] },
    { sam: 'Oh no, my mum says dinner\'s ready. I have to go!',
      opts: [
        ['No worries! Nice talking to you – see you! 👋', 'close', 'You too! Bye! 👋', 'Ett artigt avslut: "No worries" + "Nice talking to you" + hej då.'],
        ['k', 'poor', 'Um… bye then.', 'Ett "k" när någon säger hej då låter kallt. "See you!" räcker.'],
        ['Wait, what are you having?', 'poor', 'Haha, pasta – but I really have to go! Bye!', 'Sam sa att hen måste gå – lyssna på det och avsluta. En följdfråga passar inte här.']] },
  ] },
  { topic: 'Musik', turns: [
    { sam: `${SAM_INTRO} I\'m going to my first concert next week! Do you listen to much music?`,
      opts: [
        ['Yes, all the time! Who are you going to see?', 'follow', 'A band called The Paper Lanterns. They\'re small but so good.', 'Du svarade och frågade vidare om konserten – det Sam är mest peppad på.'],
        ['Yeah, mostly pop and some rap.', 'share', 'Nice! I\'m going to see a band called The Paper Lanterns.', 'Ett eget svar med en detalj – bra.'],
        ['not really', 'poor', 'Oh, okay. Well, I\'m going to see a band called The Paper Lanterns.', 'Det går bra att inte gilla musik, men säg lite mer – vad gillar du i stället?']] },
    { sam: 'Their new song is fire, no cap 🔥',
      opts: [
        ['What does "no cap" mean?', 'clarify', '"No cap" means "no lie" – I really mean it!', 'Bra – fråga hellre än gissa. Nu vet du ett nytt uttryck.'],
        ['Cool, I\'ll listen to it later!', 'confirm', 'Do it! Tell me what you think.', 'Du visade intresse och lovade lyssna – vänligt och naturligt.'],
        ['Fire? Is something burning?', 'poor', 'Haha no 😂 "Fire" means "really good".', 'Ordagrant betyder "fire" eld, men i slang = riktigt bra. Fråga hellre "What do you mean?" än att gissa.']] },
    { sam: 'I\'m a bit nervous though. It\'s going to be so crowded.',
      opts: [
        ['That makes sense. Are you going with friends?', 'follow', 'Yeah, with my cousin. That helps!', 'Du visade förståelse ("That makes sense") och frågade vidare – aktivt lyssnande.'],
        ['I get that. I was nervous at my first concert too.', 'share', 'Really? That makes me feel better!', 'Att dela en egen erfarenhet visar att du förstår.'],
        ['Anyway, I got new shoes.', 'poor', 'Oh… cool. 😶', 'Sam berättade att hen är nervös – att byta ämne direkt känns som att du inte lyssnade.']] },
    { sam: 'What\'s the best song you know right now?',
      opts: [
        ['Hard question! Maybe a summer song I play on repeat. What\'s yours?', 'follow', 'Mine changes every week haha. Right now it\'s the Paper Lanterns one.', 'Du svarade och skickade tillbaka frågan.'],
        ['I really like an old song my dad plays in the car. It hits different on road trips.', 'share', 'Haha, I love that. Car songs are the best!', 'Du använde "hits different" rätt – det känns extra bra i just den situationen.'],
        ['idk', 'poor', 'Haha fair, it\'s a hard question.', '"idk" går bra ibland, men samtalet stannar. Lägg till "…but I like…" eller fråga tillbaka.']] },
    { sam: 'I have to go and practise piano now. Talk later?',
      opts: [
        ['Sure! Have fun at the concert – bye! 👋', 'close', 'Thanks! Bye! 👋', 'Du önskade lycka till och sa hej då – ett varmt avslut.'],
        ['(du slutar svara)', 'poor', '…hello? 👀', 'Att bara sluta svara kallas "ghosting". Ett kort "Bye!" räcker för att vara artig.'],
        ['ok bye', 'poor', 'Bye!', 'Det fungerar, men låter kort. "Sure! See you later!" är vänligare.']] },
  ] },
  { topic: 'Skolan', turns: [
    { sam: `${SAM_INTRO} We have a project about Sweden at school. Can I ask you some things?`,
      opts: [
        ['Sure! What do you want to know?', 'follow', 'Thanks! Is school lunch really free in Sweden?', 'Du sa ja och bjöd in till frågan – vänligt och tydligt.'],
        ['Yes, of course. I can tell you about my school day.', 'share', 'Great! First question: is school lunch really free in Sweden?', 'Bra – du erbjöd dig att berätta.'],
        ['why', 'poor', 'Oh, just for a school project. Is that okay?', 'Ett ensamt "why" kan låta otrevligt. Skriv "Sure, what is it for?" om du undrar.']] },
    { sam: 'Is school lunch really free in Sweden? At my school we have to pay for it ngl.',
      opts: [
        ['Yes, it\'s free. Sorry, what does "ngl" mean?', 'clarify', '"ngl" means "not gonna lie". And wow, free lunch is a big W!', 'Du svarade OCH frågade om förkortningen – två strategier i ett svar.'],
        ['Yes, it\'s free! Usually there\'s a hot meal and salad.', 'share', 'That\'s a big W! Ours is mostly sandwiches.', 'Du svarade med en detalj som Sam kan använda i sitt projekt.'],
        ['ok', 'poor', 'Um… is that a yes? 😅', '"ok" svarar inte på frågan. Sam vet fortfarande inte.']] },
    { sam: 'Our school day is 8:45 to 3:15, and we wear school uniforms. Do you?',
      opts: [
        ['No uniforms here! We wear normal clothes. Do you like the uniform?', 'follow', 'Honestly? It\'s fine. At least I don\'t have to choose clothes in the morning 😂', 'Du svarade och frågade om Sams åsikt – ett bra sätt att fördjupa samtalet.'],
        ['No, we don\'t. That sounds strict!', 'confirm', 'Haha, it\'s not that bad. You get used to it.', 'Du reagerade på det Sam sa – aktivt lyssnande.'],
        ['uniform = what', 'poor', 'A uniform is clothes that everyone at school has to wear. Do you have that?', 'Bra att fråga, men skriv en hel fråga: "What is a uniform?" – det är tydligare och artigare.']] },
    { sam: 'What\'s your favourite subject?',
      opts: [
        ['Probably art, because I like drawing. What\'s yours?', 'follow', 'PE! I love football. And maybe history.', 'Du gav ett skäl ("because…") och skickade tillbaka frågan.'],
        ['English, actually! I like learning new words like "ngl".', 'share', 'Haha, I\'m a good teacher then 😎', 'Du berättade något eget och knöt an till samtalet.'],
        ['all subjects are boring', 'poor', 'Oh no 😅 Not even one?', 'Ett negativt svar utan mer gör det svårt för Sam att fortsätta. Säg vad som är minst tråkigt!']] },
    { sam: 'Thanks so much, this really helps my project! I need to finish it now.',
      opts: [
        ['You\'re welcome! Good luck with the project – bye! 👋', 'close', 'Thank you! Bye! 👋', '"You\'re welcome" + lycka till + hej då. Perfekt avslut.'],
        ['ye', 'poor', 'Okay… bye!', 'Sam tackade – svara "You\'re welcome!" och säg hej då.'],
        ['Can you send me the project?', 'poor', 'Haha maybe later! I really have to go. Bye!', 'Sam sa att hen behöver jobba. Avsluta artigt i stället för att starta något nytt.']] },
  ] },
  { topic: 'Helgen', turns: [
    { sam: `${SAM_INTRO} We had a football match today and we lost 2–3. I\'m still a bit salty 😤`,
      opts: [
        ['Oh no, that\'s close! Sorry, what does "salty" mean?', 'clarify', 'Haha, "salty" means annoyed or bitter. Like, I\'m still a bit annoyed!', 'Du visade medkänsla och frågade om ordet. Två bra strategier.'],
        ['Oh no, so close! What happened?', 'follow', 'We were winning 2–1, and then they scored twice in the last ten minutes.', 'Du bekräftade ("so close") och frågade vad som hände.'],
        ['L', 'poor', 'Wow, thanks 😑', '"L" (loss) till någon som är ledsen över en förlust låter som att du hånar. Visa medkänsla i stället.']] },
    { sam: 'We were winning 2–1, and then they scored twice in the last ten minutes. Brutal.',
      opts: [
        ['That\'s so annoying. Did you play the whole match?', 'follow', 'Yeah, I\'m a defender, so I felt kind of responsible 😬', 'Du bekräftade känslan och frågade vidare.'],
        ['That happened to my team last month too. So frustrating!', 'share', 'Right?! It\'s the worst feeling.', 'Att dela en liknande erfarenhet visar att du förstår.'],
        ['football is boring', 'poor', 'Okay… not for me 😅', 'Det får du tycka, men just nu berättar Sam om något jobbigt. Lyssna först – åsikter om fotboll kan komma senare.']] },
    { sam: 'Anyway, tomorrow I\'m going to the cinema. Any plans for the weekend?',
      opts: [
        ['Not really, maybe just chill at home. What are you going to see?', 'follow', 'A new animated film. My little brother picked it 😂', 'Du svarade och frågade vidare om Sams plan.'],
        ['I\'m going to visit my grandma. She makes the best pancakes.', 'share', 'Pancakes? That sounds like a W weekend!', 'Du berättade något konkret – lätt för Sam att svara på.'],
        ['why', 'poor', 'Just wondering! You don\'t have to say.', 'Ett ensamt "why" kan låta otrevligt. Svara allmänt ("Not much, just chilling") om du inte vill berätta mer.']] },
    { sam: 'My brother picked the film, so it\'s probably gonna be mid.',
      opts: [
        ['Haha, what does "mid" mean?', 'clarify', '"Mid" means "not great, not bad" – just average.', 'Bra! Nu vet du vad "mid" betyder.'],
        ['Haha, maybe it will surprise you!', 'confirm', 'Maybe! I\'ll tell you if it\'s good.', 'Du reagerade positivt och höll samtalet lätt.'],
        ['?', 'poor', 'Sorry, did I say something weird? 😅', 'Ett frågetecken säger inte vad du undrar. Skriv "What does mid mean?" så får du ett svar.']] },
    { sam: 'Okay, I need to sleep – early training tomorrow. Night!',
      opts: [
        ['Good night! Good luck at training 👋', 'close', 'Thanks! Night! 👋', 'Du svarade på "Night!" och önskade lycka till – ett vänligt avslut.'],
        ['(du slutar svara)', 'poor', '…okay, night I guess 😴', 'Att bara försvinna är "ghosting". Ett kort "Night!" räcker.'],
        ['already? it\'s so early lol', 'poor', 'Haha, I know! Night!', 'Lite retsamt, men Sam har bestämt sig. Säg god natt.']] },
  ] },
];
// Replies that always fit, used when Sam has answered freely with AI
const FREE_REPLIES = [
  ['Really? Tell me more!', 'follow'],
  ['Sorry, what does that mean?', 'clarify'],
  ['Haha, same!', 'confirm'],
];
const FREE_CLOSE = ['Nice talking to you – see you! 👋', 'close'];

// ---------- The final quiz: [question, right, wrong, wrong, why] ----------
const QUIZ = [
  ['Kim skriver: <span lang="en">"that test was mid"</span>. Vad tyckte Kim?', 'Det var medelmåttigt', 'Det var mitt i veckan', 'Det var jättebra', '"Mid" = medel, inget särskilt.'],
  ['Vilken hälsning passar i ett mejl till din lärare Ms Clark?', '<span lang="en">Dear Ms Clark,</span>', '<span lang="en">yo Ms Clark</span>', '<span lang="en">To whom it may concern,</span>', '"Dear" + namnet. "To whom it may concern" använder man när man inte vet vem som läser.'],
  ['Vad betyder <span lang="en">"brb"</span>?', 'be right back – strax tillbaka', 'be ready, buddy – var redo', 'big red button – stora röda knappen', '"brb" = be right back.'],
  ['Inlägget: <span lang="en">"The wifi is down again."</span> Vilken kommentar är sarkastisk?', '<span lang="en">Wonderful. Best school ever 🙃</span>', '<span lang="en">That\'s annoying, hope it\'s fixed soon.</span>', '<span lang="en">Thanks for telling us!</span>', 'Positiva ord ("Wonderful", "Best ever") om något som är dåligt + 🙃 = sarkasm.'],
  ['<span lang="en">"They nerfed my favourite car."</span> Vad har hänt?', 'Bilen har gjorts svagare', 'Bilen har gjorts starkare', 'Bilen har tagits bort', '"Nerf" = göra svagare. Motsatsen är "buff".'],
  ['Vilken avslutning passar i ett mejl till en lärare du känner?', '<span lang="en">Kind regards, Alex</span>', '<span lang="en">cya 👋</span>', '<span lang="en">Yours faithfully, Alex</span>', '"Kind regards" passar. "Yours faithfully" använder man i formella brev när man inte vet mottagarens namn.'],
  ['Sam skriver <span lang="en">"This song slaps."</span> Vilket svar är en följdfråga?', '<span lang="en">Oh nice! Who\'s it by?</span>', '<span lang="en">ok</span>', '<span lang="en">I don\'t care.</span>', 'En följdfråga frågar vidare om det den andra just sa.'],
  ['Vad betyder <span lang="en">"lowkey"</span> i <span lang="en">"I lowkey want pizza"</span>?', 'lite grann, i smyg', 'på låg volym', 'jättemycket', '"Lowkey" tonar ner – man erkänner något försiktigt.'],
  ['När skriver man <span lang="en">"gg"</span>?', 'Efter en match – good game', 'Före en match – get going', 'När man är arg – good grief', '"gg" = good game, artigt efter en match.'],
  ['Vilken mening är mest formell?', '<span lang="en">I would like to ask about the homework.</span>', '<span lang="en">wanna ask abt the hw</span>', '<span lang="en">Can I ask about the hw?</span>', 'Hela ord, inga förkortningar och "I would like to" = formellt.'],
  ['<span lang="en">"I\'m so salty about that loss."</span> Hur känner sig personen?', 'Sur och bitter', 'Hungrig', 'Glad', '"Salty" = sur, bitter – ofta efter en förlust.'],
  ['Vad betyder <span lang="en">"lmk"</span>?', 'let me know – säg till', 'look, my keys – titta, mina nycklar', 'love my kitty – älskar min katt', '"lmk" = let me know.'],
  ['Du förstår inte ett ord i en chatt. Vilket svar är bäst?', '<span lang="en">Sorry, what does "bet" mean?</span>', '<span lang="en">???</span>', '<span lang="en">Stop using weird words.</span>', 'Fråga vad ordet betyder – en vanlig och artig strategi.'],
  ['Vilket är ett artigt sätt att avsluta en chatt?', '<span lang="en">Gotta go – nice talking to you! 👋</span>', '<span lang="en">k</span>', 'Att bara sluta svara', 'Säg att du går och tacka för samtalet. Att bara försvinna kallas "ghosting".'],
  ['<span lang="en">"You totally carried us."</span> Vad menar spelaren?', 'Du spelade så bra att du bar laget', 'Du bar på för mycket utrustning', 'Du var för långsam', '"Carry" = spela så bra att man bär laget till vinst.'],
  ['Vilken signal tyder oftast på sarkasm?', 'Positiva ord om något som uppenbart är dåligt', 'Beröm med ett utropstecken', 'Att kommentaren är lång', 'Sarkasm: orden säger en sak, situationen en annan.'],
  ['Vad betyder <span lang="en">"no cap"</span>?', 'på riktigt, jag ljuger inte', 'utan keps', 'inte så bra', '"Cap" = lögn. "No cap" = ingen lögn.'],
  ['Varför skriver man <span lang="en">"Could you please…"</span> till en lärare i stället för <span lang="en">"Send me…"</span>?', 'Det blir en artig fråga i stället för en order', 'Det är kortare', '"Send" är ett slangord', '"Could you please" gör en order till en artig fråga.'],
  ['Vad betyder <span lang="en">"afk"</span>?', 'away from keyboard – borta en stund', 'all for kills – full attack', 'ask for keys – be om nycklar', '"afk" = away from keyboard.'],
  ['Inlägg: <span lang="en">"I got my first summer job!"</span> Kommentar: <span lang="en">"Congrats, that\'s huge!"</span> Vilken ton?', 'Menar det – positivt', 'Sarkasm', 'Menar det – negativt', 'Berömmet passar situationen. Här finns ingen motsägelse.'],
  ['Vilket ord passar bäst i ett mejl till en lärare: <span lang="en">"I was ___ yesterday."</span>', '<span lang="en">ill</span>', '<span lang="en">dead 💀</span>', '<span lang="en">out of it lol</span>', '"Ill" är formellare än "sick". "I\'m dead 💀" betyder i slang att något var jätteroligt.'],
  ['<span lang="en">"That ending hits different."</span> Vad menar personen?', 'Slutet känns extra starkt', 'Slutet slår någon', 'Slutet är annorlunda än i boken', '"Hits different" = känns starkare eller bättre i just den situationen.'],
  ['Kompisen skriver <span lang="en">"wanna play later?"</span> Vilket svar är lagom ledigt?', '<span lang="en">sure! after dinner?</span>', '<span lang="en">Dear Kim, I would be delighted to participate.</span>', '<span lang="en">No.</span>', 'Med en kompis i chatten är kort och vänligt rätt nivå.'],
  ['Vad betyder <span lang="en">"gl hf"</span> i början av en match?', 'good luck, have fun', 'go left, hold fire', 'game lost, hurry fast', '"gl hf" = lycka till och ha kul.'],
  ['<span lang="en">"Relax, it\'s not that deep."</span> Vad betyder det?', 'Det är ingen stor grej', 'Vattnet är inte så djupt', 'Det är inte långt kvar', '"Not that deep" = övertänk inte.'],
  ['Vilket svar visar aktivt lyssnande?', '<span lang="en">Oh no, that sounds stressful. How did it go?</span>', '<span lang="en">Anyway, I got new shoes.</span>', '<span lang="en">k</span>', 'Du visar att du förstått känslan och frågar vidare.'],
  ['Varför kan <span lang="en">"Perfect."</span> vara sarkastiskt?', 'Om något just gick fel menar man motsatsen', '"Perfect" är alltid sarkastiskt', 'Det är slang för "dåligt"', 'Samma ord kan vara äkta eller ironiskt – situationen avgör.'],
  ['Vad betyder <span lang="en">"FOMO"</span>?', 'rädsla för att missa något', 'glädje över att vara ensam', 'rädsla för mörker', 'FOMO = fear of missing out.'],
];
