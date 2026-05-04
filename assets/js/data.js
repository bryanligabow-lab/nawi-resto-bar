// ÑAWI RESTO BAR · Datos del menú
window.NAWI_DATA = {
  categories: [
    {
      id: 'cortes-res',
      title: 'Cortes Res',
      sub: 'A la parrilla',
      icon: '🥩',
      lead: 'Cortes premium acompañados de papas fritas o arroz chicloso y ensalada de temporada.',
      items: [
        { name: 'T-Bone', price: 15.00, desc: '350gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' },
        { name: 'Tomahawk', price: 17.00, desc: '350gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' },
        { name: 'Ribeye', price: 15.00, desc: '350gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' },
        { name: 'Picaña', price: 13.00, desc: '250gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' },
        { name: 'Bife', price: 13.00, desc: '250gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' },
        { name: 'Tira de Asado', price: 12.00, desc: '350gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' },
        { name: 'Lomo Fino', price: 12.00, desc: '250gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' },
        { name: 'Lomo en Salsa de Champiñones', price: 14.00, desc: '250gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' }
      ]
    },
    {
      id: 'pollo',
      title: 'Pollo',
      sub: 'Especiales',
      icon: '🍗',
      lead: 'Pechugas y preparaciones a base de pollo.',
      items: [
        { name: 'Pechuga en Salsa de Champiñones', price: 10.00, desc: 'Pechuga de pollo asada cubierta con nuestra salsa especial de champiñones y vino blanco, con papas fritas o arroz chicloso y ensalada' },
        { name: 'Pechuga a la Pimienta', price: 10.00, desc: 'Pechuga asada con salsa especial de pimienta y vino blanco, con papas fritas o arroz chicloso y ensalada' },
        { name: 'Cordon Bleu', price: 12.00, desc: 'Delicioso filete de pollo relleno con jamón y queso mozzarella, empanizado y dorado a la perfección' }
      ]
    },
    {
      id: 'cortes-cerdo',
      title: 'Cortes Cerdo',
      sub: 'Sabores ahumados',
      icon: '🐖',
      lead: 'Costillas y cortes de cerdo con guarniciones a elección.',
      items: [
        { name: 'Costillas BBQ', price: 10.00, desc: '350gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' },
        { name: 'Matambre', price: 12.00, desc: '350gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' },
        { name: 'Panceta', price: 12.00, desc: '350gr. acompañado de papas fritas o arroz chicloso y ensalada de temporada' }
      ]
    },
    {
      id: 'hamburguesas',
      title: 'Hamburguesas',
      sub: 'Pan suave & carne',
      icon: '🍔',
      lead: 'Hamburguesas artesanales preparadas a la parrilla.',
      items: [
        { name: 'Clásica', price: 8.00, desc: '200gr. de carne de res a la parrilla, lechuga orgánica, tomate, cebolla, queso derretido, mayonesa y salsa especial' },
        { name: 'BBQ', price: 10.00, desc: '200gr. de carne con salsa BBQ, queso fundido, cebolla caramelizada, tocino crujiente, lechuga y tomate' },
        { name: 'Doble Carne', price: 12.00, desc: 'Dos jugosos medallones, queso derretido, lechuga, tomate y cebolla. Para verdaderos amantes de la carne' },
        { name: 'Hawaiana', price: 10.00, desc: 'Carne de res con jugosa rodaja de piña, jamón, queso derretido y un toque de salsa especial' }
      ]
    },
    {
      id: 'alitas',
      title: 'Alitas',
      sub: 'Picadas & salsas',
      icon: '🍗',
      lead: 'Alitas crujientes con salsas a elección.',
      items: [
        { name: '6 Alitas', price: 6.00, desc: 'Porción de 6 alitas con tu salsa favorita' },
        { name: '12 Alitas', price: 10.00, desc: 'Porción de 12 alitas para compartir' },
        { name: '30 Alitas', price: 20.00, desc: 'Bandeja XL de 30 alitas para grupo' }
      ],
      extras: [
        { title: 'Salsas', list: ['Miel y mostaza', 'BBQ', 'Picantes', 'Maracuyá'] },
        { title: 'Guarniciones', list: ['Arroz chicloso · $2.00', 'Papas fritas · $2.00'] }
      ]
    },
    {
      id: 'picadas',
      title: 'Picadas',
      sub: 'Para compartir',
      icon: '🧀',
      lead: 'Tablas y entradas perfectas para acompañar tus tragos.',
      items: [
        { name: 'Nachos con Queso y Carne', price: 6.50, desc: 'Nachos crujientes con queso fundido y carne molida' },
        { name: 'Picada Tres Carnes', price: 8.00, desc: 'Selección de tres carnes para compartir' }
      ]
    },
    {
      id: 'cocteles',
      title: 'Cócteles',
      sub: 'Mixología',
      icon: '🍹',
      lead: 'Cócteles clásicos y de autor preparados por nuestros bartenders.',
      items: [
        { name: 'Mojito', price: 6.50, desc: 'Ron blanco, hierba buena fresca, jugo de limón, azúcar y un toque de soda' },
        { name: 'Piña Colada', price: 7.00, desc: 'Suave y cremosa mezcla de ron blanco, crema de coco y jugo natural de piña' },
        { name: 'Tequila Sunrise', price: 6.50, desc: 'Tequila, jugo de naranja y granadina. Visualmente espectacular' },
        { name: 'Cuba Libre', price: 6.50, desc: 'Ron, cola y un toque de limón' },
        { name: 'Margarita', price: 6.50, desc: 'Tequila, licor de naranja y jugo de limón con borde de sal' },
        { name: 'Moscow Mule', price: 8.00, desc: 'Vodka, ginger beer y jugo de limón' },
        { name: 'Martini', price: 6.50, desc: 'Ginebra o vodka con vermout, decorado con aceituna' },
        { name: 'Sexo en la Playa', price: 6.50, desc: 'Vodka, licor de durazno, jugo de naranja y arándano' },
        { name: 'Negroni', price: 8.00, desc: 'Ginebra, vermout y campari en partes iguales' },
        { name: 'Mimosa', price: 6.00, desc: 'Champagne o vino espumoso con jugo de naranja' },
        { name: 'Pantera Rosa', price: 8.00, desc: 'Licor de crema, crema de leche y un toque de granadina' },
        { name: 'Aperol Spritz', price: 8.00, desc: 'Aperol, prosecco y un toque de soda' }
      ]
    },
    {
      id: 'cervezas',
      title: 'Cervezas',
      sub: 'Frías & nacionales',
      icon: '🍺',
      lead: 'Cervezas seleccionadas, siempre bien frías.',
      items: [
        { name: 'Club', price: 3.00, desc: 'Cerveza nacional clásica' },
        { name: 'Corona', price: 3.50, desc: 'Cerveza mexicana con limón' },
        { name: 'Modelo', price: 4.00, desc: 'Cerveza modelo especial' }
      ]
    },
    {
      id: 'micheladas',
      title: 'Micheladas',
      sub: 'Refrescantes',
      icon: '🍻',
      lead: 'Micheladas en distintos sabores.',
      items: [
        { name: 'Limón', price: 5.00, desc: 'Michelada clásica de limón' },
        { name: 'Maracuyá', price: 5.00, desc: 'Sabor tropical de maracuyá' },
        { name: 'Mango', price: 5.00, desc: 'Sabor dulce de mango' },
        { name: 'Mixta', price: 6.00, desc: 'Combinación de sabores' }
      ]
    },
    {
      id: 'whisky',
      title: 'Whisky',
      sub: 'Botella & vaso',
      icon: '🥃',
      lead: 'Selección de whiskys premium.',
      items: [
        { name: 'Jhony Rojo · Botella', price: 50.00, desc: 'Botella completa' },
        { name: 'Jhony Rojo · Vaso', price: 5.00, desc: 'Vaso individual' },
        { name: 'Jhony Negro · Botella', price: 100.00, desc: 'Botella completa' },
        { name: 'Jhony Negro · Vaso', price: 8.00, desc: 'Vaso individual' },
        { name: 'Jhony Doble Black · Botella', price: 120.00, desc: 'Botella completa' },
        { name: 'Jhony Doble Black · Vaso', price: 10.00, desc: 'Vaso individual' },
        { name: 'Buchanans Delux', price: 100.00, desc: 'Botella · Vaso $8.00' },
        { name: 'Buchanans Master', price: 120.00, desc: 'Botella · Vaso $10.00' },
        { name: 'Old Pard', price: 90.00, desc: 'Botella' }
      ]
    },
    {
      id: 'aguardiente',
      title: 'Aguardiente',
      sub: 'Tradicional',
      icon: '🍶',
      lead: 'Aguardiente seleccionado.',
      items: [
        { name: 'Antioqueño', price: 35.00, desc: 'Botella' },
        { name: 'Amarillo', price: 40.00, desc: 'Botella' }
      ]
    },
    {
      id: 'vinos',
      title: 'Vinos',
      sub: 'Botella & sangría',
      icon: '🍷',
      lead: 'Vinos y sangrías de la casa.',
      items: [
        { name: 'Botella de Vino', price: 15.00, desc: 'Vino tinto o blanco de la casa' },
        { name: 'Jarra de Sangría', price: 18.00, desc: 'Sangría de la casa para compartir' },
        { name: 'Copa de Sangría', price: 6.00, desc: 'Copa individual' }
      ]
    },
    {
      id: 'jugos',
      title: 'Jugos Naturales',
      sub: 'Refrescantes',
      icon: '🧃',
      lead: 'Jugos preparados con frutas frescas.',
      items: [
        { name: 'Lemon Pink', price: 3.00, desc: 'Limonada con frutos rojos' },
        { name: 'Limonada Clásica', price: 2.50, desc: 'Limonada tradicional' },
        { name: 'Maracuyá', price: 2.50, desc: 'Jugo natural de maracuyá' }
      ]
    },
    {
      id: 'frozen',
      title: 'Frozen',
      sub: 'Heladas',
      icon: '🧊',
      lead: 'Bebidas heladas estilo frozen.',
      items: [
        { name: 'Mora', price: 3.50, desc: 'Frozen de mora' },
        { name: 'Maracuyá', price: 3.50, desc: 'Frozen de maracuyá' },
        { name: 'Coco', price: 3.50, desc: 'Frozen de coco' },
        { name: 'Frutos Rojos', price: 3.50, desc: 'Frozen de frutos rojos' }
      ]
    },
    {
      id: 'bebidas',
      title: 'Bebidas',
      sub: 'Sin alcohol',
      icon: '🥤',
      lead: 'Aguas y refrescos.',
      items: [
        { name: 'Agua sin gas', price: 1.00, desc: 'Personal' },
        { name: 'Agua con gas', price: 1.50, desc: 'Personal' },
        { name: 'Cola Personal', price: 1.50, desc: 'Cola personal' },
        { name: 'Puzze Tea', price: 1.50, desc: 'Té frío' }
      ]
    }
  ]
};
