import { IsEnum, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, Min } from "class-validator";
import { PaymentMethod } from "../../../generated/prisma/enums";

export class OrdersDto {
    @IsString()
    @IsNotEmpty()
    customerName!: string

    @IsPhoneNumber('AM')
    @IsNotEmpty()
    phone!: string

    @IsString()
    @IsNotEmpty()
    address!: string

    @IsString()
    @IsNotEmpty()
    city!: string

    @IsOptional()
    @IsString()
    comment?: string

   @IsEnum(PaymentMethod)
    paymentMethod!: PaymentMethod

}