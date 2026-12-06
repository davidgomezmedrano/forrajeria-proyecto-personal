import { IsEnum, IsNumber, IsOptional, IsPositive, ValidateIf } from 'class-validator';
import { TipoPresentacion } from '../../generated/prisma/client';

export class CreatePresentacionDto {
  @IsEnum(TipoPresentacion)
  tipo: TipoPresentacion;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  precio: number;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  costo?: number;

  @ValidateIf((dto) => dto.tipo === TipoPresentacion.BOLSA)
  @IsNumber({ maxDecimalPlaces: 3 })
  @IsPositive()
  kg?: number;
}