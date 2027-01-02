'use strict';{
const WHATSAPP='351961434567';
const $=i=>document.getElementById(i),ab=e=>{for(let x=e.closest('details');x;x=x.parentElement.closest('details'))x.open=true;return e},vai=i=>ab($(i)).scrollIntoView(),d='var(--deep)',r='#8a2a5b',g='#c793a8';
// Catálogo: [secção, descrição, ícone, [texto do botão de ajuda, mensagem], [[grupo, [[produto, 'cor|cor']]]]]
const K=[
['Cuidados de rosto','Limpeza, hidratação e tratamento para o dia a dia.',`<rect x="10" y="24" width="36" height="24" rx="6" fill="${r}"/><rect x="8" y="12" width="40" height="14" rx="4" fill="${g}"/>`,['Ajuda a escolher para a minha pele','Preciso de ajuda para escolher os cuidados de rosto certos para a minha pele.'],[
['Limpeza',[['Leite de Limpeza 4 em 1 TimeWise','Normal/Seca|Mista/Oleosa'],['Espuma de Limpeza TimeWise Repair Volu-Firm'],['Gel de Limpeza Hidratante, pele normal/seca'],['Gel de Limpeza Matificante, pele mista/oleosa'],['Gel de Limpeza Clear Proof'],['Bálsamo de Limpeza MK K-Beauty'],['Água Micelar'],['Esfoliante Mary Kay Skin Care'],['Tónico de Equilíbrio Mary Kay Skin Care']]],
['Hidratação, dia e noite',[['Hidratante Antioxidante TimeWise','Normal/Seca|Mista/Oleosa'],['Loção de Dia TimeWise FPS 30'],['Loção de Noite TimeWise'],['Creme de Dia TimeWise Repair Volu-Firm FPS 30'],['Cuidado de Noite TimeWise Repair Volu-Firm'],['Creme Hidratante Skin Care, pele normal/seca'],['Creme Hidratante Matificante, pele mista/oleosa'],['Creme Extra Hidratante, pele seca'],['Gel Hidratante Sem Óleo, pele mista/oleosa'],['Creme Noite Extra Emoliente, pele muito seca'],['Hidratante Isento de Óleo Clear Proof'],['Restaurador de Barreira 1:1:3 Clinical Solutions'],['Óleo Nutritivo']]],
['Séruns e boosters',[['Sérum Renovador C + E TimeWise'],['Sérum Refirmante TimeWise Repair Volu-Firm'],['Booster Ferúlico + Niacinamida Iluminador'],['Booster C + Resveratrol'],['Booster PHA + AHA Renovador'],['Booster AH + Ceramida Hidratante'],['Retinol 0.3 Clinical Solutions'],['Limitador de Rugas de Expressão Clinical Solutions']]],
['Máscaras e tratamentos',[['Micro Dermoabrasivo Refinar'],['Micro Dermoabrasivo Redutor de Poros'],['Máscara de Carvão Limpeza Profunda'],['Máscara Hidratante'],['Máscara Lifting Bio-Cellulose TimeWise Repair'],['Peeling Facial Revealing Radiance TimeWise Repair'],['Creme de Preenchimento Profundo Volu-Fill'],['Patch Facial com Gel de Caracol MK K-Beauty'],['Spot Solution Clear Proof'],['Escova de Limpeza Skinvigorate Duo']]],
['Contorno dos olhos',[['Creme de Olhos TimeWise'],['Creme Renovador de Olhos TimeWise Repair Volu-Firm'],['Bandas em Gel para os Olhos'],['Máscara Suavizante para os Olhos']]],
['Proteção solar',[['Protetor Solar FPS 50+, rosto e corpo'],['Protetor Solar Facial Mineral FPS 30'],['Gel After Sun']]]]],
['Corpo e mãos','Do banho ao creme de mãos.',`<path d="M18 16H38L42 48Q28 54 14 48z" fill="${g}"/><rect x="20" y="6" width="16" height="10" rx="3" fill="${r}"/>`,['Ajuda a escolher para o corpo','Preciso de ajuda para escolher os cuidados de corpo e mãos.'],[
['Corpo',[['Gel de Duche de Karité Satin Body'],['Esfoliante Revigorante de Karité Satin Body'],['Loção Sedosa de Karité Satin Body'],['Loção Tonificadora TimeWise Body Targeted-Action'],['Spray Perfumado Flor de Lótus & Bambu'],['Body Soufflé If You Believe']]],
['Mãos',[['Creme Nutritivo de Karité Satin Hands, sem fragrância']]]]],
['Maquilhagem de rosto','Bases, corretores, pós e blush no teu tom.',`<circle cx="28" cy="28" r="22" fill="${g}"/><circle cx="28" cy="28" r="16" fill="#f6b9a4"/>`,['Ajuda a encontrar o meu tom','Preciso de ajuda para encontrar o meu tom de base e corretor. Posso enviar-te uma fotografia com luz natural.'],[
['Bases e primário',[['Base Mate 3D TimeWise','Light 2|Light 3|Light 4|Light 7|Medium 1|Medium 2|Medium 6|Medium 9|Medium 10|Medium 12|Deep 3|Deep 4|Deep 6|Deep 8|Deep 9|Deep 10|Deep 14|Deep 15|Ivory C 110|Ivory W 130|Beige W 100|Beige C 110|Beige N 190|Bronze W 130|Bronze C 170'],['Base Luminosa 3D TimeWise','Light 2|Light 3|Light 4|Light 7|Medium 1|Medium 2|Medium 6|Medium 9|Medium 10|Medium 12|Ivory C 110|Ivory W 130|Ivory N 140|Beige W 100|Beige C 110|Beige W 180|Beige N 190|Beige C 220'],['CC Cream FPS 15','Muito Claro|Médio a Escuro|Escuro'],['Primário para Base FPS 15']]],
['Corretores',[['Corretor Multi-benefícios','Light 1|Light 2|Light 3|Medium 1|Medium 2|Medium 3|Deep 1|Deep 2|Deep 3'],['Corretor para Olhos','Light Peach|Deep Peach']]],
['Pós',[['Pó Finalizador Sedoso','Medium Ivory|Deep Ivory|Light-to-Medium Beige|Medium Beige|Light-to-Medium Bronze|Deep Bronze'],['Pó Solto Translúcido']]],
['Blush, contorno e iluminador',[['Blush Chromafusion','Rosy Nude|Shy Blush|Rogue Rose|Wineberry'],['Blush em Stick Pink Changing Lives','Spark Change'],['Contour Chromafusion','Latte|Cocoa'],['Iluminador Chromafusion','Glazed|Honey Glow']]]]],
['Lábios','Batons, brilhos e lápis de contorno.',`<path d="M20 28V14L36 6V28z" fill="${r}"/><rect x="16" y="26" width="24" height="26" rx="3" fill="${g}"/>`,['Ajuda a escolher a cor do batom','Preciso de ajuda para escolher a cor de batom que me fica melhor. Posso enviar-te uma fotografia.'],[
['Batons',[['Batom em Gel Semi-Mate','Always Apricot|Mauve Moment|Powerful Pink|Red Stiletto|Trademark Pink'],['Batom em Gel Semi-Brilho','Naturally Buff|Romantic Pink|Raspberry Ice|Tranquil Toffee|Red Smolder|Apple Berry'],['Batom de Hidratação Suprema','Natural|Better Than Bare|Hushed Blush|Casual Rose|Poetic Pink|Mauve Crush|Boho Plum|Black Cherry|Rockstar Red']]],
['Brilhos e bálsamos com cor',[['Brilho de Lábios Unlimited','Nude Blush|Iconic Red|Fancy Coral|Unique Mauve|Sheer Illusion|Pink Fusion|Pink Ballerina'],['Brilho de Lábios Colorido','Berry|Blush'],['Bálsamo Labial Hidratante','Passionfruit Kiss|Raspberry Sorbet|Dulce Latte']]],
['Lábios macios',[['Esfoliante de Lábios Satin Lips'],['Bálsamo de Manteiga de Karité Satin Lips'],['Conjunto Satin Lips Karité']]],
['Lápis de lábios',[['Lápis de Lábios Waterproof','Beige Nude|Rose|Hot Pink|Red|Berry']]]]],
['Olhos','Máscaras de pestanas, sombras e delineadores.',`<path d="M4 28Q28 4 52 28Q28 52 4 28" fill="#fff" stroke="${r}" stroke-width="4"/><circle cx="28" cy="28" r="9" fill="${d}"/>`,['Ajuda a escolher as cores para os olhos','Preciso de ajuda para escolher as cores de maquilhagem que combinam com os meus olhos. Posso enviar-te uma fotografia.'],[
['Máscaras de pestanas',[['Máscara Lash Intensity, preto'],['Máscara Lash Love, preto'],['Máscara Lash Love Fanorama, preto'],['Máscara Lash Love Fanorama Define+Lift'],['Máscara Great Heights'],['Máscara Great Heights Waterproof, preto'],['Máscara Ultimate','Preto|Castanho']]],
['Sombras',[['Sombra de Olhos Chromafusion','Biscotti|Crystalline|Dusty Rose|Espresso|Golden Mauve|Hazelnut|Merlot|Moonstone'],['Sombra Mate em Stick','Celestial Nude|Lunar Rose|Orbit Clay|Moonshadow|Black Obsidian'],['Paleta de Sombras','Outer Glow|Inner Fire']]],
['Delineadores',[['Lápis de Olhos Waterproof','Black|Brown|Blue|Steely'],['Eyeliner Líquido Waterproof, preto']]],
['Sobrancelhas',[['Lápis de Sobrancelhas','Dark Blonde|Brunette|Dark Brunette|Black Brown'],['Volumizing Tint para Sobrancelhas','Blonde|Dark Blonde|Brunette|Dark Brunette'],['Kit para Sobrancelhas, Brunette']]],
['Desmaquilhar',[['Desmaquilhante de Olhos']]]]],
['Fragrâncias','Perfumes para ti ou para oferecer.',`<rect x="10" y="20" width="36" height="30" rx="7" fill="#d99bb0"/><path d="M10 34H46V43Q46 50 39 50H17Q10 50 10 43z" fill="${r}"/><rect x="21" y="6" width="14" height="14" rx="3" fill="${g}"/>`,['Ajuda a escolher o perfume','Preciso de ajuda para escolher um perfume.'],[
['Para mulher',[['Live Fearlessly'],['Love Fearlessly'],['Belara'],['If You Believe'],['Confidently You']]],
['Para homem',[['MK High Intensity'],['MK High Intensity Sport'],['MK High Intensity Ocean'],['Cityscape Homem'],['True Optimism']]]]],
['Homem','Cuidados simples para o rosto e a barba.',`<path d="M12 18Q28 6 44 18V34Q40 50 28 50Q16 50 12 34z" fill="${g}"/><path d="M12 30Q28 40 44 30V36Q40 50 28 50Q16 50 12 36z" fill="${d}"/>`,['Ajuda a escolher para homem','Preciso de ajuda para escolher os cuidados de homem.'],[
['MKMen',[['Leite de Limpeza MKMen'],['Esfoliante Facial MKMen'],['Creme de Barbear Hidratante MKMen'],['Hidratante Ultimate MKMen']]]]],
['Conjuntos e presentes','Rotinas completas, para ti ou para oferecer.',`<rect x="8" y="22" width="40" height="28" rx="3" fill="${r}"/><path d="M24 22H32V50H24zM6 16H50V24H6z" fill="${g}"/><path d="M28 16Q10 12 16 5Q24 2 28 16Q32 2 40 5Q46 12 28 16" fill="${r}"/>`,['Ajuda a escolher o presente','Preciso de ajuda para escolher um presente.'],[
['Conjuntos',[['Conjunto Milagroso TimeWise','Normal/Seca|Mista/Oleosa'],['Conjunto Milagroso TimeWise + Base','Normal/Seca|Mista/Oleosa'],['Conjunto TimeWise Repair Volu-Firm'],['Conjunto Mary Kay Skin Care','Hidratante, normal/seca|Matificante, mista/oleosa'],['Conjunto Brilho Perfeito'],['Conjunto Micro Dermoabrasivo Extra'],['Conjunto Sistema Clear Proof'],['Conjunto Satin Hands, chá branco e citrinos'],['Conjunto de Corpo Satin Body'],['Conjunto MK Men']]]]],
['Pincéis e acessórios','As ferramentas para aplicar bem.',`<rect x="24" y="24" width="8" height="28" rx="4" fill="${r}"/><path d="M20 24Q16 8 28 4Q40 8 36 24z" fill="${g}"/>`,['Ajuda a escolher os acessórios','Preciso de ajuda para escolher pincéis e acessórios.'],[
['Pincéis',[['Pincel para Base Líquida'],['Pincel para Pós'],['Pincel para Blush'],['Pincel Compacto para Blush'],['Pincel para Sombras de Olhos'],['Pincel para Olhos Esfumados'],['Pincel para Sobrancelhas'],['Coleção de Pincéis, com bolsa']]],
['Esponjas e estojos',[['Esponja para o Rosto'],['Aplicador de Silicone'],['Perfect Palette, estojo'],['Petite Palette, estojo'],['Bolsa Roller Bag, vazia']]]]]];
// Fora de venda no site oficial: ficam escondidos, sem apagar nada. Escreve 'Produto' ou 'Produto|cor', com o nome igual ao de K. Para voltar a mostrar, tira da lista.
const FORA=new Set(['CC Cream FPS 15']),CO={};
// Produtos que a Locadia pediu para manter visíveis, mesmo que o site oficial diga que não estão disponíveis ou que estejam em FORA. Só ela decide quando saem.
const CASA=new Set(['Conjunto TimeWise Repair Volu-Firm','Kit para Sobrancelhas, Brunette','Máscara Lash Love, preto','Pincel Compacto para Blush']);
K.forEach(k=>{k[4].forEach(z=>{z[1]=z[1].filter(p=>{if(FORA.has(p[0])&&!CASA.has(p[0]))return false;if(!p[1])return true;const c=CO[p[0]]=p[1].split('|');p[1]=c.filter(y=>!FORA.has(p[0]+'|'+y)).join('|');return!!p[1]})});k[4]=k[4].filter(z=>z[1].length)});for(let i=K.length;i--;)if(!K[i][4].length)K.splice(i,1);
// O que é cada produto, em poucas palavras, a partir das páginas oficiais. Aparece na lista e na vista ampliada.
const DS={"Máscara Lash Love, preto": "Define, separa e dá volume, com acabamento natural. Resistente à água.",
"Kit para Sobrancelhas, Brunette": "Cera, pó, iluminador e pincéis num só estojo. Edição limitada.",
"Pincel Compacto para Blush": "Pincel angular para blush, contorno e iluminador. Cabe na Perfect Palette.",
"Base Mate 3D TimeWise": "Acabamento mate, que controla o brilho. Cobertura média a total.",
"Base Luminosa 3D TimeWise": "Acabamento luminoso e hidratante. Cobertura média a total.",
"Primário para Base FPS 15": "Antes da base: alisa a pele e faz a maquilhagem durar mais. Não substitui o protetor solar.",
"Corretor Multi-benefícios": "Disfarça manchas, vermelhidão e imperfeições. Cobertura total.",
"Corretor para Olhos": "Neutraliza as olheiras azuladas ou arroxeadas. Aplica-se antes do corretor.",
"Pó Finalizador Sedoso": "Fixa a maquilhagem e tira o brilho. Acabamento mate.",
"Pó Solto Translúcido": "Fixa a base sem mudar a cor. Para todos os tons de pele.",
"Blush Chromafusion": "Pó leve e fácil de espalhar.",
"Blush em Stick Pink Changing Lives": "Blush cremoso. Espalha-se com os dedos ou com um pincel.",
"Contour Chromafusion": "Cria sombra e define o rosto.",
"Iluminador Chromafusion": "Dá luz ao topo das maçãs do rosto.",
"Batom em Gel Semi-Mate": "Cor intensa, quase sem brilho, com óleo de girassol e jojoba.",
"Batom em Gel Semi-Brilho": "Cor intensa com um brilho suave, com óleo de girassol e jojoba.",
"Batom de Hidratação Suprema": "Acabamento brilhante e muita hidratação.",
"Brilho de Lábios Unlimited": "Brilho hidratante, com vitaminas C e E.",
"Brilho de Lábios Colorido": "Óleo com cor suave. Dá brilho e não cola.",
"Bálsamo Labial Hidratante": "Cremoso, com cor transparente que podes intensificar.",
"Esfoliante de Lábios Satin Lips": "Passo 1: retira as peles secas, com cristais de açúcar.",
"Bálsamo de Manteiga de Karité Satin Lips": "Passo 2: hidrata e amacia os lábios.",
"Conjunto Satin Lips Karité": "Os dois passos juntos: esfoliante e bálsamo.",
"Lápis de Lábios Waterproof": "À prova de água. Contorna, preenche e ajuda o batom a durar.",
"Máscara Lash Intensity, preto": "Volume e comprimento.",
"Máscara Lash Love Fanorama, preto": "Levanta e separa as pestanas, em leque. Resistente à água.",
"Máscara Lash Love Fanorama Define+Lift": "Curva, levanta e define, sem grumos.",
"Máscara Great Heights": "Alonga as pestanas, até as mais pequenas.",
"Máscara Great Heights Waterproof, preto": "A versão à prova de água.",
"Máscara Ultimate": "Muito volume, para um olhar marcado.",
"Sombra de Olhos Chromafusion": "Pó sedoso, de longa duração. Uma cor de cada vez.",
"Sombra Mate em Stick": "Cremosa e mate. Aplica-se na pálpebra e esfuma-se com o dedo.",
"Paleta de Sombras": "Edição limitada, enquanto houver stock.",
"Lápis de Olhos Waterproof": "Lápis à prova de água, para contornar os olhos.",
"Eyeliner Líquido Waterproof, preto": "Ponta fina, para traços finos ou largos. Resiste a lágrimas e suor.",
"Lápis de Sobrancelhas": "Ponta fina, para desenhar traços que parecem pelos.",
"Volumizing Tint para Sobrancelhas": "Gel com cor e microfibras: preenche e define.",
"Desmaquilhante de Olhos": "Tira até a maquilhagem à prova de água. Agita antes de usar.",
"Máscara Suavizante para os Olhos": "Gel que refresca o olhar cansado e disfarça o inchaço.",
"Coleção de Pincéis, com bolsa": "Cinco pincéis: blush, pó, sombra, dobra do olho e sobrancelhas.",
"Live Fearlessly": "Intenso e quente: gengibre, rosa negra e feijão tonka. 50 ml.",
"Love Fearlessly": "Floral e sofisticado: bergamota, jasmim, peónia e patchouli. 50 ml.",
"Belara": "Floral e cremoso: lírio, flor de lótus, tuberosa e sândalo. 50 ml.",
"If You Believe": "Floral fresco: lima, maçã, morango e madeira de cedro. 60 ml.",
"Confidently You": "Frutado e doce: pera, jasmim, rosa e baunilha. 50 ml.",
"MK High Intensity": "Quente: café, chá preto e âmbar. 73 ml.",
"MK High Intensity Sport": "Fresco: bergamota, menta, cardamomo e âmbar. 73 ml.",
"MK High Intensity Ocean": "Marinho: brisa do mar, tangerina verde e gengibre. 73 ml.",
"Cityscape Homem": "Elegante: lavanda, pimenta, cedro e vetiver. 59 ml.",
"True Optimism": "Luminoso: citrinos, frutas doces, cipreste e vetiver."
};
const AJ='Ajuda-me a escolher',Q=new Map,W=K.flatMap((k,i)=>k[4].flatMap(z=>z[1].map(p=>({i,n:p[0],c:p[1]?p[1].split('|'):0})))),nd=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
// Preços de venda ao público recomendados, copiados do site oficial da Mary Kay Portugal na data PD. 'Produto' ou, se uma cor custar diferente, 'Produto|cor'.
// PROMO: só promoções mostradas no site oficial. 'Produto' ou 'Produto|cor': preço anterior (o preço atual fica em PR). Sem promoções, fica vazio.
const PD='02/01/2027',PROMO={},PR={
'Hidratante Antioxidante TimeWise':47.99,
'Creme de Olhos TimeWise':45.99,
'Gel de Limpeza Matificante, pele mista/oleosa':25.45,
'Tónico de Equilíbrio Mary Kay Skin Care':25.45,
'Creme Hidratante Skin Care, pele normal/seca':26.45,
'Creme Hidratante Matificante, pele mista/oleosa':26.45,
'Conjunto Milagroso TimeWise + Base':228.99,
'Conjunto Mary Kay Skin Care':93.99,
'Conjunto TimeWise Repair Volu-Firm':271.99,
'Leite de Limpeza 4 em 1 TimeWise':35.99,
'Espuma de Limpeza TimeWise Repair Volu-Firm':41.95,
'Gel de Limpeza Hidratante, pele normal/seca':25.45,
'Gel de Limpeza Clear Proof':23.45,
'Bálsamo de Limpeza MK K-Beauty':29.99,
'Água Micelar':26.45,
'Esfoliante Mary Kay Skin Care':25.45,
'Loção de Dia TimeWise FPS 30':47.99,
'Loção de Noite TimeWise':47.99,
'Creme de Dia TimeWise Repair Volu-Firm FPS 30':60.95,
'Cuidado de Noite TimeWise Repair Volu-Firm':60.95,
'Creme Extra Hidratante, pele seca':43.49,
'Gel Hidratante Sem Óleo, pele mista/oleosa':43.49,
'Creme Noite Extra Emoliente, pele muito seca':22.2,
'Hidratante Isento de Óleo Clear Proof':26.45,
'Restaurador de Barreira 1:1:3 Clinical Solutions':53.9,
'Óleo Nutritivo':50.2,
'Sérum Renovador C + E TimeWise':69.2,
'Sérum Refirmante TimeWise Repair Volu-Firm':81.45,
'Booster Ferúlico + Niacinamida Iluminador':42.2,
'Booster C + Resveratrol':42.2,
'Booster PHA + AHA Renovador':42.2,
'Booster AH + Ceramida Hidratante':42.2,
'Retinol 0.3 Clinical Solutions':89.9,
'Limitador de Rugas de Expressão Clinical Solutions':63.95,
'Micro Dermoabrasivo Refinar':42.55,
'Micro Dermoabrasivo Redutor de Poros':42.55,
'Máscara de Carvão Limpeza Profunda':29.45,
'Máscara Hidratante':31.9,
'Máscara Lifting Bio-Cellulose TimeWise Repair':94.99,
'Peeling Facial Revealing Radiance TimeWise Repair':77.45,
'Creme de Preenchimento Profundo Volu-Fill':56.7,
'Patch Facial com Gel de Caracol MK K-Beauty':35.99,
'Spot Solution Clear Proof':21.45,
'Escova de Limpeza Skinvigorate Duo':99.99,
'Creme Renovador de Olhos TimeWise Repair Volu-Firm':48.95,
'Bandas em Gel para os Olhos':53.4,
'Máscara Suavizante para os Olhos':28.45,
'Protetor Solar FPS 50+, rosto e corpo':33.99,
'Protetor Solar Facial Mineral FPS 30':30.4,
'Gel After Sun':24.99,
'Gel de Duche de Karité Satin Body':23.2,
'Esfoliante Revigorante de Karité Satin Body':23.2,
'Loção Sedosa de Karité Satin Body':23.2,
'Loção Tonificadora TimeWise Body Targeted-Action':41.2,
'Spray Perfumado Flor de Lótus & Bambu':27.2,
'Body Soufflé If You Believe':39,
'Creme Nutritivo de Karité Satin Hands, sem fragrância':16.45,
'Base Mate 3D TimeWise':33,
'Base Luminosa 3D TimeWise':33,
'Primário para Base FPS 15':28.99,
'Corretor Multi-benefícios':23.45,
'Corretor para Olhos':23.45,
'Pó Finalizador Sedoso':24.45,
'Pó Solto Translúcido':22.9,
'Blush Chromafusion':14.99,
'Blush em Stick Pink Changing Lives':21.9,
'Contour Chromafusion':14.99,
'Iluminador Chromafusion':14.99,
'Batom em Gel Semi-Mate':21.9,
'Batom em Gel Semi-Brilho':21.9,
'Batom de Hidratação Suprema':22.9,
'Brilho de Lábios Unlimited':18.9,
'Brilho de Lábios Colorido':22.99,
'Bálsamo Labial Hidratante':24,
'Bálsamo de Manteiga de Karité Satin Lips':18.2,
'Lápis de Lábios Waterproof':17.4,
'Esfoliante de Lábios Satin Lips':20.6,
'Conjunto Satin Lips Karité':34.99,
'Máscara Lash Intensity, preto':26.45,
'Máscara Lash Love, preto':22.9,
'Máscara Lash Love Fanorama, preto':23.95,
'Máscara Lash Love Fanorama Define+Lift':23.95,
'Máscara Great Heights':23.95,
'Máscara Great Heights Waterproof, preto':23.9,
'Máscara Ultimate':22.9,
'Sombra de Olhos Chromafusion':10.7,
'Sombra Mate em Stick':21.9,
'Paleta de Sombras':49,
'Lápis de Olhos Waterproof':17.4,
'Eyeliner Líquido Waterproof, preto':22.7,
'Lápis de Sobrancelhas':17.2,
'Volumizing Tint para Sobrancelhas':17.45,
'Desmaquilhante de Olhos':26.45,
'Live Fearlessly':59.95,
'Love Fearlessly':59.95,
'Belara':43.45,
'If You Believe':53.95,
'Confidently You':60.4,
'MK High Intensity':48.95,
'MK High Intensity Sport':48.95,
'MK High Intensity Ocean':48.95,
'Cityscape Homem':62.45,
'True Optimism':63,
'Leite de Limpeza MKMen':25.2,
'Esfoliante Facial MKMen':31.9,
'Creme de Barbear Hidratante MKMen':29.9,
'Hidratante Ultimate MKMen':38.2,
'Conjunto Milagroso TimeWise':204.99,
'Conjunto Brilho Perfeito':111.4,
'Conjunto Micro Dermoabrasivo Extra':78.99,
'Conjunto Sistema Clear Proof':89.99,
'Conjunto Satin Hands, chá branco e citrinos':55.99,
'Conjunto de Corpo Satin Body':62.99,
'Conjunto MK Men':86.99,
'Pincel para Base Líquida':17.99,
'Pincel para Pós':21.99,
'Pincel para Blush':16.99,
'Pincel Compacto para Blush':4.19,
'Kit para Sobrancelhas, Brunette':35,
'Pincel para Sombras de Olhos':14.99,
'Pincel para Olhos Esfumados':14.99,
'Pincel para Sobrancelhas':14.99,
'Coleção de Pincéis, com bolsa':69.99,
'Esponja para o Rosto':16.99,
'Aplicador de Silicone':16,
'Perfect Palette, estojo':24.99,
'Petite Palette, estojo':13.7,
'Bolsa Roller Bag, vazia':42.95,
'Base Mate 3D TimeWise|Ivory C 110':28.99,
'Base Mate 3D TimeWise|Ivory W 130':28.99,
'Base Mate 3D TimeWise|Beige W 100':28.99,
'Base Mate 3D TimeWise|Beige C 110':28.99,
'Base Mate 3D TimeWise|Beige N 190':28.99,
'Base Mate 3D TimeWise|Bronze W 130':28.99,
'Base Mate 3D TimeWise|Bronze C 170':28.99,
'Base Luminosa 3D TimeWise|Ivory C 110':28.99,
'Base Luminosa 3D TimeWise|Ivory W 130':28.99,
'Base Luminosa 3D TimeWise|Ivory N 140':28.99,
'Base Luminosa 3D TimeWise|Beige W 100':28.99,
'Base Luminosa 3D TimeWise|Beige C 110':28.99,
'Base Luminosa 3D TimeWise|Beige W 180':28.99,
'Base Luminosa 3D TimeWise|Beige N 190':28.99,
'Base Luminosa 3D TimeWise|Beige C 220':28.99};
const eu=v=>v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+,)/,'.')+'\u00a0€',
// Preço de um produto: [valor, true se for "desde", preço anterior]
pr=(p,c)=>{const u=x=>PR[p.n+'|'+x]??PR[p.n];if(c&&p.c&&p.c.includes(c))return[u(c),false,PROMO[p.n+'|'+c]??PROMO[p.n]];const v=p.c?p.c.map(u).filter(x=>x!=null):[PR[p.n]],m=Math.min(...v);return[v.length&&v[0]!=null?m:undefined,v.some(x=>x!==m),PROMO[p.n]]},
pt=(p,c)=>{const [v,d,a]=pr(p,c);return v==null?'Preço a confirmar':`${d?'desde ':''}${a>v?`<s>${eu(a)}</s> `:''}<b>${eu(v)}</b>${a>v?' <i>Promoção</i>':''}`};
// Fotografias dos produtos: © Mary Kay. Uma por cor, pela ordem de K.
const F={"Gel Hidratante Sem Óleo, pele mista/oleosa":"10000/09060114GB_88_OilFreeHydratingGel_003.png","Conjunto TimeWise Repair Volu-Firm":"10001/Set TimeWise Repair.png","Bolsa Roller Bag, vazia":"10000/99017182 Travel Roll Up Bag Closed.png","Máscara Lash Love, preto":"10000/19269GB_009_LashLove_001.png","Kit para Sobrancelhas, Brunette":"10005/J2010909-UNL-GB-064-LE-Brow-Kit-Brunette-2-Soldier-WT.png","Pincel Compacto para Blush":"10000/714009-UNL-GB-035-PaletteCheekBrush.png","Live Fearlessly":"10000/Live-Fearlessly-EDP-300498.png","Esfoliante de Lábios Satin Lips":"10003/MYSG_10209924.png","Conjunto Satin Lips Karité":"10003/394523-S54-GB-082-516LookBook-SatinLips-cmyk-Hires.png","Coleção de Pincéis, com bolsa":"10000/553109-GB-030-LB-Brush-Collection-Bag-FP.png","Máscara Suavizante para os Olhos":"10001/395737-S54-US-A-2813-INDULGE-EYE-GEL-cmyk-Hi-Res.png","Hidratante Antioxidante TimeWise":"10004/J2008051-UNL-GB-021-TW-Antioxidant-Moisturizer-WT.png","Creme de Olhos TimeWise":"10000/J2008051-UNL-GB-010-TW-Eye-Cream-WT.png","Gel de Limpeza Matificante, pele mista/oleosa":"10004/J2009225-UNL-GB-090-MaryKay-Mattifying-Cleanser.png","Tónico de Equilíbrio Mary Kay Skin Care":"10004/J2009225-UNL-GB-092-MaryKay-Balancing-Toner.png","Creme Hidratante Skin Care, pele normal/seca":"10000/J2009225-UNL-GB-078-MaryKay-Hydrating-Moisturizer.png","Creme Hidratante Matificante, pele mista/oleosa":"10004/J2009225-UNL-GB-079-MaryKay-Mattifying-Moisturizer.png","Conjunto Milagroso TimeWise + Base":"10000/Conjunto Milagroso Timewise.png","Conjunto Mary Kay Skin Care":["10004/J2006992-UNL-GB-029-MKSC-Hero-Hydrating-Regimen.png","10004/J2006992-UNL-GB-003-MKSC-Hero-Mattifying-Regimen.png"],"Leite de Limpeza 4 em 1 TimeWise":"10004/J2008051-UNL-GB-024-TW-4-1-Cleanser-WT.png","Espuma de Limpeza TimeWise Repair Volu-Firm":"10000/52201-043-FoamingCleanser.png","Gel de Limpeza Hidratante, pele normal/seca":"10004/J2009225-UNL-GB-089-MaryKay-Hydrating-Cleanser.png","Gel de Limpeza Clear Proof":"10000/ClearProof-ClarifyingCleansingGel-Soldier_Z2.png","Bálsamo de Limpeza MK K-Beauty":"10006/J2012936-UNL-GB-018-Melt-In-Cleansing-Balm-Soldier-1-WT.png","Água Micelar":"10001/J2000196-UNL-GB-036-MARY-KAY-MICELLAR-WATER_HiRes.png","Esfoliante Mary Kay Skin Care":"10004/J2009225-UNL-GB-077-MaryKay-Exfoliating-Scrub.png","Loção de Dia TimeWise FPS 30":"10004/J2008051-UNL-US-011-TW-Daytime-Defender-SPF30-WT.png","Loção de Noite TimeWise":"10004/J2008051-UNL-GB-014-TW-Nighttime-Recovery-WT.png","Creme de Dia TimeWise Repair Volu-Firm FPS 30":"10000/739009-UNL-GB-226-TWR-DayCream.png","Cuidado de Noite TimeWise Repair Volu-Firm":"10005/J2012933-UNL-GB-143-TWR-Night-Treatment-Soldier-1-WT.png","Creme Extra Hidratante, pele seca":"10000/09060114GB_87_IntenseMoistCream_002.png","Creme Noite Extra Emoliente, pele muito seca":"10000/09010027GB_01_nightcream.png","Hidratante Isento de Óleo Clear Proof":"10000/ClearProof-OilFreeMoisturizer-Soldier_Z2.png","Restaurador de Barreira 1:1:3 Clinical Solutions":"10005/J2012932-UNL-GB-033-Clinical-Solutions-Barrier-Restore-Soldier1-WT.png","Óleo Nutritivo":"10005/J2010909-UNL-GB-030-Nourishing-Oil-1-Soldier-WT.png","Sérum Renovador C + E TimeWise":"10000/J2000196-UNL-GB-TW-REP-C-E.png","Sérum Refirmante TimeWise Repair Volu-Firm":"10000/714009-UNL-GB-TWR-LiftingSerum-Soldier.png","Booster Ferúlico + Niacinamida Iluminador":"10003/J2003101-UNL-GB-041-CLINICAL-SOLUTIONS-BOOSTER-SOLDIER-BRIGHTENER-WT.png","Booster C + Resveratrol":"10003/J2003101-UNL-GB-051-CLINICAL-SOLUTIONS-BOOSTER-REDUCER-SOLDIER-WT.png","Booster PHA + AHA Renovador":"10003/J2003101-UNL-GB-041-CLINICAL-SOLUTIONS-BOOSTER-SOLDIER-RESURFACER-WT.png","Booster AH + Ceramida Hidratante":"10003/J2003101-UNL-GB-047-CLINICAL-SOLUTIONS-BOOSTER-HYDRATOR-SOLDIER-WT.png","Retinol 0.3 Clinical Solutions":"10005/J2010912-UNL-GB-ClinicalSolutions-Retinol-03-Soldier-Cap-Off-WT.png","Limitador de Rugas de Expressão Clinical Solutions":"10005/J2009402-UNL-GB-057-Clinical-Solutions-Dynamic-Wrinkle-Limiter-1-WT.png","Micro Dermoabrasivo Refinar":"10003/10165922_TimeWise_Microdermabrasion_Refine_RGB_highres.png","Micro Dermoabrasivo Redutor de Poros":"10003/10152829_LOTION-EU PORE MINIMIZER.jpg.png","Máscara de Carvão Limpeza Profunda":"10000/ClearProof-CharcoalMask-Soldier_Z2.png","Máscara Hidratante":"10005/J2012933-UNL-GB-033-Hydrating-Cream-Mask-Soldier-1-WT.png","Máscara Lifting Bio-Cellulose TimeWise Repair":"10000/BiocelluloseMask_Pouch_Z2.png","Peeling Facial Revealing Radiance TimeWise Repair":"10000/300524_001_TWRepair_Facial Peel.png","Creme de Preenchimento Profundo Volu-Fill":"10000/TWRepair_VoluFill_DeepWrinkle.png","Patch Facial com Gel de Caracol MK K-Beauty":"10006/J2012936-UNL-GB-032-Snail-Gel-Face-Patches-Soldier-1-WT.png","Spot Solution Clear Proof":"10000/ClearProof-AcneTreatmentGel-Soldier_Z2.png","Escova de Limpeza Skinvigorate Duo":"10006/J2012935-UNL-GB-135-Skinvigorate-Duo-Facial-Device-Soldier-Front-WT.png","Creme Renovador de Olhos TimeWise Repair Volu-Firm":"10000/52201-041-EyeRenewalCream.png","Bandas em Gel para os Olhos":"10001/915411-UNL-GB-071-HYDROGEL-EYE-PATCH-Hi-Res.png","Protetor Solar FPS 50+, rosto e corpo":"10005/J2010909-UNL-Non-US-265-SPF50-Face-Body-Soldier.png","Protetor Solar Facial Mineral FPS 30":"10004/J2009225-UNL-US-080-MK-Mineral-Facial-Sunscreen-BS-SPF30-tube-WT.png","Gel After Sun":"10005/J2010909-UNL-GB-262-After-Sun-Replenishing-Gel-Soldier.png","Gel de Duche de Karité Satin Body":"10000/531909-UNL-GB-Satin-Body-Soldier-Revitalizing-Shea-WASH.png","Esfoliante Revigorante de Karité Satin Body":"10000/531909-UNL-GB-Satin-Body-Soldier-Revitalizing-Shea-SCRUB.png","Loção Sedosa de Karité Satin Body":"10000/531909-UNL-GB-Satin-Body-Soldier-Revitalizing-Shea-LOTION.png","Loção Tonificadora TimeWise Body Targeted-Action":"10004/J2009225-UNL-GB-094-TW-TATL-WT.png","Spray Perfumado Flor de Lótus & Bambu":"10000/52902_008_LOTUS_BAMBOO_SPRITZ_003.png","Body Soufflé If You Believe":"10006/J2012935-UNL-GB-104-LE-If-You-Believe-Body-Souffle-Soldier-1-WT.png","Creme Nutritivo de Karité Satin Hands, sem fragrância":"10000/300532_SatinHands_FragFree_SheaCream.png","Primário para Base FPS 15":"10000/17203GB_072_FoundationPrimer_001.png","Pó Solto Translúcido":"10000/168609_001_TranslucentLoosePowder.png","Blush em Stick Pink Changing Lives":"10005/J2012934-UNL-GB-090-LE-CSR-PCL-Blush-Stick-Spark-Change-Soldier-1-WT.png","Bálsamo de Manteiga de Karité Satin Lips":"10000/GM_300284_SatinLips_ButterBalm.png","Máscara Lash Intensity, preto":"10000/393327_023_LashIntensity_Mascara_Comp_B.png","Máscara Lash Love Fanorama, preto":"10000/962309-UNL-GB-035-FANORAM.png","Máscara Lash Love Fanorama Define+Lift":"10005/J2012933-UNL-GB-018-LL-Fanorama-Define-Lift-Mascara-Soldier-1-WT.png","Máscara Great Heights":"10005/J2010909-UNL-GB-274-Great-Heights-Mascara-Soldier-WT.png","Máscara Great Heights Waterproof, preto":"10005/J2010912-UNL-GB-079-Great-Heights-Waterproof-Mascara-Soldier-2-WT.png","Eyeliner Líquido Waterproof, preto":"10000/964910-UNL-GB-Liquid-Eyeliner-soldier.png","Volumizing Tint para Sobrancelhas":"10000/642309-UNL-GB-035-GBI-08-18-Soldier-VolumizingBrowTint.png","Desmaquilhante de Olhos":"10001/537509-UNL-GB-09060114-95-OFEMR-004.png","Love Fearlessly":"10000/394416-UNL-GB-fearlessly-love-Bottle-Transparent.png","Belara":"10000/07030156CU_p29_Belara_0001.png","If You Believe":"10003/710410-UNL-AMR-206-Soldier-IfYouBelieve_wht_HiRes.png","Confidently You":"10005/J2010910-UNL-GB-013-Confidently-You-1-WT.png","MK High Intensity":"10000/09060114GB_154_HighIntensity_004.png","MK High Intensity Sport":"10000/MKHighIntensity_SportCologne.png","MK High Intensity Ocean":"10000/394559_044_HighIntensityOcean_Cologne copy.png","Cityscape Homem":"10005/J2009227-UNL-GB-074-Cityscape-Mens.png","True Optimism":"10005/J2012934-UNL-GB-031-True-Optimism-Soldier-1-WT.png","Leite de Limpeza MKMen":"10005/J2010909-UNL-GB-009-MKMen-Daily-Face-Wash-Soldier-WT.png","Esfoliante Facial MKMen":"10005/J2012933-UNL-GB-005-MKMen-Facial-Scrub-Soldier-WT.png","Creme de Barbear Hidratante MKMen":"10000/J2010909-UNL-GB-251-MKMen-Shave-Cream-Soldier-WT.png","Hidratante Ultimate MKMen":"10005/J2010909-UNL-GB-005-MKMen-Moisturizer-Soldier-WT.png","Conjunto Milagroso TimeWise":"10000/Conjunto Milagroso Timewise.png","Conjunto Brilho Perfeito":"10005/J2009408-GB-032-CS-CI-Serum-CE-Brightener-Rub-1-WT.png","Conjunto Micro Dermoabrasivo Extra":"10000/952409-UNL-GB-113-TW-SOLDIER-MICRODERM.png","Conjunto Sistema Clear Proof":"10005/Conjunto Sistema Clear Proof2.png","Conjunto Satin Hands, chá branco e citrinos":"10001/Premio Satin Hands Style it Up 2017.png","Conjunto de Corpo Satin Body":"10000/satin body.png","Conjunto MK Men":"10000/Conj MKMen.png","Pincel para Base Líquida":"10000/560109-UNL-GB-MKOpen-Stock-LiquidFoundationBrush-DM_9668.png","Pincel para Pós":"10000/560109-UNL-GB-MKEssential-BrushSet-AllOverPowderBrush-DM_9640.png","Pincel para Blush":"10000/560109-UNL-GB-MKEssential-BrushSet-CheekBrush-DM_9655.png","Pincel para Sombras de Olhos":"10000/560109-UNL-GB-MKEssential-BrushSet-AllOverEyeShadowBrush-DM_9660.png","Pincel para Olhos Esfumados":"10000/560109-UNL-GB-MKEssential-BrushSet-EyeSmudgerBrush-DM_9667.png","Pincel para Sobrancelhas":"10000/560109-UNL-GB-MKOpen-Stock-EyebrowEyelinerBrush-DM_9680.png","Esponja para o Rosto":"10005/J2012934-UNL-GB-050-Complexion-Sponge-Soldier-1-WT.png","Aplicador de Silicone":"10000/714009-UNL-GB-049-MaskApplicator.png","Perfect Palette, estojo":"10000/714009-UNL-GB-005-PerfectPalette-Closed.png","Petite Palette, estojo":"10000/560109-UNL-GB-PetitePalette-Closed-DM_9687.png","Base Mate 3D TimeWise":["10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Light-2-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Light-3-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Light-4-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Light-7-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Medium-1-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Medium-2-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Medium-6-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Medium-9-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Medium-10-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Medium-12-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Deep-2-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Deep-4-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Deep-6-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Deep-8-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Deep-9-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Deep-10-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Deep-14-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Matte-3D-Foundation-Deep-15-Soldier-1-WT.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Matte-IvoryC110.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Matte-IvoryW130.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Matte-BeigeW100.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Matte-BeigeC110.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Matte-BeigeN190.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Matte-BronzeW130.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Matte-BronzeC170.png"],"Base Luminosa 3D TimeWise":["10005/J2012934-UNL-GB-126-TW-Luminous-3D-Foundation-Light-2-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Luminous-3D-Foundation-Light-3-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Luminous-3D-Foundation-Light-4-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Luminous-3D-Foundation-Light-7-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Luminous-3D-Foundation-Medium-1-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Luminous-3D-Foundation-Medium-2-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Luminous-3D-Foundation-Medium-6-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Luminous-3D-Foundation-Medium-9-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Luminous-3D-Foundation-Medium-10-Soldier-1-WT.png","10005/J2012934-UNL-GB-126-TW-Luminous-3D-Foundation-Medium-12-Soldier-1-WT.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Luminous-IvoryC110.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Luminous-IvoryW130.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Luminous-IvoryN140.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Luminous-BeigeW100.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Luminous-BeigeC110.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Luminous-BeigeW180.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Luminous-BeigeN190.png","10000/795510-UNL-GB-045-Soldier-TW3D-Foundation-Luminous-BeigeC220.png"],"CC Cream FPS 15":["10000/111650-Mary-Kay-CC-Cream-Sunscreen-SPF-15-Very-Light.png","10000/111652-Mary-Kay-CC-Cream-Sunscreen-SPF-15-Medium-to-Deep.png","10000/111653-Mary-Kay-CC-Cream-Sunscreen-SPF-15-Deep.png"],"Corretor Multi-benefícios":["10005/J2010912-UNL-GB-058-Multi-Benefit-Concealer-Light1-Soldier1-WT.png","10005/J2010912-UNL-GB-059-Multi-Benefit-Concealer-Light2-Soldier1-WT.png","10005/J2010912-UNL-GB-060-Multi-Benefit-Concealer-Light3-Soldier1-WT.png","10005/J2010912-UNL-GB-065-Multi-Benefit-Concealer-Medium1-Soldier1-WT.png","10005/J2010912-UNL-GB-068-Multi-Benefit-Concealer-Medium2-Soldier1-WT.png","10005/J2010912-UNL-GB-069-Multi-Benefit-Concealer-Medium3-Soldier1-WT.png","10005/J2010912-UNL-GB-061-Multi-Benefit-Concealer-Deep1-Soldier1-WT.png","10005/J2010912-UNL-GB-063-Multi-Benefit-Concealer-Deep2-Soldier1-WT.png","10005/J2010912-UNL-GB-064-Multi-Benefit-Concealer-Deep3-Soldier1-WT.png"],"Corretor para Olhos":["10005/J2010912-UNL-GB-075-UnderEye-Corrector-LightPeach-Soldier-1-WT.png","10005/J2010912-UNL-GB-071-UnderEye-Corrector-DeepPeach-Soldier-1-WT.png"],"Pó Finalizador Sedoso":["10003/J2002451-UNL-GB-033-GBIMAGES-10-21-SOLDIER-SILKY-SETTING-MED-IVORY.png","10003/J2002451-UNL-GB-033-GBIMAGES-10-21-SOLDIER-SILKY-SETTING-DEEP-IVORY.png","10003/J2002451-UNL-GB-034-GBIMAGES-10-21-SOLDIER-SILKY-SETTING-LIGHT-MED-BEIGE.png","10003/J2002451-UNL-GB-034-GBIMAGES-10-21-SOLDIER-SILKY-SETTING-MED-BEIGE.png","10003/J2002451-UNL-GB-036-GBIMAGES-10-21-SOLDIER-SILKY-SETTING-LIGHT-MED-BRONZE.png","10003/J2002451-UNL-GB-062-GBIMAGES-10-21-SILKY-SETTING-POWDER.png"],"Blush Chromafusion":["10001/642309-UNL-GB-Chromafusion-Blush-Pan-RosyNude-Hi-Res.png","10001/642309-UNL-GB-Chromafusion-Blush-Pan-ShyBlush-Hi-Res.png","10001/642309-UNL-GB-Chromafusion-Blush-Pan-RogueRose-Hi-Res.png","10001/642309-UNL-GB-Chromafusion-Blush-Pan-WineBerry-Hi-Res.png"],"Contour Chromafusion":["10000/642309-UNL-GB-Chromafusion-Contour-Pan-Latte-Hi-Res.png","10000/642309-UNL-GB-Chromafusion-Contour-Pan-Cocoa-Hi-Res.png"],"Iluminador Chromafusion":["10000/642309-UNL-GB-Chromafusion-Highlighter-Pan-Glazed-Hi-Res.png","10000/642309-UNL-GB-Chromafusion-Highlighter-Pan-HoneyGlow-Hi-Res.png"],"Batom em Gel Semi-Mate":["10000/Gel-Semi-Matte-Lipstick-Always-Apricot-Soldier-300273.png","10000/Gel-Semi-Matte-Lipstick-Mauve-Moment-Mary-Kay-Soldier-300271.png","10000/Gel-Semi-Matte-Lipstick-Powerful-Pink-Mary-Kay-Soldier-300272.png","10000/952409-UNL-GB-GelSemiMatte-Lip-Soldier-RED-STILETTO.png","10000/952409-UNL-GB-GelSemiMatte-Lip-Soldier-TRADEMARK-PINK.png"],"Batom em Gel Semi-Brilho":["10000/GelSemiShine_NaturallyBuff_Z2.png","10000/GelSemiShine_RomanticPink_Z2.png","10000/GelSemiShine_RaspberryIce_Z2.png","10000/GelSemiShine_TranquilToffee_Z2.png","10000/GelSemiShine_RedSmolder_Z2.png","10000/GelSemiShine_AppleBerry_Z2.png"],"Batom de Hidratação Suprema":["10005/J2009401-UNL-GB-853-SHL-Natural-WT.png","10003/J2003101-UNL-GB-070-SUPREME-HYDRATING-LIP-SOLDIER-BETTER-THAN-BARE_WT.png","10005/J2009401-UNL-GB-854-SHL-Hushed-Blush-WT.png","10003/J2003101-UNL-GB-071-SUPREME-HYDRATING-LIP-SOLDIER-CASUAL-ROSE_WT.png","10003/J2003101-UNL-GB-073-SUPREME-HYDRATING-LIP-SOLDIER-POETIC-PINK_WT.png","10005/J2009401-UNL-GB-855-SHL-Mauve-Crush-WT.png","10003/J2003101-UNL-GB-082-SUPREME-HYDRATING-LIP-SOLDIER-BOHO-PLUM_WT.png","10005/J2009401-UNL-GB-857-SHL-Black-Cherry-WT.png","10003/J2003101-UNL-GB-080-SUPREME-HYDRATING-LIP-SOLDIER-ROCKSTAR-RED_WT.png"],"Brilho de Lábios Unlimited":["10001/1041709-UNL-GB-141-SOLDIER-UNLIMITED-LIP-GLOSS-NUDE-BLUSH.png","10001/1041709-UNL-GB-141-SOLDIER-UNLIMITED-LIP-GLOSS-ICONIC-RED.png","10001/1041709-UNL-GB-154-SOLDIER-UNLIMITED-LIP-GLOSS-FANCY-NANCY.png","10001/1041709-UNL-GB-141-SOLDIER-UNLIMITED-LIP-GLOSS-UNIQUE-MAUVE.png","10001/1041709-UNL-GB-154-SOLDIER-UNLIMITED-LIP-GLOSS-SHEER-ILLUSION.png","10001/1041709-UNL-GB-141-SOLDIER-UNLIMITED-LIP-GLOSS-PINK-FUSION.png","10001/1041709-UNL-GB-146-SOLDIER-UNLIMITED-LIP-GLOSS-PINK-BALLERINA.png"],"Brilho de Lábios Colorido":["10000/J2010912-UNL-GB-048-LE-Tinted-Lip-Oil-Berry-Soldier-1-WT.png","10005/J2010912-UNL-GB-046-LE-Tinted-Lip-Oil-Blush-Soldier-1-WT.png"],"Bálsamo Labial Hidratante":["10006/J2012935-UNL-GB-070-LE-Tinted-Lip-Butter-Passionfruit-Kiss-Soldier-1-WT.png","10006/J2012935-UNL-GB-073-LE-Tinted-Lip-Butter-Raspberry-Sorbet-Soldier-1-WT.png","10006/J2012935-UNL-GB-064-LE-Tinted-Lip-Butter-Dulce-Latte-Soldier-1-WT.png"],"Lápis de Lábios Waterproof":["10004/J2008051-UNL-GB-052-Waterproof-Lip-Liner-Beige-Nude-WT.png","10004/J2008051-UNL-GB-058-Waterproof-Lip-Liner-Rose-WT.png","10004/J2008051-UNL-GB-054-Waterproof-Lip-Liner-Hot-Pink-WT.png","10004/J2008051-UNL-GB-057-Waterproof-Lip-Liner-Red-WT.png","10004/J2008051-UNL-GB-053-Waterproof-Lip-Liner-Berry-WT.png"],"Máscara Ultimate":["10000/2813 Ultimate Mascara_1.png","10000/10222586-MaryKay-Ultimate-Mascara (1).png"],"Sombra de Olhos Chromafusion":["10001/531909-UNL-GB-ChromaFusion-Eye-Shadow-Pan-Biscotti.png","10000/531909-UNL-GB-ChromaFusion-Eye-Shadow-Pan-Crystaline.png","10000/531909-UNL-GB-ChromaFusion-Eye-Shadow-Pan-DustyRose.png","10000/531909-UNL-GB-ChromaFusion-Eye-Shadow-Pan-Espresso.png","10000/531909-UNL-GB-ChromaFusion-Eye-Shadow-Pan-GoldenMauve.png","10000/531909-UNL-GB-ChromaFusion-Eye-Shadow-Pan-Hazelnut.png","10000/531909-UNL-GB-ChromaFusion-Eye-Shadow-Pan-Merlot.png","10001/531909-UNL-GB-ChromaFusion-Eye-Shadow-Pan-Moonstone.png"],"Sombra Mate em Stick":["10006/J2012935-UNL-GB-024-Matte-Eye-Shadow-Stick-CelestialNude-Soldier-1-WT.png","10006/J2012935-UNL-GB-025-Matte-Eye-Shadow-Stick-LunarRose-Soldier-1-WT.png","10006/J2012935-UNL-GB-027-Matte-Eye-Shadow-Stick-OrbitClay-Soldier-1-WT.png","10006/J2012935-UNL-GB-026-Matte-Eye-Shadow-Stick-MoonShadow-Soldier-1-WT.png","10006/J2012935-UNL-GB-023-Matte-Eye-Shadow-Stick-BlackObsidian-Soldier-1-WT.png"],"Paleta de Sombras":["10005/J2010912-UNL-GB-137-LE-Eye-Shadow-Palette-Outer-Glow-Soldier-2-WT.png","10005/J2010912-UNL-GB-139-LE-Eye-Shadow-Palette-Inner-Fire-Soldier-2-WT.png"],"Lápis de Olhos Waterproof":["10004/J2008051-UNL-GB-047-Waterproof-Eye-Liner-Black-WT.png","10004/J2008051-UNL-GB-049-Waterproof-Eye-Liner-Brown-WT.png","10004/J2008051-UNL-GB-048-Waterproof-Eye-Liner-Blue-WT.png","10004/J2008051-UNL-GB-050-Waterproof-Eye-Liner-Steely-WT.png"],"Lápis de Sobrancelhas":["10000/642309-UNL-GB-015-GBI-08-18-Soldier-PrecisionBrow-Dark-Blonde_final.png","10000/642309-UNL-GB-016-GBI-08-18-Soldier-PrecisionBrow-Brunette_final.png","10000/642309-UNL-GB-017-GBI-08-18-Soldier-PrecisionBrow-DarkBrunette_final.png","10000/642309-UNL-GB-018-GBI-08-18-Soldier-PrecisionBrow-BlackBrown_final.png"]},ft=(p,c)=>{const f=F[p.n];return f?'https://pimg.eur.marykaycdn.com/HeroList/'+encodeURI(Array.isArray(f)?f[Math.max(0,(CO[p.n]||[]).indexOf(c||(p.c||[])[0]))]:f):''};
const RQ={"Encontrar o meu perfume": {"Live Fearlessly": "Se gostas de aromas intensos.", "Love Fearlessly": "Se gostas de flores com um fundo quente.", "Belara": "Se gostas de florais cremosos.", "If You Believe": "Se gostas de aromas frescos.", "Confidently You": "Se gostas de aromas doces."}, "Escolher um perfume": {"MK High Intensity": "Se gostas de aromas quentes.", "MK High Intensity Sport": "Se gostas de aromas frescos.", "MK High Intensity Ocean": "Se gostas de aromas a mar.", "Cityscape Homem": "Se gostas de aromas elegantes e amadeirados.", "True Optimism": "Se gostas de citrinos e fruta."}, "Rugas de expressão": {"Limitador de Rugas de Expressão Clinical Solutions": "Para as rugas que os gestos marcam. De manhã e à noite.", "Creme de Preenchimento Profundo Volu-Fill": "Para rugas já profundas. Tem retinol: não usar na gravidez.", "Booster C + Resveratrol": "Para linhas finas e rugas, com vitamina C.", "Retinol 0.3 Clinical Solutions": "Uma vez por dia, à noite. Não usar na gravidez.", "Creme Renovador de Olhos TimeWise Repair Volu-Firm": "Para o contorno dos olhos.", "Loção de Dia TimeWise FPS 30": "Proteção de manhã, todos os dias."}};
const RC={"Rugas de expressão": ["Limitador de Rugas de Expressão Clinical Solutions", "Creme de Preenchimento Profundo Volu-Fill", "Booster C + Resveratrol", "Retinol 0.3 Clinical Solutions", "Creme Renovador de Olhos TimeWise Repair Volu-Firm", "Loção de Dia TimeWise FPS 30"],
"A ordem certa dos produtos": ["Leite de Limpeza 4 em 1 TimeWise", "Sérum Renovador C + E TimeWise", "Hidratante Antioxidante TimeWise", "Loção de Dia TimeWise FPS 30"],
"Protetor solar todo o ano": ["Protetor Solar Facial Mineral FPS 30", "Protetor Solar FPS 50+, rosto e corpo"],
"Nunca durmas com maquilhagem": ["Desmaquilhante de Olhos", "Água Micelar", "Leite de Limpeza 4 em 1 TimeWise", "Hidratante Antioxidante TimeWise"],
"Encontra o teu tom de base": ["Base Mate 3D TimeWise", "Base Luminosa 3D TimeWise"],
"A ordem certa da maquilhagem": ["Primário para Base FPS 15", "Base Mate 3D TimeWise", "Corretor para Olhos", "Corretor Multi-benefícios", "Pó Finalizador Sedoso", "Blush Chromafusion", "Lápis de Sobrancelhas", "Sombra de Olhos Chromafusion", "Máscara Lash Intensity, preto", "Batom em Gel Semi-Mate"],
"Encontrar o meu perfume": ["Live Fearlessly", "Love Fearlessly", "Belara", "If You Believe", "Confidently You"],
"Batom que dura mais": ["Esfoliante de Lábios Satin Lips", "Bálsamo de Manteiga de Karité Satin Lips", "Lápis de Lábios Waterproof", "Batom em Gel Semi-Mate"],
"Pronta em 5 minutos": ["Base Luminosa 3D TimeWise", "Máscara Lash Intensity, preto", "Batom em Gel Semi-Brilho"],
"Troca e limpa a tempo": ["Máscara Lash Intensity, preto", "Máscara Ultimate", "Pincel para Base Líquida"],
"Pele seca ou repuxada": ["Gel de Limpeza Hidratante, pele normal/seca", "Tónico de Equilíbrio Mary Kay Skin Care", "Booster AH + Ceramida Hidratante", "Creme Hidratante Skin Care, pele normal/seca", "Creme Extra Hidratante, pele seca"],
"Linhas finas e firmeza": ["Espuma de Limpeza TimeWise Repair Volu-Firm", "Sérum Refirmante TimeWise Repair Volu-Firm", "Creme de Dia TimeWise Repair Volu-Firm FPS 30", "Cuidado de Noite TimeWise Repair Volu-Firm", "Creme Renovador de Olhos TimeWise Repair Volu-Firm"],
"Imperfeições e oleosidade": ["Gel de Limpeza Clear Proof", "Máscara de Carvão Limpeza Profunda", "Spot Solution Clear Proof", "Hidratante Isento de Óleo Clear Proof", "Conjunto Sistema Clear Proof"],
"Manchas e tom irregular": ["Sérum Renovador C + E TimeWise", "Booster Ferúlico + Niacinamida Iluminador", "Hidratante Antioxidante TimeWise", "Loção de Dia TimeWise FPS 30"],
"Encontrar o tom de base certo": ["Base Mate 3D TimeWise", "Base Luminosa 3D TimeWise", "Corretor Multi-benefícios"],
"Maquilhagem rápida": ["Base Luminosa 3D TimeWise", "Máscara Lash Intensity, preto", "Batom em Gel Semi-Brilho"],
"Irritação depois de barbear": ["Creme de Barbear Hidratante MKMen", "Hidratante Ultimate MKMen"],
"Brilho e poros visíveis": ["Leite de Limpeza MKMen", "Máscara de Carvão Limpeza Profunda", "Hidratante Ultimate MKMen"],
"Começar uma rotina simples": ["Leite de Limpeza MKMen", "Hidratante Ultimate MKMen", "Protetor Solar Facial Mineral FPS 30"],
"Rugas e pele cansada": ["Creme Renovador de Olhos TimeWise Repair Volu-Firm", "Hidratante Ultimate MKMen", "Protetor Solar Facial Mineral FPS 30"],
"Mãos secas e gretadas": ["Conjunto Satin Hands, chá branco e citrinos", "Creme Nutritivo de Karité Satin Hands, sem fragrância"],
"Escolher um perfume": ["MK High Intensity", "MK High Intensity Sport", "MK High Intensity Ocean", "Cityscape Homem", "True Optimism"],
"Manhã": ["Leite de Limpeza 4 em 1 TimeWise", "Hidratante Antioxidante TimeWise", "Loção de Dia TimeWise FPS 30", "Creme de Olhos TimeWise", "Conjunto Milagroso TimeWise"],
"Noite": ["Desmaquilhante de Olhos", "Leite de Limpeza 4 em 1 TimeWise", "Loção de Noite TimeWise", "Hidratante Antioxidante TimeWise", "Creme de Olhos TimeWise"]};
const N={m:[['Pele seca ou repuxada','Lava com água morna e aplica o hidratante com a pele ainda húmida. Procura glicerina e ácido hialurónico.','Mary Kay Skin Care, com reforço de hidratação'],
['Rugas de expressão','Aparecem onde o rosto mexe mais: testa, entre as sobrancelhas, olhos e boca. O objetivo é suavizar o aspeto, com uso regular e protetor solar todos os dias.','Clinical Solutions e TimeWise Repair'],
['Linhas finas e firmeza','O protetor solar diário é o passo que mais conta. À noite, os retinoides ajudam, mas não se usam na gravidez. Pergunta-me que produtos os têm.','TimeWise Repair'],
['Imperfeições e oleosidade','Limpa duas vezes por dia, sem esfregar. O ácido salicílico ajuda a desobstruir os poros. A máscara de carvão é para 2 a 3 vezes por semana.','Clear Proof'],
['Manchas e tom irregular','Sem protetor solar, as manchas voltam a escurecer. A vitamina C e a niacinamida ajudam a uniformizar.','TimeWise e Clinical Solutions'],
['Encontrar o tom de base certo','Testa na linha do maxilar, com luz natural. O tom certo desaparece na pele, seja ela clara, média ou escura.','Bases e corretores'],
['Maquilhagem rápida','Pele uniforme, máscara de pestanas e um batom que também sirva de blush. Bastam poucos minutos.','Rosto, olhos e lábios'],
['Encontrar o meu perfume','Experimenta na pele e espera meia hora: o aroma muda. Aplica nos pulsos e no pescoço, sem esfregar.','Fragrâncias femininas']],
h:[['Irritação depois de barbear','Barbeia no sentido do pelo, com a pele húmida. Depois, usa um hidratante leve, que acalme a pele.','MKMen'],
['Brilho e poros visíveis','Usa um produto de limpeza suave e um hidratante leve. Lavar em excesso resseca e irrita a pele. A máscara de carvão é para 2 a 3 vezes por semana.','MKMen e Clear Proof'],
['Começar uma rotina simples','Três passos chegam: limpar, hidratar e, de manhã, protetor solar.','MKMen'],
['Rugas e pele cansada','Protetor solar todos os dias e um creme de olhos aplicado com toques leves.','MKMen e TimeWise Repair'],
['Mãos secas e gretadas','Esfolia uma vez por semana e aplica creme sempre que lavas as mãos.','Satin Hands'],
['Escolher um perfume','Experimenta na pele e espera meia hora. É aí que percebes como fica em ti.','Fragrâncias masculinas']]};
const DI={"p": [["Rugas de expressão", ["Repara onde marcam: testa, entre as sobrancelhas, olhos ou boca. É aí que o tratamento conta mais.", "De manhã, põe protetor solar. O sol acentua as rugas.", "Hidrata a pele de manhã e à noite. A pele seca mostra mais as linhas.", "Começa um produto novo de cada vez e dá-lhe algumas semanas. Não juntes dois produtos com retinol.", "Estás grávida, a tentar engravidar ou a amamentar? Não uses retinol sem falar com o teu médico.", "Nenhum creme apaga as rugas. Ajuda a suavizar o aspeto."], "Ver o que serve à minha pele, numa sessão gratuita", ""], ["A ordem certa dos produtos", ["Limpa e seca o rosto com suavidade.", "Aplica o sérum ou o tratamento.", "A seguir, o hidratante.", "De manhã, protetor solar. A maquilhagem fica para o fim."], "Ver séruns e boosters", "seruns e boosters"], ["Protetor solar todo o ano", ["Usa FPS 30 ou mais, também no inverno.", "A pele negra também precisa: o sol pode escurecer as manchas.", "Para o rosto, põe uma linha ao longo de dois dedos."], "Ver proteção solar", "protecao solar"], ["Nunca durmas com maquilhagem", ["Começa pelos olhos, sem esfregar.", "Depois, limpa o rosto todo.", "Termina com o hidratante."], "Ver o desmaquilhante de olhos", "desmaquilhante-de-olhos"], ["Produto novo? Testa primeiro", ["Escolhe uma zona pequena, como a dobra do braço.", "Aplica duas vezes por dia, durante 7 a 10 dias.", "Se ficar vermelho, inchado ou com comichão, lava e não uses mais."], "Tirar dúvidas numa sessão gratuita", ""]], "m": [["A ordem certa da maquilhagem", ["Começa com a pele limpa, hidratada e, de dia, com protetor solar.", "Aplica o primário e depois a base.", "Disfarça as olheiras e as imperfeições com os corretores.", "Fixa com pó, sobretudo na testa, no nariz e no queixo.", "Blush nas maçãs do rosto.", "Sobrancelhas, sombra e máscara de pestanas.", "Termina com os lábios."], "Aprender a maquilhar-me numa sessão gratuita", ""], ["Encontra o teu tom de base", ["Testa na linha do maxilar, não na mão.", "Vê ao espelho com luz natural.", "O tom certo desaparece na pele."], "Descobrir o meu tom numa sessão gratuita", ""], ["Batom que dura mais", ["Se tiveres peles secas, esfolia os lábios com suavidade.", "Hidrata e retira o excesso.", "Contorna e preenche com o lápis.", "Aplica o batom, pressiona um lenço e passa uma segunda camada."], "Ver batons", "batom"], ["Pronta em 5 minutos", ["Uniformiza a pele com a tua base.", "Põe máscara de pestanas.", "Usa o batom nos lábios e, com o dedo, um pouco nas maçãs do rosto."], "Ver as bases", "bases"], ["Troca e limpa a tempo", ["Máscara de pestanas: troca-a de 3 em 3 meses.", "Pincéis: lava-os a cada 7 a 10 dias e deixa secar bem.", "Não emprestes a maquilhagem dos olhos."], "Ver máscaras de pestanas", "mascaras de pestanas"]]};
$('lvs').innerHTML=[[1,'407','700','350','227,41','25','1.332,20'],[2,'757','1.400','700','470,10','50','2.299,89'],[3,'1.107','2.100','1.050','610,95','50','3.140,74']].map(l=>`<article><h4>Nível ${l[0]}</h4><p class="price"><b>${l[1]} €</b> com portes</p><ul><li>Kit de iniciação por 49,95 €</li><li>Encomenda de ${l[2]} € por ${l[3]} €</li><li>Oferta: Roller Bag (42,95 €)</li><li>Oferta: módulo de produtos (${l[4]} €)</li><li>Oferta do mês (cerca de ${l[5]} €)</li></ul><p>Valor de venda total: cerca de <b>${l[6]}&nbsp;€</b></p><a class="txtbtn" href="https://wa.me/351961434567?text=${encodeURIComponent(`Olá, Locadia! Quero ser consultora Mary Kay e saber mais sobre o Nível ${l[0]}.`)}" target="_blank" rel="noopener">Perguntar sobre o Nível ${l[0]}</a></article>`).join('');
// Ficha de cada produto: [para que serve, [benefícios], como usar, ingredientes em destaque, atenção]. Só o que a página oficial diz, por palavras nossas, sem percentagens nem durações. Os nomes são iguais aos de K.
const FI={
"Leite de Limpeza 4 em 1 TimeWise":["Limpa, refresca, esfolia e ilumina a pele num só passo. Tira as impurezas, a maquilhagem e o cansaço do dia.",["Pele limpa, sem resíduos","Textura mais suave","Prepara a pele para os passos seguintes"],"De manhã e à noite, é o primeiro passo. Massaja no rosto húmido e passa por água. Escolhe normal/seca para limpar sem secar, ou mista/oleosa para tirar o excesso de oleosidade."],
"Espuma de Limpeza TimeWise Repair Volu-Firm":["Espuma rica que limpa com delicadeza. Pensada para pele com rugas e falta de firmeza.",["Mantém o equilíbrio da hidratação","Devolve luminosidade","Deixa a pele confortável e flexível"],"De manhã e à noite, é o primeiro passo da rotina TimeWise Repair. Massaja no rosto húmido e passa por água.","Péptido biomimético e Complexo Volu-Firm."],
"Gel de Limpeza Hidratante, pele normal/seca":["Limpa a pele normal a seca sem a deixar repuxada.",["Tira impurezas e oleosidade","Respeita a hidratação da pele","Fórmula suave"],"De manhã e à noite, no rosto húmido. Passa por água e segue com o tónico.","Óleo de girassol."],
"Gel de Limpeza Matificante, pele mista/oleosa":["Limpa a pele mista a oleosa e ajuda a reduzir o brilho.",["Tira o excesso de oleosidade","Ajuda a controlar o brilho","Fórmula suave"],"De manhã e à noite, no rosto húmido. Passa por água e segue com o tónico."],
"Gel de Limpeza Clear Proof":["Limpa a pele oleosa ou com tendência para borbulhas e ajuda a manter os poros desobstruídos.",["Tira o excesso de oleosidade","Evita a acumulação de células mortas nos poros","Deixa a pele fresca"],"É o passo 1 do sistema Clear Proof. O gel transforma-se em espuma: massaja no rosto húmido e passa por água.","Ácido salicílico e extratos botânicos.","Não juntes no mesmo dia com esfoliantes como o Refinar ou o Booster PHA + AHA."],
"Bálsamo de Limpeza MK K-Beauty":["Derrete a maquilhagem e as impurezas. O bálsamo passa a óleo em contacto com a pele e fica leitoso com água.",["Limpa sem esfregar","Deixa a pele macia","Dispensador prático: basta rodar"],"Roda para tirar o produto, massaja no rosto até derreter, junta um pouco de água e enxagua bem.","","Edição especial, enquanto houver stock."],
"Água Micelar":["Limpa e tira a maquilhagem com um disco de algodão, sem esfregar e sem enxaguar.",["As micelas atraem a sujidade como um íman","Prática depois do ginásio ou em viagem","Boa para a primeira limpeza da noite"],"Molha um disco de algodão e passa pelo rosto, sem tocar nos olhos. Não precisas de enxaguar. À noite, podes lavar o rosto a seguir."],
"Esfoliante Mary Kay Skin Care":["Retira as células mortas e desobstrui os poros, para a pele ficar macia e receber melhor o que vem a seguir.",["Pele suave e macia","Para todos os tipos de pele","Amigo da pele sensível"],"2 a 3 vezes por semana, em dias alternados, depois da limpeza e antes do tónico. Massaja com suavidade e passa por água.","Partículas esfoliantes esféricas."],
"Tónico de Equilíbrio Mary Kay Skin Care":["Refresca e devolve o equilíbrio à pele depois da limpeza, sem a secar.",["Sem álcool","Tira os últimos resíduos","Para todos os tipos de pele"],"De manhã e à noite, depois da limpeza. Passa com um disco de algodão e segue com o hidratante.","Antioxidante."],
"Hidratante Antioxidante TimeWise":["Hidrata, dá luminosidade e ajuda a reduzir o aspeto das linhas finas.",["Pele suave e flexível","Ajuda a melhorar a firmeza","Absorve depressa"],"Duas vezes por dia. De manhã, antes da loção de dia. À noite, depois da loção de noite. Normal/seca nutre; mista/oleosa é sem óleo.","Complexo 3D TimeWise: resveratrol, vitamina B3 e um péptido."],
"Loção de Dia TimeWise FPS 30":["Protege a pele do sol durante o dia e ajuda a atrasar os sinais de idade causados pela exposição.",["Proteção contra raios UVA e UVB","Ajuda a uniformizar o aspeto do tom","Absorve depressa, sem óleo nem fragrância"],"De manhã, sempre depois do Hidratante Antioxidante. É proteção e não substitui o hidratante.","Extrato de figueira-da-índia e Complexo 3D TimeWise."],
"Loção de Noite TimeWise":["Cuida da pele enquanto dormes, com uma dose extra de antioxidantes.",["Ajuda a acalmar a pele","Ajuda a prevenir os sinais de idade","Leve, para todos os tipos de pele"],"À noite, depois da limpeza e antes do Hidratante Antioxidante.","Resveratrol, derivados de vitaminas e extrato de camomila."],
"Creme de Dia TimeWise Repair Volu-Firm FPS 30":["Hidrata e protege do sol a pele com rugas marcadas e falta de firmeza.",["Proteção contra raios UVA e UVB","Ajuda a dar volume e firmeza","Ajuda a defender a pele das agressões externas"],"De manhã, depois do Sérum Refirmante.","Péptido biomimético e Complexo Volu-Firm."],
"Cuidado de Noite TimeWise Repair Volu-Firm":["Creme de noite com retinoide, para linhas de expressão e rugas profundas.",["Hidrata em profundidade","Ajuda a renovar a superfície da pele","Ajuda a dar firmeza"],"À noite, depois do Sérum Refirmante. De manhã, usa sempre proteção solar.","Retinoide, romã, canela e extrato marinho.","Tem retinoide: não uses na gravidez, se estás a tentar engravidar ou a amamentar sem falares com o teu médico."],
"Creme Hidratante Skin Care, pele normal/seca":["Hidratação leve para todos os dias, para pele normal a seca.",["Absorve depressa","Bom por baixo da maquilhagem","Não é oleoso"],"De manhã e à noite, depois do tónico.","Óleo de girassol e vitamina E."],
"Creme Hidratante Matificante, pele mista/oleosa":["Hidrata a pele mista a oleosa e deixa-a sem brilho.",["Textura gel-creme, sem óleo","Ajuda a matificar","Bom por baixo da maquilhagem"],"De manhã e à noite, depois do tónico."],
"Creme Extra Hidratante, pele seca":["Creme rico, para quem sente a pele seca mesmo depois do hidratante.",["Hidratação intensa","Pele macia e mais radiante","Serve a pele sensível"],"Aplica depois do teu hidratante habitual, quando precisares.","Glicerina e extrato de algas."],
"Gel Hidratante Sem Óleo, pele mista/oleosa":["Gel leve que hidrata e refresca a pele mista a oleosa.",["Absorve depressa","Sem óleo e sem perfume","Não obstrui os poros"],"Aplica no rosto limpo, como hidratante."],
"Creme Noite Extra Emoliente, pele muito seca":["Creme espesso para as zonas muito secas: rosto, mãos, cotovelos e pés.",["Ajuda a manter a hidratação natural","Não obstrui os poros","Para todos os tipos de pele"],"Só à noite. Aplica pouca quantidade depois do hidratante. Se humedeceres a pele antes, hidrata mais."],
"Hidratante Isento de Óleo Clear Proof":["Hidrata a pele com tendência para borbulhas sem a pesar. A pele oleosa também precisa de hidratação.",["Leve e de absorção rápida","Ajuda a equilibrar a pele","Serve a pele sensível"],"É o último passo do sistema Clear Proof. De manhã, junta protetor solar."],
"Restaurador de Barreira 1:1:3 Clinical Solutions":["Para pele sensível, áspera, com vermelhidão ou comichão. Ajuda a reforçar a barreira que protege a pele.",["Ajuda a reduzir a vermelhidão visível","Ajuda a reter a hidratação","Dá conforto à pele"],"De manhã e à noite, antes do hidratante.","Ácidos gordos, ceramidas e colesterol.","Se a vermelhidão ou a comichão não passam, fala com um médico."],
"Óleo Nutritivo":["Óleo leve que dá luminosidade e suavidade ao rosto, e também cuida de cotovelos, cutículas e pontas do cabelo.",["Pele suave e hidratada","Um produto, muitos usos","Basta uma pequena quantidade"],"2 a 3 gotas, uma ou duas vezes por dia, no fim da rotina.","Óleos de amêndoas doces, sésamo e azeitona.","Não mistures com protetor solar nem com produtos para borbulhas na mesma aplicação."],
"Sérum Renovador C + E TimeWise":["Sérum antioxidante para pele baça, com manchas ou com os primeiros sinais de idade.",["Pele mais luminosa","Ajuda a uniformizar o tom","Ajuda a melhorar a firmeza"],"De manhã e à noite, depois da limpeza e antes do hidratante. Enche até à linha seguinte da janela do frasco e espalha de baixo para cima.","Vitamina C e vitamina E."],
"Sérum Refirmante TimeWise Repair Volu-Firm":["Sérum concentrado para devolver um aspeto firme ao contorno do rosto.",["Trabalha o efeito de elevação","Serve a pele e os olhos sensíveis","Sem fragrância"],"De manhã e à noite, depois da limpeza e antes do creme."],
"Booster Ferúlico + Niacinamida Iluminador":["Gotas concentradas para manchas e tom irregular.",["Mais luminosidade","Ajuda a reduzir o aspeto das manchas","Ajuda a defender das agressões externas"],"6 a 8 gotas no rosto e no pescoço, de manhã e à noite, depois de limpar e tonificar. A seguir, sérum, hidratante e, de manhã, protetor solar. Evita os olhos.","Ácido ferúlico e niacinamida (vitamina B3)."],
"Booster C + Resveratrol":["Gotas concentradas para linhas finas e rugas.",["Ajuda a suavizar o aspeto das rugas","Antioxidante","Apoia a firmeza da pele"],"6 a 8 gotas no rosto e no pescoço, de manhã e à noite, depois de limpar e tonificar. A seguir, sérum, hidratante e, de manhã, protetor solar. Evita os olhos.","Vitamina C, resveratrol e um péptido."],
"Booster PHA + AHA Renovador":["Gotas esfoliantes, para pele baça ou com textura irregular.",["Retira as células mortas","Pele mais suave","Mais luminosidade"],"6 a 8 gotas à noite, 2 a 3 vezes por semana, depois de limpar e tonificar. A seguir, sérum e hidratante. Evita os olhos. Durante o dia, protetor solar.","Dois ácidos esfoliantes: PHA e AHA.","Não juntes com retinol, com Clear Proof nem com outros esfoliantes no mesmo dia."],
"Booster AH + Ceramida Hidratante":["Gotas de hidratação para pele seca ou desidratada.",["Ajuda a reter a água na pele","Apoia a barreira da pele","Linhas de secura menos visíveis"],"6 a 8 gotas no rosto e no pescoço, de manhã e à noite, depois de limpar e tonificar. A seguir, sérum, hidratante e, de manhã, protetor solar. Evita os olhos.","Ácido hialurónico e ceramida."],
"Retinol 0.3 Clinical Solutions":["Tratamento de noite com retinol, para rugas, firmeza, textura e manchas.",["Ajuda a suavizar linhas e rugas","Ajuda a uniformizar o tom","Pensado para uso diário"],"Uma vez por dia, à noite. Evita os olhos. De manhã, usa sempre protetor solar.","Retinol.","Não uses na gravidez, se estás a tentar engravidar ou a amamentar sem falares com o teu médico. Não juntes com outro produto com retinol."],
"Limitador de Rugas de Expressão Clinical Solutions":["Creme para as rugas que os gestos marcam: testa, entre as sobrancelhas e pés de galinha.",["Ajuda a suavizar linhas e vincos","Mantém a expressão natural","Feito com extratos de plantas"],"De manhã e à noite, só nas zonas com rugas de expressão. Evita os olhos.","Lavanda francesa, agrião-do-pará e alecrim."],
"Micro Dermoabrasivo Refinar":["Passo 1: esfoliação que alisa a pele e retira as células mortas.",["Pele suave logo após o uso","Ajuda a reduzir o aspeto das linhas finas","Ajuda a libertar os poros"],"2 a 3 vezes por semana. Depois de limpar, aplica com as pontas dos dedos no rosto molhado. Lava com água morna e seca.","Alumina, um esfoliante fino.","Espera 2 dias entre aplicações. Não uses com produtos para borbulhas."],
"Micro Dermoabrasivo Redutor de Poros":["Passo 2: sérum que reduz o aspeto dos poros e acalma a pele.",["Poros menos visíveis","Acalma a pele","Sem óleo, para todos os tipos de pele"],"Depois do Refinar, 2 a 3 vezes por semana. Também podes usar todos os dias, depois da limpeza e antes do hidratante."],
"Máscara de Carvão Limpeza Profunda":["Limpa os poros a fundo e reduz o brilho. Boa para pele mista, oleosa ou com borbulhas.",["Absorve o excesso de oleosidade","Desobstrui os poros","Sensação fresca"],"2 a 3 vezes por semana, no rosto limpo. Deixa atuar cerca de 20 minutos e retira com água. Também podes usar só na testa, no nariz e no queixo.","Carvão ativado, argilas, madressilva e menta."],
"Máscara Hidratante":["Máscara que não se enxagua, para quando a pele pede água.",["Hidrata rosto e pescoço","Serve também para mãos e cotovelos","Nutre a pele seca"],"Camada fina na pele limpa, cerca de 20 minutos. Massaja o que sobrar, sem enxaguar.","Manteiga de karité, glicerina, ácido hialurónico e pantenol."],
"Máscara Lifting Bio-Cellulose TimeWise Repair":["Máscara de tecido para uma pele com ar mais firme e luminoso. A caixa traz 4.",["Luminosidade logo após o uso","Hidratação","Boa antes de um dia especial"],"2 vezes por semana, no rosto limpo e seco. Tira uma rede, ajusta a máscara, tira a outra rede e deixa 20 a 30 minutos. Massaja o que sobrar. Não reutilizes.","Extratos de aveia e de orquídea, hialuronato de sódio."],
"Peeling Facial Revealing Radiance TimeWise Repair":["Esfoliação com ácido glicólico, para pele baça, com textura ou linhas finas.",["Mais luminosidade","Textura mais suave","Tom mais uniforme"],"2 vezes por semana, à noite, na pele limpa e seca. Camada fina, sem tocar nos olhos. Retira com água morna ao fim de 10 minutos.","Ácido glicólico e extratos marinhos.","Deixa 3 dias entre aplicações e não durmas com o produto. É normal sentir um formigueiro leve. Durante o dia, protetor solar."],
"Creme de Preenchimento Profundo Volu-Fill":["Aplica-se diretamente nas rugas profundas, para parecerem logo mais preenchidas.",["Para testa, olhos, lábios e linhas do sorriso","Efeito visível logo após aplicar","Absorve sem deixar marca"],"Com o aplicador, põe o creme na ruga e massaja. Espera alguns minutos antes do hidratante. De dia, termina com protetor solar.","Retinol encapsulado.","Tem retinol: não uses na gravidez, se estás a tentar engravidar ou a amamentar sem falares com o teu médico."],
"Patch Facial com Gel de Caracol MK K-Beauty":["Adesivos de gel para o rosto, que refrescam, hidratam e dão luminosidade. Traz 60.",["Pele mais macia","Ajudam a iluminar e a acalmar","Adaptam-se ao rosto"],"Tira com a espátula, aplica na pele limpa e deixa absorver.","Mucina de caracol, niacinamida, alcaçuz e ácido hialurónico.","Edição especial, enquanto houver stock."],
"Spot Solution Clear Proof":["Creme para pôr diretamente nas borbulhas.",["Absorve depressa","Não deixa resíduos","Ajuda a secar as imperfeições"],"Uma pequena quantidade só em cima da borbulha, depois da limpeza.","Ácido salicílico e extratos botânicos.","Não juntes no mesmo dia com esfoliantes como o Refinar ou o Booster PHA + AHA."],
"Escova de Limpeza Skinvigorate Duo":["Aparelho com dois lados: cerdas de silicone para limpar e um lado que aquece para massajar.",["Limpeza mais completa","Massagem com calor para aplicar sérum, óleo ou hidratante","Cinco intensidades"],"Põe o teu produto de limpeza no rosto e desliza a escova, sem tocar nos olhos nem na linha do cabelo. Enxagua a cabeça e deixa secar.","","Edição especial, enquanto houver stock."],
"Creme de Olhos TimeWise":["Cuida do contorno dos olhos: linhas finas, olheiras e falta de firmeza.",["Ajuda a prevenir o inchaço","Olhar menos baço","Podes maquilhar logo a seguir"],"De manhã e à noite, no fim da rotina. Aplica com toques leves.","Extrato de algas e Complexo 3D TimeWise."],
"Creme Renovador de Olhos TimeWise Repair Volu-Firm":["Para linhas marcadas, papos, olheiras e pele seca à volta dos olhos.",["Ajuda a disfarçar o olhar cansado","Hidrata","Ajuda a dar firmeza"],"De manhã e à noite, no fim da rotina. Aplica com toques leves.","Péptido biomimético e Complexo Volu-Firm."],
"Bandas em Gel para os Olhos":["Bandas frescas que hidratam e animam o olhar cansado. Traz 30 pares.",["Sensação de frescura","Hidratação","Um momento só teu"],"2 vezes por semana. Põe debaixo dos olhos e descansa 20 minutos."],
"Máscara Suavizante para os Olhos":["Gel que refresca os olhos cansados e ajuda a disfarçar o inchaço.",["Acalma","Hidrata","Sem fragrância"],"Aplica à volta dos olhos, na pele limpa, sem tocar nos olhos.","Extratos botânicos."],
"Protetor Solar FPS 50+, rosto e corpo":["Protege o rosto e o corpo na praia, na piscina e nos dias de muito sol.",["Proteção contra raios UVA e UVB","Leve e sem óleo","Não deixa a pele seca"],"Aplica bastante, 15 minutos antes do sol. Repete pelo menos de 2 em 2 horas e depois de nadar, suar ou te secares.","Extrato de açaí e vitamina E."],
"Protetor Solar Facial Mineral FPS 30":["Protetor solar mineral para usar no rosto todos os dias.",["Proteção contra raios UVA e UVB","Serve a pele sensível","Fica bem por baixo da maquilhagem"],"De manhã, depois do hidratante, no rosto, pescoço, peito e costas das mãos. Ao ar livre, repete a aplicação.","Óxido de zinco."],
"Gel After Sun":["Gel para aplicar na pele depois do sol, na praia, na piscina ou ao ar livre.",["Frasco de 192 ml"],"Aplica na pele limpa, depois da exposição solar.","","O site oficial ainda não publica mais detalhes. Pergunta-me antes de comprares."],
"Gel de Duche de Karité Satin Body":["Gel de duche com espuma cremosa, que limpa sem secar.",["Suaviza a pele seca","Sensação de pele nutrida","Limpeza suave"],"No duche, todos os dias. É o passo 1 da rotina Satin Body.","Manteiga de karité."],
"Esfoliante Revigorante de Karité Satin Body":["Esfoliante de corpo que tira a pele seca e devolve o brilho.",["Pele macia","Suave para usar todos os dias","Deixa a pele hidratada"],"No duche, com movimentos circulares. Passa por água. É o passo 2 da rotina Satin Body.","Óleo de girassol e karité."],
"Loção Sedosa de Karité Satin Body":["Loção de corpo para pele seca, que absorve depressa.",["Pele sedosa e confortável","Nutre e hidrata","Absorve depressa"],"Depois do banho, no corpo todo. É o passo 3 da rotina Satin Body.","Manteiga de karité e vitamina E."],
"Loção Tonificadora TimeWise Body Targeted-Action":["Loção de corpo para pele com falta de firmeza.",["Ajuda a tonificar o aspeto da pele","Hidrata","Ajuda a reduzir os sinais de idade no corpo"],"Duas vezes por dia, no corpo, com massagem.","Complexo 3D TimeWise, cafeína, açaí, vitamina E e óleo de argão."],
"Spray Perfumado Flor de Lótus & Bambu":["Spray de corpo que refresca e perfuma ao longo do dia.",["Aroma fresco e leve","Podes repetir várias vezes ao dia","Desodoriza"],"Pulveriza no corpo sempre que quiseres.","Flor de lótus azul e flor de paixão."],
"Body Soufflé If You Believe":["Creme de corpo rico, com o aroma cítrico do perfume If You Believe.",["Textura rica","Pele macia e perfumada","Combina com o perfume"],"Espalha no corpo depois do banho.","","Edição limitada, enquanto houver stock."],
"Creme Nutritivo de Karité Satin Hands, sem fragrância":["Creme para mãos secas ou gretadas, sem perfume.",["Alívio da secura","Mãos macias","Sem fragrância"],"Sempre que precisares, sobretudo depois de lavares as mãos ou do esfoliante Satin Hands.","Manteiga de karité e óleos de alperce, girassol e cártamo."],
"Base Mate 3D TimeWise":["Uniformiza o tom da pele e controla o brilho. Boa para pele mista a oleosa.",["Acabamento mate","Cobertura média a total","Aspeto natural, sem pesar"],"Com a pele hidratada, espalha do centro do rosto para fora, com pincel ou esponja. Testa 3 tons na linha do maxilar e deixa secar antes de escolher.","Complexo 3D TimeWise."],
"Base Luminosa 3D TimeWise":["Uniformiza o tom da pele e dá luz. Boa para pele normal a seca.",["Acabamento luminoso","Cobertura média a total","Aspeto natural, sem pesar"],"Com a pele hidratada, espalha do centro do rosto para fora, com pincel ou esponja. Testa 3 tons na linha do maxilar e deixa secar antes de escolher.","Complexo 3D TimeWise."],
"CC Cream FPS 15":["Dá um tom leve à pele e disfarça pequenas imperfeições.",[],"Aplica com os dedos, depois do hidratante."],
"Primário para Base FPS 15":["Prepara a pele para a base: alisa e faz a maquilhagem durar mais.",["Disfarça poros e linhas finas","Base mais uniforme","Maquilhagem mais duradoura"],"Depois do hidratante e antes da base. Espalha com os dedos.","","O FPS 15 não substitui o protetor solar."],
"Corretor Multi-benefícios":["Cobre manchas, vermelhidão e imperfeições sem pesar.",["Cobertura total","Resiste ao suor e à humidade","Não marca as linhas"],"Alguns pontos com o dedo, o pincel ou a esponja, e deixa assentar. Usa sozinho, por baixo ou por cima da base.","Vitamina E e glicerina vegetal."],
"Corretor para Olhos":["Neutraliza as olheiras azuladas ou arroxeadas, com um tom pêssego.",["Olhar mais desperto","Cremoso e leve","Resiste ao suor"],"Antes do corretor. Aplica debaixo dos olhos com a ponta do dedo e esbate.","","Edição especial, enquanto houver stock."],
"Pó Finalizador Sedoso":["Fixa a maquilhagem, tira o brilho e suaviza a pele.",["Acabamento mate","Disfarça pequenas imperfeições","Toque acetinado"],"Roda o pincel na tampa, começa no centro do rosto e espalha até ao cabelo e ao queixo."],
"Pó Solto Translúcido":["Fixa a base sem mudar a cor. Um só tom para todas as peles.",["Controla a oleosidade","Acabamento leve e aveludado","Difunde a luz"],"Passa o pincel no pó, sacode o excesso e aplica em toques leves, da testa ao queixo."],
"Blush Chromafusion":["Dá cor e vida às maçãs do rosto.",["Mate ou acetinado","Fácil de esbater","Cor duradoura"],"Com o Pincel para Blush, aplica nas maçãs do rosto e esbate para cima."],
"Blush em Stick Pink Changing Lives":["Blush cremoso em bastão, para levar na mala.",["Aplica-se com os dedos ou com um pincel","Cor que podes intensificar","Parte da compra apoia a causa Pink Changing Lives"],"Nas maçãs do rosto, esbatido para cima, em direção às têmporas.","","Edição limitada, enquanto houver stock."],
"Contour Chromafusion":["Cria sombra para definir o rosto.",["Tons mate","Funde-se com a pele","Cor duradoura"],"Por baixo das maçãs do rosto, no contorno da testa e no maxilar. Esbate bem."],
"Iluminador Chromafusion":["Dá luz aos pontos altos do rosto.",["Textura em pó","Luz subtil","Cor duradoura"],"No topo das maçãs do rosto, onde a luz bate."],
"Batom em Gel Semi-Mate":["Cor intensa com acabamento quase mate, sem secar os lábios.",["Cobertura completa","Cor duradoura","Confortável"],"Do centro para os cantos, com o pincel de lábios ou diretamente. Repete até teres a cor que queres.","Óleo de girassol e jojoba."],
"Batom em Gel Semi-Brilho":["Cor intensa com um brilho suave.",["Muito pigmentado","Lábios suaves","Não seca"],"Contorna com o lápis e aplica do centro para os cantos.","Óleo de girassol e jojoba."],
"Batom de Hidratação Suprema":["Batom cremoso que dá cor e hidrata.",["Cor rica","Acabamento brilhante","Toque aveludado"],"Diretamente nos lábios. Com lápis de contorno, dura mais.","Óleo de girassol e vitamina E."],
"Brilho de Lábios Unlimited":["Brilho que não cola, para usar sozinho ou por cima do batom.",["Hidrata","Desliza sem arrastar","Brilho intenso"],"Com o aplicador, nos lábios ou por cima do batom.","Vitaminas C e E."],
"Brilho de Lábios Colorido":["Óleo de lábios com um toque de cor e muito brilho.",["Cor suave, que podes intensificar","Não cola","Sensação fresca"],"Com o aplicador, sempre que quiseres.","Mistura de nove óleos vegetais."],
"Bálsamo Labial Hidratante":["Bálsamo amanteigado, com cor transparente e um toque de sabor.",["Nutre os lábios","Acabamento brilhante","Cor que podes intensificar"],"Diretamente nos lábios, sempre que precisares.","Óleos de karité e de rícino.","Edição limitada, enquanto houver stock."],
"Esfoliante de Lábios Satin Lips":["Passo 1: retira as peles secas dos lábios.",["Lábios macios","Prepara para o batom","Suave"],"Massaja nos lábios com o dedo e retira com água. A seguir, o bálsamo.","Cristais de açúcar e manteiga de karité."],
"Bálsamo de Manteiga de Karité Satin Lips":["Passo 2: hidrata e acalma os lábios.",["Lábios confortáveis","Toque acetinado","Nutre"],"Depois do esfoliante ou sempre que sentires os lábios secos.","Manteiga de karité e jojoba."],
"Conjunto Satin Lips Karité":["Os dois passos para lábios macios: esfoliante e bálsamo.",["Retira as peles secas","Hidrata a fundo","Boa ideia de presente"],"Primeiro o esfoliante, retira com água, e depois o bálsamo.","Cristais de açúcar e manteiga de karité."],
"Lápis de Lábios Waterproof":["Contorna e preenche os lábios, e ajuda o batom a não fugir.",["À prova de água","Acabamento mate suave","Com afiador incorporado"],"Contorna e preenche. Usa sozinho, por baixo do batom ou com brilho.","Ácido hialurónico e vitamina E."],
"Máscara Lash Intensity, preto":["Dá volume e comprimento com uma só máscara.",["Pestanas mais grossas","Pestanas mais longas","Escova de duplo efeito"],"Da raiz às pontas, em ziguezague. Duas camadas para um efeito mais intenso."],
"Máscara Lash Love, preto":["Define, separa e dá volume, com acabamento natural.",["Pestanas separadas","Aspeto natural","Resistente à água"],"Da raiz às pontas, em ziguezague."],
"Máscara Lash Love Fanorama, preto":["Abre as pestanas em leque, para um olhar maior.",["Levanta","Separa","Resistente à água"],"Da raiz às pontas. Usa a ponta da escova nas pestanas mais pequenas."],
"Máscara Lash Love Fanorama Define+Lift":["Curva, levanta e define as pestanas para todos os dias.",["Sem grumos","Não descama nem borra","Efeito de ponta a ponta"],"Da raiz às pontas, até teres o efeito que queres."],
"Máscara Great Heights":["Alonga as pestanas, até as mais pequenas.",["Podes fazer várias camadas","Separa sem grumos","Não borra"],"Da base às pontas, com movimentos longos. Junta uma segunda camada para alongar mais."],
"Máscara Great Heights Waterproof, preto":["A Great Heights à prova de água, para dias de calor, praia ou emoção.",["Alonga","À prova de água","Podes fazer várias camadas"],"Da base às pontas, com movimentos longos. Tira com o Desmaquilhante de Olhos."],
"Máscara Ultimate":["Muito volume, para um olhar marcado.",["Efeito intenso","Em preto ou castanho"],"Da raiz às pontas, em ziguezague."],
"Sombra de Olhos Chromafusion":["Cor intensa para os olhos, uma a uma. Podes montar a tua paleta.",["Toque de seda","Cor duradoura","Desliza de forma uniforme"],"Com o Pincel para Sombras, na pálpebra. Cabe na Petite Palette e na Perfect Palette."],
"Sombra Mate em Stick":["Sombra cremosa em bastão: aplica e esfuma com o dedo.",["Acabamento mate","Resiste a vincos","Serve também de delineado esfumado"],"Na pálpebra, esfumada com o dedo ou um pincel. A ponta inclinada define o côncavo."],
"Paleta de Sombras":["Seis sombras num estojo, para criar vários visuais.",["Mate, brilhante e metálico","Outer Glow: tons do nascer do sol","Inner Fire: tons do pôr do sol"],"Uma cor sozinha para o dia a dia, ou várias para um olhar mais marcado.","","Edição limitada, enquanto houver stock."],
"Lápis de Olhos Waterproof":["Contorna os olhos, com um traço suave ou marcado.",["À prova de água","Não borra","Com afiador incorporado"],"Junto às pestanas. Para um efeito esfumado, esbate logo a seguir."],
"Eyeliner Líquido Waterproof, preto":["Traço preto preciso, fino ou largo.",["Resiste a lágrimas e suor","Ponta de precisão","Seca depressa"],"Junto às pestanas, do canto interno para o externo. Deixa secar."],
"Lápis de Sobrancelhas":["Desenha traços finos que parecem pelos.",["Ponta muito fina","Aspeto natural","Fácil de controlar"],"Traços curtos, no sentido do pelo. Escolhe o tom mais próximo do teu cabelo."],
"Volumizing Tint para Sobrancelhas":["Gel com cor que preenche e fixa as sobrancelhas finas ou com falhas.",["Dá volume","Cor duradoura","Com microfibras"],"Tira o excesso e aplica da zona mais grossa para a mais fina, com movimentos curtos para cima.","","Edição especial, enquanto houver stock."],
"Kit para Sobrancelhas, Brunette":["Tudo para as sobrancelhas num estojo: cera, pó, iluminador e pincéis.",["Define","Preenche","Ilumina por baixo do arco"],"Fixa com a cera, preenche com o pó e ilumina por baixo do arco.","","Edição limitada."],
"Desmaquilhante de Olhos":["Tira a maquilhagem dos olhos, até a máscara à prova de água.",["Não deixa a pele oleosa","Serve olhos sensíveis","Serve quem usa lentes de contacto"],"Agita, põe num disco de algodão, pressiona sobre o olho fechado e desliza para baixo, sem esfregar."],
"Live Fearlessly":["Perfume intenso e quente, para quem gosta de marcar presença.",["Gengibre","Rosa negra","Feijão tonka"],"Nos pulsos, no pescoço e atrás das orelhas, sem esfregar."],
"Love Fearlessly":["Perfume floral e sofisticado.",["Saída: baga rosa, cardamomo e bergamota","Coração: jasmim e peónia","Fundo: patchouli, sândalo e almíscar"],"Nos pulsos, no pescoço e atrás das orelhas, sem esfregar."],
"Belara":["Perfume floral e cremoso, equilibrado.",["Saída: figo e flor de lótus","Coração: campânula branca e acácia","Fundo: sândalo e almíscar"],"Nos pulsos, no pescoço e atrás das orelhas, sem esfregar."],
"If You Believe":["Perfume floral cítrico com um toque de madeira.",["Saída: lima, bergamota, nectarina e flor de maçã","Coração: morango, violeta e muguet rosa","Fundo: âmbar, cedro e sândalo"],"Nos pulsos, no pescoço e atrás das orelhas. Junta o Body Soufflé para reforçar o aroma."],
"Confidently You":["Perfume frutado e doce, para qualquer ocasião.",["Saída: tangerina, bergamota e pera","Coração: jasmim, cassis e rosa","Fundo: âmbar, sândalo e baunilha"],"Nos pulsos, no pescoço e atrás das orelhas, sem esfregar."],
"MK High Intensity":["Colónia de homem quente e intensa, da família do âmbar.",["Saída: funcho preto e salva","Coração: chá preto e folha de violeta","Fundo: madeira e âmbar"],"No pescoço, no peito e nos pulsos, sem esfregar."],
"MK High Intensity Sport":["Colónia de homem fresca e energética.",["Saída: bagas de gin e bergamota","Coração: cardamomo, menta e pimenta","Fundo: bétula e âmbar"],"No pescoço, no peito e nos pulsos, sem esfregar."],
"MK High Intensity Ocean":["Colónia de homem com cheiro a mar e citrinos.",["Saída: brisa do mar, tangerina verde e gengibre","Coração: noz-moscada e gerânio","Fundo: patchouli, musgo e âmbar branco"],"No pescoço, no peito e nos pulsos, sem esfregar."],
"Cityscape Homem":["Água de colónia elegante e discreta.",["Saída: bergamota e lavanda","Coração: acorde de barril de uísque e flor de laranjeira","Fundo: cedro e rosa"],"No pescoço, no peito e nos pulsos, sem esfregar."],
"True Optimism":["Perfume de homem luminoso e leve.",["Saída: citrinos e frutas doces","Coração: cipreste e flores frescas","Fundo: vetiver"],"Nos pontos de pulso: pescoço, pulsos e parte de trás do joelho."],
"Leite de Limpeza MKMen":["Limpa a pele e a barba, tira o excesso de oleosidade e prepara para o barbear.",["Limpa os poros a fundo","Não deixa a pele repuxada","Reduz o brilho"],"De manhã e à noite, no rosto húmido. Passa por água."],
"Esfoliante Facial MKMen":["Esfoliante que deixa a pele limpa e suave.",["Pele macia","Sensação energizante","Aroma fresco"],"1 a 3 vezes por semana, depois da limpeza, na pele molhada, em círculos. Passa por água morna.","","Edição especial, enquanto houver stock."],
"Creme de Barbear Hidratante MKMen":["Espuma de barbear e cuidado calmante num só creme.",["Ajuda a proteger da irritação da lâmina","Amacia o pelo","Sensação fresca"],"Na pele limpa e húmida. Faz espuma, barbeia e passa por água."],
"Hidratante Ultimate MKMen":["Hidrata e cuida da pele do homem, sem a deixar oleosa.",["Ajuda a acalmar depois do barbear","Antioxidante","Não é oleoso"],"De manhã e à noite, depois da limpeza ou do barbear. De manhã, junta protetor solar.","Glicerina, betaína, resveratrol e extrato de plâncton."],
"Conjunto Milagroso TimeWise":["A rotina completa de 5 produtos para os primeiros sinais de idade.",["Leite de Limpeza 4 em 1","Hidratante Antioxidante","Loção de Dia FPS 30","Loção de Noite","Creme de Olhos"],"Manhã: limpeza, hidratante, loção de dia e creme de olhos. Noite: limpeza, loção de noite, hidratante e creme de olhos.","Complexo 3D TimeWise: resveratrol, vitamina B3 e um péptido."],
"Conjunto Milagroso TimeWise + Base":["A rotina TimeWise completa, com uma base 3D à tua escolha.",["Os 5 produtos do Conjunto Milagroso","Base 3D mate ou luminosa","Diz-me o teu tom na encomenda"],"Manhã: limpeza, hidratante, loção de dia, creme de olhos e base. Noite: limpeza, loção de noite, hidratante e creme de olhos.","Complexo 3D TimeWise: resveratrol, vitamina B3 e um péptido."],
"Conjunto TimeWise Repair Volu-Firm":["A rotina completa de 5 produtos para rugas marcadas e falta de firmeza.",["Espuma de Limpeza","Sérum Refirmante","Creme de Dia FPS 30","Cuidado de Noite","Creme Renovador de Olhos"],"Manhã: espuma, sérum, creme de dia e creme de olhos. Noite: espuma, sérum, cuidado de noite e creme de olhos.","Complexo Volu-Firm; retinoide no cuidado de noite.","O Cuidado de Noite tem retinoide: não uses na gravidez, se estás a tentar engravidar ou a amamentar sem falares com o teu médico."],
"Conjunto Mary Kay Skin Care":["A rotina simples para começar: limpar, esfoliar, tonificar e hidratar.",["Gel de Limpeza","Esfoliante","Tónico de Equilíbrio","Creme Hidratante"],"De manhã e à noite: limpeza, tónico e creme. O esfoliante entra 2 a 3 vezes por semana, antes do tónico. De manhã, junta protetor solar. Escolhe a versão hidratante (normal/seca) ou a matificante (mista/oleosa)."],
"Conjunto Brilho Perfeito":["Duas fórmulas para pele baça, com manchas ou tom irregular.",["Booster Ferúlico + Niacinamida","Sérum Renovador C + E","Mais luminosidade e uniformidade"],"De manhã e à noite, depois da limpeza: primeiro o booster, depois o sérum e o hidratante. De manhã, protetor solar.","Vitamina C, ácido ferúlico e niacinamida."],
"Conjunto Micro Dermoabrasivo Extra":["Dois passos para uma pele lisa e com poros menos visíveis.",["Passo 1: Refinar, esfolia","Passo 2: Redutor de Poros, acalma","Para todos os tipos de pele"],"2 a 3 vezes por semana. Depois de limpar, aplica o Refinar, passa por água e segue com o Redutor de Poros.","Alumina, um esfoliante fino.","Espera 2 dias entre aplicações do Refinar. Não uses com produtos para borbulhas."],
"Conjunto Sistema Clear Proof":["O sistema para pele oleosa ou com tendência para borbulhas.",["Gel de Limpeza","Máscara de Carvão","Spot Solution","Hidratante Isento de Óleo"],"Limpa, trata a borbulha com a Spot Solution e hidrata. A máscara é 2 a 3 vezes por semana. De manhã, junta protetor solar.","Ácido salicílico, carvão ativado e argilas.","Se as borbulhas são muitas ou dolorosas, fala com um médico."],
"Conjunto Satin Hands, chá branco e citrinos":["Um spa para as mãos em 3 passos.",["Suavizante protetor","Esfoliante de karité","Creme de mãos","Boa ideia de presente"],"Massaja o suavizante, junta o esfoliante e passa por água. Termina com o creme.","Manteiga de karité, com aroma a chá branco e citrinos."],
"Conjunto de Corpo Satin Body":["A rotina de banho com karité, para pele macia dos ombros aos pés.",["Gel de duche","Esfoliante","Loção de corpo"],"No duche, o gel e o esfoliante. Depois de secar, a loção.","Manteiga de karité."],
"Conjunto MK Men":["Os três essenciais do homem: limpar, barbear e hidratar.",["Leite de Limpeza","Creme de Barbear Hidratante","Hidratante Ultimate","Boa ideia de presente"],"Limpa, barbeia e hidrata. De manhã, junta protetor solar.","Resveratrol e extrato de plâncton no hidratante."],
"Pincel para Base Líquida":["Espalha a base de forma uniforme, com acabamento natural.",["Topo inclinado, chega a todo o rosto","Cerdas sintéticas","Para bases leves ou cremosas"],"Do centro do rosto para fora. Lava a cada 7 a 10 dias."],
"Pincel para Pós":["Aplica o pó no rosto todo, depressa e sem marcas.",["Ponta arredondada","Cerdas sintéticas","Pega confortável"],"Sacode o excesso e aplica em toques leves. Lava a cada 7 a 10 dias."],
"Pincel para Blush":["Aplica e esbate o blush sem deixar marcas.",["Três usos: aplicar, esculpir e realçar","Cerdas sintéticas","Para pó, creme ou líquido"],"Com o lado inclinado, nas maçãs do rosto. Lava a cada 7 a 10 dias."],
"Pincel Compacto para Blush":["Pincel pequeno e angular para blush, contorno e iluminador.",["Cabe na Perfect Palette","Bom para retoques"],"Nas maçãs do rosto, esbatido para cima. Lava a cada 7 a 10 dias."],
"Pincel para Sombras de Olhos":["Aplica e esbate a sombra na pálpebra.",["Forma cónica","Cerdas flexíveis","Disfarça os traços duros"],"Aplica na pálpebra e esbate no côncavo. Lava a cada 7 a 10 dias."],
"Pincel para Olhos Esfumados":["Esfuma junto às pestanas e dá detalhe.",["Ponta cónica e densa","Chega às zonas pequenas","Cerdas sintéticas"],"Esbate o lápis ou a sombra junto às pestanas. Lava a cada 7 a 10 dias."],
"Pincel para Sobrancelhas":["Duas pontas: escova para pentear e pincel inclinado para preencher.",["Serve para pó e creme","Também aplica eyeliner","Traço preciso"],"Penteia, preenche com traços curtos e volta a pentear. Lava a cada 7 a 10 dias."],
"Coleção de Pincéis, com bolsa":["Cinco pincéis para a maquilhagem completa, com bolsa.",["Blush, pó, sombra, dobra do olho e sobrancelhas","Cerdas sintéticas","Boa ideia de presente"],"Um pincel para cada passo. Lava-os a cada 7 a 10 dias e deixa secar bem."],
"Esponja para o Rosto":["Esponja reutilizável para aplicar, esbater e fixar a maquilhagem.",["Sem látex","Chega aos cantos difíceis","Aplicação suave"],"Húmida para um acabamento natural, seca para mais cobertura. Aplica com toques leves. Lava com frequência e deixa secar."],
"Aplicador de Silicone":["Espalha as máscaras de rosto sem sujar as mãos nem desperdiçar.",["Camada uniforme","Fácil de lavar","Bom com a Máscara de Carvão"],"Tira a máscara com o aplicador e espalha no rosto. Lava depois de usar.","","Edição especial, enquanto houver stock."],
"Perfect Palette, estojo":["Estojo vazio para juntares os teus produtos preferidos e retocares em qualquer lado.",["Escolhes tu o que leva","Leva pó, blush, sombras e pincéis compactos","Recarregável"],"Encaixa as cores que queres e troca quando acabarem."],
"Petite Palette, estojo":["Estojo pequeno para quatro sombras Chromafusion.",["Tampa transparente","Base magnética","Recarregável"],"Escolhe quatro sombras e encaixa."],
"Bolsa Roller Bag, vazia":["Bolsa de viagem que se desenrola, para levares os teus cuidados e maquilhagem.",["Arruma tudo num só sítio","Fecha enrolada","Vem vazia"],"Desenrola para veres tudo e enrola para viajar."]
};
// Enquadramento de cada fotografia: [ampliação, desvio x, desvio y, brilho do fundo ou "f" se a fotografia tem cenário]. Sem entrada, usa o normal.
const ZM={"Leite de Limpeza 4 em 1 TimeWise":[1.08,1,-1],
"Espuma de Limpeza TimeWise Repair Volu-Firm":[1.05,-1,2],
"Gel de Limpeza Hidratante, pele normal/seca":[1.15,0,0],
"Gel de Limpeza Matificante, pele mista/oleosa":[1.15,0,0],
"Gel de Limpeza Clear Proof":[1.11,1,3],
"Bálsamo de Limpeza MK K-Beauty":[1.9,1,-4],
"Água Micelar":[1.02,0,-2],
"Esfoliante Mary Kay Skin Care":[1.19,1,0,1.138],
"Tónico de Equilíbrio Mary Kay Skin Care":[1.28,1,4],
"Hidratante Antioxidante TimeWise":[1.11,0,-3],
"Loção de Dia TimeWise FPS 30":[1.16,0,-1],
"Loção de Noite TimeWise":[1.17,0,-6],
"Creme de Dia TimeWise Repair Volu-Firm FPS 30":[1.34,0,-4],
"Cuidado de Noite TimeWise Repair Volu-Firm":[1.59,-1,1,1.138],
"Creme Hidratante Skin Care, pele normal/seca":[1.25,2,3],
"Creme Hidratante Matificante, pele mista/oleosa":[1.25,2,3],
"Creme Extra Hidratante, pele seca":[1.42,0,0],
"Gel Hidratante Sem Óleo, pele mista/oleosa":[1.5,0,2],
"Creme Noite Extra Emoliente, pele muito seca":[1.17,1,2],
"Hidratante Isento de Óleo Clear Proof":[1.08,1,3],
"Restaurador de Barreira 1:1:3 Clinical Solutions":[1.12,0,2],
"Óleo Nutritivo":[1.39,2,6],
"Sérum Renovador C + E TimeWise":[1.14,0,5],
"Sérum Refirmante TimeWise Repair Volu-Firm":[1.05,0,0],
"Booster Ferúlico + Niacinamida Iluminador":[1.04,0,-3,1.128],
"Booster C + Resveratrol":[1.09,6,-5,1.128],
"Booster PHA + AHA Renovador":[1.04,0,-3,1.128],
"Booster AH + Ceramida Hidratante":[1.09,6,-5,1.128],
"Retinol 0.3 Clinical Solutions":[1.31,4,2],
"Limitador de Rugas de Expressão Clinical Solutions":[1.07,2,-2],
"Micro Dermoabrasivo Refinar":[1.5,1,0,1.138],
"Micro Dermoabrasivo Redutor de Poros":[1.42,-1,-2,1.138],
"Máscara de Carvão Limpeza Profunda":[1.08,0,3],
"Máscara Hidratante":[1.23,1,-2],
"Máscara Lifting Bio-Cellulose TimeWise Repair":[1.15,0,0],
"Peeling Facial Revealing Radiance TimeWise Repair":[1.31,1,-2],
"Creme de Preenchimento Profundo Volu-Fill":[1.07,1,4],
"Patch Facial com Gel de Caracol MK K-Beauty":[1.9,-1,-9],
"Spot Solution Clear Proof":[1.25,0,-1],
"Escova de Limpeza Skinvigorate Duo":[1.24,0,3],
"Creme de Olhos TimeWise":[1.11,0,-4],
"Creme Renovador de Olhos TimeWise Repair Volu-Firm":[1.24,1,4],
"Bandas em Gel para os Olhos":[1.55,-1,3,1.128],
"Máscara Suavizante para os Olhos":[1.55,-1,3,1.128],
"Protetor Solar FPS 50+, rosto e corpo":[1.07,0,0],
"Protetor Solar Facial Mineral FPS 30":[1.02,0,-2],
"Gel After Sun":[1.11,-1,3],
"Gel de Duche de Karité Satin Body":[1.17,0,-3],
"Esfoliante Revigorante de Karité Satin Body":[1.2,0,-3],
"Loção Sedosa de Karité Satin Body":[1.2,0,-3],
"Loção Tonificadora TimeWise Body Targeted-Action":[1.19,0,1],
"Spray Perfumado Flor de Lótus & Bambu":[1.17,-1,1],
"Body Soufflé If You Believe":[1.72,0,-2],
"Creme Nutritivo de Karité Satin Hands, sem fragrância":[1.18,0,0],
"Base Mate 3D TimeWise":[1.3,1,-5],
"Base Luminosa 3D TimeWise":[1.3,1,-5],
"Primário para Base FPS 15":[1.11,0,-5],
"Corretor Multi-benefícios":[1.09,2,1],
"Corretor para Olhos":[1.09,2,1],
"Pó Finalizador Sedoso":[1.46,1,-1],
"Pó Solto Translúcido":[1.64,0,1],
"Blush Chromafusion":[1.49,0,0,1.128],
"Blush em Stick Pink Changing Lives":[1.2,1,-3],
"Contour Chromafusion":[1.49,0,0,1.128],
"Iluminador Chromafusion":[1.49,0,0,1.128],
"Batom em Gel Semi-Mate":[1.1,3,4],
"Batom em Gel Semi-Brilho":[1.11,-2,3],
"Batom de Hidratação Suprema":[1.36,1,4],
"Brilho de Lábios Unlimited":[1.1,0,4],
"Brilho de Lábios Colorido":[1.12,1,-1],
"Bálsamo Labial Hidratante":[1.3,0,-6],
"Esfoliante de Lábios Satin Lips":[1.9,1,-2],
"Bálsamo de Manteiga de Karité Satin Lips":[1.4,0,-3],
"Conjunto Satin Lips Karité":[1.23,0,-2,1.128],
"Lápis de Lábios Waterproof":[1.13,0,2],
"Máscara Lash Intensity, preto":[1.28,0,-4],
"Máscara Lash Love, preto":[1.1,0,0],
"Máscara Lash Love Fanorama, preto":[1.02,0,-1],
"Máscara Lash Love Fanorama Define+Lift":[1.12,1,2],
"Máscara Great Heights":[1.05,1,-3],
"Máscara Great Heights Waterproof, preto":[1.09,-2,-1],
"Máscara Ultimate":[1.11,-1,1,1.138],
"Sombra de Olhos Chromafusion":[1.11,0,-1],
"Sombra Mate em Stick":[1.14,1,1],
"Paleta de Sombras":[1.44,-1,8],
"Lápis de Olhos Waterproof":[1.07,1,0],
"Eyeliner Líquido Waterproof, preto":[1.03,3,-1],
"Lápis de Sobrancelhas":[1.21,-1,0],
"Volumizing Tint para Sobrancelhas":[1.24,0,-8],
"Kit para Sobrancelhas, Brunette":[1.1,-2,-2],
"Desmaquilhante de Olhos":[1.15,4,-2],
"Live Fearlessly":[1.06,0,2],
"Love Fearlessly":[1.17,0,2],
"Belara":[1.07,0,1],
"If You Believe":[1.02,1,-2],
"Confidently You":[1.09,0,-4],
"MK High Intensity":[1.14,1,1],
"MK High Intensity Sport":[1.06,0,4],
"MK High Intensity Ocean":[1.29,0,-3],
"Cityscape Homem":[1.39,1,8],
"True Optimism":[1.33,0,-7],
"Leite de Limpeza MKMen":[1.27,0,3],
"Esfoliante Facial MKMen":[1.09,1,1],
"Creme de Barbear Hidratante MKMen":[1.04,0,0],
"Hidratante Ultimate MKMen":[1.36,1,6],
"Conjunto Milagroso TimeWise":[1.31,-3,2,"f"],
"Conjunto Milagroso TimeWise + Base":[1.31,-3,2,"f"],
"Conjunto TimeWise Repair Volu-Firm":[1.31,0,-3],
"Conjunto Mary Kay Skin Care":[0.99,0,-6],
"Conjunto Brilho Perfeito":[0.97,-2,0,"f"],
"Conjunto Micro Dermoabrasivo Extra":[1.37,0,-1],
"Conjunto Sistema Clear Proof":[1.11,0,-9],
"Conjunto Satin Hands, chá branco e citrinos":[0.99,1,-1],
"Conjunto de Corpo Satin Body":[1.52,1,0],
"Conjunto MK Men":[1.86,0,-2],
"Pincel para Base Líquida":[1.29,2,-4],
"Pincel para Pós":[1.01,2,0],
"Pincel para Blush":[1.02,1,0],
"Pincel Compacto para Blush":[1.28,-4,1],
"Pincel para Sombras de Olhos":[1.01,0,0],
"Pincel para Olhos Esfumados":[1.02,1,0],
"Pincel para Sobrancelhas":[1.23,-1,-2],
"Coleção de Pincéis, com bolsa":[1.14,4,7],
"Esponja para o Rosto":[1.25,0,-4],
"Aplicador de Silicone":[1.23,-1,-3],
"Perfect Palette, estojo":[1.6,-1,-2],
"Petite Palette, estojo":[1.39,-1,0],
"Bolsa Roller Bag, vazia":[1.42,-2,-1]};

