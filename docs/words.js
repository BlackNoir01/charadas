const categories = ['De todo']
const colors = ['#c5acff']
const decks = [[]]

// Mantener el orden de las ilustraciones de art.js. Cada | separa dos tarjetas.
function addTheme(name,color,words){
 categories.push(name)
 colors.push(color)
 decks.push(words.split(/\s*\|\s*/))
}

// Clásicas
addTheme('Animales','#ffdb68',`Elefante|Tigre|Canguro|Delfín|Jirafa|Gato|Perro|Mono|Ornitorrinco|Gallina|
Pato|Lobo|Loro|Cocodrilo|Tortuga|Serpiente|Abeja|Conejo|León|Caballo|
Pavo|Vaca|Tiburón|Pulpo|Medusa|Oso|Pingüino|Pez|Rinoceronte|Burro|
Ardilla|Panda|Gallo|Camaleón|Foca|Koala|Murciélago|Zorro|Gorila|Caracol|
Cebra|Ratón|Mariposa|Avestruz|Araña|Cangrejo|Hipopótamo|Mapache|Búho|Perezoso|
Camello|Flamenco|Erizo|Cerdo|Oveja|Sapo|Mosquito|Ballena|Nutria|Águila|
Hormiga|Rana|Morsa|Puma|Carpincho|Tucán|Hiena|Castor|Pulga|Ganso|
Cabra|Libélula|Gaviota|Iguana|Mantarraya|Termita|Jaguar|Guepardo|Bisonte|Búfalo|
Alacrán`)

addTheme('Cine y series','#ff9995',`Titanic|El rey león|Shrek|Harry Potter|Toy Story|Dark|Barbie|Stranger Things|Loki|Rápidos y furiosos|
Buscando a Nemo|Frozen|Coco|Avatar|Spider-Man|Los Vengadores|Batman|Breaking Bad|Wonka|Merlina|
Star Wars|El hobbit|Duna|Friends|Kung Fu Panda|Matrix|Jurassic Park|El conjuro|Intensamente|Mi pobre angelito|
Los increíbles|El Chavo|Dragon Ball|Naruto|One Piece|Los Simpson|El aro|Up|Ratatouille|Madagascar|
Piratas del Caribe|Transformers|Interestelar|Los Minions|Enredados|La sirenita|Jumanji|Volver al futuro|Los Picapiedra|El padrino|
Misión imposible|Superman|Beetlejuice|Scooby-Doo|Mi villano favorito|Crepúsculo|Scream|The Office|Game of Thrones|The Walking Dead|
Encanto|Demon Slayer|Mulán|La máscara|Grinch|WALL-E|Cars|Moana|Garfield|Deadpool|
Gladiador|La momia|It|Aladdín|Pantera Negra|Rocky|Cenicienta|Maléfica|Wicked|Bob Esponja`)

addTheme('Comida','#72e3bf',`Hamburguesa|Pizza|Tacos|Pan|Sushi|Papas|Helado|Espaguetis|Torta|Pollo|
Ensalada|Churros|Sandía|Plátano|Manzana|Uvas|Fresas|Piña|Mango|Mandarina|
Palta|Coco|Huevo|Panqueques|Tostadas|Cereal|Café|Yogur|Queso|Chocolate|
Canchita|Caramelo|Gelatina|Galletas|Donas|Lasaña|Empanada|Sopa|Brócoli|Zanahoria|
Ajo|Cebolla|Limón|Pepino|Tomate|Ramen|Burrito|Nachos|Mayonesa|Ají|
Mostaza|Mantequilla|Leche|Maní|Miel|Sándwich|Tallarines|Arroz|Chicharrón|Guacamole|
Alitas|Puré|Té|Limonada|Yuca|Gomitas|Wafles|Brownie|Tiramisú|Flan|
Merengue|Maracuyá|Aceitunas|Durazno|Granadilla|Quinua|Lentejas|Tortilla|Salchicha|Atún`)

