# Vuoro – työnjohdon minidemo

Vuoro auttaa siivouspalveluiden työnjohtoa hahmottamaan päivän vuorot ja reagoimaan poissaoloihin. Tämä versio on seuraavan toteutuskerran TDD-runko, ei valmis työnjohtojärjestelmä.

## Käynnistys ja tarkistukset

Käytä Node.js 22.19+ ja npm 10+. Aja komennot tässä `shift-manager/`-kansiossa:

```sh
npm ci
npm run dev
npm test
npm run lint
npm run build
npm run test:pending
npm run test:all
```

`npm test` suorittaa vain rungon valmiit tarkistukset. `npm run test:pending` ja `npm run test:all` palauttavat tarkoituksella virhekoodin 1, kunnes liiketoiminnot toteutetaan. Testejä ei ole ohitettu eikä merkitty automaattisesti hyväksyttäviksi epäonnistumisiksi. Pelkkä vihreä `npm test` ei tarkoita sovelluksen olevan valmis.

## Vaihe 3 valmis: sijaisen vahvistaminen

Valitse ehdokas ja paina **Vahvista sijainen**. Vahvistus tarkistaa uudelleen työntekijän saatavuuden, päällekkäisyydet ja vuoron tilan. Valmistunutta tai jo varattua vuoroa ei voi korvata. Onnistuminen päivittää työntekijän, vuoron tilan ja yhteenvedon, sulkee paneelin ja näyttää suomenkielisen ilmoituksen. Näppäimistöfokus palautuu sivun otsikkoon, koska alkuperäinen sijaispainike poistuu. Epäonnistuminen säilyttää tiedot ja näyttää suomenkielisen virheen paneelissa.

Testaa Sataman aula: valitse Sara Niemi ja vahvista. Vuorolla näkyy Sara ja **Vahvistettu**, avoimia vuoroja on 0. Poissaolon jälkeen tehdyt uudet varaukset vaikuttavat seuraavien ehdokaslistojen työkuormaan ja järjestykseen.

Nykytila: **30 aktiivista testiä läpäisee**, **5 odotettua epäonnistumista** koskee tallennusta ja palautusta. Tuotantokooste ja ESLint läpäisevät. Vahvistaminen ja fokuksen palautus tarkistettiin selaimessa. Sivun lataaminen palauttaa yhä siemendatan vaiheeseen 4 saakka.

## Vaihe 2 valmis: sijaiskelpoisuus ja ehdokkaiden järjestys

**Etsi sijainen** näyttää saatavilla olevat työntekijät, joilla ei ole päällekkäistä vuoroa. Peräkkäiset vuorot ovat sallittuja. Ehdokkaat järjestetään kohdepäivän varattujen minuuttien mukaan (myös valmistuneet vuorot), tasatilanteessa nimen mukaan. Muut päivät eivät vaikuta työkuormaan tai päällekkäisyyksiin. Tyhjä tulos näyttää suomenkielisen varoituksen ja vuoro jää avoimeksi.

Testaa Sataman aulan sijaispaneeli: järjestys on Sara Niemi (0 h), Mika Laine (2 h), Anna Aalto (8 h). Olli Koski on poissa eikä tule ehdokkaaksi. Merkitse Anna poissaolevaksi ja avaa Ratapihankadun toimiston paneeli: mukana ovat Sara ja Mika, jonka edellinen vuoro päättyy täsmälleen klo 10.

Ehdokkaan voi valita. Kohdevuoron vaihtaminen tyhjentää valinnan. **Vahvista sijainen** odottaa vaihetta 3, joten valinta ei vielä muuta varausta tai tilastoja.

Nykytila: **22 aktiivista testiä läpäisee**, **8 odotettua epäonnistumista** koskee enää varaamista, tallennusta ja palautusta. Tuotantokooste ja ESLint läpäisevät. Ehdokkaiden järjestys ja valinta tarkistettiin myös selaimessa.

## Vaihe 1 valmis: poissaolot

Työntekijät-näkymän **Merkitse poissaolo** pyytää ensin vahvistuksen, jossa näkyvät työntekijän nimi ja vapautuvien vuorojen määrä. Peruuttaminen säilyttää tiedot ennallaan. Hyväksyminen merkitsee työntekijän poissaolevaksi ja vapauttaa hänen kaikki odottavat vuoronsa. Valmistuneet vuorot sekä muiden työntekijöiden varaukset säilyvät. Avoimien vuorojen laskuri päivittyy heti ja onnistuminen ilmoitetaan suomeksi.

Testaa: merkitse Anna Aalto poissaolevaksi ja hyväksy vahvistus. Avoimia vuoroja tulee 3; Ratapihankadun toimisto ja Koivulan koulu ovat ilman työntekijää. Klinikka Valon valmistunut vuoro pysyy Annalla ja Kauppakeskus Aava Mikalla. Näkymän vaihtaminen säilyttää muutoksen, mutta sivun lataaminen palauttaa alkutilan, kunnes tallennus toteutetaan.

Nykytila: **9 aktiivista testiä läpäisee**, **16 keskeneräisten toimintojen testiä epäonnistuu odotetusti**. Tuotantokooste ja ESLint läpäisevät. Poissaolon yksikkö- ja käyttöliittymäsopimukset on siirretty aktiivisiin `absence.test.ts`- ja `App.absence.test.tsx`-tiedostoihin. Mukana ovat myös toistuvan poissaolon turvallisuus ja tuntemattoman työntekijän hylkäys.

