export class CreateProductDto {
  constructor (
    public readonly name: string,
    public readonly price: string,
    public readonly category: string,
  ) {}

  static create(props: {[key: string]: any}): [string?, CreateProductDto?]{
    const { name, price, category } = props;
    if(!name) return ['Name is required'];
    if(!price) return ['Price is required'];
    if(isNaN(Number(price))) return ['Price is not a number'];
    if(!category) return ['Category is required'];

    return [, new CreateProductDto(name, price, category)]
  }
  
}