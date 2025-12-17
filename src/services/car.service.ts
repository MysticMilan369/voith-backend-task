import { prisma } from '@/config/database.config';
import { Prisma } from '@prisma/client';
import { AppError } from '@/lib/errors';

interface CarInput {
  makeName: string;
  modelName: string;
  trimName?: string | null;
  trimDescription?: string | null;
  engineType: string;
  engineFuelType?: string | null;
  engineCylinders?: string | null;
  engineSize?: number | null;
  engineHorsepowerHp?: number | null;
  engineHorsepowerRpm?: number | null;
  engineDriveType?: string | null;
  bodyType: string;
  bodyDoors?: number | null;
  bodySeats?: number | null;
}

interface CarFilters {
  makeName?: string;
  modelName?: string;
  engineType?: string;
  bodyType?: string;
  search?: string;
}

export class CarService {
  static async getAll(filters: CarFilters, limit = 10, offset = 0) {
    const where: Prisma.CarWhereInput = {};

    if (filters.makeName) where.makeName = { contains: filters.makeName };
    if (filters.modelName) where.modelName = { contains: filters.modelName };
    if (filters.engineType) where.engineType = { contains: filters.engineType };
    if (filters.bodyType) where.bodyType = { contains: filters.bodyType };
    if (filters.search) {
      where.OR = [
        { makeName: { contains: filters.search } },
        { modelName: { contains: filters.search } },
        { trimName: { contains: filters.search } },
      ];
    }

    const [cars, total] = await Promise.all([
      prisma.car.findMany({ where, skip: offset, take: limit, orderBy: { id: 'desc' } }),
      prisma.car.count({ where }),
    ]);

    return { cars, total, limit, offset };
  }

  static async getById(id: number) {
    const car = await prisma.car.findUnique({ where: { id } });
    if (!car) throw new AppError('Car not found', 404);
    return car;
  }

  static async create(data: CarInput) {
    return prisma.car.create({
      data: {
        makeName: data.makeName,
        modelName: data.modelName,
        trimName: data.trimName ?? null,
        trimDescription: data.trimDescription ?? null,
        engineType: data.engineType,
        engineFuelType: data.engineFuelType ?? null,
        engineCylinders: data.engineCylinders ?? null,
        engineSize: data.engineSize ?? null,
        engineHorsepowerHp: data.engineHorsepowerHp ?? null,
        engineHorsepowerRpm: data.engineHorsepowerRpm ?? null,
        engineDriveType: data.engineDriveType ?? null,
        bodyType: data.bodyType,
        bodyDoors: data.bodyDoors ?? null,
        bodySeats: data.bodySeats ?? null,
      },
    });
  }

  static async update(id: number, data: Partial<CarInput>) {
    const car = await prisma.car.findUnique({ where: { id } });
    if (!car) throw new AppError('Car not found', 404);

    const updateData: Prisma.CarUpdateInput = {};
    if (data.makeName) updateData.makeName = data.makeName;
    if (data.modelName) updateData.modelName = data.modelName;
    if (data.trimName !== undefined) updateData.trimName = data.trimName ?? null;
    if (data.trimDescription !== undefined)
      updateData.trimDescription = data.trimDescription ?? null;
    if (data.engineType) updateData.engineType = data.engineType;
    if (data.engineFuelType !== undefined) updateData.engineFuelType = data.engineFuelType ?? null;
    if (data.engineCylinders !== undefined)
      updateData.engineCylinders = data.engineCylinders ?? null;
    if (data.engineSize !== undefined) updateData.engineSize = data.engineSize ?? null;
    if (data.engineHorsepowerHp !== undefined)
      updateData.engineHorsepowerHp = data.engineHorsepowerHp ?? null;
    if (data.engineHorsepowerRpm !== undefined)
      updateData.engineHorsepowerRpm = data.engineHorsepowerRpm ?? null;
    if (data.engineDriveType !== undefined)
      updateData.engineDriveType = data.engineDriveType ?? null;
    if (data.bodyType) updateData.bodyType = data.bodyType;
    if (data.bodyDoors !== undefined) updateData.bodyDoors = data.bodyDoors ?? null;
    if (data.bodySeats !== undefined) updateData.bodySeats = data.bodySeats ?? null;

    return prisma.car.update({ where: { id }, data: updateData });
  }

  static async delete(id: number) {
    const car = await prisma.car.findUnique({ where: { id } });
    if (!car) throw new AppError('Car not found', 404);
    await prisma.car.delete({ where: { id } });
    return { message: 'Car deleted successfully' };
  }

  static async bulkCreate(cars: CarInput[]) {
    const data = cars.map((car) => ({
      makeName: car.makeName,
      modelName: car.modelName,
      trimName: car.trimName ?? null,
      trimDescription: car.trimDescription ?? null,
      engineType: car.engineType,
      engineFuelType: car.engineFuelType ?? null,
      engineCylinders: car.engineCylinders ?? null,
      engineSize: car.engineSize ?? null,
      engineHorsepowerHp: car.engineHorsepowerHp ?? null,
      engineHorsepowerRpm: car.engineHorsepowerRpm ?? null,
      engineDriveType: car.engineDriveType ?? null,
      bodyType: car.bodyType,
      bodyDoors: car.bodyDoors ?? null,
      bodySeats: car.bodySeats ?? null,
    }));

    const result = await prisma.car.createMany({ data, skipDuplicates: true });
    return { inserted: result.count };
  }
}
