import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface GetQueryParams {
  page: number;
  limit: number;
  sort: string;
  order: number;
  populate: string;
  [key: string]: any;
}

export const GetQuery = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): GetQueryParams => {
    const request = ctx.switchToHttp().getRequest();
    const { page, limit, sort, order, populate, ...rest } = request.query;

    return {
      page: Number(page) || 1,
      limit: Number(limit) || 10,
      sort: sort || 'createdAt',
      order: order === 'asc' ? 1 : -1,
      populate: populate || '',
      ...rest,
    };
  },
);
