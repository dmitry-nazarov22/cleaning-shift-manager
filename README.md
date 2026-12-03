# Vuoro

Siivouspalveluiden työnjohdon minidemo: poissaolot, sopivien sijaisten ehdottaminen ja vuorojen vahvistaminen.

**React · TypeScript · Vite · Vitest**

Suomenkielinen käyttöliittymä · Englanninkielinen lähdekoodi ja commitit

## Käynnistys

Node.js 22.19+ ja npm 10+. Aja repositorion juuressa:

```sh
npm ci
npm run dev
```

| Komento | Tarkoitus |
| --- | --- |
| `npm test` | Kaikki 49 testiä |
| `npm run lint` | ESLint |
| `npm run build` | Tuotantokooste |

Sovellus on kansiossa `shift-manager/`. Juurikansion asennus asentaa myös sen riippuvuudet. Tuotantokooste: `shift-manager/dist/`.

## Demo

Merkitse työntekijä poissaolevaksi, valitse vapautuneelle vuorolle sopiva sijainen ja vahvista varaus. Valmistuneet vuorot säilyvät. Ehdokkaat järjestetään työkuorman mukaan; poissaolevat ja päällekkäiset varaukset suljetaan pois.

Muutokset säilyvät selaimessa sivun latauksen yli. **Palauta demo** palauttaa alkutilan vahvistuksen jälkeen. Tallennusvirheestä varoitetaan ja käyttö jatkuu muistissa.

**Tarkistettu 3.12.2026:** kaikki 49 testiä, tuotantokooste ja lint hyväksytty. Kaikki testit ovat aktiivisia.

Kaikki tiedot ovat kuvitteellisia. Ei kirjautumista, taustapalvelinta tai monen käyttäjän synkronointia. Ajoitussäännöt eivät huomioi esimerkiksi matka- tai lepoaikoja.

[Käyttöesimerkki, säännöt, rakenne ja julkaisu →](shift-manager/README.md)
