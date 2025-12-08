import {Entity, model, property} from '@loopback/repository';

@model({
  settings: {
    mysql: {schema: 'classicmodels', table: 'products'},
  },
})
export class Products extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: false,

    length: 15,
    mysql: {
      columnName: 'productCode',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  productCode: string;

  @property({
    type: 'string',
    required: true,
    length: 70,
    mysql: {
      columnName: 'productName',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  productName: string;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'productLine',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  productLine: string;

  @property({
    type: 'string',
    required: true,
    length: 10,
    mysql: {
      columnName: 'productScale',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  productScale: string;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'productVendor',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  productVendor: string;

  @property({
    type: 'string',
    required: true,
    length: 65535,
    mysql: {
      columnName: 'productDescription',
      dataType: 'text',
      nullable: 'N',
    },
  })
  productDescription: string;

  @property({
    type: 'number',
    required: true,
    precision: 5,
    scale: 0,
    mysql: {
      columnName: 'quantityInStock',
      dataType: 'smallint',
      nullable: 'N',
    },
  })
  quantityInStock: number;

  @property({
    type: 'number',
    required: true,
    precision: 10,
    scale: 2,
    mysql: {
      columnName: 'buyPrice',
      dataType: 'decimal',
      nullable: 'N',
    },
  })
  buyPrice: number;

  @property({
    type: 'number',
    required: true,
    precision: 10,
    scale: 2,
    mysql: {
      columnName: 'MSRP',
      dataType: 'decimal',
      nullable: 'N',
    },
  })
  msrp: number;

  constructor(data?: Partial<Products>) {
    super(data);
  }
}

export interface ProductsRelations {
  // describe navigational properties here
}

export type ProductsWithRelations = Products & ProductsRelations;
