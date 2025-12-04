import {Entity, model, property} from '@loopback/repository';

@model({
  settings: {
    mysql: {schema: 'classicmodels', table: 'payments'},
  },
})
export class Payments extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: false,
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

  @property({
    type: 'string',
    id: true,
    generated: false,
    required: true,
    length: 50,
    mysql: {
      columnName: 'checkNumber',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  checkNumber: string;

  @property({
    type: 'date',
    required: true,
    mysql: {
      columnName: 'paymentDate',
      dataType: 'date',
      nullable: 'N',
    },
  })
  paymentDate: Date;

  @property({
    type: 'number',
    required: true,
    precision: 10,
    scale: 2,
    mysql: {
      columnName: 'amount',
      dataType: 'decimal',
      nullable: 'N',
    },
  })
  amount: number;

  constructor(data?: Partial<Payments>) {
    super(data);
  }
}

export interface PaymentsRelations {
  // describe navigational properties here
}

export type PaymentsWithRelations = Payments & PaymentsRelations;
