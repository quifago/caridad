// Fuentes: una letra por fuente. Sin enlace = papel o recuerdo de la familia
const BV='https://prensahistorica.mcu.es/es/catalogo_imagenes/grupo.do?path=',BO='https://www.boe.es/datos/pdfs/BOE//',PA='https://pares.cultura.gob.es/ParesBusquedas20/catalogo/description/',GN='https://gw.geneanet.org/',HD='https://hemerotecadigital.bne.es/hd/es/viewer?id=';
const SRC={
m:['Árbol de la familia',''],
t:['Lo que se cuenta en la familia. No hay documento',''],
c:['PARES, expediente escolar de José María Caridad Corral, 1902–1904',PA+'12836716'],
u:['PARES, súplica de José María Caridad Corral, 1926',PA+'4365711'],
j:['PARES, título de bachiller de José Igelmo y Herrero, 1910',PA+'7287519'],
b:['PARES, expediente escolar de Bernardino Igelmo Barón, 1915',PA+'12845762'],
x:['PARES, expropiación de Adelaida Caridad en Linares, 1937',PA+'6949326'],
h:['PARES, pleito de hidalguía de Diego Vicente Álvarez Caridad, 1766',PA+'477146'],
4:['Boletín Oficial del Estado, 1 de julio de 1943, escalafón de ingenieros agrónomos, p. 14',BO+'1943/182/D00001-00052.pdf'],
e:['La Voz de Albacete, 31 de mayo de 1957, p. 5',BV+'832403&idImagen=2013667070'],
n:['La Voz de Albacete, 1 de junio de 1957, p. 2',BV+'832404&idImagen=2013667073'],
r:['Heraldo de Castellón, 8 de febrero de 1930, p. 1',BV+'1000382174&idImagen=1002966536'],
y:['Diario de Alicante, 11 de febrero de 1930, p. 1',BV+'6022190&idImagen=60262837'],
H:['Heraldo de Castellón, 22 de agosto de 1928, p. 2',BV+'1000381741&idImagen=1002964754'],
v:['La Voz de Teruel, 1 de octubre de 1930, p. 1',BV+'2300445&idImagen=21586645'],
w:['La Voz de Teruel, 3 de octubre de 1930, p. 1',BV+'2300447&idImagen=21586649'],
k:['El Turia, Teruel, 15 de enero de 1932, p. 3',BV+'2298430&idImagen=21583543'],
U:['El Universo, Madrid, 24 de abril de 1916, p. 3',HD+'193e9a90-62ff-4a0c-9fe2-d11b9f634ce0&page=3'],
V:['El Universo, Madrid, 9 de junio de 1917, p. 4',HD+'c1b09adb-0151-43fb-b788-499ada08d99a&page=4'],
M:['Madrid científico, 1917, núm. 935, p. 15. Visto en el extracto del buscador',HD+'13286648-7ac1-4d9c-b906-ef4e36218399&page=15'],
p:['Gaceta de Madrid, 4 de octubre de 1930',BO+'1930/277/A00120-00120.pdf'],
f:['Gaceta de Madrid, 20 de enero de 1932',BO+'1932/020/A00506-00521.pdf'],
s:['Gaceta de la República, 16 de enero de 1938',BO+'1938/016/B00232-00232.pdf'],
z:['Boletín Oficial de la Provincia de Zaragoza, 6 de noviembre de 1939, p. 7',BV+'140449&idImagen=2009512945'],
q:['Boletín Oficial del Estado, 25 de enero de 1950',BO+'1950/025/A00326-00326.pdf'],
Q:['Boletín Oficial del Estado, 6 de agosto de 1957',BO+'1957/200/B03752-03752.pdf'],
a:['Gaceta de Madrid, 22 de enero de 1905, cédula del juzgado de Jaén',BO+'1905/022/A00268-00272.pdf'],
d:['Gaceta de la República, 26 de agosto de 1937',BO+'1937/238/B00805-00807.pdf'],
i:['Gaceta de Madrid, 31 de mayo de 1910',BO+'1910/151/A00434-00436.pdf'],
l:['Gaceta de Madrid, 13 de noviembre de 1907',BO+'1907/317/A00593-00593.pdf'],
o:['Boletín oficial del Gran Oriente Español, 29 de marzo de 1912, p. 49',HD+'f9324b57-6fc0-4bfb-a41d-b3ffc7a43de5&page=9'],
P:['Boletín Oficial de la Provincia de Palencia, 16 de mayo de 1917, p. 3',BV+'1000066432&idImagen=1000441280'],
g:['Geneanet, árbol de Candela García González, Pedro Igelmo Sarmiento',GN+'candeeeeela?lang=es&n=igelmo+sarmiento&p=pedro&type=fiche'],
G:['Geneanet, árbol de Candela García González, Bernardino Igelmo',GN+'candeeeeela?lang=es&n=igelmo&p=bernardino&type=fiche'],
J:['Geneanet, árbol de Candela García González, Jacoba Sarmiento Martínez',GN+'candeeeeela?lang=es&n=sarmiento+martinez&p=jacoba&type=fiche'],
C:['Geneanet, árbol de Candela García González, María Cleofe Igelmo Barón',GN+'candeeeeela?lang=es&n=igelmo+baron&p=maria+cleofe&type=fiche'],
E:['Geneanet, censo electoral de Villota del Duque de 1917','https://es.geneanet.org/fonds/individus/?go=1&nom=IGELMO&place__0__=Villota+del+Duque'],
D:['Boletín Oficial de la Provincia de Palencia, 12 de agosto de 1929, p. 3',BV+'1000068414&idImagen=1000449521'],
B:['El Diario Palentino, 4 de febrero de 1970, p. 3',BV+'8001277&idImagen=2014821892'],
R:['Boletín Oficial del Estado, 15 de mayo de 1957',BO+'1957/129/B01356-01356.pdf'],
S:['Boletín Oficial del Estado, 30 de marzo de 1957',BO+'1957/089/A02100-02100.pdf'],
F:['Boletín Oficial del Estado, 10 de abril de 1952',BO+'1952/101/A01637-01639.pdf'],
X:['Boletín Oficial del Estado, 27 de mayo de 1956, habilitados de clases pasivas',BO+'1956/148/A03446-03446.pdf'],
A:['Gaceta de Madrid, enero de 1840, núm. 1883, p. 3',BO+'1840/1883/A00003-00004.pdf'],
1:['Padrón de Linares, 1881, calle Baeza 16. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GPXS-NBL'],
2:['Padrón de Linares, 1881, calle del Pontón 29. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GPXS-NH8'],
3:['Padrón de Linares, 1881, calle del Pontón 61. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33S7-9PXS-FCN'],
5:['Padrón de Linares, 1885–1886, calle Baeza 16. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33S7-9P6B-27F'],
6:['Padrón de Linares, 1891–1893, calle Baeza 16. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33S7-9P6T-PMS'],
7:['Padrón de Linares, 1896, familia de Ildefonso de Rus. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GP6B-FY'],
9:['Padrón de Linares, 1896, José María de Rus y su madre. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GP6B-63'],
8:['Diego Muñoz-Cobo, Baños de la Encina, calle Santísima Trinidad','https://diegomunozcobo.blogspot.com/2008/08/calle-santisima-trinidad-desde-la-calle.html'],
0:['Ayuntamiento de Baños de la Encina, historia del pueblo','https://www.banosdelaencina.es/historia-de-banos-de-la-encina/'],
Y:['El Cotanillo, tabernas y mesones de Baños de la Encina','https://elcotanillo.blogspot.com/'],
Ñ:['Lista, recuerdos y mensajes de la familia',''],
á:['Testamento de Antonio Caridad y Belinchón, Jaén, 20 de agosto de 1862. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSGS-DQQZ-X'],
é:['Matrimonio de Antonio Alcázar y Tremedal del Corral, Linares, 11 de julio de 1863. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GPXM-Z5J'],
í:['Nacimiento de Manuela Alcázar Corral, Linares, 1 de enero de 1870. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GPXH-HJR'],
ó:['Alistamientos de Linares, 1875–1880, José María de Rus Aranda. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GPXS-9LWS'],
ú:['Escritura de los Pugnaire, Jaén, 3 de noviembre de 1791. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS21-2K42'],
ñ:['Cementerios de Madrid, entierro de Valentín Igelmo Herrero, 10 de diciembre de 1953. FamilySearch','https://www.familysearch.org/ark:/61903/1:1:X42D-6181'],
L:['Geneanet, árbol de Santiago Rodríguez Peralto, los Caridad de Linares',GN+'sarope?lang=es&n=caridad+banegas&p=alonso&type=fiche'],
K:['Geneanet, árbol de Santiago Rodríguez Peralto, los Bautista de Linares',GN+'sarope?lang=es&n=bautista+lopez&p=jeronimo&type=fiche'],
N:['Padrón de Linares, 1880–1881, casa de Ginés de Rus. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GPXQ-95B'],
T:['Padrón de Linares, 1889–1891, calle Rentero 2. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33S7-9PXH-236'],
à:['Padrón de Linares, 1898–1900, Quiteria Aranda. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GPXM-VZC'],
è:['Padrón de Linares, 1918–1919, calle Menéndez Pelayo 10. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33S7-9PXS-9N4G'],
å:['Padrón de Linares, 1915–1917, Francisca de Rus y Ramón Hervás. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GPXM-5LF'],
æ:['Padrón de Linares, 1915–1917, Quiteria de Rus y Francisco Palacios. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33S7-9PXM-GCY'],
ø:['Padrón de Linares, 1917, Ginés de Rus. FamilySearch','https://www.familysearch.org/ark:/61903/3:1:33SQ-GPXQ-9LVW'],
ì:['La Fe, Madrid, 5 de abril de 1882, p. 3',HD+'55a91e29-5e65-4ddf-bcf1-0d9c1076b9da&page=3'],
ò:['La Fe, Madrid, 16 de noviembre de 1882, p. 1',HD+'cad95a92-0896-45b9-8f1a-e20a5d171c79&page=1'],
ù:['La Fe, Madrid, 2 de marzo de 1883, p. 2',HD+'669c2e2e-e2de-46a0-b669-485e516fc988&page=2'],
â:['La Fe, Madrid, 8 de agosto de 1883, p. 3',HD+'f4cbd19f-4538-46d9-8308-f343ae2774f9&page=3'],
ê:['La Fe, Madrid, 23 de julio de 1884, p. 1',HD+'d38cd9bd-bb03-4a6b-9187-a55bf4366fc8&page=1'],
î:['La Fe, Madrid, 16 de agosto de 1886, p. 3',HD+'52866e47-927f-4b08-af48-a99d84712871&page=3'],
ô:['El Motín, Madrid, 20 de marzo de 1887, p. 3',HD+'a9de8508-ec6d-4521-9875-9c833329fe13&page=3'],
ä:['El Norte andaluz, Jaén, 20 de abril de 1889, p. 3',HD+'e008e787-690b-49bc-8381-be8d95c6c67c&page=3'],
û:['El Estandarte, Madrid, 30 de abril de 1889, p. 2',HD+'7cb3904d-ead9-4fec-b31f-158751bd436b&page=2'],
ë:['La Lealtad, Madrid, 19 de febrero de 1897, p. 3',HD+'0b5ca152-339d-49df-a6b0-b0c00f2e9436&page=3'],
ï:['El Siglo Futuro, Madrid, 5 de noviembre de 1904, p. 4',HD+'e890e503-a86d-4623-b9e5-8fd68f00e0a1&page=4'],
ö:['La Época, Madrid, 19 de abril de 1905, p. 4',HD+'0ab57e10-01b1-4b09-aecd-4918408df079&page=4'],
ü:['El Imparcial, Madrid, 9 de septiembre de 1906, p. 3',HD+'09ef687e-4535-4bb5-915f-e199282f1f8a&page=3'],
õ:['El Mundo, Madrid, 29 de enero de 1911, p. 4',HD+'b648bfcf-d8aa-4443-a8c7-e888f38a3a6a&page=4'],
ã:['Universidad de Jaén, la sociedad urbana de Linares, 1880–1945','https://rujapre.ujaen.es/items/43e655fc-693b-4ffe-a821-abd4b8ff82e4'],
O:['La Correspondencia de España, 11 de julio de 1911, p. 4',BV+'7131024&idImagen=70635218'],
Z:['PARES, expediente escolar de Carlos Igelmo Acero, 1924',PA+'12845761'],
I:['Instituto Nacional de Estadística, apellidos','https://www.ine.es/widgets/nombApell/index.shtml'],
W:['Hispanopedia, Villota del Duque','https://es.hispanopedia.com/wiki/Villota_del_Duque']};
const PL={ant:['Antequera','Málaga',37.019,-4.561],lin:['Linares','Jaén',38.095,-3.636],rus:['Rus','Jaén',38.047,-3.385],peg:['Pegalajar','Jaén',37.741,-3.648],ban:['Baños de la Encina','Jaén',38.172,-3.776],bae:['Baeza','Jaén',37.993,-3.471],lag:['La Guardia de Jaén','Jaén',37.741,-3.692],jae:['Jaén','Andalucía',37.780,-3.785],mad:['Madrid','España',40.417,-3.704],mur:['Murcia','España',37.992,-1.131],cas:['Castellón de la Plana','Comunidad Valenciana',39.986,-.038],sor:['Soria','España',41.764,-2.465],ter:['Teruel','Aragón',40.344,-1.107],alb:['Albacete','España',38.995,-1.856],val:['Valencia','Comunidad Valenciana',39.470,-.376],zar:['Zaragoza','Aragón',41.649,-.889],cue:['Cuenca','España',40.070,-2.137],vdu:['Villota del Duque','Palencia',42.491,-4.603],goz:['Gozón de Ucieza','Palencia',42.462,-4.625],its:['Itero Seco','Palencia',42.465,-4.575],pal:['Palencia','España',42.010,-4.530],vld:['Olmedo','Valladolid',41.290,-4.684],bue:['Buenos Aires','Argentina',-34.604,-58.382],lue:['Luey','Val de San Vicente, Cantabria',43.360,-4.450],sev:['Sevilla','España',37.389,-5.984]};
const P={},ANC={},PB={},PD={},FACT=[];
// id|lugar de nacimiento|nombre|corto|años|orden|pareja|nota|fuentes|padre|madre   (? = enlace sin documento)
const GENTE=`efv||Enrique Fagoaga Cánovas|Enrique F. Cánovas||1924|María Pilar Caridad Igelmo|Médico anestesista en Valencia. La esquela de su suegro, en 1957, lo nombra entre los yernos. Sus antepasados están en el otro archivo de la familia.|me||
mpc|cas|María Pilar Caridad Igelmo|M.ª Pilar Caridad|1924–2016|1924|Enrique Fagoaga Cánovas|La abuela. Nació el 26 de septiembre de 1924, cuando su padre medía fincas para el catastro en Castellón. Fue la quinta de ocho hermanos, y gemela de María Luisa.|me|jcc|pih
jcc|lag|José María Caridad Corral|José M.ª Caridad Corral|1892–1957|1892|Petra Igelmo Herrero|Ingeniero agrónomo. Nació en La Guardia, en Jaén, el 13 de junio de 1892. Trabajó en Murcia, Castellón, Soria, Teruel y Albacete, y tuvo ocho hijos. En 1930 publicó una carta contra el partido de la dictadura. En 1938 la República lo expulsó del cuerpo y en 1939 volvía a ser jefe en Teruel. Murió en Valencia el 21 de mayo de 1957. Sus dos apellidos, Caridad y Corral, son los de su madre. Es lo que se hacía cuando no constaba el padre, que era el sacerdote José María de Rus. La familia recuerda que no le pusieron el suyo por una cuestión de herencia.|mÑc4envrsfqQUM|jmc?|adc
pih|vdu|Petra Igelmo Herrero|Petra Igelmo|1890–1968|1890|José María Caridad Corral|Nació en Villota del Duque el 27 de junio de 1890 (?). En abril de 1916 el párroco del pueblo pidió su mano para un estudiante de ingeniero. Tuvo ocho hijos en cuatro ciudades. Su madre murió siendo ella pequeña, y se crió con su tía Bernarda y el marido de esta, Carlos March. Murió el 31 de diciembre de 1968.|mÑUen|pis|jhg
jmc|rus|José María de Rus Aranda|José M.ª de Rus|1857–1923|1857||Sacerdote, y padre de José María Caridad Corral. Él y Adela nunca vivieron juntos, y en la familia quedó como un secreto. Nació en Rus, hijo de un jornalero, y llegó a Linares con un año. Tenía 23 cuando ya era sacerdote. Fue un predicador conocido: llenaba San Francisco, en Linares, y lo llamaban de Baeza. En 1897 lo nombraron, muy probablemente a él, capellán de un barco de la Compañía Trasatlántica. Entre 1904 y 1911 predicaba en iglesias de Madrid. En febrero de 1918 se hizo allí una foto con su nieto José María, que tenía ocho meses. Murió el 21 de agosto de 1923.|m2N9TtÑóìòùâêîôäûëïöüõ|gic|qui
adc|mad|Adelaida Caridad Corral|Adela Caridad Corral|hacia 1857–1913|1857|Francisco Bautista Arista|La madre de José María. En casa la llamaban Adela. Por ella nos llega el apellido Caridad. Nació en Madrid hacia 1857. Tenía unos cinco años cuando murió su padre, un propietario de Linares que la nombra en su testamento y le deja 10.000 reales más que a sus hermanos. Se casó con un médico, Francisco Bautista, y vivieron en la calle Baeza, 16. Tuvo cuatro hijos con él y enviudó antes de los 32 años. En el padrón de 1891–1893 es viuda y propietaria. Después tuvo a José María, que nació en La Guardia en 1892. En 1905 el juzgado de Jaén la busca porque le habían hecho una estafa. Murió el 8 de mayo de 1913 (?).|má1356ta|ant|tre
pis||Pedro Igelmo Sarmiento|Pedro Igelmo|hacia 1860–hacia 1916|1860|1.ª Jacinta Herrero González. 2.ª Maura Barón-Rojo|Herrero en Villota del Duque. Sale en la lista de los que pagaban por ese oficio. Nació hacia 1860. Se casó dos veces y tuvo al menos ocho hijos. Murió entre 1915 y 1917.|mPgE|big|jsm
jhg|vdu|Jacinta Herrero González|Jacinta Herrero|sin fechas|1855|Pedro Igelmo Sarmiento|Primera mujer de Pedro. Madre de José, Valentín, Petra y María Nieves. Murió cuando Petra era pequeña, después de nacer Nieves.|mÑ|thx|vgf
gic|rus|Ginés de Rus Ruiz|Ginés de Rus|hacia 1821–hacia 1888|1821|Quiteria Aranda Poyatos|Natural de Rus, que era el pueblo y también el apellido. Llegó a Linares hacia 1858 con su mujer y dos niños pequeños. En 1880 era jornalero y tenía una caballería, un mulo o un burro. En 1885 el padrón lo da como industrial, que entonces quería decir que tenía un negocio. Hacia 1889 su mujer ya es viuda.|m2N||
qui|rus|Quiteria Aranda Poyatos|Quiteria Aranda|hacia 1828–después de 1898|1828|Ginés de Rus Ruiz|Natural de Rus. De viuda vivió con su hijo sacerdote, primero en la calle Rentero. En 1896 seguían juntos, en Linares. En el padrón de 1898–1900 tiene 70 años y vive sola.|m2N9Tà||
ant|lin|Antonio Caridad Belinchón|Antonio Caridad|1798–1862|1798|1.ª María de la Cruz Velasco Lanuza. 2.ª Tremedal Corral Pugnaire|Propietario de Linares, con olivares y media posada en la calle de los Mesones. Nació el 25 de octubre de 1798. Se casó dos veces. La primera mujer, María de la Cruz Velasco, murió en 1853 sin hijos. En 1854, con 55 años, se casó con Tremedal Corral, que tenía unos 18, y tuvieron tres hijos. Hizo testamento en Jaén, enfermo, el 20 de agosto de 1862, y murió en la madrugada del 10 de septiembre. Ese testamento da los nombres de sus padres y de sus hijos, y une a la familia con los Caridad de Linares. Es muy probable que sea el don Antonio Caridad que reclamó una mina en 1839.|máéLA|l15|l20
man||Manuel Caridad Corral|Manuel|n. hacia 1860|1860||El hermano pequeño de Adela. Solo se le conoce por el testamento de su padre, que en 1862 dice que es un niño. En 1881 ya no está en casa de su madre. Pudo morir pequeño.|á|ant|tre
mco|ant|Manuel José del Corral|Manuel J. del Corral|sin fechas|1805|María Trinidad Pugnaire|Comerciante. Su nieta Manuela, nacida en 1870, lo hace natural de Antequera, en Málaga. El acta de boda de su hija, en 1863, ponía Jaén.|éí||
mtp|jae|María Trinidad Pugnaire|Trinidad Pugnaire|sin fechas|1810|Manuel José del Corral|Natural de Jaén. Pugnaire es un apellido francés. En 1791 ya había en Jaén una familia con ese nombre, con Alejandro, Juan Pedro y Francisco, entre otros.|éíú||
jbl|lin|Jerónimo Bautista López|Jerónimo Bautista|sin fechas|1820|Josefa Arista Garrido|Ganadero y propietario. Vivía en la calle Baeza, 18, al lado de su hijo.|K||
jag|lin|Josefa Arista Garrido|Josefa Arista|sin fechas|1825|Jerónimo Bautista López||K||
tre|peg|María del Tremedal Corral Pugnaire|Tremedal Corral|hacia 1836–después de 1914|1836|1.º Antonio Caridad Belinchón. 2.º Antonio Alcázar Toledano|Nació en Pegalajar. Se casó con unos 18 años con Antonio Caridad, que tenía 55, y a los 26 era viuda con tres hijos: Antonio, Adelaida y Manuel. Diez meses después, el 11 de julio de 1863, se casó en Linares con Antonio Alcázar Toledano, de Jaén. Con él tuvo al menos otros seis: María, Miguel, Trinidad, Manuela, Clotilde y Dulce Nombre. En 1881 vivían todos en la calle del Pontón, 61, con un Manuel Corral, platero. En los padrones se la sigue hasta 1914 o 1915.|má3éí|mco|mtp
big|vdu|Bernardino Igelmo|Bernardino Igelmo|† 1886|1821|Jacoba Sarmiento Martínez|Nació en los años veinte del siglo XIX y murió en Villota del Duque en marzo de 1886.|mG||
jsm|vdu|Jacoba Sarmiento Martínez|Jacoba Sarmiento|1826–1891|1826|Bernardino Igelmo|Murió en Villota del Duque el 16 de febrero de 1891.|mJ|sma|
sma||Matrimonio Sarmiento Martínez|Sarmiento Martínez||1795||Los padres de Jacoba y de Torcuato. Solo se conocen sus apellidos.|m||
thx|its|Toribio Herrero|Toribio Herrero|sin fechas|1825|Victoria González Fernández|De Itero Seco, un pueblo pegado a Villota del Duque.|m||
vgf||Victoria González Fernández|Victoria González|sin fechas|1830|Toribio Herrero|De la provincia de Palencia.|m||
an2||Antonio Caridad Corral|Antonio|n. hacia 1855|1855||Hermano de Adela. En 1881 tiene 26 años, está soltero, es propietario y vive con su madre y su padrastro. Nació en Santa Elena, en Sierra Morena.|m3á|ant|tre
bau|lin|Francisco José Bautista Arista|Francisco Bautista|1853–hacia 1887|1853|Adelaida Caridad Corral|Marido de Adela y padre de sus cuatro primeros hijos. Doctor en Medicina. Nació en Linares el 6 de marzo de 1853. Era hijo de Jerónimo Bautista López, ganadero y propietario, y de Josefa Arista Garrido, que vivían en la casa de al lado, en la calle Baeza, 18. Pagó para librarse del servicio militar. En el padrón de 1885–1886 alguien escribió «difunto» junto a su nombre. Tenía unos 34 años.|m15K|jbl|jag
ada|lin|Adelaida Bautista Caridad|Adelaida|1880–1971 (?)|1880||La tita Lala. Nació en Linares el 15 de marzo de 1880 (?) y murió el 3 de julio de 1971 (?). En el padrón de 1881 tiene un año. Era hermana de José María solo por parte de madre. Se llamaba igual que su madre.|m16eÑ|bau|adc
jer|lin|Jerónimo Bautista Caridad|Jerónimo|hacia 1878–hacia 1895|1878||El mayor. Se llamaba como su abuelo paterno. Tenía tres años en el padrón de 1881. La familia recuerda que murió a los 16, es decir, hacia 1895.|m16Ñ|bau|adc
jof|lin|Josefa Bautista Caridad|Josefa|hacia 1884–1978 (?)|1884|Pedro Martos|La tita Pepa. Se llamaba como su abuela paterna. Murió en abril de 1978 (?). La esquela de José María, en 1957, la nombra como hermana, junto a Adelaida.|m56eÑ|bau|adc
fra|lin|Francisco Bautista Caridad|Francisco|1887–1933|1887|María Pepa, que murió el 10 de marzo de 1940|El tito Paco, el pequeño de los Bautista. Nació por las fechas en que murió su padre. Murió el 13 de septiembre de 1933.|m6Ñ|bau|adc
eug||Eugenia|Eugenia||1920|||mÑ||jof
mce||María Carmen|M.ª Carmen||1950|||Ñ||eug
vis||Vicente Sansano|Vicente Sansano||1920||Probablemente, yerno de Francisco.|m|fra|
ild|rus|Ildefonso de Rus Aranda|Ildefonso|n. hacia 1856|1856|Francisca Aranda Tirado|Hermano del sacerdote, un par de años mayor. Nació en Rus y vivió en Linares, donde era jornalero. En 1918 era empleado y vivía en la calle Menéndez Pelayo, 10. A veces lo apuntan como Alonso, que es el mismo nombre. Tuvo al menos nueve hijos: Ginés, Quiteria, Francisca, Encarnación, Josefa, Alonso, Concha, Carmen y Ana.|m7Nè|gic|qui
gi2|lin|Ginés de Rus Aranda|Ginés|n. hacia 1882|1882||En 1917 estaba casado y tenía varios hijos.|m7ø|ild|
qu2|lin|Quiteria de Rus Aranda|Quiteria|n. hacia 1884|1884|Francisco Palacios||m7æ|ild|
fr2|lin|Francisca de Rus Aranda|Francisca|n. hacia 1891|1891|Ramón Hervás||m7å|ild|
al2|lin|Alonso de Rus Aranda|Alonso|n. hacia 1898|1898|||m|ild|
jo2|lin|Josefa de Rus Aranda|Josefa|n. hacia 1896|1896|||m|ild|
en2|lin|Encarnación de Rus Aranda|Encarnación|n. hacia 1894|1894|||m7|ild|
co2|lin|Concha de Rus Aranda|Concha|n. hacia 1900|1900|||m|ild|
cay||Caya Igelmo Sarmiento|Caya||1846|||m|big|jsm
mca||María Antonia|María Antonia||1880|||m||cay
pes||Petra Igelmo Sarmiento|Petra||1848|||m|big|jsm
brd||Bernarda Igelmo Sarmiento|Bernarda|1852–1915 (?)|1852|Carlos March Ferrer|Ella y su marido, Carlos March, oficial de Hacienda, criaron a su sobrina Petra cuando se quedó sin madre. En 1910 ya era viuda y cobraba 375 pesetas al año de pensión. Murió el 30 de junio de 1915 (?).|miÑ|big|jsm
tos||Torcuato Sarmiento|Torcuato|† 1869 (?)|1828|Josefa Ferrer|Hermano de Jacoba. La fecha, 30 de agosto de 1869, está escrita bajo los dos nombres y no se sabe de cuál es. El apellido Ferrer vuelve a salir en el marido de su sobrina Bernarda.|m|sma|
jig|vdu|José Igelmo Herrero|José Igelmo|1885–1947|1885|Lina Villa|En 1906 pagó para librarse del servicio militar. En 1910 sacó el título de bachiller en Madrid y en 1911 se presentó a recaudador del ayuntamiento. En marzo de 1912 un José Igelmo Herrero entra en la logia Ibérica de Madrid: es probable que sea él. Murió en Buenos Aires el 26 de abril de 1947 (?).|mjlOo|pis|jhg
vig||Valentín Igelmo Herrero|Valentín|† 1953|1888|Carmen Acero|Murió el 9 de diciembre de 1953 y lo enterraron en Madrid al día siguiente. Carmen murió en Madrid el 20 de marzo de 1972.|mñ|pis|jhg
nig||María Nieves Igelmo Herrero|M.ª Nieves|1896–1970|1896||Nació el 3 de agosto de 1896 (?) y murió en Buenos Aires el 28 de febrero de 1970.|m|pis|jhg
vi1||Carlos Igelmo Acero|Carlos|fallecido|1912||Natural de Madrid. En 1924 pidió entrar en el Instituto Cardenal Cisneros, donde nueve años antes había estudiado su tío Bernardino.|mZ|vig|
vi2||Carmen|Carmen||1914|||m|vig|
vi3||Enrique|Enrique|fallecido|1916|||m|vig|
vi4||Mercedes|Mercedes||1918|||m|vig|
mau||Maura Barón-Rojo|Maura Barón-Rojo|† 1963|1870|Pedro Igelmo Sarmiento|Segunda mujer de Pedro. Murió el 11 de marzo de 1963.|mg||
bno|goz|Bernardino Igelmo Barón|Bernardino|† 1970 (?)|1900||Dominico. En 1915 estudiaba en Madrid. En febrero de 1970 vivía en Olmedo, en Valladolid, y debió de morir ese año.|mbB|pis|mau
alf|goz|Alfonso Igelmo Barón|Alfonso||1908|Narcisa Martínez||m|pis|mau
mai|goz|María Cleofe Igelmo Barón|María|1910–|1910|Germán Chillón Merino|Nació en Gozón de Ucieza el 7 de abril de 1910.|mC|pis|mau
est||Esther Igelmo Barón|Esther||1912|||m|pis|mau
al5||Lina|Lina||1935|||m|alf|
al6||Mercedes|Mercedes||1937|||m|alf|
ma1||José Luis|José Luis||1935|||m||mai
ma2||Germán|Germán|fallecido|1936|||m||mai
ma4||Juan José|Juan José||1937|||m||mai
ma5||Mercedes|Mercedes||1938|||m||mai
ma6||Chari|Chari||1939|||m||mai
jm3|mad|José María Caridad Igelmo|José M.ª|1917–1977|1917|M.ª Teresa Ocerín, que murió en Madrid el 31 de marzo de 1976 (?)|Nació en Madrid el 5 de junio de 1917 (?). Cuatro días después la prensa anunciaba que la mujer de José María Caridad y Corral había tenido un niño. Fue ingeniero agrónomo como su padre. Trabajó en el Servicio del Tabaco y dio clase en Sevilla. En mayo de 1957, el mes en que murió su padre, ganó con Enrique Alcaraz un premio nacional de investigación. Murió el 24 de julio de 1977 (?).|mVRSFe|jcc|pih
an3|mur|Antonio Caridad Igelmo|Antonio|1918–1974|1918|Carmen Monforte (1920–2004)|Nació en Murcia el 1 de noviembre de 1918 (?) y murió en Valencia el 27 de diciembre de 1974 (?).|mÑe|jcc|pih
ma3|cas|Manuel Caridad Igelmo|Manuel|1920–1987|1920|M.ª Teresa Moragón|Nació en Castellón el 2 de enero de 1920 y murió en Zaragoza el 23 de julio de 1987 (?). Un Manuel Caridad Igelmo aprobó en 1956 el examen de habilitado de clases pasivas.|mÑXe|jcc|pih
cr3||Carmen Caridad Igelmo|Carmen||1922|Martín Polo Martín, que murió en Valencia el 10 de marzo de 1970||m|jcc|pih
lu3|cas|María Luisa Caridad Igelmo|M.ª Luisa|n. 1924|1925||Hermana gemela de María Pilar. Nacieron en Castellón en septiembre de 1924.|mÑ|jcc|pih
es3||Esther Caridad Igelmo|Esther||1926|Manuel Botet Granado||mÑe|jcc|pih
me3||Mercedes Caridad Igelmo|Mercedes||1927|||m|jcc|pih`;
for(const l of GENTE.split('\n')){const[id,w,name,lab,yrs,y,sp,note,src,f,m]=l.split('|');if(P[id])throw Error('id repetido '+id);P[id]={id,p:'',name,lab,yrs,y:+y,sp,note,src,k:[],anc:1,o:true};if(w)PB[id]=w;if(f||m)ANC[id]=[f||'',m||'']}
// primos y sus hijos: solo el nombre y el parentesco.  id|nombre|pareja|de quién
const PRIMOS=`p01|José M.ª|Rosi|jm3
p02|M.ª Teresa|Ignacio|jm3
p03|Antonio|Amelia|an3
p04|Juan Manuel|Virtudes Llobet|an3
p05|Augusto|Carmen Montalvo|an3
p06|Pedro|Antonia|an3
p07|M.ª Teresa|Antonio|ma3
p08|M.ª Luisa|Javier|ma3
p09|José Manuel|Mercedes|ma3
p10|Mercedes|Antonio|ma3
p11|M.ª Carmen|José|cr3
p12|M.ª Pilar|Emilio|cr3
p13|Clemente|Margarita|es3
p14|Esther|Carlos|es3
p15|José M.ª|Pepa Latre|es3
p16|M.ª José|Vicente (?)|es3
p17|Manuel||es3
n01|Daniel||p01
n02|Lorena||p01
n03|Paloma||p02
n04|Nacho||p02
n05|Antonio||p03
n06|Javier||p03
n30|Joan||p04
n07|Mar||p06
n08|Pau||p06
n09|Antonio||p07
n10|José María||p07
n11|Ignacio||p07
n31|María||p07
n12|Javier||p08
n13|José María||p08
n14|M.ª Teresa||p08
n32|Álvaro||p08
n33|Santiago||p08
n34|Carmen||p08
n35|Pilar||p08
n36|José Manuel||p09
n37|Carlos||p09
n38|Pablo||p09
n39|Miguel||p09
n40|Juan||p09
n41|Andrés||p09
n42|Mercedes||p09
n15|María||p10
n16|Mercedes||p10
n43|Ignacio||p10
n17|M.ª Carmen||p11
n18|M.ª José||p11
n19|M.ª Pilar||p11
n20|José M.ª||p11
n21|Alberto||p12
n22|Javier||p12
n23|Esther||p13
n24|Laura||p13
n25|Fernando||p14
n26|Manuel||p14
n27|Ana||p15
n28|Sara||p15
n29|Celia||p15`;
PRIMOS.split('\n').forEach((l,i)=>{const[id,name,sp,p]=l.split('|');if(P[id])throw Error('id repetido '+id);P[id]={id,p:'',name,lab:name,yrs:'',y:2000+i,sp,note:'',src:/^(p0[4579]|p08|p10|p15|n(09|1[0-6]|2[789]|3|4))/.test(id)?'mÑ':'m',k:[],anc:1,o:true};ANC[id]=[p,'']});
// Los Caridad de Linares (l, antepasados) y los Álvarez Caridad (v, sin enlace conocido).  id|nombre|corto|años|orden|pareja|nota|padre|madre
const LINARES=`l01|Alonso Caridad|Alonso Caridad|vivía en 1615|1548|María San Blas Caridad|El más antiguo de la familia que se conoce. Nació hacia 1548.||
l26|María San Blas Caridad|María San Blas|n. hacia 1550|1550|Alonso Caridad||||
l02|Alonso Caridad San Blas|Alonso|hacia 1572–1634|1572|María López Berberi||l01|l26
l25|María López Berberi|María López|sin fechas|1575|Alonso Caridad San Blas|De ella viene el apellido Berberi, que llevaron sus hijos y un nieto.|||
l03|Francisco Caridad|Francisco|hacia 1570–1646|1573|Ana de la Peñuela||l01|l26
l33|Ana de la Peñuela|Ana de la Peñuela|sin fechas|1578|Francisco Caridad||||
l04|Jacinto Caridad Berberi|Jacinto|hacia 1615–1679|1615|Lucía López del Cañuelo, en 1643|Murió antes de 1679.|l02|l25
l24|Lucía López del Cañuelo|Lucía López|sin fechas|1620|Jacinto Caridad Berberi, en 1643||||
l05|Alonso Caridad Berberi, el mayor|Alonso|hacia 1610–1663|1610|||l02|l25
l06|Lucía Caridad|Lucía|n. hacia 1610|1610|Alonso Cobo del Castillo, en 1642|Su hija Marina se casó con Alonso Caridad Berberi, que era de la familia. Por eso venimos de Alonso y María San Blas por dos caminos.|l03|l33
l34|Alonso Cobo del Castillo|Alonso Cobo|sin fechas|1612|Lucía Caridad, en 1642||||
l07|Alonso Caridad Berberi|Alonso|n. hacia 1650|1650|Marina del Castillo Caridad||l04|l24
l23|Marina del Castillo Caridad|Marina|sin fechas|1652|Alonso Caridad Berberi|Era nieta de Francisco Caridad, el hermano del abuelo de su marido.|l34|l06
l08|Alonso Francisco Caridad Castillo|Alonso Francisco|n. 1683|1683|Sebastiana Francisca Zambrana Rivera|Alguacil mayor de la Inquisición. En 1718 vivía en la calle Chimeneas.|l07|l23
l22|Sebastiana Francisca Zambrana Rivera|Sebastiana Zambrana|sin fechas|1685|Alonso Francisco Caridad Castillo||||
l09|Antonio Jerónimo Caridad Zambrana|Antonio Jerónimo|n. 1715|1715|Juana Banegas de la Torre y Siles, en 1763|Alguacil mayor de la Inquisición en Córdoba, como lo había sido su padre en Linares.|l08|l22
l21|Juana Banegas de la Torre y Siles|Juana Banegas|sin fechas|1735|Antonio Jerónimo Caridad Zambrana, en 1763||l29|l30
l29|Diego José Banegas del Castillo y Molina|Diego José Banegas|sin fechas|1705|Leonor de la Torre y Siles||||
l30|Leonor de la Torre y Siles Caro Perales|Leonor de la Torre|sin fechas|1708|Diego José Banegas||||
l10|Alonso José Caridad Zambrana|Alonso José|n. 1709|1709|||l08|l22
l11|Marina Francisca Caridad Zambrana|Marina Francisca|n. 1710|1710|||l08|l22
l12|Catalina Caridad Zambrana|Catalina|n. 1713|1713|||l08|l22
l13|Sebastiana María Josefa Caridad Zambrana|Sebastiana|1716–1793|1716|||l08|l22
l14|Vicenta Caridad Zambrana|Vicenta|n. 1726|1726|||l08|l22
l15|Alonso Caridad Banegas|Alonso Caridad|1769–1837|1769|Rafaela Belinchón López, en 1791|En 1835 vivía en la calle Rosario, 8, de Linares. Hizo testamento el 30 de julio de 1837 ante Francisco Acedo y murió dos semanas después. Su hijo Antonio lo nombra en su propio testamento, en 1862.|l09|l21
l20|Rafaela Belinchón López|Rafaela Belinchón|sin fechas|1770|Alonso Caridad Banegas, en 1791|En 1862 ya había muerto. La nombra su hijo Antonio en el testamento.|l27|l28
l27|Pedro Melchor Belinchón Martínez|Pedro Belinchón|sin fechas|1740|Antonia López Pérez||l31|l32
l28|Antonia López Pérez|Antonia López|† 1815|1745|Pedro Melchor Belinchón Martínez||||
l31|Pedro Melchor Belinchón|Pedro M. Belinchón|sin fechas|1710|Isabel Martínez||||
l32|Isabel Martínez|Isabel Martínez|sin fechas|1712|Pedro Melchor Belinchón||||
l16|Diego Caridad Banegas|Diego|n. 1778|1778||Está en el padrón de Linares de 1813, en la calle Rentero.|l09|l21
l17|Juana Caridad Belinchón|Juana|n. 1793|1793|Agustín Mosquera Lozano, en 1810||l15|l20
l18|Antonia Caridad Belinchón|Antonia|1797–1825|1797|Juan María García-Pretel Herrera, en 1814|Un Pedro García Pretel, quizá hijo o pariente suyo, sale en el testamento de Antonio como albacea.|l15|l20
v01|Francisco Álvarez Caridad|Francisco Álvarez|n. 1622|1622|Juana Villalobos, en 1640|Nació en Luey, en Cantabria, y se casó en Linares. Su abuela se llamaba María Caridad. De ahí viene el apellido de esta familia.|
v02|Alfonso Álvarez Caridad y Villalobos|Alfonso|casado en 1699|1665|Juana María Villamayor, en 1699||v01
v03|Diego Vicente Álvarez Caridad y Villalobos|Diego Vicente|n. 1706|1706|Catalina Josefa Tenorio, en 1738|Es el Diego Caridad Villalobos de la casona de Baños de la Encina, donde fue regidor. Nació en Linares el 1 de junio de 1706. Fue alguacil mayor de Baños de la Encina y alcaide del castillo de Espeluy. En 1766 pleiteó para que se le reconociera como hidalgo.|v02
v04|Francisco Caridad Villalobos|Francisco|vivía en 1753|1702||Cura de Baños de la Encina. Era el prior de la iglesia de San Mateo cuando la ampliaron, en 1732, y en 1746 le regaló el púlpito. Tenía un molino de aceite y un mesón.|v02`;
for(const l of LINARES.split('\n')){const[id,name,lab,yrs,y,sp,note,p,m]=l.split('|'),v=id[0]==='v';if(P[id])throw Error('id repetido '+id);P[id]={id,p:'',name,lab,yrs,y:+y,sp,note,src:id==='v04'?'8Y':id==='v03'?'h8':v?'h':id==='l15'||id==='l20'?'áL':'L',k:[],anc:1,o:true,sue:v?1:0};if(id==='v01')PB[id]='lue';else if(v||/^(1|n\.)/.test(yrs)||id==='l01')PB[id]='lin';if(p||m)ANC[id]=[p||'',m||'']}
// hechos: persona|año|fecha|título|lugar|texto|documento
for(const l of `jcc|1892|13 jun 1892|Nace|lag||es4
jcc|1902|1902–1904|Estudia en el Instituto Cardenal Cisneros|mad|El expediente dice que era de La Guardia, en Jaén.|exc
jcc|1916|24 abr 1916|Pide la mano de Petra|vdu|La petición la hace en su nombre Pío Merino, el párroco.|un6
jcc|1917|29 dic 1917|Ingresa en el Cuerpo de Ingenieros Agrónomos|mad|Fue el número 2 de su promoción, según La Voz de Teruel.|es4
jcc|1928|22 ago 1928|Deja Castellón para dirigir el catastro de Soria|sor|El Heraldo lo despide como a un castellonense más.|
jcc|1930|8 feb 1930|Publica su carta|cas|Se da de baja de la Unión Patriótica, el partido de la dictadura.|crt
jcc|1930|2 oct 1930|Jefe de la Sección Agronómica|ter|Dirige también la granja del Estado.|vt1
jcc|1932|20 ene 1932|Ayuda por familia numerosa|ter||fam
jcc|1938|13 ene 1938|Lo expulsan del cuerpo|alb|Lo firma el ministro Vicente Uribe. La orden no da motivos.|sep
jcc|1939|31 oct 1939|Firma otra vez como ingeniero jefe|ter||
jcc|1943|1 jul 1943|Jefe interino en Albacete|alb||es4
jcc|1950|5 ene 1950|Asciende a ingeniero jefe de primera|alb||
jcc|1957|21 may 1957|Muere|val|El funeral de Albacete fue diez días después, en los franciscanos.|esq
pih|1890|27 jun 1890 (?)|Nace|vdu||
pih|1968|31 dic 1968|Muere|val||
mpc|1924|26 sep 1924|Nace|cas|Con su hermana gemela, María Luisa.|
mpc|2016|2016|Muere|||
jmc|1857|1857|Nace|rus||
gic|1858|Hacia 1858|Se va de Rus a Linares|lin|Con Quiteria y dos niños pequeños, Ildefonso y José María.|pn8
gic|1880|1880–1881|Jornalero, con una caballería|lin|Llevaba 22 años en Linares.|pn8
gic|1885|1885|El padrón lo da como industrial|lin||
qui|1890|1889–1891|Viuda, en la calle Rentero, 2|lin|Con su hijo sacerdote.|pr9
qui|1898|1898–1900|Vive sola|lin|Tiene 70 años.|
ild|1918|1918–1919|Empleado, en Menéndez Pelayo, 10|lin||
jmc|1858|Hacia 1858|Llega a Linares con un año|lin||pn8
jmc|1880|1880–1881|Estudiante|lin||pn8
jmc|1882|Cuaresma de 1882|Predica en San Francisco|lin|Sin cobrar.|
jmc|1882|10 nov 1882|Escribe al periódico La Fe|lin||lf8
jmc|1883|Febrero de 1883|No cabe la gente en San Francisco|lin|Las misiones estaban a su cargo.|fe8
jmc|1883|Verano de 1883|Habla en el Ateneo|lin|Reta a los presentes a contradecirle, y nadie responde.|fe8
jmc|1884|14 jul 1884|Predica en San Buenaventura|bae|Acababan de reabrir la iglesia, tras 49 años.|ba4
jmc|1886|12 ago 1886|Predica el día de Santa Clara|bae|En el convento de San Antonio.|
jmc|1887|Marzo de 1887|El Motín se mete con él|lin||mo8
jmc|1889|Abril de 1889|En el comité conservador, muy probablemente él|lin||co8
jmc|1890|1889–1891|Vive con su madre en la calle Rentero, 2|lin||pr9
jmc|1897|19 feb 1897|Capellán de un barco de la Trasatlántica, muy probablemente él||No se sabe en cuál.|tr9
jmc|1904|6 nov 1904|Predica en Santa Bárbara|mad||
jmc|1906|8 sep 1906|Predica en la fiesta de los de Sonseca|mad|En la parroquia de la Concepción.|im6
jmc|1911|Enero de 1911|Predica en los Santos Justo y Pastor|mad||
jmc|1881|29 oct 1881|Ya es sacerdote|lin|Vive con sus padres en la calle del Pontón.|r81
adc|1881|10 oct 1881|Vive en la calle Baeza, 16|lin|Con su marido, médico, dos hijos y tres sirvientes.|b81
adc|1887|Hacia 1887|Se queda viuda|lin||b86
adc|1892|1891–1893|Viuda y propietaria|lin|Vive con sus cuatro hijos.|v92
adc|1905|14 ene 1905|El juzgado de Jaén la busca|jae|Era la perjudicada en una causa por estafa.|ade
adc|1937|26 ago 1937|La República quita fincas en Linares a su nombre|lin|Las había heredado de su padre, y seguían a su nombre.|exp
ant|1798|25 oct 1798|Nace|lin||
ant|1839|15 sep 1839|Reclama la mina de las Infantas, muy probablemente él|lin||min
ant|1854|1854|Se casa con Tremedal Corral||Su primera mujer había muerto en octubre de 1853.|t62
ant|1859|7 jul 1859|Compra media posada en la calle de los Mesones|lin|Le costó 53.813 reales.|t62
ant|1862|20 ago 1862|Hace testamento|jae|Vivía en la calle del Obispo. Firmó él mismo.|t62
ant|1862|10 sep 1862|Muere de madrugada|jae||t62
tre|1863|11 jul 1863|Se casa con Antonio Alcázar|lin|Él tenía 34 años y era empleado.|m63
jmc|1877|Hacia 1877|Lo llaman para soldado|lin|Su padre se presenta por él.|
tre|1881|29 oct 1881|Vive en la calle del Pontón, 61|lin||a81
bau|1853|6 mar 1853|Nace|lin|En la calle Baeza.|
bau|1881|10 oct 1881|Doctor en Medicina|lin||b81
ild|1896|1896|Está en el padrón con seis hijos|lin||
jmc|1918|22 feb 1918|Se retrata con su nieto|mad|La foto se titula «El ayer y el mañana». La firma él.|f18
jmc|1923|21 ago 1923|Muere|lin||
adc|1913|8 may 1913 (?)|Muere|||
big|1886|Marzo de 1886|Muere|vdu||
jsm|1891|16 feb 1891|Muere|vdu||
pis|1917|16 may 1917|Figura como herrero|vdu|En la lista del Boletín de Palencia con quienes pagaban por su oficio.|her
jig|1885|1885|Nace|vdu||
jig|1906|24 ene 1906|Paga para no ir al servicio militar|goz|Le devolvieron el dinero en 1907.|red
jig|1910|Julio de 1910|Título de bachiller|mad|En el Instituto de San Isidro.|bac
jig|1912|29 mar 1912|Entra en una logia, probablemente él|mad||log
jig|1947|26 abr 1947 (?)|Muere|bue||
nig|1896|3 ago 1896 (?)|Nace|||
nig|1970|28 feb 1970|Muere|bue||
vig|1953|9 dic 1953|Muere|mad||
brd|1910|Abril de 1910|Cobra pensión de viuda|||pen
bno|1915|1915|Estudia en el Instituto Cardenal Cisneros|mad||exb
bno|1970|4 feb 1970|Vive en Olmedo|vld|El Diario Palentino habla de él.|
mai|1910|7 abr 1910|Nace|goz||
mau|1963|11 mar 1963|Muere|||
ada|1880|15 mar 1880 (?)|Nace|lin||b81
ada|1971|3 jul 1971 (?)|Muere|||
fra|1933|13 sep 1933|Muere|||
jm3|1917|5 jun 1917 (?)|Nace|mad||un7
jm3|1918|22 feb 1918|Foto con su abuelo|mad|Tenía ocho meses.|f18
jm3|1956|29 dic 1956|Profesor en la Escuela de Peritos Agrícolas|sev|De la asignatura de análisis agrícola.|
jm3|1957|11 may 1957|Premio nacional de investigación agraria|sev|Por un estudio de once años sobre cómo arde el tabaco.|pre
jm3|1977|24 jul 1977 (?)|Muere|||
an3|1918|1 nov 1918 (?)|Nace|mur||
an3|1974|27 dic 1974 (?)|Muere|val||
ma3|1920|2 ene 1920|Nace|cas||
ma3|1987|23 jul 1987 (?)|Muere|zar||
l08|1718|1718|Vive en la calle Chimeneas|lin||
l09|1763|1763|Se casa con Juana Banegas|lin||
l15|1837|30 jul 1837|Hace testamento|lin|Ante Francisco Acedo, folio 107.|tes
l15|1837|13 ago 1837|Muere|lin||
v01|1640|15 oct 1640|Se casa con Juana Villalobos|lin||hid
v03|1766|12 abr 1766|Pleitea por su hidalguía|lin||hid`.split('\n')){const[p,y,d,t,w,x,dc]=l.split('|');FACT.push({p,y:+y,d,t,w,x,dc})}
