// Save That Second – condizioni d'uso nelle 8 lingue: da accettare alla prima apertura, sempre consultabili dal pulsante in alto
(function () {
  var C = {
    it: { btn: "📄 Condizioni", title: "Condizioni d'uso di Save That Second", accept: "Ho letto e accetto", close: "Chiudi", pts: [
      ["Cos'è Save That Second", "Save That Second è uno strumento. Mostra video di piattaforme di terzi (Twitch, YouTube) usando i loro lettori ufficiali e permette di registrare quello che appare sullo schermo del tuo computer."],
      ["La responsabilità è tua", "Sei l'unico responsabile dei contenuti che guardi, registri, salvi e pubblichi con Save That Second. Devi rispettare il diritto d'autore, i diritti d'immagine delle persone e le regole di Twitch, YouTube e dei social su cui pubblichi."],
      ["Uso corretto", "Usa Save That Second per i tuoi contenuti o per quelli che hai il diritto di usare (per esempio con il permesso dello streamer o dell'autore). Non usarlo per copiare o ripubblicare contenuti altrui senza permesso."],
      ["Nessun legame con le piattaforme", "Save That Second non è affiliato, sponsorizzato o approvato da Twitch, YouTube o Google. Nomi e marchi appartengono ai rispettivi proprietari."],
      ["Servizio «così com'è»", "Save That Second funziona grazie ai lettori delle piattaforme: se le piattaforme cambiano regole o tecnologia, alcune funzioni possono smettere di funzionare. Nei limiti consentiti dalla legge, non rispondiamo di danni derivanti dall'uso dell'app o dall'impossibilità di usarla."],
      ["Privacy", "Non serve nessun account. Le clip restano sul tuo computer. L'app salva nel tuo browser solo il canale o il link usato, la lingua, lo stato della prova gratuita e del Pro."],
      ["Acquisti", "Il Pro si acquista tramite il venditore indicato al momento del pagamento, che emette la ricevuta. Rimborsi secondo le condizioni del venditore e la legge del tuo paese."],
      ["Diritti d'autore", "Save That Second è un'opera protetta dal diritto d'autore. © 2026 ciuffa62 – Tutti i diritti riservati. È vietato copiare, modificare, ridistribuire o rivendere l'app, il suo codice o la sua grafica senza autorizzazione scritta dell'autore."],
      ["Accettazione", "Usando Save That Second accetti queste condizioni. Possono essere aggiornate: la versione in vigore è sempre consultabile dal pulsante «📄 Condizioni»."]
    ] },
    en: { btn: "📄 Terms", title: "Save That Second Terms of Use", accept: "I have read and accept", close: "Close", pts: [
      ["What Save That Second is", "Save That Second is a tool. It shows videos from third-party platforms (Twitch, YouTube) using their official players and lets you record what appears on your computer screen."],
      ["You are responsible", "You alone are responsible for the content you watch, record, save and publish with Save That Second. You must respect copyright, people's image rights and the rules of Twitch, YouTube and the social networks where you post."],
      ["Fair use", "Use Save That Second for your own content or content you have the right to use (for example with the streamer's or author's permission). Do not use it to copy or repost other people's content without permission."],
      ["No affiliation", "Save That Second is not affiliated with, sponsored or endorsed by Twitch, YouTube or Google. Names and trademarks belong to their respective owners."],
      ["Provided “as is”", "Save That Second works through the platforms' players: if they change their rules or technology, some features may stop working. To the extent permitted by law, we are not liable for damages arising from the use of, or inability to use, the app."],
      ["Privacy", "No account is needed. Clips stay on your computer. The app only saves in your browser the channel or link used, the language, and the trial and Pro status."],
      ["Purchases", "Pro is bought through the seller shown at checkout, who issues the receipt. Refunds follow the seller's terms and the law of your country."],
      ["Copyright", "Save That Second is protected by copyright. © 2026 ciuffa62 – All rights reserved. Copying, modifying, redistributing or reselling the app, its code or its graphics without the author's written permission is prohibited."],
      ["Acceptance", "By using Save That Second you accept these terms. They may be updated: the current version is always available from the “📄 Terms” button."]
    ] },
    es: { btn: "📄 Condiciones", title: "Condiciones de uso de Save That Second", accept: "He leído y acepto", close: "Cerrar", pts: [
      ["Qué es Save That Second", "Save That Second es una herramienta. Muestra vídeos de plataformas de terceros (Twitch, YouTube) con sus reproductores oficiales y permite grabar lo que aparece en la pantalla de tu ordenador."],
      ["La responsabilidad es tuya", "Eres el único responsable del contenido que ves, grabas, guardas y publicas con Save That Second. Debes respetar los derechos de autor, los derechos de imagen de las personas y las normas de Twitch, YouTube y de las redes donde publiques."],
      ["Uso correcto", "Usa Save That Second para tu propio contenido o para el que tienes derecho a usar (por ejemplo, con permiso del streamer o del autor). No lo uses para copiar o republicar contenido ajeno sin permiso."],
      ["Sin vínculo con las plataformas", "Save That Second no está afiliado, patrocinado ni aprobado por Twitch, YouTube o Google. Los nombres y marcas pertenecen a sus propietarios."],
      ["Servicio «tal cual»", "Save That Second funciona gracias a los reproductores de las plataformas: si cambian sus normas o su tecnología, algunas funciones pueden dejar de funcionar. En la medida permitida por la ley, no respondemos de daños derivados del uso de la app o de la imposibilidad de usarla."],
      ["Privacidad", "No necesitas cuenta. Los clips se quedan en tu ordenador. La app solo guarda en tu navegador el canal o enlace usado, el idioma y el estado de la prueba y del Pro."],
      ["Compras", "El Pro se compra a través del vendedor indicado en el pago, que emite el recibo. Reembolsos según las condiciones del vendedor y la ley de tu país."],
      ["Derechos de autor", "Save That Second está protegido por derechos de autor. © 2026 ciuffa62 – Todos los derechos reservados. Está prohibido copiar, modificar, redistribuir o revender la app, su código o sus gráficos sin la autorización por escrito del autor."],
      ["Aceptación", "Al usar Save That Second aceptas estas condiciones. Pueden actualizarse: la versión vigente siempre está en el botón «📄 Condiciones»."]
    ] },
    pt: { btn: "📄 Termos", title: "Termos de uso do Save That Second", accept: "Li e aceito", close: "Fechar", pts: [
      ["O que é o Save That Second", "O Save That Second é uma ferramenta. Mostra vídeos de plataformas de terceiros (Twitch, YouTube) usando os players oficiais delas e permite gravar o que aparece na tela do seu computador."],
      ["A responsabilidade é sua", "Você é o único responsável pelo conteúdo que assiste, grava, salva e publica com o Save That Second. Deve respeitar os direitos autorais, os direitos de imagem das pessoas e as regras da Twitch, do YouTube e das redes onde publica."],
      ["Uso correto", "Use o Save That Second para o seu próprio conteúdo ou para aquele que você tem direito de usar (por exemplo, com permissão do streamer ou do autor). Não use para copiar ou republicar conteúdo de outros sem permissão."],
      ["Sem vínculo com as plataformas", "O Save That Second não é afiliado, patrocinado nem aprovado pela Twitch, YouTube ou Google. Nomes e marcas pertencem aos respectivos donos."],
      ["Serviço “como está”", "O Save That Second funciona graças aos players das plataformas: se elas mudarem regras ou tecnologia, algumas funções podem parar de funcionar. Nos limites da lei, não respondemos por danos decorrentes do uso do app ou da impossibilidade de usá-lo."],
      ["Privacidade", "Não precisa de conta. Os clipes ficam no seu computador. O app só salva no seu navegador o canal ou link usado, o idioma e o status do teste e do Pro."],
      ["Compras", "O Pro é comprado pelo vendedor indicado no pagamento, que emite o recibo. Reembolsos conforme as condições do vendedor e a lei do seu país."],
      ["Direitos autorais", "O Save That Second é protegido por direitos autorais. © 2026 ciuffa62 – Todos os direitos reservados. É proibido copiar, modificar, redistribuir ou revender o app, o seu código ou os seus gráficos sem autorização por escrito do autor."],
      ["Aceitação", "Ao usar o Save That Second você aceita estes termos. Eles podem ser atualizados: a versão vigente está sempre no botão “📄 Termos”."]
    ] },
    de: { btn: "📄 Bedingungen", title: "Nutzungsbedingungen von Save That Second", accept: "Gelesen und akzeptiert", close: "Schließen", pts: [
      ["Was Save That Second ist", "Save That Second ist ein Werkzeug. Es zeigt Videos von Drittplattformen (Twitch, YouTube) mit deren offiziellen Playern und ermöglicht es, aufzunehmen, was auf deinem Bildschirm erscheint."],
      ["Du bist verantwortlich", "Du allein bist für die Inhalte verantwortlich, die du mit Save That Second ansiehst, aufnimmst, speicherst und veröffentlichst. Du musst das Urheberrecht, die Bildrechte von Personen und die Regeln von Twitch, YouTube und den sozialen Netzwerken einhalten."],
      ["Richtige Nutzung", "Nutze Save That Second für deine eigenen Inhalte oder solche, die du nutzen darfst (z. B. mit Erlaubnis des Streamers oder Urhebers). Nutze es nicht, um fremde Inhalte ohne Erlaubnis zu kopieren oder erneut zu veröffentlichen."],
      ["Keine Verbindung zu den Plattformen", "Save That Second ist nicht mit Twitch, YouTube oder Google verbunden, nicht von ihnen gesponsert oder genehmigt. Namen und Marken gehören ihren jeweiligen Inhabern."],
      ["Bereitstellung „wie besehen“", "Save That Second funktioniert über die Player der Plattformen: ändern diese Regeln oder Technik, können Funktionen ausfallen. Soweit gesetzlich zulässig, haften wir nicht für Schäden aus der Nutzung oder Nichtnutzbarkeit der App."],
      ["Datenschutz", "Kein Konto nötig. Die Clips bleiben auf deinem Computer. Die App speichert in deinem Browser nur den genutzten Kanal oder Link, die Sprache sowie den Test- und Pro-Status."],
      ["Käufe", "Pro wird über den beim Bezahlen angegebenen Verkäufer gekauft, der die Quittung ausstellt. Erstattungen nach den Bedingungen des Verkäufers und dem Recht deines Landes."],
      ["Urheberrecht", "Save That Second ist urheberrechtlich geschützt. © 2026 ciuffa62 – Alle Rechte vorbehalten. Das Kopieren, Ändern, Weiterverbreiten oder Weiterverkaufen der App, ihres Codes oder ihrer Grafiken ohne schriftliche Genehmigung des Urhebers ist untersagt."],
      ["Annahme", "Mit der Nutzung von Save That Second akzeptierst du diese Bedingungen. Sie können aktualisiert werden: die gültige Fassung findest du immer unter „📄 Bedingungen“."]
    ] },
    fr: { btn: "📄 Conditions", title: "Conditions d'utilisation de Save That Second", accept: "J'ai lu et j'accepte", close: "Fermer", pts: [
      ["Ce qu'est Save That Second", "Save That Second est un outil. Il affiche des vidéos de plateformes tierces (Twitch, YouTube) avec leurs lecteurs officiels et permet d'enregistrer ce qui apparaît sur l'écran de ton ordinateur."],
      ["Tu es responsable", "Tu es seul responsable des contenus que tu regardes, enregistres, sauvegardes et publies avec Save That Second. Tu dois respecter le droit d'auteur, le droit à l'image des personnes et les règles de Twitch, YouTube et des réseaux où tu publies."],
      ["Bon usage", "Utilise Save That Second pour tes propres contenus ou ceux que tu as le droit d'utiliser (par exemple avec l'accord du streamer ou de l'auteur). Ne l'utilise pas pour copier ou republier les contenus d'autrui sans autorisation."],
      ["Aucun lien avec les plateformes", "Save That Second n'est ni affilié, ni sponsorisé, ni approuvé par Twitch, YouTube ou Google. Les noms et marques appartiennent à leurs propriétaires."],
      ["Service « en l'état »", "Save That Second fonctionne grâce aux lecteurs des plateformes : si elles changent leurs règles ou leur technologie, certaines fonctions peuvent cesser de fonctionner. Dans les limites permises par la loi, nous déclinons toute responsabilité pour les dommages liés à l'utilisation de l'appli ou à l'impossibilité de l'utiliser."],
      ["Confidentialité", "Aucun compte nécessaire. Les clips restent sur ton ordinateur. L'appli enregistre seulement dans ton navigateur la chaîne ou le lien utilisé, la langue et l'état de l'essai et du Pro."],
      ["Achats", "Le Pro s'achète auprès du vendeur indiqué lors du paiement, qui émet le reçu. Remboursements selon les conditions du vendeur et la loi de ton pays."],
      ["Droits d'auteur", "Save That Second est protégé par le droit d'auteur. © 2026 ciuffa62 – Tous droits réservés. Il est interdit de copier, modifier, redistribuer ou revendre l'appli, son code ou ses graphismes sans l'autorisation écrite de l'auteur."],
      ["Acceptation", "En utilisant Save That Second, tu acceptes ces conditions. Elles peuvent être mises à jour : la version en vigueur est toujours accessible via le bouton « 📄 Conditions »."]
    ] },
    tr: { btn: "📄 Koşullar", title: "Save That Second Kullanım Koşulları", accept: "Okudum ve kabul ediyorum", close: "Kapat", pts: [
      ["Save That Second nedir", "Save That Second bir araçtır. Üçüncü taraf platformların (Twitch, YouTube) videolarını kendi resmi oynatıcılarıyla gösterir ve bilgisayar ekranında görüneni kaydetmeni sağlar."],
      ["Sorumluluk sende", "Save That Second ile izlediğin, kaydettiğin, sakladığın ve yayınladığın içeriklerden yalnızca sen sorumlusun. Telif haklarına, kişilerin görüntü haklarına ve Twitch, YouTube ile paylaştığın sosyal ağların kurallarına uymalısın."],
      ["Doğru kullanım", "Save That Second'ı kendi içeriklerin ya da kullanma hakkın olan içerikler için kullan (örneğin yayıncının veya sahibinin izniyle). Başkalarının içeriklerini izinsiz kopyalamak veya yeniden yayınlamak için kullanma."],
      ["Platformlarla bağlantı yok", "Save That Second; Twitch, YouTube veya Google ile bağlantılı değildir, onlar tarafından desteklenmez veya onaylanmaz. Adlar ve markalar sahiplerine aittir."],
      ["“Olduğu gibi” hizmet", "Save That Second platformların oynatıcılarıyla çalışır: kurallarını veya teknolojilerini değiştirirlerse bazı özellikler çalışmayabilir. Yasaların izin verdiği ölçüde, uygulamanın kullanımından veya kullanılamamasından doğan zararlardan sorumlu değiliz."],
      ["Gizlilik", "Hesap gerekmez. Klipler bilgisayarında kalır. Uygulama tarayıcında yalnızca kullanılan kanalı veya bağlantıyı, dili, deneme ve Pro durumunu saklar."],
      ["Satın alma", "Pro, ödeme sırasında gösterilen satıcı üzerinden satın alınır ve makbuzu o düzenler. İadeler satıcının koşullarına ve ülkenin yasalarına göre yapılır."],
      ["Telif hakkı", "Save That Second telif hakkıyla korunmaktadır. © 2026 ciuffa62 – Tüm hakları saklıdır. Uygulamanın, kodunun veya grafiklerinin yazarın yazılı izni olmadan kopyalanması, değiştirilmesi, yeniden dağıtılması veya satılması yasaktır."],
      ["Kabul", "Save That Second'ı kullanarak bu koşulları kabul edersin. Koşullar güncellenebilir: geçerli sürüm her zaman “📄 Koşullar” düğmesindedir."]
    ] },
    pl: { btn: "📄 Warunki", title: "Warunki korzystania z Save That Second", accept: "Przeczytałem i akceptuję", close: "Zamknij", pts: [
      ["Czym jest Save That Second", "Save That Second to narzędzie. Pokazuje filmy z platform zewnętrznych (Twitch, YouTube) za pomocą ich oficjalnych odtwarzaczy i pozwala nagrywać to, co widać na ekranie komputera."],
      ["Odpowiadasz ty", "Tylko ty odpowiadasz za treści, które oglądasz, nagrywasz, zapisujesz i publikujesz za pomocą Save That Second. Musisz przestrzegać praw autorskich, praw do wizerunku osób oraz zasad Twitcha, YouTube i serwisów, w których publikujesz."],
      ["Właściwe użycie", "Używaj Save That Second do własnych treści lub tych, do których masz prawo (np. za zgodą streamera lub autora). Nie używaj go do kopiowania ani ponownego publikowania cudzych treści bez zgody."],
      ["Brak powiązań z platformami", "Save That Second nie jest powiązane, sponsorowane ani zatwierdzone przez Twitch, YouTube ani Google. Nazwy i znaki towarowe należą do ich właścicieli."],
      ["Usługa „taka, jaka jest”", "Save That Second działa dzięki odtwarzaczom platform: jeśli zmienią one zasady lub technologię, niektóre funkcje mogą przestać działać. W granicach prawa nie odpowiadamy za szkody wynikające z korzystania z aplikacji lub braku możliwości korzystania z niej."],
      ["Prywatność", "Nie potrzebujesz konta. Klipy zostają na twoim komputerze. Aplikacja zapisuje w przeglądarce tylko użyty kanał lub link, język oraz stan okresu próbnego i Pro."],
      ["Zakupy", "Pro kupuje się u sprzedawcy wskazanego przy płatności, który wystawia potwierdzenie. Zwroty według warunków sprzedawcy i prawa twojego kraju."],
      ["Prawa autorskie", "Save That Second jest chroniony prawem autorskim. © 2026 ciuffa62 – Wszelkie prawa zastrzeżone. Kopiowanie, modyfikowanie, rozpowszechnianie lub odsprzedaż aplikacji, jej kodu lub grafiki bez pisemnej zgody autora jest zabronione."],
      ["Akceptacja", "Korzystając z Save That Second, akceptujesz te warunki. Mogą być aktualizowane: obowiązująca wersja jest zawsze dostępna pod przyciskiem „📄 Warunki”."]
    ] }
  };
  // 30 nov 2026: punto sulla musica e privacy aggiornata (webcam, microfono, collegamenti dell'app)
  (function (N) {
    Object.keys(N).forEach(function (l) { var c = C[l], n = N[l]; if (!c) return; c.pts[5] = n.privacy; c.pts.splice(3, 0, n.musica); });
  })({
    it: {
      musica: ["Musica, voci e immagini nelle clip", "La musica che aggiungi deve essere tua oppure devi avere il diritto di usarla: le canzoni famose possono far bloccare o togliere la clip dai social. Lo stesso vale per voci, volti e loghi di altre persone che compaiono nelle tue clip. Save That Second non fornisce musica e non controlla i diritti di quello che aggiungi: ne rispondi tu."],
      privacy: ["Privacy", "Non serve nessun account e non raccogliamo dati personali. Le clip, la tua voce e le immagini della webcam restano sul tuo computer e non vengono mandate a nessuno. L'app salva nel tuo browser solo il canale o il link usato, la lingua e lo stato della prova o del Pro. Per funzionare si collega ai lettori di Twitch e YouTube, a decapi.me (per trovare le registrazioni e le dirette passate) e al sito di Save That Second (per controllare se c'è una versione nuova)."]
    },
    en: {
      musica: ["Music, voices and images in your clips", "Any music you add must be yours or you must have the right to use it: famous songs can get your clip blocked or removed from social media. The same goes for other people's voices, faces and logos that appear in your clips. Save That Second does not provide music and does not check the rights to what you add: you are responsible for it."],
      privacy: ["Privacy", "No account is needed and we don't collect personal data. Your clips, your voice and your webcam images stay on your computer and are not sent to anyone. The app only stores in your browser the channel or link you used, the language and the trial or Pro status. To work, it connects to the Twitch and YouTube players, to decapi.me (to find recordings and past streams) and to the Save That Second website (to check whether there is a new version)."]
    },
    es: {
      musica: ["Música, voces e imágenes en los clips", "La música que añadas debe ser tuya o debes tener derecho a usarla: las canciones famosas pueden hacer que el clip se bloquee o se elimine de las redes. Lo mismo vale para voces, caras y logotipos de otras personas que aparezcan en tus clips. Save That Second no proporciona música ni comprueba los derechos de lo que añades: eres tú quien responde."],
      privacy: ["Privacidad", "No necesitas cuenta y no recogemos datos personales. Los clips, tu voz y las imágenes de la webcam se quedan en tu ordenador y no se envían a nadie. La app solo guarda en tu navegador el canal o enlace usado, el idioma y el estado de la prueba o del Pro. Para funcionar se conecta a los reproductores de Twitch y YouTube, a decapi.me (para encontrar las grabaciones y los directos anteriores) y a la web de Save That Second (para comprobar si hay una versión nueva)."]
    },
    pt: {
      musica: ["Música, vozes e imagens nos clipes", "A música que você adicionar deve ser sua ou você deve ter o direito de usá-la: músicas famosas podem fazer o clipe ser bloqueado ou removido das redes. O mesmo vale para vozes, rostos e logos de outras pessoas que aparecem nos seus clipes. O Save That Second não fornece música e não verifica os direitos do que você adiciona: a responsabilidade é sua."],
      privacy: ["Privacidade", "Não precisa de conta e não coletamos dados pessoais. Os clipes, a sua voz e as imagens da webcam ficam no seu computador e não são enviados a ninguém. O app só guarda no seu navegador o canal ou link usado, o idioma e o status do teste ou do Pro. Para funcionar ele se conecta aos players da Twitch e do YouTube, ao decapi.me (para achar as gravações e as lives anteriores) e ao site do Save That Second (para verificar se há uma versão nova)."]
    },
    de: {
      musica: ["Musik, Stimmen und Bilder in den Clips", "Die Musik, die du hinzufügst, muss dir gehören oder du musst das Recht haben, sie zu verwenden: Bekannte Songs können dazu führen, dass der Clip in sozialen Netzwerken gesperrt oder entfernt wird. Dasselbe gilt für Stimmen, Gesichter und Logos anderer Personen in deinen Clips. Save That Second stellt keine Musik bereit und prüft nicht die Rechte an dem, was du hinzufügst: dafür bist du verantwortlich."],
      privacy: ["Datenschutz", "Du brauchst kein Konto, und wir sammeln keine persönlichen Daten. Die Clips, deine Stimme und die Bilder der Webcam bleiben auf deinem Computer und werden an niemanden geschickt. Die App speichert in deinem Browser nur den verwendeten Kanal oder Link, die Sprache und den Status von Test oder Pro. Um zu funktionieren, verbindet sie sich mit den Playern von Twitch und YouTube, mit decapi.me (um Aufzeichnungen und frühere Streams zu finden) und mit der Website von Save That Second (um zu prüfen, ob es eine neue Version gibt)."]
    },
    fr: {
      musica: ["Musique, voix et images dans les clips", "La musique que tu ajoutes doit être la tienne ou tu dois avoir le droit de l'utiliser : les chansons connues peuvent faire bloquer ou supprimer le clip des réseaux sociaux. C'est pareil pour les voix, les visages et les logos d'autres personnes qui apparaissent dans tes clips. Save That Second ne fournit pas de musique et ne vérifie pas les droits de ce que tu ajoutes : tu en es responsable."],
      privacy: ["Confidentialité", "Aucun compte n'est nécessaire et nous ne collectons aucune donnée personnelle. Les clips, ta voix et les images de la webcam restent sur ton ordinateur et ne sont envoyés à personne. L'app enregistre seulement dans ton navigateur la chaîne ou le lien utilisé, la langue et l'état de l'essai ou du Pro. Pour fonctionner, elle se connecte aux lecteurs de Twitch et YouTube, à decapi.me (pour trouver les enregistrements et les lives précédents) et au site de Save That Second (pour vérifier s'il existe une nouvelle version)."]
    },
    tr: {
      musica: ["Kliplerdeki müzik, sesler ve görüntüler", "Eklediğin müzik senin olmalı ya da onu kullanma hakkına sahip olmalısın: ünlü şarkılar klibin sosyal medyada engellenmesine veya kaldırılmasına yol açabilir. Kliplerinde görünen başka kişilerin sesleri, yüzleri ve logoları için de aynısı geçerlidir. Save That Second müzik sağlamaz ve eklediklerinin haklarını kontrol etmez: sorumluluk sende."],
      privacy: ["Gizlilik", "Hesap gerekmez ve kişisel veri toplamayız. Klipler, sesin ve webcam görüntüleri bilgisayarında kalır ve kimseye gönderilmez. Uygulama tarayıcında yalnızca kullandığın kanalı veya bağlantıyı, dili ve deneme ya da Pro durumunu saklar. Çalışmak için Twitch ve YouTube oynatıcılarına, decapi.me'ye (kayıtları ve önceki yayınları bulmak için) ve Save That Second sitesine (yeni sürüm olup olmadığını kontrol etmek için) bağlanır."]
    },
    pl: {
      musica: ["Muzyka, głosy i obrazy w klipach", "Muzyka, którą dodajesz, musi być twoja albo musisz mieć prawo jej używać: znane piosenki mogą sprawić, że klip zostanie zablokowany lub usunięty z mediów społecznościowych. To samo dotyczy głosów, twarzy i logo innych osób, które pojawiają się w twoich klipach. Save That Second nie dostarcza muzyki i nie sprawdza praw do tego, co dodajesz: odpowiadasz za to ty."],
      privacy: ["Prywatność", "Nie potrzebujesz konta i nie zbieramy danych osobowych. Klipy, twój głos i obraz z kamery zostają na twoim komputerze i nie są nikomu wysyłane. Aplikacja zapisuje w przeglądarce tylko użyty kanał lub link, język i stan wersji próbnej lub Pro. Do działania łączy się z odtwarzaczami Twitcha i YouTube, z decapi.me (by znaleźć nagrania i poprzednie transmisje) oraz ze stroną Save That Second (by sprawdzić, czy jest nowa wersja)."]
    }
  });
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  // per provare: ?primavolta=1 rifà tutto come la prima apertura (lingua, Info, Condizioni)
  if (/[?&]primavolta=1/.test(location.search)) { try { localStorage.removeItem("rivedi_terms_ok"); localStorage.removeItem("rivedi_lang"); } catch (e) {} }
  var h1 = document.querySelector("h1"), btn = document.createElement("button");
  btn.className = "pagebtn"; btn.id = "termsbtn";
  if (h1) { var lb = document.getElementById("langsel"); h1.insertBefore(btn, lb || null); }
  var ov = document.createElement("div");
  ov.className = "pagemodal termsmodal"; ov.hidden = true;
  ov.innerHTML = '<div class="pagecard"><button class="x pageclose" aria-label="×">×</button><div class="pagebody"></div><button class="termsok"></button></div>';
  document.body.appendChild(ov);
  var current = "it", mandatory = false;
  function paint() {
    var c = C[current] || C.it;
    btn.textContent = c.btn;
    ov.querySelector(".pagebody").innerHTML = "<h2>" + esc(c.title) + "</h2><ol class='pagesteps'>" +
      c.pts.map(function (p) { return "<li><b>" + esc(p[0]) + "</b><br>" + esc(p[1]) + "</li>"; }).join("") + "</ol>";
    ov.querySelector(".termsok").textContent = mandatory ? c.accept : c.close;
    ov.querySelector(".pageclose").hidden = mandatory;
  }
  function open(m) { mandatory = !!m; paint(); ov.hidden = false; }
  btn.addEventListener("click", function () { open(false); });
  ov.querySelector(".termsok").addEventListener("click", function () { if (mandatory) store("rivedi_terms_ok", "1"); ov.hidden = true; });
  ov.addEventListener("click", function (e) { if (!mandatory && (e.target === ov || e.target.classList.contains("pageclose"))) ov.hidden = true; });
  window.RivediCondizioni = { render: function (l) { current = C[l] ? l : "it"; paint(); } };
  // prima apertura: prima le Info (cosa è e cosa non è Save That Second), poi le Condizioni da accettare
  if (!store("rivedi_terms_ok")) {
    paint();
    if (window.RivediPagine && window.RivediPagine.primaVolta) window.RivediPagine.primaVolta(function () { open(true); });
    else open(true);
  } else paint();
})();
