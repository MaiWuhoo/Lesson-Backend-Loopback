import {Entity, model, property} from '@loopback/repository';

@model({
  settings: {
    mysql: {schema: 'classicmodels', table: 'customers'},
  },
})
export class Customers extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,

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
    required: true,
    length: 50,
    mysql: {
      columnName: 'customerName',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  customerName: string;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'contactLastName',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  contactLastName: string;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'contactFirstName',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  contactFirstName: string;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'phone',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  phone: string;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'addressLine1',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  addressLine1: string;

  @property({
    type: 'string',
    length: 50,
    mysql: {
      columnName: 'addressLine2',
      dataType: 'varchar',
      nullable: 'Y',
    },
  })
  addressLine2?: string;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'city',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  city: string;

  @property({
    type: 'string',
    length: 50,
    mysql: {
      columnName: 'state',
      dataType: 'varchar',
      nullable: 'Y',
    },
  })
  state?: string;

  @property({
    type: 'string',
    length: 15,
    mysql: {
      columnName: 'postalCode',
      dataType: 'varchar',
      nullable: 'Y',
    },
  })
  postalCode?: string;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'country',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  country: string;

  @property({
    type: 'number',
    precision: 10,
    scale: 0,
    mysql: {
      columnName: 'salesRepEmployeeNumber',
      dataType: 'int',
      nullable: 'Y',
    },
  })
  salesRepEmployeeNumber?: number;

  @property({
    type: 'number',
    precision: 10,
    scale: 2,
    mysql: {
      columnName: 'creditLimit',
      dataType: 'decimal',
      nullable: 'Y',
    },
  })
  creditLimit?: number;

  constructor(data?: Partial<Customers>) {
    super(data);
  }
}

export interface CustomersRelations {
  // describe navigational properties here
}

export type CustomersWithRelations = Customers & CustomersRelations;
