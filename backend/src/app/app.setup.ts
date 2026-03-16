import {
  BadRequestException,
  INestApplication,
  ValidationError,
  ValidationPipe,
} from '@nestjs/common';

interface ValidationIssue {
  field: string;
  message: string;
}

function flattenValidationErrors(
  errors: ValidationError[],
  parentPath?: string,
): ValidationIssue[] {
  return errors.flatMap((error) => {
    const field = parentPath
      ? `${parentPath}.${error.property}`
      : error.property;
    const currentIssues = Object.values(error.constraints ?? {}).map(
      (message) => ({
        field,
        message,
      }),
    );

    return [
      ...currentIssues,
      ...flattenValidationErrors(error.children ?? [], field),
    ];
  });
}

export function configureApp(app: INestApplication): void {
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      exceptionFactory: (errors: ValidationError[]) => {
        throw new BadRequestException({
          message: 'Validation failed.',
          errors: flattenValidationErrors(errors),
        });
      },
    }),
  );
}
