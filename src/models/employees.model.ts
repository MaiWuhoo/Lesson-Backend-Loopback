import {Entity, model, property} from '@loopback/repository';

@model({
  settings: {
    mysql: {schema: 'classicmodels', table: 'employees'}
  }
})
export class Employees extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: false,
    required: true,
    precision: 10,
    scale: 0,
    mysql: {
      columnName: 'employeeNumber',
      dataType: 'int',
      nullable: 'N'
    }
  })
  employeeNumber: number;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'lastName',
      dataType: 'varchar',
      nullable: 'N'
    }
  })
  lastName: string;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'firstName',
      dataType: 'varchar',
      nullable: 'N'
    }
  })
  firstName: string;

  @property({
    type: 'string',
    required: true,
    length: 10,
    mysql: {
      columnName: 'extension',
      dataType: 'varchar',
      nullable: 'N'
    }
  })
  extension: string;

  @property({
    type: 'string',
    required: true,
    length: 100,
    mysql: {
      columnName: 'email',
      dataType: 'varchar',
      nullable: 'N'
    }
  })
  email: string;

  @property({
    type: 'string',
    required: true,
    length: 10,
    mysql: {
      columnName: 'officeCode',
      dataType: 'varchar',
      nullable: 'N'
    }
  })
  officeCode: string;

  @property({
    type: 'number',
    precision: 10,
    scale: 0,
    mysql: {
      columnName: 'reportsTo',
      dataType: 'int',
      nullable: 'Y'
    }
  })
  reportsTo?: number;

  @property({
    type: 'string',
    required: true,
    length: 50,
    mysql: {
      columnName: 'jobTitle',
      dataType: 'varchar',
      nullable: 'N'
    }
  })
  jobTitle: string;

  constructor(data?: Partial<Employees>) {
    super(data);
  }
}

export interface EmployeesRelations {
  // describe navigational properties here
}

export type EmployeesWithRelations = Employees & EmployeesRelations;
