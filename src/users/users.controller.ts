import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get('/')
  public getAllUsers(@Query() query: Record<string, string>) {
    return `Users hit ${JSON.stringify(query)}`;
    {
    }
  }
  @Get(':id')
  public getUser(@Param('id', ParseIntPipe) id: number) {
    return `Get User by ID ${id}`;
  }

  @Post('/')
  public createUsers(@Body() request: any) {
    return 'User post method hit' + JSON.stringify(request);
  }
}
