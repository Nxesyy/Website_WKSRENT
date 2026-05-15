import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Query, ParseIntPipe } from '@nestjs/common';
import { SpaceService } from './space.service';
import { CreateSpaceDto } from './dto/create-space.dto';
import { UpdateSpaceDto } from './dto/update-space.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('space')
export class SpaceController {
  constructor(private readonly spaceService: SpaceService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('OWNER', 'ROOT')
  create(@Body() createSpaceDto: CreateSpaceDto, @Req() req: any) {
    return this.spaceService.create(createSpaceDto, req.user.id);
  }

  @Get()
  findAll(@Query() query: any) {
    return this.spaceService.findAll(query);
  }

  @Get('my-spaces')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('OWNER', 'ROOT')
  findMySpaces(@Req() req: any) {
    return this.spaceService.findByOwner(req.user.id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.spaceService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('OWNER', 'ROOT')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateSpaceDto: UpdateSpaceDto, @Req() req: any) {
    return this.spaceService.update(id, updateSpaceDto, req.user.id);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('OWNER', 'ROOT')
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.spaceService.remove(id, req.user.id);
  }
}
