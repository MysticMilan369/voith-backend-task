import { Request, Response } from 'express';
import { CarService } from '@/services/car.service';
import { parse } from 'csv-parse';
import { Readable } from 'stream';

interface CsvRow {
  'Make Name': string;
  'Model Name': string;
  'Trim Name': string;
  'Trim Description': string;
  'Engine Type': string;
  'Engine Fuel Type': string;
  'Engine Cylinders': string;
  'Engine Size': string;
  'Engine Horsepower Hp': string;
  'Engine Horsepower Rpm': string;
  'Engine Drive Type': string;
  'Body Type': string;
  'Body Doors': string;
  'Body Seats': string;
}

interface CarInputData {
  makeName?: string;
  modelName?: string;
  engineType?: string;
  bodyType?: string;
  engineCylinders?: string | null;
  engineSize?: number | null;
  engineHorsepowerHp?: number | null;
  engineHorsepowerRpm?: number | null;
  bodyDoors?: number | null;
  bodySeats?: number | null;
  trimName?: string | null;
  trimDescription?: string | null;
  engineFuelType?: string | null;
  engineDriveType?: string | null;
}

interface CsvRawData {
  makeName?: string;
  modelName?: string;
  engineType?: string;
  bodyType?: string;
  engineCylinders?: string | null;
  engineSize?: string | null;
  engineHorsepowerHp?: string | null;
  engineHorsepowerRpm?: string | null;
  bodyDoors?: string | null;
  bodySeats?: string | null;
}

const isNumericOrEmpty = (val: string | number | null | undefined): boolean => {
  if (val === null || val === undefined || val === '') return true;
  return !isNaN(Number(val));
};

const extractNumeric = (val: string | null | undefined): number | null => {
  if (val === null || val === undefined || val === '') return null;
  const match = val.toString().match(/[\d.]+/);
  if (match) {
    const num = parseFloat(match[0]);
    return isNaN(num) ? null : num;
  }
  return null;
};

const hasNumericValue = (val: string | null | undefined): boolean => {
  if (val === null || val === undefined || val === '') return true;
  return /\d/.test(val.toString());
};

const validateCarInput = (data: CarInputData): string[] => {
  const errors: string[] = [];

  // Required fields
  if (!data.makeName?.trim()) errors.push('Make Name is required');
  if (!data.modelName?.trim()) errors.push('Model Name is required');
  if (!data.engineType?.trim()) errors.push('Engine Type is required');
  if (!data.bodyType?.trim()) errors.push('Body Type is required');

  // Numeric fields (for direct API calls - must be numeric or empty)
  if (!isNumericOrEmpty(data.engineCylinders)) errors.push('Engine Cylinders must be numeric');
  if (!isNumericOrEmpty(data.engineSize)) errors.push('Engine Size must be numeric');
  if (!isNumericOrEmpty(data.engineHorsepowerHp)) errors.push('Horsepower HP must be numeric');
  if (!isNumericOrEmpty(data.engineHorsepowerRpm)) errors.push('Horsepower RPM must be numeric');
  if (!isNumericOrEmpty(data.bodyDoors)) errors.push('Body Doors must be numeric');
  if (!isNumericOrEmpty(data.bodySeats)) errors.push('Body Seats must be numeric');

  return errors;
};

const validateCsvCarInput = (data: CsvRawData): string[] => {
  const errors: string[] = [];

  // Required fields
  if (!data.makeName?.trim()) errors.push('Make Name is required');
  if (!data.modelName?.trim()) errors.push('Model Name is required');
  if (!data.engineType?.trim()) errors.push('Engine Type is required');
  if (!data.bodyType?.trim()) errors.push('Body Type is required');

  // Numeric fields - allow alphanumeric (extract numbers), only reject if no digits at all
  if (!hasNumericValue(data.engineCylinders)) errors.push('Engine Cylinders has no numeric value');
  if (!hasNumericValue(data.engineSize)) errors.push('Engine Size has no numeric value');
  if (!hasNumericValue(data.engineHorsepowerHp)) errors.push('Horsepower HP has no numeric value');
  if (!hasNumericValue(data.engineHorsepowerRpm))
    errors.push('Horsepower RPM has no numeric value');
  if (!hasNumericValue(data.bodyDoors)) errors.push('Body Doors has no numeric value');
  if (!hasNumericValue(data.bodySeats)) errors.push('Body Seats has no numeric value');

  return errors;
};

interface AppErrorLike {
  statusCode?: number;
  message: string;
}

