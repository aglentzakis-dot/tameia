/*
  Ταμεία — Ξεκλείδωμα με δαχτυλικό αποτύπωμα (1.9.110)
  © 2026 Ανδρέας Μ. Γλεντζάκης (Andreas M. Glentzakis). Με την επιφύλαξη παντός δικαιώματος. All rights reserved.

  Ασφάλεια:
  - Το δαχτυλικό δεν το βλέπει ποτέ η εφαρμογή· το κινητό απαντά μόνο «ναι, είναι ο κάτοχος» (WebAuthn, userVerification: required).
  - Κρυπτογράφηση συσκευής: το κλειδί των δεδομένων (DEK) κλειδώνεται ΞΑΝΑ με κλειδί που βγαίνει από το μυστικό PRF του
    κλειδιού πρόσβασης (WebAuthn PRF → HKDF-SHA256 → AES-GCM 256). Χωρίς το δαχτυλικό (ή τον κωδικό) δεν ανοίγει τίποτα.
    Αν η συσκευή ΔΕΝ υποστηρίζει PRF, το δαχτυλικό ΔΕΝ ενεργοποιείται για την κρυπτογράφηση — ποτέ «απλή πόρτα» με ανοιχτό κλειδί.
  - Κλείδωμα Προσωπικών/Εταιρείας (οθόνη ιδιωτικότητας με PIN): το δαχτυλικό είναι εναλλακτική του PIN, ίδιας ισχύος.
  - Ο κωδικός / το PIN δουλεύουν πάντα. Τίποτα δεν φεύγει από τη συσκευή.
*/
(function(){
  "use strict";
  const TR={
    "👆 Δαχτυλικό αποτύπωμα":{en:"👆 Fingerprint",bg:"👆 Пръстов отпечатък",de:"👆 Fingerabdruck",es:"👆 Huella dactilar",fr:"👆 Empreinte digitale",it:"👆 Impronta digitale",ro:"👆 Amprentă",sq:"👆 Gjurmë gishti"},
    "ξεκλείδωμα χωρίς να γράφεις κωδικό":{en:"unlock without typing a password",bg:"отключване без парола",de:"entsperren ohne Passwort",es:"desbloquear sin escribir contraseña",fr:"déverrouiller sans mot de passe",it:"sblocca senza digitare la password",ro:"deblocare fără parolă",sq:"zhbllokim pa fjalëkalim"},
    "ενεργό σε αυτή τη συσκευή":{en:"on for this device",bg:"включено на това устройство",de:"auf diesem Gerät aktiv",es:"activo en este dispositivo",fr:"actif sur cet appareil",it:"attivo su questo dispositivo",ro:"activ pe acest dispozitiv",sq:"aktiv në këtë pajisje"},
    "👆 Ξεκλείδωμα με δαχτυλικό":{en:"👆 Unlock with fingerprint",bg:"👆 Отключи с пръстов отпечатък",de:"👆 Mit Fingerabdruck entsperren",es:"👆 Desbloquear con huella",fr:"👆 Déverrouiller avec l'empreinte",it:"👆 Sblocca con l'impronta",ro:"👆 Deblochează cu amprenta",sq:"👆 Zhblloko me gjurmë"},
    "👆 Άνοιγμα με δαχτυλικό":{en:"👆 Open with fingerprint",bg:"👆 Отвори с пръстов отпечатък",de:"👆 Mit Fingerabdruck öffnen",es:"👆 Abrir con huella",fr:"👆 Ouvrir avec l'empreinte",it:"👆 Apri con l'impronta",ro:"👆 Deschide cu amprenta",sq:"👆 Hap me gjurmë"},
    "Αυτή η συσκευή δεν έχει δαχτυλικό ή κλείδωμα οθόνης που να μπορεί να χρησιμοποιήσει η εφαρμογή.":{en:"This device has no fingerprint or screen lock the app can use.",bg:"Това устройство няма отпечатък или заключване на екрана, което приложението да използва.",de:"Dieses Gerät hat keinen nutzbaren Fingerabdruck oder Bildschirmsperre.",es:"Este dispositivo no tiene huella ni bloqueo de pantalla que la app pueda usar.",fr:"Cet appareil n'a pas d'empreinte ni de verrouillage d'écran utilisable par l'app.",it:"Questo dispositivo non ha impronta o blocco schermo utilizzabili dall'app.",ro:"Acest dispozitiv nu are amprentă sau blocare ecran utilizabilă.",sq:"Kjo pajisje nuk ka gjurmë ose kyçje ekrani që aplikacioni mund të përdorë."},
    "Τι ανοίγει με το δαχτυλικό":{en:"What the fingerprint opens",bg:"Какво отключва отпечатъкът",de:"Was der Fingerabdruck öffnet",es:"Qué abre la huella",fr:"Ce que l'empreinte ouvre",it:"Cosa apre l'impronta",ro:"Ce deschide amprenta",sq:"Çfarë hap gjurma"},
    "Κρυπτογράφηση στη συσκευή":null,
    "Προσωπικά":null,"Εταιρεία":null,
    "ναι":{en:"yes",bg:"да",de:"ja",es:"sí",fr:"oui",it:"sì",ro:"da",sq:"po"},
    "όχι":{en:"no",bg:"не",de:"nein",es:"no",fr:"non",it:"no",ro:"nu",sq:"jo"},
    "δεν είναι ενεργό":{en:"not on",bg:"не е включено",de:"nicht aktiv",es:"no activo",fr:"inactif",it:"non attivo",ro:"inactiv",sq:"jo aktiv"},
    "δεν υποστηρίζεται σε αυτό το κινητό":{en:"not supported on this phone",bg:"не се поддържа на този телефон",de:"auf diesem Handy nicht unterstützt",es:"no compatible con este móvil",fr:"non pris en charge sur ce téléphone",it:"non supportato su questo telefono",ro:"nu este acceptat pe acest telefon",sq:"nuk mbështetet në këtë telefon"},
    "Ενεργοποίηση":null,
    "Ενεργοποίηση ξανά":{en:"Set up again",bg:"Настрой отново",de:"Neu einrichten",es:"Configurar de nuevo",fr:"Reconfigurer",it:"Configura di nuovo",ro:"Configurează din nou",sq:"Konfiguro përsëri"},
    "Απενεργοποίηση":null,
    "Πρώτα βάλε κλείδωμα: κρυπτογράφηση στη συσκευή ή κλείδωμα Προσωπικών / Εταιρείας. Μετά ενεργοποίησε εδώ το δαχτυλικό.":{en:"First set up a lock: device encryption or a Personal / Company lock. Then turn on the fingerprint here.",bg:"Първо настрой заключване: криптиране или заключване на Лични / Фирма. После включи отпечатъка тук.",de:"Richte zuerst eine Sperre ein: Geräteverschlüsselung oder Sperre für Privat / Firma. Dann hier den Fingerabdruck aktivieren.",es:"Primero configura un bloqueo: cifrado del dispositivo o bloqueo de Personal / Empresa. Luego activa aquí la huella.",fr:"Configure d'abord un verrou : chiffrement de l'appareil ou verrou Personnel / Entreprise. Puis active l'empreinte ici.",it:"Prima imposta un blocco: crittografia del dispositivo o blocco Personale / Azienda. Poi attiva qui l'impronta.",ro:"Mai întâi setează o blocare: criptarea dispozitivului sau blocarea Personal / Firmă. Apoi activează aici amprenta.",sq:"Së pari vendos një kyçje: enkriptim i pajisjes ose kyçje Personale / Kompani. Pastaj aktivizo gjurmën këtu."},
    "Ανοίγει με όποιο δαχτυλικό είναι καταχωρημένο στο κινητό, αλλά και με το PIN ή το μοτίβο οθόνης του κινητού. Αν κάποιος άλλος ξέρει το PIN του κινητού σου ή έχει βάλει δικό του δαχτυλικό, μην το ενεργοποιήσεις.":{en:"It opens with any fingerprint enrolled on the phone, and also with the phone's screen PIN or pattern. If someone else knows your phone PIN or has enrolled their own fingerprint, don't turn it on.",bg:"Отваря се с всеки отпечатък в телефона, както и с PIN/фигурата на екрана. Ако някой друг знае PIN-а ти или има свой отпечатък, не го включвай.",de:"Öffnet mit jedem auf dem Handy gespeicherten Fingerabdruck und auch mit der Bildschirm-PIN bzw. dem Muster. Kennt jemand anderes deine Handy-PIN oder hat einen eigenen Fingerabdruck gespeichert, aktiviere es nicht.",es:"Se abre con cualquier huella registrada en el móvil y también con el PIN o patrón de pantalla. Si otra persona sabe el PIN de tu móvil o ha registrado su huella, no lo actives.",fr:"S'ouvre avec toute empreinte enregistrée sur le téléphone, et aussi avec le code ou schéma d'écran. Si quelqu'un d'autre connaît ton code ou a enregistré son empreinte, ne l'active pas.",it:"Si apre con qualsiasi impronta registrata sul telefono e anche con il PIN o la sequenza dello schermo. Se qualcun altro conosce il PIN o ha registrato la sua impronta, non attivarlo.",ro:"Se deschide cu orice amprentă din telefon și cu PIN-ul sau modelul ecranului. Dacă altcineva îți știe PIN-ul sau și-a adăugat amprenta, nu-l activa.",sq:"Hapet me çdo gjurmë të regjistruar në telefon dhe me PIN-in ose modelin e ekranit. Nëse dikush tjetër e di PIN-in ose ka regjistruar gjurmën e tij, mos e aktivizo."},
    "Ο κωδικός σου δουλεύει πάντα. Το δαχτυλικό δεν το βλέπει ποτέ η εφαρμογή και δεν φεύγει από το κινητό. Ισχύει μόνο σε αυτή τη συσκευή.":{en:"Your password always works. The app never sees your fingerprint and it never leaves the phone. Works on this device only.",bg:"Паролата ти работи винаги. Приложението никога не вижда отпечатъка и той не напуска телефона. Важи само за това устройство.",de:"Dein Passwort funktioniert immer. Die App sieht den Fingerabdruck nie, er verlässt das Handy nicht. Gilt nur auf diesem Gerät.",es:"Tu contraseña siempre funciona. La app nunca ve tu huella y no sale del móvil. Solo en este dispositivo.",fr:"Ton mot de passe marche toujours. L'app ne voit jamais l'empreinte, elle ne quitte pas le téléphone. Valable sur cet appareil uniquement.",it:"La password funziona sempre. L'app non vede mai l'impronta, che non lascia il telefono. Vale solo su questo dispositivo.",ro:"Parola funcționează mereu. Aplicația nu vede niciodată amprenta, care nu părăsește telefonul. Doar pe acest dispozitiv.",sq:"Fjalëkalimi funksionon gjithmonë. Aplikacioni nuk e sheh kurrë gjurmën dhe ajo nuk largohet nga telefoni. Vetëm në këtë pajisje."},
    "Γράψε τον κωδικό κρυπτογράφησης (μία φορά, για να δεθεί με το δαχτυλικό):":{en:"Enter the encryption password (once, to link it to the fingerprint):",bg:"Въведи паролата за криптиране (веднъж, за да се свърже с отпечатъка):",de:"Verschlüsselungspasswort eingeben (einmal, zur Verknüpfung mit dem Fingerabdruck):",es:"Escribe la contraseña de cifrado (una vez, para vincularla a la huella):",fr:"Saisis le mot de passe de chiffrement (une fois, pour le lier à l'empreinte) :",it:"Inserisci la password di crittografia (una volta, per collegarla all'impronta):",ro:"Scrie parola de criptare (o dată, pentru a o lega de amprentă):",sq:"Shkruaj fjalëkalimin e enkriptimit (një herë, për ta lidhur me gjurmën):"},
    "Γράψε τον κωδικό του κλειδώματος «{b}»:":{en:"Enter the lock code for “{b}”:",bg:"Въведи кода за заключване на „{b}“:",de:"Code der Sperre „{b}“ eingeben:",es:"Escribe el código de bloqueo de «{b}»:",fr:"Saisis le code du verrou « {b} » :",it:"Inserisci il codice di blocco di «{b}»:",ro:"Scrie codul de blocare pentru „{b}”:",sq:"Shkruaj kodin e kyçjes për «{b}»:"},
    "Λάθος κωδικός.":null,
    "Συνέχεια":{en:"Continue",bg:"Продължи",de:"Weiter",es:"Continuar",fr:"Continuer",it:"Continua",ro:"Continuă",sq:"Vazhdo"},
    "Άκυρο":null,
    "Τώρα ακούμπησε το δάχτυλο στον αισθητήρα.":{en:"Now touch the sensor.",bg:"Сега докосни сензора.",de:"Jetzt den Sensor berühren.",es:"Ahora toca el sensor.",fr:"Touche maintenant le capteur.",it:"Ora tocca il sensore.",ro:"Acum atinge senzorul.",sq:"Tani prek sensorin."},
    "Το δαχτυλικό ενεργοποιήθηκε.":{en:"Fingerprint turned on.",bg:"Отпечатъкът е включен.",de:"Fingerabdruck aktiviert.",es:"Huella activada.",fr:"Empreinte activée.",it:"Impronta attivata.",ro:"Amprenta a fost activată.",sq:"Gjurma u aktivizua."},
    "Το δαχτυλικό απενεργοποιήθηκε.":{en:"Fingerprint turned off.",bg:"Отпечатъкът е изключен.",de:"Fingerabdruck deaktiviert.",es:"Huella desactivada.",fr:"Empreinte désactivée.",it:"Impronta disattivata.",ro:"Amprenta a fost dezactivată.",sq:"Gjurma u çaktivizua."},
    "Ακυρώθηκε.":{en:"Cancelled.",bg:"Отказано.",de:"Abgebrochen.",es:"Cancelado.",fr:"Annulé.",it:"Annullato.",ro:"Anulat.",sq:"U anulua."},
    "Το δαχτυλικό δεν ενεργοποιήθηκε.":{en:"Fingerprint was not turned on.",bg:"Отпечатъкът не беше включен.",de:"Fingerabdruck wurde nicht aktiviert.",es:"La huella no se activó.",fr:"L'empreinte n'a pas été activée.",it:"L'impronta non è stata attivata.",ro:"Amprenta nu a fost activată.",sq:"Gjurma nuk u aktivizua."},
    "Αυτό το κινητό δεν υποστηρίζει ασφαλές ξεκλείδωμα της κρυπτογράφησης με δαχτυλικό. Για την κρυπτογράφηση συνέχισε με τον κωδικό.":{en:"This phone doesn't support secure fingerprint unlock for encryption. Keep using your password for encryption.",bg:"Този телефон не поддържа сигурно отключване на криптирането с отпечатък. Използвай паролата.",de:"Dieses Handy unterstützt kein sicheres Entsperren der Verschlüsselung per Fingerabdruck. Nutze dafür weiter dein Passwort.",es:"Este móvil no admite el desbloqueo seguro del cifrado con huella. Sigue usando la contraseña.",fr:"Ce téléphone ne prend pas en charge le déverrouillage sécurisé du chiffrement par empreinte. Continue avec ton mot de passe.",it:"Questo telefono non supporta lo sblocco sicuro della crittografia con impronta. Continua con la password.",ro:"Acest telefon nu acceptă deblocarea sigură a criptării cu amprentă. Folosește în continuare parola.",sq:"Ky telefon nuk mbështet zhbllokimin e sigurt të enkriptimit me gjurmë. Vazhdo me fjalëkalimin."},
    "Το δαχτυλικό δεν ταιριάζει πια με τα στοιχεία (άλλαξε η κρυπτογράφηση). Άνοιξε με τον κωδικό και ενεργοποίησέ το ξανά.":{en:"The fingerprint no longer matches the data (encryption changed). Open with your password and set it up again.",bg:"Отпечатъкът вече не съвпада (криптирането е сменено). Отвори с паролата и го настрой отново.",de:"Der Fingerabdruck passt nicht mehr (Verschlüsselung geändert). Mit Passwort öffnen und neu einrichten.",es:"La huella ya no coincide (cambió el cifrado). Abre con la contraseña y configúrala de nuevo.",fr:"L'empreinte ne correspond plus (chiffrement modifié). Ouvre avec le mot de passe et reconfigure-la.",it:"L'impronta non corrisponde più (crittografia cambiata). Apri con la password e riconfigurala.",ro:"Amprenta nu mai corespunde (criptarea s-a schimbat). Deschide cu parola și configureaz-o din nou.",sq:"Gjurma nuk përputhet më (enkriptimi ndryshoi). Hap me fjalëkalimin dhe konfiguroje përsëri."},
    "Δεν άνοιξε με δαχτυλικό. Γράψε τον κωδικό.":{en:"Fingerprint didn't open it. Enter your password.",bg:"Не се отвори с отпечатък. Въведи паролата.",de:"Mit Fingerabdruck nicht geöffnet. Passwort eingeben.",es:"No se abrió con la huella. Escribe la contraseña.",fr:"Non ouvert par empreinte. Saisis le mot de passe.",it:"Non aperto con l'impronta. Inserisci la password.",ro:"Nu s-a deschis cu amprenta. Scrie parola.",sq:"Nuk u hap me gjurmë. Shkruaj fjalëkalimin."},
    "Ανοίγει μαζί η {x}.":null,
    "Το κλειδί πρόσβασης «Ταμεία» μπορεί να μείνει στον Διαχειριστή κωδικών της Google· αν θες, σβήσ' το από εκεί.":{en:"The “Ταμεία” passkey may remain in Google Password Manager; delete it there if you like.",bg:"Ключът за достъп „Ταμεία“ може да остане в Google Password Manager; изтрий го оттам, ако искаш.",de:"Der Passkey „Ταμεία“ kann im Google Passwortmanager bleiben; lösche ihn dort bei Bedarf.",es:"La llave de acceso «Ταμεία» puede quedar en el Gestor de contraseñas de Google; bórrala allí si quieres.",fr:"La clé d'accès « Ταμεία » peut rester dans le Gestionnaire de mots de passe Google ; supprime-la là-bas si tu veux.",it:"La passkey «Ταμεία» può restare in Gestore password di Google; eliminala lì se vuoi.",ro:"Cheia de acces „Ταμεία” poate rămâne în Managerul de parole Google; o poți șterge de acolo.",sq:"Çelësi i hyrjes «Ταμεία» mund të mbetet te Menaxheri i fjalëkalimeve i Google; fshije atje nëse do."},
    "Βήμα 2 από 2":{en:"Step 2 of 2",bg:"Стъпка 2 от 2",de:"Schritt 2 von 2",es:"Paso 2 de 2",fr:"Étape 2 sur 2",it:"Passo 2 di 2",ro:"Pasul 2 din 2",sq:"Hapi 2 nga 2"},
    "Ακούμπησε ξανά το δάχτυλο, για να δεθεί η κρυπτογράφηση με το δαχτυλικό.":{en:"Touch the sensor again to link the encryption to your fingerprint.",bg:"Докосни сензора отново, за да се свърже криптирането с отпечатъка.",de:"Berühre den Sensor erneut, um die Verschlüsselung mit dem Fingerabdruck zu verknüpfen.",es:"Toca el sensor de nuevo para vincular el cifrado con tu huella.",fr:"Touche à nouveau le capteur pour lier le chiffrement à ton empreinte.",it:"Tocca di nuovo il sensore per collegare la crittografia all'impronta.",ro:"Atinge din nou senzorul pentru a lega criptarea de amprentă.",sq:"Prek sensorin përsëri për të lidhur enkriptimin me gjurmën."},
    "👆 Ακούμπησε ξανά":{en:"👆 Touch again",bg:"👆 Докосни отново",de:"👆 Erneut berühren",es:"👆 Tocar de nuevo",fr:"👆 Toucher à nouveau",it:"👆 Tocca di nuovo",ro:"👆 Atinge din nou",sq:"👆 Prek përsëri"},
    "Εντάξει":{en:"OK",bg:"Добре",de:"OK",es:"Vale",fr:"OK",it:"OK",ro:"OK",sq:"Në rregull"},
    "✓ Το δαχτυλικό ενεργοποιήθηκε. Την επόμενη φορά που θα ανοίξεις την εφαρμογή, ακούμπησε το δάχτυλο.":{en:"✓ Fingerprint is on. Next time you open the app, just touch the sensor.",bg:"✓ Отпечатъкът е включен. Следващия път просто докосни сензора.",de:"✓ Fingerabdruck aktiv. Beim nächsten Öffnen einfach den Sensor berühren.",es:"✓ Huella activada. La próxima vez que abras la app, toca el sensor.",fr:"✓ Empreinte activée. La prochaine fois, touche simplement le capteur.",it:"✓ Impronta attivata. La prossima volta tocca semplicemente il sensore.",ro:"✓ Amprenta este activă. Data viitoare atinge doar senzorul.",sq:"✓ Gjurma u aktivizua. Herën tjetër thjesht prek sensorin."},
    "Το κινητό δέχτηκε το δαχτυλικό, αλλά η υπηρεσία που φύλαξε το κλειδί πρόσβασης (π.χ. Bitwarden ή άλλος διαχειριστής κωδικών) δεν έδωσε το μυστικό που χρειάζεται η κρυπτογράφηση. Γι' αυτό η κρυπτογράφηση μένει με κωδικό· τίποτα δεν χάθηκε.":{en:"The phone accepted the fingerprint, but the service that stored the passkey (e.g. Bitwarden or another password manager) did not provide the secret encryption needs. Encryption stays on password; nothing was lost.",bg:"Телефонът прие отпечатъка, но услугата, пазеща ключа за достъп (напр. Bitwarden или друг мениджър на пароли), не даде нужната тайна. Криптирането остава с парола; нищо не е загубено.",de:"Das Handy hat den Fingerabdruck akzeptiert, aber der Dienst, der den Passkey speichert (z. B. Bitwarden oder ein anderer Passwortmanager), lieferte das nötige Geheimnis nicht. Die Verschlüsselung bleibt beim Passwort; nichts ging verloren.",es:"El móvil aceptó la huella, pero el servicio que guardó la llave de acceso (p. ej. Bitwarden u otro gestor de contraseñas) no dio el secreto que necesita el cifrado. El cifrado sigue con contraseña; no se perdió nada.",fr:"Le téléphone a accepté l'empreinte, mais le service qui a gardé la clé d'accès (ex. Bitwarden ou un autre gestionnaire de mots de passe) n'a pas fourni le secret nécessaire. Le chiffrement reste par mot de passe ; rien n'est perdu.",it:"Il telefono ha accettato l'impronta, ma il servizio che ha salvato la passkey (es. Bitwarden o altro gestore di password) non ha fornito il segreto necessario. La crittografia resta con password; nulla è perso.",ro:"Telefonul a acceptat amprenta, dar serviciul care a salvat cheia de acces (ex. Bitwarden sau alt manager de parole) nu a oferit secretul necesar. Criptarea rămâne cu parolă; nu s-a pierdut nimic.",sq:"Telefoni e pranoi gjurmën, por shërbimi që ruajti çelësin e hyrjes (p.sh. Bitwarden ose një menaxher tjetër fjalëkalimesh) nuk dha sekretin që duhet. Enkriptimi mbetet me fjalëkalim; asgjë nuk humbi."},
    "Λύση: πάτα «Ενεργοποίηση ξανά» και, όταν σε ρωτήσει πού να φυλαχτεί το κλειδί πρόσβασης, διάλεξε «Samsung Pass» ή «Google», όχι Bitwarden.":{en:"Fix: tap “Set up again” and, when asked where to save the passkey, choose “Samsung Pass” or “Google”, not Bitwarden.",bg:"Решение: натисни „Настрой отново“ и когато те попита къде да се запази ключът, избери „Samsung Pass“ или „Google“, не Bitwarden.",de:"Lösung: „Neu einrichten“ tippen und beim Speicherort des Passkeys „Samsung Pass“ oder „Google“ wählen, nicht Bitwarden.",es:"Solución: toca «Configurar de nuevo» y, cuando pregunte dónde guardar la llave, elige «Samsung Pass» o «Google», no Bitwarden.",fr:"Solution : touche « Reconfigurer » et, quand on te demande où enregistrer la clé, choisis « Samsung Pass » ou « Google », pas Bitwarden.",it:"Soluzione: tocca «Configura di nuovo» e, quando chiede dove salvare la passkey, scegli «Samsung Pass» o «Google», non Bitwarden.",ro:"Soluție: apasă „Configurează din nou” și, când te întreabă unde să salveze cheia, alege „Samsung Pass” sau „Google”, nu Bitwarden.",sq:"Zgjidhje: prek «Konfiguro përsëri» dhe, kur të pyesë ku të ruhet çelësi, zgjidh «Samsung Pass» ose «Google», jo Bitwarden."},
    "Για Προσωπικά / Εταιρεία το δαχτυλικό ενεργοποιήθηκε κανονικά.":{en:"For Personal / Company the fingerprint is on.",bg:"За Лични / Фирма отпечатъкът е включен.",de:"Für Privat / Firma ist der Fingerabdruck aktiv.",es:"Para Personal / Empresa la huella está activa.",fr:"Pour Personnel / Entreprise, l'empreinte est active.",it:"Per Personale / Azienda l'impronta è attiva.",ro:"Pentru Personal / Firmă amprenta este activă.",sq:"Për Personale / Kompani gjurma është aktive."},
    "Κωδικός ελέγχου":{en:"Check code",bg:"Код за проверка",de:"Prüfcode",es:"Código de control",fr:"Code de contrôle",it:"Codice di controllo",ro:"Cod de verificare",sq:"Kodi i kontrollit"}
  };
  const tr=(k,p)=>{let s=k;try{if(typeof LANG!="undefined"&&LANG!=="el"){const x=TR[k];s=x?(x[LANG]||x.en):T(k)}else if(TR[k]===null)s=T(k)}catch{}if(p)for(const a in p)s=s.split("{"+a+"}").join(p[a]);return s};
  const E=v=>typeof esc=="function"?esc(v):String(v);
  const b64=u=>{let s="";new Uint8Array(u).forEach(c=>s+=String.fromCharCode(c));return btoa(s)};
  const ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const FPK=()=>(typeof KEY!="undefined"?KEY:"tameia")+"-dachtylo";
  const SEENK=()=>(typeof KEY!="undefined"?KEY:"tameia")+"-dachtylo-neo";
  const fpGet=()=>{try{const v=JSON.parse(localStorage.getItem(FPK())||"null");return v&&v.cid&&v.salt?v:null}catch{return null}};
  const fpSet=v=>{try{v?localStorage.setItem(FPK(),JSON.stringify(v)):localStorage.removeItem(FPK())}catch{}};
  const SENT="\u0000fp:"+b64(crypto.getRandomValues(new Uint8Array(12)));
  let FP_H=null;

  async function fpAvail(){try{return!!(window.PublicKeyCredential&&window.crypto&&crypto.subtle&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch{return!1}}
  async function prfKey(out,salt){const k=await crypto.subtle.importKey("raw",out,"HKDF",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt,info:new TextEncoder().encode("tameia-dachtylo-v1")},k,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}
  async function fpAssert(cfg,withPrf){
    const pk={challenge:crypto.getRandomValues(new Uint8Array(32)),rpId:location.hostname,allowCredentials:[{type:"public-key",id:ub64(cfg.cid),transports:["internal"]}],userVerification:"required",timeout:60000,hints:["client-device"]};
    if(withPrf)pk.extensions={prf:{eval:{first:ub64(cfg.salt)}}};
    const c=await navigator.credentials.get({publicKey:pk});
    if(!c||!c.response)throw new Error("none");
    const ad=new Uint8Array(c.response.authenticatorData);if(ad.length<33||!(ad[32]&4))throw new Error("uv"); /* απαιτείται επαλήθευση χρήστη */
    if(!withPrf)return{};
    const r=c.getClientExtensionResults&&c.getClientExtensionResults().prf,out=r&&r.results&&r.results.first;
    if(!out)throw new Error("noprf");
    return{out};
  }
  async function rawDek(pw){const e=kryfoStored();if(!e)return null;try{const k=await kryKek(pw,kryB64d(e.kdf.s),+e.kdf.it||kryIt());return new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:kryB64d(e.wk.iv)},k,kryB64d(e.wk.d)))}catch{return null}}
  const locksOn=()=>{const L=[];try{[["personal","Προσωπικά"],["company","Εταιρεία"]].forEach(([b,n])=>{const l=lockOf(b);l&&l.on&&pinHas(l)&&L.push([b,n])})}catch{}return L};

  /* μικρό παράθυρο με κρυφό πεδίο (όχι prompt, για να μη φαίνεται ο κωδικός) */
  function askSecret(title,label){return new Promise(res=>{
    const w=document.createElement("div");
    w.style.cssText="position:fixed;inset:0;z-index:2147483000;background:rgba(10,20,30,.55);display:flex;align-items:center;justify-content:center;padding:16px";
    w.innerHTML=`<div style="background:var(--card,#fff);color:var(--ink,#1B2E45);border-radius:18px;max-width:380px;width:100%;padding:18px;box-shadow:0 12px 34px rgba(0,0,0,.35)">
      <div style="font-weight:800;font-size:17px;margin-bottom:6px">${E(title)}</div><div class="note" style="margin:0 0 10px">${E(label)}</div>
      <input type="password" id="fpSec" autocomplete="current-password" style="width:100%;box-sizing:border-box;font-size:18px;padding:12px;text-align:center">
      <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin-top:12px"><button type="button" class="btn ghost" data-fpa="no">${E(tr("Άκυρο"))}</button><button type="button" class="btn amber" data-fpa="ok">${E(tr("Συνέχεια"))}</button></div></div>`;
    document.body.appendChild(w);const i=w.querySelector("#fpSec");setTimeout(()=>i.focus(),60);
    const done=v=>{w.remove();res(v)};
    w.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("[data-fpa]");if(b)done(b.dataset.fpa==="ok"&&i.value?i.value:null)});
    i.addEventListener("keydown",ev=>{ev.key==="Enter"&&done(i.value||null)});
  })}


  /* μήνυμα που μένει μέχρι να πατήσεις «Εντάξει» */
  function infoBox(title,html){return new Promise(res=>{
    const w=document.createElement("div");
    w.style.cssText="position:fixed;inset:0;z-index:2147483000;background:rgba(10,20,30,.55);display:flex;align-items:center;justify-content:center;padding:16px";
    w.innerHTML=`<div style="background:var(--card,#fff);color:var(--ink,#1B2E45);border-radius:18px;max-width:400px;width:100%;max-height:88vh;overflow:auto;padding:18px;box-shadow:0 12px 34px rgba(0,0,0,.35);font-size:15px;line-height:1.45">
      <div style="font-weight:800;font-size:17px;margin-bottom:8px">${E(title)}</div>${html}
      <button type="button" class="btn amber" data-fpa="ok" style="width:100%;margin-top:14px">${E(tr("Εντάξει"))}</button></div>`;
    document.body.appendChild(w);w.querySelector("[data-fpa]").onclick=()=>{w.remove();res()};
  })}
  /* βήμα με κουμπί: η κλήση γίνεται ΜΕΣΑ στο πάτημα (φρέσκια ενέργεια χρήστη) */
  function stepBox(title,text,btn,action){return new Promise(res=>{
    const w=document.createElement("div");
    w.style.cssText="position:fixed;inset:0;z-index:2147483000;background:rgba(10,20,30,.55);display:flex;align-items:center;justify-content:center;padding:16px";
    w.innerHTML=`<div style="background:var(--card,#fff);color:var(--ink,#1B2E45);border-radius:18px;max-width:380px;width:100%;padding:18px;box-shadow:0 12px 34px rgba(0,0,0,.35);text-align:center">
      <div style="font-size:40px">👆</div><div style="font-weight:800;font-size:17px;margin:4px 0 6px">${E(title)}</div><div class="note" style="margin:0 0 12px">${E(text)}</div>
      <button type="button" class="btn amber" data-fpa="go" style="width:100%">${E(btn)}</button>
      <button type="button" class="btn ghost" data-fpa="no" style="width:100%;margin-top:8px">${E(tr("Άκυρο"))}</button></div>`;
    document.body.appendChild(w);
    w.querySelector('[data-fpa="go"]').onclick=()=>{w.remove();let pr;try{pr=action()}catch(e){pr=Promise.reject(e)}pr.then(r=>res({r}),e=>res({e}))};
    w.querySelector('[data-fpa="no"]').onclick=()=>{w.remove();res(null)};
  })}
  async function fpEnable(after){
    if(!await fpAvail()){toast(tr("Αυτή η συσκευή δεν έχει δαχτυλικό ή κλείδωμα οθόνης που να μπορεί να χρησιμοποιήσει η εφαρμογή."));return}
    const enc=typeof kryfoActive=="function"&&kryfoActive(),books=locksOn();
    if(!enc&&!books.length){toast(tr("Πρώτα βάλε κλείδωμα: κρυπτογράφηση στη συσκευή ή κλείδωμα Προσωπικών / Εταιρείας. Μετά ενεργοποίησε εδώ το δαχτυλικό."));return}
    let raw=null;const ok={};
    try{
      if(enc){
        const pw=await askSecret(tr("👆 Δαχτυλικό αποτύπωμα"),tr("Γράψε τον κωδικό κρυπτογράφησης (μία φορά, για να δεθεί με το δαχτυλικό):"));
        if(pw==null){toast(tr("Ακυρώθηκε."));return}
        raw=await rawDek(pw);if(!raw){toast(tr("Λάθος κωδικός."));return}
      }
      for(const[b,n]of books){
        const pin=await askSecret(tr("👆 Δαχτυλικό αποτύπωμα"),tr("Γράψε τον κωδικό του κλειδώματος «{b}»:",{b:T(n)}));
        if(pin==null){toast(tr("Ακυρώθηκε."));return}
        if(!await pinCheck(lockOf(b),pin)){toast(tr("Λάθος κωδικός."));return}
        ok[b]=!0;
      }
      toast(tr("Τώρα ακούμπησε το δάχτυλο στον αισθητήρα."));
      const salt=crypto.getRandomValues(new Uint8Array(32));
      const cred=await navigator.credentials.create({publicKey:{
        rp:{name:"Ταμεία",id:location.hostname},
        user:{id:crypto.getRandomValues(new Uint8Array(16)),name:"Ταμεία",displayName:"Ταμεία"},
        challenge:crypto.getRandomValues(new Uint8Array(32)),
        pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],
        authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"preferred"},
        attestation:"none",timeout:60000,hints:["client-device"],extensions:{prf:{eval:{first:salt}}}}});
      if(!cred)throw new Error("none");
      const cfg={v:1,cid:b64(cred.rawId),salt:b64(salt),at:Date.now(),books:ok};
      let prfNo=!1,why="";
      if(enc){
        const ext=(cred.getClientExtensionResults&&cred.getClientExtensionResults().prf)||{};
        let out=ext.results&&ext.results.first;
        why=ext.enabled===!1?"c0":ext.enabled?"c1":"c-";
        /* Πολλές υπηρεσίες (π.χ. Samsung Pass) δίνουν το μυστικό μόνο στο ΕΠΟΜΕΝΟ άγγιγμα — το ζητάμε με δικό του κουμπί */
        for(let t=0;!out&&t<3;t++){
          const r=await stepBox(tr("Βήμα 2 από 2"),tr("Ακούμπησε ξανά το δάχτυλο, για να δεθεί η κρυπτογράφηση με το δαχτυλικό."),tr("👆 Ακούμπησε ξανά"),()=>fpAssert(cfg,!0));
          if(!r){why+="|x";break}
          if(r.r&&r.r.out){out=r.r.out;break}
          const en=r.e&&(r.e.name&&r.e.name!=="Error"?r.e.name:r.e.message)||"?";why+="|g:"+en;
          if(en==="noprf")break;
        }
        if(out){
          const k=await prfKey(out,salt),iv=crypto.getRandomValues(new Uint8Array(12));
          cfg.wk2={iv:b64(iv),d:b64(await crypto.subtle.encrypt({name:"AES-GCM",iv},k,raw))};
        }else prfNo=!0;
      }
      if(!prfNo||books.length)fpSet(cfg);
      if(prfNo){
        await infoBox(tr("👆 Δαχτυλικό αποτύπωμα"),`<p style="margin:0 0 8px">⚠ ${E(tr("Το κινητό δέχτηκε το δαχτυλικό, αλλά η υπηρεσία που φύλαξε το κλειδί πρόσβασης (π.χ. Bitwarden ή άλλος διαχειριστής κωδικών) δεν έδωσε το μυστικό που χρειάζεται η κρυπτογράφηση. Γι' αυτό η κρυπτογράφηση μένει με κωδικό· τίποτα δεν χάθηκε."))}</p>
          <p style="margin:0 0 8px"><b>${E(tr("Λύση: πάτα «Ενεργοποίηση ξανά» και, όταν σε ρωτήσει πού να φυλαχτεί το κλειδί πρόσβασης, διάλεξε «Samsung Pass» ή «Google», όχι Bitwarden."))}</b></p>
          ${books.length?`<p style="margin:0 0 8px">✓ ${E(tr("Για Προσωπικά / Εταιρεία το δαχτυλικό ενεργοποιήθηκε κανονικά."))}</p>`:""}
          <p class="note" style="margin:0">${E(tr("Κωδικός ελέγχου"))}: ${E(why)}</p>`);
        return;
      }
      await infoBox(tr("👆 Δαχτυλικό αποτύπωμα"),`<p style="margin:0">${E(tr("✓ Το δαχτυλικό ενεργοποιήθηκε. Την επόμενη φορά που θα ανοίξεις την εφαρμογή, ακούμπησε το δάχτυλο."))}</p>`);
    }catch(e){if(e&&e.name==="NotAllowedError")toast(tr("Ακυρώθηκε."));else await infoBox(tr("👆 Δαχτυλικό αποτύπωμα"),`<p style="margin:0">${E(tr("Το δαχτυλικό δεν ενεργοποιήθηκε."))}</p><p class="note" style="margin:6px 0 0">${E(tr("Κωδικός ελέγχου"))}: ${E((e&&(e.name+" "+(e.message||"")))||"?")}</p>`)}
    finally{raw&&raw.fill(0);after&&after()}
  }
  function fpDisable(after){
    const c=fpGet();fpSet(null);
    try{c&&PublicKeyCredential.signalUnknownCredential&&PublicKeyCredential.signalUnknownCredential({rpId:location.hostname,credentialId:c.cid.replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")})}catch{}
    toast(tr("Το δαχτυλικό απενεργοποιήθηκε."));after&&after();
  }

  /* ρυθμίσεις */
  async function fpSheet(back){
    try{localStorage.setItem(SEENK(),"1")}catch{}gearDot();
    const av=await fpAvail(),c=fpGet(),enc=typeof kryfoActive=="function"&&kryfoActive(),books=locksOn();
    const st=(on,sup)=>on?`<b style="color:var(--green)">✓ ${E(tr("ναι"))}</b>`:sup===!1?`<span style="color:var(--muted)">${E(tr("δεν υποστηρίζεται σε αυτό το κινητό"))}</span>`:`<span style="color:var(--muted)">${E(tr("όχι"))}</span>`;
    const rows=[];
    if(enc)rows.push(["🔐 "+T("Κρυπτογράφηση στη συσκευή"),st(!!(c&&c.wk2),c&&!c.wk2?!1:void 0)]);
    books.forEach(([b,n])=>rows.push(["🔒 "+T(n),st(!!(c&&c.books&&c.books[b]))]));
    const body=!av?`<p class="note" style="margin-top:0">${E(tr("Αυτή η συσκευή δεν έχει δαχτυλικό ή κλείδωμα οθόνης που να μπορεί να χρησιμοποιήσει η εφαρμογή."))}</p>`
      :`${!enc&&!books.length?`<p class="note" style="margin-top:0">${E(tr("Πρώτα βάλε κλείδωμα: κρυπτογράφηση στη συσκευή ή κλείδωμα Προσωπικών / Εταιρείας. Μετά ενεργοποίησε εδώ το δαχτυλικό."))}</p>`
        :`<h3 class="sub" style="margin-top:0">${E(tr("Τι ανοίγει με το δαχτυλικό"))}</h3>${rows.map(([a,b])=>`<div class="kv"><span>${E(a)}</span>${b}</div>`).join("")}
        <button type="button" class="btn amber" id="fpOn" style="width:100%;margin-top:12px">👆 ${E(c?tr("Ενεργοποίηση ξανά"):T("Ενεργοποίηση"))}</button>
        ${c?`<button type="button" class="btn ghost" id="fpOff" style="width:100%;margin-top:8px;border:1.5px solid var(--line)">${E(T("Απενεργοποίηση"))}</button>`:""}`}
      <div style="margin-top:14px;padding:10px 12px;border:2px solid #E7B416;border-radius:12px;background:rgba(245,190,40,.10);font-size:14px;line-height:1.45">⚠ ${E(tr("Ανοίγει με όποιο δαχτυλικό είναι καταχωρημένο στο κινητό, αλλά και με το PIN ή το μοτίβο οθόνης του κινητού. Αν κάποιος άλλος ξέρει το PIN του κινητού σου ή έχει βάλει δικό του δαχτυλικό, μην το ενεργοποιήσεις."))}</div>
      <p class="note">${E(tr("Ο κωδικός σου δουλεύει πάντα. Το δαχτυλικό δεν το βλέπει ποτέ η εφαρμογή και δεν φεύγει από το κινητό. Ισχύει μόνο σε αυτή τη συσκευή."))}</p>`;
    openSheet({title:tr("👆 Δαχτυλικό αποτύπωμα"),cancelLabel:T("Πίσω"),onCancel:back||(()=>settingsSheet()),body});
    const again=()=>fpSheet(back);
    const on=document.getElementById("fpOn");on&&(on.onclick=()=>fpEnable(again));
    const off=document.getElementById("fpOff");off&&(off.onclick=()=>{fpDisable(again);setTimeout(()=>toast(tr("Το κλειδί πρόσβασης «Ταμεία» μπορεί να μείνει στον Διαχειριστή κωδικών της Google· αν θες, σβήσ' το από εκεί.")),2600)});
  }
  window.fpSheet=fpSheet;

  /* κίτρινη τελεία για τη νέα ρύθμιση — σβήνει μόλις ανοίξει */
  const isSeen=()=>{try{return localStorage.getItem(SEENK())==="1"}catch{return!0}};
  function gearDot(){try{const g=document.getElementById("gearBtn");if(!g)return;if(!isSeen()){if(!g.querySelector(".newdot")){const d=document.createElement("span");d.className="newdot";g.appendChild(d)}if(!g.classList.contains("hasnew")){g.classList.add("hasnew");g.dataset.fpdot="1"}}else if(g.dataset.fpdot){g.classList.remove("hasnew");delete g.dataset.fpdot}}catch{}}

  /* ξεκλείδωμα κρυπτογράφησης */
  function wrapOpenKey(){if(typeof kryOpenKey!="function"||kryOpenKey.__fp)return;const o=kryOpenKey;kryOpenKey=async function(pw){if(pw===SENT){const h=FP_H;FP_H=null;return h}return o.apply(this,arguments)};kryOpenKey.__fp=1}
  async function fpKry(manual){
    const cfg=fpGet(),e=typeof kryfoStored=="function"&&kryfoStored(),msg=document.getElementById("kryMsg");
    if(!cfg||!cfg.wk2||!e)return;
    let out;
    try{out=(await fpAssert(cfg,!0)).out}catch(err){if(manual&&msg&&!(err&&err.name==="NotAllowedError"))msg.textContent=tr("Δεν άνοιξε με δαχτυλικό. Γράψε τον κωδικό.");return}
    let raw;
    try{const k=await prfKey(out,ub64(cfg.salt));raw=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:ub64(cfg.wk2.iv)},k,ub64(cfg.wk2.d)))}
    catch{delete cfg.wk2;fpSet(Object.keys(cfg.books||{}).length?cfg:null);document.querySelectorAll(".fpKryBtn").forEach(b=>b.remove());msg&&(msg.textContent=tr("Το δαχτυλικό δεν ταιριάζει πια με τα στοιχεία (άλλαξε η κρυπτογράφηση). Άνοιξε με τον κωδικό και ενεργοποίησέ το ξανά."));return}
    try{
      const dek=await crypto.subtle.importKey("raw",raw,{name:"AES-GCM"},!1,["encrypt","decrypt"]);
      FP_H={dek,s:e.kdf.s,it:+e.kdf.it||kryIt(),wk:e.wk};
    }finally{raw.fill(0)}
    wrapOpenKey();
    const p=document.getElementById("kryP"),g=document.getElementById("kryGo");
    if(p&&g){p.value=SENT;g.click();setTimeout(()=>{if(p.value===SENT)p.value=""},50)}
  }
  let kryAuto=!1;
  function decorateKry(){
    const g=document.getElementById("kryGo");if(!g||g.dataset.fp)return;g.dataset.fp="1";
    const c=fpGet();if(!c||!c.wk2)return;
    const b=document.createElement("button");b.type="button";b.className="btn ghost wide fpKryBtn";b.style.cssText="width:100%;margin-top:10px;border:1.5px solid var(--line);font-size:17px";
    b.textContent=tr("👆 Ξεκλείδωμα με δαχτυλικό");b.onclick=()=>fpKry(!0);g.parentNode.insertBefore(b,g.nextSibling);
    if(!kryAuto){kryAuto=!0;setTimeout(()=>fpKry(!1),350)}
  }

  /* ξεκλείδωμα Προσωπικών / Εταιρείας */
  const bookAuto={};
  function decorateBook(){
    const g=document.getElementById("lock_go");if(!g||g.dataset.fp)return;g.dataset.fp="1";
    let b0="personal";try{b0=moneyBook==="company"?"company":"personal"}catch{}
    const c=fpGet();if(!c||!c.books||!c.books[b0])return;
    const go=async manual=>{try{await fpAssert(c,!1)}catch(err){manual&&!(err&&err.name==="NotAllowedError")&&toast(tr("Δεν άνοιξε με δαχτυλικό. Γράψε τον κωδικό."));return}
      try{pinWaitSet(b0,null)}catch{}
      if(b0==="company")coUnlocked=!0;else pUnlocked=!0;
      render()};
    const b=document.createElement("button");b.type="button";b.className="btn ghost wide";b.style.cssText="max-width:280px;width:100%;margin-top:10px;border:1.5px solid var(--line)";
    b.textContent=tr("👆 Άνοιγμα με δαχτυλικό");b.onclick=()=>go(!0);g.parentNode.insertBefore(b,g.nextSibling);
    if(!bookAuto[b0]){bookAuto[b0]=1;setTimeout(()=>go(!1),300)}
  }

  /* παρακολούθηση οθονών κλειδώματος (εμφανίζονται και πριν φορτωθεί όλη η σελίδα) */
  try{new MutationObserver(()=>{decorateKry();decorateBook();gearDot()}).observe(document.documentElement,{childList:!0,subtree:!0})}catch{}

  /* είσοδοι στις ρυθμίσεις */
  function install(){
    wrapOpenKey();
    if(typeof settingsSheet=="function"&&!settingsSheet.__fp){
      const o=settingsSheet;
      settingsSheet=function(){const r=o.apply(this,arguments);try{
        const bk=document.querySelector('#shBody [data-act="backup"]');
        if(bk&&typeof setRow=="function"){
          const c=fpGet(),w=document.createElement("div");
          w.innerHTML=setRow("__fp","👆",tr("👆 Δαχτυλικό αποτύπωμα").replace(/^👆\s*/,""),c?tr("ενεργό σε αυτή τη συσκευή"):tr("ξεκλείδωμα χωρίς να γράφεις κωδικό"));
          const row=w.firstElementChild;if(row){row.removeAttribute("data-act");row.dataset.fpopen="1";row.style.cursor="pointer";
            if(!isSeen()){const d=document.createElement("span");d.className="newdot";row.appendChild(d)}
            bk.parentNode.insertBefore(row,bk.nextSibling)}
        }}catch{}return r};
      settingsSheet.__fp=1;
    }
    if(typeof kryfoSheet=="function"&&!kryfoSheet.__fp){
      const o=kryfoSheet;
      kryfoSheet=function(e){const r=o.apply(this,arguments);try{if(kryfoActive()){const b=document.getElementById("shBody"),d=document.createElement("button");d.type="button";d.className="btn ghost";d.dataset.fpopen="k";d.style.cssText="width:100%;margin:12px 0 0;border:1.5px solid var(--line)";d.textContent=tr("👆 Δαχτυλικό αποτύπωμα")+(fpGet()&&fpGet().wk2?" · ✓":"")+" ›";b&&b.appendChild(d)}}catch{}return r};
      kryfoSheet.__fp=1;
    }
    /* η κρυπτογράφηση άλλαξε κλειδί → το δαχτυλικό της δεν ισχύει πια */
    const inval=()=>{const c=fpGet();if(c&&c.wk2){delete c.wk2;fpSet(Object.keys(c.books||{}).length?c:null)}};
    if(typeof kryfoEnable=="function"&&!kryfoEnable.__fp){const o=kryfoEnable;kryfoEnable=async function(){const r=await o.apply(this,arguments);inval();return r};kryfoEnable.__fp=1}
    if(typeof kryfoDisable=="function"&&!kryfoDisable.__fp){const o=kryfoDisable;kryfoDisable=async function(){const r=await o.apply(this,arguments);inval();return r};kryfoDisable.__fp=1}
    gearDot();
  }
  document.addEventListener("click",ev=>{const x=ev.target.closest&&ev.target.closest("[data-fpopen]");if(!x)return;ev.preventDefault();ev.stopPropagation();const k=x.dataset.fpopen==="k";fpSheet(k?()=>kryfoSheet():()=>settingsSheet())},!0);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install);else install();
})();
