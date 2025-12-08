import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  param,
  patch,
  post,
  put,
  requestBody,
  response,
} from '@loopback/rest';
import {Offices} from '../models';
import {OfficesRepository} from '../repositories';

export class OfficesController {
  constructor(
    @repository(OfficesRepository)
    public officesRepository: OfficesRepository,
  ) {}

  @post('/offices')
  @response(200, {
    description: 'Offices model instance',
    content: {'application/json': {schema: getModelSchemaRef(Offices)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Offices, {
            title: 'NewOffices',
            exclude: ['officeCode'],
          }),
        },
      },
    })
    offices: Omit<Offices, 'officeCode'>,
  ): Promise<Offices> {
    // Find last office code
    const lastOffice = await this.officesRepository.findOne({
      order: ['officeCode DESC'],
    });

    // Generate next number as string
    let nextNumber = 1;
    if (lastOffice && lastOffice.officeCode) {
      // Convert string to number, then +1
      nextNumber = parseInt(lastOffice.officeCode) + 1;
    }

    const newOffice = {
      ...offices,
      officeCode: nextNumber.toString(), // Convert back to string
    };

    return this.officesRepository.create(newOffice);
  }

  @get('/offices/count')
  @response(200, {
    description: 'Offices model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(@param.where(Offices) where?: Where<Offices>): Promise<Count> {
    return this.officesRepository.count(where);
  }

  @get('/offices')
  @response(200, {
    description: 'Array of Offices model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Offices, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Offices) filter?: Filter<Offices>,
  ): Promise<Offices[]> {
    return this.officesRepository.find(filter);
  }

  @patch('/offices')
  @response(200, {
    description: 'Offices PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Offices, {partial: true}),
        },
      },
    })
    offices: Offices,
    @param.where(Offices) where?: Where<Offices>,
  ): Promise<Count> {
    return this.officesRepository.updateAll(offices, where);
  }

  @get('/offices/{id}')
  @response(200, {
    description: 'Offices model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Offices, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Offices, {exclude: 'where'})
    filter?: FilterExcludingWhere<Offices>,
  ): Promise<Offices> {
    return this.officesRepository.findById(id, filter);
  }

  @patch('/offices/{id}')
  @response(204, {
    description: 'Offices PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Offices, {partial: true}),
        },
      },
    })
    offices: Offices,
  ): Promise<void> {
    await this.officesRepository.updateById(id, offices);
  }

  @put('/offices/{id}')
  @response(204, {
    description: 'Offices PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() offices: Offices,
  ): Promise<void> {
    await this.officesRepository.replaceById(id, offices);
  }

  @del('/offices/{id}')
  @response(204, {
    description: 'Offices DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.officesRepository.deleteById(id);
  }
}