export class CarController {
  static getAll = async (req: Request, res: Response): Promise<void> => {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 10, 100);
      const offset = parseInt(req.query.offset as string) || 0;
      const filters = {
        makeName: req.query.makeName as string,
        modelName: req.query.modelName as string,
        engineType: req.query.engineType as string,
        bodyType: req.query.bodyType as string,
        search: req.query.search as string,
      };
      const result = await CarService.getAll(filters, limit, offset);
      res.json({ success: true, data: result });
    } catch (error) {
      const err = error as AppErrorLike;
      res.status(err.statusCode || 500).json({ success: false, message: err.message });
    }
  };

  static getById = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ success: false, message: 'Invalid ID' });
        return;
      }
      const car = await CarService.getById(id);
      res.json({ success: true, data: car });
    } catch (error) {
      const err = error as AppErrorLike;
      res.status(err.statusCode || 500).json({ success: false, message: err.message });
    }
  };

  static create = async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validateCarInput(req.body as CarInputData);
      if (errors.length > 0) {
        res.status(400).json({ success: false, message: 'Validation failed', errors });
        return;
      }
      const car = await CarService.create(req.body);
      res.status(201).json({ success: true, data: car });
    } catch (error) {
      const err = error as AppErrorLike;
      res.status(err.statusCode || 500).json({ success: false, message: err.message });
    }
  };

  static update = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ success: false, message: 'Invalid ID' });
        return;
      }
      const car = await CarService.update(id, req.body);
      res.json({ success: true, data: car });
    } catch (error) {
      const err = error as AppErrorLike;
      res.status(err.statusCode || 500).json({ success: false, message: err.message });
    }
  };

  static delete = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ success: false, message: 'Invalid ID' });
        return;
      }
      const result = await CarService.delete(id);
      res.json({ success: true, ...result });
    } catch (error) {
      const err = error as AppErrorLike;
      res.status(err.statusCode || 500).json({ success: false, message: err.message });
    }
  };

  static uploadCsv = async (req: Request, res: Response): Promise<void> => {
    try {
      if (!req.file) {
        res.status(400).json({ success: false, message: 'No file uploaded' });
        return;
      }

      const validCars: CarInputData[] = [];
      const invalidRows: { row: number; errors: string[] }[] = [];
      let rowNumber = 0;

      const parser = Readable.from(req.file.buffer).pipe(
        parse({ columns: true, skip_empty_lines: true, trim: true }),
      );

      for await (const row of parser as AsyncIterable<CsvRow>) {
        rowNumber++;

        // First pass: raw data for validation
        const rawData: CsvRawData = {
          makeName: row['Make Name'],
          modelName: row['Model Name'],
          engineType: row['Engine Type'],
          bodyType: row['Body Type'],
          engineCylinders: row['Engine Cylinders'] || null,
          engineSize: row['Engine Size'] || null,
          engineHorsepowerHp: row['Engine Horsepower Hp'] || null,
          engineHorsepowerRpm: row['Engine Horsepower Rpm'] || null,
          bodyDoors: row['Body Doors'] || null,
          bodySeats: row['Body Seats'] || null,
        };

        const errors = validateCsvCarInput(rawData);
        if (errors.length === 0) {
          // Second pass: extract numeric values from alphanumeric fields
          const carData: CarInputData = {
            makeName: row['Make Name'],
            modelName: row['Model Name'],
            trimName: row['Trim Name'] || null,
            trimDescription: row['Trim Description'] || null,
            engineType: row['Engine Type'],
            engineFuelType: row['Engine Fuel Type'] || null,
            engineCylinders: row['Engine Cylinders'] || null,
            engineSize: extractNumeric(row['Engine Size']),
            engineHorsepowerHp: extractNumeric(row['Engine Horsepower Hp']),
            engineHorsepowerRpm: extractNumeric(row['Engine Horsepower Rpm']),
            engineDriveType: row['Engine Drive Type'] || null,
            bodyType: row['Body Type'],
            bodyDoors: extractNumeric(row['Body Doors']),
            bodySeats: extractNumeric(row['Body Seats']),
          };
          validCars.push(carData);
        } else {
          invalidRows.push({ row: rowNumber, errors });
        }
      }

      let inserted = 0;
      if (validCars.length > 0) {
        const result = await CarService.bulkCreate(
          validCars as Parameters<typeof CarService.bulkCreate>[0],
        );
        inserted = result.inserted;
      }

      res.json({
        success: true,
        data: {
          totalRows: rowNumber,
          inserted,
          skipped: invalidRows.length,
          invalidRows: invalidRows.slice(0, 10),
        },
      });
    } catch (error) {
      const err = error as AppErrorLike;
      res.status(500).json({ success: false, message: err.message });
    }
  };
}