addTheme('Deportes','#83d2ff',`Fútbol|Vóley|Básquet|Natación|Tenis|Boxeo|Karate|Surf|Béisbol|Golf|
Ciclismo|Rugby|Esgrima|Patinaje|Escalada|Bádminton|Pimpón|Arquería|Maratón|Gimnasia|
Pesas|Lucha|Hockey|Equitación|Atletismo|Pértiga|Buceo|Remo|Skate|Paracaidismo|
Fórmula 1|Esquí|Snowboard|Waterpolo|Ajedrez|Judo|Taekwondo|Bolos|Billar|Automovilismo|
Jabalina|Triatlón|Messi|Cristiano Ronaldo|Neymar|Mbappé|Maradona|Pelé|Usain Bolt|Michael Jordan|
Serena Williams|Nadal|Mike Tyson|LeBron James|Paolo Guerrero|Claudio Pizarro|Mundial|Olimpiadas|Champions League|Penal|
Tarjeta|Árbitro|Arquero|Silbato|Chalaca|Córner|Autogol|Medalla|Triple|Remate|
Soga|Relevo|Piloto|Abdominales|Dominadas|Sentadilla|Entrenador|Raqueta|Canasta|Trofeo`)

addTheme('Música','#ffa4d4',`Guitarra|Piano|Batería|Violín|Flauta|Saxofón|Trompeta|Acordeón|Maracas|Arpa|
Ukelele|Bajo|Pandereta|Micrófono|Audífonos|DJ|Karaoke|Orquesta|Coro|Concierto|
Reguetón|Salsa|Cumbia|Bachata|Merengue|Rock|Metal|Rap|Jazz|K-pop|
Ópera|Vinilo|Videoclip|Solista|Dúo|Bad Bunny|Shakira|Karol G|Daddy Yankee|Luis Miguel|
Juan Gabriel|Selena Quintanilla|Grupo 5|Gian Marco|Eva Ayllón|Bruno Mars|Taylor Swift|Michael Jackson|Beyoncé|Lady Gaga|
The Beatles|Queen|BTS|Rosalía|Dua Lipa|Adele|Coldplay|Justin Bieber|Ed Sheeran|Rihanna|
Marc Anthony|Maluma|Feid|J Balvin|Rauw Alejandro|Romeo Santos|Juanes|Luis Fonsi|Despacito|La Macarena|
Waka Waka|Gasolina|Thriller|Bohemian Rhapsody|Gangnam Style|Aserejé|Tambor|Beatbox|Parlante|Armónica`)

addTheme('Videojuegos','#a9baff',`Minecraft|Fortnite|Roblox|Valorant|Overwatch|Elden Ring|Pokémon|Tetris|Pac-Man|Mario Bros.|
Mario Kart|Metroid|GTA|Free Fire|LoL|Dota 2|Counter-Strike|Call of Duty|Clash Royale|Clash of Clans|
Brawl Stars|Among Us|Fall Guys|Candy Crush|Subway Surfers|Angry Birds|Los Sims|Doom|God of War|Resident Evil|
Silent Hill|Mortal Kombat|Street Fighter|Tekken|Halo|Sonic|Crash Bandicoot|Animal Crossing|FIFA|Rocket League|
Red Dead Redemption|Dark Souls|Hollow Knight|Stardew Valley|Terraria|FNAF|Geometry Dash|Cuphead|Just Dance|Guitar Hero|
Plants vs. Zombies|Wii Sports|Smash Bros.|Portal|Left 4 Dead|Rainbow Six|Apex Legends|Zelda|Pikachu|Luigi|
Yoshi|Kirby|Donkey Kong|Bowser|Kratos|Lara Croft|Creeper|Enderman|PlayStation|Nintendo Switch|
Xbox|Game Boy|Mando|Joystick|Jefe|Multijugador|Partida|Nivel|Arcade|Consola`)

