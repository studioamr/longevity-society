// Mientras whatsapp esté vacío, el formulario prepara el texto y NO lo envía.
const CONFIG={whatsapp:''};
// vano: [x0,y0,x1,y1] del hueco por donde se ve la sala siguiente (0–1 de la foto)
const SALAS=[
{id:'puerta',plano:1,vano:[.3917,.2,.6083,.8406],hojas:[[.3917,.2,.5,.8406],[.5,.2,.6083,.8406]]},
{id:'mesa',vano:[.4423,.352,.5577,.664],corto:'La mesa',t:'Siéntate con gente que también tiene planes para los ochenta.',p:'Una cena al mes en tu ciudad, con miembros de treinta a ochenta años.'},
{id:'agua',foco:0.4,vano:[.4505,.3399,.5495,.6799],corto:'El agua',t:'Descansar se vuelve parte de la semana.',p:'Calor, frío y sueño, con un plan hecho para tu cuerpo y tu agenda.'},
{id:'salud',foco:0.72,vano:[.4431,.3108,.5573,.6938],corto:'El médico',t:'Un médico que te conoce desde hace años.',p:'Toda tu historia en un lugar, y alguien que la lee completa antes de verte.'},
{id:'taller',foco:0.31,vano:[.4427,.2983,.5573,.7103],corto:'El cuerpo',t:'Siempre hay algo para lo que prepararse.',p:'Una carrera, una travesía, una montaña. Tú eliges; el club pone entrenador y equipo.'},
{id:'terraza',vano:[.3058,.334,.6942,.6839],corto:'El fuego',t:'Y con quién contarlo después.',p:'La casa no tiene dirección. Aparece donde estén sus miembros.'},
{id:'arco',una:1,foco:.64,som:.8,tope:.33,empuje:.16,corto:'El mundo',t:'Primera salida: Los Cabos, abril de 2027.',p:'Cuatro casas, un yate y una carrera que algunos corren y todos celebran.'}];
const ABRE=[['La mesa','Cenas pequeñas y presentaciones a otros miembros, estés donde estés.'],['El médico','Una evaluación al año y seguimiento entre visitas.'],['El entrenador','Un plan para lo que quieras lograr esta temporada.'],['Las salidas','Lugar preferente en los viajes del club. Se pagan aparte.'],['El concierge','Una persona que resuelve maletas, coches, mesas y horarios.']];
const ANO=[{id:'cabo',m:'Abril',l:'Los Cabos',p:'Nado al amanecer, el 70.3 del domingo 11 y un día en el mar para recuperarse.'},{id:'alpes',m:'Julio',l:'Los Alpes',p:'Una semana en bicicleta alrededor de L’Étape du Tour, a tu ritmo.'},{id:'chicago',m:'Octubre',l:'Chicago',p:'El maratón del día 10, arquitectura y una cena larga al terminar.'},{id:'caribe',m:'Diciembre',l:'El Caribe',p:'Cerrar el año en un velero, dormir bien y planear el siguiente.'}];
