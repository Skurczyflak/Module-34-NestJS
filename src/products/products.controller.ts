import { Controller, Get, Param, Delete, Post, Body, ParseUUIDPipe, Put, NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDTO } from './dtos/create-products.dto';
import { UpdateProductDTO } from './dtos/update-product.dto';

@Controller('products')
export class ProductsController {
    constructor(private productsService: ProductsService) {}

    @Get('/')
        getAll(): any {
        return this.productsService.getAll();
    }
    
    @Get('/:id')
        getById(@Param('id', new ParseUUIDPipe()) id: string){
            const prod = this.productsService.getById(id);
            if (prod){
                return prod;
            }else{
                throw new NotFoundException('Product not found');
            }
        }

    @Post('/')
        create(@Body() productData: CreateProductDTO){
            return this.productsService.create(productData);
        }

    @Put('/:id')
        updateById(@Param('id', new ParseUUIDPipe()) id: string, @Body() productData: UpdateProductDTO){
            if (!this.productsService.getById(id)){ 
                throw new NotFoundException('Product not found');
            }else{
                this.productsService.updateById(id, productData);
                return {success: true};
            }
        }
    
    @Delete('/:id')
        deleteById(@Param('id', new ParseUUIDPipe()) id: string){
            if (!this.productsService.getById(id)){
                throw new NotFoundException('Product not found');
            }else{
                this.productsService.deleteById(id);
                return {success: true};
            }
        }
}
