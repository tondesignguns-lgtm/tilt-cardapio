export const categories=[
 {id:'burgers',name:'Hambúrgueres',label:'Burgers',group:'food',intro:'Artesanais. Escolhe o seu e segue o rolê.',icon:'burger'},
 {id:'petiscos',name:'Petiscos',label:'Petiscos',group:'food',intro:'Pra colocar no meio da mesa.',icon:'snack'},
 {id:'fritas',name:'Fritas',label:'Fritas',group:'food',intro:'Uma pausa crocante no rolê.',icon:'fries'},
 {id:'sanduiches',name:'Sanduíches',label:'Sanduíches',group:'food',intro:'Pra matar a fome e voltar pro som.',icon:'sandwich'},
 {id:'caldinhos',name:'Caldinhos',label:'Caldinhos',group:'food',intro:'Uma pausa quentinha.',icon:'soup'},
 {id:'drinks',name:'Drinks',label:'Drinks',group:'drink',intro:'Escolhe o sabor. A gente prepara.',icon:'drink'},
 {id:'cervejas',name:'Cervejas',label:'Cervejas',group:'drink',intro:'As opções em lata da casa.',icon:'beer'},
 {id:'doses',name:'Doses',label:'Doses',group:'drink',intro:'Escolha a sua dose.',icon:'shot'},
 {id:'sem-alcool',name:'Sem álcool',label:'Sem álcool',group:'drink',intro:'Pra acompanhar o que você escolher.',icon:'can'},
];
const p=(id,category,name,price,description='',other={})=>({id,category,name,price,description,...other});
export const menu=[
 p('bacon','burgers','Tilt Bacon',2190,'Hambúrguer artesanal, queijo cheddar, molho Tilt e bacon.',{tag:'A cara da Tilt',featured:true,double:'bacon-duplo'}),
 p('bacon-duplo','burgers','Tilt Bacon Duplo',2990,'A versão dupla do Tilt Bacon.'),
 p('salada','burgers','Tilt Salada com Cream Cheese',2090,'Hambúrguer artesanal, queijo cheddar, alface, tomate e cream cheese.',{double:'salada-duplo'}),
 p('salada-duplo','burgers','Tilt Salada Duplo com Cream Cheese',2890,'A versão dupla do Tilt Salada com Cream Cheese.'),
 p('caramelizado','burgers','Tilt Caramelizado',2390,'',{double:'caramelizado-duplo',ingredientsUnknown:true}),
 p('caramelizado-duplo','burgers','Tilt Caramelizado Duplo',3290,'A versão dupla do Tilt Caramelizado.',{ingredientsUnknown:true}),
 p('empanado','burgers','Tilt Empanado',2590,'Hambúrguer artesanal, molho Tilt, queijo empanado crispy, alface e tomate.',{tag:'Queijo crispy'}),
 p('coalho','petiscos','Queijo coalho',800),
 p('coalho-mel','petiscos','Queijo coalho com mel',1000,'',{tag:'Salgado + doce'}),
 p('espeto-linguica','petiscos','Linguiça artesanal',null,'',{hidePrice:true}),
 p('espeto-charque','petiscos','Espetinho de charque com provolone',null,'',{hidePrice:true}),
 p('espeto-bode','petiscos','Espetinho de bode com provolone',1890,'Bode recheado com queijo provolone.',{confirm:true}),
 p('torresmo','petiscos','Torresmo',2590,'Torresmo crocante servido com geleia de pimenta, vinagrete e farofa crocante.',{tag:'Pra acompanhar o rolê'}),
 p('batata','fritas','Batata frita',1690),
 p('batata-calabresa','fritas','Batata frita com calabresa acebolada',2890,'',{tag:'Pra colocar na mesa'}),
 p('pao-bacon','sanduiches','Pão com bacon',1490,'Pão, creme Tilt, queijo e bacon.'),
 p('coracao','sanduiches','Sanduíche de coração de galinha',2390,'Coração de galinha ao molho escuro.'),
 p('caldo-macaxeira','caldinhos','Macaxeira com charque',1090),
 p('caldo-feijao','caldinhos','Feijão',1090),
 p('caipirinha','drinks','Caipirinha',1190,'',{alcohol:true}),
 p('caipiroska','drinks','Caipiroska',1190,'',{alcohol:true}),
 p('caipifruta','drinks','Caipifruta',1290,'Morango ou maracujá. Vodca ou cachaça.',{fruitChoice:true,alcohol:true}),
 p('caipifruta-leite','drinks','Caipifruta com leite condensado',1590,'Morango ou maracujá. Vodca ou cachaça.',{fruitChoice:true,alcohol:true}),
 p('heineken','cervejas','Heineken',1000,'Lata.',{alcohol:true}),
 p('budweiser','cervejas','Budweiser',800,'Lata.',{alcohol:true}),
 p('black-white','doses','Black & White',990,'Dose.',{alcohol:true}),
 p('red-label','doses','Red Label',1090,'Dose.',{alcohol:true}),
 p('cachaca','doses','Cachaça artesanal',500,'Dose.',{alcohol:true}),
 p('gordons','doses','Gin Gordon’s',1200,'Dose.',{alcohol:true}),
 p('tanqueray','doses','Gin Tanqueray',1800,'Dose.',{alcohol:true}),
 p('montilla','doses','Montilla',700,'Dose.',{alcohol:true}),
 p('martini','doses','Martini',800,'Dose.',{alcohol:true}),
 p('vodca','doses','Vodca',700,'Dose.',{alcohol:true}),
 p('refri','sem-alcool','Refrigerante',890,'Lata. Consulte os sabores disponíveis.'),
];
export const extras=[{id:'carne',name:'Carne em dobro',price:600},{id:'combo',name:'Batata frita + refrigerante',price:1490}];
export const money=n=>(n/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function findItems(query='',category='all') {const words=normalize(query).trim().split(/\s+/).filter(Boolean);return menu.filter(p=>(category==='all'||p.category===category)&&words.every(w=>normalize(p.name+' '+p.description+' '+categories.find(c=>c.id===p.category).name).includes(w)));}
export const byId=id=>menu.find(p=>p.id===id);
