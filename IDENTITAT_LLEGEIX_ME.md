# Logotip i icones del catàleg

Actualització de 27 de novembre de 2026, preparada sobre la versió actual del repositori (commit 7c3e0ec).

## Contingut

- El logotip SVG aportat, sense canviar-ne les formes, el color ni les proporcions, substitueix el símbol provisional de la capçalera. Apareix al costat del nom CRP Badalona a Inici, Caixa d’eines, Documentació i bibliografia, Autors i fonts, Sobre el projecte i l’antiga pàgina d’accés Comencem?. El logotip i el nom retornen a Inici.
- Sis icones vectorials creades per a aquest web, amb traç coherent i color turquesa: ull (observar); lupa amb pregunta (investigar); argument justificat (argumentar); diagrama de Venn amb intersecció destacada (comparar); dos observadors d’un mateix objecte (perspectives); perfil amb fletxa de revisió (reflexionar).
- Les icones s’acompanyen sempre del nom i la descripció de la finalitat. Són decoratives per als lectors de pantalla perquè el text adjacent ja identifica el botó.
- El filtratge i els materials del catàleg es mantenen. Els fitxers vectorials es troben a assets/icons; el logotip, a assets/crp-badalona-logo.svg.

## Instal·lació

1. Descomprimeix aquest ZIP.
2. Obre el repositori https://github.com/crp-badalona/pensament a la branca main, a la pantalla on veus index.html i les carpetes.
3. Prem Add file → Upload files i arrossega el contingut de dins de la carpeta descomprimida, inclosa la carpeta assets. No hi arrosseguis la carpeta exterior del ZIP.
4. Conserva les carpetes i fitxers existents. Substitueix els que tenen el mateix nom i afegeix els nous. No esborris res abans de pujar-los.
5. Prem Commit changes i espera que GitHub Pages acabi el desplegament.
6. Obre el web, recarrega amb Ctrl+Shift+R i comprova la capçalera en els cinc apartats. A Caixa d’eines comprova les sis icones i el filtratge d’una finalitat.

El paquet inclou només els fitxers modificats i nous. No cal tornar a pujar el paquet anterior, modificar el Sheets, publicar de nou el catàleg ni substituir els PDF.

## Validació

El logotip desat coincideix byte a byte amb l’SVG aportat. Les sis icones s’han renderitzat i revisat visualment. S’han comprovat els recursos de les capçaleres, la validesa dels SVG, la sintaxi JavaScript i el funcionament de les sis finalitats, la neteja dels filtres, l’obertura de fitxes i els exemples de la introducció. Les 16 comprovacions de publicació també passen.

La maquetació completa no s’ha revisat en un navegador en aquesta actualització. Els canvis encara no estan publicats: no hi ha una connexió amb permís d’escriptura al repositori.