## Tarkistettu lähtötilanne 3.12.2026 (alkuperäinen runko)

| Tarkistus | Tulos |
| --- | --- |
| Rungon testit | 4 hyväksyttyä: testiympäristö, siemendata, navigointi, paneelin avaaminen/sulkeminen ja fokuksen palautus |
| Keskeneräisten toimintojen testit | 18 odotettua epäonnistumista: 10 ajoitussääntöä, 3 tallennussopimusta, 5 käyttöliittymätyönkulkua |
| TypeScript ja tuotantokooste | Hyväksytty |
| ESLint | Hyväksytty |
| Selainkatselmus | Työpöytänäkymä, sijaispaneeli ja kapea 390 px:n näkymä tarkistettu |

Ajoitussääntöjen ja tallennuksen testit päätyvät nimettyihin `NotImplementedError`-paikkamerkkeihin. Hylättävien varausten testi odottaa täsmällistä liiketoimintavirhettä, joten paikkamerkin heittämä virhe ei vahingossa läpäise sitä. Käyttöliittymätestit epäonnistuvat puuttuviin tilamuutoksiin, ehdokasvalintaan ja varoitukseen. Nämä ovat odotettuja puutteita. Koontivirhe, moduulin latausvirhe, rungon testin epäonnistuminen tai uusi virhe näiden ulkopuolella on odottamaton ja korjataan heti. Lukumäärän vertaaminen yksin ei riitä: tarkista myös epäonnistumisen syy.

## Toteuta seuraavaksi: Red → Green → Refactor

Poissaolot, kelpoisuussäännöt, työkuorman laskenta, ehdokaslista ja sijaisen vahvistaminen ovat valmiita. Niiden testit ovat aktiivisissa `*.test.*`-tiedostoissa.

1. Vaihe 4: toteuta `src/persistence/storage.ts`: versionoitu avain `vuoro:demo:v1`, JSON-tallennus, rakenteen tarkistus, turvallinen paluu siemendataan ja palautus. Kytke sovelluksen käynnistys ja tilamuutokset tallennukseen. Käsittele myös selaimen tallennuksen estot.
2. Siirrä valmistuneet sopimukset `*.pending.test.*`-tiedostoista aktiivisiin testitiedostoihin. Päivitä `test:pending`-komennon luettelo, jos tiedosto tyhjenee. Lopuksi poista erottelu ja aja kaikki testit oletuskomennolla.
3. Tarkista koko työnkulku selaimessa, tee pienet atomiset commitit ja julkaise vasta erillisestä luvasta.

## Rakenne

- `src/domain/`: tyypit, ajoitusrajapinnat ja sääntötestit.
- `src/data/`: aina uuden kopion palauttava kuvitteellinen siemendata.
- `src/components/`: vuorot, työntekijät ja kontekstuaalinen sijaispaneeli.
- `src/persistence/`: paikallisen tallennuksen rajapinta ja sopimustestit.
- `src/App.tsx`: toimiva näkymänvaihto ja paneelin avaus; `initialState` mahdollistaa hallitut testit.
- `src/index.css`: keskitetyt värit, välit ja typografia; `src/App.css`: asettelu.

FrameScoutin paikallisen projektin vaalea teema toimii pohjana: `#f5f5f5`, `#fff`, `#222`, `#666` ja `#ddd`, pyöristetyt pinnat ja kevyt rajaus. Vihreä, punainen ja meripihka on varattu tiloille. Ei sivupalkkia eikä toimimattomia asiakas- tai raporttinäkymiä.

## Julkaisu Verceliin

Nykyisiä Vercel-asetuksia ei muutettu etäpalvelussa eikä GitHubiin lähetetty muutoksia.

- Jos Vercelin Root Directory on repositorion juuri: `npm ci` asentaa sovelluksen `postinstall`-komennolla, `npm run build` tekee koosteen ja juuren `vercel.json` osoittaa kansioon `shift-manager/dist`.
- Jos Root Directory on `shift-manager`: käytä `npm ci`, `npm run build` ja tuloskansiota `dist`.
- Ympäristömuuttujia tai taustapalvelinta ei tarvita. Testien punainen vaihe ei estä tuotantokoostetta, koska koontikomento ei suorita testejä.

## Rajaukset

Esimerkkipäivä on aina perjantai 4.12.2026, ja kaikki nimet sekä kohteet ovat kuvitteellisia. Poissaolo koskee tässä demossa koko aineiston odottavia vuoroja; päivämäärävälejä ei vielä mallinneta. Vuorot ovat saman päivän sisällä, paikallisia kellonaikoja. Matka-aikoja, yövuoroja, lepoaikoja, osaamisvaatimuksia, työehtosopimuksia ja palkkalaskentaa ei arvioida.

Ei kirjautumista, palvelinta, monen käyttäjän synkronointia tai pysyvää tietokantaa. Paikallinen tallennus ja palautus ovat vielä toteuttamatta. Palautuspainike on edelleen pois käytöstä. Poissaolon kirjaus ja sijaisen vahvistaminen ovat käytössä. Aikajana ja kannattavuuslaskuri jäävät tämän rungon ulkopuolelle.

Alkuperäisessä repositoriossa juuren `node_modules`-tiedostoja oli jo versionhallinnassa. Niitä ei poistettu tästä työstä; juuren uusi ohitustiedosto estää uusien riippuvuustiedostojen lisäämisen, mutta jo seurattujen siivous kannattaa tehdä myöhemmin omana huoltocommittinaan.
