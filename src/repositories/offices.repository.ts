import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MysqlconnectionDataSource} from '../datasources';
import {Offices, OfficesRelations} from '../models';

export class OfficesRepository extends DefaultCrudRepository<
  Offices,
  typeof Offices.prototype.officeCode,
  OfficesRelations
> {
  constructor(
    @inject('datasources.mysqlconnection') dataSource: MysqlconnectionDataSource,
  ) {
    super(Offices, dataSource);
  }
}
