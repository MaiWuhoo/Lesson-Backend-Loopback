import {Entity, model, property} from '@loopback/repository';

@model({
  settings: {
    mysql: {schema: 'classicmodels', table: 'productlines'},
  },
})
export class Productlines extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: false,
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
    length: 4000,
    mysql: {
      columnName: 'textDescription',
      dataType: 'varchar',
      nullable: 'Y',
    },
  })
  textDescription?: string;

  @property({
    type: 'string',
    length: 16777215,
    mysql: {
      columnName: 'htmlDescription',
      dataType: 'mediumtext',
      nullable: 'Y',
    },
  })
  htmlDescription?: string;

  @property({
    type: 'buffer',
    length: 16777215,
    mysql: {
      columnName: 'image',
      dataType: 'mediumblob',
      nullable: 'Y',
    },
  })
  image?: Buffer;

  constructor(data?: Partial<Productlines>) {
    super(data);
  }
}

export interface ProductlinesRelations {
  // describe navigational properties here
}

export type ProductlinesWithRelations = Productlines & ProductlinesRelations;
