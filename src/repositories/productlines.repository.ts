import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MysqlconnectionDataSource} from '../datasources';
import {Productlines, ProductlinesRelations} from '../models';

export class ProductlinesRepository extends DefaultCrudRepository<
  Productlines,
  typeof Productlines.prototype.productLine,
  ProductlinesRelations
> {
  constructor(
    @inject('datasources.mysqlconnection') dataSource: MysqlconnectionDataSource,
  ) {
    super(Productlines, dataSource);
  }
}
