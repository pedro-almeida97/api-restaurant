import { Knex } from 'knex'

export async function seed(knex: Knex): Promise<void> {
  // Deletes ALL existing entries
  await knex('products').del()

  // Inserts seed entries
  await knex('products').insert([
    { name: 'Pizza Margherita', price: 39.9 },
    { name: 'Hambúrguer Artesanal', price: 27.5 },
    { name: 'Batata Frita', price: 14.0 },
    { name: 'Refrigerante Lata', price: 6.5 },
    { name: 'Suco Natural de Laranja', price: 9.9 },
    { name: 'Salada Caesar', price: 22.0 },
    { name: 'Macarrão à Bolonhesa', price: 34.0 },
    { name: 'Tiramisu', price: 18.0 },
    { name: 'Café Espresso', price: 5.0 },
    { name: 'Água Mineral', price: 4.0 },
  ])
}
