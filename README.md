# Vuoro

Siivouspalveluiden työnjohdon minidemo. Poissaolojen kirjaus, sopivien sijaisten ehdottaminen ja vuorojen vahvistaminen.

React · TypeScript · Vite · Vitest

## Kehitys

Node.js 22.19+ ja npm 10+. Aja repositorion juuressa:

```sh
npm ci
npm run dev
npm test
npm run lint
npm run build
```

Sovellus: `shift-manager/` · Tuotantokooste: `shift-manager/dist/` · 49 testiä.

## Demo

Merkitse työntekijä poissaolevaksi ja valitse vapautuneelle vuorolle sijainen. Ehdokkaat järjestetään saatavuuden ja työkuorman perusteella, ilman päällekkäisiä vuoroja.

Muutokset tallentuvat selaimeen. **Palauta demo** palauttaa alkutilan vahvistuksen jälkeen.

Kaikki tiedot ovat kuvitteellisia. Ei taustapalvelinta tai käyttäjätunnuksia. Ajoitussäännöt eivät huomioi matka- tai lepoaikoja.
