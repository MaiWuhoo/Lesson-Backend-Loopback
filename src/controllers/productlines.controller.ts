import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  post,
  param,
  get,
  getModelSchemaRef,
  patch,
  put,
  del,
  requestBody,
  response,
} from '@loopback/rest';
import {Productlines} from '../models';
import {ProductlinesRepository} from '../repositories';

export class ProductlinesController {
  constructor(
    @repository(ProductlinesRepository)
    public productlinesRepository : ProductlinesRepository,
  ) {}

  @post('/productlines')
  @response(200, {
    description: 'Productlines model instance',
    content: {'application/json': {schema: getModelSchemaRef(Productlines)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Productlines, {
            title: 'NewProductlines',
            exclude: ['productLine'],
          }),
        },
      },
    })
    productlines: Omit<Productlines, 'productLine'>,
  ): Promise<Productlines> {
    return this.productlinesRepository.create(productlines);
  }

  @get('/productlines/count')
  @response(200, {
    description: 'Productlines model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Productlines) where?: Where<Productlines>,
  ): Promise<Count> {
    return this.productlinesRepository.count(where);
  }

  @get('/productlines')
  @response(200, {
    description: 'Array of Productlines model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Productlines, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Productlines) filter?: Filter<Productlines>,
  ): Promise<Productlines[]> {
    return this.productlinesRepository.find(filter);
  }

  @patch('/productlines')
  @response(200, {
    description: 'Productlines PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Productlines, {partial: true}),
        },
      },
    })
    productlines: Productlines,
    @param.where(Productlines) where?: Where<Productlines>,
  ): Promise<Count> {
    return this.productlinesRepository.updateAll(productlines, where);
  }

  @get('/productlines/{id}')
  @response(200, {
    description: 'Productlines model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Productlines, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Productlines, {exclude: 'where'}) filter?: FilterExcludingWhere<Productlines>
  ): Promise<Productlines> {
    return this.productlinesRepository.findById(id, filter);
  }

  @patch('/productlines/{id}')
  @response(204, {
    description: 'Productlines PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Productlines, {partial: true}),
        },
      },
    })
    productlines: Productlines,
  ): Promise<void> {
    await this.productlinesRepository.updateById(id, productlines);
  }

  @put('/productlines/{id}')
  @response(204, {
    description: 'Productlines PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() productlines: Productlines,
  ): Promise<void> {
    await this.productlinesRepository.replaceById(id, productlines);
  }

  @del('/productlines/{id}')
  @response(204, {
    description: 'Productlines DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.productlinesRepository.deleteById(id);
  }
}
