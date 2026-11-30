// Save That Second – pagine Aiuto e Informazioni nelle 8 lingue
(function () {
  var P = {
    it: { help: "❓ Aiuto", infoLabel: "ℹ️ Info", close: "Chiudi",
      helpTitle: "Come si usa Save That Second",
      steps: [
        ["Collegati", "Scrivi il nome del canale Twitch, oppure incolla il link di una diretta o di un video YouTube, e premi Collegati. Vedi il video e la chat."],
        ["⏪ Torna indietro", "Premi ⏪ Torna indietro: si apre una finestrella con il passato della diretta, mentre la diretta continua."],
        ["Scegli il pezzo", "Con la linguetta gialla ⇔ porti il pezzo nella zona giusta. Poi muovi la maniglia verde (inizio) e quella rossa (fine). Il riquadro giallo mostra Inizio, Fine e Durata."],
        ["⏺ Registra", "Premi ⏺ Registra e, nella finestra di Chrome, scegli «Questa scheda» e Condividi. La registrazione parte dalla verde e si ferma da sola sulla rossa."],
        ["💾 Salva / 📤 Condividi", "Guarda l'anteprima, poi 💾 Salva per scegliere la cartella oppure 📤 Salva e condividi per mandarla subito sui social."],
        ["Prova e Pro", "Per 15 giorni la prova è gratuita: clip in 720p con il marchio Save That Second. Con Pro hai Full HD 1080p, nessun marchio e clip illimitate, con un pagamento solo."]
      ],
      faqTitle: "Problemi frequenti",
      faq: [
        ["Posso tradurre i sottotitoli nella mia lingua? (Pro + Sottotitoli)", "Sì. Dopo aver creato i sottotitoli premi «🌍 Traduci nella mia lingua»: vengono tradotti nella lingua dell'app (quella del tuo computer). Usa il traduttore integrato di Google Chrome, sul tuo computer e senza costi: la prima volta Chrome scarica da solo il pacchetto per quella coppia di lingue. Funziona su Google Chrome aggiornato, anche con Save That Second installato; su altri browser potrebbe non essere disponibile. Controlla sempre il risultato: le parole con più significati (per esempio «goal») a volte vanno corrette a mano. «↩ Lingua originale» torna al testo originale."],
        ["Dove funziona Save That Second?", "Funziona tutto su computer (Windows, Mac, Linux) con Google Chrome, Microsoft Edge oppure Opera. Su Firefox e Safari puoi guardare le dirette e tornare indietro, ma non registrare le clip, perché manca una funzione del browser. Su telefoni e tablet puoi guardare, ma non registrare: per un video dal telefono usa la registrazione dello schermo del telefono. I sottotitoli automatici (Pro) richiedono circa 690 MB di spazio sul computer."],
        ["Come unisco più clip in un solo video? (Pro)", "Dopo una registrazione premi «🎞 Unisci clip». Le clip che registri entrano da sole nell'elenco; con «➕ Aggiungi video dal computer» puoi aggiungere anche clip salvate prima. Mettile in ordine con ▲ ▼, scegli la transizione tra una clip e l'altra (Taglio netto, Dissolvenza incrociata, Passaggio dal nero, Flash bianco, Scorrimento, Zoom) e premi «✅ Crea video unito». Poi puoi aggiungere testo, musica ed effetti con «✏️ Testo e musica»."],
        ["Quali effetti posso aggiungere? (Pro)", "In «✏️ Testo e musica», riquadro «✨ Effetti»: animazione del testo (Pop, Dissolvenza, Macchina da scrivere, Scivola, Rimbalzo, Vibrazione, Pulsazione), filtri (Bianco e nero, Vintage, Colori accesi, Più contrasto, Caldo, Freddo, Cinema, Sogno), Zoom lento, Flash all'inizio, ingresso dal nero e uscita verso il nero. Guarda il risultato con «▶ Anteprima» e poi premi «✅ Crea clip»."],
        ["Come creo i sottotitoli automatici? (Pro + Sottotitoli)", "In «✏️ Testo e musica» premi «💬 Crea sottotitoli dal parlato»: Save That Second ascolta la clip e scrive cosa viene detto, frase per frase e a tempo. Puoi correggere ogni frase. La prima volta scarica il riconoscimento vocale (circa 670 MB), poi resta salvato. Tutto avviene sul tuo computer: l'audio non viene mandato a nessuno."],
        ["Come registro in verticale (9:16) o quadrato (1:1)?", "Nella finestra Save That Second, accanto a «qualità», scegli il «formato»: 16:9 orizzontale (YouTube), 9:16 verticale (TikTok, Reels, Shorts) o 1:1 quadrato (post Instagram). Con 9:16 o 1:1 compare un riquadro giallo sul video: trascinalo sulla zona che vuoi tenere e ingrandiscilo o rimpiccioliscilo dal quadratino nell'angolo. Poi premi «⏺ Registra»: viene registrata solo la zona dentro il riquadro, già nel formato giusto."],
        ["Come aggiungo testo e musica alla clip? (Pro)", "Dopo la registrazione premi «✏️ Testo e musica». Scrivi il testo (anche emoji), scegli lo stile e mettilo dove vuoi cliccando nell'anteprima. Per la musica carica un tuo brano, taglialo con la maniglia verde e la rossa sull'onda e premi «✂ Conferma taglio»: il pezzo si salva in «I miei brani» e il video si crea da solo. Poi premi «💾 Salva» o «📤 Salva e condividi»."],
        ["Come installo Save That Second sul computer?", "È facoltativo: puoi usare Save That Second nel browser oppure installarlo. Per installarlo premi «⬇️ Installa app» in alto e conferma. Save That Second avrà la sua icona sul desktop e si aprirà nella sua finestra. Se il pulsante non c'è, l'app è già installata oppure il browser non lo permette (serve Chrome, Edge o Opera). Per toglierla: apri Save That Second, menu ⋮ in alto a destra → Disinstalla."],
        ["Il video è sfocato o c'è «Inizia a guardare»", "È l'avviso di Twitch per i contenuti per adulti: premi «Inizia a guardare» sul video, anche nella finestrella."],
        ["C'è la pubblicità", "La mette Twitch quando apri un canale: aspetta 15-30 secondi."],
        ["Non posso tornare indietro", "Il canale deve essere in diretta e salvare le registrazioni. Se le riserva agli abbonati, non si può rivedere."],
        ["La registrazione non parte", "Se in basso vedi «premi ▶ sul video», premi play sul video grande."],
        ["Sento l'eco", "Hai Save That Second aperto in più schede: chiudi quelle in più."]
      ],
      infoTitle: "Informazioni su Save That Second",
      info: [
        "Riconoscimento vocale: NVIDIA Parakeet TDT 0.6B v3 (licenza CC-BY-4.0).",
        "Save That Second ti permette di tornare indietro in qualsiasi diretta Twitch o YouTube mentre è ancora in corso, scegliere il momento migliore al secondo, registrarlo e condividerlo sui social.",
        "💻 Due modi per usarlo: direttamente nel browser, senza installare niente, oppure installato come app con la sua icona sul desktop. Scegli tu.",
        "💻 Dove funziona: su computer (Windows, Mac, Linux) con Google Chrome, Microsoft Edge oppure Opera, dove funziona tutto. Su Firefox, Safari, telefoni e tablet puoi guardare e tornare indietro, ma NON registrare le clip.",
        "⚠️ Puoi tornare indietro solo se il canale salva le sue dirette. Alcuni canali non le salvano: in quel caso non puoi tornare indietro né registrare i momenti già passati, puoi solo guardare la diretta.",
        "Privacy: non serve nessun account. Le clip restano sul tuo computer. L'app ricorda solo il canale, la lingua e lo stato della prova, salvati nel tuo browser.",
        "Save That Second non è un prodotto di Twitch, YouTube o Google e non è collegato a loro. Twitch e YouTube sono marchi dei rispettivi proprietari.",
        "Pubblica solo clip del tuo canale o con il permesso dello streamer."
      ], version: "Versione 1.0" },
    en: { help: "❓ Help", infoLabel: "ℹ️ Info", close: "Close",
      helpTitle: "How to use Save That Second",
      steps: [
        ["Connect", "Type a Twitch channel name, or paste the link of a YouTube live or video, and press Connect. You'll see the video and the chat."],
        ["⏪ Go back", "Press ⏪ Go back: a small window opens with the past of the stream, while the live keeps going."],
        ["Pick the clip", "Use the yellow ⇔ tab to move the clip to the right area. Then move the green handle (start) and the red one (end). The yellow box shows Start, End and Length."],
        ["⏺ Record", "Press ⏺ Record and, in Chrome's dialog, choose «This tab» and Share. Recording starts at the green handle and stops by itself at the red one."],
        ["💾 Save / 📤 Share", "Check the preview, then 💾 Save to choose the folder or 📤 Save and share to send it straight to social media."],
        ["Trial and Pro", "The first 15 days are free: 720p clips with the Save That Second watermark. Pro gives you Full HD 1080p, no watermark and unlimited clips, with a single payment."]
      ],
      faqTitle: "Common problems",
      faq: [
        ["Can I translate the subtitles into my language? (Pro + Subtitles)", "Yes. After creating the subtitles, press «🌍 Translate into my language»: they are translated into the app language (your computer's). It uses Google Chrome's built-in translator, on your computer and free: the first time Chrome downloads the pack for that language pair by itself. It works on up-to-date Google Chrome, also with Save That Second installed; on other browsers it may not be available. Always check the result: words with several meanings sometimes need a manual fix. «↩ Original language» goes back to the original text."],
        ["Where does Save That Second work?", "Everything works on computers (Windows, Mac, Linux) with Google Chrome, Microsoft Edge or Opera. On Firefox and Safari you can watch live streams and go back, but not record clips, because a browser feature is missing. On phones and tablets you can watch but not record: to make a video on your phone, use the phone's screen recording. Automatic subtitles (Pro) need about 690 MB of space on the computer."],
        ["How do I join several clips into one video? (Pro)", "After a recording press «🎞 Join clips». Clips you record are added to the list automatically; with «➕ Add videos from your computer» you can add clips saved earlier too. Order them with ▲ ▼, pick the transition between clips (Hard cut, Crossfade, Dip to black, White flash, Slide, Zoom) and press «✅ Create joined video». Then you can add text, music and effects with «✏️ Text and music»."],
        ["Which effects can I add? (Pro)", "In «✏️ Text and music», box «✨ Effects»: text animation (Pop, Fade, Typewriter, Slide, Bounce, Shake, Pulse), filters (Black and white, Vintage, Vivid colors, More contrast, Warm, Cool, Cinema, Dream), Slow zoom, Flash at the start, fade in from black and fade out to black. Check the result with «▶ Preview», then press «✅ Create clip»."],
        ["How do I create automatic subtitles? (Pro + Subtitles)", "In «✏️ Text and music» press «💬 Create subtitles from speech»: Save That Second listens to the clip and writes what is said, line by line and in sync. You can correct each line. The first time it downloads the speech recognizer (about 670 MB), then it stays saved. Everything happens on your computer: the audio is not sent anywhere."],
        ["How do I record vertical (9:16) or square (1:1)?", "In the Save That Second window, next to «quality», choose the «format»: 16:9 landscape (YouTube), 9:16 vertical (TikTok, Reels, Shorts) or 1:1 square (Instagram posts). With 9:16 or 1:1 a yellow box appears on the video: drag it over the area you want to keep and resize it from the little square in the corner. Then press «⏺ Record»: only the area inside the box is recorded, already in the right format."],
        ["How do I add text and music to a clip? (Pro)", "After recording, press «✏️ Text and music». Type your text (emoji too), pick a style and place it by clicking in the preview. For music, load your own track, cut it with the green and red handles on the waveform and press «✂ Confirm cut»: the piece is saved to «My tracks» and the video is created automatically. Then press «💾 Save» or «📤 Save and share»."],
        ["How do I install Save That Second on my computer?", "It's optional: you can use Save That Second in the browser or install it. To install it, click «⬇️ Install app» at the top and confirm. Save That Second gets its own desktop icon and opens in its own window. If the button isn't there, the app is already installed or your browser doesn't support it (use Chrome, Edge or Opera). To remove it: open Save That Second, menu ⋮ at the top right → Uninstall."],
        ["The video is blurred or shows «Start watching»", "It's Twitch's warning for mature content: press «Start watching» on the video, in the small window too."],
        ["There's an ad", "Twitch shows it when you open a channel: wait 15-30 seconds."],
        ["I can't go back", "The channel must be live and save its broadcasts. If they're for subscribers only, rewinding isn't possible."],
        ["Recording doesn't start", "If you see «press ▶ on the video» at the bottom, press play on the big video."],
        ["I hear an echo", "Save That Second is open in several tabs: close the extra ones."]
      ],
      infoTitle: "About Save That Second",
      info: [
        "Riconoscimento vocale: NVIDIA Parakeet TDT 0.6B v3 (licenza CC-BY-4.0).",
        "Save That Second lets you go back in any Twitch or YouTube live stream while it's still running, pick the best moment to the second, record it and share it on social media.",
        "💻 Two ways to use it: right in your browser, nothing to install, or installed as an app with its own desktop icon. Your choice.",
        "💻 Where it works: on computers (Windows, Mac, Linux) with Google Chrome, Microsoft Edge or Opera, where everything works. On Firefox, Safari, phones and tablets you can watch and go back, but you CANNOT record clips.",
        "⚠️ You can only go back if the channel saves its live streams. Some channels don't save them: in that case you can't rewind or record moments that have already passed, you can only watch the live.",
        "Privacy: no account needed. Clips stay on your computer. The app only remembers the channel, the language and the trial status, saved in your browser.",
        "Save That Second is not a product of Twitch, YouTube or Google and is not affiliated with them. Twitch and YouTube are trademarks of their respective owners.",
        "Only publish clips from your own channel or with the streamer's permission."
      ], version: "Version 1.0" },
    es: { help: "❓ Ayuda", infoLabel: "ℹ️ Info", close: "Cerrar",
      helpTitle: "Cómo usar Save That Second",
      steps: [
        ["Conectar", "Escribe el nombre de un canal de Twitch, o pega el enlace de un directo o vídeo de YouTube, y pulsa Conectar. Verás el vídeo y el chat."],
        ["⏪ Volver atrás", "Pulsa ⏪ Volver atrás: se abre una ventana con el pasado del directo, mientras el directo sigue."],
        ["Elige el fragmento", "Con la pestaña amarilla ⇔ llevas el fragmento a la zona correcta. Luego mueve el tirador verde (inicio) y el rojo (fin). El cuadro amarillo muestra Inicio, Fin y Duración."],
        ["⏺ Grabar", "Pulsa ⏺ Grabar y, en el cuadro de Chrome, elige «Esta pestaña» y Compartir. La grabación empieza en el verde y se detiene sola en el rojo."],
        ["💾 Guardar / 📤 Compartir", "Mira la vista previa y pulsa 💾 Guardar para elegir la carpeta o 📤 Guardar y compartir para enviarlo a tus redes."],
        ["Prueba y Pro", "Los primeros 15 días son gratis: clips en 720p con la marca Save That Second. Pro te da Full HD 1080p, sin marca y clips ilimitados, con un solo pago."]
      ],
      faqTitle: "Problemas frecuentes",
      faq: [
        ["¿Puedo traducir los subtítulos a mi idioma? (Pro + Subtítulos)", "Sí. Después de crear los subtítulos pulsa «🌍 Traducir a mi idioma»: se traducen al idioma de la app (el de tu ordenador). Usa el traductor integrado de Google Chrome, en tu ordenador y sin coste: la primera vez Chrome descarga solo el paquete de ese par de idiomas. Funciona en Google Chrome actualizado, también con Save That Second instalado; en otros navegadores puede no estar disponible. Revisa siempre el resultado: las palabras con varios significados a veces hay que corregirlas a mano. «↩ Idioma original» vuelve al texto original."],
        ["¿Dónde funciona Save That Second?", "Todo funciona en ordenador (Windows, Mac, Linux) con Google Chrome, Microsoft Edge u Opera. En Firefox y Safari puedes ver los directos y volver atrás, pero no grabar clips, porque falta una función del navegador. En móviles y tablets puedes ver, pero no grabar: para un vídeo desde el móvil usa la grabación de pantalla del teléfono. Los subtítulos automáticos (Pro) necesitan unos 690 MB de espacio en el ordenador."],
        ["¿Cómo uno varios clips en un solo vídeo? (Pro)", "Después de grabar pulsa «🎞 Unir clips». Los clips que grabas entran solos en la lista; con «➕ Añadir vídeos del ordenador» puedes añadir también clips guardados antes. Ordénalos con ▲ ▼, elige la transición entre clips (Corte directo, Fundido cruzado, Paso por negro, Destello blanco, Deslizamiento, Zoom) y pulsa «✅ Crear vídeo unido». Luego puedes añadir texto, música y efectos con «✏️ Texto y música»."],
        ["¿Qué efectos puedo añadir? (Pro)", "En «✏️ Texto y música», recuadro «✨ Efectos»: animación del texto (Pop, Fundido, Máquina de escribir, Deslizar, Rebote, Vibración, Pulso), filtros (Blanco y negro, Vintage, Colores vivos, Más contraste, Cálido, Frío, Cine, Sueño), Zoom lento, Flash al inicio, entrada desde negro y salida a negro. Mira el resultado con «▶ Vista previa» y luego pulsa «✅ Crear clip»."],
        ["¿Cómo creo subtítulos automáticos? (Pro + Subtítulos)", "En «✏️ Texto y música» pulsa «💬 Crear subtítulos del habla»: Save That Second escucha el clip y escribe lo que se dice, frase a frase y sincronizado. Puedes corregir cada frase. La primera vez descarga el reconocimiento de voz (unos 670 MB) y luego queda guardado. Todo ocurre en tu ordenador: el audio no se envía a nadie."],
        ["¿Cómo grabo en vertical (9:16) o cuadrado (1:1)?", "En la ventana Save That Second, junto a «calidad», elige el «formato»: 16:9 horizontal (YouTube), 9:16 vertical (TikTok, Reels, Shorts) o 1:1 cuadrado (publicaciones de Instagram). Con 9:16 o 1:1 aparece un recuadro amarillo sobre el vídeo: arrástralo a la zona que quieres conservar y cambia su tamaño desde el cuadradito de la esquina. Luego pulsa «⏺ Grabar»: solo se graba la zona dentro del recuadro, ya en el formato correcto."],
        ["¿Cómo añado texto y música al clip? (Pro)", "Después de grabar pulsa «✏️ Texto y música». Escribe el texto (también emoji), elige el estilo y colócalo haciendo clic en la vista previa. Para la música carga tu canción, córtala con el tirador verde y el rojo sobre la onda y pulsa «✂ Confirmar corte»: el fragmento se guarda en «Mis canciones» y el vídeo se crea solo. Luego pulsa «💾 Guardar» o «📤 Guardar y compartir»."],
        ["¿Cómo instalo Save That Second en mi ordenador?", "Es opcional: puedes usar Save That Second en el navegador o instalarlo. Para instalarlo pulsa «⬇️ Instalar app» arriba y confirma. Save That Second tendrá su icono en el escritorio y se abrirá en su propia ventana. Si el botón no aparece, la app ya está instalada o tu navegador no lo permite (usa Chrome, Edge u Opera). Para quitarla: abre Save That Second, menú ⋮ arriba a la derecha → Desinstalar."],
        ["El vídeo está borroso o aparece «Empezar a ver»", "Es el aviso de Twitch para contenido adulto: pulsa «Empezar a ver» en el vídeo, también en la ventana pequeña."],
        ["Hay publicidad", "Twitch la pone al abrir un canal: espera 15-30 segundos."],
        ["No puedo volver atrás", "El canal debe estar en directo y guardar sus emisiones. Si son solo para suscriptores, no se puede."],
        ["La grabación no empieza", "Si abajo ves «pulsa ▶ en el vídeo», pulsa play en el vídeo grande."],
        ["Oigo eco", "Tienes Save That Second abierto en varias pestañas: cierra las que sobran."]
      ],
      infoTitle: "Acerca de Save That Second",
      info: [
        "Riconoscimento vocale: NVIDIA Parakeet TDT 0.6B v3 (licenza CC-BY-4.0).",
        "Save That Second te permite volver atrás en cualquier directo de Twitch o YouTube mientras sigue en curso, elegir el mejor momento al segundo, grabarlo y compartirlo en redes sociales.",
        "💻 Dos formas de usarlo: directamente en el navegador, sin instalar nada, o instalado como app con su icono en el escritorio. Tú eliges.",
        "💻 Dónde funciona: en ordenador (Windows, Mac, Linux) con Google Chrome, Microsoft Edge u Opera, donde funciona todo. En Firefox, Safari, móviles y tablets puedes ver y volver atrás, pero NO grabar clips.",
        "⚠️ Solo puedes volver atrás si el canal guarda sus directos. Algunos canales no los guardan: en ese caso no puedes volver atrás ni grabar los momentos ya pasados, solo puedes ver el directo.",
        "Privacidad: no necesitas cuenta. Los clips se quedan en tu ordenador. La app solo recuerda el canal, el idioma y el estado de la prueba, guardados en tu navegador.",
        "Save That Second no es un producto de Twitch, YouTube ni Google y no está afiliado a ellos. Twitch y YouTube son marcas de sus propietarios.",
        "Publica solo clips de tu canal o con permiso del streamer."
      ], version: "Versión 1.0" },
    pt: { help: "❓ Ajuda", infoLabel: "ℹ️ Info", close: "Fechar",
      helpTitle: "Como usar o Save That Second",
      steps: [
        ["Conectar", "Digite o nome de um canal da Twitch, ou cole o link de uma live ou vídeo do YouTube, e clique em Conectar. Você verá o vídeo e o chat."],
        ["⏪ Voltar", "Clique em ⏪ Voltar: abre uma janelinha com o passado da live, enquanto a live continua."],
        ["Escolha o trecho", "Com a aba amarela ⇔ leve o trecho para a área certa. Depois mova a alça verde (início) e a vermelha (fim). O quadro amarelo mostra Início, Fim e Duração."],
        ["⏺ Gravar", "Clique em ⏺ Gravar e, na caixa do Chrome, escolha «Esta guia» e Compartilhar. A gravação começa na verde e para sozinha na vermelha."],
        ["💾 Salvar / 📤 Compartilhar", "Veja a prévia e clique em 💾 Salvar para escolher a pasta ou 📤 Salvar e compartilhar para mandar direto às redes."],
        ["Teste e Pro", "Os primeiros 15 dias são grátis: clipes em 720p com a marca Save That Second. O Pro dá Full HD 1080p, sem marca e clipes ilimitados, com um pagamento só."]
      ],
      faqTitle: "Problemas comuns",
      faq: [
        ["Posso traduzir as legendas para o meu idioma? (Pro + Legendas)", "Sim. Depois de criar as legendas clique em «🌍 Traduzir para o meu idioma»: elas são traduzidas para o idioma do app (o do seu computador). Usa o tradutor integrado do Google Chrome, no seu computador e sem custo: na primeira vez o Chrome baixa sozinho o pacote desse par de idiomas. Funciona no Google Chrome atualizado, também com o Save That Second instalado; em outros navegadores pode não estar disponível. Confira sempre o resultado: palavras com vários sentidos às vezes precisam de correção manual. «↩ Idioma original» volta ao texto original."],
        ["Onde o Save That Second funciona?", "Tudo funciona no computador (Windows, Mac, Linux) com Google Chrome, Microsoft Edge ou Opera. No Firefox e no Safari você pode assistir às lives e voltar, mas não gravar clipes, porque falta um recurso do navegador. Em celulares e tablets você pode assistir, mas não gravar: para um vídeo no celular, use a gravação de tela do aparelho. As legendas automáticas (Pro) precisam de cerca de 690 MB de espaço no computador."],
        ["Como junto vários clipes em um só vídeo? (Pro)", "Depois de gravar clique em «🎞 Juntar clipes». Os clipes que você grava entram sozinhos na lista; com «➕ Adicionar vídeos do computador» também pode adicionar clipes salvos antes. Ordene com ▲ ▼, escolha a transição entre os clipes (Corte seco, Fusão, Passagem pelo preto, Flash branco, Deslizar, Zoom) e clique em «✅ Criar vídeo unido». Depois pode adicionar texto, música e efeitos em «✏️ Texto e música»."],
        ["Quais efeitos posso adicionar? (Pro)", "Em «✏️ Texto e música», quadro «✨ Efeitos»: animação do texto (Pop, Esmaecer, Máquina de escrever, Deslizar, Quicar, Tremer, Pulsar), filtros (Preto e branco, Vintage, Cores vivas, Mais contraste, Quente, Frio, Cinema, Sonho), Zoom lento, Flash no início, entrada do preto e saída para o preto. Veja o resultado com «▶ Prévia» e depois clique em «✅ Criar clipe»."],
        ["Como crio legendas automáticas? (Pro + Legendas)", "Em «✏️ Texto e música» clique em «💬 Criar legendas da fala»: o Save That Second ouve o clipe e escreve o que é dito, frase por frase e sincronizado. Você pode corrigir cada frase. Na primeira vez baixa o reconhecimento de voz (cerca de 670 MB) e depois fica salvo. Tudo acontece no seu computador: o áudio não é enviado a ninguém."],
        ["Como gravo na vertical (9:16) ou quadrado (1:1)?", "Na janela Save That Second, ao lado de «qualidade», escolha o «formato»: 16:9 horizontal (YouTube), 9:16 vertical (TikTok, Reels, Shorts) ou 1:1 quadrado (posts do Instagram). Com 9:16 ou 1:1 aparece um quadro amarelo no vídeo: arraste-o para a área que quer manter e redimensione pelo quadradinho no canto. Depois clique em «⏺ Gravar»: só a área dentro do quadro é gravada, já no formato certo."],
        ["Como adiciono texto e música ao clipe? (Pro)", "Depois de gravar clique em «✏️ Texto e música». Escreva o texto (emoji também), escolha o estilo e posicione-o clicando na prévia. Para a música carregue a sua, corte-a com a alça verde e a vermelha sobre a onda e clique em «✂ Confirmar corte»: o trecho é salvo em «Minhas músicas» e o vídeo é criado sozinho. Depois clique em «💾 Salvar» ou «📤 Salvar e compartilhar»."],
        ["Como instalo o Save That Second no computador?", "É opcional: você pode usar o Save That Second no navegador ou instalá-lo. Para instalar, clique em «⬇️ Instalar app» no topo e confirme. O Save That Second terá seu ícone na área de trabalho e abrirá em sua própria janela. Se o botão não aparecer, o app já está instalado ou o navegador não permite (use Chrome, Edge ou Opera). Para remover: abra o Save That Second, menu ⋮ no canto superior direito → Desinstalar."],
        ["O vídeo está borrado ou aparece «Começar a assistir»", "É o aviso da Twitch para conteúdo adulto: clique em «Começar a assistir» no vídeo, também na janelinha."],
        ["Aparece propaganda", "A Twitch mostra ao abrir um canal: espere 15-30 segundos."],
        ["Não consigo voltar", "O canal precisa estar ao vivo e salvar as transmissões. Se forem só para inscritos, não dá."],
        ["A gravação não começa", "Se aparecer «clique em ▶ no vídeo», clique em play no vídeo grande."],
        ["Ouço eco", "O Save That Second está aberto em várias guias: feche as extras."]
      ],
      infoTitle: "Sobre o Save That Second",
      info: [
        "Riconoscimento vocale: NVIDIA Parakeet TDT 0.6B v3 (licenza CC-BY-4.0).",
        "O Save That Second permite voltar em qualquer live da Twitch ou do YouTube enquanto ela ainda acontece, escolher o melhor momento no segundo exato, gravar e compartilhar nas redes sociais.",
        "💻 Duas formas de usar: direto no navegador, sem instalar nada, ou instalado como app com ícone na área de trabalho. Você escolhe.",
        "💻 Onde funciona: no computador (Windows, Mac, Linux) com Google Chrome, Microsoft Edge ou Opera, onde tudo funciona. No Firefox, Safari, celulares e tablets você pode assistir e voltar, mas NÃO gravar clipes.",
        "⚠️ Só é possível voltar se o canal salvar as suas lives. Alguns canais não as salvam: nesse caso não dá para voltar nem gravar os momentos que já passaram, só assistir à live.",
        "Privacidade: não precisa de conta. Os clipes ficam no seu computador. O app só lembra o canal, o idioma e o status do teste, salvos no seu navegador.",
        "O Save That Second não é um produto da Twitch, do YouTube ou do Google e não é afiliado a eles. Twitch e YouTube são marcas dos respectivos donos.",
        "Publique só clipes do seu canal ou com permissão do streamer."
      ], version: "Versão 1.0" },
    de: { help: "❓ Hilfe", infoLabel: "ℹ️ Info", close: "Schließen",
      helpTitle: "So benutzt du Save That Second",
      steps: [
        ["Verbinden", "Gib einen Twitch-Kanalnamen ein oder füge den Link eines YouTube-Livestreams oder -Videos ein und klicke auf Verbinden. Du siehst das Video und den Chat."],
        ["⏪ Zurück", "Klicke auf ⏪ Zurück: ein kleines Fenster zeigt die Vergangenheit des Streams, während der Stream weiterläuft."],
        ["Clip wählen", "Mit dem gelben ⇔-Reiter schiebst du den Clip an die richtige Stelle. Dann bewegst du den grünen (Anfang) und den roten Griff (Ende). Das gelbe Feld zeigt Anfang, Ende und Dauer."],
        ["⏺ Aufnehmen", "Klicke auf ⏺ Aufnehmen und wähle im Chrome-Dialog «Dieser Tab» und Teilen. Die Aufnahme beginnt beim grünen Griff und stoppt von selbst beim roten."],
        ["💾 Speichern / 📤 Teilen", "Schau dir die Vorschau an, dann 💾 Speichern für den Ordner oder 📤 Speichern und teilen für soziale Netzwerke."],
        ["Testphase und Pro", "Die ersten 15 Tage sind kostenlos: Clips in 720p mit Save That Second-Wasserzeichen. Pro bietet Full HD 1080p, kein Wasserzeichen und unbegrenzte Clips, mit einer einzigen Zahlung."]
      ],
      faqTitle: "Häufige Probleme",
      faq: [
        ["Kann ich die Untertitel in meine Sprache übersetzen? (Pro + Untertitel)", "Ja. Drück nach dem Erstellen der Untertitel «🌍 In meine Sprache übersetzen»: sie werden in die App-Sprache (die deines Computers) übersetzt. Dafür wird der eingebaute Übersetzer von Google Chrome genutzt, auf deinem Computer und kostenlos: beim ersten Mal lädt Chrome das Paket für dieses Sprachpaar selbst. Funktioniert mit aktuellem Google Chrome, auch mit installiertem Save That Second; in anderen Browsern evtl. nicht verfügbar. Prüf das Ergebnis: Wörter mit mehreren Bedeutungen musst du manchmal von Hand korrigieren. «↩ Originalsprache» stellt den Originaltext wieder her."],
        ["Wo funktioniert Save That Second?", "Alles funktioniert am Computer (Windows, Mac, Linux) mit Google Chrome, Microsoft Edge oder Opera. In Firefox und Safari kannst du Livestreams ansehen und zurückspulen, aber keine Clips aufnehmen, weil dem Browser eine Funktion fehlt. Auf Handys und Tablets kannst du schauen, aber nicht aufnehmen: für ein Video am Handy nutze die Bildschirmaufnahme des Handys. Automatische Untertitel (Pro) brauchen etwa 690 MB Platz auf dem Computer."],
        ["Wie verbinde ich mehrere Clips zu einem Video? (Pro)", "Drück nach einer Aufnahme auf «🎞 Clips verbinden». Aufgenommene Clips landen automatisch in der Liste; mit «➕ Videos vom Computer hinzufügen» kannst du auch früher gespeicherte Clips hinzufügen. Ordne sie mit ▲ ▼, wähle den Übergang zwischen den Clips (Harter Schnitt, Überblendung, Über Schwarz, Weißer Blitz, Schieben, Zoom) und drück «✅ Verbundenes Video erstellen». Danach kannst du mit «✏️ Text und Musik» Text, Musik und Effekte hinzufügen."],
        ["Welche Effekte kann ich hinzufügen? (Pro)", "In «✏️ Text und Musik», Bereich «✨ Effekte»: Textanimation (Pop, Einblenden, Schreibmaschine, Gleiten, Hüpfen, Wackeln, Pulsieren), Filter (Schwarz-Weiß, Vintage, Kräftige Farben, Mehr Kontrast, Warm, Kühl, Kino, Traum), langsamer Zoom, Blitz am Anfang, Ein- und Ausblenden über Schwarz. Prüf das Ergebnis mit «▶ Vorschau» und drück dann «✅ Clip erstellen»."],
        ["Wie erstelle ich automatische Untertitel? (Pro + Untertitel)", "Drück in «✏️ Text und Musik» auf «💬 Untertitel aus der Sprache erstellen»: Save That Second hört den Clip an und schreibt mit, was gesagt wird, Zeile für Zeile und synchron. Jede Zeile lässt sich korrigieren. Beim ersten Mal wird die Spracherkennung geladen (ca. 670 MB), danach bleibt sie gespeichert. Alles passiert auf deinem Computer: der Ton wird nirgendwohin geschickt."],
        ["Wie nehme ich hochkant (9:16) oder quadratisch (1:1) auf?", "Wähl im Save That Second-Fenster neben «Qualität» das «Format»: 16:9 quer (YouTube), 9:16 hochkant (TikTok, Reels, Shorts) oder 1:1 quadratisch (Instagram-Posts). Bei 9:16 oder 1:1 erscheint ein gelber Rahmen auf dem Video: zieh ihn auf den Bereich, den du behalten willst, und ändere die Größe am kleinen Quadrat in der Ecke. Dann drück «⏺ Aufnehmen»: aufgenommen wird nur der Bereich im Rahmen, schon im richtigen Format."],
        ["Wie füge ich Text und Musik zum Clip hinzu? (Pro)", "Nach der Aufnahme drück «✏️ Text und Musik». Schreib den Text (auch Emojis), wähl den Stil und setz ihn per Klick in die Vorschau. Für Musik lade deinen Song, schneide ihn mit dem grünen und roten Griff auf der Welle und drück «✂ Schnitt bestätigen»: das Stück wird in «Meine Songs» gespeichert und das Video automatisch erstellt. Dann drück «💾 Speichern» oder «📤 Speichern und teilen»."],
        ["Wie installiere ich Save That Second auf meinem Computer?", "Das ist freiwillig: Du kannst Save That Second im Browser nutzen oder installieren. Zum Installieren klick oben auf «⬇️ App installieren» und bestätige. Save That Second bekommt ein eigenes Desktop-Symbol und öffnet sich in einem eigenen Fenster. Fehlt der Button, ist die App schon installiert oder dein Browser unterstützt es nicht (nutze Chrome, Edge oder Opera). Zum Entfernen: Save That Second öffnen, Menü ⋮ oben rechts → Deinstallieren."],
        ["Das Video ist unscharf oder zeigt «Zuschauen»", "Das ist Twitchs Hinweis für Inhalte für Erwachsene: klicke auf «Zuschauen» auf dem Video, auch im kleinen Fenster."],
        ["Es läuft Werbung", "Twitch zeigt sie beim Öffnen eines Kanals: warte 15-30 Sekunden."],
        ["Ich kann nicht zurückspulen", "Der Kanal muss live sein und Übertragungen speichern. Sind sie nur für Abonnenten, geht es nicht."],
        ["Die Aufnahme startet nicht", "Wenn unten «drück ▶ auf dem Video» steht, drück Play auf dem großen Video."],
        ["Ich höre ein Echo", "Save That Second ist in mehreren Tabs offen: schließ die überflüssigen."]
      ],
      infoTitle: "Über Save That Second",
      info: [
        "Riconoscimento vocale: NVIDIA Parakeet TDT 0.6B v3 (licenza CC-BY-4.0).",
        "Mit Save That Second spulst du in jedem Twitch- oder YouTube-Livestream zurück, während er noch läuft, wählst den besten Moment sekundengenau, nimmst ihn auf und teilst ihn in sozialen Netzwerken.",
        "💻 Zwei Möglichkeiten: direkt im Browser, ohne Installation, oder als App mit eigenem Desktop-Symbol. Du entscheidest.",
        "💻 Wo es funktioniert: am Computer (Windows, Mac, Linux) mit Google Chrome, Microsoft Edge oder Opera, dort funktioniert alles. In Firefox, Safari, auf Handys und Tablets kannst du schauen und zurückspulen, aber KEINE Clips aufnehmen.",
        "⚠️ Zurückspulen geht nur, wenn der Kanal seine Livestreams speichert. Manche Kanäle speichern sie nicht: Dann kannst du weder zurückspulen noch bereits vergangene Momente aufnehmen, sondern nur den Livestream ansehen.",
        "Datenschutz: kein Konto nötig. Die Clips bleiben auf deinem Computer. Die App merkt sich nur Kanal, Sprache und Teststatus, gespeichert in deinem Browser.",
        "Save That Second ist kein Produkt von Twitch, YouTube oder Google und nicht mit ihnen verbunden. Twitch und YouTube sind Marken ihrer jeweiligen Inhaber.",
        "Veröffentliche nur Clips deines eigenen Kanals oder mit Erlaubnis des Streamers."
      ], version: "Version 1.0" },
    fr: { help: "❓ Aide", infoLabel: "ℹ️ Infos", close: "Fermer",
      helpTitle: "Comment utiliser Save That Second",
      steps: [
        ["Connecter", "Saisis le nom d'une chaîne Twitch, ou colle le lien d'un live ou d'une vidéo YouTube, puis clique sur Connecter. Tu vois la vidéo et le chat."],
        ["⏪ Revenir", "Clique sur ⏪ Revenir : une petite fenêtre montre le passé du live, pendant que le live continue."],
        ["Choisis l'extrait", "Avec l'onglet jaune ⇔, place l'extrait dans la bonne zone. Puis déplace la poignée verte (début) et la rouge (fin). Le cadre jaune indique Début, Fin et Durée."],
        ["⏺ Enregistrer", "Clique sur ⏺ Enregistrer et, dans la fenêtre de Chrome, choisis « Cet onglet » puis Partager. L'enregistrement démarre à la verte et s'arrête tout seul à la rouge."],
        ["💾 Enregistrer / 📤 Partager", "Regarde l'aperçu, puis 💾 Enregistrer pour choisir le dossier ou 📤 Enregistrer et partager pour l'envoyer sur les réseaux."],
        ["Essai et Pro", "Les 15 premiers jours sont gratuits : clips en 720p avec le filigrane Save That Second. Pro t'offre le Full HD 1080p, sans filigrane et des clips illimités, en un seul paiement."]
      ],
      faqTitle: "Problèmes fréquents",
      faq: [
        ["Puis-je traduire les sous-titres dans ma langue ? (Pro + Sous-titres)", "Oui. Après avoir créé les sous-titres, clique sur « 🌍 Traduire dans ma langue » : ils sont traduits dans la langue de l'app (celle de ton ordinateur). Le traducteur intégré de Google Chrome est utilisé, sur ton ordinateur et gratuitement : la première fois, Chrome télécharge tout seul le pack de cette paire de langues. Fonctionne avec Google Chrome à jour, même avec Save That Second installé ; sur d'autres navigateurs, ce n'est peut-être pas disponible. Vérifie toujours le résultat : les mots à plusieurs sens doivent parfois être corrigés à la main. « ↩ Langue d'origine » revient au texte d'origine."],
        ["Où fonctionne Save That Second ?", "Tout fonctionne sur ordinateur (Windows, Mac, Linux) avec Google Chrome, Microsoft Edge ou Opera. Sur Firefox et Safari, tu peux regarder les lives et revenir en arrière, mais pas enregistrer de clips, car il manque une fonction du navigateur. Sur téléphone et tablette, tu peux regarder mais pas enregistrer : pour une vidéo sur téléphone, utilise l'enregistrement d'écran du téléphone. Les sous-titres automatiques (Pro) demandent environ 690 Mo d'espace sur l'ordinateur."],
        ["Comment assembler plusieurs clips en une seule vidéo ? (Pro)", "Après un enregistrement, clique sur « 🎞 Assembler les clips ». Les clips que tu enregistres arrivent tout seuls dans la liste ; avec « ➕ Ajouter des vidéos depuis l'ordinateur », tu peux aussi ajouter des clips enregistrés avant. Range-les avec ▲ ▼, choisis la transition entre les clips (Coupe franche, Fondu enchaîné, Passage au noir, Flash blanc, Glissement, Zoom) et clique sur « ✅ Créer la vidéo assemblée ». Ensuite tu peux ajouter texte, musique et effets avec « ✏️ Texte et musique »."],
        ["Quels effets puis-je ajouter ? (Pro)", "Dans « ✏️ Texte et musique », cadre « ✨ Effets » : animation du texte (Pop, Fondu, Machine à écrire, Glisser, Rebond, Tremblement, Pulsation), filtres (Noir et blanc, Vintage, Couleurs vives, Plus de contraste, Chaud, Froid, Cinéma, Rêve), zoom lent, flash au début, entrée depuis le noir et sortie vers le noir. Vérifie le résultat avec « ▶ Aperçu » puis clique sur « ✅ Créer le clip »."],
        ["Comment créer des sous-titres automatiques ? (Pro + Sous-titres)", "Dans « ✏️ Texte et musique », clique sur « 💬 Créer les sous-titres à partir de la voix » : Save That Second écoute le clip et écrit ce qui est dit, phrase par phrase et synchronisé. Tu peux corriger chaque phrase. La première fois, la reconnaissance vocale est téléchargée (environ 670 Mo), puis elle reste enregistrée. Tout se passe sur ton ordinateur : le son n'est envoyé nulle part."],
        ["Comment enregistrer en vertical (9:16) ou carré (1:1) ?", "Dans la fenêtre Save That Second, à côté de « qualité », choisis le « format » : 16:9 horizontal (YouTube), 9:16 vertical (TikTok, Reels, Shorts) ou 1:1 carré (posts Instagram). En 9:16 ou 1:1, un cadre jaune apparaît sur la vidéo : fais-le glisser sur la zone à garder et redimensionne-le avec le petit carré dans le coin. Puis clique sur « ⏺ Enregistrer » : seule la zone dans le cadre est enregistrée, déjà au bon format."],
        ["Comment ajouter du texte et de la musique au clip ? (Pro)", "Après l'enregistrement, clique sur « ✏️ Texte et musique ». Écris le texte (emoji aussi), choisis le style et place-le en cliquant dans l'aperçu. Pour la musique, charge ton morceau, coupe-le avec la poignée verte et la rouge sur l'onde puis clique sur « ✂ Confirmer la coupe » : l'extrait est enregistré dans « Mes morceaux » et la vidéo se crée toute seule. Ensuite clique sur « 💾 Enregistrer » ou « 📤 Enregistrer et partager »."],
        ["Comment installer Save That Second sur mon ordinateur ?", "C'est facultatif : tu peux utiliser Save That Second dans le navigateur ou l'installer. Pour l'installer, clique sur «⬇️ Installer l'app» en haut et confirme. Save That Second aura son icône sur le bureau et s'ouvrira dans sa propre fenêtre. Si le bouton n'apparaît pas, l'app est déjà installée ou ton navigateur ne le permet pas (utilise Chrome, Edge ou Opera). Pour la supprimer : ouvre Save That Second, menu ⋮ en haut à droite → Désinstaller."],
        ["La vidéo est floue ou affiche « Commencer à regarder »", "C'est l'avertissement de Twitch pour les contenus adultes : clique sur « Commencer à regarder », aussi dans la petite fenêtre."],
        ["Il y a de la pub", "Twitch l'affiche à l'ouverture d'une chaîne : attends 15-30 secondes."],
        ["Je ne peux pas revenir en arrière", "La chaîne doit être en live et garder ses diffusions. Si elles sont réservées aux abonnés, impossible."],
        ["L'enregistrement ne démarre pas", "Si tu vois « appuie sur ▶ sur la vidéo » en bas, appuie sur lecture sur la grande vidéo."],
        ["J'entends de l'écho", "Save That Second est ouvert dans plusieurs onglets : ferme ceux en trop."]
      ],
      infoTitle: "À propos de Save That Second",
      info: [
        "Riconoscimento vocale: NVIDIA Parakeet TDT 0.6B v3 (licenza CC-BY-4.0).",
        "Save That Second te permet de revenir en arrière dans n'importe quel live Twitch ou YouTube pendant qu'il est en cours, de choisir le meilleur moment à la seconde près, de l'enregistrer et de le partager sur les réseaux sociaux.",
        "💻 Deux façons de l'utiliser : directement dans le navigateur, sans rien installer, ou installé comme une app avec son icône sur le bureau. À toi de choisir.",
        "💻 Où ça marche : sur ordinateur (Windows, Mac, Linux) avec Google Chrome, Microsoft Edge ou Opera, où tout fonctionne. Sur Firefox, Safari, téléphones et tablettes, tu peux regarder et revenir en arrière, mais PAS enregistrer de clips.",
        "⚠️ Tu peux revenir en arrière seulement si la chaîne enregistre ses lives. Certaines chaînes ne les enregistrent pas : dans ce cas, tu ne peux ni revenir en arrière ni enregistrer les moments déjà passés, seulement regarder le live.",
        "Confidentialité : aucun compte nécessaire. Les clips restent sur ton ordinateur. L'appli retient seulement la chaîne, la langue et l'état de l'essai, enregistrés dans ton navigateur.",
        "Save That Second n'est pas un produit de Twitch, YouTube ou Google et n'est pas affilié à eux. Twitch et YouTube sont des marques de leurs propriétaires.",
        "Ne publie que des clips de ta chaîne ou avec l'accord du streamer."
      ], version: "Version 1.0" },
    tr: { help: "❓ Yardım", infoLabel: "ℹ️ Bilgi", close: "Kapat",
      helpTitle: "Save That Second nasıl kullanılır",
      steps: [
        ["Bağlan", "Bir Twitch kanal adı yaz ya da bir YouTube canlı yayınının veya videosunun bağlantısını yapıştır ve Bağlan'a bas. Videoyu ve sohbeti görürsün."],
        ["⏪ Geri dön", "⏪ Geri dön'e bas: yayın devam ederken yayının geçmişini gösteren küçük bir pencere açılır."],
        ["Klibi seç", "Sarı ⇔ sekmesiyle klibi doğru bölgeye taşı. Sonra yeşil (başlangıç) ve kırmızı (bitiş) tutamaçları kaydır. Sarı kutu Başlangıç, Bitiş ve Süreyi gösterir."],
        ["⏺ Kaydet", "⏺ Kaydet'e bas ve Chrome penceresinde «Bu sekme» ile Paylaş'ı seç. Kayıt yeşilde başlar, kırmızıda kendiliğinden durur."],
        ["💾 Kaydet / 📤 Paylaş", "Önizlemeye bak, sonra klasörü seçmek için 💾 Kaydet'e ya da sosyal medyaya göndermek için 📤 Kaydet ve paylaş'a bas."],
        ["Deneme ve Pro", "İlk 15 gün ücretsiz: Save That Second filigranlı 720p klipler. Pro ile tek ödemeyle Full HD 1080p, filigransız ve sınırsız klip."]
      ],
      faqTitle: "Sık sorunlar",
      faq: [
        ["Altyazıları kendi dilime çevirebilir miyim? (Pro + Altyazı)", "Evet. Altyazıları oluşturduktan sonra «🌍 Dilime çevir»e bas: uygulamanın diline (bilgisayarının diline) çevrilir. Google Chrome'un yerleşik çevirmeni kullanılır, bilgisayarında ve ücretsiz: ilk seferde Chrome o dil çifti için paketi kendisi indirir. Güncel Google Chrome'da, Save That Second yüklüyken de çalışır; diğer tarayıcılarda kullanılamayabilir. Sonucu her zaman kontrol et: birden çok anlamı olan kelimeleri bazen elle düzeltmen gerekir. «↩ Orijinal dil» orijinal metne döner."],
        ["Save That Second nerede çalışır?", "Her şey bilgisayarda (Windows, Mac, Linux) Google Chrome, Microsoft Edge veya Opera ile çalışır. Firefox ve Safari'de canlı yayınları izleyip geri gidebilirsin ama klip kaydedemezsin, çünkü tarayıcıda bir özellik eksik. Telefon ve tabletlerde izleyebilirsin ama kaydedemezsin: telefonda video için telefonun ekran kaydını kullan. Otomatik altyazı (Pro) bilgisayarda yaklaşık 690 MB yer ister."],
        ["Birden fazla klibi tek videoda nasıl birleştiririm? (Pro)", "Kayıttan sonra «🎞 Klipleri birleştir»e bas. Kaydettiğin klipler listeye kendiliğinden girer; «➕ Bilgisayardan video ekle» ile önceden kaydettiğin klipleri de ekleyebilirsin. ▲ ▼ ile sırala, klipler arası geçişi seç (Sert kesme, Çapraz geçiş, Siyahtan geçiş, Beyaz flaş, Kaydırma, Zoom) ve «✅ Birleşik video oluştur»a bas. Sonra «✏️ Metin ve müzik» ile metin, müzik ve efekt ekleyebilirsin."],
        ["Hangi efektleri ekleyebilirim? (Pro)", "«✏️ Metin ve müzik» içindeki «✨ Efektler» kutusunda: metin animasyonu (Pop, Solma, Daktilo, Kayma, Zıplama, Titreşim, Nabız), filtreler (Siyah beyaz, Vintage, Canlı renkler, Daha fazla kontrast, Sıcak, Soğuk, Sinema, Rüya), yavaş yakınlaştırma, başta flaş, siyahtan giriş ve siyaha çıkış. Sonucu «▶ Önizleme» ile gör, sonra «✅ Klip oluştur»a bas."],
        ["Otomatik altyazıyı nasıl oluştururum? (Pro + Altyazı)", "«✏️ Metin ve müzik» içinde «💬 Konuşmadan altyazı oluştur»a bas: Save That Second klibi dinler ve söyleneni satır satır, zamanlı olarak yazar. Her satırı düzeltebilirsin. İlk seferde konuşma tanıma indirilir (yaklaşık 670 MB), sonra kayıtlı kalır. Her şey bilgisayarında olur: ses hiçbir yere gönderilmez."],
        ["Dikey (9:16) ya da kare (1:1) nasıl kaydederim?", "Save That Second penceresinde «kalite»nin yanındaki «format»ı seç: 16:9 yatay (YouTube), 9:16 dikey (TikTok, Reels, Shorts) ya da 1:1 kare (Instagram gönderileri). 9:16 veya 1:1'de videonun üzerinde sarı bir çerçeve çıkar: tutmak istediğin alana sürükle ve köşedeki küçük kareden boyutlandır. Sonra «⏺ Kaydet»e bas: yalnızca çerçevenin içi, doğru formatta kaydedilir."],
        ["Klibe nasıl metin ve müzik eklerim? (Pro)", "Kayıttan sonra «✏️ Metin ve müzik»e bas. Metni yaz (emoji de olur), stili seç ve önizlemeye tıklayarak yerleştir. Müzik için kendi parçanı yükle, dalga üzerindeki yeşil ve kırmızı tutamakla kes ve «✂ Kesimi onayla»ya bas: parça «Parçalarım»a kaydedilir ve video kendiliğinden oluşur. Sonra «💾 Kaydet» ya da «📤 Kaydet ve paylaş»a bas."],
        ["Save That Second'ı bilgisayarıma nasıl yüklerim?", "İsteğe bağlıdır: Save That Second'ı tarayıcıda kullanabilir ya da yükleyebilirsin. Yüklemek için üstteki «⬇️ Uygulamayı yükle» düğmesine bas ve onayla. Save That Second'ın masaüstünde kendi simgesi olur ve kendi penceresinde açılır. Düğme yoksa uygulama zaten yüklüdür ya da tarayıcın desteklemiyordur (Chrome, Edge veya Opera kullan). Kaldırmak için: Save That Second'ı aç, sağ üstteki ⋮ menüsü → Kaldır."],
        ["Video bulanık ya da «İzlemeye başla» yazıyor", "Twitch'in yetişkin içerik uyarısı: videoda, küçük pencerede de «İzlemeye başla»ya bas."],
        ["Reklam var", "Twitch bir kanal açıldığında gösterir: 15-30 saniye bekle."],
        ["Geri gidemiyorum", "Kanal canlı olmalı ve yayınlarını kaydetmeli. Sadece abonelere açıksa geri sarılamaz."],
        ["Kayıt başlamıyor", "Altta «videodaki ▶ tuşuna bas» yazıyorsa büyük videoda oynat'a bas."],
        ["Yankı duyuyorum", "Save That Second birden fazla sekmede açık: fazlalarını kapat."]
      ],
      infoTitle: "Save That Second hakkında",
      info: [
        "Riconoscimento vocale: NVIDIA Parakeet TDT 0.6B v3 (licenza CC-BY-4.0).",
        "Save That Second, herhangi bir Twitch veya YouTube canlı yayınında yayın sürerken geri gitmeni, en iyi anı saniyesine kadar seçmeni, kaydetmeni ve sosyal medyada paylaşmanı sağlar.",
        "💻 İki kullanım şekli: hiçbir şey yüklemeden doğrudan tarayıcıda ya da masaüstü simgesiyle uygulama olarak yüklenmiş. Sen seç.",
        "💻 Nerede çalışır: bilgisayarda (Windows, Mac, Linux) Google Chrome, Microsoft Edge veya Opera ile, her şey çalışır. Firefox, Safari, telefon ve tabletlerde izleyip geri gidebilirsin ama klip KAYDEDEMEZSİN.",
        "⚠️ Geri gitmek yalnızca kanal canlı yayınlarını kaydediyorsa mümkündür. Bazı kanallar kaydetmez: bu durumda geri gidemez ve geçmiş anları kaydedemezsin, yalnızca canlı yayını izleyebilirsin.",
        "Gizlilik: hesap gerekmez. Klipler bilgisayarında kalır. Uygulama yalnızca kanalı, dili ve deneme durumunu tarayıcında saklar.",
        "Save That Second bir Twitch, YouTube veya Google ürünü değildir ve onlarla bağlantılı değildir. Twitch ve YouTube sahiplerinin markalarıdır.",
        "Sadece kendi kanalının kliplerini veya yayıncının izniyle paylaş."
      ], version: "Sürüm 1.0" },
    pl: { help: "❓ Pomoc", infoLabel: "ℹ️ Informacje", close: "Zamknij",
      helpTitle: "Jak korzystać z Save That Second",
      steps: [
        ["Połącz", "Wpisz nazwę kanału Twitch albo wklej link do transmisji lub filmu z YouTube i kliknij Połącz. Zobaczysz wideo i czat."],
        ["⏪ Cofnij", "Kliknij ⏪ Cofnij: otworzy się okienko z wcześniejszą częścią transmisji, a transmisja trwa dalej."],
        ["Wybierz fragment", "Żółtą zakładką ⇔ przesuń fragment w odpowiednie miejsce. Potem przesuń zielony (początek) i czerwony uchwyt (koniec). Żółte pole pokazuje Początek, Koniec i Długość."],
        ["⏺ Nagraj", "Kliknij ⏺ Nagraj i w oknie Chrome wybierz «Ta karta» oraz Udostępnij. Nagrywanie zaczyna się na zielonym i samo kończy na czerwonym."],
        ["💾 Zapisz / 📤 Udostępnij", "Obejrzyj podgląd, potem 💾 Zapisz, aby wybrać folder, albo 📤 Zapisz i udostępnij, aby wysłać od razu do mediów społecznościowych."],
        ["Okres próbny i Pro", "Pierwsze 15 dni są darmowe: klipy 720p ze znakiem Save That Second. Pro daje Full HD 1080p, bez znaku wodnego i bez limitu klipów, za jedną płatność."]
      ],
      faqTitle: "Częste problemy",
      faq: [
        ["Czy mogę przetłumaczyć napisy na mój język? (Pro + Napisy)", "Tak. Po utworzeniu napisów kliknij «🌍 Przetłumacz na mój język»: zostaną przetłumaczone na język aplikacji (twojego komputera). Używany jest wbudowany tłumacz Google Chrome, na twoim komputerze i bez opłat: za pierwszym razem Chrome sam pobiera pakiet dla tej pary języków. Działa w aktualnym Google Chrome, także z zainstalowanym Save That Second; w innych przeglądarkach może być niedostępne. Zawsze sprawdź wynik: słowa o wielu znaczeniach czasem trzeba poprawić ręcznie. «↩ Język oryginalny» przywraca tekst oryginalny."],
        ["Gdzie działa Save That Second?", "Wszystko działa na komputerze (Windows, Mac, Linux) w Google Chrome, Microsoft Edge lub Operze. W Firefoksie i Safari możesz oglądać transmisje i cofać, ale nie nagrywać klipów, bo przeglądarce brakuje jednej funkcji. Na telefonach i tabletach możesz oglądać, ale nie nagrywać: do filmu na telefonie użyj nagrywania ekranu telefonu. Automatyczne napisy (Pro) wymagają ok. 690 MB miejsca na komputerze."],
        ["Jak połączyć kilka klipów w jedno wideo? (Pro)", "Po nagraniu kliknij «🎞 Połącz klipy». Nagrane klipy same trafiają na listę; przyciskiem «➕ Dodaj filmy z komputera» dodasz też wcześniej zapisane klipy. Ułóż je ▲ ▼, wybierz przejście między klipami (Cięcie, Przenikanie, Przejście przez czerń, Biały błysk, Przesunięcie, Zoom) i kliknij «✅ Utwórz połączone wideo». Potem możesz dodać tekst, muzykę i efekty w «✏️ Tekst i muzyka»."],
        ["Jakie efekty mogę dodać? (Pro)", "W «✏️ Tekst i muzyka», pole «✨ Efekty»: animacja tekstu (Pop, Przenikanie, Maszyna do pisania, Wjazd, Odbicie, Drżenie, Pulsowanie), filtry (Czarno-białe, Vintage, Żywe kolory, Większy kontrast, Ciepły, Zimny, Kino, Sen), powolny zoom, błysk na początku, wejście z czerni i wyjście do czerni. Sprawdź wynik przyciskiem «▶ Podgląd», a potem kliknij «✅ Utwórz klip»."],
        ["Jak utworzyć automatyczne napisy? (Pro + Napisy)", "W «✏️ Tekst i muzyka» kliknij «💬 Utwórz napisy z mowy»: Save That Second odsłuchuje klip i zapisuje, co jest mówione, linijka po linijce i w synchronizacji. Każdą linijkę możesz poprawić. Za pierwszym razem pobiera rozpoznawanie mowy (ok. 670 MB), potem zostaje zapisane. Wszystko dzieje się na twoim komputerze: dźwięk nie jest nigdzie wysyłany."],
        ["Jak nagrać w pionie (9:16) albo w kwadracie (1:1)?", "W oknie Save That Second, obok «jakość», wybierz «format»: 16:9 poziomy (YouTube), 9:16 pionowy (TikTok, Reels, Shorts) albo 1:1 kwadrat (posty na Instagramie). Przy 9:16 lub 1:1 na wideo pojawi się żółta ramka: przeciągnij ją na obszar, który chcesz zachować, i zmień jej rozmiar kwadracikiem w rogu. Potem kliknij «⏺ Nagraj»: nagra się tylko obszar w ramce, od razu w dobrym formacie."],
        ["Jak dodać tekst i muzykę do klipu? (Pro)", "Po nagraniu kliknij «✏️ Tekst i muzyka». Wpisz tekst (także emoji), wybierz styl i umieść go, klikając w podglądzie. Muzykę wczytaj z komputera, przytnij zielonym i czerwonym uchwytem na fali i kliknij «✂ Potwierdź cięcie»: fragment zapisze się w «Moje utwory», a wideo utworzy się samo. Potem kliknij «💾 Zapisz» albo «📤 Zapisz i udostępnij»."],
        ["Jak zainstalować Save That Second na komputerze?", "To opcjonalne: możesz używać Save That Second w przeglądarce albo go zainstalować. Aby zainstalować, kliknij u góry «⬇️ Zainstaluj aplikację» i potwierdź. Save That Second będzie miał własną ikonę na pulpicie i otworzy się we własnym oknie. Jeśli przycisku nie ma, aplikacja jest już zainstalowana albo przeglądarka tego nie obsługuje (użyj Chrome, Edge lub Opera). Aby ją usunąć: otwórz Save That Second, menu ⋮ w prawym górnym rogu → Odinstaluj."],
        ["Wideo jest rozmazane lub widać «Zacznij oglądać»", "To ostrzeżenie Twitcha o treściach dla dorosłych: kliknij «Zacznij oglądać» na wideo, także w okienku."],
        ["Jest reklama", "Twitch pokazuje ją po otwarciu kanału: poczekaj 15-30 sekund."],
        ["Nie mogę cofnąć", "Kanał musi nadawać i zapisywać transmisje. Jeśli są tylko dla subskrybentów, nie da się."],
        ["Nagrywanie nie startuje", "Jeśli na dole widzisz «kliknij ▶ na wideo», kliknij odtwórz na dużym wideo."],
        ["Słyszę echo", "Save That Second jest otwarte w kilku kartach: zamknij zbędne."]
      ],
      infoTitle: "O Save That Second",
      info: [
        "Riconoscimento vocale: NVIDIA Parakeet TDT 0.6B v3 (licenza CC-BY-4.0).",
        "Save That Second pozwala cofnąć się w dowolnej transmisji na Twitchu lub YouTube, gdy jeszcze trwa, wybrać najlepszy moment co do sekundy, nagrać go i udostępnić w mediach społecznościowych.",
        "💻 Dwa sposoby: bezpośrednio w przeglądarce, bez instalacji, albo jako aplikacja z ikoną na pulpicie. Ty wybierasz.",
        "💻 Gdzie działa: na komputerze (Windows, Mac, Linux) w Google Chrome, Microsoft Edge lub Operze, tam działa wszystko. W Firefoksie, Safari, na telefonach i tabletach możesz oglądać i cofać, ale NIE możesz nagrywać klipów.",
        "⚠️ Cofnąć można tylko wtedy, gdy kanał zapisuje swoje transmisje. Niektóre kanały ich nie zapisują: wtedy nie da się cofnąć ani nagrać chwil, które już minęły, można tylko oglądać transmisję na żywo.",
        "Prywatność: nie potrzebujesz konta. Klipy zostają na twoim komputerze. Aplikacja zapamiętuje tylko kanał, język i stan okresu próbnego w twojej przeglądarce.",
        "Save That Second nie jest produktem Twitcha, YouTube ani Google i nie jest z nimi powiązane. Twitch i YouTube są znakami towarowymi ich właścicieli.",
        "Publikuj tylko klipy z własnego kanału lub za zgodą streamera."
      ], version: "Wersja 1.0" }
  };
  // ── 30 nov 2026: Aiuto e Info sul funzionamento semplice (sostituiscono i passi vecchi) ──
  (function (N) {
    Object.keys(N).forEach(function (l) {
      var p = P[l], n = N[l]; if (!p) return;
      p.steps = n.steps;
      p.faq[2] = [p.faq[2][0], p.faq[2][1] + " " + n.unisci];
      p.faq.splice(5, 2, n.formato, n.testo);
      p.faq.splice(7, 0, n.webcam, n.volumi, n.dirette, n.aggiornamenti);
      p.info[1] = n.cosa; p.info[5] = n.privacy;
    });
  })({
    it: {
      steps: [
        ["Collegati", "Scegli Twitch o YouTube, scrivi il nome del canale o incolla il link della diretta e premi Collegati. Vedi la diretta e la chat."],
        ["⏪ Torna indietro", "Premi ⏪ Torna indietro: si apre il video da rivedere, mentre la diretta continua dietro, scura e senza audio. Con 📺 Dirette precedenti apri anche una diretta già finita."],
        ["Scegli il pezzo", "Trascina la maniglia verde (inizio) e quella rossa (fine) sulla barra: il video ti fa rivedere solo quel pezzo. Il riquadro giallo mostra Inizio, Fine e Durata; con ◀ ▶ sposti di un secondo."],
        ["💾 Salva questo momento", "Scegli il formato (16:9, 9:16 o 1:1) e premi 💾 Salva questo momento. La prima volta Chrome chiede cosa condividere: scegli «Questa scheda», lascia attivo l'audio della scheda e premi Condividi. Il pezzo si registra da solo, dalla verde alla rossa."],
        ["💾 Salva / 📤 Condividi", "Compare il tuo pezzo: 💾 Salva per tenerlo sul computer, 📤 Condividi per mandarlo sui social, 📷 Aggiungi la mia faccia per commentarlo con la webcam, ✏️ Modifica per testo, musica e sottotitoli."],
        ["Prova e Pro", "Per 15 giorni la prova è gratuita: clip in 720p con il marchio Save That Second. Con Pro hai Full HD 1080p, nessun marchio e clip illimitate, con un pagamento solo."]
      ],
      unisci: "«🎞 Unisci clip» si trova in «⚙️ Avanzate».",
      formato: ["Come registro in verticale (9:16) o quadrato (1:1)?", "Prima di premere «💾 Salva questo momento» scegli «Formato del video»: ▭ 16:9 orizzontale (YouTube), ▯ 9:16 verticale (TikTok, Reels, Shorts) o □ 1:1 quadrato (post Instagram). Con 9:16 o 1:1 compare un riquadro giallo sul video: trascinalo sulla zona da tenere e cambia la grandezza dal quadratino nell'angolo. Viene registrato solo quello che c'è dentro il riquadro."],
      testo: ["Come aggiungo testo e musica alla clip? (Pro)", "Dopo aver salvato un pezzo premi «✏️ Modifica». Scrivi il testo (anche emoji), scegli lo stile e mettilo dove vuoi cliccando nell'anteprima. Per la musica carica un tuo brano e taglialo con la maniglia verde e la rossa sull'onda. Quando hai finito, nella fascia viola in basso premi «✅ Crea clip» e poi «💾 Salva» o «📤 Salva e condividi»."],
      webcam: ["Come aggiungo la mia faccia con la webcam? (Pro)", "Dopo aver salvato un pezzo premi «📷 Aggiungi la mia faccia». Premi «📷 Prepara la webcam» e sistemala sull'anteprima: trascinala, tira l'angolo giallo per cambiarne la grandezza, scegli la forma (con il cerchio puoi spostare l'inquadratura e lo zoom). Poi premi «🔴 Registra con la mia faccia»: la clip riparte dall'inizio e registra la tua faccia e la tua voce. Alla fine la webcam si spegne da sola e compare la clip finita. Mentre parli la barretta 🎙 deve muoversi: se resta ferma, scegli un altro microfono."],
      volumi: ["Come regolo i volumi?", "In fondo a «✏️ Modifica» c'è il riquadro «🎚 Volumi»: La mia voce, Diretta e Musica. Puoi muoverli anche mentre il video va. «🎙 Solo la mia voce» porta a zero diretta e musica, «↩ Rimetti tutto» le riporta com'erano."],
      dirette: ["Come rivedo una diretta già finita?", "Collegati al canale e premi «📺 Dirette precedenti»: compare l'elenco delle ultime dirette e dei video del canale YouTube, o delle dirette salvate del canale Twitch. Clicca quella che vuoi: si apre in «⏪ Torna indietro» e funziona tutto come sempre."],
      aggiornamenti: ["Come funzionano gli aggiornamenti?", "Quando esce una versione nuova, all'apertura compare un avviso con le novità: scegli tu «⬇️ Aggiorna adesso» o «Più tardi». Solo se YouTube o Twitch cambiano qualcosa e senza aggiornare l'app non funziona più, l'aggiornamento è necessario. In fondo alla pagina vedi la tua versione e il pulsante «🔄 Controlla aggiornamenti»."],
      cosa: "Save That Second ti permette di tornare indietro in qualsiasi diretta Twitch o YouTube mentre è ancora in corso (o in una diretta già finita), scegliere il momento al secondo, salvarlo, aggiungerci la tua faccia e la tua voce e condividerlo sui social.",
      privacy: "Privacy: non serve nessun account e non raccogliamo dati personali. Le clip restano sul tuo computer. L'app ricorda nel tuo browser solo il canale, la lingua e lo stato della prova o del Pro. Per funzionare si collega a Twitch e YouTube (i loro lettori), a decapi.me (per trovare le registrazioni e le dirette passate) e al sito di Save That Second (per sapere se c'è una versione nuova)."
    },
    en: {
      steps: [
        ["Connect", "Choose Twitch or YouTube, type the channel name or paste the live stream link and press Connect. You see the stream and the chat."],
        ["⏪ Go back", "Press ⏪ Go back: the video to rewatch opens while the live stream keeps going behind it, dimmed and muted. With 📺 Past streams you can also open a stream that has already ended."],
        ["Pick the clip", "Drag the green handle (start) and the red one (end) on the bar: the video replays only that part. The yellow box shows Start, End and Length; ◀ ▶ move by one second."],
        ["💾 Save this moment", "Choose the format (16:9, 9:16 or 1:1) and press 💾 Save this moment. The first time Chrome asks what to share: choose “This tab”, keep the tab audio on and press Share. The clip records by itself, from green to red."],
        ["💾 Save / 📤 Share", "Your clip appears: 💾 Save keeps it on your computer, 📤 Share sends it to social media, 📷 Add my face lets you comment on it with your webcam, ✏️ Edit adds text, music and subtitles."],
        ["Trial and Pro", "The trial is free for 15 days: 720p clips with the Save That Second watermark. Pro gives you Full HD 1080p, no watermark and unlimited clips, with a single payment."]
      ],
      unisci: "“🎞 Join clips” is under “⚙️ Advanced”.",
      formato: ["How do I record vertical (9:16) or square (1:1)?", "Before pressing “💾 Save this moment” choose “Video format”: ▭ 16:9 landscape (YouTube), ▯ 9:16 vertical (TikTok, Reels, Shorts) or □ 1:1 square (Instagram posts). With 9:16 or 1:1 a yellow frame appears on the video: drag it over the part you want to keep and resize it from the small square in the corner. Only what is inside the frame gets recorded."],
      testo: ["How do I add text and music to the clip? (Pro)", "After saving a clip press “✏️ Edit”. Type the text (emoji too), choose the style and place it by clicking on the preview. For music, load one of your tracks and trim it with the green and red handles on the waveform. When you're done, in the purple bar at the bottom press “✅ Create clip” and then “💾 Save” or “📤 Save and share”."],
      webcam: ["How do I add my face with the webcam? (Pro)", "After saving a clip press “📷 Add my face”. Press “📷 Get the webcam ready” and place it on the preview: drag it, pull the yellow corner to resize it, choose the shape (with the circle you can move the framing and zoom). Then press “🔴 Record with my face”: the clip restarts from the beginning and records your face and your voice. At the end the webcam turns off by itself and the finished clip appears. While you talk the 🎙 bar should move: if it doesn't, choose another microphone."],
      volumi: ["How do I set the volumes?", "At the bottom of “✏️ Edit” there is the “🎚 Volume” box: My voice, Stream and Music. You can move them even while the video is playing. “🎙 Only my voice” turns stream and music down to zero, “↩ Put everything back” puts them back."],
      dirette: ["How do I rewatch a stream that has already ended?", "Connect to the channel and press “📺 Past streams”: you get the list of the latest streams and videos of the YouTube channel, or of the saved streams of the Twitch channel. Click the one you want: it opens in “⏪ Go back” and everything works as usual."],
      aggiornamenti: ["How do updates work?", "When a new version comes out, a notice with what's new appears when you open the app: you choose “⬇️ Update now” or “Later”. Only if YouTube or Twitch change something and the app stops working without it is the update required. At the bottom of the page you see your version and the “🔄 Check for updates” button."],
      cosa: "Save That Second lets you go back in any Twitch or YouTube live stream while it is still running (or in a stream that has already ended), pick the moment to the second, save it, add your face and voice and share it on social media.",
      privacy: "Privacy: no account needed and we don't collect personal data. Clips stay on your computer. The app only remembers, in your browser, the channel, the language and the trial or Pro status. To work it connects to Twitch and YouTube (their players), to decapi.me (to find recordings and past streams) and to the Save That Second website (to know if there is a new version)."
    },
    es: {
      steps: [
        ["Conéctate", "Elige Twitch o YouTube, escribe el nombre del canal o pega el enlace del directo y pulsa Conectar. Ves el directo y el chat."],
        ["⏪ Volver atrás", "Pulsa ⏪ Volver atrás: se abre el vídeo para volver a ver, mientras el directo sigue detrás, oscuro y sin sonido. Con 📺 Directos anteriores abres también un directo ya terminado."],
        ["Elige el trozo", "Arrastra el tirador verde (inicio) y el rojo (fin) sobre la barra: el vídeo te muestra solo ese trozo. El recuadro amarillo indica Inicio, Fin y Duración; con ◀ ▶ mueves un segundo."],
        ["💾 Guardar este momento", "Elige el formato (16:9, 9:16 o 1:1) y pulsa 💾 Guardar este momento. La primera vez Chrome pregunta qué compartir: elige «Esta pestaña», deja activado el audio de la pestaña y pulsa Compartir. El trozo se graba solo, del verde al rojo."],
        ["💾 Guardar / 📤 Compartir", "Aparece tu trozo: 💾 Guardar para tenerlo en el ordenador, 📤 Compartir para enviarlo a las redes, 📷 Añadir mi cara para comentarlo con la webcam, ✏️ Editar para texto, música y subtítulos."],
        ["Prueba y Pro", "La prueba es gratis durante 15 días: clips en 720p con la marca Save That Second. Con Pro tienes Full HD 1080p, sin marca y clips ilimitados, con un solo pago."]
      ],
      unisci: "«🎞 Unir clips» está en «⚙️ Avanzado».",
      formato: ["¿Cómo grabo en vertical (9:16) o cuadrado (1:1)?", "Antes de pulsar «💾 Guardar este momento» elige «Formato del vídeo»: ▭ 16:9 horizontal (YouTube), ▯ 9:16 vertical (TikTok, Reels, Shorts) o □ 1:1 cuadrado (posts de Instagram). Con 9:16 o 1:1 aparece un recuadro amarillo sobre el vídeo: arrástralo a la zona que quieres conservar y cambia su tamaño desde el cuadradito de la esquina. Solo se graba lo que está dentro del recuadro."],
      testo: ["¿Cómo añado texto y música al clip? (Pro)", "Después de guardar un trozo pulsa «✏️ Editar». Escribe el texto (también emojis), elige el estilo y colócalo donde quieras haciendo clic en la vista previa. Para la música carga una canción tuya y recórtala con los tiradores verde y rojo sobre la onda. Cuando termines, en la franja morada de abajo pulsa «✅ Crear clip» y luego «💾 Guardar» o «📤 Guardar y compartir»."],
      webcam: ["¿Cómo añado mi cara con la webcam? (Pro)", "Después de guardar un trozo pulsa «📷 Añadir mi cara». Pulsa «📷 Preparar la webcam» y colócala sobre la vista previa: arrástrala, tira de la esquina amarilla para cambiar el tamaño, elige la forma (con el círculo puedes mover el encuadre y el zoom). Luego pulsa «🔴 Grabar con mi cara»: el clip vuelve a empezar y graba tu cara y tu voz. Al final la webcam se apaga sola y aparece el clip terminado. Mientras hablas la barrita 🎙 debe moverse: si no se mueve, elige otro micrófono."],
      volumi: ["¿Cómo ajusto los volúmenes?", "Al final de «✏️ Editar» está el recuadro «🎚 Volumen»: Mi voz, Directo y Música. Puedes moverlos incluso mientras el vídeo se reproduce. «🎙 Solo mi voz» baja a cero el directo y la música, «↩ Volver a poner todo» los deja como estaban."],
      dirette: ["¿Cómo vuelvo a ver un directo ya terminado?", "Conéctate al canal y pulsa «📺 Directos anteriores»: aparece la lista de los últimos directos y vídeos del canal de YouTube, o de los directos guardados del canal de Twitch. Haz clic en el que quieras: se abre en «⏪ Volver atrás» y todo funciona como siempre."],
      aggiornamenti: ["¿Cómo funcionan las actualizaciones?", "Cuando sale una versión nueva, al abrir la app aparece un aviso con las novedades: eliges tú «⬇️ Actualizar ahora» o «Más tarde». Solo si YouTube o Twitch cambian algo y la app deja de funcionar sin ella, la actualización es obligatoria. Al final de la página ves tu versión y el botón «🔄 Buscar actualizaciones»."],
      cosa: "Save That Second te permite volver atrás en cualquier directo de Twitch o YouTube mientras sigue en marcha (o en un directo ya terminado), elegir el momento al segundo, guardarlo, añadir tu cara y tu voz y compartirlo en redes sociales.",
      privacy: "Privacidad: no necesitas cuenta y no recogemos datos personales. Los clips se quedan en tu ordenador. La app solo recuerda en tu navegador el canal, el idioma y el estado de la prueba o del Pro. Para funcionar se conecta a Twitch y YouTube (sus reproductores), a decapi.me (para encontrar las grabaciones y los directos anteriores) y a la web de Save That Second (para saber si hay una versión nueva)."
    },
    pt: {
      steps: [
        ["Conecte-se", "Escolha Twitch ou YouTube, digite o nome do canal ou cole o link da live e aperte Conectar. Você vê a live e o chat."],
        ["⏪ Voltar", "Aperte ⏪ Voltar: abre o vídeo para rever, enquanto a live continua atrás, escura e sem som. Com 📺 Lives anteriores você abre também uma live que já terminou."],
        ["Escolha o trecho", "Arraste a alça verde (início) e a vermelha (fim) na barra: o vídeo mostra só esse trecho. O quadro amarelo mostra Início, Fim e Duração; com ◀ ▶ você move um segundo."],
        ["💾 Salvar este momento", "Escolha o formato (16:9, 9:16 ou 1:1) e aperte 💾 Salvar este momento. Na primeira vez o Chrome pergunta o que compartilhar: escolha «Esta guia», deixe o áudio da guia ligado e aperte Compartilhar. O trecho é gravado sozinho, do verde ao vermelho."],
        ["💾 Salvar / 📤 Compartilhar", "Aparece o seu trecho: 💾 Salvar para guardá-lo no computador, 📤 Compartilhar para mandá-lo para as redes, 📷 Adicionar meu rosto para comentá-lo com a webcam, ✏️ Editar para texto, música e legendas."],
        ["Teste e Pro", "O teste é grátis por 15 dias: clipes em 720p com a marca Save That Second. Com o Pro você tem Full HD 1080p, sem marca e clipes ilimitados, com um pagamento só."]
      ],
      unisci: "«🎞 Juntar clipes» fica em «⚙️ Avançado».",
      formato: ["Como gravo na vertical (9:16) ou quadrado (1:1)?", "Antes de apertar «💾 Salvar este momento» escolha «Formato do vídeo»: ▭ 16:9 horizontal (YouTube), ▯ 9:16 vertical (TikTok, Reels, Shorts) ou □ 1:1 quadrado (posts do Instagram). Com 9:16 ou 1:1 aparece um quadro amarelo no vídeo: arraste-o para a parte que quer manter e mude o tamanho pelo quadradinho no canto. Só o que está dentro do quadro é gravado."],
      testo: ["Como adiciono texto e música ao clipe? (Pro)", "Depois de salvar um trecho aperte «✏️ Editar». Escreva o texto (também emojis), escolha o estilo e coloque-o onde quiser clicando na prévia. Para a música carregue uma faixa sua e corte-a com as alças verde e vermelha na onda. Quando terminar, na faixa roxa embaixo aperte «✅ Criar clipe» e depois «💾 Salvar» ou «📤 Salvar e compartilhar»."],
      webcam: ["Como adiciono meu rosto com a webcam? (Pro)", "Depois de salvar um trecho aperte «📷 Adicionar meu rosto». Aperte «📷 Preparar a webcam» e posicione-a na prévia: arraste-a, puxe o canto amarelo para mudar o tamanho, escolha o formato (com o círculo você pode mover o enquadramento e o zoom). Depois aperte «🔴 Gravar com meu rosto»: o clipe recomeça do início e grava seu rosto e sua voz. No fim a webcam desliga sozinha e aparece o clipe pronto. Enquanto você fala a barrinha 🎙 deve se mexer: se não se mexer, escolha outro microfone."],
      volumi: ["Como ajusto os volumes?", "No fim de «✏️ Editar» fica o quadro «🎚 Volume»: Minha voz, Live e Música. Você pode mexer neles até com o vídeo tocando. «🎙 Só minha voz» zera a live e a música, «↩ Recolocar tudo» as deixa como estavam."],
      dirette: ["Como revejo uma live que já terminou?", "Conecte-se ao canal e aperte «📺 Lives anteriores»: aparece a lista das últimas lives e vídeos do canal do YouTube, ou das lives salvas do canal da Twitch. Clique na que quiser: ela abre em «⏪ Voltar» e tudo funciona como sempre."],
      aggiornamenti: ["Como funcionam as atualizações?", "Quando sai uma versão nova, ao abrir o app aparece um aviso com as novidades: você escolhe «⬇️ Atualizar agora» ou «Mais tarde». Só se o YouTube ou a Twitch mudarem algo e o app parar de funcionar sem ela, a atualização é obrigatória. No fim da página você vê a sua versão e o botão «🔄 Verificar atualizações»."],
      cosa: "O Save That Second permite voltar em qualquer live da Twitch ou do YouTube enquanto ela ainda está no ar (ou em uma live que já terminou), escolher o momento no segundo, salvá-lo, adicionar seu rosto e sua voz e compartilhá-lo nas redes sociais.",
      privacy: "Privacidade: não precisa de conta e não coletamos dados pessoais. Os clipes ficam no seu computador. O app só lembra no seu navegador o canal, o idioma e o status do teste ou do Pro. Para funcionar ele se conecta à Twitch e ao YouTube (os players deles), ao decapi.me (para achar as gravações e as lives anteriores) e ao site do Save That Second (para saber se há uma versão nova)."
    },
    de: {
      steps: [
        ["Verbinden", "Wähle Twitch oder YouTube, gib den Kanalnamen ein oder füge den Link des Livestreams ein und drück auf Verbinden. Du siehst den Stream und den Chat."],
        ["⏪ Zurück", "Drück auf ⏪ Zurück: Das Video zum Nochmal-Anschauen öffnet sich, während der Livestream dahinter abgedunkelt und stumm weiterläuft. Mit 📺 Frühere Streams öffnest du auch einen schon beendeten Stream."],
        ["Ausschnitt wählen", "Zieh den grünen Griff (Anfang) und den roten (Ende) auf der Leiste: Das Video zeigt dir nur diesen Ausschnitt. Das gelbe Feld zeigt Anfang, Ende und Dauer; mit ◀ ▶ verschiebst du um eine Sekunde."],
        ["💾 Diesen Moment speichern", "Wähl das Format (16:9, 9:16 oder 1:1) und drück auf 💾 Diesen Moment speichern. Beim ersten Mal fragt Chrome, was geteilt werden soll: Wähl „Dieser Tab“, lass den Tab-Ton an und drück auf Teilen. Der Ausschnitt nimmt sich von selbst auf, von Grün bis Rot."],
        ["💾 Speichern / 📤 Teilen", "Dein Ausschnitt erscheint: 💾 Speichern behält ihn auf dem Computer, 📤 Teilen schickt ihn in die sozialen Netzwerke, 📷 Mein Gesicht hinzufügen kommentiert ihn mit der Webcam, ✏️ Bearbeiten fügt Text, Musik und Untertitel hinzu."],
        ["Test und Pro", "Der Test ist 15 Tage kostenlos: Clips in 720p mit dem Save-That-Second-Logo. Mit Pro hast du Full HD 1080p, kein Logo und unbegrenzt Clips, mit einer einzigen Zahlung."]
      ],
      unisci: "„🎞 Clips verbinden“ findest du unter „⚙️ Erweitert“.",
      formato: ["Wie nehme ich hochkant (9:16) oder quadratisch (1:1) auf?", "Bevor du „💾 Diesen Moment speichern“ drückst, wähl „Videoformat“: ▭ 16:9 quer (YouTube), ▯ 9:16 hochkant (TikTok, Reels, Shorts) oder □ 1:1 quadratisch (Instagram-Posts). Bei 9:16 oder 1:1 erscheint ein gelber Rahmen auf dem Video: Zieh ihn auf den Bereich, den du behalten willst, und änder die Größe am kleinen Quadrat in der Ecke. Aufgenommen wird nur, was im Rahmen ist."],
      testo: ["Wie füge ich Text und Musik zum Clip hinzu? (Pro)", "Nachdem du einen Ausschnitt gespeichert hast, drück auf „✏️ Bearbeiten“. Schreib den Text (auch Emojis), wähl den Stil und setz ihn mit einem Klick in die Vorschau, wohin du willst. Für Musik lad einen eigenen Song und schneid ihn mit dem grünen und roten Griff auf der Wellenform zu. Wenn du fertig bist, drück im lila Streifen unten auf „✅ Clip erstellen“ und dann auf „💾 Speichern“ oder „📤 Speichern und teilen“."],
      webcam: ["Wie füge ich mein Gesicht mit der Webcam hinzu? (Pro)", "Nachdem du einen Ausschnitt gespeichert hast, drück auf „📷 Mein Gesicht hinzufügen“. Drück auf „📷 Webcam vorbereiten“ und platzier sie in der Vorschau: zieh sie, zieh an der gelben Ecke für die Größe, wähl die Form (beim Kreis kannst du Bildausschnitt und Zoom verschieben). Dann drück auf „🔴 Mit meinem Gesicht aufnehmen“: Der Clip startet von vorn und nimmt dein Gesicht und deine Stimme auf. Am Ende schaltet sich die Webcam von selbst aus und der fertige Clip erscheint. Während du sprichst, sollte sich der 🎙-Balken bewegen: Wenn nicht, wähl ein anderes Mikrofon."],
      volumi: ["Wie stelle ich die Lautstärke ein?", "Unten in „✏️ Bearbeiten“ gibt es das Feld „🎚 Lautstärke“: Meine Stimme, Stream und Musik. Du kannst sie sogar verschieben, während das Video läuft. „🎙 Nur meine Stimme“ stellt Stream und Musik auf null, „↩ Alles zurück“ stellt sie wieder her."],
      dirette: ["Wie schaue ich einen schon beendeten Stream noch mal an?", "Verbinde dich mit dem Kanal und drück auf „📺 Frühere Streams“: Du siehst die Liste der letzten Streams und Videos des YouTube-Kanals oder der gespeicherten Streams des Twitch-Kanals. Klick auf den gewünschten: Er öffnet sich in „⏪ Zurück“ und alles funktioniert wie immer."],
      aggiornamenti: ["Wie funktionieren Updates?", "Wenn eine neue Version erscheint, siehst du beim Öffnen der App einen Hinweis mit den Neuerungen: Du entscheidest „⬇️ Jetzt aktualisieren“ oder „Später“. Nur wenn YouTube oder Twitch etwas ändern und die App ohne Update nicht mehr funktioniert, ist es Pflicht. Unten auf der Seite siehst du deine Version und den Knopf „🔄 Nach Updates suchen“."],
      cosa: "Mit Save That Second spulst du in jedem Twitch- oder YouTube-Livestream zurück, während er noch läuft (oder in einem schon beendeten Stream), wählst den Moment auf die Sekunde genau, speicherst ihn, fügst dein Gesicht und deine Stimme hinzu und teilst ihn in sozialen Netzwerken.",
      privacy: "Datenschutz: kein Konto nötig, und wir sammeln keine persönlichen Daten. Die Clips bleiben auf deinem Computer. Die App merkt sich in deinem Browser nur den Kanal, die Sprache und den Status von Test oder Pro. Um zu funktionieren, verbindet sie sich mit Twitch und YouTube (ihren Playern), mit decapi.me (um Aufzeichnungen und frühere Streams zu finden) und mit der Website von Save That Second (um zu erfahren, ob es eine neue Version gibt)."
    },
    fr: {
      steps: [
        ["Connecte-toi", "Choisis Twitch ou YouTube, écris le nom de la chaîne ou colle le lien du live et appuie sur Connecter. Tu vois le live et le chat."],
        ["⏪ Revenir", "Appuie sur ⏪ Revenir : la vidéo à revoir s'ouvre, pendant que le live continue derrière, assombri et sans son. Avec 📺 Lives précédents tu ouvres aussi un live déjà terminé."],
        ["Choisis le passage", "Fais glisser la poignée verte (début) et la rouge (fin) sur la barre : la vidéo te montre seulement ce passage. Le cadre jaune affiche Début, Fin et Durée ; avec ◀ ▶ tu déplaces d'une seconde."],
        ["💾 Enregistrer ce moment", "Choisis le format (16:9, 9:16 ou 1:1) et appuie sur 💾 Enregistrer ce moment. La première fois, Chrome demande quoi partager : choisis « Cet onglet », laisse le son de l'onglet activé et appuie sur Partager. Le passage s'enregistre tout seul, du vert au rouge."],
        ["💾 Enregistrer / 📤 Partager", "Ton passage apparaît : 💾 Enregistrer pour le garder sur l'ordinateur, 📤 Partager pour l'envoyer sur les réseaux, 📷 Ajouter mon visage pour le commenter avec la webcam, ✏️ Modifier pour le texte, la musique et les sous-titres."],
        ["Essai et Pro", "L'essai est gratuit pendant 15 jours : clips en 720p avec la marque Save That Second. Avec Pro tu as le Full HD 1080p, aucune marque et des clips illimités, en un seul paiement."]
      ],
      unisci: "« 🎞 Assembler les clips » se trouve dans « ⚙️ Avancé ».",
      formato: ["Comment enregistrer en vertical (9:16) ou carré (1:1) ?", "Avant d'appuyer sur « 💾 Enregistrer ce moment », choisis « Format de la vidéo » : ▭ 16:9 horizontal (YouTube), ▯ 9:16 vertical (TikTok, Reels, Shorts) ou □ 1:1 carré (posts Instagram). Avec 9:16 ou 1:1 un cadre jaune apparaît sur la vidéo : fais-le glisser sur la zone à garder et change sa taille avec le petit carré dans le coin. Seul ce qui est dans le cadre est enregistré."],
      testo: ["Comment ajouter du texte et de la musique au clip ? (Pro)", "Après avoir enregistré un passage, appuie sur « ✏️ Modifier ». Écris le texte (emoji aussi), choisis le style et place-le où tu veux en cliquant sur l'aperçu. Pour la musique, charge un de tes morceaux et coupe-le avec les poignées verte et rouge sur l'onde. Quand tu as fini, dans la bande violette en bas appuie sur « ✅ Créer le clip » puis sur « 💾 Enregistrer » ou « 📤 Enregistrer et partager »."],
      webcam: ["Comment ajouter mon visage avec la webcam ? (Pro)", "Après avoir enregistré un passage, appuie sur « 📷 Ajouter mon visage ». Appuie sur « 📷 Préparer la webcam » et place-la sur l'aperçu : fais-la glisser, tire le coin jaune pour changer sa taille, choisis la forme (avec le cercle tu peux déplacer le cadrage et le zoom). Puis appuie sur « 🔴 Enregistrer avec mon visage » : le clip repart du début et enregistre ton visage et ta voix. À la fin, la webcam s'éteint toute seule et le clip terminé apparaît. Pendant que tu parles, la barre 🎙 doit bouger : sinon, choisis un autre micro."],
      volumi: ["Comment régler les volumes ?", "En bas de « ✏️ Modifier » il y a le cadre « 🎚 Volumes » : Ma voix, Live et Musique. Tu peux les bouger même pendant que la vidéo tourne. « 🎙 Seulement ma voix » met le live et la musique à zéro, « ↩ Tout remettre » les remet comme avant."],
      dirette: ["Comment revoir un live déjà terminé ?", "Connecte-toi à la chaîne et appuie sur « 📺 Lives précédents » : tu vois la liste des derniers lives et vidéos de la chaîne YouTube, ou des lives enregistrés de la chaîne Twitch. Clique sur celui que tu veux : il s'ouvre dans « ⏪ Revenir » et tout fonctionne comme d'habitude."],
      aggiornamenti: ["Comment fonctionnent les mises à jour ?", "Quand une nouvelle version sort, un avis avec les nouveautés apparaît à l'ouverture de l'app : c'est toi qui choisis « ⬇️ Mettre à jour » ou « Plus tard ». La mise à jour n'est obligatoire que si YouTube ou Twitch changent quelque chose et que l'app ne fonctionne plus sans elle. En bas de la page tu vois ta version et le bouton « 🔄 Rechercher des mises à jour »."],
      cosa: "Save That Second te permet de revenir en arrière dans n'importe quel live Twitch ou YouTube pendant qu'il est encore en cours (ou dans un live déjà terminé), de choisir le moment à la seconde près, de l'enregistrer, d'y ajouter ton visage et ta voix et de le partager sur les réseaux sociaux.",
      privacy: "Confidentialité : aucun compte n'est nécessaire et nous ne collectons aucune donnée personnelle. Les clips restent sur ton ordinateur. L'app retient seulement, dans ton navigateur, la chaîne, la langue et l'état de l'essai ou du Pro. Pour fonctionner, elle se connecte à Twitch et YouTube (leurs lecteurs), à decapi.me (pour trouver les enregistrements et les lives précédents) et au site de Save That Second (pour savoir s'il existe une nouvelle version)."
    },
    tr: {
      steps: [
        ["Bağlan", "Twitch ya da YouTube'u seç, kanal adını yaz veya canlı yayın bağlantısını yapıştır ve Bağlan'a bas. Yayını ve sohbeti görürsün."],
        ["⏪ Geri dön", "⏪ Geri dön'e bas: tekrar izlenecek video açılır, canlı yayın ise arkada karartılmış ve sessiz olarak devam eder. 📺 Önceki yayınlar ile bitmiş bir yayını da açabilirsin."],
        ["Parçayı seç", "Çubuk üzerinde yeşil tutamağı (başlangıç) ve kırmızıyı (bitiş) sürükle: video sana sadece o parçayı gösterir. Sarı kutu Başlangıç, Bitiş ve Süreyi gösterir; ◀ ▶ ile birer saniye kaydırırsın."],
        ["💾 Bu anı kaydet", "Formatı seç (16:9, 9:16 veya 1:1) ve 💾 Bu anı kaydet'e bas. İlk seferde Chrome neyin paylaşılacağını sorar: «Bu sekme»yi seç, sekme sesini açık bırak ve Paylaş'a bas. Parça yeşilden kırmızıya kadar kendiliğinden kaydedilir."],
        ["💾 Kaydet / 📤 Paylaş", "Parçan görünür: 💾 Kaydet bilgisayarda saklar, 📤 Paylaş sosyal medyaya gönderir, 📷 Yüzümü ekle webcam ile yorum yapmanı sağlar, ✏️ Düzenle metin, müzik ve altyazı ekler."],
        ["Deneme ve Pro", "Deneme 15 gün ücretsizdir: Save That Second logolu 720p klipler. Pro ile tek bir ödemeyle Full HD 1080p, logosuz ve sınırsız klip elde edersin."]
      ],
      unisci: "«🎞 Klipleri birleştir» «⚙️ Gelişmiş» bölümündedir.",
      formato: ["Dikey (9:16) ya da kare (1:1) nasıl kaydederim?", "«💾 Bu anı kaydet»e basmadan önce «Video formatı»nı seç: ▭ 16:9 yatay (YouTube), ▯ 9:16 dikey (TikTok, Reels, Shorts) veya □ 1:1 kare (Instagram gönderileri). 9:16 veya 1:1'de videonun üzerinde sarı bir çerçeve çıkar: tutmak istediğin bölgeye sürükle ve köşedeki küçük kareden boyutunu değiştir. Sadece çerçevenin içindekiler kaydedilir."],
      testo: ["Klibe nasıl metin ve müzik eklerim? (Pro)", "Bir parçayı kaydettikten sonra «✏️ Düzenle»ye bas. Metni yaz (emoji de olur), stili seç ve önizlemeye tıklayarak istediğin yere koy. Müzik için kendi parçanı yükle ve dalga üzerindeki yeşil ve kırmızı tutamaklarla kes. Bitirince alttaki mor şeritte «✅ Klip oluştur»a, sonra «💾 Kaydet» ya da «📤 Kaydet ve paylaş»a bas."],
      webcam: ["Webcam ile yüzümü nasıl eklerim? (Pro)", "Bir parçayı kaydettikten sonra «📷 Yüzümü ekle»ye bas. «📷 Kamerayı hazırla»ya bas ve önizlemede yerleştir: sürükle, boyutu için sarı köşeyi çek, şekli seç (daireyle kadrajı ve yakınlaştırmayı kaydırabilirsin). Sonra «🔴 Yüzümle kaydet»e bas: klip baştan başlar ve yüzünü ve sesini kaydeder. Sonunda webcam kendiliğinden kapanır ve bitmiş klip görünür. Konuşurken 🎙 çubuğu hareket etmeli: etmiyorsa başka bir mikrofon seç."],
      volumi: ["Ses seviyelerini nasıl ayarlarım?", "«✏️ Düzenle»nin en altında «🎚 Ses seviyeleri» kutusu var: Sesim, Yayın ve Müzik. Video oynarken bile kaydırabilirsin. «🎙 Sadece sesim» yayını ve müziği sıfıra indirir, «↩ Hepsini geri getir» eski haline getirir."],
      dirette: ["Bitmiş bir yayını nasıl tekrar izlerim?", "Kanala bağlan ve «📺 Önceki yayınlar»a bas: YouTube kanalının son yayınlarının ve videolarının ya da Twitch kanalının kayıtlı yayınlarının listesi çıkar. İstediğine tıkla: «⏪ Geri dön»de açılır ve her şey her zamanki gibi çalışır."],
      aggiornamenti: ["Güncellemeler nasıl çalışır?", "Yeni bir sürüm çıktığında uygulamayı açarken yeniliklerle birlikte bir uyarı görünür: «⬇️ Şimdi güncelle» ya da «Daha sonra»yı sen seçersin. Güncelleme sadece YouTube veya Twitch bir şeyi değiştirdiğinde ve uygulama onsuz çalışmadığında zorunludur. Sayfanın altında sürümünü ve «🔄 Güncellemeleri kontrol et» düğmesini görürsün."],
      cosa: "Save That Second, herhangi bir Twitch veya YouTube canlı yayınında yayın sürerken (ya da bitmiş bir yayında) geri dönmeni, anı saniyesi saniyesine seçmeni, kaydetmeni, yüzünü ve sesini eklemeni ve sosyal medyada paylaşmanı sağlar.",
      privacy: "Gizlilik: hesap gerekmez ve kişisel veri toplamayız. Klipler bilgisayarında kalır. Uygulama tarayıcında yalnızca kanalı, dili ve deneme ya da Pro durumunu hatırlar. Çalışmak için Twitch ve YouTube'a (oynatıcılarına), decapi.me'ye (kayıtları ve önceki yayınları bulmak için) ve Save That Second sitesine (yeni sürüm olup olmadığını öğrenmek için) bağlanır."
    },
    pl: {
      steps: [
        ["Połącz się", "Wybierz Twitch lub YouTube, wpisz nazwę kanału albo wklej link do transmisji i naciśnij Połącz. Widzisz transmisję i czat."],
        ["⏪ Cofnij", "Naciśnij ⏪ Cofnij: otwiera się wideo do ponownego obejrzenia, a transmisja trwa dalej w tle, przyciemniona i wyciszona. Przyciskiem 📺 Poprzednie transmisje otworzysz też transmisję, która już się skończyła."],
        ["Wybierz fragment", "Przeciągnij zielony uchwyt (początek) i czerwony (koniec) na pasku: wideo pokazuje tylko ten fragment. Żółte pole pokazuje Początek, Koniec i Długość; ◀ ▶ przesuwają o sekundę."],
        ["💾 Zapisz ten moment", "Wybierz format (16:9, 9:16 lub 1:1) i naciśnij 💾 Zapisz ten moment. Za pierwszym razem Chrome zapyta, co udostępnić: wybierz „Ta karta”, zostaw włączony dźwięk karty i naciśnij Udostępnij. Fragment nagra się sam, od zielonego do czerwonego."],
        ["💾 Zapisz / 📤 Udostępnij", "Pojawia się twój fragment: 💾 Zapisz zachowuje go na komputerze, 📤 Udostępnij wysyła go do mediów społecznościowych, 📷 Dodaj moją twarz pozwala skomentować go kamerą, ✏️ Edytuj dodaje tekst, muzykę i napisy."],
        ["Wersja próbna i Pro", "Wersja próbna jest darmowa przez 15 dni: klipy 720p ze znakiem Save That Second. Pro daje Full HD 1080p, bez znaku i bez limitu klipów, za jedną płatność."]
      ],
      unisci: "„🎞 Połącz klipy” znajdziesz w „⚙️ Zaawansowane”.",
      formato: ["Jak nagrać w pionie (9:16) lub w kwadracie (1:1)?", "Zanim naciśniesz „💾 Zapisz ten moment”, wybierz „Format wideo”: ▭ 16:9 poziomo (YouTube), ▯ 9:16 pionowo (TikTok, Reels, Shorts) lub □ 1:1 kwadrat (posty na Instagramie). Przy 9:16 lub 1:1 na wideo pojawia się żółta ramka: przeciągnij ją na obszar, który chcesz zachować, i zmień rozmiar kwadracikiem w rogu. Nagrywane jest tylko to, co jest w ramce."],
      testo: ["Jak dodać tekst i muzykę do klipu? (Pro)", "Po zapisaniu fragmentu naciśnij „✏️ Edytuj”. Napisz tekst (także emoji), wybierz styl i umieść go, gdzie chcesz, klikając w podgląd. Do muzyki wczytaj swój utwór i przytnij go zielonym i czerwonym uchwytem na fali. Gdy skończysz, na fioletowym pasku na dole naciśnij „✅ Utwórz klip”, a potem „💾 Zapisz” albo „📤 Zapisz i udostępnij”."],
      webcam: ["Jak dodać swoją twarz z kamery? (Pro)", "Po zapisaniu fragmentu naciśnij „📷 Dodaj moją twarz”. Naciśnij „📷 Przygotuj kamerę” i ustaw ją na podglądzie: przeciągnij ją, pociągnij żółty róg, by zmienić rozmiar, wybierz kształt (przy kole możesz przesuwać kadr i zoom). Potem naciśnij „🔴 Nagraj z moją twarzą”: klip zaczyna się od początku i nagrywa twoją twarz i głos. Na koniec kamera sama się wyłącza i pojawia się gotowy klip. Gdy mówisz, pasek 🎙 powinien się ruszać: jeśli nie, wybierz inny mikrofon."],
      volumi: ["Jak ustawić głośność?", "Na dole „✏️ Edytuj” jest pole „🎚 Głośność”: Mój głos, Transmisja i Muzyka. Możesz je przesuwać nawet podczas odtwarzania wideo. „🎙 Tylko mój głos” ścisza transmisję i muzykę do zera, „↩ Przywróć wszystko” ustawia je jak wcześniej."],
      dirette: ["Jak obejrzeć transmisję, która już się skończyła?", "Połącz się z kanałem i naciśnij „📺 Poprzednie transmisje”: pojawi się lista ostatnich transmisji i filmów kanału YouTube albo zapisanych transmisji kanału Twitch. Kliknij tę, którą chcesz: otworzy się w „⏪ Cofnij” i wszystko działa jak zwykle."],
      aggiornamenti: ["Jak działają aktualizacje?", "Gdy wychodzi nowa wersja, przy otwarciu aplikacji pojawia się komunikat z nowościami: to ty wybierasz „⬇️ Zaktualizuj teraz” albo „Później”. Aktualizacja jest wymagana tylko wtedy, gdy YouTube lub Twitch coś zmienią i bez niej aplikacja przestanie działać. Na dole strony widzisz swoją wersję i przycisk „🔄 Sprawdź aktualizacje”."],
      cosa: "Save That Second pozwala cofnąć się w każdej transmisji na Twitchu lub YouTube, gdy jeszcze trwa (albo w transmisji, która już się skończyła), wybrać moment co do sekundy, zapisać go, dodać swoją twarz i głos i udostępnić w mediach społecznościowych.",
      privacy: "Prywatność: nie potrzebujesz konta i nie zbieramy danych osobowych. Klipy zostają na twoim komputerze. Aplikacja pamięta w przeglądarce tylko kanał, język i stan wersji próbnej lub Pro. Do działania łączy się z Twitchem i YouTube (ich odtwarzaczami), z decapi.me (by znaleźć nagrania i poprzednie transmisje) oraz ze stroną Save That Second (by sprawdzić, czy jest nowa wersja)."
    }
  });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var h1 = document.querySelector("h1");
  var bHelp = document.createElement("button"), bInfo = document.createElement("button");
  bHelp.className = bInfo.className = "pagebtn";
  bHelp.id = "helpbtn"; bInfo.id = "infobtn";
  var ov = document.createElement("div");
  ov.className = "pagemodal"; ov.hidden = true;
  ov.innerHTML = '<div class="pagecard"><button class="x pageclose" aria-label="×">×</button><div class="pagebody"></div></div>';
  document.body.appendChild(ov);
  var SUP = { it: "✉️ Assistenza", en: "✉️ Support", es: "✉️ Soporte", pt: "✉️ Suporte", de: "✉️ Support", fr: "✉️ Assistance", tr: "✉️ Destek", pl: "✉️ Pomoc techniczna" };
  var bSup = document.createElement("button");
  bSup.className = "pagebtn"; bSup.id = "supbtn";
  bSup.addEventListener("click", function () { window.open("aiuto.html", "_blank", "noopener"); });
  // Installa come app (facoltativo: chi vuole la installa, gli altri la usano nel browser)
  var INST = { it: "⬇️ Installa app", en: "⬇️ Install app", es: "⬇️ Instalar app", pt: "⬇️ Instalar app", de: "⬇️ App installieren", fr: "⬇️ Installer l'app", tr: "⬇️ Uygulamayı yükle", pl: "⬇️ Zainstaluj aplikację" };
  var bInst = document.createElement("button"), instEv = null;
  bInst.className = "pagebtn"; bInst.id = "instbtn"; bInst.hidden = true;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); instEv = e; bInst.hidden = false; });
  window.addEventListener("appinstalled", function () { instEv = null; bInst.hidden = true; });
  bInst.addEventListener("click", function () { if (!instEv) return; instEv.prompt(); instEv.userChoice.then(function () { instEv = null; bInst.hidden = true; }); });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});
  if (h1) { h1.appendChild(bHelp); h1.appendChild(bSup); h1.appendChild(bInfo); h1.appendChild(bInst); }
  // avviso automatico: browser o dispositivi che non possono registrare (manca il ritaglio della scheda)
  var BAN = {"it": "⚠️ Su questo browser puoi guardare e tornare indietro, ma non registrare le clip. Per registrare usa un computer con Google Chrome, Microsoft Edge oppure Opera.", "en": "⚠️ In this browser you can watch and go back, but not record clips. To record, use a computer with Google Chrome, Microsoft Edge or Opera.", "es": "⚠️ En este navegador puedes ver y volver atrás, pero no grabar clips. Para grabar usa un ordenador con Google Chrome, Microsoft Edge u Opera.", "pt": "⚠️ Neste navegador você pode assistir e voltar, mas não gravar clipes. Para gravar, use um computador com Google Chrome, Microsoft Edge ou Opera.", "de": "⚠️ In diesem Browser kannst du schauen und zurückspulen, aber keine Clips aufnehmen. Zum Aufnehmen nutze einen Computer mit Google Chrome, Microsoft Edge oder Opera.", "fr": "⚠️ Sur ce navigateur, tu peux regarder et revenir en arrière, mais pas enregistrer de clips. Pour enregistrer, utilise un ordinateur avec Google Chrome, Microsoft Edge ou Opera.", "tr": "⚠️ Bu tarayıcıda izleyip geri gidebilirsin ama klip kaydedemezsin. Kaydetmek için Google Chrome, Microsoft Edge veya Opera olan bir bilgisayar kullan.", "pl": "⚠️ W tej przeglądarce możesz oglądać i cofać, ale nie nagrywać klipów. Aby nagrywać, użyj komputera z Google Chrome, Microsoft Edge lub Operą."};
  var noRec = !(window.CropTarget && navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  var ban = null;
  if (noRec) { ban = document.createElement("div"); ban.id = "compatban"; ban.style.cssText = "background:#4a3a10;border:1px solid #f5c518;color:#fff;border-radius:8px;padding:8px 12px;margin:6px 0;font-weight:600";
    if (h1 && h1.parentNode) h1.parentNode.insertBefore(ban, h1.nextSibling); else document.body.insertBefore(ban, document.body.firstChild); }
  var current = "it", which = null, onDone = null;
  var NEXT = { it: "Ho capito, avanti", en: "Got it, next", es: "Entendido, siguiente", pt: "Entendi, avançar", de: "Verstanden, weiter", fr: "Compris, suivant", tr: "Anladım, devam", pl: "Rozumiem, dalej" };
  var LANGN = { it: "Italiano", en: "English", es: "Español", pt: "Português", de: "Deutsch", fr: "Français", tr: "Türkçe", pl: "Polski" };
  var CHG = { it: "Cambia lingua", en: "Change language", es: "Cambiar idioma", pt: "Mudar idioma", de: "Sprache ändern", fr: "Changer de langue", tr: "Dili değiştir", pl: "Zmień język" };
  function closeIt() { ov.hidden = true; which = null; if (onDone) { var f = onDone; onDone = null; f(); } }

  var RIGHTS = {it: "Tutti i diritti riservati.",en: "All rights reserved.",es: "Todos los derechos reservados.",pt: "Todos os direitos reservados.",de: "Alle Rechte vorbehalten.",fr: "Tous droits réservés.",tr: "Tüm hakları saklıdır.",pl: "Wszelkie prawa zastrzeżone."};
  function show(kind) {
    var p = P[current] || P.it, html;
    if (kind === "help") {
      html = "<h2>" + esc(p.helpTitle) + "</h2><ol class='pagesteps'>" +
        p.steps.map(function (s) { return "<li><b>" + esc(s[0]) + "</b><br>" + esc(s[1]) + "</li>"; }).join("") + "</ol>" +
        "<h3>" + esc(p.faqTitle) + "</h3>" +
        p.faq.map(function (f) { return "<p class='pagefaq'><b>" + esc(f[0]) + "</b><br>" + esc(f[1]) + "</p>"; }).join("");
    } else {
      html = (onDone ? "<button class='pagelang'>🌐 " + esc(LANGN[current] || "") + " · " + esc(CHG[current] || CHG.it) + "</button>" : "") +
        "<h2>" + esc(p.infoTitle) + "</h2>" + p.info.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
        "<p class='pagever'>Save That Second · " + esc(p.version) + "<br>© 2026 ciuffa62 · " + esc(RIGHTS[current] || RIGHTS.it) + "</p>" +
        (onDone ? "<button class='termsok pagenext'>" + esc(NEXT[current] || NEXT.it) + "</button>" : "");
    }
    ov.querySelector(".pagebody").innerHTML = html;
    ov.querySelector(".pageclose").textContent = "×";
    ov.hidden = false; which = kind;
  }
  bHelp.addEventListener("click", function () { show("help"); });
  bInfo.addEventListener("click", function () { show("info"); });
  ov.addEventListener("click", function (e) {
    if (e.target.classList.contains("pagelang")) { var ls = document.getElementById("langsel"); if (ls) ls.click(); return; } if (e.target === ov || e.target.classList.contains("pageclose") || e.target.classList.contains("pagenext")) closeIt(); });

  window.RivediPagine = {
    render: function (lang) {
      current = P[lang] ? lang : "it";
      var p = P[current];
      if (ban) ban.textContent = BAN[current] || BAN.en;
      bHelp.textContent = p.help; bInfo.textContent = p.infoLabel; bSup.textContent = SUP[current] || SUP.it; bInst.textContent = INST[current] || INST.it;
      if (which) show(which);
    },
    primaVolta: function (cb) { onDone = cb; show("info"); }
  };
  window.RivediPagine.render(window.RivediLang ? window.RivediLang.get() : "it");
})();
