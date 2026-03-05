import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class PlayerParamsPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if (!value || typeof value !== 'string')
      throw new BadRequestException(
        `Valor precisa ser string ${value}, metadata: ${metadata.type}`,
      );

    return value;
  }
}
