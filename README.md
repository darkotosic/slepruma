# Šlep Služba Ruma

Statički sajt za `slepsluzbaruma.com`. HTML, CSS, JavaScript i slike nalaze se u `dist/`.

## Cloudflare Pages

Povežite repozitorijum `darkotosic/slepruma` u **Workers & Pages → Create application → Pages → Connect to Git**.

| Podešavanje | Vrednost |
| --- | --- |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `exit 0` |
| Build output directory | `dist` |
| Root directory | podrazumevani koren repozitorijuma |

Nakon prvog deploya proverite `pages.dev` adresu, kontakt i preusmerenja. `_headers` postavlja `noindex` na Pages adrese. `_redirects` preusmerava stare PHP URL-ove na njihove odgovarajuće stranice. Canonical, strukturirani podaci i sitemap koriste `https://slepsluzbaruma.com`.

Za glavni domen dodajte zonu u isti Cloudflare nalog. Uporedite Cloudflare DNS zapise sa zapisima kod trenutnog provajdera pre promene nameservera. Kad se zona aktivira, dodajte `slepsluzbaruma.com` u **Pages → Custom domains**. Ako se i `www` seli, konfigurišite trajno preusmerenje na glavni domen koje čuva putanju i query parametre.

Proverite SSL, status početne i podstranica, stara preusmerenja, zadržavanje Ads parametara, 404 i sitemap. Zadržite prethodni hosting do provere novog javnog izdanja.

## Kontakt i podaci

Obrazac sastavlja poruku u pregledaču, bez upisa na server. Sastavljeni tekst i lokacija prosleđuju se WhatsApp-u tek kada korisnik izabere da otvori aplikaciju. Google Tag Manager se učitava na glavnom domenu samo uz izbor posetioca. Događaji koje sajt prosleđuje označavaju kontakt kanal i putanju stranice.

Provera sintakse

```sh
node --check dist/script.js
node --check dist/tracking.js
```
