export const product = {
  product: {
    // sub_sub_category_id: null, //inutil
    manual_confirmed: 'chequeado',
    real_state: 'bien cuidado',
    sub_category: { id: 8, name: 'moviles' },
    brand: { id: 5, name: 'Apple' },
    product_type: { id: 1, name: 'iphone' },
    model: { id: 32, name: '13' },
    color: {},
    specs: [{ id: 7, name: '128gb' }],
    defects: [],
    extras: [{ id: 5, name: 'caja' }],
    tags: [{ id: 2, name: 'no_negociable' }],
    // subcategory_id: 8,
    // id: 167056,
    // article_id: 'wzvn1gm2n7jl',
    // time_to_sell: 77592911,
    // price: 610,
    // title: 'iPhone 13 128GB 100%',
    // description:
    //   'Precio NO negociable \n\niPhone 13 128GB\nExcelente estado, menos de un mes de uso\nEstá prácticamente a estrenar\nCon caja y cable de carga\n\nPrecio NO NEGOCIABLE!!',
    // state: null, ?? repetido
    // creation_date: 1694340500638,
    // distance: 5,
    // article_url: 'https://es.wallapop.com/item/iphone-13-128gb-100-933898289',
    // postal_code: '08002',
    // user_id: 'e65yq49gvpjo',
    // allows_shipping: 1,
    // free_shipping: 0,
    // city: 'Barcelona',
    // reserved_date: 1694418093549,
    // sold: 1,??
    // article_status: 'vendido',??
    // w_brand: 'Apple',
    // w_model: 'iPhone 13',
    // w_state: null, ?? repetido
    // w_sub_category: 'Smartphone',
    // w_sub_sub_category: 'null',
    // views: 140,
    // favorites: 0,
    // sale_date: 1694508144000,
    // images: [
    //   'https://cdn.wallapop.com/images/10420/fg/0o/__/c10420p933898289/i3471997712.jpg?pictureSize=W800',
    //   'https://cdn.wallapop.com/images/10420/fg/0o/__/c10420p933898289/i3471997940.jpg?pictureSize=W800',
    //   'https://cdn.wallapop.com/images/10420/fg/0o/__/c10420p933898289/i3471997947.jpg?pictureSize=W800',
    //   'https://cdn.wallapop.com/images/10420/fg/0o/__/c10420p933898289/i3471997887.jpg?pictureSize=W800',
    //   'https://cdn.wallapop.com/images/10420/fg/0o/__/c10420p933898289/i3471997919.jpg?pictureSize=W800',
    //   'https://cdn.wallapop.com/images/10420/fg/0o/__/c10420p933898289/i3471997934.jpg?pictureSize=W800',
    //   'https://cdn.wallapop.com/images/10420/fg/0o/__/c10420p933898289/i3471997904.jpg?pictureSize=W800',
    // ],
    // category: { id: 16000, name: 'Móviles y Telefonía' },
  },
};

// MEJORAS PARA LA ESTRUCTURA DE DATOS EN LA BSE DE DATOS
//  Eliminar los campos repetidos
// Hay los campos "sub_Category", "subcategory_id" y "w_sub_category", averiguar que se peude hacer
// Eliminar los campos que no se usan como por ejemplo: sub_sub_category_id
// Añadir campo "w_category" para guardar la categoría de wallapop
// Los campos originales de wallapop no se podrán modificar
// Mucho tiempo reservado, Des reservado y Borrado serán campos de "article_status"
