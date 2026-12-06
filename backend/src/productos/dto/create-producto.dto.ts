import { Type } from 'class-transformer';
import {
  ArrayMinSize, IsArray, IsInt, IsNotEmpty,
  IsOptional, IsPositive, IsString, ValidateNested,
} from 'class-validator';
import { CreatePresentacionDto } from './create-presentacion.dto';

export class CreateProductoDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsOptional()
  @IsString()
  categoria?: string;

  @IsOptional()
  @IsInt()
  @IsPositive()
  proveedorId?: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreatePresentacionDto)
  presentaciones: CreatePresentacionDto[];
}