addTheme('Perú','#ffb576',`Machu Picchu|Ceviche|Chilcano|Anticuchos|Pisco|Chicha|Chaufa|Huancaína|Tamal|Mazamorra|
Picarones|Inca Kola|Causa|Pachacámac|Salchipapa|Rocoto|Pachamanca|Cuy|Panetón|Lúcuma|
Choclo|Cajón|Marinera|Huayno|Festejo|Inti Raymi|Procesión|Escarapela|Quena|Charango|
Nazca|Titicaca|Colca|Vinicunca|Huacachina|Chan Chan|Sacsayhuamán|Paracas|Miraflores|Costa Verde|
Barranco|Callao|Lima|Arequipa|Cusco|Iquitos|Trujillo|Puno|Piura|Máncora|
Amazonas|Huascarán|Misti|Cóndor|Vicuña|Llama|Alpaca|Zampoña|Mototaxi|Combi|
Metropolitano|Gamarra|Alianza Lima|Universitario|Sporting Cristal|Blanquirroja|Chabuca Granda|Vargas Llosa|Miguel Grau|Túpac Amaru|
Pachacútec|Inca|Chasqui|Quipu|Totora|Chullo|Poncho|Retablo|Tumi|Sol`)

// Cultura pop
addTheme('Famosos','#ffa4d4',`Leonardo DiCaprio|Dwayne Johnson|Tom Cruise|Will Smith|Johnny Depp|Angelina Jolie|Brad Pitt|Jennifer Aniston|Jim Carrey|Adam Sandler|
Jackie Chan|Robert Downey Jr.|Margot Robbie|Ryan Reynolds|Tom Holland|Zendaya|Keanu Reeves|Emma Watson|Daniel Radcliffe|Vin Diesel|
Arnold Schwarzenegger|Sylvester Stallone|Morgan Freeman|Samuel L. Jackson|Scarlett Johansson|Chris Hemsworth|Pedro Pascal|Jenna Ortega|Sofía Vergara|Salma Hayek|
Eugenio Derbez|Chespirito|Cantinflas|Mr. Bean|Charlie Chaplin|Marilyn Monroe|Elvis Presley|Freddie Mercury|Madonna|Jennifer Lopez|
Britney Spears|Snoop Dogg|Eminem|Billie Eilish|Ariana Grande|Selena Gomez|Miley Cyrus|Harry Styles|Beyoncé|Shakira|
Bad Bunny|Taylor Swift|Cristiano Ronaldo|Messi|Usain Bolt|Michael Jackson|Elon Musk|Albert Einstein|Frida Kahlo|Gordon Ramsay`)

addTheme('Superhéroes','#85d2ff',`Superman|Batman|Spider-Man|Iron Man|Capitán América|Hulk|Thor|Mujer Maravilla|Flash|Aquaman|
Linterna Verde|Pantera Negra|Viuda Negra|Ojo de Halcón|Doctor Strange|Wolverine|Deadpool|Capitana Marvel|Ant-Man|Visión|
Bruja Escarlata|Iceman|Tormenta|Cíclope|Profesor X|Groot|Rocket Raccoon|Star-Lord|Gamora|Drax|
Daredevil|Robin|Batgirl|Supergirl|Shazam|Cyborg|Raven|Chico Bestia|Starfire|Flecha Verde|
La Mole|Antorcha Humana|Mujer Invisible|Míster Fantástico|Miles Morales|Spider-Gwen|Elastigirl|Míster Increíble|Dash|Violeta Parr|
Frozono|Hancock|Hellboy|Blade|Falcon|Soldado del Invierno|War Machine|Venom|Avispa|Silver Surfer`)

addTheme('Anime','#ffb575',`Goku|Vegeta|Gohan|Piccolo|Freezer|Trunks|Krilin|Bulma|Majin Buu|Cell|
Shenlong|Kamehameha|Yamcha|Naruto|Sasuke|Sakura|Kakashi|Itachi|Hinata|Gaara|
Rasengan|Luffy|Zoro|Sanji|Nami|Chopper|Shanks|Ash|Pikachu|Charmander|
Squirtle|Bulbasaur|Jigglypuff|Equipo Rocket|Pokébola|Sailor Moon|Seiya|Pegaso|Doraemon|Oliver Atom|
Supercampeones|Inuyasha|Ranma ½|Yu-Gi-Oh!|Digimon|Light Yagami|Ryuk|Death Note|Eren Jaeger|Mikasa|
Levi|Tanjiro|Nezuko|Saitama|Gojo|Anya|Totoro|Chihiro|Deku|All Might`)

