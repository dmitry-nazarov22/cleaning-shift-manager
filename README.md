# Vuoro

Selaimessa kokeiltava minidemo siivousyrityksen päivittäiseen työnjohtoon.

**Demo:** linkki lisätään onnistuneen Vercel-julkaisun jälkeen. Käyttäjätunnuksia ei tarvita.

**Lähdekoodi:** [GitHub](https://github.com/dmitry-nazarov22/cleaning-shift-manager)

## Ratkaistu ongelma

Äkillinen poissaolo voi jättää asiakaskohteen ilman tekijää. Vuoro auttaa työnjohtoa tunnistamaan vapautuneet vuorot, löytämään saatavilla olevan sijaisen ja vahvistamaan varauksen ilman päällekkäisiä työvuoroja.

## Kokeile työnkulkua

1. Avaa **Työntekijät**, merkitse Anna Aalto poissaolevaksi ja hyväksy vahvistus. Hänen kaksi odottavaa vuoroaan vapautuvat; valmistunut vuoro säilyy.
2. Avaa **Työvuorot → Ratapihankadun toimisto → Etsi sijainen**. Saatavilla olevat työntekijät näkyvät työkuorman mukaisessa järjestyksessä.
3. Valitse Sara Niemi ja paina **Vahvista sijainen**. Vuoro vahvistuu ja avoimien vuorojen määrä päivittyy.
4. Lataa sivu uudelleen: muutokset säilyvät. **Palauta demo** palauttaa alkutilan vahvistuksen jälkeen.

**Poikkeustilanne:** merkitse kaikki saatavilla olevat työntekijät poissaoleviksi ja avaa avoimen vuoron sijaispaneeli. Sopivien ehdokkaiden puuttumisesta ilmoitetaan ja vuoro jää avoimeksi. Tallennusvirheestä varoitetaan; käyttö voi jatkua sivun muistissa.

Vuoroa painamalla avautuu tietokortti: aika, työntekijä, kuvitteellinen osoite, palvelu, pinta-ala ja työohje sekä työvoiman, tarvikkeiden ja laskutuksen arviot. Kustannukset ovat kuvitteellisia, alv 0 %.

## Tärkeimmät valinnat

- **React, TypeScript ja Vite:** kevyt selainkäyttöliittymä ja tyypitetty tietomalli.
- **Erilliset ajoitusfunktiot:** kelpoisuus ja työkuorman mukainen järjestys ovat testattavia ja selitettävissä. Vierekkäiset vuorot sallitaan.
- **Selaimen paikallinen tallennus:** demo toimii ilman palvelinta, kirjautumista tai ympäristömuuttujia. Tiedot ovat selain- ja osoitekohtaisia.
- **Suomenkielinen, pelkistetty käyttöliittymä:** päivän vuorot, työntekijät ja tarvittaessa avautuva sijaispaneeli.

Kaikki henkilöt ja kohteet ovat kuvitteellisia. Demo käyttää kiinteää esimerkkipäivää 4.12.2026. Siinä ei ole oikeita henkilötietoja, luottamuksellista aineistoa tai yhteyksiä yritysjärjestelmiin.

## Käynnistys

Node.js 22.19+ ja npm 10+. Aja repositorion juuressa:

```sh
npm ci
npm run dev
```

Sovellus on kansiossa `shift-manager/`; juuren asennus asentaa myös sen riippuvuudet.

## Testaus

```sh
npm test
npm run lint
npm run build
```

**58 testiä** (Vitest ja React Testing Library) kattavat ajoitussäännöt, poissaolot, sijaisvalinnan, vahvistusten peruuttamisen, tilastot, tallennuksen ja palautuksen sekä virhetilanteet. Toteutus tehtiin testeistä lähtien atomisin committein.

Testit, lint ja tuotantokooste on tarkistettu. Selaimessa kokeiltiin myös varaamista, sivun latauksen yli säilyviä muutoksia ja demon palautusta.

## Rajaukset ja jatkokehitys

Ydintyönkulku on toteutettu. Poissaolo koskee koko demoaineiston odottavia vuoroja; päivämäärävälejä ei valita. Ajoitussäännöt eivät huomioi matka-aikoja, yövuoroja, lepoaikoja, osaamisvaatimuksia tai työehtosopimuksia. Ei palkkalaskentaa, aikajanaa tai kannattavuuslaskuria.

Tuotantokäyttö vaatisi muun muassa kirjautumisen, palvelimen ja tietokannan sekä monen käyttäjän synkronoinnin. Julkaisun toimivuus tarkistetaan vielä Vercelissä.

## Julkaisu

Vercel: **Root Directory = repositorion juuri**, **Build Command = `npm run build`**, **Output Directory = `dist`**. Koontikomento ja tuloskansio ovat myös `vercel.json`-tiedostossa. Juuren tuotantokooste syntyy kansioon `dist/`.

[Tekniset lisätiedot: säännöt, tallennus, rakenne ja vaihtoehtoinen julkaisuhakemisto](shift-manager/README.md)
