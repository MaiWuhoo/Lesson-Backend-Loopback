import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MysqlconnectionDataSource} from '../datasources';
import {Orderdetails, OrderdetailsRelations} from '../models';

export class OrderdetailsRepository extends DefaultCrudRepository<
  Orderdetails,
  typeof Orderdetails.prototype.orderNumber,
  OrderdetailsRelations
> {
  constructor(
    @inject('datasources.mysqlconnection') dataSource: MysqlconnectionDataSource,
  ) {
    super(Orderdetails, dataSource);
  }
}
