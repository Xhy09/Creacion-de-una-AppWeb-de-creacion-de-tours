import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  Patch, 
  Delete,
  UseGuards
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport'; // 👈 añadimos
import { ToursService } from './tours.service';
import { CreateTourDto } from './dto/create-tour.dto';
import { UpdateTourDto } from './dto/update-tour.dto';
import { CheckPolicies } from '../casl/check-policies.decorator';
import { PoliciesGuard } from '../casl/policies.guard';
import { Actions } from '../casl/casl-ability.factory';

@Controller('tours')
@UseGuards(AuthGuard('jwt'), PoliciesGuard) // 👈 usamos ambos guards
export class ToursController {
  constructor(private readonly toursService: ToursService) {}

  @Post()
  @CheckPolicies((ability) => ability.can(Actions.Create, 'Tour'))
  create(@Body() createTourDto: CreateTourDto) {
    return this.toursService.create(createTourDto);
  }

  @Get()
  @CheckPolicies((ability) => ability.can(Actions.Read, 'Tour'))
  findAll() {
    return this.toursService.findAll();
  }

  @Get(':id')
  @CheckPolicies((ability) => ability.can(Actions.Read, 'Tour'))
  findOne(@Param('id') id: string) {
    return this.toursService.findOne(id);
  }

  @Patch(':id')
  @CheckPolicies((ability) => ability.can(Actions.Update, 'Tour'))
  update(@Param('id') id: string, @Body() updateTourDto: UpdateTourDto) {
    return this.toursService.update(id, updateTourDto);
  }

  @Delete(':id')
  @CheckPolicies((ability) => ability.can(Actions.Delete, 'Tour'))
  remove(@Param('id') id: string) {
    return this.toursService.remove(id);
  }
}
