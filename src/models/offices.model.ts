import {Entity, model, property} from '@loopback/repository';

@model({
  settings: {
    mysql: {schema: 'classicmodels', table: 'offices'},
  },
})
export class Offices extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: false,
    required: true,
    length: 10,
    mysql: {
      columnName: 'officeCode',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  officeCode: string;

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
    type: 'string',
    required: true,
    length: 15,
    mysql: {
      columnName: 'postalCode',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  postalCode: string;

  @property({
    type: 'string',
    required: true,
    length: 10,
    mysql: {
      columnName: 'territory',
      dataType: 'varchar',
      nullable: 'N',
    },
  })
  territory: string;

  constructor(data?: Partial<Offices>) {
    super(data);
  }
}

export interface OfficesRelations {
  // describe navigational properties here
}

export type OfficesWithRelations = Offices & OfficesRelations;