addTheme('Disney y Pixar','#c5acff',`Mickey Mouse|Minnie Mouse|Pato Donald|Goofy|Pluto|Daisy|Winnie Pooh|Tigger|Stitch|Lilo|
Simba|Mufasa|Timón|Pumba|Scar|Ariel|Úrsula|Sebastián|Blancanieves|Cenicienta|
Bella|Aladdín|Jasmín|Genio|Dumbo|Bambi|Pinocho|Mulán|Pocahontas|Rapunzel|
Moana|Maui|Elsa|Anna|Olaf|Mirabel|Bruno|Peter Pan|Campanita|Capitán Garfio|
Woody|Buzz Lightyear|Jessie|Rayo McQueen|Mate|Nemo|Dory|Mike Wazowski|Sulley|Boo|
Remy|WALL-E|Eva|Miguel|Alegría|Tristeza|Carl|Russell|Mérida|Edna Moda`)

addTheme('Dibujos','#ffdc6c',`Bob Esponja|Patricio|Calamardo|Don Cangrejo|Arenita|Gary|Plankton|Homero|Marge|Bart|
Lisa|Maggie|Sr. Burns|Ned Flanders|Tom y Jerry|Bugs Bunny|Pato Lucas|Piolín|Silvestre|Correcaminos|
Coyote|Porky|Taz|Scooby-Doo|Shaggy|Vilma|Pedro Picapiedra|Pablo Mármol|Los Supersónicos|Yogui|
Popeye|Pantera Rosa|Garfield|Snoopy|Charlie Brown|Los Pitufos|Bombón|Dexter|Johnny Bravo|Coraje|
Samurái Jack|Ben 10|Finn|Gumball|Darwin|Rigby|Phineas y Ferb|Perry|Cosmo|Jimmy Neutrón|
Dora|Los Rugrats|Hey Arnold!|Aang|Peppa Pig|Bluey|Paw Patrol|Tortugas Ninja|He-Man|Pájaro Loco`)

addTheme('Fútbol','#7ce2bf',`Messi|Cristiano Ronaldo|Neymar|Mbappé|Haaland|Vinícius Júnior|Ronaldinho|Ronaldo Nazário|Zidane|Beckham|
Maradona|Pelé|Luis Suárez|Luka Modrić|Sergio Ramos|Gerard Piqué|Casillas|Buffon|Karim Benzema|Mohamed Salah|
Lewandowski|Di María|Dibu Martínez|Kaká|Zlatan|Andrés Iniesta|Paolo Guerrero|Jefferson Farfán|Claudio Pizarro|Lapadula|
Pedro Gallese|Teófilo Cubillas|Gareca|Real Madrid|Barcelona|Manchester United|Manchester City|Liverpool|Bayern Múnich|PSG|
Juventus|Boca Juniors|River Plate|Alianza Lima|Universitario|Sporting Cristal|Copa América|Copa Libertadores|Champions League|Mundial|
Balón de Oro|Hat-trick|Penal|Cabezazo|Falta|Atajada|Chalaca|Gol|VAR|Barrera`)

addTheme('Memes','#ff9d97',`Tung Tung Sahur|Son 😭|Tralalero Tralala|Bombardiro Crocodilo|Ballerina Cappuccina|Cappuccino Assassino|Lirili Larila|Brr Brr Patapim|Chimpanzini Bananini|Trippi Troppi|
Six Seven|Skibidi Toilet|Chill Guy|Gigachad|Sigma|Mewing|Rizz|Aura|NPC|Ohio|
Tilín|El Pepe|Ete Sech|Potaxie|Jiafei|La Grasa|Bebito Fiu Fiu|Chimuelo|Ayuwoki|Marcianito|
Doge|Cheems|Floppa|Bingus|Pop Cat|Nyan Cat|Maxwell|Beluga|Gato llorando|Gato banana|
Trollface|Forever Alone|Me Gusta|Wojak|Pepe the Frog|Stonks|Rickroll|Amogus|Dab|El Bicho|
Baby Gronk|Smurf Cat|Quandale Dingle|John Pork|Big Chungus|Ugandan Knuckles|Harlem Shake|Coffin Dance|Pedro Mapache|Pikachu sorprendido`)

