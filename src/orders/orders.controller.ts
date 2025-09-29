import { Controller, ParseUUIDPipe, Get, Param, Post, Put, Delete, Body, NotFoundException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDTO } from './dtos/create-orders.dto';
import { UpdateOrderDTO } from './dtos/update-orders.dto';

@Controller('orders')
export class OrdersController {
    constructor(private ordersService: OrdersService) {}

    @Get('/')
    getAll(): any {
        return this.ordersService.getAll();
    }

    @Get(':id')
    getById(@Param('id', new ParseUUIDPipe()) id: string) {
        const order = this.ordersService.getById(id);
        if (order) {
            return order;
        } else {
            throw new NotFoundException('Order not found');
        }
    }
    @Post('/')
    create(@Body() orderData: CreateOrderDTO) {
        return this.ordersService.create(orderData);
    }
    @Put('/:id')
    updateById(@Param('id', new ParseUUIDPipe()) id: string, @Body() orderData: UpdateOrderDTO) {
        if (!this.ordersService.getById(id)) {
            throw new NotFoundException('Order not found');
        } else {
            this.ordersService.updateById(id, orderData);
            return { success: true };
        }
    }
    @Delete('/:id')
    deleteById(@Param('id', new ParseUUIDPipe()) id: string) {
        if (!this.ordersService.getById(id)) {
            throw new NotFoundException('Order not found');
        } else {
            this.ordersService.deleteById(id);
            return { success: true };
        }
    }

}
