// While whatsapp is empty the form prepares the text and does NOT send it.
const CONFIG={whatsapp:''};
// vano: [x0,y0,x1,y1] opening that shows the next room (0–1 of the photo)
const SALAS=[
{id:'puerta',plano:1,vano:[.3917,.2,.6083,.8406],hojas:[[.3917,.2,.5,.8406],[.5,.2,.6083,.8406]]},
{id:'mesa',vano:[.4423,.352,.5577,.664],corto:'The circle',t:'Founders, investors and athletes at one table.',p:'We are keeping membership under 300, so you will know the people in the room.'},
{id:'agua',foco:0.4,vano:[.4505,.3399,.5495,.6799],corto:'Recovery',t:'Recovery, planned as carefully as training.',p:'Heat, cold and sleep, set from your own data and kept up wherever you travel.'},
{id:'salud',foco:0.72,vano:[.4431,.3108,.5573,.6938],corto:'The physician',t:'One physician who knows your whole history.',p:'It starts with a full assessment. Your results stay in one private record, reviewed with you through the year.'},
{id:'taller',foco:0.31,vano:[.4427,.2983,.5573,.7103],corto:'Performance',t:'Train for something worth the flight.',p:'Choose a marathon, a triathlon or a mountain. Your coach builds the year around it.'},
{id:'terraza',vano:[.3058,.334,.6942,.6839],corto:'The houses',t:'Private houses and yachts, opened for members.',p:'Each stay is staffed with a chef, a trainer and a concierge who already knows how you live.'},
{id:'arco',una:1,foco:.64,som:.8,tope:.33,empuje:.16,corto:'Los Cabos',t:'The first gathering: Los Cabos, April 2027.',p:'Four private houses, one yacht and a race weekend where the desert meets the Pacific.'}];
const ABRE=[['Your health record','A yearly assessment, and a private record your physician follows between visits.'],['Your coach','Training, nutrition and sleep, built around the goal you choose.'],['The houses','Priority on every house, yacht and race weekend. Stays are billed separately.'],['The circle','Introductions and private dinners in the cities you pass through.'],['Your concierge','One person for flights, luggage, tables and every change of plan.']];
const ANO=[{id:'cabo',m:'April',l:'Los Cabos',p:'Dawn swims, race weekend, then a day at sea to recover.'},{id:'alpes',m:'July',l:'The Alps',p:'A week on the great climbs, timed to L’Étape du Tour.'},{id:'chicago',m:'October',l:'Chicago',p:'Marathon weekend, with your coach at the start and dinner at the finish.'},{id:'caribe',m:'December',l:'The Caribbean',p:'A week under sail to rest, look back at your results and set the next goal.'}];
