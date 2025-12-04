import {Entity, model, property} from '@loopback/repository';

@model({
  settings: {
    mysql: {schema: 'classicmodels', table: 'orderdetails'}
  }
})
export class Orderdetails extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: false,
    required: true,
    precision: 10,
    scale: 0,
    mysql: {
      columnName: 'orderNumber',
      dataType: 'int',
      nullable: 'N'
    }
  })
  orderNumber: number;

  @property({
    type: 'string',
    id: true,
    generated: false,
    required: true,
    length: 15,
    mysql: {
      columnName: 'productCode',
      dataType: 'varchar',
      nullable: 'N'
    }
  })
  productCode: string;

  @property({
    type: 'number',
    required: true,
    precision: 10,
    scale: 0,
    mysql: {
      columnName: 'quantityOrdered',
      dataType: 'int',
      nullable: 'N'
    }
  })
  quantityOrdered: number;

  @property({
    type: 'number',
    required: true,
    precision: 10,
    scale: 2,
    mysql: {
      columnName: 'priceEach',
      dataType: 'decimal',
      nullable: 'N'
    }
  })
  priceEach: number;

  @property({
    type: 'number',
    required: true,
    precision: 5,
    scale: 0,
    mysql: {
      columnName: 'orderLineNumber',
      dataType: 'smallint',
      nullable: 'N'
    }
  })
  orderLineNumber: number;

  constructor(data?: Partial<Orderdetails>) {
    super(data);
  }
}

export interface OrderdetailsRelations {
  // describe navigational properties here
}

export type OrderdetailsWithRelations = Orderdetails & OrderdetailsRelations;