addTheme('Internet','#a9baff',`TikTok|Instagram|Facebook|WhatsApp|YouTube|Twitch|Discord|Snapchat|Telegram|Pinterest|
Twitter|Reddit|Google Maps|Gmail|Zoom|Spotify|ChatGPT|Wikipedia|Netflix|Duolingo|
Uber|Rappi|Yape|Plin|Mercado Libre|Amazon|Temu|Shein|MrBeast|Ibai|
El Rubius|AuronPlay|Luisito Comunica|Fernanfloo|Germán Garmendia|Dross|App|Streamer|Influencer|Selfie|
Unboxing|Historia|Video|Like|Chat|Sticker|Audio|Videollamada|Pantalla|Captura|
Filtro|Meme|Emoji|Hashtag|Podcast|Contraseña|Suscriptor|Notificación|Wi-Fi|QR`)

// Mundo real
addTheme('Ropa','#78e4c0',`Polo|Camisa|Blusa|Uniforme|Polera|Chompa|Casaca|Abrigo|Chaleco|Saco|
Pantalón|Jeans|Short|Falda|Vestido|Terno|Pijama|Bata|Buzo|Mandil|
Medias|Calzoncillos|Calzón|Sostén|Bikini|Trusa|Zapatillas|Zapatos|Botas|Sandalias|
Pantuflas|Tacones|Chimpunes|Mocasines|Botines|Gorra|Gorro|Sombrero|Boina|Capucha|
Bufanda|Guantes|Corbata|Corbatín|Correa|Tirantes|Pañuelo|Poncho|Disfraz|Impermeable|
Collar|Pulsera|Anillo|Aretes|Vincha|Corona|Reloj|Lentes|Cartera|Mochila`)

addTheme('Profesiones','#ffb575',`Médico|Enfermera|Dentista|Veterinario|Cirujano|Psicóloga|Farmacéutico|Nutricionista|Fisioterapeuta|Paramédico|
Policía|Bombero|Salvavidas|Vigilante|Soldado|Detective|Abogada|Juez|Presidente|Alcalde|
Profesor|Director|Bibliotecaria|Científico|Astronauta|Ingeniero|Arquitecta|Programador|Electricista|Mecánico|
Carpintero|Gasfitero|Albañil|Pintor|Jardinero|Agricultor|Pescador|Minero|Panadero|Pastelera|
Chef|Mesero|Barista|Cajero|Vendedor|Repartidor|Taxista|Piloto|Azafata|Capitán|
Peluquero|Maquilladora|Sastre|Fotógrafo|Periodista|Actor|Cantante|Payaso|Mago|Árbitro`)

addTheme('Objetos','#85d2ff',`Celular|Cargador|Radio|Televisor|Laptop|Teclado|Mouse|Impresora|Cámara|Reloj|
Despertador|Calculadora|Linterna|Pilas|Ventilador|Secadora|Plancha|Licuadora|Tostadora|Microondas|
Refrigeradora|Lavadora|Aspiradora|Escoba|Trapeador|Esponja|Balde|Jabón|Toalla|Cepillo|
Peine|Espejo|Papel|Paraguas|Lentes|Mochila|Maleta|Billetera|Llaves|Candado|
Tijeras|Lapicero|Borrador|Cuaderno|Regla|Engrapadora|Martillo|Destornillador|Taladro|Clavo|
Almohada|Colchón|Silla|Mesa|Botella|Taza|Tenedor|Cuchara|Sartén|Sacacorchos`)

addTheme('Países','#a9baff',`Perú|Argentina|Bolivia|Brasil|Chile|Colombia|Ecuador|Paraguay|Uruguay|Venezuela|
México|Estados Unidos|Canadá|Cuba|Panamá|Costa Rica|Jamaica|República Dominicana|Guatemala|El Salvador|
España|Portugal|Francia|Italia|Alemania|Reino Unido|Irlanda|Países Bajos|Bélgica|Suiza|
Suecia|Noruega|Finlandia|Dinamarca|Islandia|Grecia|Rusia|Ucrania|Polonia|Croacia|
Turquía|China|Japón|Corea del Sur|Corea del Norte|India|Tailandia|Indonesia|Filipinas|Vietnam|
Arabia Saudita|Emiratos Árabes Unidos|Catar|Egipto|Marruecos|Sudáfrica|Nigeria|Kenia|Australia|Nueva Zelanda`)

