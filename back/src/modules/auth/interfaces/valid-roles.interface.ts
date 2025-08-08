/*
export type GeneralRoles =
| 'super_admin'
| 'admin'
| 'manager'
| 'resident'
| 'guest'
| 'guard';

*/
export enum validRoles {
  superAdmin = 'super_admin',
  admin = 'admin',
  manager = 'manager',
  resident = 'resident',
  guest = 'guest',
  guard = 'guard',
  user = 'user',
}

export enum UserStatus {
  PENDING = 'PENDING_VERIFICATION',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
  NO = 'NO',
}
