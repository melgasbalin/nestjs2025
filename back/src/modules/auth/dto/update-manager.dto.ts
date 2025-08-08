import { IsUUID } from 'class-validator';

export class ManagerAddCondoDto {
  @IsUUID()
  managerUuid: string;
  @IsUUID('4', { each: true })
  managedCondominiums: string[];
}
