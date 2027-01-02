







function desc(e, L) {
  var N = function (s) { return parseFloat(String(s || 0).replace(/[^\d.]/g, "")) || 0 }, c = e.cpu, b = e.board, r = e.ram, f = e.fan, P = [], Z = [];
  var J = e.u == "Juegos", T = /^Trabajo/.test(e.u), A = L.filter(function (x) { return x.p < e.p }).sort(function (x, y) { return y.p - x.p })[0];
  var gb = N(r.Capacidad), nu = N(c["Núcleos"]), dos = N(r["Módulos"]) == 2, mu = function (x) { return N(x.cpu["Puntuación multinúcleo"]) }, ju = function (x) { return N(x.cpu["Puntuación en juegos"]) };
  var gana = function (g) { return L.every(function (x) { return x === e || g(e) > g(x) }) };
  var trae = c["Disipador incluido"] == "Sí" && !f, igpu = c["Gráficos integrados"] && c["Gráficos integrados"] != "No", wf = function (x) { return /^WiFi/.test(x.board.WiFi || "") ? x.board.WiFi : "" }, wifi = wf(e);
  var m = mu(e), x3 = function (x) { return /X3D/.test(x.cpu.Modelo) }, M = c.Modelo, va = (/\[((?:RTX|RX) [^|\]]+) \| va sobrado\]/.exec(c.D || "") || [])[1];
  if (e.par) va = e.par;       
  function add(d, k, t) { P.push("[" + d + " | " + k + "] " + t) }
  function fin(d, k, t) { Z.push("[" + d + " | " + k + "] " + t) }
  function val(x) { return x.o / x.p }
   
  function rival() { var D = c.D || "", q = null;
    D.replace(/\[([^|\]]+) \| ([^\]]+)\]([^\n]*)/g, function (_, d, k, t) {
      if (J ? /superado jugando/.test(k) : /superado en tareas/.test(k)) q = d;
      else if (!q && /^Nivel /.test(d) && (J ? /jug|jueg/.test(k) : /tareas/.test(k))) q = d.slice(6);
      else if (!q && /a la par/.test(k) && /tanto jugando como en tareas/.test(t)) q = d });
    var n = q && new RegExp("(?:Ryzen \\d |Core Ultra \\d |Core )" + q.replace(/[^\w-]/g, "")).exec(D); return n ? n[0] : "" }
  var R = rival();

   
  if (J) { var F = e.fps;
    add("" + F.n + " FPS", "en " + F.res, (F.res != "1080p" ? (F.n >= 50 ? "Para jugar en " : "Qué esperar en ") + F.res : F.n >= 60 ? "Para jugar con fluidez en 1080p" : "Para entrar a los juegos actuales en 1080p") +
      ": con una " + F.card + " estimamos unos " + F.n + " FPS de promedio en juegos exigentes y calidad ultra" +
      (F.res != "1080p" && F.hd ? ". Con esa misma tarjeta en 1080p rondaría los " + F.hd + "." : F.n >= 60 ? ", por encima de los 60 que hacen que el movimiento se vea suave." : ", una buena base para juegos de historia y aventura.")) }
  else if (T) m >= 60000 ? add("Trabajo", "de máxima exigencia", "Para quien no quiere esperar a su PC: compilar, procesar hojas de cálculo enormes y exportar mientras sigues trabajando en otra cosa.") :
    m >= 45000 ? add("Trabajo", "exigente", "Para quien vive de su PC: hojas de cálculo grandes, programación y muchos programas abiertos a la vez, con esperas más cortas que en un equipo de oficina común.") :
    gb >= 16 ? add("Oficina", "y multitarea", "Para el trabajo diario con muchas cosas abiertas: Office, decenas de pestañas, videollamada y el programa de tu negocio al mismo tiempo.") :
    m >= 25000 ? add("Oficina", "con más respuesta", "Para trabajar y estudiar con rapidez: abrir programas, recalcular hojas de Excel y pasar de una tarea a otra con menos espera.") :
    add("Oficina", "y estudio", "Para la casa o la oficina: Office, internet, clases en línea, videollamadas y películas, con una respuesta ágil en el uso diario.");
  else if (A && x3(e) && !x3(A)) add("Crear", "y jugar", "Para quien edita de día y juega de noche: video en 4K y diseños con muchas capas, con un procesador que además destaca en los juegos.");
  else gb >= 32 ? (m >= 45000 ? add("Video 4K", "y render 3D", "Para trabajo profesional: edición de video en 4K, render 3D y proyectos grandes, con esperas más cortas al exportar.") :
      m >= 28000 ? add("Video 4K", "y diseño", "Para crear en serio: edición de video en 4K, fotografía en alta resolución y diseños con muchas capas.") :
      add("Foto y video", "a la vez", "Para crear contenido: Photoshop, Lightroom y edición de video, con soltura para pasar de un programa a otro.")) :
    gb >= 16 ? add("Foto y video", "en 1080p", "Para crear contenido: retoque en Photoshop, ilustración y edición de video en 1080p para redes, clases o clientes.") :
    add("Diseño", "y fotos", "Para diseñar: logotipos, carteles, publicaciones para redes y retoque de fotos en programas como Photoshop.");

   
  if (gana(val)) J ? add("N.º 1", "en FPS por dólar", "Lo que mejor aprovecha tu dinero: por nuestros cálculos, de todos los kits para jugar que proponemos, esta combinación es la que más FPS da por cada dólar.") :
    add("N.º 1", "en rendimiento por dólar", "Lo que mejor aprovecha tu dinero: por nuestros cálculos, de todos los kits para " + (T ? "trabajo" : "diseño") + " que proponemos, esta combinación es la que más rinde por cada dólar.");
   

   
  if (A) { var gl = Math.round((e.o / A.o - 1) * 100);       
    if (!J && gl >= 8) add(gl >= 100 ? "El doble" : gl + " % más", "de rendimiento", "Donde se nota el precio: por nuestros cálculos, en " + (T ? "trabajo" : "edición") + " esta combinación rinde " + (gl >= 100 ? "más o menos el doble" : "cerca de un " + gl + " % más") + " que una con " + A.cpu.Modelo + " y " + N(A.ram.Capacidad) + " GB de memoria.");
    var k = J ? ju : mu, pc = Math.round((k(e) / k(A) - 1) * 100), am = A.cpu.Modelo, a3 = A && x3(A), an = N(A.cpu["Núcleos"]), ag = N(A.ram.Capacidad), ap = "cerca de un " + pc + " % más";
    if (am != M && pc > 0) {
      if (J && x3(e) && !a3) add("Caché 3D", "el salto al jugar", "Tu dinero va a los FPS: el " + M + " guarda mucha más información del juego junto a sus núcleos, y en juegos rinde cerca de un " + pc + " % más que un " + am + ".");
      else if (!J && !T && x3(e) && !a3) add("" + Math.round((ju(e) / ju(A) - 1) * 100) + " % más", "en juegos", "Dos usos en una PC: en edición va a la par de un " + am + " y jugando lo supera con claridad, gracias a la gran memoria caché del " + M + ".");
      else if (J && nu > an) add(nu + " núcleos", "para jugar y más", "Más margen: suma " + (nu - an) + " núcleos frente al " + am + ", que se agradecen al transmitir, grabar o tener otros programas abiertos mientras juegas.");
      else if (pc >= 3 && pc < 10) J ? add(M.replace(/^Ryzen \d /, ""), "un paso más al jugar", "Un paso más en procesador: en juegos, el " + M + " rinde algo más que un " + am + ", y se nota sobre todo cuando buscas muchos FPS o cambias a una gráfica más potente.") :
        add(M.replace(/^Ryzen \d /, ""), "un paso más ágil", "Un paso más en procesador: el " + M + " rinde algo más que un " + am + " en tareas pesadas" + (ju(e) > ju(A) * 1.03 ? ", y también responde mejor en lo que depende de un solo núcleo." : "."));
      else if (J && pc >= 10) add("" + pc + " % más", "al jugar", "Un escalón por encima: en juegos, el " + M + " rinde " + ap + " que un " + am + ", y eso ayuda a que tu PC siga al día más tiempo.");
      else if (!J && nu > an) add(nu + " núcleos", "para repartir tareas", "Más manos a la vez: el " + M + " reparte el trabajo entre " + nu + " núcleos, útil cuando tienes varios programas trabajando al mismo tiempo.") }
    if (gb > ag) gb >= 32 ? add("32 GB", J ? "para no cerrar nada" : "donde más se nota", J ? "Más que jugar: con esa memoria el conjunto da para grabar la partida y tener el navegador y Discord abiertos a la vez, con menos riesgo de tirones." :
        "Presupuesto bien puesto: aquí el dinero va a la memoria, que es lo que más se agradece al abrir archivos grandes y varios programas a la vez.") :
      add("16 GB", dos ? "en dos módulos" : "de memoria", J ? "El punto justo para jugar: es la cantidad con la que los juegos actuales van cómodos, y en dos módulos ayuda a que los FPS sean más estables." :
        "Espacio para trabajar: tienes más programas, pestañas y archivos abiertos a la vez antes de que la PC empiece a ir más lenta.");
    if (c.Socket != A.cpu.Socket && /AM5|1851/.test(c.Socket) && /AM4/.test(A.cpu.Socket)) add(c.Socket, "y memoria DDR5", "Pensado a futuro: es la plataforma actual de AMD, y deja la puerta abierta a poner un procesador más nuevo más adelante conservando la placa y la memoria.");
    if (f && !A.fan) add("Más fresco", J ? "al jugar" : "al trabajar", "Disipador aparte, ya incluido: con sus " + f["Tubos térmicos"] + " tubos cabe esperar temperaturas más bajas y menos ruido que con uno básico de serie.");
    else if (f && /^2x/.test(f.Ventiladores || "") && !/^2x/.test(A.fan.Ventiladores || "")) add("Más aire", "con 2 ventiladores", "Disipador de doble ventilador: uno empuja y el otro extrae, así que cabe esperar que se mantenga más fresco en partidas largas que con un solo ventilador.");
    if (r.Tipo == A.ram.Tipo && r.Tipo == "DDR5" && gb == ag && N(r["Latencia (CL)"]) < N(A.ram["Latencia (CL)"])) add("CL" + N(r["Latencia (CL)"]), "memoria más ágil", "Detalle de gama alta: su memoria responde antes que una DDR5 común de la misma velocidad (CL" + N(A.ram["Latencia (CL)"]) + "), y eso ayuda a que los FPS bajen menos en los momentos cargados.");
    var wm = wifi && (!wf(A) || N(wifi) > N(wf(A))); if (wm) add(wifi, wf(A) ? "la versión más nueva" : "ya incluido", wf(A) ? "Conexión al día: la placa trae " + wifi + ", más rápido si tu router también lo tiene, y compatible con el que uses hoy." : "Sin gastos extra: la placa trae WiFi, así que te conectas sin cables y sin sumar el precio de un adaptador.") }
  else if (J) add("Más", "para la gráfica", "Presupuesto bien puesto: el kit resuelve la base de tu PC" + (trae ? ", con disipador incluido," : "") + " y te deja más dinero para la tarjeta gráfica, la pieza que más FPS aporta.");

   
  if (J && va && gb >= 16) fin(va, "buena pareja", "Combinación equilibrada: el procesador, la memoria y la placa acompañan bien a una gráfica de esa clase, y el dinero queda bien repartido entre el kit y la tarjeta.");
  if (J && R && !(A && A.cpu.Modelo == M)) fin(R.replace(/ \S+$/, ""), "nivel al jugar", "Pagas por lo que se nota: al jugar, su " + M + " se mueve cerca de un " + R + (/Ryzen 9|i9/.test(R) ? ", de gama más alta y pensado para quien además hace trabajo pesado." : ", de una gama superior."));
  if (T && igpu) fin("Ahorro", "sin tarjeta gráfica", "Solo pagas lo que usas: el procesador ya da imagen" + (trae ? " y trae su disipador, así que no gastas en ninguna de esas dos piezas." : ", así que todo el presupuesto va a lo que acelera tu trabajo y no a una tarjeta gráfica."));
  if (!J && R) fin("Nivel", R, "Para que te hagas una idea: en tareas pesadas, el " + M + " de este equipo se mueve cerca de un " + R + ", según las pruebas publicadas.");
  if (!J && !P.some(function (x) { return x.indexOf("[" + nu + " núcleos |") == 0 })) fin(nu + " núcleos", "y " + gb + " GB", "Bien repartido: por este precio juntas los " + nu + " núcleos del " + M + " con " + (gb >= 16 ? gb + " GB de memoria, " + (T ? "una pareja que responde con varias cosas abiertas." : "la pareja que más ayuda a esperar menos al editar y exportar.") :
    "la memoria que pide este uso, y el dinero va a lo que de verdad aprovechas."));
  if (J && gb < 32 && dos && !(A && gb > N(A.ram.Capacidad))) fin("Más parejo", "con dos módulos", "Menos bajones: sus " + gb + " GB de memoria en dos módulos ayudan al procesador a mantener los FPS más estables que con uno solo de la misma capacidad.");
  if (wifi && !wm) fin(wifi, "ya incluido", "Sin gastos extra: la placa trae WiFi, así que te conectas sin cables y sin sumar el precio de un adaptador.");
  if (f && A && A.fan && !/^2x/.test(f.Ventiladores || "")) fin("Más fresco", J ? "al jugar" : "al trabajar", "Disipador aparte, ya incluido: con sus " + f["Tubos térmicos"] + " tubos cabe esperar temperaturas más bajas y menos ruido que con uno básico de serie.");
  if (!T && !igpu && !(J && va && gb >= 16)) fin(b["Ranura de gráfica"], "para tu gráfica", "Lista para tu tarjeta: el procesador y la placa trabajan en " + b["Ranura de gráfica"] + ", que acompaña bien a las gráficas actuales. Eliges la que mejor vaya con lo que haces y con tu presupuesto.");
  fin("Todo encaja", "sin comprobar nada", "Compra más fácil: las piezas ya están elegidas para funcionar juntas" + (trae ? " y el disipador viene incluido" : "") + ", así te ahorras buscar compatibilidades una por una.");
  P = P.concat(Z).slice(0, 5);
  return P[0] + "\n\n" + P.slice(1).join("\n");
}
if (typeof module != "undefined") module.exports = desc; else window.__kDesc = desc;
