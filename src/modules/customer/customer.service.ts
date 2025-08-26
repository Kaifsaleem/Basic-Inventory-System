import { Injectable } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { Customer } from './customer.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class CustomerService {
  constructor(
    @InjectModel(Customer.name)
    private customerModel: Model<Customer>,
  ) {}
  async create(createCustomerDto: CreateCustomerDto) {
    const createdCustomer = new this.customerModel(createCustomerDto);
    const savedCustomer = await createdCustomer.save();
    return savedCustomer.toObject();
  }

  async findAll() {
    const customers = await this.customerModel.find();
    return customers.map((customer) => customer.toObject());
  }

  async findOne(id: string) {
    return await this.customerModel.findById(id).lean();
  }

  async update(id: string, updateCustomerDto: UpdateCustomerDto) {
    return await this.customerModel
      .findByIdAndUpdate(id, updateCustomerDto, { new: true })
      .exec();
  }

  async remove(id: string) {
    return await this.customerModel.findByIdAndDelete(id).exec();
  }
}
