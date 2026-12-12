# Slangsnack – engelska som du faktiskt hör den

Slangsnack – engelska som du faktiskt hör den is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://slangsnack.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/slangsnack

> Förstå slang från chattar, spel och kommentarer, skriv om samma sak från chatt till mejl till läraren och chatta på engelska med Sam.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Förstå slang från chattar, spel och kommentarer, skriv om samma sak från chatt till mejl till läraren och chatta på engelska med Sam.

![Slangsnack – engelska som du faktiskt hör den](https://www.skolappar.org/images/273e4aba00379acc3d95ea888403456c.png)

**Spela:** https://slangsnack.skolappar.org · **På Skolappar:** [skolappar.org/app/slangsnack](https://www.skolappar.org/app/slangsnack) · öppen källkod (MIT)

## Om appen

Slangsnack tränar engelska som eleverna redan möter i chattar, spel, streams och kommentarsfält. Eleven parar ihop vanlig, harmlös slang med vad den betyder i sammanhanget, växlar stil mellan chatt och mejl till läraren, förstår och svarar i en spelchatt och avgör om en kommentar är menad positivt, negativt eller sarkastiskt. I Snacka med Sam håller eleven igång ett samtal på engelska – skrivet eller pratat – och tränar fem samtalsstrategier: bekräfta, följdfråga, be om förklaring, berätta själv och avsluta artigt. Förklaringarna är på svenska och språket på engelska.

## Läroplanen

Slangsnack följer Lgr22 och tränar det här centrala innehållet:

- **Engelska, åk 7–9 – Lyssna och läsa – reception:** Strategier för att uppfatta detaljer och förstå sammanhang samt för att anpassa lyssnande och läsning till framställningens form, innehåll och syfte. (EN.7-9.2.5)
- **Engelska, åk 7–9 – Lyssna och läsa – reception:** Språkliga företeelser, däribland uttal, grammatiska strukturer och satsbyggnad, ord med olika stilvärden och fasta språkliga uttryck samt stavning, i det språk eleverna möter. (EN.7-9.2.7)
- **Engelska, åk 7–9 – Tala, skriva och samtala – produktion och interaktion:** Strategier för att bidra till och underlätta samtal och skriftlig interaktion, även digital, till exempel genom att ge bekräftelse, ställa följdfrågor, lyssna aktivt, formulera om, förklara, bidra med nya infallsvinklar och avsluta på ett artigt sätt. (EN.7-9.3.2)
- **Engelska, åk 7–9 – Tala, skriva och samtala – produktion och interaktion:** Bearbetning av egna muntliga och skriftliga framställningar för att förtydliga, variera, precisera och anpassa kommunikationen efter syfte, mottagare och sammanhang. (EN.7-9.3.4)

## Om Skolappar

Slangsnack är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Slangsnack körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
python3 -m http.server 8080
```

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

## Speldata

`window.skolappar?.event(...)`: `round_start` och `level` (stationens nummer 1–6) när en station startar,
`round_done` med procent när den är klar, `hint` vid fel svar och ledtrådar, `sound_off` när ljudet stängs av.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
