import { Injectable } from '@nestjs/common';
import { CreateManufacturerDto } from './dto/create-manufacturer.dto';
import { UpdateManufacturerDto } from './dto/update-manufacturer.dto';
import { Manufacturer } from './manufacturer.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class ManufacturerService {
  constructor(
    @InjectModel(Manufacturer.name)
    private manufacturerModel: Model<Manufacturer>,
  ) {}
  async create(createManufacturerDto: CreateManufacturerDto) {
    const createdManufacturer = new this.manufacturerModel(
      createManufacturerDto,
    );
    const savedManufacturer = await createdManufacturer.save();
    return savedManufacturer.toObject();
  }

  async findAll() {
    const manufacturers = await this.manufacturerModel.find();
    return manufacturers.map((manufacturer) => manufacturer.toObject());
  }

  async findOne(id: string) {
    return await this.manufacturerModel.findById(id).lean();
  }

  async update(id: string, updateManufacturerDto: UpdateManufacturerDto) {
    return await this.manufacturerModel
      .findByIdAndUpdate(id, updateManufacturerDto, { new: true })
      .exec();
  }

  async remove(id: string) {
    return await this.manufacturerModel.findByIdAndDelete(id).exec();
  }
}
