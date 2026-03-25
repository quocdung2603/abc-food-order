export interface Food {
  _id: string,
  foodTypeId: string,
  foodName: string,
  description: string,
  price: number,
  avatarUrl?:string,
  avatarId?: string,
  soldOut: boolean, 
  createdAt?: string;
  updatedAt?: string;
}