addTheme('Lugares','#ffdc6c',`Playa|Piscina|Parque|Zoológico|Acuario|Cine|Teatro|Circo|Museo|Biblioteca|
Colegio|Universidad|Guardería|Hospital|Consultorio|Farmacia|Comisaría|Cuartel|Cárcel|Iglesia|
Cementerio|Banco|Supermercado|Mercado|Bodega|Tienda|Zapatería|Panadería|Heladería|Restaurante|
Cafetería|Chifa|Pollería|Peluquería|Gimnasio|Estadio|Discoteca|Karaoke|Hotel|Aeropuerto|
Estación|Paradero|Puerto|Grifo|Estacionamiento|Taller|Oficina|Ascensor|Baño|Cocina|
Dormitorio|Balcón|Azotea|Granja|Bosque|Desierto|Selva|Montaña|Cueva|Feria`)

addTheme('Transporte','#ff9d97',`Auto|Taxi|Combi|Mototaxi|Bus|Metropolitano|Microbús|Camión|Cisterna|Ambulancia|
Patrullero|Limusina|Camioneta|Convertible|Todoterreno|Furgoneta|Tractor|Excavadora|Grúa|Tanque|
Remolque|Moto|Bicicleta|Triciclo|Monociclo|Patineta|Patines|Scooter|Carretilla|Carreta|
Carruaje|Trineo|Tren|Locomotora|Metro|Tranvía|Teleférico|Carroza|Avión|Avioneta|
Helicóptero|Globo|Cohete|Nave|Parapente|Paracaídas|Dirigible|Dron|Barco|Crucero|
Velero|Lancha|Canoa|Kayak|Submarino|Yate|Balsa|Bote|Buque|Góndola`)

addTheme('Emociones','#ffa4d4',`Alegría|Tristeza|Enojo|Miedo|Sorpresa|Asco|Vergüenza|Celos|Envidia|Orgullo|
Nervios|Ansiedad|Aburrimiento|Calma|Confusión|Entusiasmo|Frustración|Alivio|Culpa|Nostalgia|
Amor|Ternura|Admiración|Timidez|Pánico|Desesperación|Impaciencia|Gratitud|Esperanza|Decepción|
Desconfianza|Curiosidad|Inseguridad|Satisfacción|Soledad|Arrepentimiento|Indiferencia|Rabia|Valentía|Euforia|
Ilusión|Fastidio|Pereza|Dolor|Sueño|Hambre|Sed|Cansancio|Mareo|Frío|
Calor|Picazón|Cosquillas|Susto|Llanto|Risa|Desamor|Vértigo|Terror|Enamoramiento`)

addTheme('Marcas','#c5acff',`Coca-Cola|Pepsi|Inca Kola|Sprite|Fanta|Red Bull|Monster Energy|Starbucks|McDonald’s|Burger King|
KFC|Pizza Hut|Domino’s Pizza|Dunkin’|Bembos|Popeyes|Oreo|Doritos|Pringles|Cheetos|
Lay’s|Nestlé|Nutella|Gloria|D’Onofrio|Sublime|Ariel|Colgate|Nivea|Dove|
Nike|Adidas|Puma|Reebok|Converse|Vans|Zara|Gucci|Louis Vuitton|Rolex|
Apple|Samsung|Xiaomi|Huawei|Sony|Nintendo|Microsoft|Google|Amazon|Netflix|
Disney+|Spotify|Toyota|BMW|Mercedes-Benz|Ferrari|Lamborghini|Tesla|Honda|Volkswagen`)

// De todo reúne las tarjetas de todas las temáticas sin repetir respuestas.
decks[0]=Array.from(new Set(decks.flat()))
