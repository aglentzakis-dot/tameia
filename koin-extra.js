/*
  Ταμεία — Κοινόχρηστα: πρόσθετα εργαλεία διαχειριστή (1.9.115)
  © 2026 Ανδρέας Μ. Γλεντζάκης (Andreas M. Glentzakis). Με την επιφύλαξη παντός δικαιώματος. All rights reserved.
  📑 Απολογισμός γενικής συνέλευσης · ⏰ Λήξεις πολυκατοικίας · 🚪 Αποχώρηση ενοίκου / βεβαίωση εξόφλησης
  🗳 Ψηφοφορίες · 🛠 Αιτήματα και βλάβες · 📎 Παραστατικά στην αποστολή · 📄 PDF ιστορικού
  Όλα μένουν στη συσκευή (μέσα στα στοιχεία της πολυκατοικίας → μπαίνουν και στα αντίγραφα ασφαλείας).
*/
(function(){
  "use strict";
  const L8=(en,bg,de,es,fr,it,ro,sq)=>({en,bg,de,es,fr,it,ro,sq});
  const TR={
    "📑 Απολογισμός":L8("📑 Annual report","📑 Отчет","📑 Jahresbericht","📑 Balance anual","📑 Bilan annuel","📑 Rendiconto","📑 Raport anual","📑 Raporti vjetor"),
    "⏰ Λήξεις":L8("⏰ Deadlines","⏰ Срокове","⏰ Fristen","⏰ Vencimientos","⏰ Échéances","⏰ Scadenze","⏰ Termene","⏰ Afatet"),
    "🗳 Ψηφοφορίες":L8("🗳 Votes","🗳 Гласувания","🗳 Abstimmungen","🗳 Votaciones","🗳 Votes","🗳 Votazioni","🗳 Voturi","🗳 Votime"),
    "🛠 Αιτήματα":L8("🛠 Requests","🛠 Заявки","🛠 Anliegen","🛠 Incidencias","🛠 Demandes","🛠 Richieste","🛠 Solicitări","🛠 Kërkesa"),
    "Απολογισμός γενικής συνέλευσης":L8("General assembly report","Отчет за общото събрание","Bericht für die Eigentümerversammlung","Informe para la junta general","Bilan pour l'assemblée générale","Rendiconto per l'assemblea","Raport pentru adunarea generală","Raport për asamblenë"),
    "ΑΠΟΛΟΓΙΣΜΟΣ {y}":L8("ANNUAL REPORT {y}","ОТЧЕТ {y}","JAHRESBERICHT {y}","BALANCE {y}","BILAN {y}","RENDICONTO {y}","RAPORT {y}","RAPORTI {y}"),
    "Έσοδα":null,"Έξοδα":null,"Σύνολο":null,
    "Αποτέλεσμα χρονιάς":L8("Result of the year","Резултат за годината","Jahresergebnis","Resultado del año","Résultat de l'année","Risultato dell'anno","Rezultatul anului","Rezultati i vitit"),
    "Πέρσι":L8("Last year","Миналата година","Vorjahr","Año anterior","Année précédente","Anno precedente","Anul trecut","Vitin e kaluar"),
    "Φέτος":L8("This year","Тази година","Dieses Jahr","Este año","Cette année","Quest'anno","Anul acesta","Këtë vit"),
    "Διαφορά":L8("Change","Разлика","Differenz","Diferencia","Écart","Differenza","Diferență","Ndryshimi"),
    "Έξοδα ανά κατηγορία":L8("Expenses by category","Разходи по категория","Ausgaben nach Kategorie","Gastos por categoría","Dépenses par catégorie","Spese per categoria","Cheltuieli pe categorii","Shpenzime sipas kategorisë"),
    "Έσοδα ανά κατηγορία":L8("Income by category","Приходи по категория","Einnahmen nach Kategorie","Ingresos por categoría","Recettes par catégorie","Entrate per categoria","Venituri pe categorii","Të ardhura sipas kategorisë"),
    "Χρεώσεις κοινοχρήστων ανά μήνα":L8("Charges per month","Такси по месеци","Umlagen pro Monat","Cargos por mes","Charges par mois","Addebiti per mese","Taxe pe lună","Tarifat për muaj"),
    "Χρεώθηκαν":null,"Εισπράχθηκαν":L8("Collected","Събрани","Eingenommen","Cobrado","Encaissé","Incassato","Încasat","Arkëtuar"),
    "Οφειλές σήμερα":L8("Debts today","Задължения днес","Offene Beträge heute","Deudas hoy","Impayés aujourd'hui","Debiti oggi","Datorii azi","Detyrime sot"),
    "Κανένα διαμέρισμα δεν χρωστάει.":L8("No apartment owes anything.","Никой апартамент не дължи.","Keine Wohnung schuldet etwas.","Ningún piso debe nada.","Aucun appartement ne doit rien.","Nessun appartamento ha debiti.","Niciun apartament nu datorează.","Asnjë apartament nuk ka detyrim."),
    "Ταμείο και αποθεματικό":L8("Cash and reserve","Каса и резерв","Kasse und Rücklage","Caja y reserva","Caisse et réserve","Cassa e fondo","Casă și rezervă","Arka dhe rezerva"),
    "Υπόλοιπο ταμείου σήμερα":L8("Cash balance today","Наличност днес","Kassenstand heute","Saldo de caja hoy","Solde de caisse aujourd'hui","Saldo cassa oggi","Sold casă azi","Gjendja e arkës sot"),
    "Αποθεματικό":null,
    "Με ονόματα στις οφειλές":L8("Show names in debts","С имена в задълженията","Namen bei offenen Beträgen","Con nombres en las deudas","Avec les noms dans les impayés","Con i nomi nei debiti","Cu nume la datorii","Me emra te detyrimet"),
    "Χωρίς ονόματα, οι οφειλές φαίνονται μόνο με τον κωδικό διαμερίσματος. Πριν μοιράσεις ονόματα οφειλετών σε όλους, βεβαιώσου ότι το επιτρέπει ο κανονισμός ή η απόφαση της συνέλευσης.":L8("Without names, debts show only the apartment code. Before sharing debtors' names with everyone, make sure the building rules or an assembly decision allow it.","Без имена задълженията се виждат само с кода на апартамента. Преди да споделиш имена на длъжници, увери се, че правилникът или решение на събранието го позволяват.","Ohne Namen erscheinen Schulden nur mit dem Wohnungscode. Bevor du Namen von Schuldnern an alle weitergibst, prüfe, ob Hausordnung oder Versammlungsbeschluss das erlauben.","Sin nombres, las deudas solo muestran el código del piso. Antes de compartir nombres de deudores, asegúrate de que el reglamento o un acuerdo de la junta lo permite.","Sans noms, les impayés n'affichent que le code de l'appartement. Avant de partager les noms des débiteurs, vérifie que le règlement ou une décision de l'assemblée le permet.","Senza nomi, i debiti mostrano solo il codice. Prima di condividere i nomi dei debitori, verifica che il regolamento o una delibera lo consentano.","Fără nume, datoriile apar doar cu codul apartamentului. Înainte să distribui numele datornicilor, verifică dacă regulamentul sau o hotărâre a adunării permite.","Pa emra, detyrimet shfaqen vetëm me kodin e apartamentit. Para se të ndash emrat e debitorëve, sigurohu që e lejon rregullorja ose vendimi i asamblesë."),
    "📄 PDF":L8("📄 PDF","📄 PDF","📄 PDF","📄 PDF","📄 PDF","📄 PDF","📄 PDF","📄 PDF"),
    "Ο διαχειριστής":null,
    "Μήνας":null,"Δεν υπάρχουν κινήσεις για αυτή τη χρονιά.":L8("No transactions for this year.","Няма движения за тази година.","Keine Buchungen in diesem Jahr.","No hay movimientos este año.","Aucun mouvement cette année.","Nessun movimento quest'anno.","Nicio mișcare în acest an.","Nuk ka lëvizje për këtë vit."),
    /* λήξεις */
    "Λήξεις πολυκατοικίας":L8("Building deadlines","Срокове на сградата","Fristen des Hauses","Vencimientos del edificio","Échéances de l'immeuble","Scadenze del condominio","Termenele clădirii","Afatet e ndërtesës"),
    "Συντήρηση ανελκυστήρα":L8("Lift maintenance","Поддръжка на асансьора","Aufzugswartung","Mantenimiento del ascensor","Entretien de l'ascenseur","Manutenzione ascensore","Întreținere lift","Mirëmbajtja e ashensorit"),
    "Πιστοποίηση ανελκυστήρα":L8("Lift certification","Сертификация на асансьора","Aufzugsprüfung","Certificación del ascensor","Certification de l'ascenseur","Certificazione ascensore","Certificare lift","Certifikimi i ashensorit"),
    "Έλεγχος πυροσβεστήρων":L8("Fire extinguisher check","Проверка на пожарогасители","Feuerlöscherprüfung","Revisión de extintores","Contrôle des extincteurs","Controllo estintori","Verificare stingătoare","Kontrolli i fikëseve"),
    "Καθαρισμός καυστήρα":L8("Boiler cleaning","Почистване на котела","Brennerreinigung","Limpieza de caldera","Nettoyage de la chaudière","Pulizia caldaia","Curățare centrală","Pastrimi i kaldajës"),
    "Ασφάλεια κτιρίου":L8("Building insurance","Застраховка на сградата","Gebäudeversicherung","Seguro del edificio","Assurance de l'immeuble","Assicurazione edificio","Asigurarea clădirii","Sigurimi i ndërtesës"),
    "Απολύμανση / μυοκτονία":L8("Pest control","Дезинсекция / дератизация","Schädlingsbekämpfung","Desinsectación / desratización","Désinsectisation / dératisation","Disinfestazione / derattizzazione","Dezinsecție / deratizare","Dezinfektimi / deratizimi"),
    "Καθαρισμός δεξαμενής νερού":L8("Water tank cleaning","Почистване на водния резервоар","Wassertankreinigung","Limpieza del depósito de agua","Nettoyage du réservoir d'eau","Pulizia serbatoio acqua","Curățare rezervor apă","Pastrimi i depozitës së ujit"),
    "Άλλο":null,
    "Τι":L8("What","Какво","Was","Qué","Quoi","Cosa","Ce","Çfarë"),
    "Λήγει / επόμενη φορά":L8("Due / next time","Срок / следващ път","Fällig / nächstes Mal","Vence / próxima vez","Échéance / prochaine fois","Scadenza / prossima volta","Scadență / data următoare","Afati / herën tjetër"),
    "Κάθε πόσο":L8("How often","Колко често","Wie oft","Cada cuánto","Fréquence","Ogni quanto","Cât de des","Sa shpesh"),
    "μία φορά":L8("once","веднъж","einmalig","una vez","une fois","una volta","o dată","një herë"),
    "κάθε μήνα":L8("monthly","всеки месец","monatlich","cada mes","chaque mois","ogni mese","lunar","çdo muaj"),
    "κάθε {n} μήνες":L8("every {n} months","на всеки {n} месеца","alle {n} Monate","cada {n} meses","tous les {n} mois","ogni {n} mesi","la fiecare {n} luni","çdo {n} muaj"),
    "κάθε χρόνο":L8("yearly","всяка година","jährlich","cada año","chaque année","ogni anno","anual","çdo vit"),
    "κάθε {n} χρόνια":L8("every {n} years","на всеки {n} години","alle {n} Jahre","cada {n} años","tous les {n} ans","ogni {n} anni","la fiecare {n} ani","çdo {n} vjet"),
    "Συνεργείο / υπεύθυνος":L8("Contractor / contact","Фирма / отговорник","Firma / Ansprechpartner","Empresa / responsable","Prestataire / contact","Ditta / referente","Firmă / responsabil","Firma / përgjegjësi"),
    "Τηλέφωνο":null,"Σημείωση":null,
    "📷 Φωτογραφία εγγράφου":L8("📷 Document photo","📷 Снимка на документа","📷 Foto des Dokuments","📷 Foto del documento","📷 Photo du document","📷 Foto del documento","📷 Fotografia documentului","📷 Foto e dokumentit"),
    "✓ Έγινε":L8("✓ Done","✓ Готово","✓ Erledigt","✓ Hecho","✓ Fait","✓ Fatto","✓ Gata","✓ U bë"),
    "έληξε πριν από {n} μέρες":L8("overdue by {n} days","изтекъл преди {n} дни","seit {n} Tagen überfällig","vencido hace {n} días","en retard de {n} jours","scaduto da {n} giorni","expirat de {n} zile","skaduar para {n} ditësh"),
    "λήγει σήμερα":L8("due today","изтича днес","heute fällig","vence hoy","échéance aujourd'hui","scade oggi","expiră azi","skadon sot"),
    "σε {n} μέρες":L8("in {n} days","след {n} дни","in {n} Tagen","en {n} días","dans {n} jours","tra {n} giorni","în {n} zile","për {n} ditë"),
    "Τίποτα ακόμα. Πρόσθεσε ό,τι έχει λήξη: συντήρηση ανελκυστήρα, πυροσβεστήρες, ασφάλεια, καυστήρα…":L8("Nothing yet. Add anything with a due date: lift maintenance, extinguishers, insurance, boiler…","Още нищо. Добави всичко със срок: асансьор, пожарогасители, застраховка, котел…","Noch nichts. Füge alles mit Frist hinzu: Aufzug, Feuerlöscher, Versicherung, Brenner…","Nada aún. Añade todo lo que vence: ascensor, extintores, seguro, caldera…","Rien pour l'instant. Ajoute tout ce qui a une échéance : ascenseur, extincteurs, assurance, chaudière…","Ancora niente. Aggiungi ciò che scade: ascensore, estintori, assicurazione, caldaia…","Nimic încă. Adaugă tot ce are termen: lift, stingătoare, asigurare, centrală…","Asgjë ende. Shto çdo gjë me afat: ashensori, fikëset, sigurimi, kaldaja…"),
    "＋ Νέα λήξη":L8("＋ New deadline","＋ Нов срок","＋ Neue Frist","＋ Nuevo vencimiento","＋ Nouvelle échéance","＋ Nuova scadenza","＋ Termen nou","＋ Afat i ri"),
    "Ο χώρος της εφαρμογής στη συσκευή γεμίζει· η φωτογραφία δεν αποθηκεύτηκε. Κράτα το έγγραφο στη συλλογή σου.":L8("App storage on this device is filling up; the photo wasn't saved. Keep the document in your gallery.","Мястото на приложението се запълва; снимката не е запазена. Пази документа в галерията.","Der App-Speicher ist fast voll; das Foto wurde nicht gespeichert. Bewahre das Dokument in deiner Galerie auf.","El espacio de la app se está llenando; la foto no se guardó. Guarda el documento en tu galería.","L'espace de l'app est presque plein ; la photo n'a pas été enregistrée. Garde le document dans ta galerie.","Lo spazio dell'app si sta riempiendo; la foto non è stata salvata. Conserva il documento nella galleria.","Spațiul aplicației se umple; fotografia nu a fost salvată. Păstrează documentul în galerie.","Hapësira e aplikacionit po mbushet; fotoja nuk u ruajt. Mbaje dokumentin në galeri."),
    "Σβήσιμο":null,"Αποθήκευση":null,"Πίσω":null,"Κλείσιμο":null,
    /* αποχώρηση */
    "🚪 Αποχώρηση / βεβαίωση εξόφλησης":L8("🚪 Move-out / payment certificate","🚪 Напускане / удостоверение за плащане","🚪 Auszug / Zahlungsbestätigung","🚪 Mudanza / certificado de pago","🚪 Départ / attestation de paiement","🚪 Trasloco / attestato di pagamento","🚪 Mutare / adeverință de plată","🚪 Largim / vërtetim pagese"),
    "Ημερομηνία αποχώρησης":L8("Move-out date","Дата на напускане","Auszugsdatum","Fecha de salida","Date de départ","Data di uscita","Data plecării","Data e largimit"),
    "Οφειλές έως και {m}":L8("Owed up to {m}","Дължимо до {m}","Offen bis einschließlich {m}","Deuda hasta {m}","Dû jusqu'à {m}","Dovuto fino a {m}","Datorat până la {m}","Detyrime deri në {m}"),
    "Για τις {d} μέρες του μήνα που δεν έχει εκδοθεί ακόμα: περίπου {a} (με βάση τον τελευταίο μήνα). Είναι μόνο εκτίμηση.":L8("For the {d} days of the month not yet issued: about {a} (based on the last month). Estimate only.","За {d} дни от неиздадения месец: около {a} (по последния месец). Само оценка.","Für die {d} Tage des noch nicht abgerechneten Monats: ca. {a} (nach dem letzten Monat). Nur Schätzung.","Por los {d} días del mes aún no emitido: unos {a} (según el último mes). Solo estimación.","Pour les {d} jours du mois pas encore émis : environ {a} (selon le dernier mois). Estimation seulement.","Per i {d} giorni del mese non ancora emesso: circa {a} (in base all'ultimo mese). Solo stima.","Pentru cele {d} zile ale lunii neemise: circa {a} (după ultima lună). Doar estimare.","Për {d} ditët e muajit ende pa lëshuar: rreth {a} (sipas muajit të fundit). Vetëm vlerësim."),
    "📄 Βεβαίωση εξόφλησης":L8("📄 Payment certificate","📄 Удостоверение за плащане","📄 Zahlungsbestätigung","📄 Certificado de pago","📄 Attestation de paiement","📄 Attestato di pagamento","📄 Adeverință de plată","📄 Vërtetim pagese"),
    "📄 Εκκαθάριση":L8("📄 Settlement statement","📄 Разчет","📄 Abrechnung","📄 Liquidación","📄 Décompte","📄 Liquidazione","📄 Decont","📄 Llogaritje"),
    "✏️ Αλλαγή ενοίκου / ιδιοκτήτη":L8("✏️ Change tenant / owner","✏️ Смяна на наемател / собственик","✏️ Mieter / Eigentümer ändern","✏️ Cambiar inquilino / propietario","✏️ Changer locataire / propriétaire","✏️ Cambia inquilino / proprietario","✏️ Schimbă chiriaș / proprietar","✏️ Ndrysho qiramarrësin / pronarin"),
    "ΒΕΒΑΙΩΣΗ ΕΞΟΦΛΗΣΗΣ ΚΟΙΝΟΧΡΗΣΤΩΝ":L8("CERTIFICATE OF PAYMENT","УДОСТОВЕРЕНИЕ ЗА ПЛАЩАНЕ","ZAHLUNGSBESTÄTIGUNG","CERTIFICADO DE PAGO","ATTESTATION DE PAIEMENT","ATTESTATO DI PAGAMENTO","ADEVERINȚĂ DE PLATĂ","VËRTETIM PAGESE"),
    "ΕΚΚΑΘΑΡΙΣΗ ΚΟΙΝΟΧΡΗΣΤΩΝ":L8("SETTLEMENT STATEMENT","РАЗЧЕТ","ABRECHNUNG","LIQUIDACIÓN","DÉCOMPTE","LIQUIDAZIONE","DECONT","LLOGARITJE"),
    "Βεβαιώνεται ότι για το διαμέρισμα {c} δεν υπάρχει καμία οφειλή κοινοχρήστων έως και {m}.":L8("It is certified that apartment {c} has no outstanding common charges up to {m}.","Удостоверява се, че апартамент {c} няма задължения до {m}.","Es wird bestätigt, dass für Wohnung {c} bis einschließlich {m} keine offenen Umlagen bestehen.","Se certifica que el piso {c} no tiene deudas de gastos comunes hasta {m}.","Il est attesté que l'appartement {c} n'a aucun impayé de charges jusqu'à {m}.","Si attesta che l'appartamento {c} non ha debiti condominiali fino a {m}.","Se certifică faptul că apartamentul {c} nu are datorii până la {m}.","Vërtetohet se apartamenti {c} nuk ka detyrime deri në {m}."),
    "Υπόλοιπο προς πληρωμή για το διαμέρισμα {c} έως και {m}:":L8("Balance due for apartment {c} up to {m}:","Дължимо за апартамент {c} до {m}:","Offener Betrag für Wohnung {c} bis {m}:","Saldo pendiente del piso {c} hasta {m}:","Solde dû pour l'appartement {c} jusqu'à {m} :","Saldo dovuto per l'appartamento {c} fino a {m}:","Sold de plată pentru apartamentul {c} până la {m}:","Shuma për t'u paguar për apartamentin {c} deri në {m}:"),
    "Ημερομηνία":null,
    /* ψηφοφορίες */
    "＋ Νέα ψηφοφορία":L8("＋ New vote","＋ Ново гласуване","＋ Neue Abstimmung","＋ Nueva votación","＋ Nouveau vote","＋ Nuova votazione","＋ Vot nou","＋ Votim i ri"),
    "Ερώτηση":L8("Question","Въпрос","Frage","Pregunta","Question","Domanda","Întrebare","Pyetja"),
    "Επιλογές (μία σε κάθε γραμμή)":L8("Options (one per line)","Опции (по една на ред)","Optionen (eine pro Zeile)","Opciones (una por línea)","Options (une par ligne)","Opzioni (una per riga)","Opțiuni (câte una pe rând)","Opsionet (një për rresht)"),
    "Ναι":null,"Όχι":null,"Αποχή":L8("Abstain","Въздържал се","Enthaltung","Abstención","Abstention","Astensione","Abținere","Abstenim"),
    "π.χ. Βάφουμε την είσοδο με κόστος 1.200 €;":L8("e.g. Do we paint the entrance for €1,200?","напр. Боядисваме ли входа за 1 200 €?","z. B. Streichen wir den Eingang für 1.200 €?","p. ej. ¿Pintamos la entrada por 1.200 €?","ex. Repeint-on l'entrée pour 1 200 € ?","es. Tinteggiamo l'ingresso per 1.200 €?","ex. Vopsim intrarea cu 1.200 €?","p.sh. E lyejmë hyrjen me 1.200 €?"),
    "Ψήφοι ανά διαμέρισμα":L8("Votes per apartment","Гласове по апартамент","Stimmen je Wohnung","Votos por piso","Votes par appartement","Voti per appartamento","Voturi pe apartament","Vota për apartament"),
    "Αποτέλεσμα":L8("Result","Резултат","Ergebnis","Resultado","Résultat","Risultato","Rezultat","Rezultati"),
    "ψήφοι":L8("votes","гласа","Stimmen","votos","votes","voti","voturi","vota"),
    "χιλιοστά":L8("‰","‰","‰","‰","‰","‰","‰","‰"),
    "📨 Στείλε την ερώτηση":L8("📨 Send the question","📨 Изпрати въпроса","📨 Frage senden","📨 Enviar la pregunta","📨 Envoyer la question","📨 Invia la domanda","📨 Trimite întrebarea","📨 Dërgo pyetjen"),
    "🔒 Κλείσιμο με απόφαση":L8("🔒 Close with decision","🔒 Затвори с решение","🔒 Mit Beschluss schließen","🔒 Cerrar con decisión","🔒 Clore avec décision","🔒 Chiudi con decisione","🔒 Închide cu decizie","🔒 Mbyll me vendim"),
    "Απόφαση":L8("Decision","Решение","Beschluss","Decisión","Décision","Decisione","Decizie","Vendimi"),
    "📄 Πρακτικό":L8("📄 Minutes","📄 Протокол","📄 Protokoll","📄 Acta","📄 Procès-verbal","📄 Verbale","📄 Proces-verbal","📄 Procesverbal"),
    "ΠΡΑΚΤΙΚΟ ΨΗΦΟΦΟΡΙΑΣ":L8("MINUTES OF VOTE","ПРОТОКОЛ ОТ ГЛАСУВАНЕ","ABSTIMMUNGSPROTOKOLL","ACTA DE VOTACIÓN","PROCÈS-VERBAL DU VOTE","VERBALE DI VOTAZIONE","PROCES-VERBAL DE VOT","PROCESVERBALI I VOTIMIT"),
    "ανοιχτή":L8("open","отворено","offen","abierta","ouvert","aperta","deschis","e hapur"),
    "έκλεισε":L8("closed","приключило","geschlossen","cerrada","clos","chiusa","închis","e mbyllur"),
    "Ψήφισαν {n} από {m} διαμερίσματα · {p} από {q} ‰":L8("{n} of {m} apartments voted · {p} of {q} ‰","Гласуваха {n} от {m} апартамента · {p} от {q} ‰","{n} von {m} Wohnungen haben abgestimmt · {p} von {q} ‰","Votaron {n} de {m} pisos · {p} de {q} ‰","{n} sur {m} appartements ont voté · {p} sur {q} ‰","Hanno votato {n} su {m} appartamenti · {p} su {q} ‰","Au votat {n} din {m} apartamente · {p} din {q} ‰","Votuan {n} nga {m} apartamente · {p} nga {q} ‰"),
    "Καμία ψηφοφορία ακόμα.":L8("No votes yet.","Още няма гласувания.","Noch keine Abstimmungen.","Aún no hay votaciones.","Aucun vote pour l'instant.","Ancora nessuna votazione.","Niciun vot încă.","Asnjë votim ende."),
    "Απάντησε με τον αριθμό της επιλογής σου:":L8("Reply with the number of your choice:","Отговори с номера на избора си:","Antworte mit der Nummer deiner Wahl:","Responde con el número de tu opción:","Réponds avec le numéro de ton choix :","Rispondi con il numero della tua scelta:","Răspunde cu numărul opțiunii:","Përgjigju me numrin e zgjedhjes:"),
    "Απαιτούμενη πλειοψηφία":L8("Required majority","Необходимо мнозинство","Erforderliche Mehrheit","Mayoría requerida","Majorité requise","Maggioranza richiesta","Majoritate necesară","Shumica e kërkuar"),
    "Απόλυτη: πάνω από το 50% όλων των χιλιοστών":L8("Absolute: over 50% of all shares","Абсолютно: над 50% от всички дялове","Absolut: über 50% aller Anteile","Absoluta: más del 50% de todas las cuotas","Absolue : plus de 50 % de tous les tantièmes","Assoluta: oltre il 50% di tutti i millesimi","Absolută: peste 50% din toate cotele","Absolute: mbi 50% të të gjitha kuotave"),
    "Απλή: πάνω από το 50% των χιλιοστών όσων ψήφισαν":L8("Simple: over 50% of the shares of those who voted","Обикновено: над 50% от дяловете на гласувалите","Einfach: über 50% der Anteile der Abstimmenden","Simple: más del 50% de las cuotas de los votantes","Simple : plus de 50 % des tantièmes des votants","Semplice: oltre il 50% dei millesimi dei votanti","Simplă: peste 50% din cotele celor care au votat","E thjeshtë: mbi 50% të kuotave të votuesve"),
    "2/3 όλων των χιλιοστών":L8("2/3 of all shares","2/3 от всички дялове","2/3 aller Anteile","2/3 de todas las cuotas","2/3 de tous les tantièmes","2/3 di tutti i millesimi","2/3 din toate cotele","2/3 e të gjitha kuotave"),
    "3/4 όλων των χιλιοστών":L8("3/4 of all shares","3/4 от всички дялове","3/4 aller Anteile","3/4 de todas las cuotas","3/4 de tous les tantièmes","3/4 di tutti i millesimi","3/4 din toate cotele","3/4 e të gjitha kuotave"),
    "Ομοφωνία (όλοι)":L8("Unanimity (everyone)","Единодушие (всички)","Einstimmigkeit (alle)","Unanimidad (todos)","Unanimité (tous)","Unanimità (tutti)","Unanimitate (toți)","Unanimitet (të gjithë)"),
    "Ποια πλειοψηφία χρειάζεται για κάθε θέμα το ορίζουν ο κανονισμός της πολυκατοικίας και ο νόμος. Έλεγξέ τον πριν θεωρήσεις μια απόφαση οριστική.":L8("Which majority each matter needs is set by the building rules and the law. Check them before treating a decision as final.","Какво мнозинство е нужно определят правилникът и законът. Провери ги, преди да приемеш решението за окончателно.","Welche Mehrheit nötig ist, bestimmen Hausordnung und Gesetz. Prüfe sie, bevor du einen Beschluss als endgültig ansiehst.","Qué mayoría se necesita lo fijan el reglamento del edificio y la ley. Revísalos antes de dar una decisión por definitiva.","La majorité nécessaire est fixée par le règlement de l'immeuble et la loi. Vérifie-les avant de considérer une décision comme définitive.","La maggioranza necessaria è stabilita dal regolamento e dalla legge. Verificali prima di considerare definitiva una decisione.","Majoritatea necesară o stabilesc regulamentul clădirii și legea. Verifică-le înainte să consideri decizia definitivă.","Shumicën që duhet e përcaktojnë rregullorja e ndërtesës dhe ligji. Kontrolloji para se ta konsiderosh vendimin përfundimtar."),
    "✓ ΑΠΟΦΑΣΙΣΤΗΚΕ: «{o}»":L8("✓ DECIDED: “{o}”","✓ РЕШЕНО: „{o}“","✓ BESCHLOSSEN: „{o}“","✓ APROBADO: «{o}»","✓ DÉCIDÉ : « {o} »","✓ DELIBERATO: «{o}»","✓ S-A HOTĂRÂT: „{o}”","✓ U VENDOS: «{o}»"),
    "✕ ΔΕΝ ΣΧΗΜΑΤΙΣΤΗΚΕ ΑΠΟΦΑΣΗ":L8("✕ NO DECISION REACHED","✕ НЯМА РЕШЕНИЕ","✕ KEIN BESCHLUSS","✕ NO HAY DECISIÓN","✕ AUCUNE DÉCISION","✕ NESSUNA DECISIONE","✕ NU S-A LUAT O DECIZIE","✕ NUK U MOR VENDIM"),
    "⏳ Μέχρι στιγμής: «{o}» προηγείται":L8("⏳ So far: “{o}” is ahead","⏳ Засега: „{o}“ води","⏳ Bisher: „{o}“ vorne","⏳ Por ahora: «{o}» va delante","⏳ Pour l'instant : « {o} » en tête","⏳ Finora: «{o}» in testa","⏳ Până acum: „{o}” conduce","⏳ Deri tani: «{o}» prin"),
    "⏳ Δεν υπάρχει ακόμα απόφαση":L8("⏳ No decision yet","⏳ Още няма решение","⏳ Noch kein Beschluss","⏳ Aún no hay decisión","⏳ Pas encore de décision","⏳ Ancora nessuna decisione","⏳ Încă nicio decizie","⏳ Ende pa vendim"),
    "{w} ‰ από {t} ‰ ({p}%) · χρειάζονται {r}":L8("{w} ‰ of {t} ‰ ({p}%) · needed {r}","{w} ‰ от {t} ‰ ({p}%) · нужни {r}","{w} ‰ von {t} ‰ ({p}%) · nötig {r}","{w} ‰ de {t} ‰ ({p}%) · se necesitan {r}","{w} ‰ sur {t} ‰ ({p} %) · requis {r}","{w} ‰ su {t} ‰ ({p}%) · servono {r}","{w} ‰ din {t} ‰ ({p}%) · necesar {r}","{w} ‰ nga {t} ‰ ({p}%) · duhen {r}"),
    "πάνω από {x} ‰":L8("over {x} ‰","над {x} ‰","über {x} ‰","más de {x} ‰","plus de {x} ‰","oltre {x} ‰","peste {x} ‰","mbi {x} ‰"),
    "τουλάχιστον {x} ‰":L8("at least {x} ‰","поне {x} ‰","mindestens {x} ‰","al menos {x} ‰","au moins {x} ‰","almeno {x} ‰","cel puțin {x} ‰","të paktën {x} ‰"),
    "ισοψηφία":L8("tie","равенство","Stimmengleichheit","empate","égalité","parità","egalitate","barazim"),
    "📨 Στείλε το αποτέλεσμα":L8("📨 Send the result","📨 Изпрати резултата","📨 Ergebnis senden","📨 Enviar el resultado","📨 Envoyer le résultat","📨 Invia il risultato","📨 Trimite rezultatul","📨 Dërgo rezultatin"),
    "Αποτέλεσμα ψηφοφορίας":L8("Vote result","Резултат от гласуването","Abstimmungsergebnis","Resultado de la votación","Résultat du vote","Risultato della votazione","Rezultatul votului","Rezultati i votimit"),
    "Πάτα μια κίνηση για διόρθωση ή σβήσιμο.":L8("Tap an entry to fix or delete it.","Докосни запис, за да го коригираш или изтриеш.","Tippe auf einen Eintrag zum Korrigieren oder Löschen.","Toca un movimiento para corregirlo o borrarlo.","Touche une écriture pour la corriger ou la supprimer.","Tocca un movimento per correggerlo o eliminarlo.","Atinge o înregistrare pentru corectare sau ștergere.","Prek një lëvizje për ta korrigjuar ose fshirë."),
    "Αναζήτηση διαμερίσματος: Α1, όνομα ή τηλέφωνο":L8("Find apartment: A1, name or phone","Търсене: А1, име или телефон","Wohnung suchen: A1, Name oder Telefon","Buscar piso: A1, nombre o teléfono","Chercher : A1, nom ou téléphone","Cerca appartamento: A1, nome o telefono","Caută: A1, nume sau telefon","Kërko: A1, emër ose telefon"),
    "Δεν βρέθηκε διαμέρισμα.":L8("No apartment found.","Не е намерен апартамент.","Keine Wohnung gefunden.","No se encontró ningún piso.","Aucun appartement trouvé.","Nessun appartamento trovato.","Niciun apartament găsit.","Nuk u gjet apartament."),
    /* αιτήματα */
    "＋ Νέο αίτημα":L8("＋ New request","＋ Нова заявка","＋ Neues Anliegen","＋ Nueva incidencia","＋ Nouvelle demande","＋ Nuova richiesta","＋ Solicitare nouă","＋ Kërkesë e re"),
    "Τι χρειάζεται":L8("What's needed","Какво е нужно","Was ist zu tun","Qué hace falta","Ce qu'il faut","Cosa serve","Ce trebuie","Çfarë duhet"),
    "π.χ. Καμένη λάμπα στον 2ο όροφο":L8("e.g. Light bulb out on 2nd floor","напр. Изгоряла крушка на 2-ри етаж","z. B. Glühbirne im 2. Stock kaputt","p. ej. Bombilla fundida en la 2.ª planta","ex. Ampoule grillée au 2e étage","es. Lampadina fulminata al 2° piano","ex. Bec ars la etajul 2","p.sh. Llambë e djegur në katin e 2"),
    "Από διαμέρισμα":L8("From apartment","От апартамент","Von Wohnung","Del piso","De l'appartement","Dall'appartamento","De la apartamentul","Nga apartamenti"),
    "—":L8("—","—","—","—","—","—","—","—"),
    "Ανοιχτά":L8("Open","Отворени","Offen","Abiertas","Ouvertes","Aperte","Deschise","Të hapura"),
    "Όλα":L8("All","Всички","Alle","Todas","Toutes","Tutte","Toate","Të gjitha"),
    "Κανένα αίτημα.":L8("No requests.","Няма заявки.","Keine Anliegen.","Ninguna incidencia.","Aucune demande.","Nessuna richiesta.","Nicio solicitare.","Asnjë kërkesë."),
    "έγινε {d}":L8("done {d}","готово {d}","erledigt {d}","hecho {d}","fait {d}","fatto {d}","rezolvat {d}","u bë {d}"),
    /* παραστατικά */
    "📎 Παραστατικά":L8("📎 Bills / receipts","📎 Документи","📎 Belege","📎 Justificantes","📎 Justificatifs","📎 Giustificativi","📎 Documente justificative","📎 Faturat"),
    "Φωτογραφίες λογαριασμών (ΔΕΗ, νερό, τιμολόγια) που θα φύγουν μαζί με το ειδοποιητήριο, για διαφάνεια. Κρατιούνται μέχρι να κλείσεις την εφαρμογή.":L8("Photos of bills (power, water, invoices) sent along with the notice, for transparency. Kept until you close the app.","Снимки на сметки (ток, вода, фактури), които се изпращат с известието. Пазят се до затваряне на приложението.","Fotos von Rechnungen (Strom, Wasser, Belege), die mit der Mitteilung gesendet werden. Bleiben bis zum Schließen der App.","Fotos de facturas (luz, agua) que se envían con el aviso. Se guardan hasta cerrar la app.","Photos de factures (électricité, eau) envoyées avec l'avis. Gardées jusqu'à la fermeture de l'app.","Foto delle bollette (luce, acqua, fatture) inviate con l'avviso. Restano fino alla chiusura dell'app.","Fotografii ale facturilor (curent, apă) trimise cu înștiințarea. Se păstrează până închizi aplicația.","Foto të faturave (drita, uji) që dërgohen me njoftimin. Ruhen derisa të mbyllësh aplikacionin."),
    "＋ Πρόσθεσε":L8("＋ Add","＋ Добави","＋ Hinzufügen","＋ Añadir","＋ Ajouter","＋ Aggiungi","＋ Adaugă","＋ Shto"),
    "Καθάρισε":L8("Clear","Изчисти","Leeren","Quitar","Vider","Svuota","Golește","Pastro"),
    /* ιστορικό pdf */
    "ΙΣΤΟΡΙΚΟ ΧΡΕΩΣΕΩΝ":L8("CHARGES HISTORY","ИСТОРИЯ НА ТАКСИТЕ","UMLAGENVERLAUF","HISTORIAL DE CARGOS","HISTORIQUE DES CHARGES","STORICO ADDEBITI","ISTORIC TAXE","HISTORIKU I TARIFAVE"),
    "Διαμ.":L8("Apt","Ап.","Whg.","Piso","Appt","App.","Ap.","Ap."),
    "Μένουν":L8("Remaining","Остават","Offen","Pendiente","Reste","Restano","Rămân","Mbeten"),
    "Εξόφληση":L8("Pay","Плащане","Zahlung","Pagar","Payer","Salda","Plată","Pagesë"),
    "✓ = εξοφλήθηκε · κόκκινο = χρωστάει ακόμα":L8("✓ = paid · red = still owed","✓ = платено · червено = още дължи","✓ = bezahlt · rot = noch offen","✓ = pagado · rojo = aún debe","✓ = payé · rouge = encore dû","✓ = pagato · rosso = ancora dovuto","✓ = plătit · roșu = încă datorat","✓ = paguar · e kuqe = ende detyrim"),
    "Δεν υπάρχει υπόλοιπο.":L8("Nothing is owed.","Няма остатък.","Kein offener Betrag.","No hay saldo pendiente.","Rien n'est dû.","Nessun saldo dovuto.","Nu există sold.","Nuk ka detyrim."),
    "Παλιό":L8("Old","Старо","Alt","Anterior","Ancien","Precedente","Vechi","E vjetër")
  };
  const tr=(k,p)=>{let s=k;try{if(typeof LANG!="undefined"&&LANG!=="el"){const x=TR[k];s=x?(x[LANG]||x.en):T(k)}else if(TR[k]===null)s=T(k)}catch{}if(p)for(const a in p)s=s.split("{"+a+"}").join(p[a]);return s};
  const E=v=>esc(v);
  const D=t=>kData(t);
  const realApts=t=>{const e=D(t);return e.apts.filter(a=>!kOfOk(e.apts,a))};
  const today=()=>toLocalInput(new Date).slice(0,10);
  const fmtD=s=>{try{return new Date(String(s).length<=10?s+"T12:00":s).toLocaleDateString(LOC())}catch{return s}};
  const days=s=>Math.round((new Date(s+"T12:00")-new Date(today()+"T12:00"))/864e5);
  const arr=(t,k)=>{const e=D(t);return Array.isArray(e[k])?e[k]:(e[k]=[])};

  /* ---------- στυλ ---------- */
  (function(){const s=document.createElement("style");s.textContent=`
  .kxtools{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
  .kxtools button{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 1px;overflow:hidden;letter-spacing:-.2px;border:1.5px solid var(--line);border-radius:14px;background:var(--card);font:inherit;font-size:11.5px;font-weight:750;color:var(--ink);line-height:1.15;text-align:center}
  .kxtools button b{font-size:20px;line-height:1}
  .kxtools .kxb{position:absolute;top:-6px;right:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:var(--red,#C0392B);color:#fff;font-size:11.5px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px var(--card)}
  .kxtools .kxb.amb{background:#E7A417}
  .kxrow{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--card);margin:0 0 8px}
  .kxrow .g{flex:1;min-width:0}.kxrow .g b{display:block}.kxrow .g small{display:block;color:var(--muted);font-size:12.5px;margin-top:2px}
  .kxrow.over{border-color:var(--red);background:color-mix(in srgb,var(--red) 6%,var(--card))}
  .kxrow.soon{border-color:#E7B416;background:rgba(245,190,40,.10)}
  .kxrow.done{opacity:.6}
  .kxbtn{border:1.5px solid var(--line);background:var(--card);border-radius:10px;padding:6px 9px;font:inherit;font-size:13px;font-weight:750;color:var(--ink);white-space:nowrap}
  .kxbtn.ok{border-color:var(--green);color:var(--green)}
  .kxchips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}
  .kxchips button{border:1.5px solid var(--line);background:var(--card);border-radius:999px;padding:6px 11px;font:inherit;font-size:13px;font-weight:700;color:var(--ink)}
  .kxchips button.on{background:var(--accent);border-color:var(--accent);color:var(--onaccent,#fff)}
  .kxkv{display:flex;justify-content:space-between;gap:10px;padding:8px 2px;border-bottom:1px solid var(--line)}
  .kxkv:last-child{border-bottom:0}
  .kxcard{border:1px solid var(--line);border-radius:12px;background:var(--card);padding:6px 12px;margin:0 0 10px}
  .kxh{font-weight:800;margin:12px 2px 6px}
  .kxvote{display:flex;align-items:center;gap:6px;padding:7px 0;border-bottom:1px solid var(--line)}
  .kxvote>span{flex:0 0 74px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .kxvote .kxchips{margin:0;flex-wrap:nowrap;overflow-x:auto}
  .kxbar{height:10px;border-radius:6px;background:var(--line);overflow:hidden;margin:3px 0 8px}.kxbar i{display:block;height:100%;background:var(--accent,#F2B632)}
  .kxthumb{width:64px;height:64px;border-radius:10px;object-fit:cover;border:1px solid var(--line)}
  .kxsearch{grid-column:1/-1;position:relative}
  .kxsearch input{width:100%;box-sizing:border-box;margin:0;padding:12px 14px 12px 40px;border:1.5px solid var(--line);border-radius:14px;background:var(--card);font:inherit;font-size:16px;color:var(--ink)}
  .kxsearch::before{content:"🔎";position:absolute;left:13px;top:24px;transform:translateY(-50%);z-index:1;font-size:16px;pointer-events:none}
  .kxres{margin-top:6px;border:1px solid var(--line);border-radius:12px;background:var(--card);overflow:hidden}
  .kxres:empty{display:none}
  .kgrid .kxsearch .kxres button,.kxres button{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:10px;width:100%;min-height:0;margin:0;padding:10px 12px;border:0;border-bottom:1px solid var(--line);border-radius:0;box-shadow:none;background:none;font:inherit;font-size:15px;font-weight:600;color:var(--ink);text-align:left}
  .kgrid .kxsearch .kxres button:last-child,.kxres button:last-child{border-bottom:0}.kxres button b{flex:0 0 auto}.kxres button span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--muted)}
  .kxres button em{font-style:normal;font-weight:800;font-size:13.5px}
  .kxatt{margin:0 0 10px;padding:10px 12px;border:1.5px dashed var(--line);border-radius:12px;font-size:14px}`;document.head.appendChild(s)})();

  /* ---------- PDF: κοινός «κατασκευαστής» σελίδων ---------- */
  function mk(t,title,sub,rows){
    const W=900;let H=112;rows.forEach(r=>H+=r.h);H+=40;
    const[cv,c]=hiCanvas(W,H);c.fillStyle="#ffffff";c.fillRect(0,0,W,H);
    kHead2(c,W,D(t).bld,title,sub);
    let y=112;const br=[];rows.forEach(r=>{br.push(y);try{r.draw(c,y)}catch{}y+=r.h});
    cv.__breaks=br;return cv;
  }
  const R={
    gap:h=>({h,draw(){}}),
    title:(s)=>({h:42,draw(c,y){kDrawTx(c,s,30,y+28,{b:1,s:18,c:KC.red})}}),
    text:(s,o)=>{o=o||{};const sz=o.s||15,mw=o.w||830,cx=document.createElement("canvas").getContext("2d");cx.font=(o.b?"bold ":"")+sz+"px system-ui,sans-serif";const L=[];String(s).split("\n").forEach(par=>{let ln="";par.split(" ").forEach(w=>{const tt=ln?ln+" "+w:w;if(cx.measureText(tt).width>mw&&ln){L.push(ln);ln=w}else ln=tt});L.push(ln)});const lh=Math.round(sz*1.45);return{h:L.length*lh+8,draw(c,y){L.forEach((l,i)=>kDrawTx(c,l,o.x||30,y+lh*(i+1)-4,{s:sz,b:o.b,c:o.c}))}}},
    boxes:(items)=>({h:86,draw(c,y){const n=items.length,w=(900-48-(n-1)*8)/n;items.forEach(([l,v,bg,red],i)=>{const x=24+i*(w+8);kBox(c,x,y,w,72,bg||"#F7F9FB");kDrawTx(c,l,x+w/2,y+26,{b:1,s:14,a:"center",c:docTheme().sub,w:w-10});kDrawTx(c,v,x+w/2,y+58,{b:1,s:21,a:"center",c:red?KC.red:docTheme().ink,w:w-10})})}}),
    row:(cols,vals,o)=>{o=o||{};const h=o.h||32;return{h,draw(c,y){kBox(c,24,y,852,h,o.bg||(o.head?"#EEF2F6":null));let x=24;cols.forEach((cw,i)=>{if(i)kVLine(c,x,y,y+h);const a=i?"right":"left",tx=a==="right"?x+cw-10:x+10;kDrawTx(c,vals[i]==null?"":String(vals[i]),tx,y+h/2+6,{s:o.s||14,b:o.head||o.b||(o.bi&&o.bi.includes(i)),a,w:cw-16,c:(o.red&&o.red.includes(i))?KC.red:(o.head?docTheme().sub:undefined)});x+=cw})}}},
    sign:(name)=>({h:110,draw(c,y){kDrawTx(c,tr("Ο διαχειριστής"),730,y+40,{s:15,c:docTheme().sub,a:"center"});name&&kDrawTx(c,name,730,y+68,{b:1,s:16,a:"center",w:300});kDrawTx(c,fmtD(today()),30,y+40,{s:14,c:docTheme().sub})}})
  };
  async function showPdf(cv,name,title){try{await ensureLogo()}catch{}pdfView(cv,name,title)}

  /* ================= 1) ΑΠΟΛΟΓΙΣΜΟΣ ================= */
  function apData(t,y){
    const ents=withBook(t,()=>(PB().ent||[]).filter(e=>!e.del));
    const inY=(e,yy)=>String(e.date||"").slice(0,4)===yy,py=String(+y-1);
    const grp=(dir,yy)=>{const m=new Map();ents.filter(e=>e.dir===dir&&inY(e,yy)).forEach(e=>{const nm=withBook(t,()=>pKName(e.kind||"kother"));m.set(nm,rnd((m.get(nm)||0)+(+e.amount||0)))});return m};
    const oC=grp("out",y),oP=grp("out",py),iC=grp("in",y),iP=grp("in",py);
    const sum=m=>rnd([...m.values()].reduce((a,b)=>a+b,0));
    const iss=D(t).issues.filter(i=>!i.opening&&String(i.ym).startsWith(y));
    const months=[];for(let m=1;m<=12;m++){const ym=y+"-"+String(m).padStart(2,"0"),L=iss.filter(i=>i.ym===ym);if(!L.length)continue;const ch=rnd(L.reduce((a,i)=>a+i.rows.reduce((q,r)=>q+r.amount,0),0)),ow=rnd(L.reduce((a,i)=>a+i.rows.reduce((q,r)=>q+kRowOwe(i,r.apt),0),0));months.push({ym,ch,paid:rnd(ch-ow),ow})}
    const debts=realApts(t).map(a=>({a,o:kOwe(t,a.id)})).filter(x=>x.o>.004).sort((p,q)=>q.o-p.o);
    let res=null;try{if(typeof kResOn=="function"&&kResOn(t))res=kResBal(t)}catch{}
    let cash=null;try{cash=kBookSum(t)}catch{}
    return{y,py,oC,oP,iC,iP,tin:sum(iC),tout:sum(oC),pin:sum(iP),pout:sum(oP),months,debts,res,cash};
  }
  const apSt={y:"",names:!1};
  function apYears(t){const s=new Set();withBook(t,()=>(PB().ent||[]).forEach(e=>e.date&&s.add(String(e.date).slice(0,4))));D(t).issues.forEach(i=>!i.opening&&s.add(String(i.ym).slice(0,4)));s.add(String(new Date().getFullYear()));return[...s].filter(x=>/^\d{4}$/.test(x)).sort().reverse()}
  function apSheet(t){
    const Y=apYears(t);if(!apSt.y||!Y.includes(apSt.y))apSt.y=Y[0];
    const d=apData(t,apSt.y),df=(a,b)=>{const x=rnd(a-b);return(x>0?"+":"")+money(x)};
    const cat=(C,P,dir)=>{const k=[...new Set([...C.keys(),...P.keys()])].sort((a,b)=>(C.get(b)||0)-(C.get(a)||0));return k.length?`<div class="kxcard">${k.map(n=>`<div class="kxkv" data-apcat="${dir}|${E(n)}" role="button" style="cursor:pointer"><span>${E(n)} ›</span><span><b>${money(C.get(n)||0)}</b> <small style="color:var(--muted)">(${tr("Πέρσι")} ${money(P.get(n)||0)})</small></span></div>`).join("")}</div>`:`<p class="note">${E(tr("Δεν υπάρχουν κινήσεις για αυτή τη χρονιά."))}</p>`};
    openSheet({title:"📑 "+tr("Απολογισμός γενικής συνέλευσης"),cancelLabel:T("Πίσω"),body:`
      <div class="kxchips">${Y.map(y=>`<button type="button" data-apy="${y}" class="${y===apSt.y?"on":""}">${y}</button>`).join("")}</div>
      <div class="kxcard">
        <div class="kxkv"><span>${E(T("Έσοδα"))}</span><b style="color:var(--green)">${money(d.tin)}</b></div>
        <div class="kxkv"><span>${E(T("Έξοδα"))}</span><b style="color:var(--red)">${money(d.tout)}</b></div>
        <div class="kxkv"><span>${E(tr("Αποτέλεσμα χρονιάς"))}</span><b>${money(rnd(d.tin-d.tout))}</b></div>
        ${d.cash!=null?`<div class="kxkv"><span>${E(tr("Υπόλοιπο ταμείου σήμερα"))}</span><b>${money(d.cash)}</b></div>`:""}
        ${d.res!=null?`<div class="kxkv"><span>${E(T("Αποθεματικό"))}</span><b>${money(d.res)}</b></div>`:""}
        <div class="kxkv"><span>${E(tr("Οφειλές σήμερα"))}</span><b style="color:${d.debts.length?"var(--red)":"var(--green)"}">${money(rnd(d.debts.reduce((a,x)=>a+x.o,0)))}</b></div>
      </div>
      <div class="kxh">${E(tr("Έξοδα ανά κατηγορία"))}</div>${cat(d.oC,d.oP,"out")}
      <div class="kxh">${E(tr("Έσοδα ανά κατηγορία"))}</div>${cat(d.iC,d.iP,"in")}
      <label class="toggle" style="margin-top:10px"><input type="checkbox" id="ap_nm" ${apSt.names?"checked":""}>${E(tr("Με ονόματα στις οφειλές"))}</label>
      <p class="note">⚠ ${E(tr("Χωρίς ονόματα, οι οφειλές φαίνονται μόνο με τον κωδικό διαμερίσματος. Πριν μοιράσεις ονόματα οφειλετών σε όλους, βεβαιώσου ότι το επιτρέπει ο κανονισμός ή η απόφαση της συνέλευσης."))}</p>
      <button type="button" class="btn amber" id="ap_pdf" style="width:100%;margin-top:6px">${E(tr("📄 PDF"))} · ${E(tr("ΑΠΟΛΟΓΙΣΜΟΣ {y}",{y:apSt.y}))}</button>`});
    const b=$("#shBody");
    b.onclick=ev=>{const y=ev.target.closest("[data-apy]");if(y){apSt.y=y.dataset.apy;apSheet(t);return}
      const cc=ev.target.closest("[data-apcat]");if(cc){const i=cc.dataset.apcat.indexOf("|"),dir=cc.dataset.apcat.slice(0,i),nm=cc.dataset.apcat.slice(i+1),yy=apSt.y;kEntList(t,()=>withBook(t,()=>(PB().ent||[]).filter(e=>!e.del&&e.dir===dir&&String(e.date||"").slice(0,4)===yy&&pKName(e.kind||"kother")===nm)),nm+" · "+yy,()=>apSheet(t));return}if(ev.target.closest("#ap_pdf"))apPdf(t)};
    $("#ap_nm").onchange=e=>{apSt.names=e.target.checked};
  }
  function apPdf(t){
    const d=apData(t,apSt.y),bld=D(t).bld,rows=[],c3=[452,140,140,120];
    const df=(a,b)=>{const x=rnd(a-b);return(x>0?"+":"")+kN2(x)};
    rows.push(R.boxes([[T("Έσοδα"),money(d.tin),KC.occ],[T("Έξοδα"),money(d.tout),"#FBE9E7"],[tr("Αποτέλεσμα χρονιάς"),money(rnd(d.tin-d.tout)),KC.tot,d.tin-d.tout<0]]));
    const cat=(ttl,C,P)=>{rows.push(R.title(ttl));rows.push(R.row(c3,["",tr("Φέτος")+" "+d.y,tr("Πέρσι")+" "+d.py,tr("Διαφορά")],{head:1}));const k=[...new Set([...C.keys(),...P.keys()])].sort((a,b)=>(C.get(b)||0)-(C.get(a)||0));if(!k.length)rows.push(R.text(tr("Δεν υπάρχουν κινήσεις για αυτή τη χρονιά."),{c:docTheme().sub}));k.forEach(n=>rows.push(R.row(c3,[n,kN2(C.get(n)||0),kN2(P.get(n)||0),df(C.get(n)||0,P.get(n)||0)])));const a=[...C.values()].reduce((x,y)=>x+y,0),b=[...P.values()].reduce((x,y)=>x+y,0);rows.push(R.row(c3,[T("Σύνολο"),kN2(a),kN2(b),df(a,b)],{b:1,bg:"#F4F6F8"}))};
    cat(tr("Έξοδα ανά κατηγορία"),d.oC,d.oP);rows.push(R.gap(10));
    cat(tr("Έσοδα ανά κατηγορία"),d.iC,d.iP);rows.push(R.gap(10));
    if(d.months.length){const c4=[352,170,170,160];rows.push(R.title(tr("Χρεώσεις κοινοχρήστων ανά μήνα")));rows.push(R.row(c4,[tr("Μήνας"),T("Χρεώθηκαν"),tr("Εισπράχθηκαν"),T("Μένουν")],{head:1}));d.months.forEach(m=>rows.push(R.row(c4,[kMonthLbl(m.ym),kN2(m.ch),kN2(m.paid),m.ow>.004?kN2(m.ow):"✓"],{red:m.ow>.004?[3]:[]})));rows.push(R.gap(10))}
    rows.push(R.title(tr("Οφειλές σήμερα")));
    if(!d.debts.length)rows.push(R.text(tr("Κανένα διαμέρισμα δεν χρωστάει."),{c:docTheme().sub}));
    else{const c2=[652,200];d.debts.forEach(x=>rows.push(R.row(c2,[x.a.code+(apSt.names&&kAptName(x.a)?" · "+kAptName(x.a):""),kN2(x.o)],{red:[1]})));rows.push(R.row(c2,[T("Σύνολο"),kN2(d.debts.reduce((a,x)=>a+x.o,0))],{b:1,bg:"#F4F6F8",red:[1]}))}
    rows.push(R.gap(10));
    if(d.cash!=null||d.res!=null){const c2=[652,200];rows.push(R.title(tr("Ταμείο και αποθεματικό")));d.cash!=null&&rows.push(R.row(c2,[tr("Υπόλοιπο ταμείου σήμερα"),kN2(d.cash)]));d.res!=null&&rows.push(R.row(c2,[T("Αποθεματικό"),kN2(d.res)]))}
    rows.push(R.sign(bld.mgr||""));
    showPdf(mk(t,tr("ΑΠΟΛΟΓΙΣΜΟΣ {y}",{y:d.y}),tr("Απολογισμός γενικής συνέλευσης"),rows),`apologismos-${d.y}.pdf`,tr("ΑΠΟΛΟΓΙΣΜΟΣ {y}",{y:d.y}));
  }

  /* ================= 2) ΛΗΞΕΙΣ ================= */
  const PRE=[["🛗","Συντήρηση ανελκυστήρα",1],["📜","Πιστοποίηση ανελκυστήρα",24],["🧯","Έλεγχος πυροσβεστήρων",12],["🔥","Καθαρισμός καυστήρα",12],["🛡","Ασφάλεια κτιρίου",12],["🐀","Απολύμανση / μυοκτονία",6],["💧","Καθαρισμός δεξαμενής νερού",12]];
  const everyLbl=n=>!n?tr("μία φορά"):n===1?tr("κάθε μήνα"):n===12?tr("κάθε χρόνο"):n%12===0?tr("κάθε {n} χρόνια",{n:n/12}):tr("κάθε {n} μήνες",{n});
  const dueSt=x=>{const n=days(x.date);return n<0?"over":n<=30?"soon":""};
  const dueTxt=x=>{const n=days(x.date);return n<0?tr("έληξε πριν από {n} μέρες",{n:-n}):n===0?tr("λήγει σήμερα"):tr("σε {n} μέρες",{n})};
  function addMonths(s,m){const d=new Date(s+"T12:00"),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+m);const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));return toLocalInput(d).slice(0,10)}
  function dueSheet(t){
    const L=arr(t,"dues").slice().sort((a,b)=>String(a.date).localeCompare(String(b.date)));
    openSheet({title:"⏰ "+tr("Λήξεις πολυκατοικίας"),cancelLabel:T("Πίσω"),body:`
      ${L.length?L.map(x=>`<div class="kxrow ${dueSt(x)}"><span style="font-size:24px">${E(x.ic||"📌")}</span><div class="g" data-dued="${x.id}" role="button"><b>${E(x.name)}</b><small>${E(fmtD(x.date))} · ${E(dueTxt(x))} · ${E(everyLbl(+x.every||0))}${x.who?" · "+E(x.who):""}</small></div>${x.phone?`<a class="kxbtn" href="tel:${E(String(x.phone).replace(/[^\d+]/g,""))}">📞</a>`:""}<button type="button" class="kxbtn ok" data-duedone="${x.id}">${E(tr("✓ Έγινε"))}</button></div>`).join("")
        :`<p class="note" style="margin-top:0">${E(tr("Τίποτα ακόμα. Πρόσθεσε ό,τι έχει λήξη: συντήρηση ανελκυστήρα, πυροσβεστήρες, ασφάλεια, καυστήρα…"))}</p>`}
      <button type="button" class="btn amber" data-duenew="1" style="width:100%;margin-top:6px">${E(tr("＋ Νέα λήξη"))}</button>`});
    $("#shBody").onclick=ev=>{
      const n=ev.target.closest("[data-duenew]");if(n){dueForm(t,null);return}
      const e=ev.target.closest("[data-dued]");if(e){dueForm(t,e.dataset.dued);return}
      const d=ev.target.closest("[data-duedone]");if(d){const x=arr(t,"dues").find(z=>z.id===d.dataset.duedone);if(!x)return;
        if(+x.every>0){const old=x.date;let nd=x.date;do{nd=addMonths(nd,+x.every)}while(days(nd)<0);x.date=nd;x.last=today();persist();dueSheet(t);undoToast(T("Αποθηκεύτηκε")+" · "+fmtD(nd),()=>{x.date=old;persist();dueSheet(t)})}
        else{const i=arr(t,"dues").indexOf(x);arr(t,"dues").splice(i,1);persist();dueSheet(t);undoToast(T("Αποθηκεύτηκε"),()=>{arr(t,"dues").splice(i,0,x);persist();dueSheet(t)})}}
    };
  }
  async function shrink(file){const bm=await createImageBitmap(file),k=Math.min(1,1100/Math.max(bm.width,bm.height)),c=document.createElement("canvas");c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.55)}
  const roomOk=extra=>{try{return JSON.stringify(S).length+(extra||0)<3.2e6}catch{return!0}};
  function dueForm(t,id){
    const L=arr(t,"dues"),x=id?L.find(z=>z.id===id):null,o=Object.assign({ic:"📌",name:"",date:addMonths(today(),1),every:12,who:"",phone:"",note:"",img:""},x||{});
    let img=o.img;
    const ev=[0,1,3,6,12,24,36,60];
    openSheet({title:"⏰ "+(x?E(x.name):tr("＋ Νέα λήξη")),cancelLabel:T("Πίσω"),onCancel:()=>dueSheet(t),saveLabel:T("Αποθήκευση"),body:`
      ${x?"":`<div class="kxchips">${PRE.map(([ic,n,m],i)=>`<button type="button" data-pre="${i}">${ic} ${E(tr(n))}</button>`).join("")}</div>`}
      <label for="du_n">${E(tr("Τι"))}</label><input id="du_n" value="${E(o.name)}" maxlength="80">
      <input type="hidden" id="du_ic" value="${E(o.ic)}">
      <div class="g2" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px"><div><label for="du_d">${E(tr("Λήγει / επόμενη φορά"))}</label><input id="du_d" type="date" value="${E(o.date)}"></div>
      <div><label for="du_e">${E(tr("Κάθε πόσο"))}</label><select id="du_e">${ev.map(n=>`<option value="${n}" ${+o.every===n?"selected":""}>${E(everyLbl(n))}</option>`).join("")}</select></div></div>
      <label for="du_w">${E(tr("Συνεργείο / υπεύθυνος"))}</label><input id="du_w" value="${E(o.who)}" maxlength="80">
      <label for="du_p">${E(T("Τηλέφωνο"))}</label><input id="du_p" value="${E(o.phone)}" inputmode="tel" maxlength="30">
      <label for="du_t">${E(T("Σημείωση"))}</label><textarea id="du_t" rows="2" maxlength="400">${E(o.note)}</textarea>
      <div style="display:flex;align-items:center;gap:10px;margin-top:10px"><span id="du_iv">${img?`<img class="kxthumb" src="${img}" alt="">`:""}</span><label class="btn ghost small" style="border:1.5px solid var(--line);margin:0">${E(tr("📷 Φωτογραφία εγγράφου"))}<input type="file" id="du_f" accept="image/*" hidden></label>${img?`<button type="button" class="kxbtn" id="du_fx">✕</button>`:""}</div>
      ${x?`<button type="button" class="btn ghost" id="du_del" style="width:100%;margin-top:14px;border:1.5px solid var(--line);color:var(--red)">🗑 ${E(T("Σβήσιμο"))}</button>`:""}`,
      onSave:()=>{const n=val("du_n").trim();if(!n){toast(tr("Τι")+"?");return!1}
        const r=Object.assign(x||{id:uid()},{ic:val("du_ic")||"📌",name:n,date:val("du_d")||today(),every:+val("du_e")||0,who:val("du_w").trim(),phone:val("du_p").trim(),note:val("du_t").trim(),img:img||""});
        if(!x)L.push(r);persist();setTimeout(()=>dueSheet(t),0);return"replaced"}});
    const b=$("#shBody");
    b.addEventListener("click",ev2=>{const p=ev2.target.closest("[data-pre]");if(p){const[ic,n,m]=PRE[+p.dataset.pre];$("#du_n").value=tr(n);$("#du_ic").value=ic;$("#du_e").value=String(m);$("#du_n").dispatchEvent(new Event("input",{bubbles:!0}))}
      if(ev2.target.closest("#du_fx")){img="";$("#du_iv").innerHTML="";ev2.target.remove()}
      if(ev2.target.closest("#du_del")){const i=L.indexOf(x);L.splice(i,1);persist();dueSheet(t);undoToast("🗑",()=>{L.splice(i,0,x);persist();dueSheet(t)})}
      const im=ev2.target.closest(".kxthumb");if(im)imgView(im.src)});
    $("#du_f").onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{const u=await shrink(f);if(!roomOk(u.length)){toast(tr("Ο χώρος της εφαρμογής στη συσκευή γεμίζει· η φωτογραφία δεν αποθηκεύτηκε. Κράτα το έγγραφο στη συλλογή σου."));return}img=u;$("#du_iv").innerHTML=`<img class="kxthumb" src="${u}" alt="">`;$("#du_n").dispatchEvent(new Event("input",{bubbles:!0}))}catch{}};
  }
  function imgView(src){const w=document.createElement("div");w.style.cssText="position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;padding:10px";w.innerHTML=`<img src="${src}" style="max-width:100%;max-height:100%;border-radius:8px" alt="">`;w.onclick=()=>w.remove();document.body.appendChild(w)}
  const dueCount=t=>{try{return arr(t,"dues").filter(x=>days(x.date)<=30).length}catch{return 0}};
  const dueOver=t=>{try{return arr(t,"dues").some(x=>days(x.date)<0)}catch{return!1}};

  /* ================= 4) ΑΠΟΧΩΡΗΣΗ / ΒΕΒΑΙΩΣΗ ================= */
  function leaveCalc(t,aid,date){
    const ym=String(date).slice(0,7),is=D(t).issues.filter(i=>i.rows.some(r=>r.apt===aid)).sort((a,b)=>String(a.ym).localeCompare(String(b.ym)));
    const upto=is.filter(i=>i.opening||String(i.ym)<=ym),owe=upto.filter(i=>kRowOwe(i,aid)>.004).map(i=>({i,o:kRowOwe(i,aid)}));
    const tot=rnd(owe.reduce((a,x)=>a+x.o,0)),issuedCur=is.some(i=>i.ym===ym&&kKind(i)==="main");
    let est=null;if(!issuedCur){const last=is.filter(i=>!i.opening&&kKind(i)==="main").slice(-1)[0];if(last){const d=new Date(date+"T12:00"),dm=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),dd=d.getDate();const r=last.rows.find(x=>x.apt===aid);r&&(est={d:dd,a:rnd(r.amount*dd/dm)})}}
    const lastYm=upto.filter(i=>!i.opening).map(i=>i.ym).sort().slice(-1)[0];
    return{owe,tot,est,lastYm,ym};
  }
  function leaveSheet(t,aid,back){
    const a=kApt(t,aid);if(!a)return;let date=today();
    const draw=()=>{const c=leaveCalc(t,aid,date),mL=c.lastYm?kMonthLbl(c.lastYm):"—";
      $("#lv_box").innerHTML=`<div class="kxh" style="margin-top:4px">${E(tr("Οφειλές έως και {m}",{m:mL}))}</div>
        <div class="kxcard">${c.owe.length?c.owe.map(x=>`<div class="kxkv"><span>${E(kIsLbl(x.i))}</span><b style="color:var(--red)">${money(x.o)}</b></div>`).join("")+`<div class="kxkv"><span><b>${E(T("Σύνολο"))}</b></span><b style="color:var(--red)">${money(c.tot)}</b></div>`:`<div class="kxkv"><span style="color:var(--green);font-weight:700">✓ ${E(tr("Δεν υπάρχει υπόλοιπο."))}</span></div>`}</div>
        ${c.est?`<p class="note">ℹ ${E(tr("Για τις {d} μέρες του μήνα που δεν έχει εκδοθεί ακόμα: περίπου {a} (με βάση τον τελευταίο μήνα). Είναι μόνο εκτίμηση.",{d:c.est.d,a:money(c.est.a)}))}</p>`:""}
        ${c.tot>.004?`<button type="button" class="btn amber" data-lvpay="1" style="width:100%;margin-top:6px">💶 ${E(tr("Εξόφληση"))} · ${money(c.tot)}</button>`:""}
        <button type="button" class="btn ${c.tot>.004?"ghost":"amber"}" data-lvpdf="1" style="width:100%;margin-top:8px;${c.tot>.004?"border:1.5px solid var(--line)":""}">${E(c.tot>.004?tr("📄 Εκκαθάριση"):tr("📄 Βεβαίωση εξόφλησης"))}</button>`};
    openSheet({title:"🚪 "+E(a.code)+(kAptName(a)?" · "+E(kAptName(a)):""),cancelLabel:T("Πίσω"),onCancel:back||null,body:`
      <label for="lv_d">${E(tr("Ημερομηνία αποχώρησης"))}</label><input id="lv_d" type="date" value="${date}">
      <div id="lv_box"></div>
      <button type="button" class="btn ghost" data-act="kApt" data-id="${t}" data-apt="${aid}" style="width:100%;margin-top:8px;border:1.5px solid var(--line)">${E(tr("✏️ Αλλαγή ενοίκου / ιδιοκτήτη"))}</button>`});
    draw();
    $("#lv_d").onchange=e=>{date=e.target.value||today();draw()};
    $("#shBody").addEventListener("click",ev=>{
      if(ev.target.closest("[data-lvpay]")){const c=leaveCalc(t,aid,date);if(!c.owe.length)return;kPay(t,c.owe[0].i,aid,()=>leaveSheet(t,aid,back));setTimeout(()=>{const x=document.getElementById("kq_a");x&&(x.value=String(c.tot).replace(".",","))},40);return}
      if(ev.target.closest("[data-lvpdf]"))leavePdf(t,aid,date);
    });
  }
  function leavePdf(t,aid,date){
    const a=kApt(t,aid),c=leaveCalc(t,aid,date),p=kPayer(a)||{},bld=D(t).bld,mL=c.lastYm?kMonthLbl(c.lastYm):"—",rows=[];
    const c2=[652,200];
    rows.push(R.row([426,426],[T("Διαμέρισμα")+" "+a.code+(a.floor?" · "+a.floor:""),(p.name||kAptName(a)||"")],{h:44,b:1,bg:"#F7F9FB"}));
    rows.push(R.gap(14));
    if(c.tot>.004){
      rows.push(R.text(tr("Υπόλοιπο προς πληρωμή για το διαμέρισμα {c} έως και {m}:",{c:a.code,m:mL}),{s:16}));
      c.owe.forEach(x=>rows.push(R.row(c2,[kIsLbl(x.i),kN2(x.o)],{red:[1]})));
      rows.push(R.row(c2,[T("Σύνολο"),kN2(c.tot)],{b:1,bg:"#F4F6F8",red:[1]}));
      if(c.est)rows.push(R.gap(6)),rows.push(R.text(tr("Για τις {d} μέρες του μήνα που δεν έχει εκδοθεί ακόμα: περίπου {a} (με βάση τον τελευταίο μήνα). Είναι μόνο εκτίμηση.",{d:c.est.d,a:money(c.est.a)}),{s:13,c:docTheme().sub}));
      bld.iban&&(rows.push(R.gap(6)),rows.push(R.text(`IBAN: ${bld.iban}${bld.bank?" ("+bld.bank+")":""}${bld.holder?" · "+T("Δικαιούχος")+": "+bld.holder:""}`,{s:14})));
    }else rows.push(R.text(tr("Βεβαιώνεται ότι για το διαμέρισμα {c} δεν υπάρχει καμία οφειλή κοινοχρήστων έως και {m}.",{c:a.code,m:mL}),{s:17,b:1}));
    rows.push(R.gap(8));rows.push(R.text(tr("Ημερομηνία αποχώρησης")+": "+fmtD(date),{s:14,c:docTheme().sub}));
    rows.push(R.sign(bld.mgr||""));
    const ttl=c.tot>.004?tr("ΕΚΚΑΘΑΡΙΣΗ ΚΟΙΝΟΧΡΗΣΤΩΝ"):tr("ΒΕΒΑΙΩΣΗ ΕΞΟΦΛΗΣΗΣ ΚΟΙΝΟΧΡΗΣΤΩΝ");
    showPdf(mk(t,ttl,fmtD(today()),rows),`${c.tot>.004?"ekkatharisi":"vevaiosi-exoflisis"}-${kFileSafe(a.code)}-${date}.pdf`,ttl+" · "+a.code);
  }

  /* ================= 5) ΨΗΦΟΦΟΡΙΕΣ ================= */
  const pollW=(t,aid)=>{try{return+kShE(D(t).apts,kApt(t,aid)).gen||0}catch{return 0}};
  function pollRes(t,p){const A=realApts(t),totW=rnd(A.reduce((s,a)=>s+pollW(t,a.id),0)),r=p.opts.map(()=>({n:0,w:0}));let vn=0,vw=0;A.forEach(a=>{const v=(p.votes||{})[a.id];if(v==null||!r[v])return;r[v].n++;r[v].w=rnd(r[v].w+pollW(t,a.id));vn++;vw=rnd(vw+pollW(t,a.id))});return{r,vn,vw,n:A.length,totW}}
  const MAJ=[["abs","Απόλυτη: πάνω από το 50% όλων των χιλιοστών"],["simple","Απλή: πάνω από το 50% των χιλιοστών όσων ψήφισαν"],["t23","2/3 όλων των χιλιοστών"],["t34","3/4 όλων των χιλιοστών"],["unan","Ομοφωνία (όλοι)"]];
  const isAbst=o=>/^(αποχή|λευκό|abstain|abstention|enthaltung|abstención|astensione|abținere|abstenim|въздържал се)$/i.test(String(o).trim())||String(o).trim()===tr("Αποχή");
  function pollVerdict(t,p){
    const s=pollRes(t,p),useW=s.totW>0,val=i=>useW?s.r[i].w:s.r[i].n,TOT=useW?s.totW:s.n,VOT=useW?s.vw:s.vn,maj=p.maj||"abs";
    const C=p.opts.map((o,i)=>i).filter(i=>!isAbst(p.opts[i]));
    let best=-1,bv=-1,tie=!1;C.forEach(i=>{const v=val(i);if(v>bv+1e-9){best=i;bv=v;tie=!1}else if(Math.abs(v-bv)<1e-9)tie=!0});
    const base=maj==="simple"?VOT:TOT,need=maj==="t23"?TOT*2/3:maj==="t34"?TOT*3/4:maj==="unan"?TOT:base/2,strict=maj==="abs"||maj==="simple";
    const ok=best>=0&&!tie&&bv>0&&(strict?bv>need+1e-9:bv>=need-1e-9);
    const left=rnd(TOT-VOT),canChange=!p.closed&&left>0;
    const fmt=x=>useW?kN2(x):String(Math.round(x*100)/100),pct=base>0?Math.round(bv/base*1000)/10:0;
    const req=(strict?tr("πάνω από {x} ‰",{x:fmt(need)}):tr("τουλάχιστον {x} ‰",{x:fmt(need)})).replace(" ‰",useW?" ‰":"");
    let head,cls;
    if(ok&&(!canChange||maj!=="simple")){head=tr("✓ ΑΠΟΦΑΣΙΣΤΗΚΕ: «{o}»",{o:p.opts[best]});cls="ok"}
    else if(canChange){head=best>=0&&!tie&&bv>0?tr("⏳ Μέχρι στιγμής: «{o}» προηγείται",{o:p.opts[best]}):tr("⏳ Δεν υπάρχει ακόμα απόφαση");cls="wait"}
    else{head=tr("✕ ΔΕΝ ΣΧΗΜΑΤΙΣΤΗΚΕ ΑΠΟΦΑΣΗ");cls="no"}
    const det=best>=0?tr("{w} ‰ από {t} ‰ ({p}%) · χρειάζονται {r}",{w:fmt(bv),t:fmt(base),p:String(pct).replace(".",","),r:req}).replace(/ ‰/g,useW?" ‰":"")+(tie?" · "+tr("ισοψηφία"):""):"";
    return{ok,head,det,cls,maj,majLbl:tr((MAJ.find(m=>m[0]===maj)||MAJ[0])[1])};
  }
  const verdictBox=v=>`<div style="margin:0 0 10px;padding:12px 14px;border-radius:14px;border:2px solid ${v.cls==="ok"?"var(--green)":v.cls==="no"?"var(--red)":"#E7B416"};background:${v.cls==="ok"?"color-mix(in srgb,var(--green) 10%,var(--card))":v.cls==="no"?"color-mix(in srgb,var(--red) 8%,var(--card))":"rgba(245,190,40,.12)"}"><div style="font-weight:900;font-size:17px;color:${v.cls==="ok"?"var(--green)":v.cls==="no"?"var(--red)":"var(--ink)"}">${E(v.head)}</div>${v.det?`<div style="font-size:13.5px;margin-top:4px">${E(v.det)}</div>`:""}<div class="note" style="margin:4px 0 0">${E(tr("Απαιτούμενη πλειοψηφία"))}: ${E(v.majLbl)}</div></div>`;
  function pollList(t){
    const L=arr(t,"polls").slice().reverse();
    openSheet({title:tr("🗳 Ψηφοφορίες"),cancelLabel:T("Πίσω"),body:`
      ${L.length?L.map(p=>{const s=pollRes(t,p);return`<div class="kxrow ${p.closed?"done":""}" data-poll="${p.id}" role="button"><span style="font-size:22px">🗳</span><div class="g"><b>${E(p.q)}</b><small>${E(fmtD(p.at))} · ${E(p.closed?tr("έκλεισε"):tr("ανοιχτή"))} · ${s.vn}/${s.n}</small><small style="font-weight:800;color:${(v=>v.cls==="ok"?"var(--green)":v.cls==="no"?"var(--red)":"var(--muted)")(pollVerdict(t,p))}">${E(pollVerdict(t,p).head)}</small>${p.dec?`<small>${E(p.dec)}</small>`:""}</div><span class="note">›</span></div>`}).join(""):`<p class="note" style="margin-top:0">${E(tr("Καμία ψηφοφορία ακόμα."))}</p>`}
      <button type="button" class="btn amber" data-pollnew="1" style="width:100%;margin-top:6px">${E(tr("＋ Νέα ψηφοφορία"))}</button>`});
    $("#shBody").onclick=ev=>{const n=ev.target.closest("[data-pollnew]");if(n){pollNew(t);return}const p=ev.target.closest("[data-poll]");p&&pollView(t,p.dataset.poll)};
  }
  function pollNew(t){
    openSheet({title:tr("＋ Νέα ψηφοφορία"),cancelLabel:T("Πίσω"),onCancel:()=>pollList(t),saveLabel:T("Αποθήκευση"),body:`
      <label for="pl_q">${E(tr("Ερώτηση"))}</label><textarea id="pl_q" rows="2" maxlength="300" placeholder="${E(tr("π.χ. Βάφουμε την είσοδο με κόστος 1.200 €;"))}"></textarea>
      <label for="pl_o">${E(tr("Επιλογές (μία σε κάθε γραμμή)"))}</label><textarea id="pl_o" rows="3">${E([T("Ναι"),T("Όχι"),tr("Αποχή")].join("\n"))}</textarea>
      <label for="pl_m">${E(tr("Απαιτούμενη πλειοψηφία"))}</label><select id="pl_m">${MAJ.map(([k,l])=>`<option value="${k}">${E(tr(l))}</option>`).join("")}</select>
      <p class="note">⚠ ${E(tr("Ποια πλειοψηφία χρειάζεται για κάθε θέμα το ορίζουν ο κανονισμός της πολυκατοικίας και ο νόμος. Έλεγξέ τον πριν θεωρήσεις μια απόφαση οριστική."))}</p>`,
      onSave:()=>{const q=val("pl_q").trim(),o=val("pl_o").split("\n").map(s=>s.trim()).filter(Boolean).slice(0,8);if(!q||o.length<2){toast(tr("Ερώτηση")+"?");return!1}const p={id:uid(),q,opts:o,at:today(),votes:{},maj:val("pl_m")||"abs"};arr(t,"polls").push(p);persist();setTimeout(()=>pollView(t,p.id),0);return"replaced"}});
  }
  function pollView(t,id){
    const p=arr(t,"polls").find(x=>x.id===id);if(!p)return pollList(t);
    const A=realApts(t),s=pollRes(t,p),vd=pollVerdict(t,p);
    openSheet({title:"🗳 "+E(p.q),cancelLabel:T("Πίσω"),onCancel:()=>pollList(t),body:`
      ${verdictBox(vd)}
      ${p.closed?"":`<label for="pv_m" style="margin-top:0">${E(tr("Απαιτούμενη πλειοψηφία"))}</label><select id="pv_m">${MAJ.map(([k,l])=>`<option value="${k}" ${(p.maj||"abs")===k?"selected":""}>${E(tr(l))}</option>`).join("")}</select>`}
      <div class="kxh">${E(tr("Αποτέλεσμα"))}</div>
      <div class="kxcard">${p.opts.map((o,i)=>`<div style="padding:6px 0"><div style="display:flex;justify-content:space-between;gap:8px"><b>${E(o)}</b><span>${s.r[i].n} ${E(tr("ψήφοι"))} · ${kN2(s.r[i].w)} ‰</span></div><div class="kxbar"><i style="width:${s.totW>0?Math.round(s.r[i].w/s.totW*100):(s.n?Math.round(s.r[i].n/s.n*100):0)}%"></i></div></div>`).join("")}
        <p class="note" style="margin:2px 0 6px">${E(tr("Ψήφισαν {n} από {m} διαμερίσματα · {p} από {q} ‰",{n:s.vn,m:s.n,p:kN2(s.vw),q:kN2(s.totW)}))}</p>${p.dec?`<p style="margin:0 0 6px"><b>${E(tr("Απόφαση"))}:</b> ${E(p.dec)}</p>`:""}</div>
      <div class="kxh">${E(tr("Ψήφοι ανά διαμέρισμα"))}</div>
      ${A.map(a=>`<div class="kxvote"><span title="${E(kAptName(a))}">${E(a.code)}</span><div class="kxchips">${p.opts.map((o,i)=>`<button type="button" ${p.closed?"disabled":""} data-pv="${a.id}|${i}" class="${(p.votes||{})[a.id]===i?"on":""}">${E(o)}</button>`).join("")}</div></div>`).join("")}
      <div style="display:grid;gap:8px;margin-top:12px">
        <button type="button" class="btn ghost" data-pres="1" style="border:1.5px solid var(--line)">${E(tr("📨 Στείλε το αποτέλεσμα"))}</button>
        ${p.closed?"":`<button type="button" class="btn ghost" data-psend="1" style="border:1.5px solid var(--line)">${E(tr("📨 Στείλε την ερώτηση"))}</button><button type="button" class="btn ghost" data-pclose="1" style="border:1.5px solid var(--line)">${E(tr("🔒 Κλείσιμο με απόφαση"))}</button>`}
        <button type="button" class="btn amber" data-ppdf="1">${E(tr("📄 Πρακτικό"))}</button>
        <button type="button" class="btn ghost small" data-pdel="1" style="color:var(--red)">🗑 ${E(T("Σβήσιμο"))}</button></div>`});
    const pm=$("#pv_m");pm&&(pm.onchange=()=>{p.maj=pm.value;persist();const sc=$("#shBody").scrollTop;pollView(t,id);$("#shBody").scrollTop=sc});
    $("#shBody").onclick=async ev=>{
      const v=ev.target.closest("[data-pv]");if(v&&!p.closed){const[aid,i]=v.dataset.pv.split("|");p.votes=p.votes||{};p.votes[aid]===+i?delete p.votes[aid]:p.votes[aid]=+i;persist();const sc=$("#shBody").scrollTop;pollView(t,id);$("#shBody").scrollTop=sc;return}
      if(ev.target.closest("[data-psend]")){const msg=`🏢 ${kBldNm(D(t).bld)} — 🗳 ${p.q}\n\n${tr("Απάντησε με τον αριθμό της επιλογής σου:")}\n${p.opts.map((o,i)=>`${i+1}. ${o}`).join("\n")}`;try{if(navigator.share){await navigator.share({text:msg});return}}catch(e){if(e&&e.name==="AbortError")return}try{await navigator.clipboard.writeText(msg);toast(T("Το μήνυμα αντιγράφηκε· επικόλλησέ το στο Viber, στο WhatsApp ή σε SMS."))}catch{}return}
      if(ev.target.closest("[data-pres]")){const v=pollVerdict(t,p),s2=pollRes(t,p);const msg=`🏢 ${kBldNm(D(t).bld)} — 🗳 ${tr("Αποτέλεσμα ψηφοφορίας")}\n${p.q}\n\n${v.head}\n${v.det}\n\n${p.opts.map((o,i)=>`${o}: ${s2.r[i].n} ${tr("ψήφοι")} · ${kN2(s2.r[i].w)} ‰`).join("\n")}${p.dec?"\n\n"+tr("Απόφαση")+": "+p.dec:""}`;try{if(navigator.share){await navigator.share({text:msg});return}}catch(e){if(e&&e.name==="AbortError")return}try{await navigator.clipboard.writeText(msg);toast(T("Το μήνυμα αντιγράφηκε· επικόλλησέ το στο Viber, στο WhatsApp ή σε SMS."))}catch{}return}
      if(ev.target.closest("[data-pclose]")){const v0=pollVerdict(t,Object.assign({},p,{closed:1}));kAsk({title:tr("🔒 Κλείσιμο με απόφαση"),html:`${verdictBox(v0)}<label for="kq_dec">${E(tr("Απόφαση"))}</label><textarea id="kq_dec" rows="3">${E(v0.ok?v0.head.replace(/^✓\s*/,""):"")}</textarea>`,btns:[["ok","✓ "+T("Αποθήκευση"),"amber"],["no","‹ "+T("Πίσω"),"ghost"]],cb:(b,vals)=>{if(b!=="ok")return;p.closed=1;p.dec=String(vals.kq_dec||"").trim();p.closedAt=today();persist();pollView(t,id)}});return}
      if(ev.target.closest("[data-ppdf]")){pollPdf(t,p);return}
      if(ev.target.closest("[data-pdel]")){const L=arr(t,"polls"),i=L.indexOf(p);L.splice(i,1);persist();pollList(t);undoToast("🗑",()=>{L.splice(i,0,p);persist();pollList(t)})}
    };
  }
  function pollPdf(t,p){
    const s=pollRes(t,p),A=realApts(t),rows=[],c3=[452,200,200];
    rows.push(R.text(tr("Ερώτηση")+": "+p.q,{s:18,b:1}));rows.push(R.text(T("Ημερομηνία")+": "+fmtD(p.at)+(p.closedAt?" – "+fmtD(p.closedAt):""),{s:14,c:docTheme().sub}));
    const vd=pollVerdict(t,p),col=vd.cls==="ok"?"#1E7B4F":vd.cls==="no"?KC.red:"#9A6B00",bg=vd.cls==="ok"?"#E6F4EC":vd.cls==="no"?"#FBE9E7":"#FFF6DA";
    rows.push(R.gap(6));
    rows.push({h:104,draw(c,y){kBox(c,24,y,852,94,bg,col);c.save();c.strokeStyle=col;c.lineWidth=3;c.strokeRect(25.5,y+1.5,849,91);c.restore();kDrawTx(c,vd.head,450,y+36,{b:1,s:24,a:"center",c:col,w:820});vd.det&&kDrawTx(c,vd.det,450,y+62,{s:15,a:"center",w:820});kDrawTx(c,tr("Απαιτούμενη πλειοψηφία")+": "+vd.majLbl,450,y+84,{s:13,a:"center",c:docTheme().sub,w:820})}});
    rows.push(R.title(tr("Αποτέλεσμα")));rows.push(R.row(c3,["",tr("ψήφοι"),"‰"],{head:1}));
    p.opts.forEach((o,i)=>rows.push(R.row(c3,[o,String(s.r[i].n),kN2(s.r[i].w)],{b:1})));
    rows.push(R.text(tr("Ψήφισαν {n} από {m} διαμερίσματα · {p} από {q} ‰",{n:s.vn,m:s.n,p:kN2(s.vw),q:kN2(s.totW)}),{s:14,c:docTheme().sub}));
    if(p.dec){rows.push(R.title(tr("Απόφαση")));rows.push(R.text(p.dec,{s:16,b:1}))}
    rows.push(R.title(tr("Ψήφοι ανά διαμέρισμα")));const c2=[452,400];
    A.forEach(a=>{const v=(p.votes||{})[a.id];rows.push(R.row(c2,[a.code+" · "+kN2(pollW(t,a.id))+" ‰",v!=null?p.opts[v]:"—"]))});
    rows.push(R.sign(D(t).bld.mgr||""));
    showPdf(mk(t,tr("ΠΡΑΚΤΙΚΟ ΨΗΦΟΦΟΡΙΑΣ"),fmtD(p.at),rows),`praktiko-psifoforias-${p.at}.pdf`,tr("ΠΡΑΚΤΙΚΟ ΨΗΦΟΦΟΡΙΑΣ"));
  }

  /* ================= 6) ΑΙΤΗΜΑΤΑ / ΒΛΑΒΕΣ ================= */
  let reqAll=!1;
  function reqSheet(t){
    const A=realApts(t),L=arr(t,"reqs").slice().sort((a,b)=>(a.done?1:0)-(b.done?1:0)||String(b.at).localeCompare(String(a.at))),V=reqAll?L:L.filter(x=>!x.done);
    openSheet({title:tr("🛠 Αιτήματα"),cancelLabel:T("Πίσω"),body:`
      <div class="kxchips"><button type="button" data-rf="0" class="${reqAll?"":"on"}">${E(tr("Ανοιχτά"))} (${L.filter(x=>!x.done).length})</button><button type="button" data-rf="1" class="${reqAll?"on":""}">${E(tr("Όλα"))} (${L.length})</button></div>
      ${V.length?V.map(x=>{const a=x.apt&&A.find(z=>z.id===x.apt);return`<div class="kxrow ${x.done?"done":""}"><div class="g" data-red="${x.id}" role="button"><b>${x.done?"✓ ":""}${E(x.title)}</b><small>${E(fmtD(x.at))}${a?" · "+E(a.code):""}${x.note?" · "+E(x.note):""}${x.done?" · "+E(tr("έγινε {d}",{d:fmtD(x.done)})):""}</small></div><button type="button" class="kxbtn ${x.done?"":"ok"}" data-rdone="${x.id}">${x.done?"↩":E(tr("✓ Έγινε"))}</button></div>`}).join(""):`<p class="note">${E(tr("Κανένα αίτημα."))}</p>`}
      <button type="button" class="btn amber" data-rnew="1" style="width:100%;margin-top:6px">${E(tr("＋ Νέο αίτημα"))}</button>`});
    $("#shBody").onclick=ev=>{
      const f=ev.target.closest("[data-rf]");if(f){reqAll=f.dataset.rf==="1";reqSheet(t);return}
      if(ev.target.closest("[data-rnew]")){reqForm(t,null);return}
      const e=ev.target.closest("[data-red]");if(e){reqForm(t,e.dataset.red);return}
      const d=ev.target.closest("[data-rdone]");if(d){const x=arr(t,"reqs").find(z=>z.id===d.dataset.rdone);if(x){x.done=x.done?"":today();persist();reqSheet(t)}}
    };
  }
  function reqForm(t,id){
    const L=arr(t,"reqs"),x=id?L.find(z=>z.id===id):null,o=Object.assign({title:"",apt:"",note:""},x||{}),A=realApts(t);
    openSheet({title:"🛠 "+(x?E(x.title):tr("＋ Νέο αίτημα")),cancelLabel:T("Πίσω"),onCancel:()=>reqSheet(t),saveLabel:T("Αποθήκευση"),body:`
      <label for="rq_t">${E(tr("Τι χρειάζεται"))}</label><input id="rq_t" value="${E(o.title)}" maxlength="120" placeholder="${E(tr("π.χ. Καμένη λάμπα στον 2ο όροφο"))}">
      <label for="rq_a">${E(tr("Από διαμέρισμα"))}</label><select id="rq_a"><option value="">${E(tr("—"))}</option>${A.map(a=>`<option value="${a.id}" ${o.apt===a.id?"selected":""}>${E(a.code)}${kAptName(a)?" · "+E(kAptName(a)):""}</option>`).join("")}</select>
      <label for="rq_n">${E(T("Σημείωση"))}</label><textarea id="rq_n" rows="2" maxlength="400">${E(o.note)}</textarea>
      ${x?`<button type="button" class="btn ghost" id="rq_del" style="width:100%;margin-top:14px;border:1.5px solid var(--line);color:var(--red)">🗑 ${E(T("Σβήσιμο"))}</button>`:""}`,
      onSave:()=>{const ti=val("rq_t").trim();if(!ti){toast(tr("Τι χρειάζεται")+"?");return!1}const r=Object.assign(x||{id:uid(),at:today(),done:""},{title:ti,apt:val("rq_a"),note:val("rq_n").trim()});if(!x)L.push(r);persist();setTimeout(()=>reqSheet(t),0);return"replaced"}});
    const dl=$("#rq_del");dl&&(dl.onclick=()=>{const i=L.indexOf(x);L.splice(i,1);persist();reqSheet(t);undoToast("🗑",()=>{L.splice(i,0,x);persist();reqSheet(t)})});
  }
  const reqOpen=t=>{try{return arr(t,"reqs").filter(x=>!x.done).length}catch{return 0}};

  /* ================= 7) ΠΑΡΑΣΤΑΤΙΚΑ ΣΤΗΝ ΑΠΟΣΤΟΛΗ ================= */
  const ATT=[];
  try{
    const os=navigator.share&&navigator.share.bind(navigator);
    if(os)Object.defineProperty(navigator,"share",{configurable:!0,writable:!0,value:function(data){
      try{if(ATT.length&&data&&Array.isArray(data.files)&&data.files.some(f=>/^eidopoiitirio/.test(f.name||""))){const nd=Object.assign({},data,{files:data.files.concat(ATT)});if(!navigator.canShare||navigator.canShare(nd))return os(nd)}}catch{}
      return os(data)}});
  }catch{}
  function attBox(){return`<div class="kxatt" id="kxatt"><b>${E(tr("📎 Παραστατικά"))}${ATT.length?` · ${ATT.length}`:""}</b><div class="note" style="margin:4px 0 8px">${E(tr("Φωτογραφίες λογαριασμών (ΔΕΗ, νερό, τιμολόγια) που θα φύγουν μαζί με το ειδοποιητήριο, για διαφάνεια. Κρατιούνται μέχρι να κλείσεις την εφαρμογή."))}</div>
    ${ATT.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${ATT.map(f=>`<span class="kxbtn" style="font-weight:600">${/pdf$/i.test(f.name)?"📄":"🖼"} ${E(f.name.slice(0,18))}</span>`).join("")}</div>`:""}
    <label class="kxbtn" style="display:inline-block">${E(tr("＋ Πρόσθεσε"))}<input type="file" id="kxattf" accept="image/*,application/pdf" multiple hidden></label> ${ATT.length?`<button type="button" class="kxbtn" id="kxattc">${E(tr("Καθάρισε"))}</button>`:""}</div>`}
  function attMount(){const s=document.getElementById("kb_send");if(!s||document.getElementById("kxatt"))return;if(!kPdfCan())return;const w=document.createElement("div");w.innerHTML=attBox();const box=w.firstElementChild;const host=s.closest(".sheet")?.querySelector("#shBody")||s.parentNode;host.insertBefore(box,host.firstChild);attBind()}
  function attBind(){const f=document.getElementById("kxattf");f&&(f.onchange=e=>{[...(e.target.files||[])].slice(0,6).forEach(x=>ATT.push(x));attRefresh()});const c=document.getElementById("kxattc");c&&(c.onclick=()=>{ATT.length=0;attRefresh()})}
  function attRefresh(){const b=document.getElementById("kxatt");if(!b)return;const w=document.createElement("div");w.innerHTML=attBox();b.replaceWith(w.firstElementChild);attBind()}

  /* ================= 8) PDF ΙΣΤΟΡΙΚΟΥ ================= */
  window.kHistPdf=function(t,year,debtOnly){
    const e=D(t),all=e.issues.slice().sort((a,b)=>String(b.ym).localeCompare(String(a.ym))),L0=year?all.filter(i=>!i.opening&&String(i.ym).startsWith(year)):all;
    let A=realApts(t).filter(a=>L0.some(i=>i.rows.some(r=>r.apt===a.id&&+r.amount>0)));
    if(debtOnly)A=A.filter(a=>L0.some(i=>kRowOwe(i,a.id)>.004));
    const rows=[],N=7;
    for(let s=0;s<L0.length;s+=N){
      const L=L0.slice(s,s+N),w0=852-140*L.length,cols=[Math.max(140,w0)].concat(L.map(()=>140)).slice(0,L.length+1);
      const f=cols.reduce((a,b)=>a+b,0);if(f>852)cols[0]-=f-852;
      rows.push(R.row(cols,[tr("Διαμ.")].concat(L.map(i=>(kKind(i)==="heat"?"🔥 ":"")+(i.opening?tr("Παλιό"):kMonthLbl(i.ym)))),{head:1,s:12}));
      A.forEach(a=>{const vals=[a.code],red=[];L.forEach((i,j)=>{const r=i.rows.find(x=>x.apt===a.id);if(!r){vals.push("—");return}const o=kRowOwe(i,a.id);vals.push(kN2(r.amount)+(o>.004?"":" ✓"));o>.004&&red.push(j+1)});rows.push(R.row(cols,vals,{red,s:13}))});
      rows.push(R.row(cols,[T("Σύνολο")].concat(L.map(i=>kN2(i.rows.reduce((q,r)=>q+r.amount,0)))),{b:1,bg:"#F4F6F8",s:13}));
      rows.push(R.gap(16));
    }
    rows.push(R.text(tr("✓ = εξοφλήθηκε · κόκκινο = χρωστάει ακόμα"),{s:12,c:docTheme().sub}));
    showPdf(mk(t,tr("ΙΣΤΟΡΙΚΟ ΧΡΕΩΣΕΩΝ"),year||fmtD(today()),rows),`istoriko-xreoseon-${year||today()}.pdf`,tr("ΙΣΤΟΡΙΚΟ ΧΡΕΩΣΕΩΝ"));
  };

  /* ================= 🔎 ΑΝΑΖΗΤΗΣΗ ΔΙΑΜΕΡΙΣΜΑΤΟΣ ================= */
  const LAT={a:"α",b:"β",e:"ε",z:"ζ",h:"η",i:"ι",k:"κ",m:"μ",n:"ν",o:"ο",p:"ρ",t:"τ",x:"χ",y:"υ"};
  const nq=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ς/g,"σ").replace(/[a-z]/g,c=>LAT[c]||c).replace(/\s+/g," ").trim();
  function aptFind(t,q){
    const e=D(t),Q=nq(q),dig=String(q).replace(/\D/g,"");if(!Q)return[];
    const out=[];
    e.apts.forEach(a=>{
      const code=nq(a.code),names=[kAptName(a),a.own&&a.own.name,a.ten&&a.ten.name,(kPayer(a)||{}).name].filter(Boolean).map(nq),phones=[a.own&&a.own.phone,a.ten&&a.ten.phone,(kPayer(a)||{}).phone].filter(Boolean).map(x=>String(x).replace(/\D/g,""));
      let sc=0;
      if(code===Q)sc=100;else if(code.replace(/\s/g,"")===Q.replace(/\s/g,""))sc=95;else if(code.startsWith(Q))sc=70;
      else if(names.some(n=>n.split(" ").some(w=>w.startsWith(Q))))sc=60;else if(names.some(n=>n.includes(Q)))sc=40;
      else if(dig.length>=3&&phones.some(p=>p.includes(dig)))sc=50;
      if(sc)out.push({a,sc,park:kOfOk(e.apts,a)});
    });
    return out.sort((x,y)=>y.sc-x.sc||(x.park-y.park)||String(x.a.code).localeCompare(String(y.a.code),"el",{numeric:!0})).slice(0,8);
  }
  function aptResHTML(t,q){
    const R0=aptFind(t,q);if(!String(q).trim())return"";
    if(!R0.length)return`<div style="padding:10px 12px" class="note">${E(tr("Δεν βρέθηκε διαμέρισμα."))}</div>`;
    return R0.map(({a,park})=>{const o=kOwe(t,a.id);return`<button type="button" data-kxopen="${t}|${a.id}"><b>${park?"🅿️ ":"🏠 "}${E(a.code)}</b><span>${E(kAptName(a)||"")}</span>${o>.004?`<em style="color:var(--red)">${money(o)}</em>`:`<em style="color:var(--green)">✓</em>`}</button>`}).join("");
  }
  document.addEventListener("input",ev=>{const i=ev.target.closest&&ev.target.closest("input[data-kxq]");if(!i)return;const r=i.parentNode.querySelector(".kxres");r&&(r.innerHTML=aptResHTML(i.dataset.kxq,i.value))},!0);
  document.addEventListener("keydown",ev=>{const i=ev.target.closest&&ev.target.closest("input[data-kxq]");if(!i||ev.key!=="Enter")return;ev.preventDefault();const f=aptFind(i.dataset.kxq,i.value)[0];if(f){i.blur();kAptCard(i.dataset.kxq,f.a.id)}},!0);

  /* ================= 🔍 ΚΙΝΗΣΕΙΣ ΠΙΣΩ ΑΠΟ ΕΝΑ ΠΟΣΟ (παντού) ================= */
  window.kEntList=function(t,get,title,back){
    if(typeof pBookId!="undefined"&&pBookId!==t){try{setBook(t);render()}catch{}}
    const L=(typeof get=="function"?get():get)||[],again=()=>kEntList(t,get,title,back);
    const tot=rnd(L.reduce((s,e)=>s+(pIn(e)?1:-1)*(+e.amount||0),0));
    openSheet({title,cancelLabel:back?"‹ "+T("Πίσω"):T("Κλείσιμο"),onCancel:back?()=>setTimeout(back,0):null,body:L.length?`<p class="note" style="margin-top:0">${E(tr("Πάτα μια κίνηση για διόρθωση ή σβήσιμο."))} · ${T("Σύνολο")} <b>${money(Math.abs(tot))}</b></p>`+L.slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))).map(e=>{let nm="";try{nm=pKName(e.kind)}catch{}return`<button type="button" class="kxrow" data-kxent="${E(e.id)}" style="width:100%;font:inherit;color:var(--ink);text-align:left"><div class="g"><b>${E(fmtD(String(e.date).slice(0,10)))}${e.sub?" · "+E(e.sub):""}</b><small>${E([nm,e.note].filter(Boolean).join(" · "))}${e.createdAt?" · ✍️ "+E(new Date(e.createdAt).toLocaleDateString(LOC())):""}</small></div><b style="color:${pIn(e)?"var(--green)":"var(--red)"};white-space:nowrap">${pIn(e)?"+":"−"}${money(e.amount)}</b><span style="color:var(--muted)">✏️</span></button>`}).join(""):`<div class="empty">${T("Καμία κίνηση σε αυτό το διάστημα.")}</div>`});
    $("#shBody").onclick=ev=>{const b=ev.target.closest("[data-kxent]");if(!b)return;const e=withBook(t,()=>(PB().ent||[]).find(x=>x.id===b.dataset.kxent));if(!e)return;try{pAfterSet(again)}catch{}pEntryForm(e,e.dir,{__back:()=>{try{pAfterSet(null)}catch{}again()}})};
  };


  /* ================= ✍️ ΑΠΟΔΕΙΞΕΙΣ ΓΙΑ ΕΙΣΠΡΑΞΗ ΣΤΟ ΧΕΙΡΙ (1.9.128) =================
     Τυπώνονται από πριν, 3 ανά Α4, πράσινες (τα ειδοποιητήρια είναι κίτρινα, 2 ανά Α4).
     Αριστερά το στέλεχος που μένει στον διαχειριστή, δεξιά η απόδειξη που παίρνει όποιος πλήρωσε. */
  ((o)=>{for(const k in o)if(!(k in TR))TR[k]=o[k]})({
    "Αποδείξεις για είσπραξη στο χέρι (PDF, 3 ανά σελίδα, με στέλεχος)":L8("Receipts to collect by hand (PDF, 3 per page, with stub)","Разписки за събиране на ръка (PDF, 3 на страница, с кочан)","Quittungen zum Kassieren von Hand (PDF, 3 pro Seite, mit Abschnitt)","Recibos para cobrar a mano (PDF, 3 por página, con matriz)","Reçus à encaisser à la main (PDF, 3 par page, avec talon)","Ricevute da incassare a mano (PDF, 3 per pagina, con matrice)","Chitanțe pentru încasare de mână (PDF, 3 pe pagină, cu cotor)","Fatura për arkëtim me dorë (PDF, 3 për faqe, me rrënjë)"),
    "ΣΤΕΛΕΧΟΣ":L8("STUB","КОЧАН","ABSCHNITT","MATRIZ","TALON","MATRICE","COTOR","RRËNJA"),
    "μένει στον διαχειριστή":L8("kept by the manager","остава при домоуправителя","bleibt beim Verwalter","queda al administrador","reste au gestionnaire","resta all'amministratore","rămâne la administrator","mbetet te administratori"),
    "ΑΠΟΔΕΙΞΗ ΕΙΣΠΡΑΞΗΣ ΚΟΙΝΟΧΡΗΣΤΩΝ":L8("SHARED EXPENSES RECEIPT","РАЗПИСКА ЗА ОБЩИ РАЗХОДИ","QUITTUNG NEBENKOSTEN","RECIBO DE GASTOS COMUNES","REÇU DE CHARGES COMMUNES","RICEVUTA SPESE CONDOMINIALI","CHITANȚĂ CHELTUIELI COMUNE","FATURË SHPENZIMESH TË PËRBASHKËTA"),
    "ΑΠΟΔΕΙΞΗ ΕΙΣΠΡΑΞΗΣ ΘΕΡΜΑΝΣΗΣ":L8("HEATING RECEIPT","РАЗПИСКА ЗА ОТОПЛЕНИЕ","QUITTUNG HEIZUNG","RECIBO DE CALEFACCIÓN","REÇU DE CHAUFFAGE","RICEVUTA RISCALDAMENTO","CHITANȚĂ ÎNCĂLZIRE","FATURË NGROHJEJE"),
    "Αρ.":L8("No.","№","Nr.","N.º","N°","N.","Nr.","Nr."),
    "Διαμέρισμα":null,
    "Από":L8("From","От","Von","De","De","Da","De la","Nga"),
    "Ποσό μήνα":L8("Amount for the month","Сума за месеца","Monatsbetrag","Importe del mes","Montant du mois","Importo del mese","Suma lunii","Shuma e muajit"),
    "Προηγούμενα":L8("Previous","Предишни","Vorherige","Anteriores","Précédents","Precedenti","Anterioare","Të mëparshme"),
    "Σύνολο":null,
    "Εισπράχθηκαν":L8("Received","Получени","Erhalten","Cobrado","Encaissé","Incassati","Încasat","Arkëtuar"),
    "Ημερομηνία":L8("Date","Дата","Datum","Fecha","Date","Data","Data","Data"),
    "Υπογραφή":L8("Signature","Подпис","Unterschrift","Firma","Signature","Firma","Semnătură","Nënshkrimi"),
    "Εισέπραξε":L8("Collected by","Събрал","Kassiert von","Cobró","Encaissé par","Incassato da","Încasat de","Arkëtoi"),
    "Όροφος":null,
    "Όλα τα διαμερίσματα έχουν εξοφλήσει αυτόν τον μήνα.":L8("All apartments have paid this month.","Всички апартаменти са платили този месец.","Alle Wohnungen haben diesen Monat bezahlt.","Todos los pisos han pagado este mes.","Tous les appartements ont payé ce mois-ci.","Tutti gli appartamenti hanno pagato questo mese.","Toate apartamentele au plătit luna aceasta.","Të gjitha apartamentet kanë paguar këtë muaj."),
    "Αποδείξεις για είσπραξη":L8("Receipts to collect","Разписки за събиране","Quittungen zum Kassieren","Recibos para cobrar","Reçus à encaisser","Ricevute da incassare","Chitanțe de încasat","Fatura për arkëtim")
  });
  window.kxTr=tr;
  const BG={band:"#1E7A4C",soft:"#EAF6EE",line:"#9BD3B0",ink:"#14532D"};
  function blankCv(t,is,aid){
    const d=D(t),b=d.bld||{},a=kApt(t,aid)||{code:"?"},p=kPayer(a)||{},heat=kKind(is)==="heat";
    let L=[];try{L=kAptAll(t,is,aid).L.filter(x=>Math.abs(+x.mine||0)>.004).map(x=>[kExpName(t,x),+x.mine])}catch{}
    if(+is.extra>0){try{const r=(is.rows||[]).find(r=>r.apt===aid),s=rnd(L.reduce((q,x)=>q+x[1],0));r&&r.amount-s>.004&&L.push([is.extraNote||T("έκτακτο"),rnd(r.amount-s)])}catch{}}
    const left=Math.max(0,rnd(+(((is.rows||[]).find(r=>r.apt===aid)||{}).amount)||kRowOwe(is,aid)||0));
    const W=900,SX=250,X=SX+22,R=W-22,half=Math.ceil(L.length/2),LH=27,H=Math.max(400,330+half*LH+(L.length?20:0)),[cv,c]=hiCanvas(W,H),th=docTheme();
    c.fillStyle="#ffffff";c.fillRect(0,0,W,H);
    c.save();c.strokeStyle=BG.band;c.lineWidth=3;c.strokeRect(1.5,1.5,W-3,H-3);c.restore();
    /* στέλεχος */
    c.fillStyle=BG.soft;c.fillRect(3,3,SX-3,H-6);
    kDrawTx(c,tr("ΣΤΕΛΕΧΟΣ"),20,40,{b:1,s:22,c:BG.ink,w:SX-34});
    kDrawTx(c,tr("μένει στον διαχειριστή"),20,64,{s:14,c:th.sub,w:SX-34});
    kDrawTx(c,a.code,20,112,{b:1,s:34,c:BG.ink,w:SX-34});
    kDrawTx(c,kMonthLbl(is.ym),20,142,{s:18,w:SX-34});
    kDrawTx(c,tr("Ποσό μήνα")+": "+money(left),20,172,{b:1,s:17,w:SX-34});
    const ln=(x,y,w,lbl)=>{kDrawTx(c,lbl,x,y,{s:17,c:th.sub});c.save();c.strokeStyle="#7A8794";c.lineWidth=1.2;c.beginPath();c.moveTo(x,y+30);c.lineTo(x+w,y+30);c.stroke();c.restore()};
    ln(20,206,SX-40,tr("Εισπράχθηκαν")+" (€)");
    ln(20,206+(H-250)/3,SX-40,tr("Ημερομηνία"));
    ln(20,206+2*(H-250)/3,SX-40,tr("Εισέπραξε"));
    c.save();c.strokeStyle=th.sub;c.globalAlpha=.7;c.setLineDash([9,7]);c.beginPath();c.moveTo(SX+.5,8);c.lineTo(SX+.5,H-8);c.stroke();c.restore();
    kDrawTx(c,"✂",SX-9,H-14,{s:18,c:th.sub});
    /* απόδειξη */
    c.fillStyle=BG.band;c.fillRect(SX+1,3,W-SX-4,74);
    kDrawTx(c,kBldNm(b),X,36,{b:1,s:24,c:"#ffffff",w:(R-X)*.48});
    b.addr&&kDrawTx(c,b.addr,X,62,{s:16,c:"#D6EEDD",w:(R-X)*.48});
    kDrawTx(c,tr(heat?"ΑΠΟΔΕΙΞΗ ΕΙΣΠΡΑΞΗΣ ΘΕΡΜΑΝΣΗΣ":"ΑΠΟΔΕΙΞΗ ΕΙΣΠΡΑΞΗΣ ΚΟΙΝΟΧΡΗΣΤΩΝ"),R,36,{b:1,s:19,c:"#ffffff",a:"right",w:(R-X)*.5});
    kDrawTx(c,tr("Αρ.")+" ________",R,63,{s:17,c:"#D6EEDD",a:"right"});
    let y=114;
    kDrawTx(c,tr("Διαμέρισμα")+" "+a.code,X,y,{b:1,s:27,c:BG.ink,w:300});
    kDrawTx(c,tr("Όροφος")+": "+kFloorLbl(a)+" · "+kMonthLbl(is.ym),R,y,{s:19,a:"right",w:R-X-300});
    y+=34;kDrawTx(c,tr("Από")+": "+(p.name||"________________________"),X,y,{s:19,w:R-X});
    if(L.length){y+=14;const cw=(R-X-24)/2;kBox(c,X,y,R-X,half*LH+12,BG.soft,BG.line);
      L.forEach(([nm,v],i)=>{const col=i<half?0:1,row=i<half?i:i-half,x0=X+12+col*(cw+12),yy=y+24+row*LH;kDrawTx(c,nm,x0,yy,{s:16,w:cw-100});kDrawTx(c,money(v),x0+cw-6,yy,{s:16,b:1,a:"right"})});
      y+=half*LH+12}
    y+=34;kBox(c,X,y-25,R-X,38,"#ffffff",BG.band);
    kDrawTx(c,tr("Ποσό μήνα"),X+12,y,{b:1,s:20});kDrawTx(c,money(left),R-12,y,{b:1,s:23,a:"right",c:BG.ink});
    y+=50;
    const ln2=(x,y,w,lbl)=>{kDrawTx(c,lbl,x,y,{b:1,s:18});c.font="bold 18px system-ui,sans-serif";const lw=c.measureText(lbl).width+10;c.save();c.strokeStyle="#7A8794";c.lineWidth=1.2;c.beginPath();c.moveTo(x+lw,y+4);c.lineTo(x+w,y+4);c.stroke();c.restore()};
    ln2(X,y,(R-X)*.55,tr("Εισπράχθηκαν")+" €");
    ln2(X+(R-X)*.6,y,(R-X)*.4,tr("Ημερομηνία"));
    y+=46;ln2(X,y,(R-X)*.55,tr("Υπογραφή"));
    b.mgr&&kDrawTx(c,T("Διαχειριστής")+": "+b.mgr,R,y,{s:16,c:th.sub,a:"right",w:(R-X)*.4});
    return[cv,H];
  }
  window.kBlankRcpts=async function(t,is){
    try{await ensureLogo()}catch{}
    const d=D(t),ids=(is.rows||[]).map(r=>r.apt).filter(id=>{const a=kApt(t,id);return a&&!kOfOk(d.apts,a)});
    if(!ids.length){toast(tr("Όλα τα διαμερίσματα έχουν εξοφλήσει αυτόν τον μήνα."));return}
    const cv=kPack(ids.map(id=>blankCv(t,is,id)),3);
    const nm=`apodeixeis-xeirografes-${is.ym}.pdf`;
    try{fsSave("export",nm,canvasToPdfBlob(cv),"perm")}catch{}
    pdfView(cv,nm,"✍️ "+tr("Αποδείξεις για είσπραξη")+" · "+kIsLbl(is));
  };

  ((o)=>{for(const k in o)if(!(k in TR))TR[k]=o[k]})({
    "Αυτό το ποσό έχει ήδη καταβληθεί":L8("This amount has already been paid","Тази сума вече е платена","Dieser Betrag wurde bereits bezahlt","Este importe ya se ha pagado","Ce montant a déjà été payé","Questo importo è già stato pagato","Această sumă a fost deja plătită","Kjo shumë është paguar tashmë"),
    "Έχει ήδη μοιραστεί στους μήνες που εξόφλησε:":L8("It has already been allocated to the months it settled:","Вече е разпределена към месеците, които е платила:","Er wurde bereits auf die beglichenen Monate verteilt:","Ya se ha repartido entre los meses que saldó:","Il a déjà été réparti sur les mois réglés :","È già stato ripartito sui mesi saldati:","A fost deja repartizată pe lunile achitate:","Është shpërndarë tashmë në muajt që shlyen:"),
    "Αν το αλλάξεις ή το σβήσεις, θα αλλάξουν και:":L8("If you change or delete it, these will change too:","Ако я промениш или изтриеш, ще се променят и:","Wenn du ihn änderst oder löschst, ändern sich auch:","Si lo cambias o lo borras, también cambiarán:","Si tu le modifies ou le supprimes, changeront aussi :","Se lo modifichi o lo elimini, cambieranno anche:","Dacă o modifici sau o ștergi, se schimbă și:","Nëse e ndryshon ose e fshin, do të ndryshojnë edhe:"),
    "οι εξοφλήσεις αυτών των μηνών, που μπορεί να ξαναφανούν ως οφειλή":L8("the payments of those months, which may show as owed again","плащанията за тези месеци, които може отново да се появят като дълг","die Zahlungen dieser Monate, die wieder als offen erscheinen können","los pagos de esos meses, que pueden volver a aparecer como deuda","les règlements de ces mois, qui peuvent réapparaître comme dus","i pagamenti di quei mesi, che possono tornare a risultare dovuti","plățile acelor luni, care pot apărea din nou ca datorie","pagesat e atyre muajve, që mund të shfaqen sërish si borxh"),
    "το ταμείο της πολυκατοικίας":L8("the building's fund","касата на сградата","die Hauskasse","la caja del edificio","la caisse de l'immeuble","la cassa del condominio","casa blocului","arka e pallatit"),
    "η απόδειξη που ίσως έχεις ήδη δώσει, η οποία δεν θα ταιριάζει πια":L8("any receipt you may have already given, which will no longer match","разписката, която може би вече си дал, и която вече няма да съвпада","eine bereits ausgegebene Quittung, die dann nicht mehr stimmt","el recibo que quizá ya hayas dado, que dejará de coincidir","le reçu peut-être déjà remis, qui ne correspondra plus","la ricevuta che forse hai già dato, che non corrisponderà più","chitanța pe care poate ai dat-o deja, care nu va mai corespunde","fatura që mund ta kesh dhënë tashmë, e cila nuk do të përputhet më"),
    "Άλλαξέ το μόνο αν γράφτηκε λάθος.":L8("Change it only if it was entered wrongly.","Промени я само ако е въведена грешно.","Ändere ihn nur, wenn er falsch eingetragen wurde.","Cámbialo solo si se anotó mal.","Ne le modifie que s'il a été mal saisi.","Modificalo solo se è stato inserito male.","Modific-o doar dacă a fost introdusă greșit.","Ndryshoje vetëm nëse është shkruar gabim."),
    "Συνέχεια στη διόρθωση":L8("Continue to edit","Продължи към корекцията","Weiter zur Korrektur","Continuar a la corrección","Continuer la correction","Continua con la correzione","Continuă cu corectarea","Vazhdo me korrigjimin"),
    "Πληρωμένα έξοδα που δεν έχουν χρεωθεί ακόμα":L8("Paid expenses not yet charged","Платени разходи, които още не са начислени","Bezahlte, noch nicht umgelegte Ausgaben","Gastos pagados aún no cargados","Dépenses payées pas encore réparties","Spese pagate non ancora addebitate","Cheltuieli plătite încă nefacturate","Shpenzime të paguara ende pa u ngarkuar"),
    "μετρητά + οφειλές + πετρέλαιο + έξοδα προς χρέωση = {t} · αποθεματικό {r}":L8("cash + debts + oil + expenses to charge = {t} · reserve {r}","пари + дългове + нафта + разходи за начисляване = {t} · резерв {r}","Bargeld + Schulden + Heizöl + umzulegende Ausgaben = {t} · Rücklage {r}","efectivo + deudas + gasóleo + gastos por cargar = {t} · reserva {r}","espèces + dettes + fioul + dépenses à répartir = {t} · réserve {r}","contanti + debiti + gasolio + spese da addebitare = {t} · riserva {r}","numerar + datorii + motorină + cheltuieli de facturat = {t} · rezervă {r}","para + borxhe + naftë + shpenzime për t'u ngarkuar = {t} · rezervë {r}"),
    "αλλαγές στην «{m}»":L8("changes in “{m}”","промени в „{m}“","Änderungen in „{m}“","cambios en «{m}»","modifications dans « {m} »","modifiche in «{m}»","modificări în „{m}”","ndryshime te «{m}»"),
    "Τα πλήρωσες από το ταμείο και θα μπουν στην επόμενη έκδοση, οπότε θα τα εισπράξεις από τα διαμερίσματα. Μόλις βγει η έκδοση, φεύγουν από εδώ και περνούν στις οφειλές. Το πετρέλαιο δεν μπαίνει εδώ, γιατί μετράει ήδη στη δεξαμενή.":L8("You paid them from the fund and they will go into the next issue, so you will collect them from the apartments. Once the issue is made they leave this list and become debts. Heating oil is not included because it already counts in the tank.","Платил си ги от касата и ще влязат в следващото издание, така че ще ги събереш от апартаментите. Щом излезе изданието, изчезват оттук и стават дългове. Нафтата не влиза тук, защото вече се брои в резервоара.","Du hast sie aus der Kasse bezahlt; sie kommen in die nächste Abrechnung und werden von den Wohnungen eingezogen. Danach verschwinden sie hier und werden zu Schulden. Heizöl zählt nicht hierzu, da es schon im Tank zählt.","Los pagaste de la caja y entrarán en la próxima emisión, así que los cobrarás a los pisos. Al emitirla, salen de aquí y pasan a deudas. El gasóleo no entra aquí porque ya cuenta en el depósito.","Tu les as payées depuis la caisse ; elles iront dans la prochaine émission et seront encaissées auprès des appartements. Ensuite elles quittent cette liste et deviennent des dettes. Le fioul n'y figure pas car il compte déjà dans la cuve.","Le hai pagate dalla cassa ed entreranno nella prossima emissione, quindi le incasserai dagli appartamenti. Emessa la ripartizione, escono da qui e diventano debiti. Il gasolio non c'è perché conta già nel serbatoio.","Le-ai plătit din casă și vor intra în următoarea emitere, deci le vei încasa de la apartamente. După emitere dispar de aici și devin datorii. Motorina nu intră aici, deoarece contează deja în rezervor.","I ke paguar nga arka dhe do të hyjnë në lëshimin e ardhshëm, kështu që do t'i arkëtosh nga apartamentet. Pas lëshimit largohen nga këtu dhe bëhen borxhe. Nafta nuk hyn këtu sepse llogaritet tashmë në depozitë."),
    "Δες τα έξοδα ένα ένα":L8("See the expenses one by one","Виж разходите един по един","Ausgaben einzeln ansehen","Ver los gastos uno por uno","Voir les dépenses une par une","Vedi le spese una per una","Vezi cheltuielile una câte una","Shiko shpenzimet një nga një"),
    "Στείλε την απόδειξη":L8("Send the receipt","Изпрати разписката","Quittung senden","Enviar el recibo","Envoyer le reçu","Invia la ricevuta","Trimite chitanța","Dërgo faturën"),
    "Στείλε το ειδοποιητήριο":L8("Send the notice","Изпрати известието","Mitteilung senden","Enviar el aviso","Envoyer l'avis","Invia l'avviso","Trimite înștiințarea","Dërgo njoftimin"),
    "Στείλε υπενθύμιση":L8("Send a reminder","Изпрати напомняне","Erinnerung senden","Enviar recordatorio","Envoyer un rappel","Invia promemoria","Trimite memento","Dërgo kujtesë"),
    "Γράψε το τηλέφωνο του νέου.":L8("Enter the new person's phone.","Въведи телефона на новия.","Gib die Telefonnummer der neuen Person ein.","Escribe el teléfono del nuevo.","Saisis le téléphone du nouveau.","Inserisci il telefono del nuovo.","Scrie telefonul noului.","Shkruaj telefonin e të riut."),
    "Αποδείξεις που δεν στάλθηκαν":L8("Receipts not sent","Неизпратени разписки","Nicht gesendete Quittungen","Recibos no enviados","Reçus non envoyés","Ricevute non inviate","Chitanțe netrimise","Fatura të padërguara"),
    "δεν στάλθηκε":L8("not sent","не е изпратена","nicht gesendet","no enviado","non envoyé","non inviata","netrimisă","e padërguar"),
    "Στάλθηκε στις {d}":L8("Sent on {d}","Изпратена на {d}","Gesendet am {d}","Enviado el {d}","Envoyé le {d}","Inviata il {d}","Trimisă pe {d}","Dërguar më {d}"),
    "Στείλε":L8("Send","Изпрати","Senden","Enviar","Envoyer","Invia","Trimite","Dërgo"),
    "Δόθηκε στο χέρι":L8("Handed over","Предадена на ръка","Persönlich übergeben","Entregado en mano","Remis en main propre","Consegnata a mano","Predată în mână","Dorëzuar në dorë"),
    "Όλες δόθηκαν στο χέρι":L8("All handed over","Всички предадени на ръка","Alle persönlich übergeben","Todos entregados en mano","Tous remis en main propre","Tutte consegnate a mano","Toate predate în mână","Të gjitha u dorëzuan në dorë"),
    "Όλες οι αποδείξεις έχουν σταλεί.":L8("All receipts have been sent.","Всички разписки са изпратени.","Alle Quittungen wurden gesendet.","Todos los recibos se han enviado.","Tous les reçus ont été envoyés.","Tutte le ricevute sono state inviate.","Toate chitanțele au fost trimise.","Të gjitha faturat janë dërguar."),
    "Να σημειωθούν όλες ως δοσμένες στο χέρι;":L8("Mark all as handed over?","Да се отбележат ли всички като предадени на ръка?","Alle als persönlich übergeben markieren?","¿Marcar todos como entregados en mano?","Marquer tous comme remis en main propre ?","Segnare tutte come consegnate a mano?","Marchezi toate ca predate în mână?","T'i shënoj të gjitha si të dorëzuara?"),
    "Πάτα «Στείλε» για να φύγει η απόδειξη με PDF. Αν την έδωσες μόνο στο χέρι, πάτα ✋ για να σημειωθεί.":L8("Tap “Send” to send the receipt with its PDF. If you only handed it over, tap ✋ to mark it.","Натисни „Изпрати“, за да тръгне разписката с PDF. Ако си я дал само на ръка, натисни ✋.","Tippe „Senden“, um die Quittung mit PDF zu senden. Wenn du sie nur übergeben hast, tippe ✋.","Pulsa «Enviar» para enviar el recibo con PDF. Si solo lo entregaste en mano, pulsa ✋.","Touche « Envoyer » pour envoyer le reçu avec le PDF. Si tu l'as seulement remis, touche ✋.","Tocca «Invia» per inviare la ricevuta con il PDF. Se l'hai solo consegnata a mano, tocca ✋.","Apasă „Trimite” ca să pleace chitanța cu PDF. Dacă ai dat-o doar în mână, apasă ✋.","Prek «Dërgo» që fatura të nisë me PDF. Nëse e dhe vetëm në dorë, prek ✋."),
    "Μετά ανοίγει η απόδειξη για να τη στείλεις.":L8("Then the receipt opens so you can send it.","После се отваря разписката, за да я изпратиш.","Danach öffnet sich die Quittung zum Senden.","Después se abre el recibo para enviarlo.","Ensuite le reçu s'ouvre pour l'envoyer.","Poi si apre la ricevuta da inviare.","Apoi se deschide chitanța ca s-o trimiți.","Pastaj hapet fatura që ta dërgosh."),
    "Το PDF αποθηκεύτηκε στο κινητό (Λήψεις). Στο email πάτα «Επισύναψη» και διάλεξέ το.":L8("The PDF was saved on the phone (Downloads). In the email tap “Attach” and choose it.","PDF файлът е запазен на телефона (Изтегляния). В имейла натисни „Прикачи“ и го избери.","Das PDF wurde auf dem Handy gespeichert (Downloads). Tippe in der E-Mail auf „Anhängen“ und wähle es.","El PDF se guardó en el móvil (Descargas). En el correo pulsa «Adjuntar» y elígelo.","Le PDF a été enregistré sur le téléphone (Téléchargements). Dans l'e-mail, touche « Joindre » et choisis-le.","Il PDF è stato salvato sul telefono (Download). Nell'email tocca «Allega» e sceglilo.","PDF-ul a fost salvat pe telefon (Descărcări). În e-mail apasă „Atașează” și alege-l.","PDF-ja u ruajt në telefon (Shkarkime). Te emaili prek «Bashkëngjit» dhe zgjidhe."),
    "μόνο":L8("only","само","nur","solo","seulement","solo","doar","vetëm"),
    "Ποια διαμερίσματα το πληρώνουν":L8("Which apartments pay it","Кои апартаменти го плащат","Welche Wohnungen es zahlen","Qué pisos lo pagan","Quels appartements le paient","Quali appartamenti lo pagano","Ce apartamente îl plătesc","Cilat apartamente e paguajnë"),
    "Όλα (όπως ορίζει η κατηγορία)":L8("All (as the category sets)","Всички (според категорията)","Alle (wie in der Kategorie)","Todos (según la categoría)","Tous (selon la catégorie)","Tutti (come da categoria)","Toate (după categorie)","Të gjitha (sipas kategorisë)"),
    "Μόνο όσα διαλέξω":L8("Only the ones I choose","Само избраните","Nur die gewählten","Solo los que elija","Seulement ceux que je choisis","Solo quelli che scelgo","Doar cele alese","Vetëm ato që zgjedh"),
    "Το ποσό μοιράζεται μόνο σε αυτά, με τον τρόπο που διάλεξες από πάνω (χιλιοστά ή ίσα μέρη).":L8("The amount is split only among these, in the way chosen above (shares or equal parts).","Сумата се разделя само между тях, по избрания отгоре начин (хилядни или равни части).","Der Betrag wird nur auf diese verteilt, wie oben gewählt (Anteile oder gleiche Teile).","El importe se reparte solo entre estos, como elegiste arriba (milésimas o partes iguales).","Le montant est réparti uniquement entre eux, comme choisi ci-dessus (millièmes ou parts égales).","L'importo si ripartisce solo tra questi, come scelto sopra (millesimi o parti uguali).","Suma se împarte doar între acestea, după modul ales mai sus (cote sau părți egale).","Shuma ndahet vetëm mes këtyre, sipas mënyrës së zgjedhur më sipër (të mijtat ose pjesë të barabarta)."),
    "Πληρώθηκε":L8("Paid","Платено","Bezahlt","Pagado","Payé","Pagato","Plătit","Paguar"),
    "Προηγούμενοι":L8("Previous","Предишни","Frühere","Anteriores","Précédents","Precedenti","Anteriori","Të mëparshmit"),
    "Ο/Η «{n}» πέρασε στους προηγούμενους.":L8("“{n}” moved to previous occupants.","„{n}“ премина в предишните.","„{n}“ wurde zu den Früheren verschoben.","«{n}» pasó a anteriores.","« {n} » est passé(e) aux précédents.","«{n}» è passato tra i precedenti.","„{n}” a trecut la anteriori.","«{n}» kaloi te të mëparshmit."),
    "Το διαμέρισμα χρωστάει {a}.":L8("The apartment owes {a}.","Апартаментът дължи {a}.","Die Wohnung schuldet {a}.","El piso debe {a}.","L'appartement doit {a}.","L'appartamento deve {a}.","Apartamentul datorează {a}.","Apartamenti detyron {a}."),
    "(Αναίρεση = ήταν απλή διόρθωση ονόματος)":L8("(Undo = it was just a name correction)","(Отмяна = беше само корекция на името)","(Rückgängig = war nur eine Namenskorrektur)","(Deshacer = era solo una corrección del nombre)","(Annuler = simple correction du nom)","(Annulla = era solo una correzione del nome)","(Anulează = a fost doar o corectare a numelui)","(Zhbëj = ishte thjesht korrigjim emri)"),
    "Κρατιέται μόνο το ονοματεπώνυμο και οι ημερομηνίες. Τηλέφωνα και email δεν φυλάγονται.":L8("Only the full name and dates are kept. Phones and emails are not stored.","Пазят се само името и датите. Телефони и имейли не се съхраняват.","Nur Name und Daten werden behalten. Telefon und E-Mail werden nicht gespeichert.","Solo se guardan el nombre y las fechas. No se guardan teléfonos ni correos.","Seuls le nom et les dates sont conservés. Ni téléphone ni e-mail.","Si conservano solo nome e date. Telefoni ed email non vengono salvati.","Se păstrează doar numele și datele. Telefoanele și e-mailurile nu se rețin.","Ruhen vetëm emri dhe datat. Telefonat dhe emailet nuk ruhen."),
    "Να σβηστεί εντελώς ο/η «{n}» από το ιστορικό;":L8("Delete “{n}” from the history completely?","Да се изтрие ли „{n}“ напълно от историята?","„{n}“ vollständig aus dem Verlauf löschen?","¿Borrar por completo a «{n}» del historial?","Supprimer complètement « {n} » de l'historique ?","Eliminare completamente «{n}» dalla cronologia?","Ștergi complet „{n}” din istoric?","Të fshihet plotësisht «{n}» nga historiku?"),
    "Εκτυπώσεις":L8("Printing","Печат","Drucken","Imprimir","Impressions","Stampe","Tipărire","Printime"),
    "Για ποια έκδοση":L8("For which issue","За кое издание","Für welche Abrechnung","Para qué emisión","Pour quelle émission","Per quale emissione","Pentru care emitere","Për cilin lëshim"),
    "Τρόπος αποστολής":L8("Sending method","Начин на изпращане","Versandart","Forma de envío","Mode d'envoi","Modalità di invio","Mod de trimitere","Mënyra e dërgimit"),
    "χωρίς email":L8("no email","без имейл","keine E-Mail","sin correo","sans e-mail","senza email","fără e-mail","pa email"),
    "Διάλεξε Messenger και τον παραλήπτη.":L8("Choose Messenger and the recipient.","Избери Messenger и получателя.","Wähle Messenger und den Empfänger.","Elige Messenger y el destinatario.","Choisis Messenger et le destinataire.","Scegli Messenger e il destinatario.","Alege Messenger și destinatarul.","Zgjidh Messenger dhe marrësin."),
    "Αν το Messenger δεν γράψει μόνο του το μήνυμα, επικόλλησέ το (αντιγράφηκε).":L8("If Messenger does not fill in the message, paste it (it was copied).","Ако Messenger не попълни съобщението, постави го (копирано е).","Wenn Messenger die Nachricht nicht einfügt, füge sie ein (sie wurde kopiert).","Si Messenger no rellena el mensaje, pégalo (se ha copiado).","Si Messenger ne remplit pas le message, colle-le (il a été copié).","Se Messenger non compila il messaggio, incollalo (è stato copiato).","Dacă Messenger nu completează mesajul, lipește-l (a fost copiat).","Nëse Messenger nuk e plotëson mesazhin, ngjite (u kopjua).")
  });
  function issTop(t){
    const d=D(t),b=d.bld||{},last=k=>d.issues.filter(u=>kKind(u)===k).slice(-1)[0],s=last("main"),h=last("heat"),L=d.issues.slice().reverse();
    const srch=d.apts.length>1?`<div class="kxsearch"><input type="search" enterkeyhint="search" autocomplete="off" data-kxq="${t}" placeholder="${E(tr("Αναζήτηση διαμερίσματος: Α1, όνομα ή τηλέφωνο"))}" aria-label="${E(tr("Αναζήτηση διαμερίσματος: Α1, όνομα ή τηλέφωνο"))}"><div class="kxres"></div></div>`:"";
    const B=(k,ic,lbl,st)=>`<button type="button" class="btn ${st||"ghost"} wide" data-kxp="${k}" style="width:100%;margin-top:8px${st?"":";border:1.5px solid var(--line)"}">${ic} ${lbl}</button>`;
    return`<div class="kxiss" data-kxiss="${t}">
      <div class="kxnew"><button type="button" class="kxbig" data-act="kIssue" data-id="${t}">🧾 ${T("Έκδοση κοινοχρήστων")}<small>${s?T("τελευταία: {m}",{m:kMonthLbl(s.ym)}):T("μοίρασε τα έξοδα του μήνα και στείλ' τα")}</small></button>
      ${b.heatSep&&!b.noCentral?`<button type="button" class="kxbig kxheat" data-act="kIssueHeat" data-id="${t}">🔥 ${T("Έκδοση θέρμανσης")}<small>${h?T("τελευταία: {m}",{m:kMonthLbl(h.ym)}):T("χωριστό ειδοποιητήριο, με τα χιλιοστά θέρμανσης")}</small></button>`:""}</div>
      ${L.length?`<details class="kxprint"><summary>🖨 ${E(tr("Εκτυπώσεις"))}</summary><div class="kxpb">
        ${L.length>1?`<label for="kxp_is">${E(tr("Για ποια έκδοση"))}</label><select id="kxp_is">${L.map(u=>`<option value="${u.id}">${kKind(u)==="heat"?"🔥 ":""}${E(kIsLbl(u))}</option>`).join("")}</select>`:""}
        ${B("board","📌",T("Για τον πίνακα ανακοινώσεων (Α4, χωρίς ονόματα και τηλέφωνα)"),"amber")}
        ${B("notes","🖨",T("Ειδοποιητήρια όλων των διαμερισμάτων (PDF, 2 ανά σελίδα)"))}
        <button type="button" class="btn ghost wide" data-kxp="blank" style="width:100%;margin-top:8px;border:1.5px solid #9BD3B0;background:#EAF6EE;color:#14532D">✍️ ${tr("Αποδείξεις για είσπραξη στο χέρι (PDF, 3 ανά σελίδα, με στέλεχος)")}</button>
        ${B("pdf","📄",T("Πίνακας κοινοχρήστων με ονόματα (PDF), μόνο για σένα"))}
      </div></details>`:""}
      ${(()=>{const n=typeof kRcUnsent=="function"?kRcUnsent(t).length:0;return n?`<button type="button" class="kxrc" data-krcopen="1">🧾 ${E(tr("Αποδείξεις που δεν στάλθηκαν"))}: <b>${n}</b> ›</button>`:""})()}
      ${srch}</div>`;
  }
  document.addEventListener("click",ev=>{const x=ev.target.closest&&ev.target.closest("[data-kxp]");if(!x)return;const w=x.closest("[data-kxiss]");if(!w)return;ev.preventDefault();ev.stopPropagation();const t=w.dataset.kxiss,d=D(t),sel=w.querySelector("#kxp_is"),is=sel?d.issues.find(u=>u.id===sel.value):d.issues.slice(-1)[0];if(!is)return;const k=x.dataset.kxp;
    if(k==="board")kBoardPdf(t,is);else if(k==="notes")kNoticesPdf(t,is,is.rows.map(r=>r.apt));else if(k==="blank")kBlankRcpts(t,is);else if(k==="pdf")kPdf(t,is)},!0);
  const ISS_CSS=`.kxiss{margin:0 0 14px}.kxnew{display:grid;gap:8px}.kxbig{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;padding:14px 16px;border:0;border-radius:16px;background:var(--accent,#E5B93C);color:#1b1b1b;font:inherit;font-size:18px;font-weight:800;text-align:left;cursor:pointer}.kxbig small{font-size:13px;font-weight:600;opacity:.8}.kxbig.kxheat{background:#F6C9A8}
  .kxprint{margin-top:10px;border:2px solid #1F3B5B;border-radius:16px;background:var(--card);overflow:hidden}.kxprint>summary{list-style:none;cursor:pointer;padding:13px 16px;font-size:18px;font-weight:800;background:#1F3B5B;color:#fff;display:flex;align-items:center;justify-content:space-between}.kxprint>summary::-webkit-details-marker{display:none}.kxprint>summary::after{content:"▾";font-size:16px}.kxprint[open]>summary::after{content:"▴"}.kxpb{padding:4px 12px 12px}.kxpb select{width:100%}.kxiss .kxsearch{margin-top:10px}.kxrc{display:block;width:100%;margin-top:10px;padding:11px 14px;border:1.5px solid #F3B8B2;border-radius:14px;background:#FDECEA;color:#B3261E;font:inherit;font-size:16px;font-weight:800;text-align:left;cursor:pointer}`;
  try{const st=document.createElement("style");st.textContent=ISS_CSS;document.head.appendChild(st)}catch{}
  function installIss(){if(typeof kIssuesSheet!="function"||kIssuesSheet.__kx)return;const o=kIssuesSheet;kIssuesSheet=function(t){const r=o.apply(this,arguments);try{const b=$("#shBody");b&&!b.querySelector(".kxiss")&&b.insertAdjacentHTML("afterbegin",issTop(t))}catch{}return r};kIssuesSheet.__kx=1}
  /* ================= είσοδοι ================= */
  window.kLeaveSheet=leaveSheet;
  function install(){
    if(typeof koinPanelHTML!="function"||koinPanelHTML.__kx)return;
    const o=koinPanelHTML;
    koinPanelHTML=function(t){let h=o.apply(this,arguments);try{
      if(!D(t).apts.length)return h;
      const dc=dueCount(t),ov=dueOver(t),ro=reqOpen(t);
      const tools=`<div class="kxtools">
        <button type="button" data-kx="apol" data-id="${t}"><b>📑</b>${E(tr("📑 Απολογισμός").replace(/^\S+\s/,""))}</button>
        <button type="button" data-kx="due" data-id="${t}"><b>⏰</b>${E(tr("⏰ Λήξεις").replace(/^\S+\s/,""))}${dc?`<span class="kxb ${ov?"":"amb"}">${dc}</span>`:""}</button>
        <button type="button" data-kx="poll" data-id="${t}"><b>🗳</b>${E(tr("🗳 Ψηφοφορίες").replace(/^\S+\s/,""))}</button>
        <button type="button" data-kx="req" data-id="${t}"><b>🛠</b>${E(tr("🛠 Αιτήματα").replace(/^\S+\s/,""))}${ro?`<span class="kxb amb">${ro}</span>`:""}</button></div>`;
      const srch=D(t).apts.length>1?`<div class="kxsearch"><input type="search" enterkeyhint="search" autocomplete="off" data-kxq="${t}" placeholder="${E(tr("Αναζήτηση διαμερίσματος: Α1, όνομα ή τηλέφωνο"))}" aria-label="${E(tr("Αναζήτηση διαμερίσματος: Α1, όνομα ή τηλέφωνο"))}"><div class="kxres"></div></div>`:"";
      const m=h.match(/<button type="button" data-act="kIssues"/);
      if(m)h=h.replace(m[0],tools+m[0]);
      /* η αναζήτηση μπαίνει πρώτη μέσα στο πλέγμα, πάνω από την «Έκδοση κοινοχρήστων» */
      const g=h.indexOf('<div class="kgrid">');
      /* 1.9.129: η αναζήτηση μπήκε μέσα στις «Εκδόσεις και εισπράξεις» */
    }catch{}return h};
    koinPanelHTML.__kx=1;
  }
  document.addEventListener("click",ev=>{
    const op=ev.target.closest&&ev.target.closest("[data-kxopen]");
    if(op){ev.preventDefault();ev.stopPropagation();const[t,aid]=op.dataset.kxopen.split("|");kAptCard(t,aid,op.closest(".kxiss")?()=>kIssuesSheet(t):undefined);return}
    const x=ev.target.closest&&ev.target.closest("[data-kx],[data-kleave]");if(!x)return;
    ev.preventDefault();ev.stopPropagation();
    if(x.dataset.kleave){const[t,aid]=x.dataset.kleave.split("|");leaveSheet(t,aid,()=>kHistSheet(t));return}
    const t=x.dataset.id,k=x.dataset.kx;
    pendingReopen=null;
    if(k==="apol")apSheet(t);else if(k==="due")dueSheet(t);else if(k==="poll")pollList(t);else if(k==="req")reqSheet(t);
  },!0);
  try{new MutationObserver(attMount).observe(document.documentElement,{childList:!0,subtree:!0})}catch{}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install);else install();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installIss);else installIss();
})();