// Abre sempre a versão segura do site.
if(location.protocol==='http:'&&/locadiacruz\.pt$/.test(location.hostname))location.replace('https:'+location.href.slice(5));
// Novidades: produtos que o site oficial mostra em Novidades. FAV: os favoritos da Locadia, escolhidos por ela (vazio = a secção não aparece).
const NV=['Bálsamo Labial Hidratante','Bálsamo de Limpeza MK K-Beauty','Patch Facial com Gel de Caracol MK K-Beauty','Body Soufflé If You Believe','True Optimism','Esponja para o Rosto','Base Mate 3D TimeWise','Base Luminosa 3D TimeWise'],FAV=['Conjunto Milagroso TimeWise','Retinol 0.3 Clinical Solutions','Conjunto Brilho Perfeito','Booster C + Resveratrol','Booster Ferúlico + Niacinamida Iluminador','Booster AH + Ceramida Hidratante','Booster PHA + AHA Renovador','Conjunto Micro Dermoabrasivo Extra','Bálsamo de Limpeza MK K-Beauty','Patch Facial com Gel de Caracol MK K-Beauty'];
const IC={estrela:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z"/></svg>`,mais:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,lua:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/></svg>`,lupa:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/></svg>`,saco:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.500 8h13l1 12.500h-15z"/><path d="M9 10.500V7a3 3 0 0 1 6 0v3.500"/></svg>`,menu:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>`,x:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,seta:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`,wa:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.300-4A8 8 0 1 1 8.300 19z"/><path d="M9 9.500c.3 2.700 2.600 5 5.300 5.300"/></svg>`,casa:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.500L12 4l8 7.500V20H4z"/><path d="M10 20v-5.500h4V20"/></svg>`,frasco:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.500 3h5v4h-5zM7 10.500Q7 7 10 7h4q3 0 3 3.500V21H7z"/><path d="M7 13.500h10"/></svg>`,sol:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18M6.500 18a5.500 5.500 0 0 1 11 0M12 5v3.500M4.500 9.500l2 1.800M19.500 9.500l-2 1.800"/></svg>`,brilho:`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.900 5.100L19 10l-5.100 1.900L12 17l-1.900-5.100L5 10l5.100-1.900z"/><path d="M19 16v4M17 18h4"/></svg>`},LIM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sl=x=>nd(x).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),q=(s,e=document)=>e.querySelector(s),qa=(s,e=document)=>[...e.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wa=t=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`,por=n=>W.find(w=>w.n===n),PS=Object.fromEntries(W.map(w=>[sl(w.n),w]));
W.forEach(w=>{w.s=sl(w.n);w.g=K[w.i][4].find(z=>z[1].some(p=>p[0]===w.n))[0];w.k=sl(K[w.i][0]);w.f=FI[w.n]||[DS[w.n]||K[w.i][1],[]];w.nv=NV.includes(w.n)});
const gr=(u,m='Hero')=>u.replace('/HeroList/','/'+m+'/');
// Se uma fotografia grande falhar, usa a pequena; se essa falhar, esconde-a.
addEventListener('error',v=>{const e=v.target;if(e.tagName!=='IMG'||e.closest('#zoom'))return;const u=e.dataset.p;if(u&&e.getAttribute('src')!==u)e.src=u;else e.style.visibility='hidden'},true);
const zm=w=>{const z=ZM[w.n];return z?z[3]==='f'?'class="fu"':`style="--z:${z[0]};--x:${z[1]}%;--y:${z[2]}%${z[3]?`;--b:${z[3]}`:''}"`:''};
const img=(w,c,t=180,m='HeroList',x='')=>{const u=ft(w,c);return `<img src="${gr(u,m)}" data-p="${u}" alt="" width="${t}" height="${t}" loading="lazy" decoding="async" ${zm(w)} ${x}>`};
const pele=w=>w.c&&/Seca|Oleosa/i.test(w.c.join()),cor=w=>w.c&&!pele(w),rotC=w=>pele(w)?'Escolhe o teu tipo de pele':w.n==='Blush em Stick Pink Changing Lives'?'Cor':'Escolhe a cor';
const mui=w=>w.c.length>10;
const unica=w=>!w.c||w.c.length===1;

// ——— Carrinho: guardado só no aparelho de quem visita ———
let C=[];const CH='lc-carrinho';
// Só aceita do aparelho o que existe no catálogo: tudo o resto é ignorado.
const lim0=t=>{try{return JSON.parse(t||'[]').filter(x=>Array.isArray(x)&&Object.hasOwn(PS,x[0])&&Number.isInteger(x[2])&&x[2]>0&&x[2]<21&&(!x[1]||x[1]===AJ||(PS[x[0]].c||[]).includes(x[1]))).map(x=>[x[0],x[1]||'',x[2]])}catch{return[]}},lerS=k=>{try{return localStorage.getItem(k)}catch{return null}};C=lim0(lerS(CH));
const gua=()=>{try{localStorage.setItem(CH,JSON.stringify(C))}catch{}const n=C.reduce((a,x)=>a+x[2],0);qa('.qt:not(.qe)').forEach(e=>{e.hidden=!n;e.textContent=n});q('#ct').setAttribute('aria-label',n?`Carrinho, ${n} ${n===1?'produto':'produtos'}`:'Carrinho')};
const por1=(w,c,n=1,cal)=>{c=c||(w.c?.length===1?w.c[0]:'');const x=C.find(y=>y[0]===w.s&&y[1]===c);x?x[2]=Math.min(20,x[2]+n):C.push([w.s,c,n]);gua();if(!cal){qa('.qt:not(.qe)').forEach(e=>{e.classList.remove('pu');void e.offsetWidth;e.classList.add('pu')});avisa('Está no carrinho.','<a href="#/carrinho">Ver carrinho</a>')}};
const soma=()=>{let t=0,d=false;C.forEach(([s,c,n])=>{const [v,de]=pr(PS[s],c);v==null?d=true:(t+=v*n,d=d||de)});return[t,d]};
let avT;const avisa=(t,h='')=>{const a=q('#aviso');a.innerHTML=`<span>${t}</span>${h}`;a.classList.add('on');clearTimeout(avT);avT=setTimeout(()=>a.classList.remove('on'),3600)};
const voa=e=>{if(LIM||!e)return;const a=e.getBoundingClientRect(),d=qa('#nv [data-n=carrinho],#ct').find(x=>x.offsetParent!==null&&x.getBoundingClientRect().width&&getComputedStyle(x.parentElement).display!=='none'),b=(d||q('#ct')).getBoundingClientRect(),c=e.cloneNode();c.className='';Object.assign(c.style,{position:'fixed',zIndex:60,left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',objectFit:'contain',pointerEvents:'none',mixBlendMode:'multiply'});document.body.append(c);const x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2;c.animate([{transform:'none',opacity:1},{transform:`translate(${x*.45}px,${Math.min(y*.2,-50)}px) scale(.6)`,opacity:.95,offset:.45},{transform:`translate(${x}px,${y}px) scale(.08)`,opacity:.3}],{duration:620,easing:'cubic-bezier(.4,0,.3,1)'}).finished.finally(()=>c.remove())};

// ——— A lista de cada cliente (estrelas): guardada só no aparelho dela ———
const EH='lc-lista',lim1=t=>{try{return[...new Set(JSON.parse(t||'[]'))].filter(s=>typeof s==='string'&&Object.hasOwn(PS,s))}catch{return[]}};let EL=lim1(lerS(EH));
const estr=()=>{qa('[data-est]').forEach(b=>{const o=EL.includes(b.dataset.est);b.setAttribute('aria-pressed',o)});qa('.qe').forEach(e=>{e.hidden=!EL.length;e.textContent=EL.length})};
const guaE=()=>{try{localStorage.setItem(EH,JSON.stringify(EL))}catch{}estr()};
const estB=w=>`<button class="est" type="button" data-est="${w.s}" aria-pressed="${EL.includes(w.s)}" aria-label="Guardar ${w.n} na minha lista">${IC.estrela}</button>`;
const ligL=()=>`${location.origin}${location.pathname}#/lista?l=${EL.join('.')}`;
const minha=p=>{const nv=(p||'').split('.').filter(s=>Object.hasOwn(PS,s)&&!EL.includes(s)),l=EL.map(s=>PS[s]),t=l.reduce((a,w)=>a+(pr(w)[0]||0),0);q('#lis').innerHTML=(nv.length?`<div class="caixa" style="margin-bottom:22px"><h2 style="font-size:22px">Abriste uma lista guardada</h2><p>${nv.length===1?'Tem 1 produto':`Tem ${nv.length} produtos`} que ainda não está${nv.length===1?'':'o'} nesta lista.</p><div class="acts"><button class="btn" type="button" data-gl="${nv.join('.')}">Guardar na minha lista</button></div></div>`:'')+(l.length?`<div class="barra"><span>${l.length} ${l.length===1?'produto':'produtos'} · ${l.some(w=>pr(w)[1])?'desde ':''}${eu(t)}</span></div><div class="grelha">${l.map(cartao).join('')}</div><div class="acts" style="margin-top:30px"><button class="btn" type="button" data-lt>Juntar tudo ao carrinho</button><a class="btn ln" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('A minha lista de produtos da Locadia Cruz: '+ligL())}">${IC.wa}Guardar no meu WhatsApp</a></div><p class="nota">Só tu vês esta lista. Fica guardada neste telemóvel, neste navegador. Alguns telemóveis apagam-na se não abrires o site durante uns dias. Para não a perderes, guarda-a no teu WhatsApp.</p>`:nv.length?'':`<div class="vazio"><h2>Ainda não tens favoritos</h2><p>Toca na estrela dos produtos de que gostas. Ficam aqui à tua espera.</p><div class="acts"><a class="btn" href="#/produtos">Ver produtos</a></div></div>`)};

// ——— Cartão ———
const cartao=w=>`<article class="cart" data-s="${w.s}"><a href="#/produto/${w.s}"><span class="arco">${img(w)}${w.nv?'<span class="tag">Novidade</span>':''}</span><h3>${w.n}</h3><p class="sv">${w.f[0]}</p></a>${estB(w)}<div class="pe"><span class="pv">${pt(w)}${cor(w)&&w.c.length>1?`<br>${w.c.length} cores`:''}</span>${unica(w)?`<button class="mais" type="button" data-mais="${w.s}" aria-label="Juntar ${w.n} ao carrinho">${IC.mais}</button>`:`<a class="mais cor" href="#/produto/${w.s}" aria-label="Escolher ${pele(w)?'o tipo de pele':'a cor'} de ${w.n}">${IC.seta}</a>`}</div></article>`;
const tambem=l=>`<div class="lp">${l.map(w=>`<a href="#/produto/${w.s}"><span class="arco">${img(w,0,54)}</span><span>${w.n}<small class="pv">${pt(w)}</small></span>${IC.seta}</a>`).join('')}</div>`;

// ——— Página de produtos ———
const SIN={rimel:'mascara pestanas',baton:'batom',acne:'borbulhas',espinhas:'borbulhas',hidratar:'hidrat',vermelho:'red',cereja:'cherry',castanho:'brown',preto:'black',coral:'coral',malva:'mauve',ameixa:'plum',perfumes:'perfume',colonia:'colonia',sobrancelha:'sobrancelhas',olheira:'olheiras',ruga:'rugas',mancha:'manchas',presente:'presente',prenda:'presente',fundacao:'base',locao:'locao',protetor:'solar',protector:'solar',sol:'solar',barba:'barbear',make:'maquilhagem'};
W.forEach(w=>{w.x=nd([w.n,w.g,K[w.i][0],w.f[0],(w.f[1]||[]).join(' '),w.f[3]||'',(w.c||[]).join(' '),DS[w.n]||'',w.k==='fragrancias'?'perfume colonia fragrancia':''].join(' '));w.y=nd(w.n)});
const HO=new Set(['Conjunto MK Men',...['Irritação depois de barbear','Brilho e poros visíveis','Começar uma rotina simples','Rugas e pele cansada','Mãos secas e gretadas'].flatMap(k=>RC[k]||[])]);
const homem=w=>w.k==='homem'||w.g==='Para homem'||HO.has(w.n)||/Clear Proof|Protetor Solar|After Sun/.test(w.n),soH=w=>w.k==='homem'||w.g==='Para homem'||w.n==='Conjunto MK Men';
const LP=24;let E={},vis=LP;
const le=p=>({c:p.get('c')||'',g:p.get('g')||'',q:p.get('q')||'',o:p.get('o')||''}),url=e=>{const p=new URLSearchParams(Object.entries(e).filter(x=>x[1]));return '#/produtos'+(p.size?'?'+p:'')};
const procura=(l,t)=>{const a=nd(t).split(/[^a-z0-9+]+/).filter(x=>x.length>1&&!['de','do','da','para','com','os','as','um','uma','mary','kay'].includes(x));if(!a.length)return l;const tem=(t,y)=>t.includes(y)||(y.length>4&&t.includes(y.replace(/(es|s)$/,'')))||(SIN[y]&&SIN[y].split(' ').every(z=>t.includes(z))),p=(w,y)=>tem(w.y,y)?3:tem(w.x,y)?1:0,z=l.map(w=>[w,a.map(y=>p(w,y))]),s=x=>x[1].reduce((m,n)=>m+n,0),t2=z.filter(x=>x[1].every(Boolean));return(t2.length?t2:z.filter(x=>s(x)>2)).sort((a,b)=>s(b)-s(a)).map(x=>x[0])};
const lista=()=>{let l=W;if(E.g==='h')l=[...W.filter(soH),...W.filter(w=>homem(w)&&!soH(w))];if(E.g==='m')l=W.filter(w=>!soH(w));if(E.c==='novidades'||E.c==='favoritos')l=(E.c==='novidades'?NV:FAV).map(por).filter(w=>w&&l.includes(w));else if(E.c==='promocoes')l=l.filter(w=>pr(w)[2]);else if(E.c)l=l.filter(w=>w.k===E.c);if(E.q)l=procura(l,E.q);const v=w=>pr(w)[0]??1e9;if(E.o==='mb')l=[...l].sort((a,b)=>v(a)-v(b));if(E.o==='mc')l=[...l].sort((a,b)=>(pr(b)[0]??0)-(pr(a)[0]??0));if(E.o==='az')l=[...l].sort((a,b)=>a.n.localeCompare(b.n,'pt'));return l};
const TEMP=W.some(w=>pr(w)[2]);
q('#chips').innerHTML=[['','Tudo'],...(FAV.length?[['favoritos','Favoritos da Locadia']]:[]),['novidades','Novidades'],...(TEMP?[['promocoes','Promoções']]:[]),...K.map(k=>[sl(k[0]),k[0]])].map(x=>`<button class="chip" type="button" data-c="${x[0]}">${x[1]}</button>`).join('');
const pinta=()=>{const l=lista(),gp=!E.o&&!E.q&&E.g!=='h'&&E.c!=='novidades'&&E.c!=='favoritos'&&E.c!=='promocoes';let u='';q('#gr').innerHTML=l.length?l.slice(0,vis).map(w=>{const t=E.c?w.g:K[w.i][0];const h=gp&&t!==u?`<h2 class="gt">${t}</h2>`:'';u=t;return h+cartao(w)}).join(''):`<div class="vazio" style="grid-column:1/-1"><h2>Não encontrei</h2><p>Experimenta outra palavra ou pergunta-me. Eu procuro por ti.</p><div class="acts"><button class="btn ln" type="button" data-limpa>Ver todos</button><a class="btn" href="${wa(`Olá, Locadia! Procurei “${E.q}” no teu site e não encontrei. Podes ajudar-me?`)}" target="_blank" rel="noopener">Perguntar</a></div></div>`;
q('#pn').textContent=l.length?`${l.length} ${l.length===1?'produto':'produtos'}`:'';const f=l.length-vis;q('#vm').hidden=f<=0;q('#vm').textContent=`Mostrar mais ${Math.min(f,LP)}`;
qa('#chips .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===E.c));qa('#seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===E.g));q('#ord').value=E.o;if(q('#pq').value!==E.q&&document.activeElement!==q('#pq'))q('#pq').value=E.q;q('#px').hidden=!q('#pq').value};
const muda=(x,topo=1)=>{E={...E,...x};vis=LP;history.replaceState(history.state,'',url(E));ant=location.hash;pinta();const f=q('#filt');if(topo&&f.getBoundingClientRect().top<=62)scrollTo({top:q('#r-produtos .corpo').offsetTop-64,behavior:'instant'})};
q('#chips').onclick=e=>{const b=e.target.closest('[data-c]');if(b){muda({c:b.dataset.c});chipv()}};const chipv=()=>{const b=q('#chips [aria-pressed=true]'),c=q('#chips');if(b&&innerWidth<900)c.scrollTo({left:b.offsetLeft-c.offsetWidth/2+b.offsetWidth/2,behavior:LIM?'instant':'smooth'})};
q('#seg').onclick=e=>{const b=e.target.closest('[data-g]');if(b)muda({g:b.dataset.g})};q('#ord').onchange=e=>muda({o:e.target.value});
let pqT;q('#pq').oninput=()=>{clearTimeout(pqT);q('#px').hidden=!q('#pq').value;pqT=setTimeout(()=>muda({q:q('#pq').value.trim(),...(q('#pq').value.trim()?{c:''}:{})}),160)};q('#pq').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
q('#px').onclick=()=>{q('#pq').value='';muda({q:''});q('#pq').focus()};q('#vm').onclick=()=>{const n=vis;vis+=LP;pinta();qa('#gr .cart>a')[n]?.focus({preventScroll:true})};

// ——— Onde entra na rotina: [passo, de manhã, à noite, nota] ———
const PASSOS=['Limpar','Tratar','Hidratar','Proteger','Olhos'];
const DV=/Peeling|PHA|Refinar|Redutor|Máscara|Esfoliante|Bandas/;
const onde=w=>{if(w.k!=='cuidados-de-rosto'&&!(w.k==='homem'&&!/Barbear/.test(w.n)))return;const n=w.n;if(/After Sun|Skinvigorate/.test(n))return;const s=w.g==='Proteção solar'||/FPS/.test(n)?3:w.g==='Contorno dos olhos'?4:/Loção de Noite/.test(n)||['Séruns e boosters','Máscaras e tratamentos'].includes(w.g)||/Esfoliante|Tónico|Barreira/.test(n)?1:/Limpeza|Micelar/.test(n)?0:2;const no=/Noite|Retinol|PHA|Peeling/.test(n),di=s===3;const o=/Esfoliante Facial MKMen/.test(n)?'1 a 3 vezes por semana':/Lifting|Peeling|Bandas/.test(n)?'2 vezes por semana':/PHA|Refinar|Redutor|Carvão|Esfoliante Mary/.test(n)?'2 a 3 vezes por semana':/Máscara|Patch|Extra Hidratante|Preenchimento|Spot/.test(n)?'Quando precisares':'Todos os dias';return[s,!no,!di,o]};

// ——— Página do produto ———
let ac='',aq=1;
const combina=w=>{const s=new Set;for(const k in RC)if(k!=='A ordem certa da maquilhagem'&&RC[k].includes(w.n))RC[k].forEach(n=>s.add(n));W.filter(x=>x.g===w.g).forEach(x=>s.add(x.n));s.delete(w.n);const h=soH(w);return[...s].map(por).filter(x=>x&&(h||!soH(x))).slice(0,3)};
const ficha=(s,c)=>{const w=Object.hasOwn(PS,s||'')&&PS[s];if(!w)return false;ac=w.c?w.c.find(y=>sl(y)===c)||(w.c.length===1?w.c[0]:''):'';aq=1;const f=w.f,o=onde(w),P=w.k==='fragrancias',fo=ac||(w.c||[])[0];
q('#ficha').innerHTML=`<a class="volta" href="#/produtos?c=${w.k}" id="vt">← ${K[w.i][0]}</a><div class="prod"><div class="foto"><button type="button" class="arco" id="bz" aria-label="Ver a fotografia em grande">${img(w,fo,480,'Hero','id="pf" fetchpriority="high"').replace('loading="lazy"','')}${w.nv?'<span class="tag">Novidade</span>':''}</button><span class="lupa">${IC.lupa}</span>${estB(w)}</div>
<div><h1 tabindex="-1">${w.n}</h1><div class="pr" id="pp"></div><p class="serve">${f[0]}</p>
${w.c?`<fieldset class="cores"><legend>${rotC(w)}</legend><div class="op${pele(w)?' sem':mui(w)?' mui':''}">${w.c.map(y=>`<label><input type="radio" name="cor" value="${esc(y)}"${y===ac?' checked':''}>${pele(w)||mui(w)?'':img(w,y,54)}<span>${y}</span></label>`).join('')}${w.c.length>1?`<label class="aj"><input type="radio" name="cor" value="${AJ}"${ac===AJ?' checked':''}><span>${pele(w)?'Não sei. Ajuda-me':'Não sei. Ajuda-me a escolher'}</span></label>`:''}</div><p class="erro" id="ce" role="alert"></p></fieldset>`:''}
<div class="compra"><span class="qtd"><button type="button" data-q="-1" aria-label="Menos um">−</button><output id="qn">1</output><button type="button" data-q="1" aria-label="Mais um">+</button></span><button class="btn" type="button" id="jt2"></button></div>
<div class="ficha"><section><h2>${P?'Notas do perfume':/^Conjunto|Coleção|Kit/.test(w.n)?'O que traz e o que faz':'O que faz por ti'}</h2><ul>${(f[1]||[]).map(x=>`<li>${x}</li>`).join('')}</ul></section>${f[2]?`<section><h2>Como usar</h2><p>${f[2]}</p></section>`:''}${f[4]?`<p class="aten"><b>Atenção</b>${f[4]}</p>`:''}${f[3]?`<section><h2>Em destaque na fórmula</h2><p>${f[3]}</p></section>`:''}
${o?`<section class="onde"><h2>Onde entra na rotina</h2><ol>${PASSOS.map((x,i)=>`<li${i===o[0]?' class="on" aria-current="step"':''}>${x}</li>`).join('')}</ol><div class="qd">${o[1]?`<span>${IC.sol}Manhã</span>`:''}${o[2]?`<span>${IC.lua}Noite</span>`:''}<span>${o[3]}</span></div></section>`:''}
<p class="nota">Descrição feita a partir da página oficial do produto. Se tens alergias, vê a lista de ingredientes na embalagem ou pergunta-me.</p><div class="acts" style="margin:0"><a class="btn ln" id="pw" target="_blank" rel="noopener">${IC.wa}Tirar uma dúvida</a><button class="btn ln" type="button" id="ps">Partilhar</button></div><section><h2>Combina com</h2>${tambem(combina(w))}</section></div></div></div>`;
preco(w);document.title=w.n+' | Locadia Cruz';return true};
const preco=w=>{q('#pp').innerHTML=`<span class="pv">${pt(w,ac)}</span>`;const v=pr(w,ac)[0];q('#jt2').innerHTML=`Juntar${v==null?'':` · ${pr(w,ac)[1]?'desde ':''}${eu(v*aq)}`}`;q('#qn').textContent=aq;q('#pw').href=wa(`Olá, Locadia! Tenho uma dúvida sobre: ${w.n}${ac&&ac!==AJ?` (${ac})`:''}.`)};
q('#ficha').addEventListener('change',e=>{if(e.target.name!=='cor')return;const w=PS[R[1]];ac=e.target.value;q('#ce').textContent='';if(ac!==AJ&&!pele(w)){const f=q('#pf'),u=ft(w,ac);f.dataset.p=u;f.style.visibility='';f.src=gr(u)}preco(w)});
q('#ficha').addEventListener('click',async e=>{const w=PS[R[1]],b=e.target.closest('button');if(!b)return;if(b.dataset.q){aq=Math.max(1,Math.min(20,aq+ +b.dataset.q));preco(w)}
if(b.id==='jt2'){if(w.c&&!ac){q('#ce').textContent=pele(w)?'Diz-me primeiro o teu tipo de pele.':'Escolhe primeiro a cor.';q('.cores').scrollIntoView({block:'center',behavior:LIM?'instant':'smooth'});return}const f=q('#pf'),r=f.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)voa(f);por1(w,ac,aq);aq=1;preco(w)}
if(b.id==='bz'){const z=q('#zoom'),i=q('img',z),u=ft(w,ac||(w.c||[])[0]);i.className='';i.alt=w.n;i.onerror=()=>{i.onerror=()=>{i.onerror=null;i.src=u};i.src=gr(u)};i.src=gr(u,'HeroZoom').replace(/\.png$/,'.jpg');z.showModal()}
if(b.id==='ps'){const u=`${location.origin}${location.pathname}?p=${w.s}${ac&&ac!==AJ?'&cor='+sl(ac):''}`;try{if(navigator.share)await navigator.share({title:w.n,url:u});else{await navigator.clipboard.writeText(u);avisa('Ligação copiada.')}}catch{}}});
{const z=q('#zoom');z.addEventListener('click',e=>{if(e.target.tagName==='IMG'){const g=e.target.classList.toggle('g');if(g)z.scrollTo(z.scrollWidth/2-z.clientWidth/2,z.scrollHeight/2-z.clientHeight/2)}else z.close()})}

// ——— Carrinho ———
const carr=()=>{const [t,d]=soma();q('#car').innerHTML=C.length?`<div class="dois"><div>${C.map(([s,c,n],i)=>{const w=PS[s],v=pr(w,c);return `<div class="lin"><span class="arco">${img(w,c,78)}</span><a href="#/produto/${s}${c&&c!==AJ?'?cor='+sl(c):''}">${w.n}${c?`<small>${c===AJ?'Ajuda-me a escolher':c}</small>`:''}</a><div class="f"><span class="qtd"><button type="button" data-i="${i}" data-q="-1" aria-label="Menos um: ${w.n}">−</button><b>${n}</b><button type="button" data-i="${i}" data-q="1" aria-label="Mais um: ${w.n}">+</button></span><button class="tira" type="button" data-i="${i}" data-q="0">Tirar</button><b>${v[0]==null?'A confirmar':(v[1]?'desde ':'')+eu(v[0]*n)}</b></div></div>`}).join('')}<div class="acts"><a class="seta" href="#/produtos">Continuar a escolher</a></div></div><aside class="caixa"><h2 style="font-size:24px">Total previsto</h2><div class="tot"><span>${C.reduce((a,x)=>a+x[2],0)} ${C.reduce((a,x)=>a+x[2],0)===1?'produto':'produtos'}</span><b>${d?'desde ':''}${eu(t)}</b></div><p class="fraco">Sem portes. Confirmo contigo o preço e o stock antes de pagares.</p><a class="btn larg" style="margin-top:16px" href="#/finalizar">Finalizar encomenda</a></aside></div>`:`<div class="vazio"><h2>Ainda está vazio</h2><p>Escolhe os teus produtos ou deixa-me traçar-te uma rotina.</p><div class="acts"><a class="btn" href="#/produtos">Ver produtos</a><a class="btn ln" href="#/rotina">Traçar a minha rotina</a></div></div>`};
q('#car').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i,x=C[i],n=+b.dataset.q,k=b.dataset.q;if(n===0||x[2]+n<1){const [r]=C.splice(i,1);avisa('Tirei do carrinho.','<a href="#" id="des">Anular</a>');q('#des').onclick=v=>{v.preventDefault();C.splice(i,0,r);gua();carr();q('#aviso').classList.remove('on')}}else x[2]=Math.min(20,x[2]+n);gua();carr();(q(`#car [data-i="${i}"][data-q="${k}"]`)||q('#car a'))?.focus({preventScroll:true})};

// ——— Finalizar ———
const ff=q('#ff'),v=n=>(ff.elements[n]?.value||'').trim();let ref='',txt='',ult='';
const nref=()=>{const d=new Date,l='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return`LC-${String(d.getDate()).padStart(2,'0')}${String(d.getMonth()+1).padStart(2,'0')}-${Array.from({length:3},()=>l[Math.random()*l.length|0]).join('')}`};
const ent=()=>{const e=v('ent');q('#mor').hidden=e!=='Por correio';q('#zon').hidden=e!=='Em mão'};
const linhas=()=>C.map(([s,c,n])=>{const w=PS[s],p=pr(w,c);return`• ${n} × ${w.n}${c?` (${c===AJ?(pele(w)?'preciso de ajuda com o tipo de pele':'preciso de ajuda com a cor'):c})`:''}: ${p[0]==null?'preço a confirmar':(p[1]?'desde ':'')+eu(p[0]*n)}`});
const mens=()=>{const [t,d]=soma(),e=v('ent');return[`Olá, Locadia! Quero fazer uma encomenda.`,`Encomenda ${ref}`,'',...linhas(),`Total previsto: ${d?'desde ':''}${eu(t)} (sem portes)`,'',`Nome: ${v('nome')}`,`Telemóvel: ${v('tel')}`,v('email')?`Email: ${v('email')}`:0,`Entrega: ${e.toLowerCase()}`,e==='Por correio'?`Morada: ${v('rua')}, ${v('num')}, ${v('cp')} ${v('loc')}`:e==='Em mão'&&v('zona')?`Local: ${v('zona')}`:0,`Pagamento: ${v('pag')}`,v('nota')?`Nota: ${v('nota')}`:0,'','Podes confirmar o preço, o stock e os portes?'].filter(x=>x===''||x).join('\n').replace(/\u00a0/g,' ')};
const fim=()=>{if(!C.length)return;const [t,d]=soma();ref=ref||nref();ent();q('#res').innerHTML=`<h2 style="font-size:24px">A tua encomenda</h2><p class="fraco">${ref}</p><ul style="margin-top:10px">${linhas().map(x=>`<li style="padding:7px 0;border-bottom:1px solid var(--fio);font-size:14.5px">${esc(x.slice(2))}</li>`).join('')}</ul><div class="tot"><span>Total previsto</span><b>${d?'desde ':''}${eu(t)}</b></div><p class="fraco">Sem portes.</p><a class="seta" href="#/carrinho">Alterar</a>`};
const erros={nome:()=>v('nome').length>1||'Escreve o teu nome.',tel:()=>/^(\+|00)?\d{9,14}$/.test(v('tel').replace(/[\s.-]/g,''))||'Escreve um telemóvel com 9 algarismos.',email:()=>!v('email')||/^\S+@\S+\.\S{2,}$/.test(v('email'))||'Confirma o email.',cp:()=>v('ent')!=='Por correio'||/^\d{4}-?\d{3}$/.test(v('cp'))||'O código postal tem 7 algarismos.',rua:()=>v('ent')!=='Por correio'||v('rua').length>2||'Escreve o nome da rua.',num:()=>v('ent')!=='Por correio'||v('num').length>0||'Escreve o número da porta.',loc:()=>v('ent')!=='Por correio'||v('loc').length>1||'Escreve a localidade.'};
// Código postal: procura a rua e a localidade no serviço público GEO API PT. Se falhar, a cliente escreve à mão.
const cpm=new Map,aut={};let cpa='';
const mai=s=>s.toLowerCase().replace(/(^|[\s\-('])(\p{L})/gu,(m,x,y)=>x+y.toUpperCase()).replace(/ (D[aeo]s?|E|À|Ao)(?= )/g,m=>m.toLowerCase());
const poe=(n,t)=>{const i=ff.elements[n];i.value=aut[n]=t;if(t&&i.hasAttribute('aria-invalid'))ver(n)},lim=n=>{if(aut[n]&&ff.elements[n].value===aut[n])ff.elements[n].value='';aut[n]=''};let cpz='';
const cpl=()=>{if(!cpa)return;cpa='';q('#cpr').hidden=true;lim('rua');lim('loc');q('#cpi').textContent='Escreve os 7 algarismos e eu sugiro a tua morada.'};
const cpb=async c=>{if(c===cpa)return;cpl();cpa=c;const s=q('#cpi');s.textContent='A procurar a tua rua…';try{let d=cpm.get(c);if(!d){const k=new AbortController,t=setTimeout(()=>k.abort(),7000);try{const x=await fetch(`https://json.geoapi.pt/cp/${c}`,{signal:k.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(x.status===404)d={n:1};else if(!x.ok)throw 0;else d=await x.json()}finally{clearTimeout(t)}cpm.set(c,d)}if(c!==cpa)return;
if(d.n){s.textContent='Não encontrei este código postal. Confirma os algarismos ou escreve a morada.';return}
const l=x=>[].concat(x||[]).map(y=>String(y).trim()).filter(Boolean),pa=[].concat(d.partes||[]),ru=[...new Set(pa.map(p=>l(p['Artéria'])[0]||l(p.Local)[0]).filter(Boolean))],lo=l(d.Localidade)[0]||'',de=mai(l(d['Designação Postal'])[0]||''),co=l(d.Concelho)[0]||'',lc=lo&&de&&nd(lo)!==nd(de)?`${lo}, ${de}`:lo||de;
if(!lc&&!ru.length)throw 0;cpz=lc;s.textContent='Toca na tua morada para preencher, ou escreve à mão.';const b=q('#cpr'),on=ru.length?ru:[''];b.hidden=false;b.innerHTML=on.length<7?`<div class="sug">${on.map(x=>`<button type="button" data-rua="${esc(x)}" aria-pressed="false"><b>${esc(x||lc)}</b><span>${esc([x?lc:'',co&&nd(co)!==nd(lo)&&nd(co)!==nd(de)?co:''].filter(Boolean).join(', '))}</span></button>`).join('')}</div>`:`<label class="cp"><span>${esc(lc)}: qual é a tua rua?</span><select id="cps"><option value="">Escolhe uma de ${on.length} ruas</option>${on.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>`}catch{if(c===cpa)s.textContent='Não consegui procurar agora. Escreve a tua morada.'}};
const cpu=x=>{if(x)poe('rua',x);if(cpz)poe('loc',cpz);ff.elements[x?'num':'rua'].focus()};
q('#cpr').addEventListener('click',e=>{const b=e.target.closest('[data-rua]');if(!b)return;qa('#cpr button').forEach(y=>y.setAttribute('aria-pressed',y===b));cpu(b.dataset.rua)});q('#cpr').addEventListener('change',e=>{if(e.target.value)cpu(e.target.value)});
const ver=n=>{const r=erros[n](),i=ff.elements[n],l=i.closest('.cp');q('em',l)?.remove();if(r===true)i.removeAttribute('aria-invalid');else{i.setAttribute('aria-invalid','true');l.insertAdjacentHTML('beforeend',`<em class="erro">${r}</em>`)}return r===true};
ff.addEventListener('change',e=>{if(e.target.name==='ent')ent();else if(erros[e.target.name]&&e.target.value)ver(e.target.name)});ff.elements.cp.addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,7);e.target.value=d.length>4?d.slice(0,4)+'-'+d.slice(4):d;d.length===7?cpb(e.target.value):cpl()});
// Tira o erro assim que o campo fica certo, para a página não saltar ao tocar noutro sítio.
ff.addEventListener('input',e=>{const n=e.target.name;if(erros[n]&&e.target.hasAttribute('aria-invalid')&&erros[n]()===true)ver(n)});
ff.onsubmit=e=>{e.preventDefault();const m=Object.keys(erros).filter(n=>!ver(n));q('#fe').textContent=m.length?'Falta confirmar os campos a vermelho.':'';if(m.length){ff.elements[m[0]].focus();return}txt=mens();const u=wa(txt);q('#jw').href=u;q('#jst').textContent='';window.open(u,'_blank','noopener');q('#ja').showModal()};
const cop=async(t,f)=>{try{await navigator.clipboard.writeText(t);f('Copiado.')}catch{f('Não consegui copiar.')}};
q('#jc').onclick=()=>cop(txt,x=>q('#jst').textContent=x+' Cola numa conversa com o 961 434 567.');q('#jn').onclick=()=>q('#ja').close();
q('#js').onclick=()=>{ult=txt;q('#ob').innerHTML=`Guarda o número da tua encomenda: <b class="nb">${ref}</b>. `;C=[];gua();ref='';ff.reset();cpa='';q('#cpr').hidden=true;qa('em.erro',ff).forEach(x=>x.remove());q('#ja').close();location.replace('#/obrigada')};q('#obc').onclick=()=>cop(ult,x=>avisa(x));

// ——— Rotina: linhas completas, pela ordem oficial. d manhã, n noite, s algumas vezes por semana, k conjunto equivalente e o que inclui ———
const LS='Leite de Limpeza 4 em 1 TimeWise',HA='Hidratante Antioxidante TimeWise',CO2='Creme de Olhos TimeWise',ES='Espuma de Limpeza TimeWise Repair Volu-Firm',SR='Sérum Refirmante TimeWise Repair Volu-Firm',CR='Creme Renovador de Olhos TimeWise Repair Volu-Firm',TO='Tónico de Equilíbrio Mary Kay Skin Care',PM='Protetor Solar Facial Mineral FPS 30',ESF='Esfoliante Mary Kay Skin Care',GC='Gel de Limpeza Clear Proof',SP='Spot Solution Clear Proof',HC='Hidratante Isento de Óleo Clear Proof',LM='Leite de Limpeza MKMen',HM='Hidratante Ultimate MKMen';
const DO=[['sinais','Primeiras linhas','m'],['rugas','Rugas e firmeza','mh'],['borbulhas','Borbulhas e brilho','mh'],['manchas','Manchas','m'],['seca','Pele seca','m'],['simples','Uma rotina simples','mh'],['barba','Irritação da barba','h']];
const rota=(d,t,h,gv)=>{const ol=t==='Mista'||t==='Oleosa',G=ol?'Gel de Limpeza Matificante, pele mista/oleosa':'Gel de Limpeza Hidratante, pele normal/seca',H=ol?'Creme Hidratante Matificante, pele mista/oleosa':'Creme Hidratante Skin Care, pele normal/seca',skc=['Conjunto Mary Kay Skin Care',[G,TO,H,ESF],ol?'Matificante, mista/oleosa':'Hidratante, normal/seca'],b='Booster Ferúlico + Niacinamida Iluminador',ce='Sérum Renovador C + E TimeWise',ah='Booster AH + Ceramida Hidratante';
if(h){if(d==='borbulhas')return{t:'Clear Proof',d:[GC,SP,HC,PM],n:[GC,SP,HC],s:['Máscara de Carvão Limpeza Profunda'],k:['Conjunto Sistema Clear Proof',[GC,SP,HC,'Máscara de Carvão Limpeza Profunda']]};const o=d==='rugas'?[CR]:[],B='Creme de Barbear Hidratante MKMen';return{t:'MKMen',d:[LM,B,HM,PM,...o],n:[LM,HM,...o],s:['Esfoliante Facial MKMen'],k:['Conjunto MK Men',[LM,B,HM]],o:'Salta o creme nos dias em que não fazes a barba.'}}
if(gv&&d!=='seca')return{t:'Mary Kay Skin Care',d:[G,TO,H,PM],n:[G,TO,H],s:[ESF],k:skc,o:'Escolhi uma rotina simples, sem retinol. Mostra a lista ao teu médico antes de começares.'};
if(d==='sinais')return{t:'TimeWise',d:[LS,HA,'Loção de Dia TimeWise FPS 30',CO2],n:[LS,'Loção de Noite TimeWise',HA,CO2],s:[],c:ol?'Mista/Oleosa':'Normal/Seca',k:['Conjunto Milagroso TimeWise',[LS,HA,'Loção de Dia TimeWise FPS 30','Loção de Noite TimeWise',CO2],ol?'Mista/Oleosa':'Normal/Seca']};
if(d==='rugas')return{t:'TimeWise Repair',d:[ES,SR,'Creme de Dia TimeWise Repair Volu-Firm FPS 30',CR],n:[ES,SR,'Cuidado de Noite TimeWise Repair Volu-Firm',CR],s:[],k:['Conjunto TimeWise Repair Volu-Firm',[ES,SR,'Creme de Dia TimeWise Repair Volu-Firm FPS 30','Cuidado de Noite TimeWise Repair Volu-Firm',CR]]};
if(d==='borbulhas')return{t:'Clear Proof',d:[GC,SP,HC,PM],n:[GC,SP,HC],s:['Máscara de Carvão Limpeza Profunda'],k:['Conjunto Sistema Clear Proof',[GC,SP,HC,'Máscara de Carvão Limpeza Profunda']],o:'A Spot Solution é só em cima das borbulhas. Se são muitas ou doem, fala com um médico.'};
if(d==='manchas')return{t:'Luminosidade',d:[G,TO,b,ce,H,PM],n:[G,TO,b,ce,H],s:[ESF],k:skc,k2:['Conjunto Brilho Perfeito',[b,ce]],o:'Sem protetor solar todos os dias, as manchas voltam a escurecer.'};
if(d==='seca'){const g='Gel de Limpeza Hidratante, pele normal/seca',c='Creme Hidratante Skin Care, pele normal/seca',x='Creme Extra Hidratante, pele seca';return{t:'Hidratação',d:[g,TO,ah,c,PM],n:[g,TO,ah,c,x],s:['Máscara Hidratante'],k:['Conjunto Mary Kay Skin Care',[g,TO,c,ESF],'Hidratante, normal/seca'],o:gv?'Nenhum destes produtos tem retinol. Mostra a lista ao teu médico antes de começares.':''}}
return{t:'Mary Kay Skin Care',d:[G,TO,H,PM],n:[G,TO,H],s:[ESF],k:skc}};
let M={g:'',d:'',t:'',v:''},cab=[];
const op=(n,l)=>`<div class="ops" role="radiogroup">${l.map(x=>`<label><input type="radio" name="${n}" value="${x[0]}"${M[n]===x[0]?' checked':''}>${x[1]}</label>`).join('')}</div>`;
const turno=(ti,l,cl,c)=>`<section class="turno ${cl}"><h2>${cl?IC.lua:IC.sol}${ti}</h2><ol>${l.map(n=>{const w=por(n);return w?`<li><span class="arco">${img(w,c,70)}</span><a href="#/produto/${w.s}">${w.n}<small>${w.f[0]}</small></a></li>`:''}).join('')}</ol></section>`;
const rumo=()=>{const h=M.g==='h',dl=DO.filter(x=>x[2].includes(M.g||'m'));if(!dl.some(x=>x[0]===M.d))M.d='';let z=`<div class="perg"><h2>Para quem é?</h2>${op('g',[['m','Mulher'],['h','Homem']])}</div>`;if(M.g)z+=`<div class="perg"><h2>O que gostavas de melhorar?</h2>${op('d',dl.map(x=>x.slice(0,2)))}</div>`;if(M.g&&M.d&&!h)z+=`<div class="perg"><h2>Como é a tua pele?</h2>${op('t',[['Seca','Seca'],['Normal','Normal'],['Mista','Mista'],['Oleosa','Oleosa'],['?','Não sei']])}</div><div class="perg"><h2>Estás grávida, a tentar engravidar ou a amamentar?</h2>${op('v',[['n','Não'],['s','Sim']])}</div>`;
if(M.g&&M.d&&(h||M.t&&M.v)){const r=rota(M.d,M.t,h,M.v==='s'),ok=n=>!!por(n),dd=r.d.filter(ok),nn=r.n.filter(ok),ss=r.s.filter(ok),un=[...new Set([...dd,...nn,...ss])],cr=w=>w.c?(r.c&&w.c.includes(r.c)?r.c:AJ):'',P=(n,c)=>pr(por(n),c)[0]||0,tt=un.reduce((a,n)=>a+P(n,cr(por(n))),0);
const ks=[r.k,r.k2].filter(k=>k&&ok(k[0])),vc=k=>{const w=por(k[0]);return[w,w.c?(k[2]&&w.c.includes(k[2])?k[2]:AJ):'']};let best=null;for(const g of[...ks.map(k=>[k]),...(ks.length>1?[ks]:[])]){const f=un.filter(n=>!g.some(k=>k[1].includes(n))),it=[...g.map(vc),...f.map(n=>[por(n),cr(por(n))])],x=it.reduce((a,[w,c])=>a+(pr(w,c)[0]||0),0);if(x<tt-.5&&(!best||x<best.x-.5))best={x,n:g.map(k=>k[0]).join(' e o '),it}}
cab=un.map(n=>[por(n),cr(por(n))]);rumo.cj=best&&best.it;
z+=`<svg class="rota" style="margin-top:14px;animation:none" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 84H120C190 84 196 62 226 30c12-13 26-13 38 2 20 26 40 52 76 52h60"/></svg><div class="mapa" id="mapa"><p class="sig">O teu rumo: ${r.t}</p><div class="tt" style="margin-top:12px">${turno('Manhã',dd,'',r.c)}${turno('Noite',nn,'noite',r.c)}</div>${ss.length?`<h2 style="font-size:22px;margin:22px 0 10px">${M.d==='seca'&&!h?'Quando a pele pedir mais':h&&M.d!=='borbulhas'?'1 a 3 vezes por semana':'2 a 3 vezes por semana'}</h2>${tambem(ss.map(por))}`:''}${r.o?`<p class="aten" style="margin-top:16px">${r.o}</p>`:''}${M.t==='?'?'<p class="nota">Não sabes o teu tipo de pele? Parti da versão normal/seca. Vemos isso contigo antes de encomendares.</p>':''}
<div class="caixa resumo"><dl><div><dt>${un.length} produtos, um a um</dt><dd>${eu(tt)}</dd></div>${best?`<div><dt>Com o ${best.n}</dt><dd>${eu(best.x)}</dd></div>`:''}</dl><div class="acts">${best?`<button class="btn larg" type="button" data-jr="c">Juntar com o conjunto · ${eu(best.x)}</button><button class="btn ln larg" type="button" data-jr="u">Juntar um a um</button>`:`<button class="btn larg" type="button" data-jr="u">Juntar a rotina · ${eu(tt)}</button>`}<a class="btn ln larg" target="_blank" rel="noopener" href="${wa(`Olá, Locadia! Tracei a minha rotina no teu site: ${r.t}.\nQuero melhorar: ${DO.find(x=>x[0]===M.d)[1].toLowerCase()}.${M.t&&M.t!=='?'&&!h?`\nTipo de pele: ${M.t.toLowerCase()}.`:!h?'\nNão sei o meu tipo de pele.':''}\nO que achas?`)}">Perguntar à Locadia</a></div><p class="nota">É uma sugestão de partida e não substitui uma consulta médica. Confirmo contigo antes de encomendares. Não tens de levar tudo de uma vez.</p></div></div>`}q('#rum').innerHTML=z};
q('#rum').addEventListener('change',e=>{const n=e.target.name,a=q('#mapa');M[n]=e.target.value;if(n==='g'){M.t=M.v=''}rumo();history.replaceState(history.state,'','#/rotina?'+new URLSearchParams(Object.entries(M).filter(x=>x[1]&&x[0]!=='v')));ant=location.hash;q(`#rum [name="${n}"][value="${CSS.escape(M[n])}"]`)?.focus({preventScroll:true});const m=q('#mapa'),p=qa('#rum .perg');const al=m&&!a?m:!m&&n!=='v'&&n!=='t'?p[n==='g'?1:2]:0;if(al)al.scrollIntoView({behavior:LIM?'instant':'smooth',block:m?'start':'center'})});
q('#rum').addEventListener('click',e=>{const b=e.target.closest('[data-jr]');if(!b)return;(b.dataset.jr==='c'?rumo.cj:cab).forEach(([w,c])=>por1(w,c,1,1));voa(q('#mapa .arco img'));avisa('A rotina está no carrinho.','<a href="#/carrinho">Ver carrinho</a>')});

// ——— Sessão ———
const sf=q('#sf'),ses=()=>{const g=n=>(sf.elements[n].value||'').trim(),l=[['Para quem',g('q')],['Quero experimentar',g('e')],['Onde',g('o')],['Quando',g('t')]].filter(x=>x[1]),t=`Olá, Locadia!${g('n')?` Chamo-me ${g('n')}.`:''} Gostava de pedir uma sessão de beleza gratuita.${l.length?'\n'+l.map(x=>`• ${x[0]}: ${x[1]}`).join('\n'):''}\nPodes dizer-me que dias tens livres?`;q('#sm').textContent=t;q('#sw').href=wa(t)};sf.addEventListener('input',ses);sf.onsubmit=e=>e.preventDefault();ses();

// ——— Dicas ———
const DB={'Rugas de expressão':'','A ordem certa dos produtos':'#/rotina'};
const dicas=k=>{qa('#dt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===k));const pd=t=>{const l=(RC[t]||[]).map(por).filter(Boolean);return l.length?`<p class="fraco" style="padding-bottom:6px">Produtos para isto</p>${tambem(l)}`:''};q('#dl').innerHTML=(k[0]==='n'?N[k[1]].map(x=>`<details class="it" id="d-${sl(x[0])}"><summary>${x[0]}</summary><p>${x[1]}</p>${pd(x[0])}</details>`):DI[k].map(x=>`<details class="it" id="d-${sl(x[0])}"><summary>${x[0]}</summary><ol>${x[1].map(y=>`<li>${y}</li>`).join('')}</ol>${pd(x[0])}${x[0]==='A ordem certa dos produtos'?'<p><a class="seta" href="#/rotina">Traçar a minha rotina</a></p>':''}</details>`)).join('')};
q('#dt').onclick=e=>{const b=e.target.closest('[data-d]');if(b)dicas(b.dataset.d)};

// ——— Início ———
const CAPA={'cuidados-de-rosto':HA,'corpo-e-maos':'Loção Sedosa de Karité Satin Body','maquilhagem-de-rosto':'Blush Chromafusion','labios':'Batom em Gel Semi-Mate','olhos':'Máscara Lash Love Fanorama, preto','fragrancias':'Live Fearlessly','homem':HM,'conjuntos-e-presentes':'Conjunto Milagroso TimeWise','pinceis-e-acessorios':'Coleção de Pincéis, com bolsa'};
q('#hcats').innerHTML=K.map(k=>{const s=sl(k[0]),w=por(CAPA[s])||W.find(x=>x.k===s);return`<a href="#/produtos?c=${s}"><span class="arco">${img(w,0,130)}</span>${k[0]}</a>`}).join('');
q('#hdor').innerHTML=[['d=sinais&g=m','Primeiras linhas'],['d=rugas&g=m','Rugas e firmeza'],['d=borbulhas&g=m','Borbulhas e brilho'],['d=manchas&g=m','Manchas'],['d=seca&g=m','Pele seca'],['g=h','Sou homem']].map(x=>`<li><a href="#/rotina?${x[0]}">${x[1]}</a></li>`).join('');
{const l=(i,a)=>{const p=a.filter(Boolean);q(i+'l').innerHTML=p.map(cartao).join('');return p.length};const nv=NV.map(por);q('#hnov').hidden=!l('#hn',nv);const p=W.filter(w=>pr(w)[2]);q('#hpro').hidden=!l('#hp',p);q('#hfav').hidden=!l('#hf',FAV.map(por))}
{const h=new Date().getHours()+new Date().getMinutes()/60,s=q('#sol'),di=h>=6&&h<20,t=di?(h-6)/14:((h+4)%24)/10;s.classList.toggle('lua',!di);s.style.left=(innerWidth<900?14+t*26:10+t*30)+'%';s.style.top=(74-Math.sin(Math.PI*Math.min(1,Math.max(0,t)))*(innerWidth<900?26:34))+'%';q('#hora').innerHTML=`${h>=5&&h<12?'Bom dia':h>=12&&h<20?'Boa tarde':'Boa noite'}.`}
q('#pd').textContent=PD;
q('#tv').onclick=()=>{const d=q('#vd');d.innerHTML='<video controls playsinline autoplay poster="../testemunho.jpg" style="display:block;width:100%;max-height:84dvh"><source src="../testemunho.mp4" type="video/mp4"></video><button class="btn rs larg" type="button" style="border-radius:0">Fechar</button>';d.showModal();q('button',d).onclick=()=>d.close();d.onclose=()=>d.innerHTML=''};

// ——— Caminhos ———
const TI={inicio:'Consultora independente Mary Kay',produtos:'Produtos',produto:'Produto',lista:'A minha lista',carrinho:'Carrinho',finalizar:'Finalizar',obrigada:'Obrigada',rotina:'A minha rotina',sessao:'Sessão de beleza gratuita',dicas:'Dicas',sobre:'Sobre mim',consultora:'Ser consultora',ajuda:'Ajuda e contacto'};
const VE={pedido:'#/carrinho',contacto:'#/ajuda',como:'#/ajuda',perguntas:'#/ajuda?ir=perguntas',app:'#/ajuda',necessidades:'#/rotina',kit:'#/consultora?ir=kit',inscrever:'#/consultora?ir=inscrever',niveis:'#/consultora?ir=niveis',historia:'#/sobre',visao:'#/sobre',valores:'#/sobre','dicas-maquilhagem':'#/dicas?d=m',testemunhos:'#/'};
let R=['inicio'],pos={},ant='',cli=0,prim=1,fch;
const pag=()=>{let h=location.hash;if(h&&!h.startsWith('#/')){const x=h.slice(1);if(x==='conteudo'){q('#conteudo h1:not([hidden])')?.focus();return}location.replace(VE[x]||(TI[x]?'#/'+x:'#/'));return}
const [c,b]=h.slice(2).split('?'),p=new URLSearchParams(b||''),a=c.split('/'),n=TI[a[0]]?a[0]:'inicio',mudou=n!==R[0]||a[1]!==R[1]||prim,volta=!cli;pos[ant]=scrollY;const ch=h||'#/';
const faz=()=>{R=[n,a[1]];document.title=(n==='inicio'?'Locadia Cruz | ':'')+TI[n]+(n==='inicio'?'':' | Locadia Cruz');
if(n==='produtos'){E=le(p);if(!volta||!vis)vis=LP;pinta();setTimeout(chipv)}if(n==='produto'&&!ficha(a[1],p.get('cor'))){location.replace('#/produtos');return}if(n==='lista')minha(p.get('l'));if(n==='carrinho')carr();if(n==='finalizar'){if(!C.length){location.replace('#/carrinho');return}fim()}if(n==='rotina'){const g=p.get('g'),d=p.get('d');{const o=M;M={g:g==='h'||g==='m'?g:'',d:d||'',t:p.get('t')||'',v:''};if(volta&&o.g===M.g&&o.d===M.d&&o.t===M.t)M.v=o.v}rumo()}if(n==='dicas')dicas(['p','m','nm','nh'].includes(p.get('d'))?p.get('d'):'p');
qa('[data-r]').forEach(s=>s.hidden=s.dataset.r!==n);qa('#nv a,#menu a').forEach(l=>{const t=l.getAttribute('href').slice(2).split('?')[0]||'inicio';t===n||(n==='produto'&&t==='produtos')||(n==='finalizar'&&t==='carrinho')?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current')});
if(n==='produto'&&fch===a[1]){const f=q('#pf');if(f)f.style.viewTransitionName='foto'}
ant=ch;const ir=p.get('ir')&&$(p.get('ir'));if(ir){if(ir.tagName==='DETAILS')ir.open=true;ir.scrollIntoView({behavior:'instant'})}else scrollTo({top:volta&&!prim?pos[ch]||0:0,behavior:'instant'});
if(!prim)q(`[data-r="${n}"] h1`)?.focus({preventScroll:true});if(p.get('f')){q('#pq').focus()}prim=0};
q('#aviso').classList.remove('on');cli=0;
if(mudou&&!prim&&!LIM&&document.startViewTransition){const t=document.startViewTransition(faz);t.finished.finally(()=>{fch='';qa('img').forEach(i=>{if(i.style.viewTransitionName)i.style.viewTransitionName=''})});t.ready.catch(()=>{})}else faz()};
history.scrollRestoration='manual';
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){cli=1;if(a.getAttribute('href')===location.hash){cli=0;scrollTo({top:0,behavior:LIM?'instant':'smooth'})}const k=a.closest('.cart');if(k&&!LIM){const i=q('.arco img',k);fch=k.dataset.s;i.style.viewTransitionName='foto'}if(q('#mob').open)q('#mob').close()}
const es=e.target.closest('[data-est]');if(es){const s=es.dataset.est,o=EL.includes(s);EL=o?EL.filter(x=>x!==s):[...EL,s];guaE();if(!o&&!LIM)es.animate([{transform:'scale(1)'},{transform:'scale(1.35) rotate(20deg)'},{transform:'scale(1)'}],{duration:380,easing:'ease-out'});avisa(o?'Saiu da tua lista.':'Está na tua lista.',o?'':'<a href="#/lista">Ver lista</a>');if(R[0]==='lista')minha()}
const gl=e.target.closest('[data-gl]');if(gl){EL=[...new Set([...EL,...gl.dataset.gl.split('.').filter(s=>Object.hasOwn(PS,s))])];guaE();history.replaceState(null,'','#/lista');ant='#/lista';minha()}
if(e.target.closest('[data-lt]')){EL.forEach(s=>por1(PS[s],PS[s].c?.length>1?AJ:'',1,1));avisa(EL.some(s=>PS[s].c?.length>1)?'Junto ao carrinho. A cor escolho contigo.':'Está tudo no carrinho.','<a href="#/carrinho">Ver carrinho</a>')}
const m=e.target.closest('[data-mais]');if(m){voa(q('.arco img',m.closest('.cart')));por1(PS[m.dataset.mais],'')}if(e.target.closest('[data-limpa]')){q('#pq').value='';muda({c:'',g:'',q:'',o:''})}});
q('#mb').onclick=()=>q('#mob').showModal();q('#mf').onclick=()=>q('#mob').close();
addEventListener('scroll',()=>{q('#topo').classList.toggle('sc',scrollY>6)},{passive:true});
{const u=new URLSearchParams(location.search),p=sl(u.get('p')||'');if(p){const c=sl(u.get('cor')||'');history.replaceState(null,'',location.pathname+(PS[p]?`#/produto/${p}${c?'?cor='+c:''}`:`#/produtos?q=${encodeURIComponent(p.replace(/-/g,' '))}`))}}
addEventListener('hashchange',pag);addEventListener('storage',e=>{if(e.key===EH){EL=lim1(e.newValue);estr()}if(e.key===CH){C=lim0(e.newValue);gua();if(R[0]==='carrinho')carr()}});gua();pag();estr();

}
