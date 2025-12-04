import {Entity, model, property} from '@loopback/repository';

@model({
  settings: {
    mysql: {schema: 'classicmodels', table: 'orders'},
  },
})
export class Orders extends Entity {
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
      nullable: 'N',
    },
  })
  orderNumber: number;

  @property({
    type: 'date',
    required: true,
    mysql: {
      columnName: 'orderDate',
      dataType: 'date',
      nullable: 'N',
    },
  })
  orderDate: Date;

  @property({
    type: 'date',
    required: true,
    mysql: {
      columnName: 'requiredDate',
      dataType: 'date',
      nullable: 'N',
    },
  })
  requiredDate: Date;

  @property({
    type: 'date',
    mysql: {
      columnName: 'shippedDate',
      dataType: 'date',
      nullable: 'Y',
    },
  })
  shippedDate?: Date;

  @property({
    type: 'string',
    required: true,
    length: 15,
    mysql: {
      columnName: 'status',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  status: string;

  @property({
    type: 'string',
    length: 65535,
    mysql: {
      columnName: 'comments',
      dataType: 'text',
      nullable: 'Y',
    },
  })
  comments?: string;

  @property({
    type: 'number',
    required: true,
    precision: 10,
    scale: 0,
    mysql: {
      columnName: 'customerNumber',
      dataType: 'int',
      nullable: 'N',
    },
  })
  customerNumber: number;

  constructor(data?: Partial<Orders>) {
    super(data);
  }
}

export interface OrdersRelations {
  // describe navigational properties here
}

export type OrdersWithRelations = Orders & OrdersRelations;
