# Slangsnack – engelska som du faktiskt hör den (åk 7–9)

En skolapp för Skolappar.org. Eleven möter engelska som den låter i chattar, streams, spel och
kommentarsfält: förstår vanlig slang i sitt sammanhang, skriver om samma sak från chatt till mejl till
läraren och tillbaka, förstår och svarar i en spelchatt, läser av ton och sarkasm i kommentarer och
chattar med Sam, en påhittad 14-åring från England. Förklaringarna är på svenska, språket på engelska.
All slang är vanlig och harmlös. Alla namn, konton, spel och band är påhittade.

Ren HTML, CSS och JavaScript utan byggsteg. `core.js` är Skolappars motor från startmallen "stationer"
(oförändrad), `content.js` är innehållet, `app.js` stationerna och `app.css` utseendet.

## Stationer
1. **Ord i flödet** – två chattar med fyra markerade uttryck var (ur 36); dra uttrycket till rätt betydelse
   (eller tryck på uttrycket och sedan betydelsen). Missade uttryck kommer tillbaka i chatt två.
2. **Chatt eller mejl?** – först ett reglage: samma meddelande till en kompis, en vuxen du känner och en lärare,
   med vad som ändras. Sedan fem uppgifter (ur 12 situationer × 2 riktningar): bygg hälsning, meddelande och
   avslutning för ett mejl till läraren eller en chatt till en kompis, med förklaring på varje fel rad.
3. **Gaming-chatten** – sex meddelanden i en spellobby (ur 22): vad betyder gg, afk, nerf, clutch …, och vad svarar du?
   Missade kommer tillbaka i en repris.
4. **Tonläget** – sex kommentarer (ur 23): menar de det positivt, negativt, eller är det sarkasm? Dra till ett fack;
   signalorden markeras. Repris på de missade.
5. **Snacka med Sam** – ett samtal i fem repliker (fyra ämnen). Välj ett svar eller skriv eget; appen känner igen
   fem samtalsstrategier (bekräfta, följdfråga, be om förklaring, berätta själv, avsluta artigt) och ger en kort
   kommentar efter varje svar.
6. **Slutkollen** – åtta blandade frågor (ur 28), ett försök per fråga, förklaring efter varje svar och repris.

## Sam, AI och mikrofon
Sam fungerar helt utan nät med manus. Två valfria tillägg (de enda externa anropen utöver Skolappars kodsnutt):
- Egenskrivna svar skickas till `POST https://api.shipholm.com/ai/slangsnack` (`{"messages":[{"role":"user","content":…}]}`
  → `{"text":…}`). Svaret visas med märket **AI**. Vid fel, inget nät eller annan adress än appens egen: tyst tillbaka till manuset.
- `https://api.shipholm.com/talk.js`: finns `ShipholmTalk` visas en mikrofonknapp med `ShipholmTalk.notice` bredvid
  (`ShipholmTalk.start()`, `rec.ask({messages, voice:"alma", speed:1, speak:true})`). Utan den (eller om mikrofonen
  är blockerad, vanligt på skolans Chromebooks) skriver eleven som vanligt.

## Lgr22
- **EN.7-9.2.7** Språkliga företeelser, däribland uttal, grammatiska strukturer och satsbyggnad, ord med olika stilvärden och fasta språkliga uttryck samt stavning, i det språk eleverna möter.
- **EN.7-9.2.5** Strategier för att uppfatta detaljer och förstå sammanhang samt för att anpassa lyssnande och läsning till framställningens form, innehåll och syfte.
- **EN.7-9.3.4** Bearbetning av egna muntliga och skriftliga framställningar för att förtydliga, variera, precisera och anpassa kommunikationen efter syfte, mottagare och sammanhang.
- **EN.7-9.3.2** Strategier för att bidra till och underlätta samtal och skriftlig interaktion, även digital, till exempel genom att ge bekräftelse, ställa följdfrågor, lyssna aktivt, formulera om, förklara, bidra med nya infallsvinklar och avsluta på ett artigt sätt.

Även `curriculum.json`.

## Speldata
`window.skolappar?.event(...)`: `round_start` och `level` (stationens nummer 1–6) när en station startar,
`round_done` med procent när den är klar, `hint` vid fel svar och ledtrådar, `sound_off` när ljudet stängs av.
